'use strict';

// Jaeger timestamps and durations are in microseconds. Each bar uses the
// recorded start and end, even when a consumer outlives its producer.
function spanTime(us) {
  return us < 1000 ? us + ' µs' : us < 1000000 ? +(us / 1000).toFixed(2) + ' ms' : +(us / 1000000).toFixed(3) + ' s';
}

function traceRange(spans, full) {
  const end = span => span.start + span.duration;
  const total = Math.max(...spans.map(end));
  const claim = Math.max(...spans.filter(s => s.parent === null || s.operation === 'rabbitmq.flash.order.created.consume').map(end));
  const zoom = claim > 0 && total > claim * 1.25;
  const duration = !full && zoom ? claim : total;
  return { duration, total, zoom, shown: spans.filter(s => s.start <= duration) };
}

function spanStep(operation, path) {
  if (operation === 'POST /api/customer/:customer_id/orders' || operation === 'order.intake') return 'ordinary';
  if (operation.endsWith('GetItems')) return 'catalog';
  if (operation === 'POST /api/webhook') return 'webhook';
  if (operation === 'rabbitmq.order.paid.publish') return 'event';
  if (operation === 'rabbitmq.order.paid.consume') return 'paid';
  if (operation.startsWith('order.reconcile.')) return path === 'recovery' ? 'retry' : 'check';
  if (operation === 'mysql.stock.confirm' || operation.endsWith('Confirm')) return 'confirm';
  if (operation.startsWith('POST ') || operation.endsWith('GetActivity')) return 'api';
  if (operation === 'redis.flash.reserve') return ['sold_out', 'duplicate'].includes(path) ? path : 'reserve';
  if (operation === 'rabbitmq.flash.order.created.publish') return 'publish';
  if (operation === 'rabbitmq.flash.order.created.consume' || operation === 'order.flash.intake') return 'worker';
  if (operation === 'mysql.stock.reserve' || operation.endsWith('Reserve')) return 'hold';
  if (operation === 'mongodb.orders.insert') return 'write';
  if (operation === 'rabbitmq.order.payment.timeout.consume') return path === 'paid' ? 'guard' : 'timeout';
  if (operation === 'redis.flash.rollback') return 'restore';
  if (operation === 'mysql.stock.release' || operation.endsWith('Release')) return path === 'rollback' ? 'undo' : 'release';
  if (['rabbitmq.lab.checkout.requested.consume', 'stripe_processor.create_payment_link', 'order_grpc.update_order',
    'orderpb.OrderService/UpdateOrder'].includes(operation)) return 'checkout';
}

let traceController;
function inspectorPanel(panel) {
  for (const button of $('inspectTabs').children) {
    const active = button.dataset.panel === panel;
    button.setAttribute('aria-pressed', active);
    $(button.dataset.panel).hidden = !active;
  }
  if (panel === 'traceFlow') drawFlow();
}

function renderWaterfall(spans, full = false, claim = true) {
  const { shown, duration, total, zoom } = traceRange(spans, full || !claim);
  $('scope').parentElement.hidden = !claim || !zoom;
  $('claimRange').setAttribute('aria-pressed', !full);
  $('fullRange').setAttribute('aria-pressed', full);
  $('claimRange').onclick = () => renderWaterfall(spans);
  $('fullRange').onclick = () => renderWaterfall(spans, true);
  $('rangeLabel').textContent = msg('{0} of {1} spans · {2}', shown.length, spans.length, spanTime(duration));
  const services = new Set(spans.map(s => s.service));
  const errors = spans.filter(s => s.error).length;
  const stats = [
    services.size === 1 ? msg('1 service') : msg('{0} services', services.size),
    spans.length === 1 ? msg('1 span') : msg('{0} spans', spans.length),
    msg('{0} elapsed', spanTime(total)),
  ];
  if (errors) stats.push(errors === 1 ? msg('1 span with an error') : msg('{0} spans with errors', errors));
  if (spans.some(s => s.parent === -1)) stats.push(msg('Partial trace'));
  $('traceStats').textContent = stats.join(' · ');
  $('ticks').replaceChildren(...[0, .25, .5, .75, 1].map(n => {
    const tick = document.createElement('span');
    tick.textContent = n ? spanTime(Math.round(duration * n)) : '0';
    return tick;
  }));
  const rows = shown.map((span, i) => {
    const row = document.createElement('button');
    row.className = 'spanGrid spanRow' + (span.error ? ' spanError' : '');
    const label = document.createElement('span');
    const service = document.createElement('b');
    service.textContent = span.service;
    service.className = span.service;
    const title = document.createElement('span');
    title.textContent = span.operation.replace('stockpb.StockService/', '').replace('POST /flash-sale/activities/:activity_id/orders', 'POST …/orders')
      .replace(/^rabbitmq\.(.+)\.(publish|consume)$/, '$2 $1');
    let depth = 0;
    for (let p = span.parent; p != null && p >= 0 && p < i && depth < 6; p = spans[p].parent) depth++;
    label.style.paddingLeft = depth * 9 + 'px';
    label.append(service, title);
    const track = document.createElement('span');
    track.className = 'spanTrack';
    const bar = document.createElement('i');
    bar.className = span.service;
    bar.style.left = (span.start * 100 / (duration || 1)) + '%';
    bar.style.width = (span.duration * 100 / (duration || 1)) + '%';
    track.append(bar);
    const elapsed = document.createElement('span');
    elapsed.textContent = (span.error ? '! ' : '') + spanTime(span.duration);
    row.append(label, track, elapsed);
    row.title = span.service + ' · ' + span.operation + ' · +' + spanTime(span.start) + ' · ' + elapsed.textContent;
    row.setAttribute('aria-label', row.title);
    row.onclick = event => {
      if (event) $('spanDetail').classList.add('pinned');
      rows.forEach(item => {
        item.setAttribute('aria-pressed', item === row);
        item.tabIndex = item === row ? 0 : -1;
      });
      $('spanTitle').textContent = span.service + ' / ' + span.operation;
      const parent = spans[span.parent];
      const meta = [span.kind || 'internal', msg('start +{0}', spanTime(span.start)), msg('duration {0}', spanTime(span.duration))];
      if (span.error) meta.push(msg('Error'));
      meta.push(parent ? msg('Parent {0}', parent.operation) : span.parent === -1 ? msg('Parent unavailable') : msg('Root span'));
      $('spanMeta').textContent = meta.join(' · ');
      const step = spanStep(span.operation, flow.path);
      $('spanCode').hidden = !flow.route.includes(step);
      $('spanCode').onclick = () => focusCode(step);
    };
    row.onkeydown = event => {
      const target = { ArrowUp: i - 1, ArrowDown: i + 1, Home: 0, End: rows.length - 1 }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      rows[target]?.click();
      rows[target]?.focus({ preventScroll: true });
      rows[target]?.scrollIntoView({ block: 'nearest' });
    };
    return row;
  });
  $('waterfall').replaceChildren(...rows);
  $('spanDetail').classList.remove('pinned');
  rows[0].onclick();
  $('traceData').hidden = false;
}

function traceGroups(data) {
  const records = data.related ?? [];
  return [
    ['claim', 'Order request', data.spans?.length ? [data] : []],
    ['webhook', 'Stripe callback', records.filter(t => t.kind === 'webhook')],
    ['payment', 'Payment event', records.filter(t => t.kind === 'payment')],
    ['checks', 'Reconciliation', records.filter(t => ['confirm', 'release'].includes(t.kind))],
  ].filter(([, , items]) => items.length);
}

let liveTrace;
async function loadTrace(run, index) {
  traceController?.abort();
  const controller = traceController = new AbortController();
  const remote = liveTrace?.(run, index, controller);
  const order = run.requests[index].order;
  const origin = remote ? msg('Live Jaeger trace') : msg('Recorded Jaeger trace');
  $('traceData').hidden = $('traceNotice').hidden = $('tracePicker').hidden = true;
  $('traceOrigin').textContent = origin;
  $('traceStats').textContent = msg('Loading measured spans…');
  try {
    const data = remote ? await remote.read() : { spans: run.traces?.[index], related: run.orderTraces?.[order - 1] };
    if (controller.signal.aborted) return;
    const groups = traceGroups(data);
    $('traceGroups').replaceChildren();
    if (!groups.length) throw Error('No recorded traces');
    const checks = groups.find(([key]) => key === 'checks')?.[2] ?? [];
    if (checks.length && flow.path !== 'recovery' && !flow.route.includes('check')) {
      flow.route.push('check');
      drawFlow();
      selectCode(flow.selected);
    }
    const expectedPayment = run.payment?.provider === 'stripe' ? 'webhook' : 'payment';
    const missingPayment = flow.path === 'paid' && !groups.some(([key]) => key === expectedPayment);
    const missing = data.lookupFailed || !data.spans?.length || (order && !checks.length) || missingPayment ||
      (flow.path === 'recovery' && !(checks.some(t => t.spans.some(s => s.error)) &&
        checks.at(-1).spans.every(s => !s.error)));
    if (missing) {
      $('traceNotice').hidden = false;
      $('traceNotice').textContent = remote ? msg('Some traces are unavailable. Retry to check for new spans.')
        : missingPayment ? msg('The payment trace was not captured. See Events for the verified outcome.')
        : order && !checks.length ? msg('No reconciliation trace was captured for this order. See Events for the inventory checks.')
        : msg('This recording contains only part of the order history. See Events for the observed outcome.');
      if (remote) $('retryTrace').hidden = false;
    }
    const select = $('traceAttempt');
    function show(item) {
      const claim = !item.kind;
      const description = {
        webhook: msg('Payment verified the signed Stripe callback and published order.paid.'),
        payment: msg('Quick demo sent a test order.paid event through RabbitMQ. No Stripe callback was involved.'),
        confirm: msg('The background worker checked the paid order’s stock reservation.'),
        release: msg('The background worker checked the cancelled order’s stock reservation.'),
      }[item.kind];
      $('traceOrigin').textContent = origin + (claim ? '' : msg(' · Start +') + spanTime(item.at));
      $('traceScope').textContent = description
        ? description + (['confirm', 'release'].includes(item.kind) ? msg(' A successful check can leave an already correct reservation unchanged.') : '')
        : order ? msg('Each trace has its own time scale. The order number links the request to later work.')
        : msg('This request did not create an order. Only its request trace is available.');
      remote?.select(item);
      renderWaterfall(item.spans, false, claim);
    }
    $('tracePicker').hidden = !order || groups.length < 2;
    const buttons = groups.map(([key, label, items]) => {
      const button = document.createElement('button');
      button.textContent = msg(label) + (items.length > 1 ? ' · ' + items.length : '');
      button.dataset.group = key;
      button.onclick = () => {
        for (const b of buttons) b.setAttribute('aria-pressed', b === button);
        select.hidden = items.length < 2;
        select.replaceChildren(...items.map((item, i) => new Option(
          (key === 'checks' ? msg('Check ') : msg('Attempt ')) + (i + 1) + ' · +' + spanTime(item.at ?? 0) + ' · ' +
          (item.spans.some(s => s.error) ? msg('Failed') : msg('OK')), i)));
        select.onchange = () => show(items[select.selectedIndex]);
        show(items[0]);
      };
      return button;
    });
    $('traceGroups').replaceChildren(...buttons);
    buttons[0].click();
    for (const link of $('timeline').querySelectorAll('[data-trace]')) {
      const button = buttons.find(b => b.dataset.group === link.dataset.trace);
      link.hidden = !button;
      if (button) link.onclick = () => {
        inspectorPanel('jaeger');
        button.click();
        button.focus({ preventScroll: true });
        $('inspectTabs').scrollIntoView({ block: 'start' });
      };
    }
  } catch {
    if (controller.signal.aborted) return;
    $('traceStats').textContent = remote ? msg('Jaeger has no spans for this request yet. Retry or open the trace directly.')
      : msg('No Jaeger spans were captured for this recording. Code and observed events are still available.');
    if (remote) $('retryTrace').hidden = false;
  }
}

function bindInspector(root, signal) {
  for (const button of $('inspectTabs').children) button.onclick = () => inspectorPanel(button.dataset.panel);
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !$('journey').hidden && !root.querySelector('dialog[open]')) $('back').click();
  }, { signal });
}

// Standalone only
if (typeof module !== 'undefined') module.exports = { spanTime, traceRange, spanStep, traceGroups };
else if ($('inspectTabs')) {
  bindInspector(document);
  liveTrace = (run, index, controller) => {
    const enabled = live && state.run === run;
    $('retryTrace').hidden = $('copyTrace').hidden = true;
    $('openTrace').hidden = !enabled;
    if (!enabled) return;
    const path = '/live/trace/' + state.id + '/' + (index + 1);
    $('openTrace').href = path + '/open';
    $('retryTrace').onclick = () => loadTrace(run, index);
    let current;
    return {
      async read() {
        const response = await fetch(path, { signal: controller.signal, cache: 'no-store' });
        if (!response.ok) throw Error('Trace unavailable');
        return response.json();
      },
      select(item) {
        current = item;
        $('openTrace').href = path + (item.link ? '/' + item.link : '') + '/open';
        $('copyTrace').hidden = !item.traceId;
        $('copyTrace').textContent = 'Copy trace ID';
        $('copyTrace').onclick = async () => {
          let label = 'ID copied ✓';
          try { await navigator.clipboard.writeText(item.traceId); }
          catch { label = item.traceId; }
          if (!controller.signal.aborted && current === item) $('copyTrace').textContent = label;
        };
      },
    };
  };
}
