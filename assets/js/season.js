// Inline this small switcher in the head so a saved choice applies before paint.
(() => {
  const sheet = document.getElementById('seasonal-theme');
  const themes = ['christmas', 'new-year', 'none'];
  const names = { christmas: 'Christmas', 'new-year': 'New Year', none: 'Standard' };
  const key = 'sonix.theme';
  const fallback = sheet.dataset.default;
  let season = fallback;
  let removeDecorations;

  function select(value) {
    if (!themes.includes(value) || season === value) return;
    season = value;
    if (season === 'none') sheet.removeAttribute('href');
    else sheet.href = sheet.dataset.css + season + '.css?' + sheet.dataset.version;
  }

  try {
    select(localStorage.getItem(key));
  } catch {
    // The button still works for this page if browser storage is blocked.
  }

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('season-switch');
    const status = document.getElementById('season-status');
    const next = () => themes[(themes.indexOf(season) + 1) % themes.length];

    function render() {
      document.querySelectorAll('.blog[data-season]').forEach(blog => {
        if (blog.dataset.season !== season) {
          blog.dataset.season = season;
          document.dispatchEvent(new Event('sonix:theme'));
        }
      });
      document.querySelectorAll('.christmas-greeting').forEach(el => el.hidden = season !== 'christmas');
      document.querySelectorAll('.new-year-greeting, .new-year-fireworks').forEach(el => el.hidden = season !== 'new-year');

      const chart = document.querySelector('.network-snapshot iframe');
      if (chart) {
        const url = new URL(chart.src);
        const palette = season === 'new-year' ? 'dark' : 'light';
        if (url.searchParams.get('theme') !== palette) {
          url.searchParams.set('theme', palette);
          chart.src = url.href;
        }
      }

      removeDecorations?.();
      removeDecorations = null;
      if (season === 'new-year') {
        const moduleURL = new URL('../js/new-year.js?' + sheet.dataset.version, sheet.href);
        import(moduleURL).then(({ decorateNewYear }) => {
          if (season === 'new-year' && !removeDecorations) removeDecorations = decorateNewYear();
        });
      }
      if (button) {
        button.title = names[season] + ' theme. Switch to ' + names[next()];
        button.setAttribute('aria-label', button.title);
        button.hidden = false;
      }
    }

    button?.addEventListener('click', () => {
      select(next());
      try {
        if (season === fallback) localStorage.removeItem(key);
        else localStorage.setItem(key, season);
      } catch {
        // Keep the current selection even when it can't be saved.
      }
      render();
      status.textContent = names[season] + ' theme selected';
    });
    render();
  });
})();
