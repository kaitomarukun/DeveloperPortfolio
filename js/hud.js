(() => {
  if (!window.P) return;
  const { S, T, root, $, $$, esc, lerp, clamp, reduce, sda, sections } = P;
  const links = $$('[data-sec]');
  let current = 'top';
  const secIO = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    if (P.navLock) return; // landing on /#about: don't rewrite the hash before loader.js has scrolled there
    current = en.target.id;
    const want = current === 'top' ? '' : '#' + current;
    if (location.hash !== want) history.replaceState(null, '', location.pathname + location.search + want);
    links.forEach((a) => a.classList.toggle('active', a.dataset.sec === current && !a.classList.contains('btn-nav')));
  }), { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => { const el = document.getElementById(s.id); if (el) secIO.observe(el); });
  const nav = $('#nav');
  const m = P.m = { x: innerWidth / 2, y: innerHeight / 2, cx: innerWidth / 2, cy: innerHeight / 2, seen: false };
  addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') { m.x = e.clientX; m.y = e.clientY; } }, { passive: true });
  let lastY = 0, first = true;
  const tick = () => {
    const y = scrollY;
    if (y === lastY && !first) { requestAnimationFrame(tick); return; }
    first = false;
    if (!sda) {
      if (!reduce) { const hp = clamp(y / (innerHeight * 1.1), 0, 1).toFixed(3); if (hp !== tick.hp) { tick.hp = hp; root.style.setProperty('--hp', hp); } }
    }
    if (!root.classList.contains('menu-open') && !document.body.classList.contains('page-projects')) nav.classList.toggle('hide', y > lastY + 4 && y > 400 ? true : y < lastY - 4 ? false : nav.classList.contains('hide'));
    lastY = y;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
