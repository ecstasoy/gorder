'use strict';

let updatePageTitle;
const pad = n => String(n).padStart(3, '0');
const labels = { waiting: msg('Not sent'), sent: msg('Sent'), accepted: msg('Accepted'), created: msg('Order created'), sold_out: msg('Sold out'), duplicate: msg('Duplicate'), failed: msg('Write failed') };

function describeScenario(scenario) {
  const [title, subtitle] = {
    stripe: [msg('Stripe payment replay'), msg('Follow a verified $1 sandbox payment from Checkout to inventory confirmation and reconciliation. No payment is made during replay.')],
    limited: [msg('Inventory under load'), msg('Follow concurrent orders from the first stock check to payment or cancellation.')],
    repeat: [msg('Duplicate requests'), msg('Compare repeated attempts by the same diner and see which one gets through.')],
    rollback: [msg('Order rollback'), msg('Follow a failed order as MySQL releases inventory and Redis restores the slot.')],
  }[scenario];
  $('headline').textContent = title;
  $('subtitle').textContent = subtitle;
  updatePageTitle?.(title);
}

function startLab(run, paths) {
  const repeat = run.scenario === 'repeat';
  const fault = run.scenario === 'rollback';
  const rejection = repeat ? 'duplicate' : 'sold_out';
  $('overview').hidden = false;
  $('journey').hidden = true;
  for (const id of ['grid', 'markers', 'references']) $(id).replaceChildren();
  const settings = run.settings ?? experimentSettings(run.scenario);
  describeScenario(run.payment?.provider === 'stripe' ? 'stripe' : run.scenario);
  $('capacity').textContent = ' / ' + run.quota;
  $('rejectLabel').textContent = repeat ? msg('Duplicates') : msg('Sold out');
  $('rejectLegend').innerHTML = '<i class="swatch ' + rejection + '"></i>' + labels[rejection];
  $('failLegend').hidden = !fault;
  $('conditions').textContent = msg('{0} requests · up to {1} concurrent · {2} diners · {3} lunches. ', settings.requests, settings.concurrency, settings.diners, run.quota) +
    (repeat ? msg('The demo cycled through the diners and verified one order per diner.')
    : fault ? msg('The first diner received a token before the others. The demo delayed reservations until all slots were taken, then verified the failed write and both rollbacks.')
    : msg('Each diner requested one lunch from a fresh activity.'));
  const stripe = run.payment?.provider === 'stripe';
  $('method').textContent = msg('The collector matched every order to a diner and a MySQL hold. ') +
    (stripe ? msg('Go Payment created one $1 Stripe test session for the selected order. It verified the signed webhook and published order.paid. After checking payment and stock, the demo closed the window early at +{0} s by dead-lettering the delayed messages. ', (run.payment.closedAt / 1000).toFixed(3))
      : msg('The demo sent one test order.paid event via RabbitMQ. The payment timeout was {0} seconds. ', run.timeout / 1000)) +
    msg('A MySQL trigger blocked one release until the reconciliation worker retried it. The collector then removed the trigger and checked the next release.');
  const { requests, before, after, revision } = run;
  const winners = requests.filter(r => r.outcome === 'created');
  const end = Math.max(...requests.map(r => r.observed ?? r.reply));
  const slowdown = Math.max(1, Math.round(7200 / Math.max(1, end)));
  const github = linkSource && 'https://github.com/ecstasoy/gorder/blob/' + revision + '/internal/';
  const code = {
    'Activity API': 'order/http.go#L432-L536',
    'Redis reservation': 'common/handler/redis/client.go#L146-L170',
    'Queue consumer': 'order/infra/consumer/flash_sale_consumer.go#L106-L127',
    'Order transaction': 'order/app/intake/intake.go#L97-L140',
    'Write rollback': 'order/app/intake/intake.go#L134-L139',
    'Redis rollback': 'order/infra/consumer/flash_sale_consumer.go#L116-L156',
    'Confirm': 'order/app/intake/confirm.go#L131-L147',
    ...(stripe && { 'Stripe webhook': 'payment/http.go#L49-L127' }),
    'Cancel': 'order/app/intake/cancel.go#L98-L112',
    'Reconcile': 'order/infra/reconcile/worker.go#L110-L153',
    'Inventory hold': 'stock/adapters/reservation_mysql_repo.go#L41-L85',
  };
  let selected = requests.findIndex(r => run.payment ? r.order === run.payment.order : fault ? r.outcome === 'failed' : repeat ? r.outcome === 'duplicate' : r.order);
  let ms = end;
  let frame = null;
  let lastFlow;

  $('stamp').textContent = run.capturedAt.slice(0, 16).replace('T', ' ') + ' UTC';
  if ($('version')) $('version').textContent = revision.slice(0, 7) + (run.modified ? msg(' + local changes') : '');
  $('seek').max = end;
  $('jumpTo').max = requests.length;
  $('jumpTo').placeholder = '1–' + requests.length;
  $('jump').onsubmit = event => {
    event.preventDefault();
    select($('jumpTo').valueAsNumber - 1);
    cells[selected].focus();
    $('jumpTo').value = '';
  };
  $('rate').textContent = slowdown === 1 ? msg('Real time') : msg('{0}× slower', slowdown);
  $('checks').innerHTML = [
    [msg('Redis slots left'), before.redis + ' → ' + after.redis],
    [msg('MySQL stock left'), before.mysql + ' → ' + after.mysql],
    [msg('Inventory holds'), msg('{0} held', winners.length) + (fault ? msg(' · 1 released') : '')],
    [msg('MongoDB orders'), msg('{0} pending', winners.length)],
  ].map(([name, value]) => '<div>' + name + '<b>' + value + '</b></div>').join('');
  for (const [name, path] of Object.entries(github ? code : {})) {
    const link = document.createElement('a');
    link.textContent = msg(name) + ' ↗';
    link.href = github + path;
    link.target = '_blank';
    link.rel = 'noopener';
    $('references').append(link);
  }

  const firstOrder = Math.min(...winners.map(r => r.observed));
  const allReplies = Math.max(...requests.map(r => r.reply));
  const markers = [
    ['All sent', Math.max(...requests.map(r => r.sent))],
    ['All replies', allReplies],
    fault ? ['Write failed', requests.find(r => r.outcome === 'failed').observed]
      : ['First order', firstOrder],
    ['Final', end],
  ].filter(([label, at]) => label !== 'First order' || (at !== allReplies && at !== end))
    .sort((a, b) => a[1] - b[1]);
  markers.forEach(([label, at]) => {
    const button = document.createElement('button');
    button.textContent = msg(label);
    button.title = at + ' ms';
    button.onclick = () => seek(at);
    $('markers').append(button);
  });

  const cells = requests.map((_, i) => {
    const button = document.createElement('button');
    button.textContent = i + 1;
    button.onclick = () => select(i);
    button.onkeydown = event => {
      const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -10, ArrowDown: 10 }[event.key];
      if (!step) return;
      event.preventDefault();
      select(Math.max(0, Math.min(requests.length - 1, i + step)));
      cells[selected].focus();
    };
    $('grid').append(button);
    return button;
  });

  function select(index) {
    selected = (index + requests.length) % requests.length;
    seek(ms);
  }

  function showRequest() {
    const request = requests[selected];
    const state = stateAt(request, ms);
    $('number').textContent = '#' + pad(selected + 1);
    const events = [];
    function event(at, style, message) {
      if (at <= ms) events.push('<li><i class="' + style + '"></i><time>+' + at + ' ms</time>' + message + '</li>');
    }
    event(request.sent, 'sent', msg('Diner {0} requested one lunch', request.diner));
    if (request.outcome === rejection) {
      event(request.reply, rejection, repeat ? msg('Duplicate claim rejected') : msg('Rejected · sold out'));
    } else {
      event(request.reply, 'accepted', msg('Accepted · token received'));
      if (request.outcome === 'failed') event(request.observed, 'failed', msg('Order write failed'));
      else event(request.observed, 'created', msg('Order #{0} found', pad(request.order)));
    }
    $('history').innerHTML = events.join('');
    const [note, source] = {
      waiting: [msg('This diner has not submitted a request yet.'), 'api'],
      sent: [msg('Waiting for the Order API to reply.'), 'api'],
      sold_out: [msg('Redis had no slots left. This request received no token and never entered the order queue.'), 'sold_out'],
      duplicate: [msg('Redis already had a claim for diner {0}. This attempt did not consume a second slot.', request.diner), 'duplicate'],
      failed: [msg('MongoDB rejected the write. Stock released the hold and Redis returned one slot.'), 'undo'],
      accepted: [msg('The token lets the diner check the result. The client has not seen an order ID yet.'), 'publish'],
      created: [msg('At creation, the order is pending and MySQL holds one lunch. Trace the order to see what happened next.'), 'write'],
    }[state];
    $('note').textContent = note;
    const path = state === 'created' ? paths[request.order - 1] : state === 'failed' ? 'rollback' : state;
    const flowKey = selected + '-' + path;
    if (flowKey !== lastFlow) {
      lastFlow = flowKey;
      showFlow({ path, index: selected, stripe, revision });
    }
    $('source').onclick = () => { seek(ms); focusCode(source); };
    $('selection').textContent = msg('Request #{0}', pad(selected + 1)) + ' · ' + labels[state] + ' ↓';
    const target = state === 'created' ? (fault ? 'failed' : rejection) : 'created';
    const other = requests.findIndex(r => stateAt(r, ms) === target && (!repeat || r.diner === request.diner));
    $('compare').hidden = other === -1;
    $('compare').textContent = repeat ? (target === 'created' ? msg('Same diner’s order') : msg('Same diner’s duplicate'))
      : target === 'created' ? msg('See an order') : fault ? msg('Failed claim') : msg('See a rejection');
    $('compare').onclick = () => select(other);
    $('trace').hidden = ['waiting', 'sent', 'accepted'].includes(state);
    $('trace').textContent = msg('Inspect trace →');
    $('trace').onclick = () => {
      seek(ms);
      $('overview').hidden = true;
      $('journey').hidden = false;
      $('traceFlow').append($('flow'));
      inspectorPanel('jaeger');
      showJourney(run, paths, selected, github, code);
      $('journeyTitle').focus({ preventScroll: true });
      $('journey').scrollIntoView({ block: 'start' });
    };
  }

  $('back').onclick = () => {
    traceController?.abort();
    selected = Number($('journey').dataset.index);
    if (ms < (requests[selected].observed ?? requests[selected].reply)) ms = end;
    $('journey').hidden = true;
    $('overview').hidden = false;
    $('mapFlow').append($('flow'));
    lastFlow = null;
    render();
    $('trace').focus({ preventScroll: true });
    cells[selected].scrollIntoView({ block: 'center' });
  };

  function render() {
    const counts = { waiting: 0, sent: 0, accepted: 0, sold_out: 0, duplicate: 0, failed: 0, created: 0 };
    requests.forEach((request, i) => {
      const state = stateAt(request, ms);
      counts[state]++;
      const cell = cells[i];
      if (!cell.classList.contains(state)) {
        cell.className = 'cell ' + state;
        cell.title = msg('Request #{0}', pad(i + 1)) + ' · ' + labels[state];
        cell.setAttribute('aria-label', cell.title);
      }
      if (cell.getAttribute('aria-pressed') !== String(i === selected)) {
        cell.tabIndex = i === selected ? 0 : -1;
        cell.setAttribute('aria-pressed', i === selected);
      }
    });
    const final = ms === end;
    const accepted = counts.created + counts.accepted + counts.failed;
    const unanswered = counts.waiting + counts.sent;
    $('count').textContent = counts.created;
    $('accepted').textContent = accepted;
    $('refused').textContent = counts[rejection];
    $('pendingLabel').textContent = counts.failed ? msg('Failed') : msg('Awaiting ID');
    $('processing').textContent = counts.failed || counts.accepted;
    $('meter').innerHTML = '<i class="filled"></i>'.repeat(counts.created) + '<i></i>'.repeat(run.quota - counts.created);
    $('phase').textContent = final ? msg('Final result') : counts.waiting ? msg('Submitting') : counts.sent ? msg('Receiving replies') : msg('Checking orders');
    $('verdict').classList.toggle('active', !final);
    const verdict = repeat ? msg('✓ One per diner') : fault ? msg('✓ Slot restored') : msg('✓ Within quota');
    $('verdict').textContent = final ? verdict : msg('In progress');
    $('insight').textContent = final
      ? repeat ? msg('{0} diners received one order each. {1} duplicates left {2} slots available.', settings.diners, counts.duplicate, after.redis)
        : fault ? msg('One accepted request failed. Both stores show one available lunch after compensation.')
        : msg('All {0} orders started pending, each backed by one inventory hold.', counts.created)
      : unanswered
        ? msg('Awaiting {0} of {1} replies. A token means the request was accepted for processing.', unanswered, requests.length)
        : msg('All {0} replies are in. The client is still polling for {1} results.', requests.length, counts.accepted);
    $('time').textContent = ms + ' / ' + end + ' ms';
    $('seek').value = ms;
    $('seek').setAttribute('aria-valuetext', msg('{0} of {1} milliseconds', ms, end));
    markers.forEach(([, at], i) => $('markers').children[i].setAttribute('aria-current', at === ms));
    $('play').querySelector('span').textContent = frame !== null ? msg('Pause') : final ? msg('Replay') : msg('Play');
    $('icon').setAttribute('d', frame !== null ? 'M3 1H7V15H3ZM10 1H14V15H10Z' : 'M3 1 15 8 3 15Z');
    showRequest();
  }

  function seek(at) {
    cancelAnimationFrame(frame);
    frame = null;
    ms = at;
    render();
  }

  $('seek').oninput = e => seek(e.target.valueAsNumber);
  $('prev').onclick = () => select(selected - 1);
  $('next').onclick = () => select(selected + 1);
  $('play').onclick = () => {
    if (frame !== null) return seek(ms);
    if (ms === end) ms = 0;
    const origin = performance.now() - ms * slowdown;
    function tick(now) {
      const next = Math.floor((now - origin) / slowdown);
      if (next >= end) return seek(end);
      frame = requestAnimationFrame(tick);
      if (next <= ms) return;
      ms = next;
      render();
    }
    frame = requestAnimationFrame(tick);
    render();
  };
  render();
  $('lab').hidden = false;
  return () => { cancelAnimationFrame(frame); traceController?.abort(); };
}
