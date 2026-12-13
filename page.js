/* Muuka v6 — ~3 KB, deferred. One IntersectionObserver per concern; no scroll or resize
   listener except `scrollend` for the S2 step. Every motion is a class toggle; CSS does the rest. */
(function () {
  'use strict';
  var html = document.documentElement;
  var armed = function () { return html.classList.contains('armed'); };
  var rm = matchMedia('(prefers-reduced-motion: reduce)');

  /* S3–S6 entrances: once, at 35 % visible; a target already above the viewport snaps. */
  var targets = [].slice.call(document.querySelectorAll('[data-in]'));
  if (targets.length) {
    var eio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var above = e.boundingClientRect.bottom < 0;
        if (!e.isIntersecting && !above) return;
        if (above) e.target.classList.add('snap');
        e.target.classList.add('in');
        eio.unobserve(e.target);
      });
    }, { threshold: 0.35, rootMargin: '0px 0px -10% 0px' });
    targets.forEach(function (t) { eio.observe(t); });
  }

  /* S7: the line of the day by day-of-year (the app's rule), then the list clears at 60 % visible. */
  var s7 = document.querySelector('.s7');
  if (s7) {
    var base = s7.querySelector('.s7__base');
    var now = new Date();
    var day = Math.floor((now - new Date(now.getFullYear(), 0, 1)) / 864e5) % 3;
    if (base && day) {
      base.removeAttribute('srcset');
      base.src = 'img/screens/home-empty-' + (day + 1) + '.webp';
    }
    var cio = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      s7.classList.add('clear');
      cio.disconnect();
    }, { threshold: 0.6 });
    cio.observe(s7);
  }

  /* Reduced motion switched on mid-session: snap everything to its end state. */
  rm.addEventListener('change', function () {
    if (!rm.matches) return;
    html.classList.add('snap', 'go');
    html.classList.remove('armed');
    targets.forEach(function (t) { t.classList.add('in', 'snap'); });
    if (s7) s7.classList.add('clear');
  });
})();
