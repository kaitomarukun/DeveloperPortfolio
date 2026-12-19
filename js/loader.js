(() => {
  if (!window.P) return;
  const { root, $$ } = P;
  // no loading screen: wait (briefly) for the fonts so the headline doesn't jump, then play the entrance
  const finish = () => {
    root.classList.remove('loading'); root.classList.add('ready');
    // the whole page fades in (css .ready); the hero has no rise-up, hero-in just starts the typewriter and the sphere
    document.body.classList.add('hero-in'); root.classList.add('hero-in');
    $$('.hero [data-reveal]').forEach((el) => el.classList.add('in'));
    // landing on /#about (e.g. from the projects page): jump there instead of staying on the hero
    const target = P.initialHash && document.getElementById(decodeURIComponent(P.initialHash.slice(1)));
    if (target) { target.scrollIntoView({ behavior: 'instant' }); setTimeout(() => { P.navLock = false; }, 400); }
    else P.navLock = false;
  };
  // wait for fonts + the window load event + two painted frames, so the heavy initial work is done while the page is still invisible
  let done = false;
  const go = () => { if (done) return; done = true; requestAnimationFrame(() => requestAnimationFrame(finish)); };
  const t = setTimeout(go, 2500);
  const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => addEventListener('load', r, { once: true }));
  Promise.all([document.fonts ? document.fonts.ready : null, loaded]).then(() => { clearTimeout(t); go(); });
})();
