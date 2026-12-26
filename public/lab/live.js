'use strict';

updatePageTitle = title => { document.title = title + ' · Gorder Flash Sale'; };
const scenarios = ['limited', 'repeat', 'rollback'];
const buttons = [...$('scenarios').children];
const enabled = document.documentElement.hasAttribute('data-live');
let replayQuery = new URLSearchParams(location.search);
let live = enabled && !replayQuery.has('scenario');
let connected = false;
let state = { stage: 'idle' };
let selected = Math.max(0, [...scenarios, 'stripe'].indexOf(replayQuery.get('scenario')));
let dispose;
let downloadURL;
let countdown;
let opening;
let preview = false;
const inputs = $('settings').elements;
function setSettings(settings) {
  for (const key of ['requests', 'quota', 'concurrency']) inputs[key].value = settings[key];
  if (settings.diners < settings.requests) inputs.diners.value = settings.diners;
  if (settings.seconds <= 60) inputs.seconds.value = settings.seconds;
}

function readSettings(scenario) {
  const repeat = scenario === 'repeat';
  const stripe = $('provider').value === 'stripe' && state.stripeAvailable;
  const count = inputs.requests.valueAsNumber;
  const quota = inputs.quota.valueAsNumber;
  inputs.concurrency.max = Math.min(100, count);
  inputs.quota.max = Math.min(20, count);
  inputs.diners.max = Math.min(quota, Math.floor(count / 2));
  $('dinerSetting').hidden = inputs.diners.disabled = !repeat;
  $('timeSetting').hidden = inputs.seconds.disabled = !!stripe;
  const limits = '10–200 requests · 1–' + inputs.concurrency.max + ' concurrent · 4–' + inputs.quota.max + ' lunches' +
    (repeat ? ' · 3–' + inputs.diners.max + ' diners' : '') + (stripe ? ' · Stripe window fixed at 31 min' : ' · 12–60 seconds');
  const values = { requests: count, quota, concurrency: inputs.concurrency.valueAsNumber };
  if (repeat) values.diners = inputs.diners.valueAsNumber;
  if (!stripe) values.seconds = inputs.seconds.valueAsNumber;
  try {
    const settings = experimentSettings(scenario, values, stripe);
    $('limits').textContent = limits;
    $('limits').classList.remove('invalid');
    return settings;
  } catch (error) {
    $('limits').textContent = error.message;
    $('limits').classList.add('invalid');
    return null;
  }
}

function adjustLimits() {
  // Keep dependent limits in range when the request count or stock shrinks.
  const count = inputs.requests.valueAsNumber;
  if (count >= 10) {
    for (const key of ['quota', 'concurrency']) {
      if (inputs[key].valueAsNumber > count) inputs[key].value = count;
    }
    const max = Math.min(inputs.quota.valueAsNumber, Math.floor(count / 2));
    if (max >= 3 && inputs.diners.valueAsNumber > max) inputs.diners.value = max;
  }
}

let returned = new URLSearchParams(location.search).get('checkout');
if (enabled && returned) history.replaceState(null, '', '/');

function navigateReplay(params) {
  const url = new URL(location.href);
  url.search = params;
  url.hash = '';
  if (url.href !== location.href) history.replaceState(history.state, '', url);
}

function showResult(run, recordId) {
  const paths = verify(run);
  linkSource = run.modified === false;
  dispose = startLab(run, paths);
  if (live) {
    downloadURL = URL.createObjectURL(new Blob([JSON.stringify(run, null, 2)], { type: 'application/json' }));
    $('download').href = downloadURL;
    $('download').download = 'gorder-' + run.scenario + '.json';
    $('download').textContent = 'Download this run ↓';
  } else {
    const scenario = run.payment ? 'stripe' : run.scenario;
    const query = replayQuery.get('scenario') === scenario ? replayQuery : new URLSearchParams();
    replayQuery = new URLSearchParams();
    const unbind = globalThis.bindReplay?.(run, scenario, query, navigateReplay, 'overview.html', document, recordId);
    const stop = dispose;
    dispose = () => { unbind?.(); stop(); };
    const name = recordId ? 'stripe-full.js' : run.payment ? 'stripe-run.js' : 'run.js';
    $('download').href = name;
    $('download').download = name;
    $('download').textContent = 'Download recording ↓';
  }
}

function notice(message) {
  $('liveNotice').textContent = message;
  $('liveNotice').hidden = !message;
}

function busy() {
  return !['idle', 'done', 'failed', 'cancelled'].includes(state.stage);
}

function renderPage() {
  dispose?.();
  clearInterval(countdown);
  if (downloadURL) URL.revokeObjectURL(downloadURL);
  $('error').hidden = true;
  $('lab').hidden = false;
  if (live && new URLSearchParams(location.search).has('scenario')) history.replaceState(history.state, '', location.pathname);
  $('liveMode').setAttribute('aria-pressed', live);
  $('replayMode').setAttribute('aria-pressed', !live);
  if (live && busy()) selected = scenarios.indexOf(state.scenario);
  // A running pre-upgrade local server may still have the old asset allowlist.
  $('stripeReplay').hidden = live || !globalThis.stripeRecording;
  if ($('stripeReplay').hidden && selected === scenarios.length) selected = 0;
  const stripeReplay = !live && selected === scenarios.length;
  const scenario = scenarios[selected] ?? 'limited';
  const current = state.scenario === scenario;
  const result = live && current && state.stage === 'done' && !preview;
  $('mapFlow').append($('flow'));
  $('tuning').hidden = false;
  $('settings').hidden = !live;
  $('recordedInputs').hidden = live;
  $('settingsFields').disabled = busy();
  const settings = readSettings(scenario);
  if (!settings && live && !busy()) $('tuning').open = true;
  const selection = globalThis.pickRecording?.(stripeReplay, replayQuery, next => {
    replayQuery = next;
    renderPage();
  }, globalThis.stripeRecording, globalThis.stripeFullRecording);
  const capture = selection?.capture ?? (stripeReplay ? globalThis.stripeRecording : globalThis.recording);
  const recorded = !live && capture.runs.find(r => r.scenario === scenario);
  const config = recorded ? { ...experimentSettings(scenario, recorded.settings, recorded.payment?.provider === 'stripe'), seconds: recorded.timeout / 1000 }
    : (busy() || result) && state.settings ? state.settings : settings ?? experimentSettings(scenario);
  $('parameterSummary').textContent = (settings || recorded) ? config.requests + ' requests · ' + config.concurrency + ' concurrent · ' +
    config.quota + ' lunches' + (scenario === 'repeat' ? ' · ' + config.diners + ' diners' : '') +
    ' · ' + (config.seconds === 1860 ? '31 min' : config.seconds + ' s') : 'Check the limits below';
  const watching = live && !result;
  buttons.forEach((button, i) => {
    button.setAttribute('aria-pressed', i === selected);
    button.disabled = live && busy();
  });
  $('runControls').hidden = !live;
  $('provider').hidden = !state.stripeAvailable;
  $('provider').disabled = busy() || !connected;
  $('stripeMode').hidden = !!state.stripeAvailable;
  $('launch').disabled = !connected || busy() || !settings || state.ordering;
  $('launch').textContent = busy() ? 'Running…' : result ? 'Run again →' : 'Run experiment →';
  $('watch').hidden = !watching;
  $('liveSummary').hidden = !result;
  $('liveSummary').open = false;
  for (const id of ['overview', 'verification', 'verifyLink']) $(id).hidden = watching;
  $('journey').hidden = true;
  document.querySelector('footer').hidden = watching;
  $('originLabel').textContent = live ? (result ? 'Live result' : 'Live run') : 'Recorded run';
  notice('');
  try {
    if (!live) {
      const { revision, modified } = capture;
      showResult({ ...recorded, revision, modified }, selection?.recordId);
    } else if (result) {
      const run = state.run;
      showResult(run);
      const paid = state.useStripe ? 'Stripe test · $1 paid · Verified webhook for #' + pad(run.payment.order)
        : 'Test payment #' + pad(run.payment.order) + (run.payment.automatic ? ' (automatic)' : ' (manual)');
      $('liveSummaryTitle').textContent = '4 checks passed · ' + paid + ' · Reconciled #' + pad(run.release.order) +
        ' · Final stock in MySQL ' + run.snapshots[3].mysql + ' · Redis slots ' + run.snapshots[3].redis;
      renderStages('finalStages', run.snapshots, true, state.useStripe);
    } else {
      describeScenario(scenario);
      watchRun(current && !preview ? state : { stage: 'idle' }, scenario, config);
    }
    if (live && state.ordering) notice('A regular order is in progress. Finish that order before starting a flash sale.');
    if (live && !connected) notice('Connecting to the local services…');
  } catch (error) {
    $('lab').hidden = true;
    $('error').textContent = 'Cannot verify this run. ' + error.message;
    $('error').hidden = false;
    console.error(error);
  }
}

const cells = [];
function sizeGrid(count) {
  if (cells.length === count) return;
  $('liveGrid').replaceChildren();
  cells.length = 0;
  for (let index = 0; index < count; index++) {
    const cell = document.createElement('button');
    cell.textContent = index + 1;
    cell.onclick = () => {
      $('payOrder').value = state.requests[index].order;
      highlightPayment();
    };
    $('liveGrid').append(cell);
    cells.push(cell);
  }
}

function linkClaim(order) {
  const index = state.requests.findIndex(r => r.order === order);
  $('liveJaeger').href = '/live/trace/' + state.id + '/' + (index + 1) + '/open';
  $('liveJaeger').textContent = 'Open request #' + pad(index + 1) + ' in Jaeger ↗';
  $('liveJaeger').hidden = index < 0;
}

function highlightPayment() {
  linkClaim(+$('payOrder').value);
  cells.forEach((cell, i) => {
    if (!cell.disabled) cell.setAttribute('aria-pressed', state.requests[i].order === +$('payOrder').value);
  });
}

function renderClaims(data) {
  const counts = { accepted: 0, created: 0, failed: 0, sold_out: 0, duplicate: 0 };
  cells.forEach((cell, i) => {
    const status = data.cells?.[i] ?? 'waiting';
    if (status in counts) counts[status]++;
    const order = data.requests?.[i].order;
    cell.disabled = data.stage !== 'choose' || !order || !connected;
    if (cell.disabled) cell.removeAttribute('aria-pressed');
    const title = 'Request #' + pad(i + 1) + ' · ' + labels[status] + (order ? ' · Order #' + pad(order) : '');
    if (cell.title !== title) {
      cell.className = 'cell ' + status;
      cell.title = title;
      cell.setAttribute('aria-label', title);
    }
  });
  const accepted = counts.accepted + counts.created + counts.failed;
  const rejected = counts.sold_out + counts.duplicate;
  $('replies').textContent = (accepted + rejected) + ' / ' + cells.length + ' replies';
  $('liveAccepted').textContent = accepted;
  $('liveRejected').textContent = rejected;
  $('liveCreated').textContent = counts.created;
}

function watchRun(data, scenario, config) {
  sizeGrid(config.requests);
  const { stage, before, snapshots = [], blocked, payment } = data;
  const last = data.finalStock ?? snapshots.at(-1) ?? before;
  const choosing = stage === 'choose';
  const hosted = stage === 'checkout';
  const waiting = ['idle', 'failed', 'cancelled'].includes(stage);
  const stripe = waiting ? state.stripeAvailable && $('provider').value === 'stripe' : data.useStripe;
  $('services').textContent = stripe ? 'Order + Stock + Payment' : 'Order + Stock';
  $('stamp').textContent = data.capturedAt ? data.capturedAt.slice(11, 19) + ' UTC' : 'Local Docker';
  $('redisNow').textContent = last?.redis ?? '–';
  $('mysqlNow').textContent = last?.mysql ?? '–';
  $('paymentControls').hidden = !choosing && !hosted;
  $('payOrder').hidden = !choosing;
  $('liveJaeger').hidden = true;
  if (payment?.order && data.requests) linkClaim(payment.order);
  $('cancelRun').hidden = !stripe;
  $('cancelRun').disabled = !connected;
  $('pay').textContent = hosted ? 'Resume Checkout ↗' : stripe ? 'Continue to Stripe ↗' : 'Send test payment';
  $('countdown').textContent = '';
  const statuses = ['sent', 'accepted', 'created', scenario === 'repeat' ? 'duplicate' : 'sold_out'];
  if (scenario === 'rollback') statuses.push('failed');
  $('liveLegend').innerHTML = statuses.map(k => '<span><i class="swatch ' + k + '"></i>' + labels[k] + '</span>').join('');
  renderClaims(data);
  showFlow({ path: scenario === 'rollback' ? 'rollback' : scenario === 'repeat' ? 'duplicate' : 'paid',
    stripe, example: true, revision: globalThis.recording.revision });

  const descriptions = {
    idle: ['Ready to run', stripe
      ? 'Send ' + config.requests + ' requests, then pick one winning order for a $1 Stripe test payment. Use a test card only. No real money moves.'
      : 'Send ' + config.requests + ' requests for ' + config.quota + ' lunches to the local Order service. Pick one order for a test payment or let the demo pay #001. No card is charged.'],
    preparing: ['Preparing inventory', 'Creating a new activity and warming up Redis and MySQL.'],
    claims: ['Collecting replies', 'Polling accepted requests and checking each order against its inventory hold.'],
    choose: ['Choose a test order', stripe
      ? 'Select a checked cell or use the list. Stripe shows the $1 sandbox item (Fries by default). Use 4242 4242 4242 4242, a future date and any three-digit CVC.'
      : 'Select a checked cell or use the list. The demo pays #001 automatically when the timer ends. No card is charged.'],
    paying: stripe ? ['Preparing Stripe Checkout', 'Payment is creating a $1 test session for order #' + pad(payment?.order) + '.']
      : ['Sending test payment', 'Publishing order.paid to RabbitMQ and checking the order and reservation.'],
    checkout: [returned === 'cancel' ? 'Checkout paused' : 'Waiting for Stripe',
      'Order #' + pad(payment?.order) + ' is on hold. If you paid, wait for the signed Stripe event. Otherwise, resume the $1 test checkout or end this run.'],
    confirming: ['Stripe webhook verified', 'Checking that order #' + pad(payment?.order) + ' is paid and its inventory hold is confirmed.'],
    timeout: stripe ? ['Closing the payment window', 'Payment confirmed for #' + pad(payment?.order) + '. The demo is sending the remaining orders through the timeout queue early.']
      : ['Waiting for timeout', 'Test payment confirmed for order #' + pad(payment?.order) + '. The other orders will expire through the delay queue.'],
    releasing: ['Returning inventory', 'Checking that all unpaid orders have been cancelled and their holds released.'],
    cancelled: ['Run ended without payment', 'All unpaid orders were cancelled and all ' + config.quota + ' lunches are available again.'],
    blocked: ['Release blocked', 'Order #' + pad(blocked) + ' was cancelled but still holds stock. Waiting for the reconciliation worker.'],
    retry: ['Checking recovery', 'The worker retried order #' + pad(blocked) + '. The test trigger is now disabled. Checking for a released hold.'],
    failed: ['Run could not be verified', 'The demo stopped during ' + data.during + '. Check the terminal and retry. No result was saved.'],
  };
  const [title, hint] = descriptions[stage];
  $('liveTitle').textContent = title;
  $('liveHint').textContent = hint;
  $('control').classList.toggle('failedRun', stage === 'failed');
  renderStages('stages', snapshots, waiting || stage === 'releasing', stripe);
  if (choosing) {
    $('payOrder').replaceChildren(...data.requests.flatMap((r, i) => r.order
      ? [new Option('Order #' + pad(r.order) + ' · Request #' + pad(i + 1), r.order)] : []));
    highlightPayment();
  }
  if (choosing || hosted) {
    const tick = () => {
      const seconds = Math.max(0, Math.ceil((data.deadline - Date.now()) / 1000));
      $('countdown').textContent = seconds >= 60 ? Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0') + ' left' : seconds + 's left';
      if (!seconds || !connected) $('pay').disabled = true;
    };
    $('pay').disabled = !connected;
    tick();
    countdown = setInterval(tick, 250);
  } else if (stage === 'timeout' && !stripe) {
    const expected = Date.parse(data.capturedAt) + data.timeout;
    const tick = () => {
      const seconds = Math.ceil((expected - Date.now()) / 1000);
      $('countdown').textContent = seconds > 0 ? '~' + seconds + 's left' : 'Checking…';
    };
    tick();
    countdown = setInterval(tick, 250);
  }
}

function renderStages(id, snapshots, waiting, stripe) {
  const steps = [
    ['Create orders', 'Match orders to inventory holds'],
    stripe ? ['Verify Stripe test payment', 'Check the signed webhook and inventory hold'] : ['Confirm test payment', 'Send one RabbitMQ event'],
    ['Cancel unpaid orders', 'Block one inventory release'],
    ['Reconcile inventory', 'Verify the background retry'],
  ];
  $(id).replaceChildren(...steps.map(([name, hint], i) => {
    const row = document.createElement('li');
    const snapshot = snapshots[i];
    row.className = snapshot ? 'checked' : !waiting && snapshots.length === i ? 'current' : '';
    const holds = snapshot?.states.filter(([, hold]) => hold === 'held').length;
    const detail = snapshot ? holds + ' held · MySQL ' + snapshot.mysql + ' · Redis ' + snapshot.redis : hint;
    row.innerHTML = '<div><b>' + name + '</b><p>' + detail + '</p></div>' +
      (snapshot ? '<time>+' + (snapshot.at / 1000).toFixed(3) + ' s</time>' : '');
    return row;
  }));
}

async function submitAction(path, button) {
  button.disabled = true;
  try {
    const response = await fetch('/live/' + path, { method: 'POST', headers: { 'X-Gorder-Lab': '1' } });
    if (!response.ok) throw new Error(response.status === 409
      ? 'The demo is busy or this payment window has closed.' : 'The demo declined this request.');
    if (button === $('pay') && state.useStripe) {
      opening = state.id;
      openCheckout();
    }
  } catch (error) {
    notice(error.message);
    button.disabled = !connected || (button === $('launch') && (busy() || state.ordering));
  }
}

function openCheckout() {
  if (live && opening === state.id && opening && state.stage === 'checkout') {
    opening = undefined;
    location.assign('/live/checkout/' + state.id);
  }
}

buttons.forEach((button, i) => {
  button.onclick = () => {
    selected = i;
    if (i === scenarios.length && globalThis.stripeFullRecording) replayQuery = new URLSearchParams({ scenario: 'stripe', record: '3' });
    adjustLimits();
    renderPage();
  };
});
$('replayMode').onclick = () => { live = false; renderPage(); };
$('configureLive').onclick = () => {
  if (!enabled) return $('setup').showModal();
  live = true;
  adjustLimits();
  renderPage();
  if (!busy()) inputs.requests.focus();
};
$('stripeMode').onclick = () => $('stripeSetup').showModal();
$('liveMode').onclick = () => {
  if (!enabled) return $('setup').showModal();
  live = true;
  if (state.scenario) selected = scenarios.indexOf(state.scenario);
  renderPage();
};
$('provider').onchange = () => { preview = true; renderPage(); };
$('settings').oninput = () => { preview = true; renderPage(); };
$('settings').onchange = () => { adjustLimits(); renderPage(); };
$('settings').onsubmit = event => event.preventDefault();
$('resetSettings').onclick = () => {
  $('settings').reset();
  preview = true;
  renderPage();
};
$('launch').onclick = () => {
  const scenario = scenarios[selected];
  const settings = readSettings(scenario);
  if (!settings || !connected || busy() || state.ordering) return;
  const stripe = $('provider').value === 'stripe' && state.stripeAvailable;
  submitAction('run/' + scenario + (stripe ? '/stripe' : '') + '?' + new URLSearchParams(settings), $('launch'));
};
$('payOrder').onchange = highlightPayment;
$('pay').onclick = () => {
  if (state.stage === 'checkout') return location.assign('/live/checkout/' + state.id);
  submitAction('pay/' + state.id + '/' + $('payOrder').value, $('pay'));
};
$('cancelRun').onclick = () => submitAction('cancel/' + state.id, $('cancelRun'));

renderPage();
if (enabled) {
  const stream = new EventSource('/live/events');
  stream.onmessage = event => {
    const next = JSON.parse(event.data);
    if (state.id && state.id !== next.id) returned = null;
    if (!connected || next.id !== state.id) {
      preview = false;
      if (next.settings) setSettings(next.settings);
      if (next.stage === 'preparing') $('tuning').open = false;
      $('provider').value = next.stripeAvailable && (next.useStripe ?? true) ? 'stripe' : 'quick';
    }
    const justClaims = connected && next.stage === 'claims' && state.stage === 'claims' && next.id === state.id;
    connected = true;
    state = next;
    if (!live) return;
    if (justClaims) return renderClaims(state);
    if (state.scenario) selected = scenarios.indexOf(state.scenario);
    renderPage();
    openCheckout();
  };
  stream.onerror = () => {
    connected = false;
    if (!live) return;
    $('launch').disabled = $('pay').disabled = $('cancelRun').disabled = true;
    notice('Connection lost. Reconnecting to the local services…');
  };
}
