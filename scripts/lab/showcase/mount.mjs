// Each mount owns a shadow tree, its listeners and its in-flight reads.
const mounts = new WeakMap();

// A clean revision match is required for every GitHub line anchor.
export function matchesSource(recording, entry, source) {
  if (recording.revision !== entry.recording.revision || recording.modified !== entry.recording.modified) {
    throw Error('Recording version mismatch');
  }
  return recording.modified === false && source.modified === false && recording.revision === source.revision;
}

export function mount(container, { page, baseURL = new URL('./', import.meta.url), links = {}, content, locale = 'en', onNavigate } = {}) {
  const base = new URL(baseURL, container.ownerDocument.baseURI);
  if (!base.pathname.endsWith('/')) base.pathname += '/';
  const version = new URL(import.meta.url).searchParams.get('v');
  const url = path => {
    const asset = new URL(path, base);
    if (version) asset.searchParams.set('v', version);
    return asset;
  };
  mounts.get(container)?.();
  const controller = new AbortController();
  const { signal } = controller;
  const host = document.createElement('div');
  const root = host.attachShadow({ mode: 'open' });
  const $ = id => root.getElementById(id);
  function unmount() {
    if (signal.aborted) return;
    controller.abort();
    host.remove();
    mounts.delete(container);
  }
  mounts.set(container, unmount);

  async function read(path, format) {
    const response = await fetch(url(path), { signal });
    if (!response.ok) throw Error('Cannot load Gorder asset ' + path);
    return response[format]();
  }

  function stylesheet(path) {
    return new Promise((resolve, reject) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = url(path);
      link.onload = resolve;
      link.onerror = () => reject(Error('Cannot load Gorder stylesheet ' + path));
      signal.addEventListener('abort', () => reject(signal.reason), { once: true });
      root.append(link);
    });
  }

  async function start() {
    const manifest = await read('manifest.json', 'json');
    signal.throwIfAborted();
    if (manifest.formatVersion !== 1 || !Object.hasOwn(manifest.pages, page)) throw Error('Unsupported Gorder page or package');
    const entry = manifest.pages[page];
    host.hidden = true;
    container.append(host);
    const [html, module, pairs, translations] = await Promise.all([
      content ?? read(locale === 'zh' ? entry.contentZh : entry.content, 'text'),
      import(url(entry.script)),
      Promise.all(Object.entries(entry.data).map(async ([key, path]) => [key, await read(path, 'json')])),
      locale === 'zh' ? read(manifest.messages.zh, 'json') : {},
      ...entry.styles.map(stylesheet),
    ]);
    signal.throwIfAborted();
    const fragment = document.createElement('template');
    fragment.innerHTML = html;
    root.append(fragment.content);
    const body = root.querySelector('.gorder');
    const themeRoot = container.closest('[data-theme]') ?? document.documentElement;
    const updateTheme = () => { body.dataset.theme = themeRoot.dataset.theme ?? 'light'; };
    const observer = new MutationObserver(updateTheme);
    observer.observe(themeRoot, { attributes: true, attributeFilter: ['data-theme'] });
    signal.addEventListener('abort', () => observer.disconnect(), { once: true });
    updateTheme();

    // Document font registries are shared. Keep the names private to this
    // package and remove just the faces owned by this mount on navigation.
    for (const { family, path, weight } of entry.fonts) {
      const face = new FontFace(family, 'url(' + JSON.stringify(url(path).href) + ')', { weight, display: 'swap' });
      document.fonts.add(face);
      signal.addEventListener('abort', () => document.fonts.delete(face), { once: true });
    }
    const data = Object.fromEntries(pairs);
    const recording = data.recording ?? data.orderRecording;
    const msg = (text, ...values) => (Object.hasOwn(translations, text) ? translations[text] : text)
      .replace(/\{(\d+)\}/g, (_, n) => values[n]);
    function showSource(recording) {
      const metadata = recording === data.stripeFullRecording ? entry.stripeFullRecording
        : recording === data.stripeRecording ? entry.stripeRecording : entry.recording;
      const linkSource = matchesSource(recording, { recording: metadata }, manifest.source);
      const revision = recording.revision.slice(0, 7);
      const build = manifest.source.revision?.slice(0, 7);
      const note = build && build !== revision ? msg(' · Source excerpts from build {0}', build)
        : msg(' · Source excerpts from this build');
      $('provenance').textContent = (recording.modified ? msg('Recorded at {0} with local changes', revision)
        : msg('Recorded at {0}', revision)) + (linkSource ? '' : note);
      return linkSource;
    }
    const linkSource = data.orderRecording && showSource(recording);
    const query = new URLSearchParams(container.ownerDocument.location.search);
    host.hidden = false;
    module.init({ root, $, signal, pageLinks: links, linkSource, msg, locale, showSource, query, navigate: onNavigate, ...data });
  }

  const ready = start().catch(error => {
    if (signal.aborted) return;
    unmount();
    throw error;
  });
  return { ready, unmount };
}
