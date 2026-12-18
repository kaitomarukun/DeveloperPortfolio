(() => {
  if (!window.P) return;
  const { S, T, root, $, esc } = P;
  const vars = { bg: '--bg', fg: '--fg', accent: '--accent', accent2: '--accent2', accent3: '--accent3', fontDisplay: '--font', fontMono: '--mono' };
  for (const k in vars) if (T[k]) root.style.setProperty(vars[k], T[k]);
  if (Array.isArray(T.gradient) && T.gradient.length) {
    root.style.setProperty('--grad', `linear-gradient(to right, ${[...T.gradient, T.gradient[0]].join(', ')})`);
    root.style.setProperty('--hl', T.gradient[0]);
    root.style.setProperty('--grad-ms', (T.gradientMs || 3000) + 'ms');
  }
  if ((navigator.userAgentData?.brands || []).some((b) => /Chromium/.test(b.brand))) root.classList.add('refract');
  if (S.title) document.title = S.title;
  if (S.description) $('meta[name=description]').content = S.description;
  if (T.bg) $('meta[name=theme-color]').content = T.bg;
  if (S.favicon) {
    const l = document.createElement('link'); l.rel = 'icon';
    l.href = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${esc(S.favicon)}</text></svg>`);
    document.head.appendChild(l);
  }
})();
