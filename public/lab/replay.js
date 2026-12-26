// Shared by the form, the loopback server and the recording verifier.
function experimentSettings(scenario, input = {}, stripe = false) {
  const keys = ['requests', 'quota', 'concurrency', 'diners', 'seconds'];
  if (!['limited', 'repeat', 'rollback'].includes(scenario) ||
      Object.keys(input).some(key => !keys.includes(key))) throw Error('Unknown experiment setting');
  function integer(key, fallback, min, max) {
    const value = Object.hasOwn(input, key) ? input[key] : fallback;
    if (!Number.isInteger(value) || value < min || value > max) throw Error(key + ' must be between ' + min + ' and ' + max);
    return value;
  }
  const requests = integer('requests', 100, 10, 200);
  const quota = integer('quota', Math.min(12, requests), 4, Math.min(20, requests));
  const concurrency = integer('concurrency', Math.min(100, requests), 1, Math.min(100, requests));
  const maxDiners = Math.min(quota, Math.floor(requests / 2));
  const diners = scenario === 'repeat' ? integer('diners', Math.min(10, maxDiners), 3, maxDiners)
    : integer('diners', requests, requests, requests);
  const seconds = stripe ? integer('seconds', 1860, 1860, 1860) : integer('seconds', 16, 12, 60);
  return { requests, quota, concurrency, diners, seconds };
}

// Reject incomplete evidence rather than replaying a partial run as a success.
function verify(run) {
  const { scenario, requests, quota, before, after, snapshots, rollback, release } = run;
  const repeated = scenario === 'repeat';
  const fault = scenario === 'rollback';
  const time = t => Number.isSafeInteger(t) && t >= 0;
  const settings = experimentSettings(scenario, run.settings, run.payment?.provider === 'stripe');
  if (requests.length !== settings.requests || quota !== settings.quota ||
      (run.settings && run.timeout !== settings.seconds * 1000) || before.mysql !== quota || before.redis !== quota ||
      !Number.isFinite(Date.parse(run.capturedAt)) || !/^[0-9a-f]{40}$/.test(run.revision)) {
    throw new Error('Unexpected experiment setup');
  }
  const orders = new Set();
  const accepted = new Set();
  const attempts = new Map();
  let failures = 0;
  for (const r of requests) {
    if (!time(r.sent) || !time(r.reply) || r.sent > r.reply) throw new Error('Invalid timing');
    if (!Number.isInteger(r.diner) || r.diner < 1 || r.diner > settings.diners) throw new Error('Invalid diner');
    attempts.set(r.diner, (attempts.get(r.diner) || 0) + 1);
    if (r.outcome === (repeated ? 'duplicate' : 'sold_out')) {
      if (r.order || r.observed !== undefined || r.reservation || r.payment) throw new Error('Rejected request has an order');
      continue;
    }
    if (accepted.has(r.diner) || !time(r.observed) || r.observed < r.reply) throw new Error('Invalid acceptance');
    accepted.add(r.diner);
    if (fault && r.outcome === 'failed' && r.reservation === 'released' && !r.order && !r.payment) {
      failures++;
      continue;
    }
    if (r.outcome !== 'created' || !Number.isInteger(r.order) || r.order < 1 || orders.has(r.order) ||
        r.units !== 1 || r.payment !== 'pending' || r.reservation !== 'held') throw new Error('Unverified order');
    orders.add(r.order);
  }
  if (orders.size > quota) throw new Error('Over quota by ' + (orders.size - quota) + ' lunches');
  if (attempts.size !== settings.diners || [...attempts].some(([diner, n]) =>
      n !== Math.floor((requests.length - diner) / settings.diners) + 1) ||
      accepted.size !== (repeated ? settings.diners : quota) || Math.max(...orders) !== orders.size ||
      failures !== Number(fault) || (fault && (rollback?.exhausted !== 0 || rollback.markerRemoved !== true ||
        !time(rollback.exhaustedAt) || rollback.exhaustedAt < Math.max(...requests.map(r => r.reply)) ||
        rollback.exhaustedAt > requests.find(r => r.outcome === 'failed').observed))) {
    throw new Error('Unexpected claims or incomplete rollback');
  }
  if (after.mysql !== quota - orders.size || after.redis !== quota - orders.size) throw new Error('Inventory mismatch');

  // Live results fetch traces separately. If bundled, each trace must belong
  // to a single claim and contain only local parent indexes and relative times.
  function validTrace(spans) {
    return Array.isArray(spans) && spans.length > 0 && spans[0].start === 0 &&
      spans.filter(s => s.parent === null).length === 1 &&
      spans.every((s, i) => time(s.start) && time(s.duration) && (!i || s.start >= spans[i - 1].start) &&
        (s.parent === null || (time(s.parent) && s.parent < spans.length && s.parent !== i)));
  }
  if (run.traces !== undefined) {
    if (!Array.isArray(run.traces) || run.traces.length !== requests.length) throw Error('Missing request traces');
    for (const spans of run.traces) {
      if (!validTrace(spans) ||
          !spans.some(s => s.parent === null && s.operation === 'POST /flash-sale/activities/:activity_id/orders') ||
          !spans.some(s => s.service === 'stock') || !spans.some(s => s.operation === 'redis.flash.reserve')) {
        throw Error('Invalid recorded trace');
      }
    }
  }

  // Each row is indexed by local order number. Follow the same order across
  // the four reads, with exactly one paid order and one delayed release.
  let previous = Math.max(...requests.map(r => r.observed ?? r.reply));
  if (snapshots.length !== 4 || !time(run.timeout) || !run.timeout) throw new Error('Missing snapshots');
  const paths = snapshots[2].states.map(([status, hold]) =>
    status === 'paid' ? 'paid' : hold === 'held' ? 'recovery' : 'timeout');
  if (paths.filter(p => p === 'paid').length !== 1 || paths.filter(p => p === 'recovery').length !== 1) {
    throw new Error('Missing comparison orders');
  }
  if (run.payment && (run.payment.order !== paths.indexOf('paid') + 1 ||
      typeof run.payment.automatic !== 'boolean' || (run.payment.automatic && run.payment.order !== 1))) {
    throw new Error('Test payment does not match the paid order');
  }
  const stripe = run.payment?.provider === 'stripe';
  if (run.orderTraces !== undefined) {
    const roots = { webhook: 'POST /api/webhook', payment: 'rabbitmq.order.paid.consume',
      confirm: 'order.reconcile.confirm', release: 'order.reconcile.release' };
    if (!Array.isArray(run.orderTraces) || run.orderTraces.length !== orders.size) throw Error('Missing order traces');
    run.orderTraces.forEach((related, index) => {
      const kinds = paths[index] === 'paid' ? [stripe ? 'webhook' : 'payment', 'confirm'] : ['release'];
      if (!Array.isArray(related) || related.some(({ kind, at, spans }, i) =>
        !kinds.includes(kind) || !time(at) || at > (snapshots[3].at + 1) * 1000 ||
        (i && at < related[i - 1].at) || !validTrace(spans) ||
        !spans.some(s => s.parent === null && s.operation === roots[kind]))) throw Error('Invalid linked order trace');
    });
  }
  if (stripe && (run.payment.automatic || run.payment.webhook !== true || !time(run.payment.closedAt) ||
      run.payment.closedAt < snapshots[1].at || run.payment.closedAt > snapshots[2].at || run.payment.closedAt >= run.timeout)) {
    throw new Error('Missing Stripe payment or window closure evidence');
  }
  if (release?.order !== paths.indexOf('recovery') + 1 || release.cancelFailed !== true ||
      release.retryFailed !== true || !time(release.unblockedAt) ||
      release.unblockedAt < snapshots[2].at || release.unblockedAt > snapshots[3].at ||
      (!stripe && snapshots[2].at < run.timeout)) {
    throw new Error('Missing release or retry evidence');
  }
  snapshots.forEach(({ at, states, mysql, redis }, step) => {
    if (!time(at) || at <= previous || states.length !== orders.size ||
        redis !== after.redis || mysql !== after.mysql + states.filter(s => s[1] === 'released').length) {
      throw new Error('Inconsistent stock snapshot');
    }
    previous = at;
    states.forEach(([status, hold], i) => {
      const path = paths[i];
      const expected = step === 0 || (step === 1 && path !== 'paid') ? 'pending/held'
        : path === 'paid' ? 'paid/confirmed'
        : step === 2 && path === 'recovery' ? 'cancelled/held' : 'cancelled/released';
      if (status + '/' + hold !== expected) throw new Error('Inconsistent order history');
    });
  });
  return paths;
}

function stateAt(request, ms) {
  if (ms < request.sent) return 'waiting';
  if (ms < request.reply) return 'sent';
  if (request.outcome === 'sold_out' || request.outcome === 'duplicate') return request.outcome;
  return ms < request.observed ? 'accepted' : request.outcome;
}

// Standalone only
if (typeof module !== 'undefined') module.exports = { verify, stateAt, experimentSettings };
