(() => {
  if (!window.P) return;
  const { S, root, $, $$, clamp, reduce } = P;
  const L = S.loader || {}, loaderOn = L.enabled !== false && !reduce;
  const finish = () => {
    root.classList.remove('loading'); root.classList.add('ready');
    setTimeout(() => {
      document.body.classList.add('hero-in'); root.classList.add('hero-in');
      $$('.hero [data-reveal]').forEach((el) => el.classList.add('in'));
      
    }, loaderOn ? 350 : 0);
    if (location.hash && document.querySelector(location.hash)) setTimeout(() => document.querySelector(location.hash).scrollIntoView(), 50);
  };
  const ld = $('#loader');
  if (!loaderOn) { if (ld) ld.style.display = 'none'; return finish(); }
  // black screen that paintbrush strokes wipe away
  const cv = $('#loaderPaint'), c = cv.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2);
  let W = innerWidth, H = innerHeight;
  const fillBlack = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.globalCompositeOperation = 'source-over'; c.fillStyle = '#000'; c.fillRect(0, 0, W, H); };
  fillBlack();
  const brush = (done) => {
    // a few BIG round brush strokes; each is a trail of overlapping circles
    const N = W < 700 ? 3 : 4, band = H / N, R = band * 0.85, DUR = 3000, STROKE = 0.5;
    const strokes = Array.from({ length: N }, (_, i) => ({
      y: band * (i + 0.5), dir: i % 2 ? -1 : 1, delay: (i / (N - 1)) * (1 - STROKE), ph: Math.random() * 6, px: null, py: 0
    }));
    c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000';
    const stamp = (x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
    const t0 = performance.now();
    const step = (t) => {
      const p = clamp((t - t0) / DUR, 0, 1);
      for (const s of strokes) {
        const sp = clamp((p - s.delay) / STROKE, 0, 1);
        if (sp <= 0) continue;
        const e = sp < 0.5 ? 4 * sp * sp * sp : 1 - Math.pow(-2 * sp + 2, 3) / 2; // smooth in/out
        const span = W + R * 2, x = s.dir > 0 ? -R + e * span : W + R - e * span;
        const y = s.y + Math.sin(x / W * 4 + s.ph) * band * 0.15;
        const r = R * (0.95 + 0.05 * Math.sin(x / 90 + s.ph));
        if (s.px !== null) {
          const dx = x - s.px, dy = y - s.py, n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / (R * 0.2)));
          for (let k = 1; k <= n; k++) stamp(s.px + dx * k / n, s.py + dy * k / n, r);
        } else stamp(x, y, r);
        s.px = x; s.py = y;
      }
      if (p < 1) requestAnimationFrame(step);
      else { cv.style.transition = 'opacity .35s'; cv.style.opacity = '0'; setTimeout(done, 380); }
    };
    requestAnimationFrame(step);
  };
  // start straight on the paintbrush wipe (no progress bar); wait briefly for fonts so the reveal doesn't jump
  const t0 = performance.now();
  let fontsOk = false; (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { fontsOk = true; });
  const go = (t) => {
    if (!fontsOk && t - t0 < 1500) return requestAnimationFrame(go);
    finish(); brush(() => { if (ld) ld.style.display = 'none'; });
  };
  requestAnimationFrame(go);
})();
