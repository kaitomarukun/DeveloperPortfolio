(() => {
  if (!window.P) return;
  const { S, root, $, $$, clamp, reduce } = P;
  const L = S.loader || {}, loaderOn = L.enabled !== false && !reduce, hud = $('#hud');
  const finish = () => {
    root.classList.remove('loading'); root.classList.add('ready');
    setTimeout(() => {
      document.body.classList.add('hero-in'); root.classList.add('hero-in');
      $$('.hero [data-reveal]').forEach((el) => el.classList.add('in'));
      hud.classList.add('on');
    }, loaderOn ? 350 : 0);
    if (location.hash && document.querySelector(location.hash)) setTimeout(() => document.querySelector(location.hash).scrollIntoView(), 50);
  };
  if (!loaderOn) return finish();
  const cnt = $('#loaderCount'), bar = $('#loaderBar'), msg = $('#loaderMsg'), msgs = L.messages || ['Loading'];
  const dur = 1800, t0 = performance.now();
  let fontsOk = false; (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { fontsOk = true; });
  const run = (t) => {
    const p = clamp((t - t0) / dur, 0, 1), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    cnt.textContent = String(Math.round(e * 100)).padStart(3, '0'); bar.style.transform = `scaleX(${e})`;
    msg.textContent = msgs[Math.min(msgs.length - 1, Math.floor(e * msgs.length))];
    if (p < 1 || !fontsOk && t - t0 < 4000) requestAnimationFrame(run); else setTimeout(finish, 250);
  };
  requestAnimationFrame(run);
})();
