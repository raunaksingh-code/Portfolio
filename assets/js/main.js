document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Navbar scroll state ---------- */
  var navbar = document.getElementById('navbar');
  if (navbar) {
    function onScroll() {
      if (window.scrollY > 12) {
        navbar.classList.add('is-scrolled');
      } else {
        navbar.classList.remove('is-scrolled');
      }
    }
    document.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('is-open');
      navLinks.classList.toggle('is-open');
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('is-open');
        navLinks.classList.remove('is-open');
      });
    });

    /* ---------- Scrollspy active nav link ---------- */
    var sections = Array.prototype.slice.call(document.querySelectorAll('section[id]'));
    var navAnchors = Array.prototype.slice.call(navLinks.querySelectorAll('a'));

    function updateActiveLink() {
      var scrollPos = window.scrollY + 120;
      var current = sections[0];
      sections.forEach(function (sec) {
        if (sec.offsetTop <= scrollPos) current = sec;
      });
      navAnchors.forEach(function (a) {
        var isActive = a.getAttribute('href') === '#' + current.id;
        a.classList.toggle('is-active', isActive);
      });
    }
    document.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink();
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Scroll progress bar ---------- */
  var progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.appendChild(progressBar);
  function updateProgress() {
    var doc = document.documentElement;
    var scrollable = doc.scrollHeight - doc.clientHeight;
    var pct = scrollable > 0 ? (doc.scrollTop / scrollable) * 100 : 0;
    progressBar.style.width = pct + '%';
  }
  document.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------- 3D tilt-on-hover for cards ---------- */
  if (!reduceMotion) {
    var tiltSelectors = [
      '.case-card', '.por-card', '.stat-chip', '.achv-item',
      '.process-step', '.framework-card', '.mini-stat',
      '.meta-chip', '.cert-item', '.chart-row'
    ].join(',');
    var tiltEls = document.querySelectorAll(tiltSelectors);

    tiltEls.forEach(function (el) {
      el.classList.add('tilt-el');
      var maxTilt = 6;

      el.addEventListener('mousemove', function (e) {
        var rect = el.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width;
        var py = (e.clientY - rect.top) / rect.height;
        var rotateY = (px - 0.5) * (maxTilt * 2);
        var rotateX = (0.5 - py) * (maxTilt * 2);
        el.classList.add('tilt-active');
        el.style.transform = 'perspective(900px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) translateZ(6px)';
      });

      el.addEventListener('mouseleave', function () {
        el.classList.remove('tilt-active');
        el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)';
      });
    });

    /* ---------- Hero avatar 3D tilt following cursor ---------- */
    var heroSection = document.getElementById('top');
    var heroImage = document.querySelector('.hero-image-wrapper');
    if (heroSection && heroImage) {
      heroSection.addEventListener('mousemove', function (e) {
        var rect = heroSection.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width;
        var py = (e.clientY - rect.top) / rect.height;
        var rotateY = (px - 0.5) * 18;
        var rotateX = (0.5 - py) * 18;
        heroImage.classList.add('is-tilting');
        heroImage.style.transform = 'rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg)';
      });
      heroSection.addEventListener('mouseleave', function () {
        heroImage.classList.remove('is-tilting');
        heroImage.style.transform = '';
      });
    }
  }

});
