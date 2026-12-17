(function () {
  var ok = window.CSS && CSS.supports && CSS.supports('(animation-timeline: view()) and (animation-range: entry)') && matchMedia('(prefers-reduced-motion: no-preference)').matches;
  document.documentElement.className = 'js loading' + (ok ? ' sda' : '');
})();
