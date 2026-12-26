bindInspector(root, signal);
$('selection').onclick = event => {
  event.preventDefault();
  $('request').scrollIntoView({ block: 'center' });
};

$('parameters').hidden = false;
const buttons = [...$('scenarios').children];
const scenarios = [...recording.runs.map(run => run.scenario), 'stripe'];
let dispose;
function selectScenario(index, initial = new URLSearchParams()) {
  dispose?.();
  const scenario = scenarios[index];
  const capture = scenario === 'stripe' ? stripeRecording : recording;
  const { revision, modified } = capture;
  linkSource = showSource(capture);
  const run = { ...(scenario === 'stripe' ? capture.runs[0] : capture.runs[index]), revision, modified };
  const paths = verify(run);
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  $('mapFlow').append($('flow'));
  const settings = run.settings ?? experimentSettings(run.scenario);
  const parameters = scenario === 'stripe'
    ? msg('{0} requests · {1} concurrent · {2} diners · {3} lunches · Payment timeout {4} min · Window closed at +{5} s',
      settings.requests, settings.concurrency, settings.diners, run.quota, run.timeout / 60000, (run.payment.closedAt / 1000).toFixed(3))
    : msg('{0} requests · {1} concurrent · {2} diners · {3} lunches · Payment timeout {4} s',
      settings.requests, settings.concurrency, settings.diners, run.quota, run.timeout / 1000);
  // Break between parameters on narrow screens, never between a number and its unit.
  $('parameters').replaceChildren(...parameters.split(' · ').map(text => {
    const part = document.createElement('span');
    part.textContent = text + ' ';
    return part;
  }));
  const stop = startLab(run, paths);
  const unbind = bindReplay(run, scenario, initial, navigate, pageLinks.overview, root);
  dispose = () => { unbind(); stop(); };
}
buttons.forEach((button, i) => button.onclick = () => selectScenario(i));
const index = scenarios.indexOf(query.get('scenario'));
if (index < 0 || query.getAll('scenario').length !== 1) selectScenario(0);
else selectScenario(index, query);
signal.addEventListener('abort', () => dispose?.(), { once: true });
