(() => {
  if (!window.P) return;
  const { H, root, $, lerp, clamp, reduce, fine, m } = P;
  const cv = $('#core'); if (!cv) return;
  const ctx = cv.getContext('2d'), TAU = Math.PI * 2, golden = Math.PI * (3 - Math.sqrt(5));
  const G = 512;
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
    octx.fillStyle = '#2a1a8a';
    octx.beginPath(); octx.ellipse(G * .35, G * .38, G * .075, G * .115, 0, 0, TAU); octx.fill();
    octx.beginPath(); octx.ellipse(G * .65, G * .38, G * .075, G * .115, 0, 0, TAU); octx.fill();
    octx.lineWidth = G * .08; octx.lineCap = 'round'; octx.strokeStyle = '#2a1a8a';
    octx.beginPath(); octx.arc(G / 2, G * .5, G * .27, .15 * Math.PI, .85 * Math.PI); octx.stroke();
    px = octx.getImageData(0, 0, G, G).data;
  };
  smiley();
  if (H.profileImage) {
    const img = new Image();
    img.onload = () => {
      const s = Math.min(img.width, img.height), sx = (img.width - s) / 2, sy = (img.height - s) * 0.25;
      octx.imageSmoothingEnabled = true; octx.imageSmoothingQuality = 'high'; octx.fillStyle = '#f2cd07'; octx.fillRect(0, 0, G, G); octx.drawImage(img, sx, sy, s, s, 0, 0, G, G);
      try { px = octx.getImageData(0, 0, G, G).data; bake(); } catch (e) { smiley(); bake(); console.warn('Profile image unreadable (open the site over http://, not file://).'); }
    };
    img.onerror = () => console.info('No profile image at', H.profileImage, '- showing the placeholder smiley.');
    img.src = H.profileImage;
  }
  const N = fine ? 7500 : 6000, pts = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * golden;
    const x = Math.cos(th) * r, z = Math.sin(th) * r, a = Math.random() * TAU, d = 1.6 + Math.random() * 2.2;
    pts.push({ x, y, z, ph: Math.random() * TAU, sx: Math.cos(a) * d, sy: Math.sin(a) * d * 0.8, sz: (Math.random() - .5) * 3, dl: Math.random() * 0.35, r: 255, g: 214, b: 90 });
  }
  // Sample the image once per dot (sphere positions never change). Dark features are lifted to a dim violet
  // so the eyes and mouth read as shapes against the dark glass instead of vanishing.
  // Mild contrast + brightness lift so the figure separates from the dark background without changing its hues.
  const pop = (v, floor) => clamp((v - 128) * 1.15 + 128 + 10, floor, 255);
  function bake() {
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], c = sample((p.x + 1) / 2, (1 + p.y) / 2); // screen y points down, so +y maps to the lower half of the image
      p.r = pop(c[0], 28); p.g = pop(c[1], 22); p.b = pop(c[2], 60);
    }
  }
  bake();
  // fillStyle strings are cached by a packed 5-5-5-4 bit key, so only a few hundred distinct colours are ever parsed.
  const styles = new Map(); let curKey = -1;
  const setFill = (r, g, b, a) => {
    const qa = (a * 15) | 0, key = ((r >> 3) << 13) | ((g >> 3) << 8) | ((b >> 3) << 3) | (qa >> 1);
    if (key === curKey) return; curKey = key;
    let v = styles.get(key);
    if (!v) { v = `rgba(${(r >> 3) << 3},${(g >> 3) << 3},${(b >> 3) << 3},${((qa >> 1) / 7).toFixed(2)})`; styles.set(key, v); }
    ctx.fillStyle = v;
  };
  // Everything is drawn in whole device pixels: the backing store matches the screen (up to 3x) and every dot is
  // one fixed-size square snapped to the pixel grid, so dots never shimmer between sizes. Depth only changes
  // brightness/opacity. The dot size follows the dot spacing, so it scales with the sphere, not with the window.
  let w = 0, h = 0, dpr = 1, dot = 2;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    const r = cv.offsetWidth ? { width: cv.offsetWidth, height: cv.offsetHeight } : cv.getBoundingClientRect();
    w = r.width; h = r.height;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    const Rd = Math.min(cv.width, cv.height) * 0.4; // sphere radius in device px
    dot = Math.max(2, Math.round(Rd * Math.sqrt(4 * Math.PI / N) * 0.36));
  };
  new ResizeObserver(resize).observe(cv); resize();
  const wrap = cv.parentElement;
  const st = { ry: 0, rx: 0, vy: 0, vx: 0, mx: -999, my: -999, hover: 0, drag: false, lx: 0, ly: 0, moved: 0, pulse: 9, zoom: 1, asm: 0, burst: 0, lx2: 0, ly2: 0 };
  cv.addEventListener('pointermove', (e) => {
    const r = cv.getBoundingClientRect(); st.mx = e.clientX - r.left; st.my = e.clientY - r.top;
  });
  cv.addEventListener('pointerenter', () => { st.hover = 1; });
  cv.addEventListener('pointerleave', () => { st.hover = 0; st.mx = st.my = -999; });
  let visible = true; new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(cv);
  let last = performance.now();
  const ease = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const frame = (t) => {
    requestAnimationFrame(frame);
    if (!visible || document.hidden) { last = t; return; }
    const dt = Math.min(48, t - last) / 16.67; last = t;
    if (reduce) st.asm = 2; else if (root.classList.contains('hero-in')) st.asm = Math.min(2, st.asm + 0.011 * dt);
    const tiltY = fine ? ((m.x / innerWidth) - 0.5) * 0.9 : 0, tiltX = fine ? -((m.y / innerHeight) - 0.5) * 0.6 : 0;
    st.ry += (tiltY - st.ry) * 0.045 * dt;
    st.rx += (tiltX - st.rx) * 0.06 * dt;
    st.zoom = lerp(st.zoom, 1 + st.hover * 0.035, 0.1);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.4 * st.zoom;
    const g = ctx.createRadialGradient(cx * dpr, cy * dpr, 0, cx * dpr, cy * dpr, R * dpr * 1.4);
    g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, cv.width, cv.height); curKey = -1;
    const half = dot / 2;
    const cyw = Math.cos(st.ry), syw = Math.sin(st.ry), cxw = Math.cos(st.rx), sxw = Math.sin(st.rx);
    const time = t * 0.0014, near = st.mx > -900;
    for (let i = 0; i < N; i++) {
      const p = pts[i], e = ease((st.asm - p.dl) / 1.05);
      const ox = lerp(p.sx, p.x, e), oy = lerp(p.sy, p.y, e), oz = lerp(p.sz, p.z, e);
      const x = ox * cyw + oz * syw; let z = -ox * syw + oz * cyw; const y = oy * cxw - z * sxw; z = oy * sxw + z * cxw;
      const k = 1 + Math.sin(time + p.ph) * 0.012, persp = 1.8 / (1.8 - z * 0.5);
      let sx = cx + x * R * k * persp, sy = cy + y * R * k * persp, glowUp = 0;
      const dx = sx - st.mx, dy = sy - st.my, d2 = near ? dx * dx + dy * dy : 1e9;
      if (d2 < 28900) { const d = Math.sqrt(d2); const f = (1 - d / 170) * (1 - d / 170); sx += (dx / (d || 1)) * f * 46; sy += (dy / (d || 1)) * f * 46; glowUp += f; }
      const depth = (z + 1) / 2;
      // back-facing dots fade hard so they don't ghost through the eyes and mouth of the front face
      const lum = 0.7 + depth * 0.6 + glowUp * 0.4, a = clamp((0.1 + depth * 0.6 + depth * depth * 0.5) * clamp(e * 1.4, 0, 1), 0, 1), boost = glowUp * 60;
      if (a < 0.04) continue;
      setFill(clamp(p.r * lum + boost, 0, 255) | 0, clamp(p.g * lum + boost, 0, 255) | 0, clamp(p.b * lum + boost, 0, 255) | 0, a);
      ctx.fillRect(Math.round(sx * dpr - half), Math.round(sy * dpr - half), dot, dot);
    }
  };
  requestAnimationFrame(frame);
})();
