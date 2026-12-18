(() => {
  if (!window.P) return;
  const { S, $, esc } = P;
  // Shared by every page: the top bar starts with the scrolling skills strip, then the links.
  const K = S.skills || {};
  const iconSrc = (i, c) => (/[\/.]/.test(i) ? i : `https://cdn.simpleicons.org/${encodeURIComponent(i)}/${encodeURIComponent(c || K.color || 'ffffff')}`);
  P.iconSrc = iconSrc;
  const logo = (k) => `<li><img src="${esc(iconSrc(k.icon, k.color))}" alt="${esc(k.name)}" loading="lazy" onerror="this.parentNode.remove()"><span aria-hidden="true"><i>${esc(k.name)}</i></span></li>`;
  P.skillsHtml = (cls) => (K.items || []).length ? `<div class="${cls}" aria-label="Skills"><ul class="skills-track">${K.items.map(logo).join('')}</ul><ul class="skills-track" aria-hidden="true">${K.items.map(logo).join('')}</ul></div>` : '';
  // links: [{ href, label, sec? }], the last entry is shown as the highlighted button
  P.renderNav = (links, cta) => {
    $('#nav').innerHTML = `${P.skillsHtml('skills nav-skills')}<button class="burger glass-lite" aria-label="Menu" aria-expanded="false"><i></i><i></i></button><nav class="links">${links.map((l) => `<a href="${esc(l.href)}"${l.sec ? ` data-sec="${esc(l.sec)}"` : ''}${l.current ? ' class="active" aria-current="page"' : ''}>${esc(l.label)}</a>`).join('')}<a class="btn-nav" href="${esc(cta.href)}"${cta.sec ? ` data-sec="${esc(cta.sec)}"` : ''}>${esc(cta.label)}</a></nav>`;
  };
})();
