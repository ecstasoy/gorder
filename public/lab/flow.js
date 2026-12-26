'use strict';

const $ = id => document.getElementById(id);
let linkSource = (globalThis.recording ?? globalThis.orderRecording)?.modified === false;
const locale = 'en';
const msg = (text, ...values) => text.replace(/\{(\d+)\}/g, (_, n) => values[n]);

// Shared replay

// The arrows show processing order. The times in the timeline below are the
// collector's observations, not per-service timings or distributed spans.
const flowNodes = {
  ordinary: ['Order API', msg('Create order'), 'service', msg('The regular endpoint validates the items and calls the order command directly. The response includes an order ID on success.')],
  catalog: ['Stock · gRPC', msg('Look up items'), 'service', msg('Order looks up the product in Stock and combines the catalog information with the quantity in the request.')],
  api: ['Order API', msg('Validate request'), 'service', msg('The client posts one claim. Order validates the diner, activity and quantity before looking up the activity.')],
  reserve: ['Redis · Lua', msg('Reserve one slot'), 'store', msg('The Lua script checks the claim marker and available slots, decrements the activity counter and records this diner’s token atomically.')],
  duplicate: ['Redis · Lua', msg('Marker exists'), 'warning', msg('The diner already has a marker. The script returns −3 before it can deduct another slot.')],
  sold_out: ['Redis · Lua', msg('No slots left'), 'warning', msg('Available stock is below the requested quantity. Redis returns −2 without changing the counter.')],
  reject: ['Order API', msg('Reject claim'), 'warning', msg('Order maps the Redis result to the HTTP response. No token is issued and no message is sent to the queue.')],
  publish: ['RabbitMQ', 'flash.order.created', 'queue', msg('Order publishes the token, diner, activity and items. The HTTP response lets the client poll for the eventual outcome.')],
  worker: [msg('Order worker'), msg('Read claim'), 'service', msg('A queue consumer decodes the message and runs the flash-order command for the same diner and items.')],
  hold: ['Stock · MySQL', msg('Hold inventory'), 'store', msg('Stock records a reservation keyed by order ID. A conditional update deducts inventory only when there is enough stock.')],
  write: ['MongoDB', msg('Order + outbox'), 'store', msg('Order writes the pending order and outgoing events in a single transaction. A separate worker delivers the events.')],
  undo: ['Stock · MySQL', msg('Release hold'), 'warning', msg('The MongoDB transaction failed after reservation. Order calls Stock to release the hold using the pending order ID.')],
  restore: ['Redis', msg('Restore slot'), 'store', msg('The worker compensates the Redis reservation and stores a failed polling result under the original token.')],
  checkout: ['Stripe Checkout', msg('Create session'), 'service', msg('Payment uses the selected order to create a sandbox payment link and writes it back over gRPC.')],
  webhook: ['Payment', msg('Check signature'), 'service', msg('Payment verifies the signed Stripe body before handling checkout.session.completed. A redirect alone cannot confirm payment.')],
  event: ['RabbitMQ', 'order.paid', 'queue', msg('Payment publishes the paid order ID and customer ID from the verified session metadata.')],
  paid: [msg('Order worker'), msg('Consume order.paid'), 'queue', msg('The Order consumer uses the order ID and diner ID from the payment event to dispatch the confirmation command.')],
  confirm: ['Stock · MySQL', msg('Confirm hold'), 'store', msg('After recording payment in MongoDB, Order asks Stock to confirm the existing reservation. The final snapshot checks both states.')],
  guard: ['Order', msg('Keep paid order'), 'service', msg('The timeout consumer also sees the paid order. The cancellation guard skips it because the order is no longer pending.')],
  timeout: ['RabbitMQ', msg('Payment timeout'), 'queue', msg('The delay queue dead-letters the message. Order reads its ID and customer ID and invokes cancellation.')],
  cancel: ['Order', msg('Cancel unpaid'), 'service', msg('Order persists the cancellation, then calls Stock to release the reservation. A failed release is logged for reconciliation.')],
  release: ['Stock · MySQL', msg('Return inventory'), 'store', msg('Stock restores the quantity for a held reservation inside a transaction. It leaves the Redis admission counter unchanged.')],
  retry: [msg('Reconciler'), msg('Retry release'), 'service', msg('The worker finds cancelled orders and retries Stock.Release. In this run, the first retry also failed before the demo removed the trigger.')],
  check: [msg('Reconciler'), msg('Check reservation'), 'service', msg('The worker checks terminal orders. It confirms paid reservations and releases cancelled ones. A check can succeed without changing inventory.')],
};

function flowPath(path, stripe, ordinary = false) {
  if (ordinary) {
    const steps = ['ordinary', 'catalog', 'hold'];
    if (path === 'rejected') return steps;
    steps.push('write');
    if (path === 'paid') return steps.concat('paid', 'confirm');
    if (path === 'cancelled') return steps.concat('timeout', 'cancel', 'release');
    return steps;
  }
  if (path === 'waiting') return [];
  if (path === 'sent') return ['api'];
  if (['sold_out', 'duplicate'].includes(path)) return ['api', path, 'reject'];
  const route = ['api', 'reserve', 'publish'];
  if (path === 'accepted') return route;
  route.push('worker', 'hold', 'write');
  if (path === 'rollback') return route.concat('undo', 'restore');
  if (path === 'paid') return route.concat(stripe ? ['checkout', 'webhook', 'event'] : [], 'paid', 'confirm', 'guard');
  return route.concat('timeout', 'cancel', ...(path === 'recovery' ? ['retry'] : []), 'release');
}

let flow;
function showFlow({ path, stripe, index, revision, example = false, ordinary = false }) {
  const route = flowPath(path, stripe, ordinary);
  flow = { route, path, revision };
  $('flowIdentity').textContent = example ? msg('Example path') : ordinary ? msg('Regular order') : msg('Request #{0}', pad(index + 1));
  $('flowCaption').textContent = !route.length ? msg('This request has not been sent yet.') : example
    ? msg('Explore a possible path for this scenario. Select a step to inspect its source.')
    : msg('This path follows the request outcome and implementation. Select a step to inspect its source.');
  $('codePanel').hidden = $('diagram').hidden = !route.length;
  if (!route.length) return;
  const preferred = { duplicate: 'duplicate', sold_out: 'sold_out', rollback: 'undo', recovery: 'retry',
    paid: stripe ? 'webhook' : 'confirm', timeout: 'cancel', accepted: 'publish', sent: 'api' };
  flow.selected = Math.max(0, route.indexOf(preferred[path] ?? { rejected: 'hold', cancelled: 'cancel' }[path]));
  drawFlow();
  selectCode(flow.selected);
}

function drawFlow() {
  if (!flow?.route.length) return;
  const svg = $('diagram');
  const { route, path } = flow;
  const maxColumns = svg.parentElement.clientWidth < 500 ? 2 : svg.parentElement.clientWidth < 820 ? 3 : 5;
  const columns = Math.min(maxColumns, Math.ceil(route.length / Math.ceil(route.length / maxColumns)));
  const rows = Math.ceil(route.length / columns);
  const width = 164, height = 64, dx = width + 36, dy = height + 40;
  const canvas = dx * columns - 36;
  svg.setAttribute('viewBox', '-2 -2 ' + (canvas + 4) + ' ' + (dy * rows - 36));
  svg.style.maxWidth = (canvas + 4) + 'px';
  const points = route.map((_, i) => {
    const row = Math.floor(i / columns);
    const col = row % 2 ? columns - 1 - i % columns : i % columns;
    return [col * dx, row * dy];
  });
  const arrows = points.slice(1).map(([x, y], i) => {
    const [px, py] = points[i];
    const line = y !== py ? [x + width / 2, py + height + 3, x + width / 2, y - 6]
      : x > px ? [px + width + 3, y + height / 2, x - 6, y + height / 2]
      : [px - 3, y + height / 2, x + width + 6, y + height / 2];
    return '<path d="M' + line.join(' ') + '" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#arrow)"/>';
  });
  const nodes = route.map((key, i) => {
    let [name, action, kind] = flowNodes[key];
    if (key === 'hold' && path === 'rejected') { action = msg('Insufficient stock'); kind = 'warning'; }
    if (key === 'write' && path === 'rollback') { action = msg('Write rejected'); kind = 'warning'; }
    if (key === 'cancel' && path === 'recovery') { action = msg('Release blocked'); kind = 'warning'; }
    return '<g class="node ' + kind + '" transform="translate(' + points[i].join(' ') + ')" role="button" tabindex="0" aria-pressed="' +
      (i === flow.selected) + '" aria-label="' + (i + 1) + '. ' + name + ' · ' + action + '">' +
      '<rect width="164" height="64" rx="10"/><circle cx="18" cy="20" r="10"/>' +
      '<text x="18" y="24" class="nodeIndex">' + (i + 1) + '</text><text x="34" y="25">' + name + '</text>' +
      '<text x="12" y="48" class="nodeAction">' + action + '</text></g>';
  });
  svg.innerHTML = '<defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
    '<path d="M0 0L10 5L0 10Z" fill="var(--muted)"/></marker></defs>' + arrows.join('') + nodes.join('');
  svg.querySelectorAll('.node').forEach((node, i) => {
    node.onclick = () => {
      selectCode(i);
      if ($('codePanel').getBoundingClientRect().top > window.innerHeight - 100) {
        const panel = $('codePanel');
  const target = panel.offsetHeight > window.innerHeight - 60 ? $('sourceCode').querySelector('.highlight') : panel;
  target.scrollIntoView({ block: 'center' });
      }
    };
    node.onkeydown = event => {
      if (!['Enter', ' '].includes(event.key)) return;
      event.preventDefault();
      // Use the same bubbling event as a pointer click so the replay URL follows the selection.
      node.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    };
  });
}

function selectCode(index) {
  const { route, path, revision } = flow;
  flow.selected = index;
  const key = route[index];
  let [name, action, , note] = flowNodes[key];
  if (key === 'hold' && path === 'rejected') {
    action = msg('Insufficient stock');
    note = msg('The conditional update found too few units. Stock rejects the reservation and Order never writes an order.');
  }
  const { file, start, focus, lines } = labSources[key];
  const highlight = key === 'reject' && path === 'duplicate' ? 490 : focus;
  const end = start + lines.length - 1;
  $('diagram').querySelectorAll('.node').forEach((node, i) => node.setAttribute('aria-pressed', i === index));
  $('stepNumber').textContent = msg('Step {0} / {1}', index + 1, route.length);
  $('stepTitle').textContent = name + ' · ' + (key === 'write' && path === 'rollback' ? msg('Write rejected') : action);
  $('stepNote').textContent = key === 'write' && path === 'rollback'
    ? msg('MongoDB rejects this diner’s order. The transaction aborts before the outbox can publish an order event.') : note;
  $('stepSource').hidden = !linkSource;
  if (linkSource) {
    $('stepSource').href = 'https://github.com/ecstasoy/gorder/blob/' + revision + '/internal/' + file + '#L' + start + '-L' + end;
    $('stepSource').textContent = 'GitHub · ' + revision.slice(0, 7) + ' ↗';
  }
  $('stepPrev').disabled = !index;
  $('stepNext').disabled = index === route.length - 1;
  $('stepPrev').onclick = () => selectCode(index - 1);
  $('stepNext').onclick = () => selectCode(index + 1);
  $('fileName').textContent = file + ' · L' + start + '–' + end;
  $('language').textContent = file.includes('redis/') ? 'Lua' : 'Go';
  const indent = Math.min(...lines.filter(Boolean).map(line => line.match(/^\s*/)[0].length));
  $('sourceCode').replaceChildren(...lines.map((line, i) => {
    const row = document.createElement('span');
    row.dataset.line = start + i;
    row.classList.toggle('highlight', start + i === highlight);
    row.textContent = line.slice(indent) + '\n';
    return row;
  }));
}

function focusCode(key) {
  if ($('journey') && !$('journey').hidden) inspectorPanel('traceFlow');
  const index = flow.route.indexOf(key);
  if (index >= 0) selectCode(index);
  $('diagram').querySelector('[aria-pressed=true]')?.focus({ preventScroll: true });
  const panel = $('codePanel');
  const target = panel.offsetHeight > window.innerHeight - 60 ? $('sourceCode').querySelector('.highlight') : panel;
  target.scrollIntoView({ block: 'center' });
}

// Standalone only
if (typeof module !== 'undefined') module.exports = { flowPath, flowNodes };
else window.addEventListener('resize', drawFlow);
