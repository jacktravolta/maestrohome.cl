/* MaestroHome · tema inicial (día / noche) — se carga en <head> para evitar parpadeo */
(() => {
  try {
    const saved = localStorage.getItem('mh-theme');
    const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved === 'dark' || saved === 'light' ? saved : (systemDark ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
  } catch (_) {
    document.documentElement.dataset.theme = 'light';
  }
})();
