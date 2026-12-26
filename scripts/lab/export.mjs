// Assemble a dependency-free, replay-only package from explicitly shared blocks.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { publicData } from './public-data.mjs';

const repo = fileURLToPath(new URL('../../', import.meta.url));
const lab = new URL('../../public/lab/', import.meta.url);
const support = new URL('./showcase/', import.meta.url);
const read = (file, base = lab) => readFileSync(new URL(file, base), 'utf8');
const zh = JSON.parse(read('zh.json', support));
const fonts = [
  { family: 'Gorder Plex Sans', path: 'fonts/plex-sans.woff2', weight: '400 600' },
  { family: 'Gorder Plex Mono', path: 'fonts/plex-mono.woff2', weight: '400' },
];
const pages = {
  overview: {
    html: 'overview.html', blocks: 4, scripts: ['overview'], data: {},
    before: 'const live = false;',
  },
  playground: {
    html: 'playground.html', blocks: 7, scripts: ['flow', 'trace', 'playground'],
    data: { orderRecording: 'orders.json', labSources: 'sources.json' },
    before: 'const { runs, revision } = orderRecording;',
    after: `$('cases').hidden = false;
const outcomesByCase = runs.map(run => run.events.at(-1).status);
let selected = Math.max(0, outcomesByCase.indexOf(query.get('scenario')));
function updateOrderLink() {
  const params = new URLSearchParams();
  const payment = $('paymentSpans').getAttribute('aria-pressed') === 'true';
  if (selected || payment) params.set('scenario', outcomesByCase[selected]);
  if (payment) params.set('trace', 'payment');
  navigate?.(params);
}
cases.forEach((button, i) => button.onclick = () => { selected = i; showCase(i); updateOrderLink(); });
$('traceGroups').addEventListener('click', updateOrderLink, { signal });
showCase(selected);
if (runs[selected].paymentSpans && query.get('scenario') === 'paid' && query.get('trace') === 'payment') showTrace(true);
updateOrderLink();`,
  },
  'flash-sale': {
    html: 'index.html', blocks: 6, scripts: ['replay', 'flow', 'trace', 'journey', 'lab', 'replay-links'],
    data: { recording: 'run.json', stripeRecording: 'stripe.json', stripeFullRecording: 'stripe-full.json', labSources: 'sources.json' },
    after: read('flash-sale.js', support),
  },
};

function sourceVersion() {
  const git = (...args) => execFileSync('git', args, { cwd: repo, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  try {
    return { revision: git('rev-parse', 'HEAD'), modified: !!git('status', '--porcelain', '--', 'public/lab', 'scripts/lab', 'internal') };
  } catch {
    return { revision: null, modified: null }; // An archive still carries both recording revisions.
  }
}

function content(name, page) {
  const blocks = [...read(page.html).matchAll(/<!-- replay -->([\s\S]*?)<!-- \/replay -->/g)].map(match => match[1]);
  if (blocks.length !== page.blocks) throw Error('Review replay boundaries in ' + page.html);
  const provenance = name === 'overview' ? '' : '<span id="provenance"></span>';
  return `<div class="gorder ${name}" lang="en">
${blocks.join('').replace(/[ \t]+$/gm, '')}
  <div class="micro reproduce">${provenance}<a href="https://github.com/ecstasoy/gorder#getting-started" target="_blank" rel="noopener">Run Gorder locally ↗</a></div>
</div>\n`;
}

// The replay fragments contain simple text nodes and quoted attributes.
// Fail closed when new English copy has no reviewed translation.
function chinese(name, html) {
  return html.replace('lang="en"', 'lang="zh-CN"')
    .replace(/>([^<>]+)<|(?:aria-label|title|placeholder)="([^"]+)"/g, (match, text, attr) => {
      const key = (text ?? attr).trim();
      if (!/[a-z]/i.test(key) || (name === 'overview' && key === 'Order')) return match;
      if (!Object.hasOwn(zh, key)) throw Error('Missing Chinese translation for ' + key);
      return match.replace(key, zh[key]);
    });
}

function moduleSource(page) {
  const shared = page.scripts.map(name => {
    const text = read(name + '.js');
    const body = text.split('// Shared replay\n').at(-1).split('// Standalone only\n')[0];
    return '// ' + name + '.js\n' + body;
  });
  if (page.scripts.includes('flow')) shared.push(`
// Changing inspector panels changes height. Redrawing the SVG then would
// remove the step that just received keyboard focus.
let flowWidth;
const resize = new ResizeObserver(([entry]) => {
  if (entry.contentRect.width === flowWidth) return;
  flowWidth = entry.contentRect.width;
  drawFlow();
});
resize.observe(root.querySelector('.gorder'));
signal.addEventListener('abort', () => resize.disconnect(), { once: true });`);
  return [
    'export function init({ root, $, signal, pageLinks, linkSource, recording, orderRecording, labSources, msg, locale, stripeRecording, stripeFullRecording, showSource, query, navigate }) {',
    page.before, ...shared, page.after, '}\n',
  ].join('\n');
}

// Scope the document defaults to the fragment inside Shadow DOM. A narrow
// column must also get the small-screen layout on a wide host page.
function stylesheet() {
  const css = read('lab.css');
  if (!css.includes(':root {')) throw Error('Missing lab theme');
  return ':host { container-type: inline-size }\n' +
    (css.slice(css.indexOf(':root {')) + read('showcase.css'))
      .replaceAll(':root', '.gorder').replace(/\bbody\b/g, '.gorder')
      .replaceAll('IBM Plex', 'Gorder Plex').replace(/(\d)vw\b/g, '$1cqw')
      .replace(/@media \(max-width: (\d+)px\)/g, (_, width) =>
        '@container (max-width: ' + ({ 800: 700, 900: 760 }[width] ?? width) + 'px)') +
    `
.gorder { text-align: left; letter-spacing: normal }
.gorder:lang(zh) { --sans: 'Gorder Plex Sans', var(--font-cjk-sans, system-ui), sans-serif; line-break: strict }
.gorder:lang(zh) h1 { line-height: 1.23 }
#parameters { text-wrap: balance; margin-bottom: 28px }
#parameters span { display: inline-block; white-space: nowrap; margin-inline-end: 16px }
.gorder:lang(zh) :is(h1, h2, h3) { letter-spacing: normal }
.reproduce { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; margin-top: 32px }
.request-grid { margin-inline: 0 }
.gorder:has(#journey:not([hidden])) #parameters { display: none }
`;
}

export function buildPackage(version = '0.0.0-local.0') {
  if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-local\.\d+)?$/.test(version)) throw Error('Invalid showcase version');
  const data = publicData(lab);
  const manifest = {
    formatVersion: 1, version, repository: 'ecstasoy/gorder', messages: { zh: 'zh.json' },
    source: sourceVersion(), entry: 'mount.mjs', license: 'fonts/OFL.txt',
    preview: 'preview/index.html', pages: {},
  };
  const files = new Map();
  for (const name of [manifest.entry, manifest.preview, 'preview/preview.mjs']) files.set(name, read(name, support));
  for (const file of [manifest.license, ...fonts.map(font => font.path)]) files.set(file, readFileSync(new URL(file, lab)));
  files.set('showcase.css', stylesheet());
  files.set(manifest.messages.zh, JSON.stringify(zh) + '\n');
  for (const [name, page] of Object.entries(pages)) {
    const entry = manifest.pages[name] = {
      content: name + '.html', contentZh: name + '.zh.html', script: name + '.mjs', styles: ['showcase.css'], data: page.data, fonts,
    };
    for (const [key, path] of Object.entries(page.data)) {
      files.set(path, JSON.stringify(data[key]) + '\n');
      if (key !== 'labSources') {
        const { revision, modified } = data[key];
        entry[key === 'orderRecording' ? 'recording' : key] = { revision, modified };
      }
    }
    const html = content(name, page);
    files.set(entry.content, html);
    files.set(entry.contentZh, chinese(name, html));
    files.set(entry.script, moduleSource(page));
  }
  // The preview harness stays local. The package digest also covers this manifest.
  manifest.sha256 = Object.fromEntries([...files].filter(([path]) => !path.startsWith('preview/'))
    .map(([path, value]) => [path, createHash('sha256').update(value).digest('hex')]));
  files.set('manifest.json', JSON.stringify(manifest, null, 2) + '\n');
  for (const [path, value] of files) {
    if (typeof value !== 'string') continue;
    if (/localhost|127\.0\.0\.1|\/live\/|checkout\.stripe\.com|data-live|\bSTRIPE_KEY\b/i.test(value) ||
        (path.endsWith('.mjs') && path !== manifest.entry && /\bfetch\s*\(/.test(value)) ||
        (path.endsWith('.html') && !path.startsWith('preview/') && /<(header|nav|main|footer|dialog|script)\b/.test(value))) {
      throw Error('Unexpected standalone content in ' + path);
    }
  }
  return files;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const files = buildPackage();
  const dist = join(repo, 'dist');
  const output = join(dist, 'showcase');
  mkdirSync(dist, { recursive: true });
  const stage = mkdtempSync(join(dist, '.showcase-'));
  try {
    for (const [path, value] of files) {
      const target = join(stage, path);
      mkdirSync(join(target, '..'), { recursive: true });
      writeFileSync(target, value);
    }
    rmSync(output, { recursive: true, force: true });
    renameSync(stage, output);
    console.log('Exported ' + files.size + ' files to dist/showcase/');
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
}
