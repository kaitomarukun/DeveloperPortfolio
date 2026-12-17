(() => {
  const S = window.SITE, root = document.documentElement;
  if (!S) { console.error('config.js did not load (window.SITE missing).'); root.className = ''; return; }
  window.P = {
    S, root, T: S.theme || {}, H: S.hero || {},
    $: (s, r = document) => r.querySelector(s),
    $$: (s, r = document) => [...r.querySelectorAll(s)],
    esc: (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
    lerp: (a, b, t) => a + (b - a) * t,
    clamp: (v, a, b) => Math.min(b, Math.max(a, v)),
    pad2: (n) => String(n).padStart(2, '0'),
    reduce: matchMedia('(prefers-reduced-motion: reduce)').matches,
    fine: matchMedia('(hover: hover) and (pointer: fine)').matches,
    sda: root.classList.contains('sda'),
  };
})();
