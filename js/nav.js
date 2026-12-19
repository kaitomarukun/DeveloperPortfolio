(() => {
  if (!window.P) return;
  const { $, esc } = P;
  // Shared by every page: one compact, centred bar. Every link (Contact included) looks the same.
  P.iconSrc = (i, c) => (/[\/.]/.test(i) ? i : `https://cdn.simpleicons.org/${encodeURIComponent(i)}/${encodeURIComponent(c || 'ffffff')}`);
  // links: [{ href, label, sec?, current? }]
  P.renderNav = (links) => {
    $('#nav').innerHTML = `<button class="burger glass-lite" aria-label="Menu" aria-expanded="false"><i></i><i></i></button><nav class="links">${links.map((l) => `<a href="${esc(l.href)}"${l.sec ? ` data-sec="${esc(l.sec)}"` : ''}${l.current ? ' class="active" aria-current="page"' : ''}>${esc(l.label)}</a>`).join('')}</nav>`;
  };
})();
