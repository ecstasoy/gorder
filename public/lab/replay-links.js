// Shared replay
// Unnumbered links refer to the original 30-request run. Retired recording
// links open the latest map without reusing another run's order or span.
function stripeSelection(query, original, latest) {
  if (latest && query.get('scenario') === 'stripe' && query.getAll('scenario').length === 1 &&
      query.getAll('record').length === 1) {
    return { capture: latest, recordId: '3' };
  }
  return { capture: original };
}

function pickRecording(stripe, query, change, original, latest) {
  $('recordPicker').hidden = !stripe || !latest;
  if (!stripe) return;
  const selection = stripeSelection(query, original, latest);
  const select = $('stripeRecord');
  select.value = selection.recordId ?? '';
  select.onchange = () => {
    const next = new URLSearchParams({ scenario: 'stripe' });
    if (select.value) next.set('record', select.value);
    if (query.get('from') === 'stripe') next.set('from', 'stripe');
    change(next);
  };
  return selection;
}

// A request alias also lets a visitor share a rejection that has no order.
function replayTarget(run, query, recordId) {
  if (query.has('record') && (query.getAll('record').length !== 1 || query.get('record') !== recordId)) return;
  // Overview examples follow the outcome even after a fresh capture renumbers orders.
  if (query.has('example') && !query.has('order') && !query.has('request')) {
    const example = query.get('example');
    const row = run.requests.find(r => {
      if (example === 'duplicate') return r.outcome === 'duplicate';
      if (!r.order) return false;
      const [status, hold] = run.snapshots[2].states[r.order - 1];
      return example === (status === 'paid' ? 'paid' : hold === 'held' ? 'recovery' : 'timeout');
    });
    if (!row) return;
    query = new URLSearchParams(query);
    query.set('request', run.requests.indexOf(row) + 1);
  }
  const order = query.get('order');
  const request = query.get('request');
  const valid = value => /^[1-9]\d{0,2}$/.test(value);
  if (query.getAll('order').length + query.getAll('request').length !== 1) return;
  const index = order !== null ? (valid(order) ? run.requests.findIndex(r => r.order === Number(order)) : -1)
    : valid(request) ? Number(request) - 1 : -1;
  const row = run.requests[index];
  if (!row) return;
  if (query.getAll('trace').length > 1 || query.getAll('attempt').length > 1) return;
  const trace = query.get('trace') ?? 'claim';
  const related = run.orderTraces?.[row.order - 1] ?? [];
  const records = trace === 'claim' ? [{ spans: run.traces?.[index] }] : related.filter(item =>
    trace === 'checks' ? ['release', 'confirm'].includes(item.kind) : ['webhook', 'payment'].includes(trace) && item.kind === trace);
  const attempt = query.get('attempt') ?? '1';
  if (!valid(attempt) || Number(attempt) > records.length || query.getAll('span').length > 1) return;
  const spans = records[Number(attempt) - 1].spans;
  const requested = query.get('span');
  if (requested !== null && (!valid(requested) || Number(requested) > spans.length)) return;
  // A span number is its one-based position in this trace, never a Jaeger ID.
  const operation = query.has('example') && {
    redis: 'redis.flash.reserve', stock: 'mysql.stock.reserve', outbox: 'mongodb.orders.insert',
    timeout: 'rabbitmq.order.payment.timeout.consume', reconcile: 'order.reconcile.release',
  }[query.get('from')];
  const span = requested ? Number(requested) : spans.findIndex(s => s.operation === operation) + 1;
  return { index, trace, attempt: Number(attempt), span, full: query.get('range') === 'full',
    step: query.get('step'), events: query.get('view') === 'events' };
}

function bindReplay(run, scenario, query, navigate, overviewURL, container, recordId) {
  const callback = $('showCallback');
  if (scenario === 'stripe') {
    callback.hidden = false;
    callback.textContent = msg('Payment callback · #{0} →', pad(run.payment.order));
    callback.onclick = () => {
      $('seek').value = $('seek').max;
      $('seek').oninput({ target: $('seek') });
      $('grid').children[run.requests.findIndex(r => r.order === run.payment.order)].click();
      $('trace').click();
      $('traceGroups').querySelector('[data-group=webhook]')?.click();
    };
  }
  const target = replayTarget(run, query, recordId);
  if (target) {
    $('grid').children[target.index].click();
    $('trace').click();
    const group = [...$('traceGroups').children].find(b => b.dataset.group === target.trace);
    if (group) group.click();
    if (target.attempt > 1) {
      $('traceAttempt').selectedIndex = target.attempt - 1;
      $('traceAttempt').onchange();
    }
    if (!$('scope').parentElement.hidden && (target.full || target.span > $('waterfall').children.length)) {
      $('fullRange').click();
    }
    if (target.span > 1) $('waterfall').children[target.span - 1]?.click();
    if (target.step && flow.route.includes(target.step)) focusCode(target.step);
    else if (target.events) inspectorPanel('events');
  }

  return bindShare(query, navigate, overviewURL, container, params => {
    if (scenario !== 'limited' || !$('journey').hidden) params.set('scenario', scenario);
    if (recordId) params.set('record', recordId);
    if (!$('journey').hidden) {
      const index = Number($('journey').dataset.index);
      const { order } = run.requests[index];
      params.set(order ? 'order' : 'request', order ?? index + 1);
      const selected = $('traceGroups').querySelector('[aria-pressed=true]');
      params.set('trace', selected?.dataset.group ?? 'claim');
      const attempt = $('traceAttempt');
      if (!attempt.hidden && attempt.selectedIndex > 0) params.set('attempt', attempt.selectedIndex + 1);
      if (!$('scope').parentElement.hidden && $('fullRange').getAttribute('aria-pressed') === 'true') params.set('range', 'full');
      const span = [...$('waterfall').children].findIndex(row => row.getAttribute('aria-pressed') === 'true');
      if (span > 0) params.set('span', span + 1);
      if (!$('traceFlow').hidden) params.set('step', flow.route[flow.selected]);
      if (!$('events').hidden) params.set('view', 'events');
    }
  });
}

function bindShare(query, navigate, overviewURL, container, selection) {
  const from = ['redis', 'stock', 'outbox', 'timeout', 'reconcile', 'stripe'].includes(query.get('from')) && query.get('from');
  const back = $('decisionBack');
  back.hidden = !overviewURL;
  if (overviewURL) {
    const url = new URL(overviewURL, document.baseURI);
    if (from) url.searchParams.set('decision', from);
    back.href = url.href;
    back.textContent = from ? msg('← Back to overview') : msg('← System Overview');
  }
  const codeBack = $('codeBack');
  codeBack.hidden = !from || !overviewURL;
  if (!codeBack.hidden) {
    codeBack.href = back.href;
    codeBack.textContent = back.textContent;
  }
  const copy = $('copyReplay');
  copy.hidden = !navigate;
  function sync() {
    const params = new URLSearchParams();
    selection(params);
    if (from) params.set('from', from);
    navigate?.(params);
  }
  sync();
  function changed(event) {
    if (event.target === copy || event.target === $('shareURL')) return;
    $('shareURL').hidden = true;
    copy.textContent = msg('Copy replay link');
    sync();
  }
  copy.onclick = async () => {
    sync();
    const url = location.href;
    try {
      await navigator.clipboard.writeText(url);
      if (url === location.href) copy.textContent = msg('Link copied');
    } catch {
      if (url !== location.href) return;
      $('shareURL').hidden = false;
      $('shareURL').value = url;
      $('shareURL').select();
    }
  };
  container.addEventListener('click', changed);
  container.addEventListener('change', changed);
  return () => {
    container.removeEventListener('click', changed);
    container.removeEventListener('change', changed);
    $('shareURL').hidden = true;
    copy.textContent = msg('Copy replay link');
    copy.hidden = back.hidden = codeBack.hidden = $('showCallback').hidden = true;
  };
}

// Standalone only
if (typeof module !== 'undefined') module.exports = { replayTarget, stripeSelection };
