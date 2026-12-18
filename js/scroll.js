(() => {
  if (!window.P) return;
  const { root, clamp, reduce } = P;
  const doc = document.scrollingElement || root;
  P.scrollToY = (y) => { if (reduce) return scrollTo(0, y); go(y, 0.2); };
  if (reduce) return;

  // Inertial scrolling for mouse wheels (accelerates when you keep scrolling).
  // Trackpads and touch already have native momentum, so those scroll natively.
  // The rAF loop only runs while a wheel glide is in progress (no per-frame work when idle).
  const SMOOTH = 0.13;                  // seconds: how long the page takes to catch up with the wheel
  const ACCEL = 0.11, ACCEL_MAX = 11;   // each quick wheel tick adds 11% speed, up to ~2.2x
  let cur = scrollY, target = scrollY, tau = SMOOTH, active = false, streak = 0, lastWheel = 0, lastSet = scrollY;
  let last = performance.now();
  const max = () => Math.max(0, doc.scrollHeight - innerHeight);
  root.classList.add('js-scroll');

  function go(y, t) { target = clamp(y, 0, max()); tau = t || SMOOTH; if (!active) { cur = lastSet = scrollY; active = true; } }

  addEventListener('wheel', (e) => {
    if (e.ctrlKey || e.defaultPrevented || root.classList.contains("loading") || root.classList.contains('menu-open')) return;
    let d = e.deltaY;
    if (e.deltaMode === 1) d *= 33; else if (e.deltaMode === 2) d *= innerHeight;
    // small / fractional deltas = trackpad: leave it to the browser
    if (!e.deltaMode && (Math.abs(e.deltaY) < 40 || e.deltaY % 1 !== 0) && !active) return;
    if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    const now = performance.now();
    streak = now - lastWheel < 160 ? Math.min(ACCEL_MAX, streak + 1) : 0; lastWheel = now;
    if (!active) { cur = target = lastSet = scrollY; }
    target = clamp(target + d * (1 + streak * ACCEL), 0, max());
    tau = SMOOTH; active = true;
  }, { passive: false });

  // in-page anchors glide too
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
    const id = decodeURIComponent(a.getAttribute('href').slice(1)), el = id ? document.getElementById(id) : null;
    if (!id) { e.preventDefault(); go(0, 0.2); return; }
    if (!el) return;
    e.preventDefault();
    const off = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    go(el.getBoundingClientRect().top + scrollY - off, 0.2);
    history.replaceState(null, '', id === 'top' ? location.pathname + location.search : '#' + id);
  });

  const tick = (t) => {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (t - last) / 1000); last = t;
    if (active) {
      // someone else moved the page (keyboard, scrollbar drag, find-in-page): stop animating and follow them
      if (Math.abs(scrollY - lastSet) > 2) { active = false; cur = target = scrollY; }
      else {
        cur += (target - cur) * (1 - Math.exp(-dt / tau));
        if (Math.abs(target - cur) < 0.4) { cur = target; active = false; }
        scrollTo({ top: cur, behavior: 'instant' }); lastSet = scrollY;
      }
    }
  };
  requestAnimationFrame(tick);
})();
