'use strict';

const $ = id => document.getElementById(id);
const live = document.documentElement.hasAttribute('data-live');
const pageLinks = { playground: 'playground.html', 'flash-sale': 'index.html' };
const signal = undefined;
const msg = text => text;
const query = new URLSearchParams(location.search);
const navigate = params => {
  const url = new URL(location.href);
  url.search = params;
  url.hash = '';
  history.replaceState(history.state, '', url);
};

// Shared replay

// Preserve the same services and route highlights in the two-column mobile map.
const positions = Array.from($('topology').querySelectorAll('[data-compact]'), el => {
  const attr = el.localName === 'path' ? 'd' : 'transform';
  return { el, attr, desktop: el.getAttribute(attr) ?? '' };
});
function layout() {
  const compact = getComputedStyle($('topology')).getPropertyValue('--compact').trim() === '1';
  $('topology').setAttribute('viewBox', compact ? '-40 0 496 648' : '0 0 1014 370');
  for (const { el, attr, desktop } of positions) {
    el.setAttribute(attr, compact ? el.dataset.compact : desktop);
  }
}
const layoutObserver = new ResizeObserver(layout);
layoutObserver.observe($('topology').parentElement);
signal?.addEventListener('abort', () => layoutObserver.disconnect(), { once: true });
layout();

const routes = {
  all: [$('pathTitle').textContent, $('pathNote').textContent],
  order: [msg('A regular order returns an order ID'), msg('Order looks up the item and reserves stock over gRPC. It writes the order and outbox to MongoDB in one transaction. The outbox worker publishes events to RabbitMQ.')],
  flash: [msg('A claim token comes first'), msg('A Redis Lua script admits one claim per customer while slots last. RabbitMQ delivers the accepted claim to an Order worker, which reserves inventory and writes the order.')],
  stripe: [msg('A signed callback confirms payment'), msg('Payment creates a Stripe session and sends the checkout link to Order. After verifying the webhook, Payment publishes order.paid. Order records payment and confirms the existing hold with Stock.')],
  recovery: [msg('A missed release gets another chance'), msg('RabbitMQ delivers a timeout for an unpaid order. Order saves the cancellation and asks Stock to release the hold. If that call fails, the reconciliation worker reads MongoDB and retries the release.')],
};
function exampleURL(example, code = false) {
  if (!pageLinks['flash-sale']) return '';
  const url = new URL(pageLinks['flash-sale'], document.baseURI);
  const { scenario, outcome, trace, decision, step } = example.dataset;
  url.searchParams.set('scenario', scenario);
  if (example.dataset.record) url.searchParams.set('record', example.dataset.record);
  url.searchParams.set('example', outcome);
  url.searchParams.set('trace', trace ?? 'claim');
  url.searchParams.set('from', decision);
  if (code) url.searchParams.set('step', step);
  return url.href;
}

function showPath(key) {
  if (key === 'stripe' && pageLinks['flash-sale']) {
    $('tryPath').hidden = false;
    $('tryPath').href = exampleURL($('paymentReplay'));
    $('tryPath').textContent = msg('Replay Stripe payment →');
    return;
  }
  const href = pageLinks[key === 'order' ? 'playground' : 'flash-sale'];
  $('tryPath').hidden = !href;
  if (href) $('tryPath').href = href;
  $('tryPath').textContent = (key === 'order' ? msg('Order') : msg('Flash Sale')) + ' →';
}
showPath('all');
for (const button of $('routes').children) {
  button.onclick = () => {
    const key = button.dataset.route;
    for (const other of $('routes').children) other.setAttribute('aria-pressed', other === button);
    for (const part of $('topology').querySelectorAll('[data-path]')) {
      part.classList.toggle('muted', key !== 'all' && !part.dataset.path.split(' ').includes(key));
    }
    [$('pathTitle').textContent, $('pathNote').textContent] = routes[key];
    showPath(key);
  };
}

const decisions = [...$('decisions').querySelectorAll('details')];
const paymentReplay = $('paymentReplay');
paymentReplay.hidden = !pageLinks['flash-sale'];
if (!paymentReplay.hidden) paymentReplay.href = exampleURL(paymentReplay);
for (const item of decisions) {
  for (const link of item.querySelectorAll('a')) {
    link.hidden = !pageLinks['flash-sale'];
    if (!link.hidden) link.href = exampleURL(item, link.hasAttribute('data-code'));
  }
  item.querySelector('summary').onclick = () => {
    const params = new URLSearchParams();
    if (!item.open) params.set('decision', item.dataset.decision);
    navigate?.(params);
  };
}

function openDecision(name) {
  const target = decisions.find(item => item.dataset.decision === name);
  if (target) target.open = true;
  if (name === 'decisions') navigate?.(new URLSearchParams());
  const section = target ?? (name === 'stripe' ? paymentReplay : $('decisions'));
  section.scrollIntoView({ block: 'start' });
  (target?.querySelector('summary') ?? section).focus({ preventScroll: true });
}
$('jumpDecisions').onclick = () => openDecision('decisions');
const initialDecision = query.get('decision');
if (initialDecision === 'stripe' || decisions.some(item => item.dataset.decision === initialDecision)) {
  navigate?.(new URLSearchParams({ decision: initialDecision }));
  openDecision(initialDecision);
} else navigate?.(new URLSearchParams());

const services = {
  order: ['Order', msg('Order API and workers')],
  stock: ['Stock', msg('Catalog and inventory')],
  payment: ['Payment', msg('Optional Stripe integration')],
  rabbit: ['RabbitMQ', msg('Events and delayed messages')],
  redis: ['Redis', msg('Flash sale admission')],
  mongo: ['MongoDB', msg('Orders and outbox')],
  mysql: ['MySQL', msg('Stock and reservations')],
  consul: ['Consul', msg('Service discovery')],
  jaeger: ['Jaeger', msg('Distributed traces')],
};

function listServices(states) {
  $('servicesList').replaceChildren(...Object.entries(services).map(([key, [name, description]]) => {
    const item = document.createElement('li');
    const title = document.createElement('b');
    title.textContent = name;
    const role = document.createElement('p');
    role.textContent = description;
    item.append(title, role);
    if (live) {
      const label = document.createElement('span');
      const state = states ? states[key] ?? (key === 'payment' ? 'off' : 'missing') : 'unknown';
      label.className = 'tag ' + state;
      label.textContent = state[0].toUpperCase() + state.slice(1);
      item.append(label);
    }
    return item;
  }));
}

listServices();

// Standalone only
async function refresh() {
  $('refresh').disabled = true;
  $('statusNote').textContent = 'Reading the local Docker Compose project…';
  try {
    const response = await fetch('/live/system', { cache: 'no-store' });
    if (!response.ok) throw Error();
    const data = await response.json();
    listServices(data.services);
    $('statusNote').textContent = 'Checked at ' + new Date(data.checkedAt).toLocaleTimeString() +
      ' · Healthy means a Docker health check passed. Running only confirms the container is up.';
  } catch {
    listServices();
    $('statusNote').textContent = 'Local status unavailable. Check the local server and Docker, then refresh.';
  } finally {
    $('refresh').disabled = false;
  }
}

if (live) {
  $('runtimeTitle').textContent = 'Local containers';
  $('refresh').hidden = false;
  $('refresh').onclick = refresh;
  refresh();
}
