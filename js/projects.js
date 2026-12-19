(() => {
  if (!window.P) return;
  const { S, T, $, $$, esc, reduce } = P;
  const C = S.projects || {}, items = (C.items || []).filter((p) => p && p.title);
  P.sections = [];
  // clean URLs: "./" is home, "projects" is this page (no .html)
  P.renderNav([{ href: './', label: 'Home' }, { href: './#about', label: 'About' }, { href: 'projects', label: 'Projects', current: true }, { href: './#contact', label: 'Contact' }]);
  const id = (p, i) => p.id || 'p' + (i + 1), n2 = (i) => String(i + 1).padStart(2, '0');
  const col = (p) => esc(p.color || T.accent || '#7c5cff');
  const isVid = (u) => /\.(mp4|webm|ogv|mov)(\?|#|$)/i.test(u || '');
  const pic = (u, lazy) => isVid(u) ? `<video src="${esc(u)}" autoplay muted loop playsinline preload="auto" onerror="this.remove()"></video>` : `<img src="${esc(u)}" alt=""${lazy ? ' loading="lazy"' : ''} onerror="this.remove()">`;
  const media = (p, cls) => `<div class="${cls}"><div class="cover" style="--c:${col(p)}"><span>${esc(p.title.charAt(0))}</span></div>${p.image ? pic(p.image, true) : ''}</div>`;
  // per-project text styling from config: titleColor (solid colour, replaces the gradient), categoryColor, categoryFont (+ optional categoryFontUrl stylesheet)
  const sty = (p) => `--c:${col(p)}` + (p.titleColor ? `;--tc:${esc(p.titleColor)}` : '') + (p.categoryColor ? `;--cc:${esc(p.categoryColor)}` : '') + (p.categoryFont ? `;--cf:${esc(p.categoryFont)}` : '');
  items.forEach((p) => { if (p.categoryFontUrl) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = p.categoryFontUrl; document.head.appendChild(l); } });
  const stats = (p) => (p.stats || []).length ? `<div class="now-stats">${p.stats.map((s) => `<div><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('')}</div>` : '';

  // horizontal gallery: one full-screen slide per project, the title sits in the centre, click it to open the project
  const hasMore = items.length > 0;
  const slides = items.map((p, i) => `<section class="hs" data-i="${i}" style="${sty(p)}">
${p.image ? `<div class="hs-bg" aria-hidden="true">${pic(p.image)}</div>` : ''}
<div class="hs-mid"><h2 class="hs-h"><a class="hs-t" href="#${esc(id(p, i))}" draggable="false">${esc(p.title)}</a></h2></div>
</section>`).join('') + (hasMore ? `<section class="hs hs-end" data-i="${items.length}"><div class="hs-mid"><h2 class="hs-h"><span class="hs-t">More soon</span></h2><p class="hs-c">New projects land here</p></div></section>` : '');
  const ctl = hasMore ? `<div class="hs-ui"><button type="button" class="hs-ar mac" id="hsPrev" aria-label="Previous project">${P.arrow('l')}</button><span class="hs-bar"><i id="hsBar"></i></span><button type="button" class="hs-ar mac" id="hsNext" aria-label="Next project">${P.arrow('r')}</button></div>` : '';

  const details = items.map((p, i) => {
    const prev = items[(i - 1 + items.length) % items.length], next = items[(i + 1) % items.length], pi = (i - 1 + items.length) % items.length, ni = (i + 1) % items.length;
    return `<article class="pd" id="d-${esc(id(p, i))}" data-i="${i}" style="${sty(p)}" hidden>
<a class="pback" href="#"><span aria-hidden="true">${P.arrow('l')}</span> All projects</a>
<div class="pd-grid">
${media(p, 'pd-media glass')}
<div class="pd-body glass"><p>${esc(p.text || '')}</p>${stats(p)}${p.link ? `<a class="btn primary mac" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.linkLabel || 'Visit')} <span class="arr">${P.arrow('ne')}</span></a>` : ''}</div>
</div>
${items.length > 1 ? `<nav class="pd-nav"><a class="btn" href="#${esc(id(prev, pi))}"><span class="arr arr-l" aria-hidden="true">${P.arrow('l')}</span> ${esc(prev.title)}</a><a class="btn" href="#${esc(id(next, ni))}">${esc(next.title)} <span class="arr">${P.arrow('r')}</span></a></nav>` : ''}
</article>`;
  }).join('');

  $('#app').innerHTML = `<section class="projects" id="top"><div class="pl" id="list"><h1 class="sr">${esc(C.title || 'Projects')}</h1><div class="hs-track" id="track">${items.length ? slides : '<div class="hs"><div class="hs-mid"><p class="hs-c">Nothing here yet.</p></div></div>'}</div>${ctl}</div><div class="wrap">${details}</div></section>`;
  $('#footer').innerHTML = `<span>© ${new Date().getFullYear()} ${esc(S.name)}</span><span class="fl"><a href="./">Back home</a></span>`;
  document.title = (C.title || 'Projects') + ' — ' + (S.name || '');

  // horizontal scroll engine: wheel / trackpad / drag / swipe / arrow keys move a target, the track eases to it and snaps to the nearest slide
  const lv = $('#list'), track = $('#track'), hs = $$('.hs'), N = hs.length;
  let x = 0, tx = 0, W = innerWidth, raf = 0, snapT = 0, active = -1, drag = null, moved = 0;
  const maxX = () => Math.max(0, (N - 1) * W);
  const bar = $('#hsBar');
  const paint = () => {
    // warp: how far the track still has to travel (signed, in screens, clamped) drives skew / stretch / bend in the CSS
    const v = Math.max(-1, Math.min(1, (tx - x) / W * (reduce ? 0 : 1.6)));
    lv.style.setProperty('--v', v.toFixed(4)); lv.style.setProperty('--av', Math.abs(v).toFixed(4));
    track.style.transform = 'translate3d(' + (-x).toFixed(2) + 'px,0,0)';
    hs.forEach((e, k) => { const o = (k * W - x) / W; e.style.setProperty('--o', o.toFixed(4)); e.style.setProperty('--a', Math.min(1, Math.abs(o)).toFixed(4)); });
    const a = Math.min(N - 1, Math.max(0, Math.round(x / W)));
    if (a !== active) { active = a; hs.forEach((e, k) => e.classList.toggle('on', k === a)); }
    if (bar) bar.style.transform = 'scaleX(' + (N > 1 ? (0.08 + 0.92 * x / maxX()).toFixed(4) : 1) + ')';
  };
  const tick = () => {
    raf = 0;
    x += (tx - x) * (reduce ? 1 : 0.14);
    if (Math.abs(tx - x) < 0.3) x = tx; else raf = requestAnimationFrame(tick);
    paint();
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const goTo = (i) => { tx = Math.min(N - 1, Math.max(0, i)) * W; go(); };
  const snap = () => goTo(Math.round(tx / W));
  const nudge = (dx) => { tx = Math.min(maxX(), Math.max(0, tx + dx)); go(); clearTimeout(snapT); snapT = setTimeout(snap, 140); };
  const live = () => !lv.hidden;
  // wheel / trackpad: one gesture = one slide. Small deltas used to snap back to the same slide, so a notch did nothing.
  // After a step, further events (trackpad inertia) are ignored until the wheel has been quiet for a moment.
  let wAcc = 0, wLock = 0, wQuiet = 0;
  addEventListener('wheel', (e) => {
    if (!live()) return;
    e.preventDefault();
    const d = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 32 : 1);
    clearTimeout(wQuiet); wQuiet = setTimeout(() => { wAcc = 0; wLock = 0; }, 110);
    if (wLock && Date.now() < wLock) return;
    wAcc += d;
    if (Math.abs(wAcc) >= 24) { goTo(Math.round(tx / W) + (wAcc > 0 ? 1 : -1)); wAcc = 0; wLock = Date.now() + 450; }
  }, { passive: false });
  addEventListener('keydown', (e) => {
    if (!live() || e.target.closest('input,textarea')) return;
    const k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || k === ' ') { e.preventDefault(); goTo(Math.round(tx / W) + 1); }
    else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp') { e.preventDefault(); goTo(Math.round(tx / W) - 1); }
  });
  // drag with mouse / pen, swipe with touch; a drag never counts as a click on the title
  lv.addEventListener('pointerdown', (e) => { if (e.button || e.target.closest('.hs-ui')) return; drag = { x: e.clientX, tx, id: e.pointerId }; moved = 0; });
  addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x; moved = Math.max(moved, Math.abs(dx));
    if (moved > 6) { if (!lv.hasPointerCapture(e.pointerId)) lv.setPointerCapture(e.pointerId); lv.classList.add('drag'); }
    tx = Math.min(maxX(), Math.max(0, drag.tx - dx)); go();
  });
  const end = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, from = Math.round(drag.tx / W);
    drag = null; lv.classList.remove('drag');
    // a short flick moves one slide, a long drag lands on whichever slide is nearest
    goTo(Math.abs(dx) > 25 && Math.abs(dx) < W * .4 ? from + (dx < 0 ? 1 : -1) : Math.round(tx / W));
  };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  lv.addEventListener('click', (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
  lv.addEventListener('dragstart', (e) => e.preventDefault());
  // tabbing to a title must not scroll the clipped stage natively: move the track instead
  lv.addEventListener('focusin', (e) => { lv.scrollLeft = 0; const sl = e.target.closest('.hs'); if (sl) goTo(+sl.dataset.i); });
  if ($('#hsPrev')) $('#hsPrev').onclick = () => goTo(Math.round(tx / W) - 1);
  if ($('#hsNext')) $('#hsNext').onclick = () => goTo(Math.round(tx / W) + 1);
  addEventListener('resize', () => { W = innerWidth; x = tx = Math.max(0, active) * W; paint(); });
  paint();

  // slides <-> detail, driven by the hash so links and the back button work
  const dvs = $$('.pd');
  let shown = null;
  const apply = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    const i = items.findIndex((p, k) => id(p, k) === h);
    if (i === shown) return;
    const swap = () => {
      shown = i;
      lv.hidden = i >= 0;
      dvs.forEach((d) => { d.hidden = +d.dataset.i !== i; });
      P.root.classList.toggle('hsm', i < 0);
      P.root.classList.toggle('detail', i >= 0);
      if (i >= 0) { const el = dvs[i]; el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); scrollTo({ top: 0, behavior: 'instant' }); }
      else { scrollTo({ top: 0, behavior: 'instant' }); W = innerWidth; paint(); }
    };
    if (shown !== null && !reduce && document.startViewTransition) document.startViewTransition(swap); else swap();
  };
  addEventListener('hashchange', apply);
  apply();
  requestAnimationFrame(() => P.root.classList.add('ready', 'hero-in'));
  P.root.classList.remove('loading');
})();
