(() => {
  if (!window.P || P.reduce) return;
  const { root, clamp } = P;
  // Scroll warp: the page's scroll velocity (smoothed, signed, -1..1) is published as --v / --av on <html>.
  // css/warp.css turns that into skew / stretch / depth on the hero, about and contact sections.
  // Same idea as the horizontal gallery on projects, but driven by how fast you scroll instead of how far the track has left to go.
  const FULL = 2.6;      // px per ms that counts as "full" warp (a fast wheel flick)
  const FOLLOW = 0.16;   // how quickly the warp reacts (0..1 per frame at 60fps)
  const RELAX = 0.1;     // how quickly it settles back to flat
  let y = scrollY, v = 0, last = performance.now(), on = false, raf = 0;
  root.classList.add('warp');

  const tick = (t) => {
    const dt = Math.max(1, Math.min(64, t - last)); last = t;
    const f = dt / 16.67;
    const dy = scrollY - y; y = scrollY;
    const target = clamp(dy / dt / FULL, -1, 1);
    const k = Math.abs(target) > Math.abs(v) ? FOLLOW : RELAX;
    v += (target - v) * (1 - Math.pow(1 - k, f));
    if (Math.abs(v) < 0.002 && dy === 0) {
      v = 0; raf = 0;
      root.style.setProperty('--v', '0'); root.style.setProperty('--av', '0');
      if (on) { on = false; root.classList.remove('warping'); }
      return;
    }
    root.style.setProperty('--v', v.toFixed(4)); root.style.setProperty('--av', Math.abs(v).toFixed(4));
    if (!on && Math.abs(v) > 0.01) { on = true; root.classList.add('warping'); }
    raf = requestAnimationFrame(tick);
  };
  // only runs while the page is moving: no per-frame work when idle
  const wake = () => { if (root.classList.contains('vt')) { y = scrollY; return; } if (!raf) { last = performance.now(); y = scrollY; raf = requestAnimationFrame(tick); } };
  addEventListener('scroll', wake, { passive: true });
})();
