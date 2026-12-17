(() => {
  if (!window.P) return;
  const { S, T, H, $, esc } = P;
  const sections = [{ id: 'top', label: 'Home', nav: false }];
  const on = (o) => o && o.enabled !== false;
  if (on(S.about)) sections.push({ id: 'about', label: 'About', nav: true });
  if (on(S.services)) sections.push({ id: 'services', label: 'Services', nav: true });
  if (on(S.work) && (S.work.projects || []).length) sections.push({ id: 'work', label: 'Work', nav: true });
  if (on(S.contact)) sections.push({ id: 'contact', label: 'Contact', nav: true });
  P.sections = sections;
  const head = (title) => `<h2 class="sec-title" data-reveal>${esc(title)}</h2>`;
  const navLinks = sections.filter((s) => s.nav && s.id !== 'contact').map((s) => `<a href="#${s.id}" data-sec="${s.id}">${esc(s.label)}</a>`).join('');
  const hasContact = sections.some((s) => s.id === 'contact');
  $('#nav').innerHTML = `<a class="brand" href="#top"><b></b><span>${esc(S.brand || S.name)}</span>${S.tagline ? `<small>${esc(S.tagline)}</small>` : ''}</a><button class="burger glass-lite" aria-label="Menu" aria-expanded="false"><i></i><i></i></button><nav class="links">${navLinks}${hasContact ? '<a class="btn-nav" href="#contact" data-sec="contact">Contact</a>' : ''}</nav>`;
  const headline = (() => {
    let hl = false;
    return String(H.headline || S.name).split(/\s+/).map((w, i) => {
      if (w.startsWith('*')) { hl = true; w = w.slice(1); }
      let end = false;
      if (w.endsWith('*')) { end = true; w = w.slice(0, -1); }
      const out = `<span class="w"><span class="wi${hl ? ' hl' : ''}" style="--i:${i}">${esc(w)}</span></span>`;
      if (end) hl = false;
      return out;
    }).join(' ');
  })();
  const cta = (c, cls) => (c && c.label ? `<a class="btn ${cls}" href="${esc(c.href)}">${esc(c.label)} <span class="arr">→</span></a>` : '');
  let html = `<section class="hero" id="top"><div class="stage">
<div class="hero-copy"><h1 class="hero-title" aria-label="${esc(String(H.headline || '').replace(/\*/g, ''))}">${headline}</h1>
<div class="hero-dock glass" data-reveal style="--d:5">${H.sub ? `<p class="sub">${esc(H.sub)}</p>` : ''}<div class="cta">${cta(H.primaryCta, 'primary')}${cta(H.secondaryCta, '')}</div></div>
</div>
<div class="core-wrap" data-reveal style="--d:3"><canvas id="core" role="img" aria-label="Interactive sphere of particles forming a smiley face"></canvas></div>
</div></section>`;
  if (on(S.about)) {
    const A = S.about, N = A.now;
    const nowItem = (n) => {
      const c = n.color || T.accent || '#7c5cff';
      const media = `<div class="now-media"><div class="cover" style="--c:${esc(c)}"><span>${esc((n.title || '?').trim().charAt(0))}</span></div>${n.image ? `<img src="${esc(n.image)}" alt="${esc(n.title)}" loading="lazy" onerror="this.remove()">` : ''}</div>`;
      const stats = (n.stats || []).length ? `<div class="now-stats">${n.stats.map((s) => `<div><b data-count="${esc(s.value)}">${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('')}</div>` : '';
      const link = n.link ? `<a class="btn sm" href="${esc(n.link)}" target="_blank" rel="noopener">${esc(n.linkLabel || 'Visit')} <span class="arr">↗</span></a>` : '';
      return `<article class="now-item">${media}<div class="now-body"><h3>${esc(n.title)}${n.subtitle ? ` <small>${esc(n.subtitle)}</small>` : ''}</h3>${n.text ? `<p>${esc(n.text)}</p>` : ''}${stats}${link}</div></article>`;
    };
    const now = N && (N.items || []).length ? `<div class="now glass" data-reveal style="--d:3"><p class="now-label"><i></i>${esc(N.label || 'Working on now')}</p>${N.items.map(nowItem).join('')}</div>` : '';
    html += `<section class="sec" id="about"><div class="wrap about-grid"><div class="about-side">${head(A.title)}${(A.stats || []).length ? `<div class="stats glass" data-reveal style="--d:2">${A.stats.map((s) => `<div class="stat"><b data-count="${esc(s.value)}">${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('')}</div>` : ''}${now}</div>
<div class="story">${(A.paragraphs || []).map((p) => `<p class="glass focus">${esc(p)}</p>`).join('')}${(A.skills || []).length ? `<div class="skills-card glass focus"><p class="skills-label">Tech &amp; tools</p><ul class="chips">${A.skills.map((s) => `<li class="chip">${esc(s)}</li>`).join('')}</ul></div>` : ''}</div></div></section>`;
  }
  if (on(S.services)) {
    html += `<section class="sec" id="services"><div class="wrap">${head(S.services.title)}<ol class="svc">${(S.services.items || []).map((s, i) => `<li><article class="svc-card glass" style="--i:${i}"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article></li>`).join('')}</ol></div></section>`;
  }
  if (sections.some((s) => s.id === 'work')) {
    const W = S.work, labels = Object.assign({ live: 'Live', wip: 'In progress', soon: 'Coming soon', archived: 'Archived' }, W.statusLabels);
    const defLabel = { live: 'Visit site', wip: 'Preview', soon: 'Learn more', archived: 'View' };
    html += `<section class="sec" id="work"><div class="wrap">${head(W.title)}<div class="projects">${W.projects.map((p, i) => {
      const st = p.status || 'live';
      const cover = p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)} preview" loading="lazy">` : `<div class="cover" style="--c:${esc(p.color || T.accent || '#7c5cff')}"><span>${esc((p.title || '?').trim().charAt(0))}</span></div>`;
      const media = `<div class="inner">${cover}</div>`;
      const mediaEl = p.link ? `<a class="proj-media" href="${esc(p.link)}" target="_blank" rel="noopener" data-cursor="Open" aria-label="Open ${esc(p.title)}">${media}</a>` : `<div class="proj-media">${media}</div>`;
      return `<article class="proj glass${i % 2 ? ' rev' : ''}" data-reveal><div class="proj-media-box">${mediaEl}</div><div class="proj-copy">
<div class="proj-meta"><span class="badge ${esc(st)}"><i></i>${esc(labels[st] || st)}</span>${p.year ? `<span>${esc(p.year)}</span>` : ''}</div>
<h3>${esc(p.title)}</h3>${p.description ? `<p>${esc(p.description)}</p>` : ''}${(p.tech || []).length ? `<div class="tech">${p.tech.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
<div class="proj-actions">${p.link ? `<a class="btn magnetic" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.linkLabel || defLabel[st])} <span class="arr">↗</span></a>` : ''}${p.repo ? `<a class="btn magnetic" href="${esc(p.repo)}" target="_blank" rel="noopener">Source <span class="arr">↗</span></a>` : ''}</div>
</div></article>`;
    }).join('')}</div></div></section>`;
  }
  if (on(S.contact)) {
    const C = S.contact, D = C.discord || {};
    html += `<section class="sec" id="contact"><div class="wrap"><div class="contact-panel glass">${head(C.title)}
${C.text ? `<p class="contact-text" data-reveal style="--d:2">${esc(C.text)}</p>` : ''}
${C.email ? `<div data-reveal style="--d:3"><a class="contact-big" href="mailto:${esc(C.email)}" data-copy="${esc(C.email)}" data-cursor="Email">${esc(C.email)}</a></div>` : ''}
<div class="contact-cards">
${C.email ? `<button class="ccard" data-copy="${esc(C.email)}" data-reveal style="--d:3"><small>Email</small><b>${esc(C.email)}<em>Copy</em></b></button>` : ''}
${D.handle ? `<button class="ccard" data-copy="${esc(D.handle)}" data-reveal style="--d:4"><small>Discord</small><b>${esc(D.handle)}<em>Copy</em></b></button>` : ''}
${C.github ? `<a class="ccard" href="${esc(C.github)}" target="_blank" rel="noopener" data-reveal style="--d:5"><small>GitHub</small><b>${esc(C.github.replace(/^https?:\/\/(www\.)?/, ''))}<em>Open ↗</em></b></a>` : ''}
</div>
${D.url || (C.socials || []).length ? `<div class="socials" data-reveal style="--d:6">${D.url ? `<a class="btn sm" href="${esc(D.url)}" target="_blank" rel="noopener">Open Discord <span class="arr">↗</span></a>` : ''}${(C.socials || []).map((s) => `<a class="btn sm" href="${esc(s.href)}" target="_blank" rel="noopener">${esc(s.label)} <span class="arr">↗</span></a>`).join('')}</div>` : ''}
</div></div></section>`;
  }
  $('#app').innerHTML = html;
  const F = S.footer || {};
  $('#footer').innerHTML = `<span>© ${new Date().getFullYear()} ${esc(S.name)}${F.text ? ' · ' + esc(F.text) : ''}</span><span class="fl">${(F.links || []).map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`).join('')}<button id="toTop">Back to top ↑</button></span>`;
  $('#toTop').onclick = () => scrollTo({ top: 0, behavior: P.reduce ? 'auto' : 'smooth' });
})();
