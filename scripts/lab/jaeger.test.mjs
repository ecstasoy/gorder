import test from 'node:test';
import assert from 'node:assert/strict';
import { jaegerClient, projectTrace, projectOrderTraces } from './jaeger.mjs';
import inspector from '../../public/lab/trace.js';

const id = '0123456789abcdef0123456789abcdef';
const root = {
  traceID: id, spanID: '0123456789abcdef', processID: 'api', startTime: 1763031000000000, duration: 1234,
  operationName: 'POST /flash-sale/activities/:activity_id/orders',
  tags: [{ key: 'span.kind', value: 'server' }, { key: 'http.url', value: 'private' }],
  logs: [{ fields: [{ key: 'error.message', value: 'private' }] }],
};
const child = {
  traceID: id, spanID: '1123456789abcdef', processID: 'worker', startTime: root.startTime + 320, duration: 400,
  operationName: 'mysql.stock.reserve', tags: [{ key: 'otel.status_code', value: 'ERROR' }],
  references: [{ refType: 'CHILD_OF', traceID: id, spanID: root.spanID }],
};
const fixture = (...spans) => ({ data: [{ traceID: id, spans,
  processes: { api: { serviceName: 'order', tags: [{ value: 'private' }] }, worker: { serviceName: 'stock' } },
}] });

test('Jaeger spans retain measured offsets, parent relationships and errors without raw identifiers or logs', () => {
  assert.deepEqual(projectTrace(fixture(child, root), id), [
    { service: 'order', operation: root.operationName, start: 0, duration: 1234, parent: null, kind: 'server' },
    { service: 'stock', operation: child.operationName, start: 320, duration: 400, parent: 0, error: true },
  ]);
  const [orphan] = projectTrace(fixture({ ...child, operationName: 'private_customer_435' }), id);
  assert.equal(orphan.parent, -1);
  assert.equal(orphan.operation, 'Other operation');
});

test('a mismatched, malformed or missing trace never becomes a waterfall', () => {
  for (const data of [fixture(), fixture(root, root), fixture({ ...child, duration: -5 }),
    fixture({ ...root, traceID: '0'.repeat(32) }), fixture({ ...root, processID: 'other' })]) {
    assert.throws(() => projectTrace(data, id));
  }
  assert.throws(() => projectTrace(fixture(root), id.slice(16)));
  assert.throws(() => jaegerClient('example.com:16686'));
  const client = jaegerClient('127.0.0.1:14321');
  assert.throws(() => client.url('../api/traces'));
  assert.throws(() => client.url('0'.repeat(32)));
  assert.equal(client.url(id), 'http://127.0.0.1:14321/trace/' + id);
});

test('the claim range includes a late consumer and keeps the delayed cancellation in the full view', () => {
  const spans = [
    { start: 0, duration: 1234, parent: null, operation: root.operationName },
    { start: 1500, duration: 2900, parent: 0, operation: 'rabbitmq.flash.order.created.consume' },
    { start: 9000000, duration: 123, parent: 1, operation: 'rabbitmq.order.payment.timeout.consume' },
  ];
  const claim = inspector.traceRange(spans, false);
  assert.equal(claim.duration, 4400);
  assert.equal(claim.total, 9000123);
  assert.deepEqual(claim.shown, spans.slice(0, 2));
  assert.deepEqual(inspector.traceRange(spans, true).shown, spans);
  assert.equal(inspector.traceRange(spans.slice(0, 2), false).zoom, false);
  assert.deepEqual([123, 4400, 9000123].map(inspector.spanTime), ['123 µs', '4.4 ms', '9 s']);
  assert.equal(inspector.spanStep('redis.flash.reserve', 'duplicate'), 'duplicate');
  assert.equal(inspector.spanStep('grpc.Release', 'rollback'), 'undo');
  assert.equal(inspector.spanStep('mongodb.orders.insert', 'rollback'), 'write');
  assert.equal(inspector.spanStep('stripe_processor.create_payment_link', 'paid'), 'checkout');
});

test('order correlation requires an exact tag, a supported operation and the current run window', () => {
  const order = 'abc123abc123abc123abc123';
  const start = root.startTime;
  function tagged(digit, operation, service, at, value = order) {
    const traceID = digit.repeat(32);
    const span = { ...root, traceID, startTime: start + at, operationName: operation,
      tags: [{ key: 'order.id', value }, { key: 'customer.id', value: 'private' }] };
    return { traceID, processes: { api: { serviceName: service } }, spans: [span] };
  }
  const webhook = tagged('1', 'POST /api/webhook', 'payment', 50);
  webhook.spans.push({ ...webhook.spans[0], spanID: child.spanID, operationName: 'rabbitmq.order.paid.publish',
    references: [{ refType: 'CHILD_OF', traceID: webhook.traceID, spanID: root.spanID }] });
  const mixed = structuredClone(webhook);
  mixed.spans[1].tags = [{ key: 'order.id', value: 'another-order' }];
  const linked = projectOrderTraces({ data: [
    tagged('2', 'order.reconcile.confirm', 'order', 90), webhook, structuredClone(webhook),
    tagged('3', 'order.reconcile.release', 'order', 80, 'other-order'),
    tagged('4', 'order.reconcile.confirm', 'order', 101),
    tagged('5', 'order.reconcile.release', 'stock', 75),
    tagged('6', 'order.flash.intake', 'order', 95),
  ] }, order, start, start + 100);
  assert.deepEqual(linked.map(t => [t.kind, t.at]), [['webhook', 50], ['confirm', 90]]);
  assert.deepEqual(projectOrderTraces({ data: [mixed] }, order, start, start + 100), []);
  assert.doesNotMatch(JSON.stringify(linked), /abc123|private|order\.id|customer\.id/);
  assert.deepEqual(inspector.traceGroups({ spans: [root], related: linked }).map(g => g[0]), ['claim', 'webhook', 'checks']);
  assert.equal(inspector.spanStep('POST /api/webhook', 'paid'), 'webhook');
  assert.equal(inspector.spanStep('order.reconcile.confirm', 'paid'), 'check');
  assert.equal(inspector.spanStep('order.reconcile.release', 'recovery'), 'retry');
  assert.equal(inspector.spanStep('mysql.stock.confirm', 'paid'), 'confirm');
});
