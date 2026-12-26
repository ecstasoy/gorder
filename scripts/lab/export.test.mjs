import { createHash } from 'node:crypto';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildPackage } from './export.mjs';
import { parseRecording, publicData, validateRecording, validateSources } from './public-data.mjs';

const lab = new URL('../../public/lab/', import.meta.url);
const data = publicData(lab);

test('the public reader rejects executable input and unreviewed source changes', () => {
  assert.throws(() => parseRecording('globalThis.recording = {}; globalThis.unexpected = true;\n', 'recording'));
  assert.throws(() => parseRecording('globalThis.recording = (() => ({}))();\n', 'recording'));
  assert.throws(() => parseRecording('globalThis.other = {};\n', 'recording'));
  assert.equal(globalThis.unexpected, undefined);
  const source = readFileSync(new URL('sources.js', lab), 'utf8');
  for (const extra of ['// token', 'https://checkout.stripe.com/c/pay/example', 'whsec_private', 'customer_id=example']) {
    assert.throws(() => validateSources(source.replace('CustomerID:', extra)), /sources.js/);
  }
});

function reject(name, mutations) {
  for (const mutate of mutations) {
    const copy = structuredClone(data[name]);
    mutate(copy.runs[0], copy);
    assert.throws(() => validateRecording(copy, name), String(mutate));
  }
}

test('public flash data rejects identifiers, secrets and unprojected fields at every depth', () => {
  reject('recording', [
    (_, d) => { d.customerId = 'customer_123'; },
    (_, d) => { d.modified = 'sk_test_example'; },
    (_, d) => { d.revision = ['a'.repeat(40)]; },
    r => { r.requests[0].token = 'example'; },
    r => { r.requests[0].diner = 'raw-customer-id'; },
    r => { r.requests.find(x => x.order).order = '1234567890abcdef12345678'; },
    r => { r.requests[0].payment = 'https://checkout.stripe.com/c/pay/example'; },
    r => { r.snapshots[0].states[0].push('stripe-signature'); },
    r => { r.snapshots[0].states[0][0] = ['pending']; },
    r => { r.before.activityId = 'activity'; },
    r => { r.release.signature = 'private'; },
    r => { r.traces[0][0].tags = [{ key: 'order.id', value: 'private' }]; },
    r => { r.traces[0][0].operation = 'POST /api/customer/private/orders'; },
    r => { r.traces[0][0].kind = 'whsec_example'; },
    r => { r.traces[0][0].parent = '1234'; },
    r => { r.orderTraces[0][0].traceId = 'abc'; },
    r => { r.orderTraces[0][0].spans[0].service = 'order/private'; },
    r => { r.orderTraces[0][0].spans[0].error = { message: 'sensitive' }; },
  ]);
});

test('ordinary replay only accepts measured order outcomes and projected request and payment spans', () => {
  reject('orderRecording', [
    r => { r.orderId = 'raw'; },
    r => { r.settings.checkout = 'https://checkout.stripe.com/c/pay/example'; },
    r => { r.events[0].hold = 'cs_test_example'; },
    r => { r.events[0].available++; },
    r => { r.capturedAt += 'token'; },
    r => { r.events.push({ signature: 'private' }); },
    r => { r.spans[0].logs = []; },
    r => { r.paymentSpans[0].tags = []; },
    r => { r.paymentSpans[0].operation = 'order/private'; },
    r => { r.paymentSpans[0].start = '1234'; },
    r => { delete r.paymentSpans; },
  ]);
});

test('all package paths resolve below an arbitrary prefix and only declared files ship', async () => {
  const files = buildPackage();
  const manifest = JSON.parse(files.get('manifest.json'));
  const prefix = new URL('https://example.org/nested/project/v1/');
  const seen = new Set();
  function asset(path) {
    const url = new URL(path, prefix);
    assert.equal(url.href, prefix.href + path);
    assert.ok(files.has(path), path);
    seen.add(path);
    return files.get(path);
  }
  assert.equal(manifest.formatVersion, 1);
  assert.deepEqual(Object.keys(manifest.pages), ['overview', 'playground', 'flash-sale']);
  assert.match(asset(manifest.license).toString(), /SIL Open Font License/);
  assert.match(asset(manifest.entry), /export function mount/);
  assert.match(asset(manifest.preview), /preview\.mjs/);
  asset('preview/preview.mjs');
  asset('manifest.json');
  const zh = JSON.parse(asset(manifest.messages.zh));
  const placeholders = text => text.match(/\{\d+\}/g)?.sort();
  for (const [key, value] of Object.entries(zh)) assert.deepEqual(placeholders(value), placeholders(key), key);
  for (const [path, value] of files) {
    if (!path.startsWith('preview/') && path !== 'manifest.json') {
      assert.equal(manifest.sha256[path], createHash('sha256').update(value).digest('hex'));
    }
    if (!path.endsWith('.mjs')) continue;
    for (const [, key] of value.matchAll(/\bmsg\('([^']+)'/g)) assert.ok(Object.hasOwn(zh, key), key);
  }
  for (const [name, entry] of Object.entries(manifest.pages)) {
    const html = asset(entry.content);
    assert.match(html, /github\.com\/ecstasoy\/gorder#getting-started/);
    assert.doesNotMatch(html, /<(header|nav|footer|dialog|main|script)\b|theme-toggle|(?:Live|Stripe) setup|id="(?:liveMode|createOrder|sendPayment|launch|refresh|openTrace|adjust|pay|stripeLink)"/i);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    const translated = asset(entry.contentZh);
    assert.match(translated, /lang="zh-CN"/);
    assert.match(translated, /在本地运行 Gorder/);
    assert.doesNotMatch(html + translated, /\b(?:Lab|Playground)\b/);
    assert.deepEqual([...translated.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]), ids);
    assert.equal(ids.length, new Set(ids).size, name);
    assert.ok(ids.includes({ overview: 'topology', playground: 'cases', 'flash-sale': 'scenarios' }[name]));
    const script = asset(entry.script);
    assert.doesNotMatch(script, /\b(?:fetch|setInterval|setTimeout|EventSource|WebSocket)\s*\(|globalThis\.|document\.(?:title|getElementById|querySelector|addEventListener)|window\.addEventListener/);
    const module = await import('data:text/javascript;base64,' + Buffer.from(script).toString('base64'));
    assert.equal(typeof module.init, 'function');
    for (const path of entry.styles) assert.match(asset(path), /\.gorder/);
    for (const font of entry.fonts) assert.equal(asset(font.path).subarray(0, 4).toString(), 'wOF2');
    for (const [key, path] of Object.entries(entry.data)) {
      const value = JSON.parse(asset(path));
      assert.deepEqual(value, data[key]);
      if (key !== 'labSources') assert.deepEqual(entry[key === 'stripeRecording' ? key : 'recording'], { revision: value.revision, modified: value.modified });
    }
  }
  assert.deepEqual(seen, new Set(files.keys()));
});

test('the local pages retain navigation, setup instructions and Live entry points', () => {
  for (const name of ['index', 'playground', 'overview']) {
    const html = readFileSync(new URL(name + '.html', lab), 'utf8');
    assert.match(html, /class="theme-toggle"/);
    assert.match(html, /class="siteNav"/);
    assert.match(html, /make lab-live/);
    assert.match(html, name === 'overview' ? /id="refresh"/ : /id="liveMode"/);
  }
});

test('versioned release is reproducible, self-contained and excludes the preview harness', async () => {
  const { packageShowcase } = await import('./package.mjs');
  const { bytes, sha256, manifest } = packageShowcase('0.2.0-local.1');
  assert.equal(manifest.repository, 'ecstasoy/gorder');
  assert.equal(manifest.version, '0.2.0-local.1');
  assert.equal(packageShowcase(manifest.version).sha256, sha256);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), sha256);
  const files = JSON.parse(bytes);
  assert.deepEqual(Object.keys(files), ['manifest.json', ...Object.keys(manifest.sha256)].sort());
  assert.ok(!Object.keys(files).some(file => file.startsWith('preview/')));
  assert.deepEqual(JSON.parse(Buffer.from(files['manifest.json'], 'base64')), manifest);
  assert.throws(() => packageShowcase('../../bad'));
  assert.throws(() => packageShowcase('0.2.0-local.1', true));
});

test('remote source lines require matching, clean recording and checkout revisions', async () => {
  const { matchesSource } = await import('./showcase/mount.mjs');
  const clean = { revision: 'a'.repeat(40), modified: false };
  const dirty = { ...clean, modified: true };
  const different = { revision: 'b'.repeat(40), modified: false };
  assert.ok(matchesSource(clean, { recording: clean }, clean));
  assert.ok(!matchesSource(clean, { recording: clean }, dirty));
  assert.ok(!matchesSource(dirty, { recording: dirty }, clean));
  assert.ok(!matchesSource(clean, { recording: clean }, different));
  assert.ok(!matchesSource(clean, { recording: clean }, { revision: null, modified: null }));
  assert.throws(() => matchesSource(dirty, { recording: clean }, clean), /version mismatch/);
  assert.throws(() => matchesSource(different, { recording: clean }, clean), /version mismatch/);
});
