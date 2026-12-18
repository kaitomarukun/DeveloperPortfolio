(() => {
  if (!window.P) return;
  const { S, T, H, $, esc } = P;
  const sections = [{ id: 'top', label: 'Home', nav: false }];
  sections.push({ id: 'about', label: 'About', nav: true }, { id: 'contact', label: 'Contact', nav: true });
  P.sections = sections;
  const head = (title) => `<h2 class="sec-title" data-reveal>${esc(title)}</h2>`;
  const navLinks = sections.filter((s) => s.nav && s.id !== 'contact').map((s) => `<a href="#${s.id}" data-sec="${s.id}">${esc(s.label)}</a>`).join('');
  const K = S.skills || {};
  const iconSrc = (i, c) => (/[\/.]/.test(i) ? i : `https://cdn.simpleicons.org/${encodeURIComponent(i)}/${encodeURIComponent(c || K.color || 'ffffff')}`);
  const ICO = {
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
    discord: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>'
  };
  const logo = (k) => `<li><img src="${esc(iconSrc(k.icon, k.color))}" alt="${esc(k.name)}" loading="lazy" onerror="this.parentNode.remove()"><span aria-hidden="true"><i>${esc(k.name)}</i></span></li>`;
  const skills = (cls) => (K.items || []).length ? `<div class="${cls}" aria-label="Skills"><ul class="skills-track">${K.items.map(logo).join('')}</ul><ul class="skills-track" aria-hidden="true">${K.items.map(logo).join('')}</ul></div>` : '';
  $('#nav').innerHTML = `<a class="brand" href="#top"><span>${esc(S.brand || S.name)}</span></a>${skills('skills nav-skills')}<button class="burger glass-lite" aria-label="Menu" aria-expanded="false"><i></i><i></i></button><nav class="links">${navLinks}<a class="btn-nav" href="#contact" data-sec="contact">Contact</a></nav>`;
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
    ? `<span class="rot" aria-hidden="true">${roles.map((r, i) => `<span class="rot-p${i ? '' : ' on'}">${words(r.line)}</span>`).join('')}</span>`
    : '');
  const subHtml = H.sub ? `<p class="sub">${esc(H.sub)}</p>` : '';
  const titleLabel = [strip(H.headline), ...roles.slice(0, 1).map((r) => strip(r.line))].filter(Boolean).join(' ');
  const cta = (c, cls) => (c && c.label ? `<a class="btn ${cls}" href="${esc(c.href)}">${esc(c.label)} <span class="arr">→</span></a>` : '');
  let html = `<section class="hero" id="top"><div class="stage">
<div class="hero-copy"><h1 class="hero-title" aria-label="${esc(titleLabel)}">${headline}</h1>
<div class="hero-dock glass" data-reveal style="--d:5">${subHtml}<div class="cta">${cta(H.primaryCta, 'primary')}${cta(H.secondaryCta, '')}</div></div>
</div>
<div class="core-wrap glass" data-reveal style="--d:3"><canvas id="core" role="img" aria-label="Interactive sphere of particles forming a smiley face"></canvas></div>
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
    html += `<section class="sec" id="about"><div class="wrap about-grid"><div class="about-side">${head(A.title)}${skills('skills about-skills')}${(A.stats || []).length ? `<div class="stats glass" data-reveal style="--d:2">${A.stats.map((s) => `<div class="stat"><b data-count="${esc(s.value)}">${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('')}</div>` : ''}${now}</div>
<div class="story">${(A.paragraphs || []).map((p) => `<p class="glass focus">${esc(p)}</p>`).join('')}</div></div></section>`;
  }
  {
    const C = S.contact;
    html += `<section class="sec" id="contact"><div class="wrap"><div class="panel contact-panel glass">${head(C.title)}
${C.text ? `<p class="contact-text" data-reveal style="--d:2">${esc(C.text)}</p>` : ''}
${C.note ? `<p class="contact-note glass" data-reveal style="--d:2">${esc(C.note)}</p>` : ''}
${C.email ? `<div data-reveal style="--d:3"><a class="contact-big" href="mailto:${esc(C.email)}" data-copy="${esc(C.email)}" data-cursor="Email">${esc(C.email)}</a></div>` : ''}
<div class="contact-cards">
${C.email ? `<button class="ccard glass" data-copy="${esc(C.email)}" aria-label="Copy email" title="Copy email" data-reveal style="--d:3">${ICO.mail}</button>` : ''}
${C.discord ? `<button class="ccard glass" data-copy="${esc(C.discord)}" aria-label="Copy Discord username" title="Copy Discord username" data-reveal style="--d:4">${ICO.discord}</button>` : ''}
${C.github ? `<a class="ccard glass" href="${esc(C.github)}" target="_blank" rel="noopener" aria-label="Open GitHub" title="GitHub" data-reveal style="--d:5">${ICO.github}</a>` : ''}
</div>
</div></div></section>`;
  }
  $('#app').innerHTML = html;
  const F = S.footer || {};
  $('#footer').innerHTML = `<span>© ${new Date().getFullYear()} ${esc(S.name)}${F.text ? ' · ' + esc(F.text) : ''}</span><span class="fl"><button id="toTop">Back to top ↑</button></span>`;
  $('#toTop').onclick = () => scrollTo({ top: 0, behavior: P.reduce ? 'auto' : 'smooth' });
  // hero role rotator: words slide out, next role's words slide in
  const lines = [...document.querySelectorAll('.rot-p')];
  if (lines.length > 1 && !P.reduce) {
    let cur = 0;
    const step = () => {
      if (document.hidden || !P.root.classList.contains('hero-in')) return;
      const next = (cur + 1) % lines.length;
      const a = lines[cur], b = lines[next];
      a.classList.remove('on'); a.classList.add('out');
      b.classList.remove('out'); b.classList.add('on');
      setTimeout(() => a.classList.remove('out'), 1300);
      cur = next;
    };
    setInterval(step, Math.max(2000, H.rotateMs || 3600));
  }
})();
