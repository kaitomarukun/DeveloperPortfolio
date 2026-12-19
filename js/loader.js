(() => {
  if (!window.P) return;
  const { root, $$ } = P;
  // no loading screen: wait (briefly) for the fonts so the headline doesn't jump, then play the entrance
  const finish = () => {
    root.classList.remove('loading'); root.classList.add('ready');
    document.body.classList.add('hero-in'); root.classList.add('hero-in');
    $$('.hero [data-reveal]').forEach((el) => el.classList.add('in'));
    // landing on /#about (e.g. from the projects page): jump there instead of staying on the hero
    const target = P.initialHash && document.getElementById(decodeURIComponent(P.initialHash.slice(1)));
    if (target) { target.scrollIntoView({ behavior: 'instant' }); setTimeout(() => { P.navLock = false; }, 400); }
    else P.navLock = false;
  };
  const t = setTimeout(finish, 900);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { clearTimeout(t); finish(); });
})();
