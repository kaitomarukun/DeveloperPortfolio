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
    initialHash: location.hash,
    navLock: !!location.hash,
  };
  // custom arrow used everywhere on the site (curved head, round caps). dir: r (default), l, u, d, ne
  P.arrow = (dir = 'r') => '<svg class="ar ar-' + dir + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.5 12h16.2"/><path d="M14.1 5.6c.9 3 3 4.8 6.2 6.4-3.2 1.6-5.3 3.4-6.2 6.4"/></svg>';
})();
