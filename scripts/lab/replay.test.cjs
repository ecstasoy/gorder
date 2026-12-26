const test = require('node:test');
const assert = require('node:assert/strict');
const { verify, stateAt } = require('../../public/lab/replay.js');
require('../../public/lab/run.js');
const { runs, revision } = globalThis.recording;
const [limited, repeat, rollback] = runs.map(run => ({ ...run, revision }));

test('published runs contain only local numbers and reconcile before payment', () => {
  assert.deepEqual(runs.map(r => r.scenario), ['limited', 'repeat', 'rollback']);
  assert.doesNotMatch(JSON.stringify(runs), /[0-9a-f]{24}|lab_(limited|repeat|rollback)|token|https?:/i);
  for (const [run, created, rejected] of [[limited, 12, 88], [repeat, 10, 90], [rollback, 11, 88]]) {
    verify(run);
    const orders = run.requests.filter(r => r.outcome === 'created');
    assert.equal(orders.length, created);
    assert.equal(new Set(orders.map(r => r.diner)).size, created);
    assert.equal(run.requests.filter(r => r.outcome === (run === repeat ? 'duplicate' : 'sold_out')).length, rejected);
    assert.deepEqual(orders.map(r => r.order), Array.from({ length: created }, (_, i) => i + 1));
    for (const r of run.requests) {
      const fields = ['diner', 'sent', 'reply', 'outcome'];
      if (r.order) fields.push('observed', 'order', 'units', 'payment', 'reservation');
      if (r.outcome === 'failed') fields.push('observed', 'reservation');
      assert.deepEqual(Object.keys(r).sort(), fields.sort());
    }
  }
});

test('each repeat diner has one accepted request and nine rejected attempts', () => {
  for (let diner = 1; diner <= 10; diner++) {
    const claims = repeat.requests.filter(r => r.diner === diner);
    assert.equal(claims.filter(r => r.outcome === 'created').length, 1);
    assert.equal(claims.filter(r => r.outcome === 'duplicate').length, 9);
  }
});

test('a failed insert leaves a released hold, no order and one unit in each store', () => {
  const failed = rollback.requests.find(r => r.outcome === 'failed');
  assert.equal(failed.order, undefined);
  assert.equal(failed.reservation, 'released');
  assert.equal(rollback.rollback.exhausted, 0);
  assert.equal(rollback.rollback.markerRemoved, true);
  assert.deepEqual(rollback.after, { mysql: 1, redis: 1 });
});

test('the paid order stays confirmed while reconciliation releases the blocked hold', () => {
  for (const run of [limited, repeat, rollback]) {
    const paths = verify(run);
    const history = path => run.snapshots.map(s => s.states[paths.indexOf(path)].join('/'));
    assert.deepEqual(history('paid'), ['pending/held', 'paid/confirmed', 'paid/confirmed', 'paid/confirmed']);
    assert.deepEqual(history('timeout'), ['pending/held', 'pending/held', 'cancelled/released', 'cancelled/released']);
    assert.deepEqual(history('recovery'), ['pending/held', 'pending/held', 'cancelled/held', 'cancelled/released']);
    assert.deepEqual(run.snapshots.slice(2).map(s => s.mysql), [10, 11]);
    assert.ok(run.snapshots.every(s => s.redis === run.after.redis));
  }
});

test('seeking in either direction respects acceptance, failure and rejection times', () => {
  for (const outcome of ['created', 'failed']) {
    const r = { sent: 3, reply: 19, observed: 72, outcome };
    assert.deepEqual([0, 3, 18, 19, 71, 72, 19].map(ms => stateAt(r, ms)),
      ['waiting', 'sent', 'sent', 'accepted', 'accepted', outcome, 'accepted']);
  }
  for (const outcome of ['sold_out', 'duplicate']) {
    const r = { sent: 1, reply: 37, outcome };
    assert.deepEqual([0, 1, 37, 99].map(ms => stateAt(r, ms)), ['waiting', 'sent', outcome, outcome]);
  }
});

test('excess orders are reported even when both stores say sold out', () => {
  const copy = structuredClone(limited);
  const extra = copy.requests.find(r => !r.order);
  Object.assign(extra, copy.requests.find(r => r.order), { diner: extra.diner, order: 13 });
  assert.throws(() => verify(copy), /Over quota by 1/);
});

test('contradictory claims, partial compensation or missing retry evidence cannot pass', () => {
  for (const [run, corrupt] of [
    [limited, r => r.requests.pop()],
    [limited, r => { r.after.mysql++; }],
    [limited, r => { r.requests[0].outcome = 'timeout'; }],
    [limited, r => { r.requests.find(x => x.order).observed = -1; }],
    [limited, r => { r.requests.find(x => x.order).reservation = 'released'; }],
    [limited, r => { r.requests.find(x => x.order).units = 2; }],
    [limited, r => { r.requests.find(x => x.order === 2).order = 1; }],
    [limited, r => { r.requests.find(x => !x.order).order = 1; }],
    [repeat, r => { r.requests.find(x => x.order === 1).diner = r.requests.find(x => x.order === 2).diner; }],
    [repeat, r => { r.requests.find(x => !x.order).outcome = 'sold_out'; }],
    [rollback, r => { r.after.redis = 0; }],
    [rollback, r => { r.rollback.exhausted = 1; }],
    [rollback, r => { r.rollback.markerRemoved = false; }],
    [rollback, r => { r.requests.find(x => x.outcome === 'failed').reservation = 'held'; }],
    [limited, r => { r.snapshots.pop(); }],
    [limited, r => { r.snapshots[1].states[0][1] = 'held'; }],
    [limited, r => { r.snapshots[2].states[1][0] = 'pending'; }],
    [limited, r => { r.snapshots[3].states[1][1] = 'held'; r.snapshots[3].mysql--; }],
    [limited, r => { r.snapshots[3].redis++; }],
    [limited, r => { r.payment = { order: 2, automatic: false }; }],
    [limited, r => { r.payment = { order: 1, automatic: 'yes' }; }],
    [limited, r => { r.release.order = 1; }],
    [limited, r => { r.release.retryFailed = false; }],
    [limited, r => { r.release.unblockedAt = r.snapshots[3].at + 1; }],
  ]) {
    const copy = structuredClone(run);
    corrupt(copy);
    assert.throws(() => verify(copy), String(corrupt));
  }
});

test('early closure requires a manual Stripe payment and a verified callback before cancellation', () => {
  const payment = { order: 1, provider: 'stripe', automatic: false, webhook: true, closedAt: limited.snapshots[1].at };
  const paid = { ...limited, orderTraces: undefined, timeout: 1860000, payment };
  verify(paid);
  for (const changes of [{ automatic: true }, { webhook: false }, { closedAt: -1 }, { closedAt: limited.snapshots[2].at + 1 },
    { provider: undefined }, { order: 3 }]) {
    assert.throws(() => verify({ ...paid, payment: { ...payment, ...changes } }));
  }
});

test('custom repeat batches allow uneven rounds but check the actual request distribution and inventory', () => {
  const { experimentSettings } = require('../../public/lab/replay.js');
  const copy = structuredClone(repeat);
  // Drop the last duplicate while keeping all ten original winners.
  const index = copy.requests.findLastIndex(r => r.diner === 10 && r.outcome === 'duplicate');
  copy.requests.splice(index, 1);
  copy.traces.splice(index, 1);
  copy.settings = experimentSettings('repeat', { requests: 99, concurrency: 8, diners: 10, quota: 12 });
  copy.timeout = 16000;
  for (const snapshot of copy.snapshots.slice(2)) snapshot.at += 16000;
  copy.release.unblockedAt += 16000;
  verify(copy);
  for (const change of [{ requests: 100 }, { quota: 14 }, { diners: 9 }, { seconds: 25 }, { concurrency: 0 }]) {
    assert.throws(() => verify({ ...copy, settings: { ...copy.settings, ...change } }));
  }
  assert.throws(() => experimentSettings('repeat', { requests: 15, diners: 8 }));
  assert.throws(() => experimentSettings('rollback', { quota: 3 }));
  assert.throws(() => experimentSettings('limited', { requests: 1.5 }));
});

test('request diagrams stop at rejection, distinguish rollback from recovery and have local code for every step', () => {
  const { flowPath, flowNodes } = require('../../public/lab/flow.js');
  require('../../public/lab/sources.js');
  for (const outcome of ['sold_out', 'duplicate']) {
    assert.deepEqual(flowPath(outcome), ['api', outcome, 'reject']);
  }
  assert.deepEqual(flowPath('rollback').slice(-3), ['write', 'undo', 'restore']);
  assert.deepEqual(flowPath('recovery').slice(-3), ['cancel', 'retry', 'release']);
  assert.ok(!flowPath('timeout').includes('retry'));
  assert.ok(!flowPath('paid', false).includes('webhook'));
  assert.deepEqual(flowPath('paid', true).slice(-6), ['checkout', 'webhook', 'event', 'paid', 'confirm', 'guard']);
  for (const id of Object.keys(flowNodes)) {
    const { file, lines, focus, start } = globalThis.labSources[id];
    assert.match(file, /\.go$/);
    assert.ok(lines[focus - start].trim());
  }
});

test('each bundled claim has a measured Jaeger trace with the matching rejection or write path', () => {
  const allowed = ['service', 'operation', 'start', 'duration', 'parent', 'kind', 'error'];
  for (const run of runs) {
    assert.equal(run.traces.length, run.requests.length);
    run.traces.forEach((spans, i) => {
      const { outcome } = run.requests[i];
      const admitted = ['created', 'failed'].includes(outcome);
      const stored = spans.find(s => s.operation === 'mongodb.orders.insert');
      assert.equal(!!stored, admitted);
      assert.equal(!!stored?.error, outcome === 'failed');
      assert.equal(spans.some(s => s.operation === 'rabbitmq.flash.order.created.consume'), admitted);
      if (outcome === 'failed') {
        const release = spans.find(s => s.operation === 'mysql.stock.release');
        const restore = spans.find(s => s.operation === 'redis.flash.rollback');
        assert.ok(release.start >= stored.start + stored.duration);
        assert.ok(restore.start >= release.start + release.duration);
      }
      assert.ok(spans.every(s => Object.keys(s).every(k => allowed.includes(k))));
    });
  }
  for (const change of [r => r.traces.pop(), r => { r.traces[0][1].parent = -1; }, r => { r.traces[0][0].duration = -1; }]) {
    const copy = structuredClone(limited);
    change(copy);
    assert.throws(() => verify(copy), /trace/);
  }
  assert.doesNotThrow(() => verify({ ...limited, traces: undefined }));
});

test('replay separates test payment and per-order reconciliation attempts without exporting IDs', () => {
  for (const run of [limited, repeat, rollback]) {
    const paths = verify(run);
    assert.equal(run.orderTraces.length, paths.length);
    for (const [index, related] of run.orderTraces.entries()) {
      for (const item of related) {
        assert.deepEqual(Object.keys(item).sort(), ['at', 'kind', 'spans']);
        assert.ok(item.spans.every(s => !('tags' in s) && !('traceId' in s) && !('spanID' in s)));
      }
      assert.equal(related.some(t => t.kind === 'payment'), paths[index] === 'paid');
      assert.ok(!related.some(t => t.kind === 'webhook'));
      if (paths[index] === 'recovery') {
        assert.ok(related.some(t => t.spans.some(s => s.error)));
        assert.ok(related.at(-1).spans.every(s => !s.error));
        assert.ok(related.at(-1).spans.some(s => s.operation === 'mysql.stock.release'));
      }
    }
    const copy = structuredClone(run);
    copy.orderTraces.reverse();
    assert.throws(() => verify(copy), /order trace/);
  }
});

test('regular orders replay real inventory transitions, failure boundaries and matching source steps', () => {
  require('../../public/lab/orders.js');
  const { flowPath } = require('../../public/lab/flow.js');
  const { spanStep } = require('../../public/lab/trace.js');
  const { runs } = globalThis.orderRecording;
  assert.doesNotMatch(JSON.stringify(runs), /[0-9a-f]{24}|lab_single_|traceId|"customer_id"|https?:/i);
  assert.deepEqual(runs.map(r => r.events.at(-1).status), ['paid', 'cancelled', 'rejected']);
  for (const { events, settings, spans, paymentSpans, reply, errno } of runs) {
    const { quantity, stock, seconds } = settings;
    const last = events.at(-1);
    const path = flowPath(last.status, false, true);
    assert.ok(reply <= events[0].at);
    assert.equal(spans[0].operation, 'POST /api/customer/:customer_id/orders');
    assert.ok(spans.some(s => s.operation === 'order.intake'));
    assert.ok(!spans.some(s => s.operation.includes('flash.')));
    const steps = [...spans, ...(paymentSpans ?? [])].map(s => spanStep(s.operation, last.status));
    for (const key of ['ordinary', 'catalog', 'hold']) assert.ok(steps.includes(key) && path.includes(key));
    if (last.status === 'rejected') {
      assert.notEqual(errno, 0);
      assert.ok(quantity > stock);
      assert.equal(events.length, 1);
      assert.equal(last.hold, null);
      assert.equal(last.available, stock);
      assert.equal(path.at(-1), 'hold');
      assert.ok(!steps.includes('write'));
      continue;
    }
    assert.equal(errno, 0);
    assert.equal(events[0].hold, 'held');
    assert.equal(events[0].available, stock - quantity);
    assert.ok(steps.includes('write'));
    if (last.status === 'paid') {
      assert.equal(last.hold, 'confirmed');
      assert.equal(last.available, stock - quantity);
      assert.ok(steps.includes('paid') && steps.includes('confirm'));
      assert.equal(path.at(-1), 'confirm');
    } else {
      assert.ok(last.at >= seconds * 1000);
      assert.equal(last.hold, 'released');
      assert.equal(last.available, stock);
      assert.ok(steps.includes('timeout') && steps.includes('release'));
      assert.equal(path.at(-1), 'release');
    }
  }
});
