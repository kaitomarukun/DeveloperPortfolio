(() => {
  if (!window.P) return;
  const { root, $, $$, clamp, reduce, fine } = P;

  const toast = $('#toast'); let toastT;
  const say = (msg) => { toast.textContent = msg; toast.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('show'), 2200); };
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-copy]');
    if (!el || el.tagName === 'A') return;
    const v = el.dataset.copy;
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
  const hero = $('.hero');
  $$('[data-reveal], [data-count]').forEach((el) => { if (!hero.contains(el)) io.observe(el); });

  if (fine && !reduce) {
    $$('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`; });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
    $$('.proj-media').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg'); el.style.setProperty('--ry', (x * 8).toFixed(2) + 'deg');
        el.style.setProperty('--mx', (-x * 22).toFixed(1) + 'px'); el.style.setProperty('--my', (-y * 22).toFixed(1) + 'px');
      });
      el.addEventListener('pointerleave', () => ['--rx', '--ry', '--mx', '--my'].forEach((v) => el.style.removeProperty(v)));
    });
  }

  if (fine) addEventListener('pointermove', (e) => {
    const g = e.target.closest && e.target.closest('.glass'); if (!g) return;
    const r = g.getBoundingClientRect();
    g.style.setProperty('--gx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
    g.style.setProperty('--gy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
  }, { passive: true });
})();
