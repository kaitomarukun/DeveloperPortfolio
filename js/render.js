(() => {
  if (!window.P) return;
  const { S, T, H, $, esc } = P;
  const sections = [{ id: 'top', label: 'Home', nav: false }];
  sections.push({ id: 'about', label: 'About', nav: true }, { id: 'contact', label: 'Contact', nav: true });
  P.sections = sections;
  const head = (title) => `<h2 class="sec-title" data-reveal>${esc(title)}</h2>`;
  P.renderNav([{ href: "#top", label: "Home", sec: "top" }, { href: "#about", label: "About", sec: "about" }, { href: "projects", label: "Projects" }], { href: "#contact", label: "Contact", sec: "contact" });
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
  const cta = (c, cls) => (c && c.label ? `<a class="btn ${cls}" href="${esc(c.href)}">${esc(c.label)} <span class="arr">→</span></a>` : '');
  let html = `<section class="hero" id="top"><div class="stage">
<div class="hero-copy"><h1 class="hero-title" aria-label="${esc(titleLabel)}">${headline}</h1>
<div class="hero-dock glass" data-reveal style="--d:5">${subHtml}<div class="cta">${cta(H.primaryCta, 'primary')}${cta(H.secondaryCta, '')}</div></div>
</div>
<div class="core-wrap" data-reveal style="--d:3"><canvas id="core" role="img" aria-label="Interactive sphere of particles forming a smiley face"></canvas></div>
</div></section>`;
  {
    const A = S.about, N = A.now;
    const nowItem = (n) => {
      const c = n.color || T.accent || '#7c5cff';
      const media = `<div class="now-media"><div class="cover" style="--c:${esc(c)}"></div>${n.image ? `<img src="${esc(n.image)}" alt="${esc(n.title)}" loading="lazy" onerror="this.remove()">` : ''}</div>`;
      const stats = (n.stats || []).length ? `<div class="now-stats">${n.stats.map((s) => `<div><b data-count="${esc(s.value)}">${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('')}</div>` : '';
      const link = n.link ? `<a class="btn sm" href="${esc(n.link)}" target="_blank" rel="noopener">${esc(n.linkLabel || 'Visit')} <span class="arr">↗</span></a>` : '';
      return `<article class="now-item">${media}<div class="now-body"><h3>${esc(n.title)}${n.subtitle ? ` <small>${esc(n.subtitle)}</small>` : ''}</h3>${n.text ? `<p>${esc(n.text)}</p>` : ''}${stats}${link}</div></article>`;
    };
    const now = N && (N.items || []).length ? `<div class="now glass" data-reveal style="--d:3"><p class="now-label">${esc(N.label || 'Current focus')}</p>${N.items.map(nowItem).join('')}</div>` : '';
    html += `<section class="sec" id="about"><div class="wrap about-grid"><div class="about-side">${head(A.title)}${(A.stats || []).length ? `<div class="stats glass" data-reveal style="--d:2">${A.stats.map((s) => `<div class="stat"><b data-count="${esc(s.value)}">${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('')}</div>` : ''}${now}</div>
<div class="story">${(A.paragraphs || []).map((p) => `<p class="glass focus">${esc(p)}</p>`).join('')}</div></div></section>`;
  }
  {
    const C = S.contact;
    // same simple-icons logos as the skills strip; email / discord copy on click, github opens the profile
    const card = (on, name, icon, color, label, aria, d, copy, href) => {
      if (!on) return '';
      const inner = `<img class="cc-logo" src="${esc(P.iconSrc(icon, color))}" alt="" width="40" height="40"><span class="cc-t"><span class="cc-k">${name}</span><b class="cc-v">${esc(label)}</b></span>`;
      return href ? `<a class="ccard" style="--d:${d}" href="${esc(href)}" target="_blank" rel="noopener" aria-label="${aria}" data-reveal>${inner}</a>`
        : `<button class="ccard" style="--d:${d}" data-copy="${esc(copy || on)}" aria-label="${aria}" data-reveal>${inner}</button>`;
    };
    html += `<section class="sec" id="contact"><div class="wrap"><div class="panel contact-panel glass">${head(C.title)}
${C.text ? `<p class="contact-text" data-reveal style="--d:2">${esc(C.text)}</p>` : ''}
<div class="contact-cards">
${card(C.email, "Email", "gmail", "EA4335", C.email, "Copy email", 3)}
${card(C.discord, "Discord", "discord", "5865F2", "@" + C.discord, "Copy Discord username", 4, C.discord)}
${card(C.github, "GitHub", "github", "FFFFFF", C.github && C.github.replace(/^https?:\/\/(www\.)?/, ""), "Open GitHub", 5, "", C.github)}
</div>
</div></div></section>`;
  }
  $('#app').innerHTML = html;
  const F = S.footer || {};
  $('#footer').innerHTML = `<span>© ${new Date().getFullYear()} ${esc(S.name)}${F.text ? ' · ' + esc(F.text) : ''}</span><span class="fl"><button id="toTop">Back to top ↑</button></span>`;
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
