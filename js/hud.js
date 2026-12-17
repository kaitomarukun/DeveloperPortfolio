(() => {
  if (!window.P) return;
  const { S, T, root, $, $$, esc, lerp, clamp, reduce, sda, sections } = P;
  const links = $$('[data-sec]');
  let current = 'top';
  const secIO = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    current = en.target.id;
    links.forEach((a) => a.classList.toggle('active', a.dataset.sec === current && !a.classList.contains('btn-nav')));
  }), { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => { const el = document.getElementById(s.id); if (el) secIO.observe(el); });

  const nav = $('#nav'), cursor = $('#cursor'), cLabel = $('#cursorLabel'), hud = $('#hud'), prog = $('#progress');
  const m = P.m = { x: innerWidth / 2, y: innerHeight / 2, cx: innerWidth / 2, cy: innerHeight / 2, seen: false };
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    m.x = e.clientX; m.y = e.clientY;
    if (!m.seen) { m.seen = true; m.cx = m.x; m.cy = m.y; if (T.cursorRing !== false) cursor.classList.add('on'); }
  }, { passive: true });
  document.addEventListener('pointerover', (e) => {
    const c = e.target.closest('[data-cursor]');
    cursor.classList.toggle('big', !!c); if (c) cLabel.textContent = c.dataset.cursor;
    cursor.classList.toggle('link', !c && !!e.target.closest('a, button, .chip, .ccard'));
  });
  root.addEventListener('pointerleave', () => cursor.classList.remove('on'));
  root.addEventListener('pointerenter', () => { if (m.seen && T.cursorRing !== false) cursor.classList.add('on'); });

  const secName = { top: 'Home', about: 'About', services: 'Services', work: 'Work', contact: 'Contact' };
  hud.innerHTML = `<div>Progress<b id="hProg">000%</b></div><div>Chapter<b id="hSec">Home</b></div><div>${esc(S.locationLabel || 'Local')}<b id="hTime">--:--</b></div>`;
  const hProg = $('#hProg'), hSec = $('#hSec'), hTime = $('#hTime');
  const fmt = new Intl.DateTimeFormat([], { hour: '2-digit', minute: '2-digit', hour12: false, ...(S.timezone ? { timeZone: S.timezone } : {}) });
  const clock = () => { hTime.textContent = fmt.format(new Date()); };
  clock(); setInterval(clock, 15000);

  let sp = 0, lastY = 0, shownSec = '';
  const tick = () => {
    m.cx = lerp(m.cx, m.x, 0.2); m.cy = lerp(m.cy, m.y, 0.2);
    cursor.style.transform = `translate(${m.cx}px, ${m.cy}px)`;
    const max = Math.max(1, root.scrollHeight - innerHeight), y = scrollY;
    sp = lerp(sp, y / max, 0.12);
    if (!sda) {
      prog.style.transform = `scaleX(${clamp(sp, 0, 1)})`;
      if (!reduce) root.style.setProperty('--hp', clamp(y / (innerHeight * 1.1), 0, 1).toFixed(3));
    }
    hProg.textContent = String(Math.round(clamp(sp, 0, 1) * 100)).padStart(3, '0') + '%';
    if (shownSec !== current) { shownSec = current; hSec.textContent = secName[current] || current; }
    if (!root.classList.contains('menu-open')) nav.classList.toggle('hide', y > lastY + 4 && y > 400 ? true : y < lastY - 4 ? false : nav.classList.contains('hide'));
    lastY = y;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
