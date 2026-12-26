import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseRecording, publicData, validateRecording } from './public-data.mjs';
import { saveStripeRecording } from './stripe-recording.mjs';
import { buildPackage } from './export.mjs';
import { replayTarget, stripeSelection } from '../../public/lab/replay-links.js';
import { flowPath } from '../../public/lab/flow.js';
import { verify } from '../../public/lab/replay.js';
import { spanStep, traceGroups } from '../../public/lab/trace.js';

const { stripeRecording, stripeFullRecording, recording, labSources } = publicData(new URL('../../public/lab/', import.meta.url));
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

test('record 3 links request 3 to its signed callback and both confirmations without changing old links', () => {
  const select = args => stripeSelection(new URLSearchParams('scenario=stripe' + args), stripeRecording, stripeFullRecording);
  const { capture, recordId } = select('&record=3');
  assert.equal(capture, stripeFullRecording);
  assert.equal(recordId, '3');
  const [run] = capture.runs;
  assert.equal(run.capturedAt, '2026-12-26T03:40:30.295Z');
  assert.equal(run.requests.length, 20);
  assert.equal(run.traces.length, 20);
  assert.equal(run.requests[2].order, run.payment.order);
  assert.equal(run.payment.order, 3);
  assert.equal(run.snapshots.at(-1).mysql, 5);
  const traces = run.orderTraces[2];
  assert.deepEqual(traces.map(t => t.kind), ['webhook', 'confirm', 'confirm']);
  const groups = [run.traces[2], ...traces.map(t => t.spans)];
  assert.deepEqual(groups.map(spans => spans.length), [23, 7, 5, 5]);
  assert.deepEqual(groups.map(spans => Math.max(...spans.map(s => s.start + s.duration))), [46473559, 20306, 670, 1180]);
  assert.ok(groups.flat().every(s => !s.error && s.parent !== -1));
  assert.equal(locate('example=paid&trace=webhook', run).index, 2);
  assert.equal(locate('order=3&trace=checks&attempt=2&span=5', run).span, 5);
  assert.equal(locate('order=3&trace=checks&attempt=3', run), undefined);
  assert.equal(select('&order=3&trace=checks&attempt=3').capture, stripeRecording);
  assert.equal(select('&record=3&record=1').recordId, undefined);
  assert.doesNotMatch(JSON.stringify(run), /https?:|cs_test_|sk_test_|whsec_|traceId|spanId|orderId|customer_id|[a-f0-9]{24}/i);
  const corrupt = structuredClone(capture);
  corrupt.runs[0].traces[2][0].traceId = 'private';
  assert.throws(() => validateRecording(corrupt, 'stripeFullRecording'));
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

test('the Stripe picker and export include only the two complete recordings', () => {
  const bundle = buildPackage();
  assert.match(bundle.get('overview.html'), /id="paymentReplay" data-record="3"/);
  for (const file of ['flash-sale.html', 'flash-sale.zh.html']) {
    const picker = bundle.get(file).match(/<select id="stripeRecord">([\s\S]*?)<\/select>/)[1];
    assert.deepEqual([...picker.matchAll(/<option value="([^"]*)"/g)].map(m => m[1]), ['3', '']);
  }
  for (const file of ['flash-sale.mjs', 'flash-sale.html', 'flash-sale.zh.html', 'zh.json']) {
    assert.doesNotMatch(bundle.get(file), /payment-records|callbackPlayer|2026-12-26T03:(08:20|12:08)Z|Callback · (9\.46|22\.34) ms/);
  }
  assert.doesNotMatch(bundle.get('flash-sale.mjs'), /(?:cs_test_|[rs]k_test_|whsec_|pi_|ch_|evt_)[A-Za-z0-9]{8,}|checkout\.stripe\.com/);
});

test('retired Stripe links discard their order, trace and code selection', () => {
  for (const record of ['1', '2', '3']) {
    const query = new URLSearchParams('scenario=stripe&record=' + record + '&order=3&trace=webhook&span=7&step=confirm');
    const { capture, recordId } = stripeSelection(query, stripeRecording, stripeFullRecording);
    assert.equal(capture, stripeFullRecording);
    assert.equal(recordId, '3');
    const target = replayTarget(capture.runs[0], query, recordId);
    if (record === '3') assert.equal(target.span, 7);
    else assert.equal(target, undefined);
  }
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
