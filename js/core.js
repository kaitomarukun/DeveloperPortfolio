(() => {
  if (!window.P) return;
  const { H, root, $, lerp, clamp, reduce, fine, m } = P;
  const cv = $('#core'); if (!cv) return;
  const ctx = cv.getContext('2d'), TAU = Math.PI * 2, golden = Math.PI * (3 - Math.sqrt(5));

  const G = 168;
  let px = null;
  const sample = (u, v) => {
    if (!px) return [255, 214, 90];
    const ix = clamp((u * G) | 0, 0, G - 1), iy = clamp((v * G) | 0, 0, G - 1), k = (iy * G + ix) * 4;
    return [px[k], px[k + 1], px[k + 2]];
  };
  const off = document.createElement('canvas'); off.width = off.height = G;
  const octx = off.getContext('2d', { willReadFrequently: true });
  const smiley = () => {
    octx.fillStyle = '#1b1530'; octx.fillRect(0, 0, G, G);
    const g = octx.createRadialGradient(G * .4, G * .35, 4, G / 2, G / 2, G * .5);
    g.addColorStop(0, '#fff1a8'); g.addColorStop(1, '#ffb52e');
    octx.fillStyle = g; octx.beginPath(); octx.arc(G / 2, G / 2, G * .46, 0, TAU); octx.fill();
    octx.fillStyle = '#3a2410';
    octx.beginPath(); octx.ellipse(G * .36, G * .4, G * .05, G * .08, 0, 0, TAU); octx.fill();
    octx.beginPath(); octx.ellipse(G * .64, G * .4, G * .05, G * .08, 0, 0, TAU); octx.fill();
    octx.lineWidth = G * .05; octx.lineCap = 'round'; octx.strokeStyle = '#3a2410';
    octx.beginPath(); octx.arc(G / 2, G * .52, G * .24, .15 * Math.PI, .85 * Math.PI); octx.stroke();
    px = octx.getImageData(0, 0, G, G).data;
  };
  smiley();
  if (H.profileImage) {
    const img = new Image();
    img.onload = () => {
      const s = Math.min(img.width, img.height), sx = (img.width - s) / 2, sy = (img.height - s) * 0.25;
      octx.clearRect(0, 0, G, G); octx.drawImage(img, sx, sy, s, s, 0, 0, G, G);
      try { px = octx.getImageData(0, 0, G, G).data; } catch (e) { smiley(); console.warn('Profile image unreadable (open the site over http://, not file://).'); }
    };
    img.onerror = () => console.info('No profile image at', H.profileImage, '- showing the placeholder smiley.');
    img.src = H.profileImage;
  }

  const N = fine ? 3400 : 1900, pts = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * golden;
    const x = Math.cos(th) * r, z = Math.sin(th) * r, a = Math.random() * TAU, d = 1.6 + Math.random() * 2.2;
    pts.push({ x, y, z, ph: Math.random() * TAU, sx: Math.cos(a) * d, sy: Math.sin(a) * d * 0.8, sz: (Math.random() - .5) * 3, dl: Math.random() * 0.35 });
  }

  let w = 0, h = 0, dpr = 1;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    const r = cv.getBoundingClientRect(); w = r.width; h = r.height;
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  new ResizeObserver(resize).observe(cv); resize();

  const st = { ry: 0, rx: 0, vy: 0, vx: 0, mx: -999, my: -999, hover: 0, drag: false, lx: 0, ly: 0, moved: 0, pulse: 9, zoom: 1, asm: 0 };
  cv.addEventListener('pointermove', (e) => {
    const r = cv.getBoundingClientRect(); st.mx = e.clientX - r.left; st.my = e.clientY - r.top;
    if (st.drag) {
      const dx = e.clientX - st.lx, dy = e.clientY - st.ly; st.lx = e.clientX; st.ly = e.clientY; st.moved += Math.abs(dx) + Math.abs(dy);
      st.ry += dx * 0.009; st.rx = clamp(st.rx + dy * 0.009, -1.2, 1.2); st.vy = dx * 0.0016;
    }
  });
  cv.addEventListener('pointerenter', () => { st.hover = 1; });
  cv.addEventListener('pointerleave', () => { st.hover = 0; st.mx = st.my = -999; });
  cv.addEventListener('pointerdown', (e) => { st.drag = true; st.moved = 0; st.lx = e.clientX; st.ly = e.clientY; cv.setPointerCapture(e.pointerId); });
  const up = () => { if (st.drag && st.moved < 6) st.pulse = 0; st.drag = false; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

  let visible = true; new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(cv);
  let last = performance.now();
  const ease = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const frame = (t) => {
    requestAnimationFrame(frame);
    if (!visible || document.hidden) { last = t; return; }
    const dt = Math.min(48, t - last) / 16.67; last = t;
    if (reduce) st.asm = 2; else if (root.classList.contains('hero-in')) st.asm = Math.min(2, st.asm + 0.011 * dt);
    const tiltY = ((m.x / innerWidth) - 0.5) * 0.7, tiltX = ((m.y / innerHeight) - 0.5) * 0.45;
    st.ry += st.vy * dt * 16; st.vy *= Math.pow(0.95, dt);
    if (!st.drag) {
      const home = Math.round(st.ry / TAU) * TAU + tiltY;
      st.ry += (home - st.ry) * 0.045 * dt;
      st.rx += (tiltX - st.rx) * 0.06 * dt;
    }
    st.pulse = Math.min(9, st.pulse + 0.016 * dt);
    st.zoom = lerp(st.zoom, st.drag ? 0.95 : 1 + st.hover * 0.035, 0.1);

    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.4 * st.zoom;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.4);
    g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);

    const cyw = Math.cos(st.ry), syw = Math.sin(st.ry), cxw = Math.cos(st.rx), sxw = Math.sin(st.rx);
    const front = -1.2 + st.pulse * 0.55, time = t * 0.0014, dotScale = w > 500 ? 1 : 0.8;
    for (let i = 0; i < N; i++) {
      const p = pts[i], e = ease((st.asm - p.dl) / 1.05);
      const ox = lerp(p.sx, p.x, e), oy = lerp(p.sy, p.y, e), oz = lerp(p.sz, p.z, e);
      const x = ox * cyw + oz * syw; let z = -ox * syw + oz * cyw; const y = oy * cxw - z * sxw; z = oy * sxw + z * cxw;
      const wave = st.pulse < 8 ? Math.exp(-Math.pow((p.y - front) * 5, 2)) * 0.22 * (1 - st.pulse / 8) : 0;
      const k = 1 + Math.sin(time + p.ph) * 0.012 + wave, persp = 1.8 / (1.8 - z * 0.5);
      let sx = cx + x * R * k * persp, sy = cy + y * R * k * persp, glowUp = wave * 3;
      const dx = sx - st.mx, dy = sy - st.my, d = Math.hypot(dx, dy);
      if (d < 120) { const f = Math.pow(1 - d / 120, 2); sx += (dx / (d || 1)) * f * 30; sy += (dy / (d || 1)) * f * 30; glowUp += f; }
      const depth = (z + 1) / 2, c = sample((p.x + 1) / 2, (1 - p.y) / 2);
      const lum = 0.35 + depth * 0.65 + glowUp * 0.4, a = clamp((0.25 + depth * 0.75) * clamp(e * 1.4, 0, 1), 0, 1), boost = glowUp * 60;
      ctx.fillStyle = `rgba(${clamp(c[0] * lum + boost, 0, 255) | 0},${clamp(c[1] * lum + boost, 0, 255) | 0},${clamp(c[2] * lum + boost, 0, 255) | 0},${a.toFixed(2)})`;
      ctx.beginPath(); ctx.arc(sx, sy, (0.6 + depth * 1.35 + glowUp * 1.1) * dotScale, 0, TAU); ctx.fill();
    }
  };
  requestAnimationFrame(frame);
})();
