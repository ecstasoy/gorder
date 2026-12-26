import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseRecording, publicData, validateRecording } from './public-data.mjs';
import { saveStripeRecording } from './stripe-recording.mjs';
import { buildPackage } from './export.mjs';
import { replayTarget } from '../../public/lab/replay-links.js';
import { flowPath } from '../../public/lab/flow.js';
import { verify } from '../../public/lab/replay.js';
import { spanStep, traceGroups } from '../../public/lab/trace.js';

const { stripeRecording, recording, labSources } = publicData(new URL('../../public/lab/', import.meta.url));
const [stripe] = stripeRecording.runs;
const paid = stripe.payment.order;
const index = stripe.requests.findIndex(r => r.order === paid);
const related = stripe.orderTraces[paid - 1];
const locate = (s, run = stripe) => replayTarget(run, new URLSearchParams(s));

test('signed Stripe callback, confirmed inventory and worker checks share an alias but use separate clocks', () => {
  assert.equal(verify({ ...stripe, revision: stripeRecording.revision })[paid - 1], 'paid');
  assert.equal(stripe.requests[index].order, paid);
  assert.deepEqual(stripe.snapshots.map(snapshot => snapshot.states[paid - 1]), [
    ['pending', 'held'], ['paid', 'confirmed'], ['paid', 'confirmed'], ['paid', 'confirmed'],
  ]);
  assert.deepEqual(traceGroups({ spans: stripe.traces[index], related }).map(([name]) => name), ['claim', 'webhook', 'checks']);
  assert.ok(related.every(t => t.spans[0].start === 0 && t.at > 0));
  assert.ok(related[1].at > related[0].at);
  assert.deepEqual(related[0].spans.map(s => spanStep(s.operation, 'paid')), [
    'webhook', 'event', 'paid', 'confirm', 'confirm', 'confirm', 'confirm',
  ]);
  assert.doesNotMatch(JSON.stringify(stripe), /https?:|cs_test_|sk_test_|whsec_|traceId|spanId|orderId|customer_id|[a-f0-9]{24}/i);
});

test('Stripe capture writes only validated data and keeps the previous file on failure', t => {
  const dir = mkdtempSync(join(tmpdir(), 'gorder-capture-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const target = pathToFileURL(join(dir, 'stripe-run.js'));
  const run = { ...stripe, revision: stripeRecording.revision, modified: stripeRecording.modified };
  saveStripeRecording(run, target);
  const text = readFileSync(target, 'utf8');
  assert.deepEqual(parseRecording(text, 'stripeRecording'), stripeRecording);
  for (const mutate of [
    r => r.payment.webhook = false,
    r => r.payment.automatic = true,
    r => r.payment.provider = 'quick',
    r => r.payment.order = r.release.order,
    r => r.payment.session = 'secret',
    r => r.payment.closedAt = 0,
    r => r.snapshots.at(-1).states[paid - 1][1] = 'released',
    r => r.traces.reverse(),
    r => r.orderTraces.reverse(),
    r => r.orderTraces[paid - 1][0].traceId = 'private',
    r => r.orderTraces[paid - 1][0].spans[1].tags = [],
    r => r.orderTraces[paid - 1][0].at = 0,
    r => r.orderTraces[paid - 1][0].spans[2].parent = 0,
    r => r.orderTraces[paid - 1][0].spans.at(-1).error = true,
    r => r.orderTraces[paid - 1].shift(),
    r => r.orderTraces[paid - 1].splice(1),
  ]) {
    const copy = structuredClone(run);
    mutate(copy);
    assert.throws(() => saveStripeRecording(copy, target), String(mutate));
    assert.equal(readFileSync(target, 'utf8'), text);
  }
  // Other orders can still show their observed events when no check was captured.
  const partial = structuredClone(stripeRecording);
  partial.runs[0].orderTraces[stripe.release.order - 1] = [];
  assert.doesNotThrow(() => validateRecording(partial, 'stripeRecording'));
});

test('replay selection uses only local aliases, real trace groups and bounded attempts', () => {
  assert.equal(locate('example=paid&trace=webhook').index, index);
  assert.equal(locate('order=' + paid + '&trace=webhook&span=7').span, 7);
  assert.equal(locate('order=' + paid + '&trace=checks&attempt=2').attempt, 2);
  assert.equal(locate('request=' + (index + 1) + '&trace=webhook&step=confirm').step, 'confirm');
  for (const raw of ['order=0', 'order=-1', 'order=2.0', 'order=999', 'request=999', 'order=1&request=1',
    'order=1&order=2', 'order=1&span=999', 'order=1&span=deadbeef', 'order=abcdefghijklmnopqrstuvwx', 'order=' + paid + '&trace=payment',
    'order=' + paid + '&trace=checks&attempt=999', 'order=' + stripe.release.order + '&trace=webhook',
    'order=' + paid + '&trace=claim&trace=checks', 'example=unknown', 'trace=webhook']) {
    assert.equal(locate(raw), undefined, raw);
  }
});

test('all five design cases lead to a measured outcome and the advertised source line', () => {
  const html = buildPackage().get('overview.html');
  const decisions = [...html.matchAll(/<details data-decision="([^"]+)" data-scenario="([^"]+)" data-outcome="([^"]+)" data-step="([^"]+)" data-trace="([^"]+)">([\s\S]*?)<\/details>/g)];
  assert.deepEqual(decisions.map(m => m[1]), ['redis', 'stock', 'outbox', 'timeout', 'reconcile']);
  for (const [, decision, scenario, outcome, step, trace, body] of decisions) {
    const run = recording.runs.find(r => r.scenario === scenario);
    const { index, span } = locate('example=' + outcome + '&trace=' + trace + '&from=' + decision, run);
    const request = run.requests[index];
    const path = request.order ? verify({ ...run, revision: recording.revision })[request.order - 1] : request.outcome;
    assert.equal(path, outcome);
    assert.ok(flowPath(path, false).includes(step));
    const { file, focus } = labSources[step];
    assert.ok(body.includes(file.split('/').at(-1) + ' · L' + focus), step);
    assert.ok(body.includes('Trade-off'));
    const spans = trace === 'checks' ? run.orderTraces[request.order - 1].flatMap(t => t.spans) : run.traces[index];
    assert.equal(spanStep(spans[span - 1].operation, path), step === 'cancel' ? 'timeout' : step);
  }
});
