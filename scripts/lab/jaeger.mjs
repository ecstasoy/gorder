// Jaeger 1.60 query API. Trace and order IDs come from the Order API or Jaeger.
const validID = value => typeof value === 'string' && /^(?:[a-f0-9]{16}|[a-f0-9]{32})$/.test(value) && !/^0+$/.test(value);
// Span names may include dynamic paths or identifiers. Publish only reviewed names.
export const operations = new Set([
  'POST /api/customer/:customer_id/orders', 'order.intake',
  'POST /flash-sale/activities/:activity_id/orders', 'redis.flash.reserve', 'order.flash.intake',
  'mysql.stock.reserve', 'mongodb.orders.insert', 'rabbitmq.flash.order.created.publish',
  'mysql.stock.release', 'redis.flash.rollback',
  'POST /api/webhook', 'rabbitmq.order.paid.publish', 'rabbitmq.order.paid.consume',
  'order.reconcile.confirm', 'order.reconcile.release', 'mysql.stock.confirm',
  'rabbitmq.flash.order.created.consume', 'rabbitmq.order.created.publish', 'rabbitmq.order.cancelled.publish',
  'rabbitmq.order.payment.timeout.consume', 'rabbitmq.lab.checkout.requested.consume',
  'stripe_processor.create_payment_link', 'order_grpc.update_order', 'orderpb.OrderService/UpdateOrder',
  ...['GetActivity', 'GetItems', 'Reserve', 'Release', 'Confirm'].flatMap(method =>
    ['stockpb.StockService/' + method, 'grpc.' + method]),
]);

export function projectTrace(data, id) {
  const trace = data?.data?.find(item => item.traceID === id);
  if (!validID(id) || !trace?.spans?.length || trace.spans.length > 256) throw Error('Missing claim trace');
  const spans = [...trace.spans].sort((a, b) => a.startTime - b.startTime || b.duration - a.duration);
  const keys = new Map(spans.map((s, i) => [s.spanID, i]));
  if (keys.size !== spans.length) throw Error('Duplicate span');
  return spans.map(s => {
    const service = trace.processes[s.processID]?.serviceName;
    if (s.traceID !== id || !validID(s.spanID) || !['order', 'stock', 'payment'].includes(service) ||
        !Number.isSafeInteger(s.startTime) || !Number.isSafeInteger(s.duration) || s.duration < 0) {
      throw Error('Invalid claim span');
    }
    const parent = s.references?.find(ref => ref.refType === 'CHILD_OF' && ref.traceID === id);
    const tag = key => s.tags?.find(t => t.key === key)?.value;
    const kind = tag('span.kind');
    const operation = operations.has(s.operationName) ? s.operationName : 'Other operation';
    return {
      service, operation, start: s.startTime - spans[0].startTime, duration: s.duration,
      parent: parent ? keys.get(parent.spanID) ?? -1 : null,
      ...(['client', 'server', 'producer', 'consumer'].includes(kind) && { kind }),
      ...((tag('error') === true || tag('otel.status_code') === 'ERROR') && { error: true }),
    };
  });
}

// A successful HTTP claim, the callback and each worker tick have independent
// clocks and roots. Join by a tag on the specific operation, never by proximity.
export function projectOrderTraces(data, orderId, start, end) {
  const related = new Map();
  for (const trace of data.data) {
    const matches = trace.spans.filter(span => span.tags?.some(t => t.key === 'order.id' && t.value === orderId));
    const has = (service, operation) => matches.some(s =>
      trace.processes[s.processID]?.serviceName === service && s.operationName === operation);
    const kind = has('payment', 'rabbitmq.order.paid.publish') ? 'webhook'
      : has('order', 'rabbitmq.order.paid.consume') ? 'payment'
      : has('order', 'order.reconcile.confirm') ? 'confirm'
      : has('order', 'order.reconcile.release') ? 'release' : null;
    const first = Math.min(...trace.spans.map(s => s.startTime));
    if (!kind || first < start || first > end || trace.spans.some(s =>
      s.tags?.some(t => t.key === 'order.id' && t.value !== orderId))) continue;
    const traceId = trace.traceID;
    const spans = projectTrace({ data: [trace] }, traceId);
    related.set(traceId, { traceId, kind, at: first - start, spans });
  }
  return [...related.values()].sort((a, b) => a.at - b.at);
}

export function jaegerClient(address) {
  if (!/^127\.0\.0\.1:\d+$/.test(address)) throw Error('Expected a local Jaeger query port');
  const base = 'http://' + address;
  async function query(path) {
    const response = await fetch(base + '/api/traces' + path, { redirect: 'error', signal: AbortSignal.timeout(4000) });
    if (!response.ok) throw Error('Jaeger trace unavailable');
    return response.json();
  }
  return {
    url(id) {
      if (!validID(id)) throw Error('Invalid Jaeger trace ID');
      return base + '/trace/' + id;
    },
    async read(id) {
      if (!validID(id)) throw Error('Missing trace ID');
      return projectTrace(await query('/' + id), id);
    },
    async related(orderId, capturedAt, elapsed, stripe = false) {
      if (!/^[0-9a-f]{24}$/.test(orderId)) throw Error('Invalid order ID');
      const start = Date.parse(capturedAt) * 1000;
      const end = start + (elapsed + 1) * 1000;
      const tags = JSON.stringify({ 'order.id': orderId });
      const services = stripe ? ['order', 'payment'] : ['order'];
      const pages = await Promise.all(services.map(service =>
        query('?' + new URLSearchParams({ service, tags, start, end, limit: 50 }))));
      return projectOrderTraces({ data: pages.flatMap(p => p.data ?? []) }, orderId, start, end);
    },
  };
}
