(() => {
  if (!window.P) return;
  const { S, T, H, $, esc } = P;
  const sections = [{ id: 'top', label: 'Home', nav: false }];
  sections.push({ id: 'about', label: 'About', nav: true }, { id: 'contact', label: 'Contact', nav: true });
  P.sections = sections;
  const head = (title, hl) => `<h2 class="sec-title" data-reveal>${hl ? esc(title).replace(/\*([^*]+)\*/g, '<span class="grad">$1</span>') : esc(title)}</h2>`;
  P.renderNav([{ href: "#top", label: "Home", sec: "top" }, { href: "#about", label: "About", sec: "about" }, { href: "projects", label: "Projects" }, { href: "#contact", label: "Contact", sec: "contact" }]);
  const words = (text, offset = 0) => {
    let hl = false;
    return String(text).split(/\s+/).filter(Boolean).map((w, i) => {
      if (w.startsWith('*')) { hl = true; w = w.slice(1); }
      let end = false;
      if (w.endsWith('*')) { end = true; w = w.slice(0, -1); }
      const out = `<span class="w"><span class="wi${hl ? ' hl' : ''}" style="--i:${i + offset}">${esc(w)}</span></span>`;
      if (end) hl = false;
      return out;
    }).join(' ');
  };
  const roles = (H.roles || []).filter((r) => r && r.line);
  const strip = (s) => String(s || '').replace(/\*/g, '');
  const headline = words(H.headline || S.name) + (roles.length
    // every role is laid out invisibly in the same grid cell (so the box is as tall as the longest one and never jumps);
    // the typed text sits on top in that same cell
    ? `<span class="rot" aria-hidden="true"><span class="tw"><span class="tw-t"></span><i class="tw-c"></i></span></span>`
    : '');
  const subHtml = H.sub ? `<p class="sub">${esc(H.sub)}</p>` : '';
  const titleLabel = [strip(H.headline), ...roles.slice(0, 1).map((r) => strip(r.line))].filter(Boolean).join(' ');
  const LG = '<i class="lg" aria-hidden="true"></i>';
  const cta = (c, cls) => (c && c.label ? `<a class="btn mac ${cls}" href="${esc(c.href)}">${esc(c.label)} <span class="arr">${P.arrow('r')}</span></a>` : '');
  let html = `<section class="hero" id="top"><div class="stage">
<div class="hero-copy">${LG}<h1 class="hero-title" aria-label="${esc(titleLabel)}">${headline}</h1>
<div class="hero-dock" data-reveal style="--d:5">${subHtml}<div class="cta">${cta(H.primaryCta, 'primary')}${cta(H.secondaryCta, '')}</div></div>
</div>
<div class="core-wrap" data-reveal style="--d:3"><canvas id="core" role="img" aria-label="Interactive sphere of particles forming a smiley face"></canvas></div>
</div></section>`;
  {
    const A = S.about, N = A.now;
    // typewriter card: every character is its own span (hidden until typed) so wrapping and card height never change while typing
    const typed = (t) => '<span aria-hidden="true">' + String(t).split(/(\s+)/).map((w) => (/^\s+$/.test(w) ? ' ' : `<span class="tw-w">${[...w].map((ch) => `<span class="c">${esc(ch)}</span>`).join('')}</span>`)).join('') + '</span>';
    const nowItem = (n) => {
      const c = n.color || T.accent || '#7c5cff';
      const media = `<div class="now-media"><div class="cover" style="--c:${esc(c)}"></div>${n.image ? `<img src="${esc(n.image)}" alt="${esc(n.title)}" decoding="async" onerror="this.remove()">` : ''}</div>`;
      const stats = (n.stats || []).length ? `<div class="now-stats">${n.stats.map((s) => `<div><b data-count="${esc(s.value)}">${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('')}</div>` : '';
      const link = n.link ? `<a class="btn sm" href="${esc(n.link)}" target="_blank" rel="noopener">${esc(n.linkLabel || 'Visit')} <span class="arr">${P.arrow('ne')}</span></a>` : '';
      return `<article class="now-item">${media}<div class="now-body"><h3>${esc(n.title)}${n.subtitle ? ` <small>${esc(n.subtitle)}</small>` : ''}</h3>${n.text ? `<p>${esc(n.text)}</p>` : ''}${stats}${link}</div></article>`;
    };
    const now = N && (N.items || []).length ? `<div class="now glass" data-reveal style="--d:2">${N.items.map(nowItem).join('')}</div>` : '';
    html += `<section class="sec" id="about"><div class="wrap about-grid"><div class="about-side">${head(A.title)}${(A.stats || []).length ? `<div class="stats glass" data-reveal style="--d:2">${A.stats.map((s) => `<div class="stat"><b data-count="${esc(s.value)}">${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('')}</div>` : ''}${now}</div>
<div class="story">${(A.paragraphs || []).map((p, i) => `<p class="glass focus typed" aria-label="${esc(p)}">${typed(p)}</p>`).join('')}</div></div></section>`;
  }
  {
    const C = S.contact;
    const handle = (u) => '@' + String(u).replace(/[?#].*$/, '').replace(/\/+$/, '').split('/').pop().replace(/^@/, '');
    const copyIco = '<svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="3.2"/><path d="M15.5 8.5V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v5.5a3 3 0 0 0 3 3h1.5"/></svg>';
    const IC = {
      Email: '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m3.5 8 8.5 6 8.5-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
      Discord: '<path fill="currentColor" d="M19.3 5.4A16.6 16.6 0 0 0 15.2 4l-.5 1a15.4 15.4 0 0 0-5.4 0l-.5-1a16.6 16.6 0 0 0-4.1 1.4C2.1 9.3 1.4 13.1 1.7 16.8a16.7 16.7 0 0 0 5 2.5l1.1-1.7c-.6-.2-1.2-.5-1.7-.9l.4-.3a11.9 11.9 0 0 0 10.2 0l.4.3c-.5.4-1.1.7-1.7.9l1.1 1.7a16.7 16.7 0 0 0 5-2.5c.4-4.3-.7-8.1-2.9-11.4zM8.7 14.6c-1 0-1.800-.9-1.800-2s.8-2 1.800-2 1.900.9 1.800 2c0 1.100-.8 2-1.800 2zm6.600 0c-1 0-1.800-.9-1.800-2s.8-2 1.800-2 1.900.9 1.800 2c0 1.100-.8 2-1.800 2z"/>',
      GitHub: '<path fill="currentColor" d="M12 2a10 10 0 0 0-3.200 19.500c.5.1.7-.2.7-.5v-1.800c-2.800.6-3.400-1.200-3.400-1.200-.5-1.200-1.100-1.500-1.100-1.500-.9-.6.1-.6.1-.6 1 .1 1.500 1 1.500 1 .9 1.500 2.300 1.100 2.900.8.1-.7.4-1.100.6-1.300-2.200-.3-4.600-1.100-4.600-5 0-1.100.4-2 1-2.700-.1-.3-.4-1.300.1-2.700 0 0 .8-.3 2.800 1a9.600 9.600 0 0 1 5 0c1.900-1.300 2.800-1 2.800-1 .5 1.400.2 2.400.1 2.700.6.7 1 1.600 1 2.700 0 3.900-2.300 4.700-4.600 5 .4.3.7.9.7 1.900v2.800c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/>',
      Instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.2" cy="6.8" r="1.100" fill="currentColor"/>',
      YouTube: '<path fill="currentColor" d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z"/>'
    };
    const ico = (n) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>';
    // plain rows: email / discord copy on click, the rest open in a new tab
    const row = (on, name, label, aria, copy, href) => {
      if (!on) return '';
      const inner = `<span class="cc-k">${ico(name)}</span><b class="cc-v">${esc(label)}</b><span class="cc-act">${href ? P.arrow('ne') : '<em class="cc-ok">Copied</em>' + copyIco}</span>`;
      return href ? `<a class="ccard" href="${esc(href)}" target="_blank" rel="noopener" aria-label="${aria}">${inner}</a>`
        : `<button class="ccard" type="button" data-copy="${esc(copy || on)}" aria-label="${aria}">${inner}</button>`;
    };
    html += `<section class="sec" id="contact"><div class="wrap"><div class="sheet glass" data-reveal>
${head(C.title, true)}<div class="sheet-body">${C.text ? `<p class="contact-text">${esc(C.text)}</p>` : ''}
<div class="contact-cards">
${row(C.email, "Email", C.email, "Copy email")}
${row(C.discord, "Discord", "@" + C.discord, "Copy Discord username", C.discord)}
${row(C.github, "GitHub", C.github && handle(C.github), "Open GitHub", "", C.github)}
${row(C.instagram, "Instagram", C.instagram && handle(C.instagram), "Open Instagram", "", C.instagram)}
${row(C.youtube, "YouTube", C.youtube && handle(C.youtube), "Open YouTube", "", C.youtube)}
</div>
</div>
</div></div></section>`;
  }
  $('#app').innerHTML = html;
  const F = S.footer || {};
  $('#footer').innerHTML = `<span>© ${new Date().getFullYear()} ${esc(S.name)}${F.text ? ' · ' + esc(F.text) : ''}</span><span class="fl"><button id="toTop">Back to top <span class="arr">${P.arrow('u')}</span></button></span>`;
  $('#toTop').onclick = () => P.scrollToY(0);
  // hero typewriter: types a role, holds, deletes it, types the next. Time-based (rAF), so it never drifts or stutters.
  const roleText = roles.map((r) => strip(r.line));
  const tw = document.querySelector('.tw-t');
  if (tw && roleText.length) {
    // Fit every role to the same line width: each one gets its own font size (short text bigger, long text smaller),
    // so the finished line always spans the box exactly. The box height is fixed to the biggest size so nothing jumps.
    const rot = document.querySelector('.rot'), twBox = tw.parentNode, ttl = document.querySelector('.hero-title');
    const meas = document.createElement('span'); meas.className = 'tw-m'; rot.appendChild(meas);
    let sizes = [], idx = 0, fitW = 0;
    const setSize = () => { if (sizes[idx]) twBox.style.fontSize = sizes[idx] + 'px'; };
    const fit = () => {
      const avail = rot.clientWidth; if (!avail || avail === fitW) return; fitW = avail;
      const base = parseFloat(getComputedStyle(ttl).fontSize) || 40;
      sizes = roleText.map((t) => { meas.textContent = t; return Math.min(base * 1.6, avail * 100 / (meas.getBoundingClientRect().width + 15)); }); // +15 = caret at 100px
      rot.style.height = (Math.max(...sizes) * 1.02).toFixed(1) + 'px';
      setSize();
    };
    new IntersectionObserver((e) => P.root.classList.toggle('hero-off', !e[0].isIntersecting)).observe(ttl);
    fit(); new ResizeObserver(fit).observe(rot); document.fonts && document.fonts.ready.then(() => { fitW = 0; fit(); });
    if (P.reduce || roleText.length < 2) { tw.textContent = roleText[0]; document.querySelector('.tw-c')?.remove(); return; }
    const typeMs = H.typeMs || 62, delMs = H.deleteMs || 30, holdMs = H.holdMs || 2100;
    const caret = document.querySelector('.tw-c'), title = document.querySelector('.hero-title');
    let n = 0, mode = 'wait', wait = 700, acc = 0, last = 0, on = true;
    new IntersectionObserver((e) => { on = e[0].isIntersecting; }).observe(title);
    const frame = (t) => {
      requestAnimationFrame(frame);
      const dt = Math.min(100, t - last); last = t;
      if (!on || document.hidden || !P.root.classList.contains('hero-in')) return;
      acc += dt;
      while (acc >= wait) {
        acc -= wait;
        const word = roleText[idx];
        if (mode === 'wait') { mode = 'type'; wait = typeMs; }
        else if (mode === 'type') {
          n++; tw.textContent = word.slice(0, n);
          if (n >= word.length) { mode = 'hold'; wait = holdMs; caret.classList.add('idle'); }
          else wait = typeMs * (word[n - 1] === ' ' ? 1.4 : 0.7 + Math.random() * 0.7) + (/[,.]/.test(word[n - 1]) ? 160 : 0);
        } else if (mode === 'hold') { mode = 'delete'; wait = delMs; caret.classList.remove('idle'); }
        else {
          n--; tw.textContent = word.slice(0, n);
          if (n <= 0) { idx = (idx + 1) % roleText.length; setSize(); mode = 'type'; wait = 380; }
          else wait = delMs;
        }
      }
    };
    requestAnimationFrame((t) => { last = t; frame(t); });
  }
})();
