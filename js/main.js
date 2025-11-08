(() => {
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const root = document.documentElement;
  const toggle = document.querySelector('[data-theme-toggle]');

  
  const saved = localStorage.getItem('theme');
  if (saved === 'dark' || saved === 'light') {
    root.setAttribute('data-theme', saved);
    if (toggle) toggle.setAttribute('aria-pressed', String(saved === 'dark'));
  }

  function flipTheme() {
    const isDark = root.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    if (toggle) toggle.setAttribute('aria-pressed', String(next === 'dark'));
  }
  if (toggle) toggle.addEventListener('click', flipTheme);
})();
