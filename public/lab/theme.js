// Use the same preference as kunhua.sh when the demo is hosted on that origin.
(() => {
  const key = 'kunhua-theme';
  const root = document.documentElement;
  let theme;
  try { theme = localStorage.getItem(key); } catch { /* Storage can be disabled. */ }
  if (theme !== 'dark' && theme !== 'light') {
    theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  root.dataset.theme = theme;
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-toggle');
    function apply(value) {
      root.dataset.theme = value;
      button.setAttribute('aria-label', value === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
    apply(theme);
    button.onclick = () => {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark');
      try { localStorage.setItem(key, root.dataset.theme); } catch { /* Page-only choice. */ }
    };
    window.addEventListener('storage', event => {
      if (event.key === key && ['light', 'dark'].includes(event.newValue)) apply(event.newValue);
    });
  });
})();
