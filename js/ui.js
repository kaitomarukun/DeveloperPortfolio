(() => {
  if (!window.P) return;
  const { root, $, $$, clamp, reduce, fine } = P;
  const toast = $('#toast'); let toastT;
  const say = (msg) => { toast.textContent = msg; toast.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('show'), 2200); };
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-copy]');
    if (!el || el.tagName === 'A') return;
    const v = el.dataset.copy; el.classList.add('copied'); setTimeout(() => el.classList.remove('copied'), 1800);
    (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(() => say('Copied ' + v), () => say(v));
  });
  const burger = $('.burger');
  const setMenu = (open) => { root.classList.toggle('menu-open', open); document.body.classList.toggle('menu-open', open); burger.setAttribute('aria-expanded', open); };
  burger.onclick = () => setMenu(!root.classList.contains('menu-open'));
  $$('.links a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  function countUp(el) {
    const m = String(el.dataset.count).match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
    if (!m || reduce) return;
    const [, pre, n, post] = m, end = parseFloat(n), dec = (n.split('.')[1] || '').length, t0 = performance.now();
    const step = (t) => {
      const p = clamp((t - t0) / 1600, 0, 1), e = 1 - Math.pow(1 - p, 4);
      el.textContent = pre + (end * e).toFixed(dec) + post;
      if (p < 1) requestAnimationFrame(step);
    };
    el.textContent = pre + (0).toFixed(dec) + post; requestAnimationFrame(step);
  }
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in'); io.unobserve(en.target);
    $$('[data-count]', en.target).concat(en.target.dataset.count ? [en.target] : []).forEach(countUp);
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  const hero = $('.hero') || { contains: () => false };
  $$('[data-reveal], [data-count]').forEach((el) => { if (!hero.contains(el)) io.observe(el); });
  // typewriter cards: each character is a hidden span (js/render.js); they are revealed once the card is mostly on screen
  const typedEls = $$('.typed');
  if (reduce) typedEls.forEach((el) => el.classList.add('done'));
  else if (typedEls.length) {
    const tio = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      tio.unobserve(en.target);
      const el = en.target, cs = $$('.c', el); let shown = 0, cur = null, t0 = 0;
      const step = (t) => {
        t0 = t0 || t;
        const n = Math.min(cs.length, Math.floor((t - t0) / 16)); // ~60 characters per second
        if (n > shown) {
          if (cur) cur.classList.remove('cur');
          for (; shown < n; shown++) cs[shown].classList.add('t');
          cur = cs[n - 1]; cur.classList.add('cur');
        }
        if (shown < cs.length) requestAnimationFrame(step);
        else setTimeout(() => { cur && cur.classList.remove('cur'); el.classList.add('done'); }, 900);
      };
      requestAnimationFrame(step);
    }), { threshold: 0.5 });
    typedEls.forEach((el) => tio.observe(el));
  }

  // "mac" buttons: a soft glow under the pointer (position only, the squish / gloss is pure CSS)
  if (fine) addEventListener('pointermove', (e) => {
    const b = e.target.closest && e.target.closest('.mac');
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty('--mx', (e.clientX - r.left).toFixed(0) + 'px'); b.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px');
  }, { passive: true });

  // liquid-glass light: a soft specular spotlight + rim light follow the pointer inside the hovered surface.
  // The light eases in/out and trails the cursor (lerped on rAF), only the surface under the pointer is touched.
  if (fine && !reduce) {
    const lit = new Map(); let hov = null, running = false;
    const item = (el) => { let s = lit.get(el); if (!s) { s = { x: 0, y: 0, tx: 0, ty: 0, i: 0, ti: 0, fresh: true }; lit.set(el, s); } return s; };
    const loop = () => {
      lit.forEach((s, el) => {
        s.x += (s.tx - s.x) * 0.2; s.y += (s.ty - s.y) * 0.2; s.i += (s.ti - s.i) * 0.1;
        if (!s.ti && s.i < 0.01) { el.style.removeProperty('--gi'); el.style.removeProperty('--gx'); el.style.removeProperty('--gy'); lit.delete(el); return; }
        el.style.setProperty('--gx', s.x.toFixed(1) + 'px'); el.style.setProperty('--gy', s.y.toFixed(1) + 'px'); el.style.setProperty('--gi', s.i.toFixed(3));
      });
      if (lit.size) requestAnimationFrame(loop); else running = false;
    };
    const kick = () => { if (!running) { running = true; requestAnimationFrame(loop); } };
    const off = () => { if (hov) { const s = lit.get(hov); if (s) s.ti = 0; hov = null; } };
    addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const g0 = e.target.closest && e.target.closest('.glass:not(.core-wrap), .btn, .nav'), g = g0 && !g0.closest('.hero') ? g0 : null; // the hero keeps its plain glass: no pointer light
      if (g !== hov) { off(); hov = g; }
      if (!g) return kick();
      const r = g.getBoundingClientRect(), s = item(g);
      s.tx = e.clientX - r.left; s.ty = e.clientY - r.top; s.ti = 1;
      if (s.fresh) { s.x = s.tx; s.y = s.ty; s.fresh = false; }
      kick();
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { off(); kick(); });
  }
})();
