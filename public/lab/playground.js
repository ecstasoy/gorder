'use strict';

const enabled = document.documentElement.hasAttribute('data-live');
const { runs, revision } = globalThis.orderRecording;
let timer, request, caseIndex = 0;

// Shared replay
const cases = Array.from($('cases').children);
let live = false;
let current, localControls, localTrace;

function showCase(index) {
  cases.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  render({ ...runs[index], stage: 'done' });
}

function settings() {
  return Object.fromEntries(['quantity', 'stock', 'seconds'].map(key => [key, $(key).valueAsNumber]));
}

function describeRequest() {
  const { quantity, stock, seconds } = settings();
  $('formHelp').textContent = !live ? msg('These inputs match the recording.')
    : !$('orderFields').disabled && !$('orderForm').checkValidity() ? msg('Use 1–20 items, 0–20 units in stock and a timeout of 12–60 seconds.')
    : quantity > stock ? msg('This request exceeds available stock. Check whether a reservation is created.')
    : msg('Send a RabbitMQ test payment after ordering, or wait {0} seconds for cancellation. No charge.', seconds);
  $('payload').textContent = JSON.stringify({ customer_id: 'diner', items: [{ id: 'lunch', quantity }] }, null, 2);
  const last = current?.events?.at(-1);
  $('response').textContent = !last || current.reply == null ? msg('No response yet.') : [
    msg('Last POST · HTTP 200 · {0} ms', current.reply),
    msg('Quantity {0} · initial stock {1}', current.settings.quantity, current.settings.stock),
    'errno = ' + current.errno,
    ...(last.status === 'rejected' ? [msg('No order ID returned.')] : [
      msg('Order ID returned.'),
      '', msg('Latest GET · HTTP 200'), 'status = ORDER_STATUS_' + last.status.toUpperCase(),
    ]),
  ].join('\n');
}

function showTrace(payment) {
  const spans = payment ? current.paymentSpans : current.spans;
  localTrace?.(payment);
  $('requestSpans').setAttribute('aria-pressed', !payment);
  $('paymentSpans').setAttribute('aria-pressed', payment);
  $('traceData').hidden = !spans?.length;
  if (!spans?.length) {
    $('traceStats').textContent = msg('Jaeger spans unavailable. The order and stock checks are shown above.');
    return;
  }
  $('traceScope').textContent = payment
    ? msg('The payment consumer starts an independent trace for the same order. The demo sent a test event through RabbitMQ.')
    : msg('Select a span for its timing and matching source. The stock checks above include polling time.');
  renderWaterfall(spans, false, !payment);
}

const outcomes = {
  idle: [msg('Ready to order'), msg('Create an order to see how much stock is held, confirmed or returned.')],
  creating: [msg('Creating order…'), msg('Setting up a fresh product and calling the Order API.')],
  pending: [msg('Awaiting payment'), msg('Pay before the cutoff or leave this order unpaid to see the hold expire.')],
  confirming: [msg('Confirming payment…'), msg('Waiting for Order and Stock to process the message.')],
  expiring: [msg('Payment window closed'), msg('Waiting for RabbitMQ to deliver the timeout and Stock to release the hold.')],
  tracing: [msg('Reading Jaeger…'), msg('The inventory check is complete. Collecting the measured spans.')],
  paid: [msg('Order paid'), msg('Stock confirmed the hold. No additional units were deducted.')],
  cancelled: [msg('Order cancelled'), msg('The payment timed out. Stock released the hold and restored the inventory.')],
  rejected: [msg('Insufficient stock'), msg('The request was rejected. No order or inventory hold was created.')],
  failed: [msg('Verification failed'), msg('The demo could not verify the final state. Check the local services before retrying.')],
};

function render(data) {
  const { stage, events = [] } = data;
  const active = !['done', 'failed', 'idle'].includes(stage);
  const last = events.at(-1);
  const outcome = stage === 'done' ? last.status : stage;
  if (data.settings && (!live || data.id !== current?.id)) {
    for (const [key, value] of Object.entries(data.settings)) $(key).value = value;
  }
  current = data;
  $('orderFields').disabled = !live || active;
  $('orderForm').querySelector('h2').textContent = live && stage === 'done' ? msg('Next order') : msg('Order details');
  localControls?.(data, active);
  $('stamp').hidden = !data.capturedAt;
  if (data.capturedAt) $('stamp').textContent = new Date(data.capturedAt).toLocaleString(locale);
  $('orderTitle').textContent = outcomes[outcome][0];
  $('orderHint').textContent = outcomes[outcome][1];
  $('orderBadge').textContent = last ? msg('{0} requested', data.settings.quantity) : active ? msg('In progress') : 'Order API';
  $('orderBadge').classList.toggle('active', active || outcome === 'rejected');
  $('stockReadout').hidden = !last;
  if (last) {
    $('remaining').textContent = data.settings.stock + ' → ' + last.available;
    $('units').replaceChildren(...Array.from({ length: data.settings.stock }, (_, i) => {
      const unit = document.createElement('i');
      if (i >= last.available) unit.className = last.hold;
      return unit;
    }));
  }
  $('observed').replaceChildren(...events.map(event => {
    const row = document.createElement('li');
    row.className = 'checked';
    const time = document.createElement('time');
    time.textContent = '+' + spanTime(event.at * 1000);
    row.append(({ pending: msg('Pending · stock held'), paid: msg('Paid · hold confirmed'), cancelled: msg('Cancelled · hold released'),
      rejected: msg('Rejected · no hold') })[event.status] + ' · ' + msg('{0} left', event.available), time);
    return row;
  }));
  describeRequest();
  $('jaeger').hidden = stage !== 'done';
  showFlow({ path: last?.status ?? 'pending', revision, ordinary: true, example: !last });
  if (stage === 'done') {
    $('paymentSpans').hidden = !data.paymentSpans?.length;
    $('traceGroups').hidden = $('paymentSpans').hidden;
    showTrace(false);
  }
}

$('requestSpans').onclick = () => showTrace(false);
$('paymentSpans').onclick = () => showTrace(true);

// Standalone only
localTrace = payment => {
  const link = payment ? current.paymentTrace : current.trace;
  $('openTrace').hidden = !live || !link;
  if (link) $('openTrace').href = '/live/order/' + current.id + (payment ? '/payment' : '/trace');
};
localControls = (data, active) => {
  const { stage } = data;
  $('readySteps').hidden = stage !== 'idle';
  $('paymentAction').hidden = stage !== 'pending';
  $('createOrder').disabled = active || data.busy;
  $('createOrder').textContent = active ? 'Order in progress…' : stage === 'done' ? 'Create another →' : 'Create order →';
  $('orderNotice').hidden = !data.busy;
  $('orderNotice').textContent = data.busy ? 'Flash Sale is running. You can place an order when it finishes.' : '';
};

function countdown() {
  if (current?.stage !== 'pending') return;
  const seconds = Math.max(0, Math.ceil((current.deadline - Date.now()) / 1000));
  $('timeLeft').textContent = seconds + 's to pay';
  $('sendPayment').disabled = !seconds || !!request;
}

async function sync(action) {
  clearTimeout(timer);
  request?.abort();
  const controller = request = new AbortController();
  const signal = controller.signal;
  if (action) $('sendPayment').disabled = $('createOrder').disabled = true;
  try {
    if (action) {
      const res = await fetch('/live/order/' + action, { method: 'POST', headers: { 'X-Gorder-Lab': '1' }, signal });
      if (!res.ok && res.status !== 409) throw Error();
    }
    const res = await fetch('/live/order', { signal, cache: 'no-store' });
    if (!res.ok) throw Error();
    const data = await res.json();
    if (signal.aborted) return;
    if (action || !current || data.id !== current.id || data.stage !== current.stage || data.busy !== current.busy) render(data);
  } catch {
    if (signal.aborted) return;
    $('orderNotice').hidden = false;
    $('orderNotice').textContent = 'Cannot reach the local services. Reconnecting…';
    $('createOrder').disabled = $('sendPayment').disabled = true;
    current = undefined;
  } finally {
    if (!signal.aborted) {
      request = undefined;
      countdown();
      timer = setTimeout(sync, current && !['idle', 'failed', 'done'].includes(current.stage) ? 500 : 2500);
    }
  }
}

function switchMode(useLive) {
  if (useLive && !enabled) return $('setup').showModal();
  clearTimeout(timer);
  request?.abort();
  current = request = undefined;
  live = useLive;
  $('replayMode').setAttribute('aria-pressed', !live);
  $('liveMode').setAttribute('aria-pressed', live);
  $('originLabel').textContent = live ? 'Live run' : 'Recorded order';
  $('cases').hidden = $('adjust').hidden = live;
  $('createOrder').hidden = !live;
  if (live) {
    $('orderForm').reset();
    render({ stage: 'idle' });
    $('orderFields').disabled = $('createOrder').disabled = true;
    sync();
  } else {
    showCase(caseIndex);
  }
}

$('orderForm').onsubmit = event => {
  event.preventDefault();
  if (!live || $('createOrder').disabled) return;
  const { quantity, stock, seconds } = settings();
  sync([quantity, stock, seconds].join('/'));
};
$('orderForm').oninput = describeRequest;
$('sendPayment').onclick = () => sync(current.id + '/pay');
$('stripeLink').onclick = () => $('stripeSetup').showModal();
$('liveMode').onclick = $('adjust').onclick = () => switchMode(true);
$('replayMode').onclick = () => switchMode(false);
cases.forEach((button, i) => button.onclick = () => { caseIndex = i; switchMode(false); });
switchMode(enabled);
