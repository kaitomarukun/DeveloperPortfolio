(() => {
  // Refractive glass (no blur): each glass surface gets its own SVG displacement filter, built from a
  // rounded-rect bevel map, so the sharp background bends at the rim and splits into R/G/B (dispersion).
  // Only Chromium can feed an SVG filter into backdrop-filter; everywhere else the CSS fallback
  // (saturate + brightness, still no blur) is used.
  const chromium = !!(navigator.userAgentData && navigator.userAgentData.brands.some((b) => b.brand === 'Chromium')) || !!window.chrome;
  if (!chromium || !(window.CSS && CSS.supports('backdrop-filter', 'url(#a)'))) return;
  const NS = 'http://www.w3.org/2000/svg', TONE = 'saturate(170%) brightness(1.05)', DISP = 0.16;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', 0); svg.setAttribute('height', 0); svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = 'position:absolute;pointer-events:none';
  svg.appendChild(document.createElementNS(NS, 'defs'));
  document.body.appendChild(svg);
  const defs = svg.firstChild, ids = new WeakMap(), sizes = new WeakMap();
  let uid = 0;

  const bevelMap = (w, h, r, bevel) => {
    const s = Math.min(1, 320 / Math.max(w, h)), mw = Math.max(2, Math.round(w * s)), mh = Math.max(2, Math.round(h * s));
    const cv = document.createElement('canvas'); cv.width = mw; cv.height = mh;
    const c = cv.getContext('2d'), img = c.createImageData(mw, mh), d = img.data;
    const hx = w / 2, hy = h / 2, bx = hx - r, by = hy - r;
    for (let j = 0; j < mh; j++) for (let i = 0; i < mw; i++) {
      const px = (i + 0.5) / s - hx, py = (j + 0.5) / s - hy, qx = Math.abs(px) - bx, qy = Math.abs(py) - by;
      const ox = Math.max(qx, 0), oy = Math.max(qy, 0), len = Math.hypot(ox, oy);
      const sd = len + Math.min(Math.max(qx, qy), 0) - r;
      let gx, gy;
      if (len > 0) { gx = (ox / len) * Math.sign(px); gy = (oy / len) * Math.sign(py); }
      else if (qx > qy) { gx = Math.sign(px); gy = 0; } else { gx = 0; gy = Math.sign(py); }
      const edge = 1 - Math.min(Math.max(-sd / bevel, 0), 1), lens = Math.pow(edge, 2.2);
      const k = (j * mw + i) * 4;
      d[k] = 128 - gx * lens * 127; d[k + 1] = 128 - gy * lens * 127; d[k + 2] = 128; d[k + 3] = 255;
    }
    c.putImageData(img, 0, 0);
    return cv.toDataURL();
  };

  const chan = (n, m) => `<feColorMatrix in="d${n}" type="matrix" values="${m}" result="c${n}"/>`;
  const build = (el, id, w, h) => {
    const cs = getComputedStyle(el);
    let r = parseFloat(cs.borderTopLeftRadius) || 0;
    if (cs.borderTopLeftRadius.endsWith('%')) r = (r / 100) * Math.min(w, h);
    r = Math.min(r, w / 2, h / 2);
    const minD = Math.min(w, h), bevel = Math.min(Math.max(minD * 0.22, 7), 26), amt = bevel * 1.15;
    let f = defs.querySelector('#' + id);
    if (!f) { f = document.createElementNS(NS, 'filter'); f.id = id; defs.appendChild(f); }
    f.setAttribute('filterUnits', 'userSpaceOnUse'); f.setAttribute('primitiveUnits', 'userSpaceOnUse');
    f.setAttribute('x', 0); f.setAttribute('y', 0); f.setAttribute('width', w); f.setAttribute('height', h);
    f.setAttribute('color-interpolation-filters', 'sRGB');
    const dm = (n, k) => `<feDisplacementMap in="SourceGraphic" in2="map" scale="${(amt * k).toFixed(2)}" xChannelSelector="R" yChannelSelector="G" result="d${n}"/>`;
    f.innerHTML = `<feImage href="${bevelMap(w, h, r, bevel)}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="map"/>`
      + dm('r', 1 + DISP) + chan('r', '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0')
      + dm('g', 1) + chan('g', '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0')
      + dm('b', 1 - DISP) + chan('b', '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0')
      + '<feBlend in="cr" in2="cg" mode="screen" result="rg"/><feBlend in="rg" in2="cb" mode="screen"/>';
    el.style.setProperty('--glass-filter', `url(#${id}) ${TONE}`);
  };

  const refresh = (el) => {
    const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
    if (w < 8 || h < 8) return;
    const prev = sizes.get(el);
    if (prev && prev[0] === w && prev[1] === h) return;
    sizes.set(el, [w, h]);
    let id = ids.get(el); if (!id) { id = 'lg' + (uid++); ids.set(el, id); }
    if (w * h > 260000) { el.style.setProperty('--glass-filter', TONE); return; } // big panels: cheap tone-only glass (refraction over huge areas is what makes scrolling lag)
    build(el, id, w, h);
  };
  const ro = new ResizeObserver((es) => es.forEach((e) => refresh(e.target)));
  document.querySelectorAll('.glass:not(.core-wrap), .glass-lite, .hero-title, .nav, .btn, .pill, .toast, .burger').forEach((el) => ro.observe(el));
})();
