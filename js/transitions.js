(() => {
  // tells the browser which way the page switch should swing: into the projects page = forward, back to home = back
  const page = (u) => (/\/projects\/?(\.html)?$/.test(new URL(u, location.href).pathname) ? 1 : 0);
  addEventListener('pageswap', (e) => { if (e.viewTransition && e.activation) { if (page(e.activation.entry.url) < page(e.activation.from.url)) e.viewTransition.types.add('back'); } });
  addEventListener('pagereveal', (e) => { if (e.viewTransition && navigation.activation && navigation.activation.from && page(navigation.activation.entry.url) < page(navigation.activation.from.url)) e.viewTransition.types.add('back'); });
})();

// hero buttons that point to a section on this page ("Say hello") play the same swing as the ones that open another page ("Latest work"):
// the jump to the section is wrapped in a view transition, so the current view swings away and the new one swings in
document.addEventListener('click', (e) => {
  const a = e.target.closest && e.target.closest('.cta a[href^="#"]');
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || !document.startViewTransition || (window.P && P.reduce)) return;
  const el = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
  if (!el) return;
  e.preventDefault();
  const root = document.documentElement;
  const id = el.id, off = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  root.classList.add('vt');
  const vt = document.startViewTransition(() => {
    scrollTo({ top: el.getBoundingClientRect().top + scrollY - off, behavior: 'instant' });
    history.replaceState(null, '', '#' + id);
  });
  vt.finished.finally(() => root.classList.remove('vt'));
}, true);
