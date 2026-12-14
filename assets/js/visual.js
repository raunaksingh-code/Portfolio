(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Nav border on scroll + active link */
  var nav = document.getElementById('topnav');
  var links = nav ? nav.querySelectorAll('nav a') : [];
  function onScroll() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 10);
    var current = '';
    links.forEach(function (a) {
      var s = document.querySelector(a.getAttribute('href'));
      if (s && s.getBoundingClientRect().top < 140) current = a;
    });
    links.forEach(function (a) { a.classList.toggle('active', a === current); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Count-up numbers */
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var sep = el.hasAttribute('data-sep');
    if (reduce || isNaN(target)) return;
    var start = null, dur = 1200;
    function fmt(n) { n = Math.round(n); return sep ? n.toLocaleString('en-IN') : String(n); }
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = fmt(0);
    requestAnimationFrame(step);
  }

  /* Reveal on scroll */
  var targets = document.querySelectorAll('.rv, #ruler, .minibars');
  function show(el) {
    el.classList.add('in');
    el.querySelectorAll('[data-count]').forEach(countUp);
    if (el.classList.contains('minibars')) {
      el.querySelectorAll('i').forEach(function (b) { b.style.height = b.getAttribute('data-h') + '%'; });
    }
  }
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(show);
  }

  /* Gallery filters */
  var filters = document.getElementById('filters');
  if (filters) {
    filters.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      filters.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
      var f = b.getAttribute('data-f');
      document.querySelectorAll('#gallery .card').forEach(function (c) {
        c.classList.toggle('hide', f !== 'all' && c.getAttribute('data-cat') !== f);
      });
    });
  }

  /* Lightbox */
  var lb = document.getElementById('lightbox');
  if (lb) {
    var img = lb.querySelector('img'), cap = lb.querySelector('p');
    document.addEventListener('click', function (e) {
      var z = e.target.closest('[data-zoom]'); if (!z) return;
      e.preventDefault();
      img.src = z.getAttribute('data-zoom');
      cap.textContent = z.getAttribute('data-caption') || '';
      lb.classList.add('open');
    });
    lb.addEventListener('click', function () { lb.classList.remove('open'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('open'); });
  }
})();
