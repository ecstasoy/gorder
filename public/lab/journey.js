// Compare distinct orders from one run. Keep the original order available when switching back.
function showJourney(run, paths, index, github, code, original = run.requests[index].order) {
  const { requests, snapshots } = run;
  const request = requests[index];
  const order = request.order;
  const stripe = run.payment?.provider === 'stripe';
  const path = order ? paths[order - 1] : request.outcome === 'failed' ? 'rollback' : request.outcome;
  const rejected = path === 'duplicate' || path === 'sold_out';
  showFlow({ path, index, stripe, revision: run.revision });
  function move(delta) {
    const next = (index + delta + requests.length) % requests.length;
    showJourney(run, paths, next, github, code);
  }
  $('tracePrev').onclick = () => move(-1);
  $('traceNext').onclick = () => move(1);
  $('journey').dataset.index = index;
  const [pending, confirmed, split, recovered] = snapshots;
  const seconds = ms => (ms / 1000).toFixed(3) + ' s';
  const names = { paid: msg('Paid'), timeout: stripe ? msg('Cancelled') : msg('Timed out'), recovery: msg('Reconciled') };
  const titles = {
    paid: stripe ? msg('Stripe payment confirmed') : msg('Payment confirms the hold'),
    timeout: msg('An unpaid order returns its lunch'),
    recovery: msg('Inventory released on retry'),
    rollback: msg('A token without an order'),
    duplicate: msg('A second claim stops at Redis'),
    sold_out: msg('No stock left for this request'),
  };

  $('identity').textContent = msg('Request #{0} / {1} / 1 lunch', pad(index + 1), order ? msg('Order #{0}', pad(order)) : msg('No order'));
  $('journeyTitle').textContent = titles[path];
  $('context').textContent = rejected ? msg('The API rejected this request before publishing a message. No order or inventory hold was created.') : order
    ? stripe && path === 'paid' ? msg('This $1 sandbox checkout was verified by Payment. Compare the request, signed callback and later checks for this order.')
      : msg('Select an order to compare payment, cancellation and inventory recovery in this run.')
    : msg('MongoDB rejected this order after inventory was reserved. Both the reservation and the activity slot needed to be returned.');
  $('paths').replaceChildren();
  $('paths').hidden = !order;
  if (order) {
    for (const [key, name] of Object.entries(names)) {
      const id = key === paths[original - 1] ? original : paths.indexOf(key) + 1;
      const button = document.createElement('button');
      button.textContent = name + ' · #' + pad(id);
      button.setAttribute('aria-pressed', key === path);
      button.onclick = () => {
        showJourney(run, paths, requests.findIndex(r => r.order === id), github, code, original);
        $('paths').querySelector('[aria-pressed=true]').focus({ preventScroll: true });
      };
      $('paths').append(button);
    }
  }

  const steps = [];
  function step(at, title, note, status, hold, source, evidence, warning = false) {
    const label = ['Accepted', 'Failed', 'Sent', 'Rejected'].includes(status) ? msg('Request') : msg('Order status');
    const target = {
      'Activity API': rejected ? 'api' : 'publish', 'Redis reservation': path,
      'Write rollback': 'undo', 'Redis rollback': 'restore', 'Order transaction': 'write',
      'Stripe webhook': 'webhook', Confirm: 'confirm', Cancel: path === 'paid' ? 'guard' : 'cancel', Reconcile: 'retry',
    }[source];
    const group = source === 'Stripe webhook' ? 'webhook' : source === 'Confirm' ? 'payment'
      : source === 'Reconcile' ? 'checks' : null;
    steps.push(`<li class="${warning ? 'warning' : ''}"><time>+${at < 1000 ? at + ' ms' : seconds(at)}</time>
      <div><h3>${title}</h3><p>${note}</p>
        <button class="matchingCode" data-step="${target}">${msg('View matching code →')}</button>
        ${group ? `<button hidden data-trace="${group}">${group === 'checks' ? msg('View reconciliation trace →') : msg('View payment trace →')}</button>` : ''}
        <details><summary>${msg('Evidence &amp; source')}</summary><p>${evidence}</p>
          ${github ? `<a target="_blank" rel="noopener" href="${github + code[source]}">${msg(source)} ↗</a>` : ''}
        </details>
      </div>
      <div class="states"><span><small>${label}</small>${msg(status)}</span><span><small>${msg('Reservation')}</small>${msg(hold)}</span></div></li>`);
  }
  function observation(snapshot, title, note, source, evidence, warning) {
    const stock = msg(' MySQL had {0} lunches available. Redis had {1} activity slots left.', snapshot.mysql, snapshot.redis);
    step(snapshot.at, title, note, ...snapshot.states[order - 1], source, evidence + stock, warning);
  }
  if (rejected) {
    step(request.sent, msg('Claim submitted'), msg('Diner {0} requested one lunch.', request.diner), 'Sent', 'None', 'Activity API',
      msg('The request included a diner ID, an activity ID and a quantity of one.'));
    const duplicate = path === 'duplicate';
    step(request.reply, duplicate ? msg('Duplicate rejected') : msg('Sold out'), duplicate
      ? msg('The diner already had a claim marker. Redis returned −3 before deducting stock.')
      : msg('Redis returned −2 because there was no stock for this claim.'), 'Rejected', 'None', 'Redis reservation',
      msg('The API reported {0} and returned no polling token.', labels[path].toLowerCase()), true);
    const accepted = requests.findIndex(r => r.diner === request.diner && r.order);
    $('conclusion').textContent = duplicate ? msg('Request #{0} is the one successful claim for diner {1}.', pad(accepted + 1), request.diner)
      : msg('This request stopped at admission. No payment or cancellation was needed.');
  } else step(request.reply, msg('Token received'), msg('The API reserved a Redis slot and sent the request to RabbitMQ.'),
    'Accepted', 'Unobserved', 'Activity API', msg('Diner {0} submitted at +{1} ms. The response contained a token for polling. The client had no order ID yet.', request.diner, request.sent));
  if (path === 'rollback') {
    step(request.observed, msg('Order write failed'), msg('A test validation rule rejected the MongoDB insert after Stock reserved a lunch.'),
      'Failed', 'Unobserved', 'Write rollback', msg('At +{0} ms, Redis had no activity slots left. The result endpoint later returned a document validation error without an order ID.', run.rollback.exhaustedAt), true);
    step(pending.at, msg('Both stores checked'), msg('Stock released the hold. Redis returned the slot and cleared the diner’s claim marker.'),
      'No order', request.reservation, 'Redis rollback', msg('MySQL had one released reservation without a matching MongoDB order. The other {0} reservations matched pending orders. The Redis marker was absent.', pending.states.length));
    $('conclusion').textContent = msg('Redis slots went from {0} to {1}. MySQL had {2} lunch available and {3} holds. No payment was due.', run.rollback.exhausted, pending.redis, pending.mysql, pending.states.length);
  } else if (order) {
    observation(pending, msg('Order and hold matched'), msg('The collector matched the MongoDB order to a one-unit MySQL reservation.'),
      'Order transaction', msg('The client received the order ID at +{0} ms. The order and reservation shared that ID.', request.observed));
    if (path === 'paid') {
      observation(confirmed, stripe ? msg('Stripe test payment confirmed') : msg('Test payment confirmed'),
        stripe ? msg('Payment verified the signed $1 Checkout event for this order and published order.paid.') : msg('The demo published a test order.paid message. No card was charged.'),
        stripe ? 'Stripe webhook' : 'Confirm', msg('The Order service consumed the RabbitMQ message, recorded payment and asked Stock to confirm the hold.'));
      observation(recovered, msg('Still confirmed after cancellation checks'), msg('The delayed cancellation did not release this paid order’s lunch.'),
        'Cancel', msg('Both the order and reservation retained their confirmed payment states after the window closed.'));
      $('conclusion').textContent = msg('At the last check, one lunch remained committed to this order. The other {0} orders had released their holds.', (pending.states.length - 1));
    } else if (path === 'timeout') {
      observation(split, stripe ? msg('Payment window closed') : msg('Payment timed out'),
        stripe ? msg('The demo closed the window early. Order cancelled this unpaid order and Stock returned the lunch.') : msg('After the {0}-second delay, Order cancelled the order and Stock returned the lunch.', run.timeout / 1000), 'Cancel',
        msg('The order was still pending at +{0}. The next read showed a cancelled order and a released hold.', seconds(confirmed.at)));
      $('conclusion').textContent = msg('The Redis activity still had {0} slots left, the same as at order creation. Returning a lunch to MySQL did not reopen a flash-sale slot.', split.redis);
    } else {
      observation(split, msg('First release failed'), msg('A test trigger blocked the MySQL update. The cancelled order still held a lunch.'),
        'Cancel', msg('The cancellation log recorded a failed Stock release for this order. The reservation row still showed held.'), true);
      observation(recovered, msg('Background retry succeeded'), msg('The reconciliation worker retried the release. After the trigger was removed, the hold was released.'),
        'Reconcile', msg('The worker logged a failed retry for this same order. The demo removed the trigger at +{0} and checked the reservation again.', seconds(run.release.unblockedAt)));
      $('conclusion').textContent = msg('The two checks were {0} apart. MySQL availability rose from {1} to {2}. Redis stayed at {3} activity slots.', seconds(recovered.at - split.at), split.mysql, recovered.mysql, recovered.redis);
    }
  }
  $('timeline').innerHTML = steps.join('');
  loadTrace(run, index);
  for (const button of $('timeline').querySelectorAll('.matchingCode')) {
    button.onclick = () => focusCode(button.dataset.step);
  }
}
