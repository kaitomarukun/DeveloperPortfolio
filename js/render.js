(() => {
  if (!window.P) return;
  const { S, T, H, $, esc } = P;
  const sections = [{ id: 'top', label: 'Home', nav: false }];
  sections.push({ id: 'about', label: 'About', nav: true }, { id: 'services', label: 'Services', nav: true }, { id: 'contact', label: 'Contact', nav: true });
  P.sections = sections;
  const head = (title) => `<h2 class="sec-title" data-reveal>${esc(title)}</h2>`;
  const navLinks = sections.filter((s) => s.nav && s.id !== 'contact').map((s) => `<a href="#${s.id}" data-sec="${s.id}">${esc(s.label)}</a>`).join('');
  $('#nav').innerHTML = `<a class="brand" href="#top"><span>${esc(S.brand || S.name)}</span>${S.tagline ? `<small>${esc(S.tagline)}</small>` : ''}</a><button class="burger glass-lite" aria-label="Menu" aria-expanded="false"><i></i><i></i></button><nav class="links">${navLinks}<a class="btn-nav" href="#contact" data-sec="contact">Contact</a></nav>`;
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
    const V = S.services, N = V.note;
    const bg = (s) => (s.videos || []).length ? `<div class="svc-bg" aria-hidden="true">${s.videos.map((v, k) => `<video src="${esc(v)}" muted playsinline preload="${k === 0 ? 'auto' : 'metadata'}"${s.videos.length === 1 ? ' loop' : ''}></video>`).join('')}</div>` : '';
    const card = (s, i) => `<li><article class="svc-card glass${s.image ? ' has-img' : ''}${(s.videos || []).length ? ' has-vid' : ''}" style="--i:${i}">${bg(s)}<div class="svc-copy"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>${s.image ? `<div class="svc-media"><img src="${esc(s.image)}" alt="${esc(s.title)}" loading="lazy" onerror="this.parentNode.remove()"></div>` : ''}</article></li>`;
    html += `<section class="sec" id="services"><div class="wrap">${head(V.title)}<ol class="svc">${V.items.map(card).join('')}</ol>${N ? `<p class="svc-note" data-reveal>${esc(N.text)} <a href="${esc(N.href)}">${esc(N.label)} <span class="arr">→</span></a></p>` : ''}</div></section>`;
  }
  {
    const C = S.contact;
    html += `<section class="sec" id="contact"><div class="wrap"><div class="contact-panel glass">${head(C.title)}
${C.text ? `<p class="contact-text" data-reveal style="--d:2">${esc(C.text)}</p>` : ''}
${C.email ? `<div data-reveal style="--d:3"><a class="contact-big" href="mailto:${esc(C.email)}" data-copy="${esc(C.email)}" data-cursor="Email">${esc(C.email)}</a></div>` : ''}
<div class="contact-cards">
${C.email ? `<button class="ccard" data-copy="${esc(C.email)}" data-reveal style="--d:3"><small>Email</small><b>${esc(C.email)}<em>Copy</em></b></button>` : ''}
${C.discord ? `<button class="ccard" data-copy="${esc(C.discord)}" data-reveal style="--d:4"><small>Discord</small><b>${esc(C.discord)}<em>Copy</em></b></button>` : ''}
${C.github ? `<a class="ccard" href="${esc(C.github)}" target="_blank" rel="noopener" data-reveal style="--d:5"><small>GitHub</small><b>${esc(C.github.replace(/^https?:\/\/(www\.)?/, ''))}<em>Open ↗</em></b></a>` : ''}
</div>
</div></div></section>`;
  }
  $('#app').innerHTML = html;
  // Background video playlists: crossfade through each card's videos, looping forever; only play while on screen.
  document.querySelectorAll('.svc-bg').forEach((box) => {
    const vids = [...box.querySelectorAll('video')];
    if (!vids.length) return;
    let cur = 0, visible = false;
    const show = (n) => {
      vids.forEach((v, k) => v.classList.toggle('on', k === n));
      const v = vids[n];
      v.currentTime = 0;
      if (visible) v.play().catch(() => {});
    };
    if (vids.length > 1) vids.forEach((v, k) => v.addEventListener('ended', () => {
      if (k !== cur) return;
      cur = (cur + 1) % vids.length;
      show(cur);
      const nx = vids[(cur + 1) % vids.length];
      nx.preload = 'auto';
    }));
    vids[0].classList.add('on');
    if (P.reduce) return;
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      const v = vids[cur];
      visible ? v.play().catch(() => {}) : v.pause();
    }, { threshold: 0.1 }).observe(box);
  });
  const F = S.footer || {};
  $('#footer').innerHTML = `<span>© ${new Date().getFullYear()} ${esc(S.name)}${F.text ? ' · ' + esc(F.text) : ''}</span><span class="fl"><button id="toTop">Back to top ↑</button></span>`;
  $('#toTop').onclick = () => scrollTo({ top: 0, behavior: P.reduce ? 'auto' : 'smooth' });
})();
