(() => {
  const key = 'celestial-atlas-theme';
  const valid = value => value === 'light' || value === 'dark';
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  const chosen = valid(saved);

  function apply(theme, remember = false) {
    if (!valid(theme)) return;
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f5f3ed' : '#080e17');
    document.querySelectorAll('[data-theme-choice]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme));
    });
    if (remember) {
      try { localStorage.setItem(key, theme); } catch {}
    }
    document.dispatchEvent(new CustomEvent('themechange', {detail: {theme}}));
  }

  apply(chosen ? saved : 'dark');
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-theme-choice]').forEach(button => {
      button.addEventListener('click', () => apply(button.dataset.themeChoice, true));
    });
    apply(document.documentElement.dataset.theme);
  }, {once: true});
  window.addEventListener('storage', event => {
    if (event.key !== key) return;
    apply(valid(event.newValue) ? event.newValue : 'dark');
  });
})();
