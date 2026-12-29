/* Raunak Singh portfolio: animations + skill universe */
(function () {
  'use strict';
  var doc = document.documentElement;
  var hasGsap = !!(window.gsap && window.ScrollTrigger);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var anim = hasGsap && !reduce;
  if (!anim) { doc.classList.remove('anim'); doc.classList.add('no-anim'); }
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var fine = window.matchMedia('(hover: hover) and (min-width: 901px)').matches;

  /* ---------- Split text into chars ---------- */
  $$('[data-split]').forEach(function (el) {
    var t = el.textContent; el.textContent = '';
    t.split('').forEach(function (ch) {
      var s = document.createElement('span'); s.className = 'char';
      s.textContent = ch === ' ' ? ' ' : ch; el.appendChild(s);
    });
  });

  /* ---------- Counters ---------- */
  function fmt(el, v) {
    var dec = +(el.getAttribute('data-dec') || 0);
    var s = dec ? v.toFixed(dec) : String(Math.round(v));
    if (el.hasAttribute('data-sep')) s = Math.round(v).toLocaleString('en-IN');
    el.textContent = s;
  }
  function runCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    if (!anim) { fmt(el, target); return; }
    var o = { v: 0 };
    gsap.to(o, { v: target, duration: 1.8, ease: 'power3.out', onUpdate: function () { fmt(el, o.v); } });
  }

  /* ---------- Clock ---------- */
  var clock = $('#clock');
  function tick() {
    if (clock) clock.textContent = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' });
  }
  tick(); setInterval(tick, 15000);

  /* ---------- Skill universe ---------- */
  var ICON = 'assets/img/icons/';
  var RINGS = [
    { name: 'People', color: '#ff5fa2', rx: 175, ry: 92, speed: 0.16, items: [
      { n: 'Negotiation', e: '🤝', u: 'Silver medal, Business Negotiation (IIFT Delhi)' },
      { n: 'Stakeholder mgmt', e: '🧭', u: 'Bid preparation and compliance checks for 80+ coal auctions at Abhiyan Minerals' },
      { n: 'Pitching', e: '🎤', u: 'Top 8 of 751 at IIM Rohtak Pitchers; 2nd at IIM Bangalore' }
    ]},
    { name: 'Finance', color: '#c8ff4d', rx: 305, ry: 165, speed: -0.09, items: [
      { n: 'Financial modeling', e: '📐', u: 'Britannia valuation model, Quick Clean site P&L, FreshOrigin workbook' },
      { n: 'DCF valuation', e: '💹', u: 'Britannia equity valuation model' },
      { n: 'Comparables', e: '🏢', u: 'Core valuation skill on my CV' },
      { n: 'Precedent deals', e: '📜', u: 'Core valuation skill on my CV' },
      { n: 'Ratio analysis', e: '➗', u: 'Hindustan Unilever ratio analysis, Piramal pitch deck' },
      { n: 'WACC & CAPM', e: '🧮', u: 'Cost of capital: Solar Industries, Deepak Nitrite, Pidilite' },
      { n: 'Due diligence', e: '🔎', u: 'Britannia Industries equity due diligence report' },
      { n: 'Equity research', e: '📈', u: 'Britannia report, Piramal investor pitch deck' },
      { n: 'Unit economics', e: '💰', u: 'EVERA (100 g pack), FreshOrigin (₹655 → ₹104 CM2 per order)' }
    ]},
    { name: 'Ops & strategy', color: '#ff7a45', rx: 425, ry: 232, speed: 0.065, items: [
      { n: 'Network design', e: '🗺️', u: 'FreshOrigin: 1 CPU, 2 cross-dock hubs, van loop' },
      { n: 'Supplier scoring', e: '🏷️', u: 'FreshOrigin: 21 suppliers on 5 weighted factors' },
      { n: 'Inventory planning', e: '📦', u: 'FreshOrigin: newsvendor rule and safety stock' },
      { n: 'Risk analysis', e: '⚠️', u: 'FreshOrigin: 23-risk register and breakeven shocks' },
      { n: 'KPI design', e: '🎯', u: 'FreshOrigin KPI framework, Marriott brand dashboard at Quick Clean' },
      { n: 'Six Sigma', e: '🟢', u: 'Green Belt, Grant Thornton (2025)' },
      { n: 'MIS reporting', e: '📑', u: 'Checked 500+ documents for MIS reports and audits at Abhiyan Minerals' },
      { n: 'Bid analysis', e: '⚙️', u: 'Coal demand and price analysis helped the Abhiyan Minerals team save ₹33 crore' },
      { n: 'Market research', e: '🧪', u: 'EVERA founder interviews, Piramal strategy, FreshOrigin brand' }
    ]},
    { name: 'Data & analytics', color: '#35d6b5', rx: 505, ry: 296, speed: -0.05, icon: true, items: [
      { n: 'Excel', i: 'excel', u: 'Valuation, cost-of-capital and unit-economics workbooks' },
      { n: 'Python', i: 'python', u: 'Workforce analytics, Quick Clean Knowledge Centre, Placement Mantra' },
      { n: 'Pandas', i: 'pandas', u: 'Workforce analytics on 913K records' },
      { n: 'NumPy', i: 'numpy', u: 'Workforce analytics' },
      { n: 'scikit-learn', i: 'scikitlearn', u: 'Clustering and regression in workforce analytics' },
      { n: 'Matplotlib', i: 'matplotlib', u: 'EDA charts in workforce analytics' },
      { n: 'Plotly', i: 'plotly', u: 'Progress charts in Placement Mantra' },
      { n: 'SQL', i: 'mysql', u: 'Core data skill on my CV; Placement Mantra database' },
      { n: 'Jupyter', i: 'jupyter', u: 'Analytics notebooks' },
      { n: 'Chart.js', i: 'chartdotjs', u: 'Charts on this site and the FreshOrigin case study' }
    ]},
    { name: 'Build', color: '#8f7dff', rx: 562, ry: 348, speed: 0.04, icon: true, items: [
      { n: 'React', i: 'react', u: 'Placement Mantra frontend' },
      { n: 'TypeScript', i: 'typescript', u: 'Placement Mantra frontend' },
      { n: 'JavaScript', i: 'javascript', u: 'FreshOrigin store, this portfolio' },
      { n: 'HTML5', i: 'html5', u: 'FreshOrigin store, this portfolio' },
      { n: 'CSS3', i: 'css3', u: 'FreshOrigin store, this portfolio' },
      { n: 'Tailwind', i: 'tailwindcss', u: 'Placement Mantra UI' },
      { n: 'Vite', i: 'vitejs', u: 'Placement Mantra build' },
      { n: 'FastAPI', i: 'fastapi', u: 'Placement Mantra API' },
      { n: 'Flask', i: 'flask', u: 'Knowledge Centre at Quick Clean' },
      { n: 'SQLite', i: 'sqlite', u: 'Placement Mantra database' },
      { n: 'Gemini API', i: 'googlegemini', u: 'AI Coach: ATS scoring and answer feedback' },
      { n: 'Git', i: 'git', u: 'Version control for every build' },
      { n: 'GitHub Pages', i: 'githubpages', u: 'Hosts the FreshOrigin store' }
    ]}
  ];

  var stage = $('#stage'), stageBox = $('#stageBox'), svg = $('#orbits'), tip = $('#tip'), legend = $('#legend');
  var nodes = [], focus = -1, uniVisible = true, W = 1200, H = 760, small = false;
  function layoutStage() {
    var bw = stageBox.clientWidth;
    small = bw < 700;
    W = small ? 760 : 1200; H = small ? 820 : 760;
    stage.style.width = W + 'px'; stage.style.height = H + 'px';
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.style.width = W + 'px'; svg.style.height = H + 'px';
    stageBox.style.aspectRatio = W + ' / ' + H;
    stage.style.transform = 'scale(' + (bw / W) + ')';
    var core = $('.core', stage); core.style.left = W / 2 + 'px'; core.style.top = H / 2 + 'px';
    svg.innerHTML = '';
    RINGS.forEach(function (r, i) {
      var k = small ? [0.55, 0.78, 1, 1, 1][i] : 1;
      r._rx = small ? [120, 205, 270, 320, 355][i] : r.rx;
      r._ry = small ? [90, 170, 245, 320, 385][i] : r.ry;
      var e = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
      e.setAttribute('cx', W / 2); e.setAttribute('cy', H / 2); e.setAttribute('rx', r._rx); e.setAttribute('ry', r._ry);
      e.style.stroke = r.color; e.style.strokeOpacity = focus === i ? 0.9 : 0.28;
      svg.appendChild(e); r._el = e; r._k = k;
    });
    nodes.forEach(function (nd) { nd.el.classList.toggle('compact', small); });
  }

  function buildUniverse() {
    if (!stage) return;
    RINGS.forEach(function (r, ri) {
      r.paused = false;
      var b = document.createElement('button');
      b.innerHTML = '<i style="background:' + r.color + ';box-shadow:0 0 10px ' + r.color + '"></i>' + r.name + '<em>' + r.items.length + '</em>';
      b.addEventListener('click', function () { setFocus(focus === ri ? -1 : ri); });
      legend.appendChild(b); r._btn = b;
      r.items.forEach(function (it, ii) {
        var el = document.createElement('div');
        el.className = 'node' + (r.icon ? ' iconic' : '');
        el.style.setProperty('--c', r.color);
        el.style.borderColor = r.color + '66';
        el.innerHTML = '<span class="ic">' + (it.i ? '<img src="' + ICON + it.i + '.svg" alt="">' : it.e) + '</span>' + (r.icon ? '' : '<span class="nm">' + it.n + '</span>');
        el.setAttribute('aria-label', it.n);
        stage.appendChild(el);
        var nd = { el: el, ring: r, ri: ri, a: (ii / r.items.length) * Math.PI * 2 + ri * 0.7, it: it };
        nodes.push(nd);
        function show(ev) {
          r.paused = true;
          tip.innerHTML = '<span style="color:' + (r.color === '#c8ff4d' ? '#5a7a00' : r.color) + '">' + r.name + '</span><b>' + it.n + '</b>' + it.u;
          var wrap = tip.parentElement.getBoundingClientRect(), rc = el.getBoundingClientRect();
          var x = rc.left - wrap.left + rc.width / 2 - 120, y = rc.top - wrap.top - 12;
          x = Math.max(10, Math.min(x, wrap.width - 250));
          tip.style.left = x + 'px'; tip.style.top = y + 'px'; tip.style.transform = 'translateY(-100%)';
          tip.classList.add('show');
        }
        function hide() { r.paused = false; tip.classList.remove('show'); }
        el.addEventListener('mouseenter', show);
        el.addEventListener('mouseleave', hide);
        el.addEventListener('click', function (e) { e.stopPropagation(); show(); setTimeout(hide, 2600); });
      });
    });
    layoutStage();
    window.addEventListener('resize', layoutStage);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { uniVisible = en[0].isIntersecting; }).observe(stageBox);
    }
    var last = performance.now();
    function frame(now) {
      var dt = Math.min((now - last) / 1000, 0.05); last = now;
      if (uniVisible) {
        nodes.forEach(function (nd) {
          var r = nd.ring;
          if (!r.paused && !reduce) nd.a += r.speed * dt;
          var x = W / 2 + Math.cos(nd.a) * r._rx, y = H / 2 + Math.sin(nd.a) * r._ry;
          var depth = (Math.sin(nd.a) + 1) / 2; // 0 back, 1 front
          var s = (0.72 + depth * 0.38) * (small && !r.icon ? 1.25 : small ? 1.45 : 1);
          nd.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,-50%) scale(' + s.toFixed(3) + ')';
          nd.el.style.zIndex = depth > 0.5 ? 60 + Math.round(depth * 40) : 10 + Math.round(depth * 30);
          if (focus < 0 || focus === nd.ri) nd.el.style.opacity = (0.5 + depth * 0.5).toFixed(2);
          var back = depth < 0.42 && focus !== nd.ri;
          if (back !== nd.back) { nd.back = back; nd.el.classList.toggle('back', back); }
        });
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function setFocus(i) {
    focus = i;
    RINGS.forEach(function (r, ri) {
      r._btn.classList.toggle('on', ri === i);
      r._el.style.strokeOpacity = ri === i ? 0.9 : 0.28;
      r._el.style.opacity = i < 0 || ri === i ? 1 : 0.3;
    });
    nodes.forEach(function (nd) { nd.el.classList.toggle('dim', i >= 0 && nd.ri !== i); });
  }
  buildUniverse();

  /* ---------- Skills × projects matrix ---------- */
  var COLS = [['🐟', 'FreshOrigin'], ['🧺', 'Quick Clean'], ['🍪', 'Britannia'], ['📊', 'Workforce'], ['☕', 'EVERA'], ['📈', 'Piramal'], ['🏭', 'Cost of capital'], ['🧴', 'HUL'], ['🎯', 'Placement Mantra']];
  var ROWS = [
    ['Financial modeling', '#c8ff4d', [0, 1, 2, 4]],
    ['Valuation & equity research', '#c8ff4d', [2, 5, 6]],
    ['Ratios & cost of capital', '#c8ff4d', [5, 6, 7]],
    ['Strategy & market research', '#ff7a45', [0, 2, 4, 5]],
    ['Supply chain & operations', '#ff7a45', [0, 1]],
    ['Python & machine learning', '#35d6b5', [1, 3, 8]],
    ['Dashboards & data viz', '#35d6b5', [0, 1, 3, 8]],
    ['Web & product building', '#8f7dff', [0, 1, 8]]
  ];
  var mx = $('#matrix');
  if (mx) {
    var h = '<div class="ch"></div>';
    COLS.forEach(function (c) { h += '<div class="ch"><em>' + c[0] + '</em>' + c[1] + '</div>'; });
    ROWS.forEach(function (r) {
      h += '<div class="rh"><i style="background:' + r[1] + '"></i>' + r[0] + '</div>';
      COLS.forEach(function (c, ci) {
        h += '<div class="cell">' + (r[2].indexOf(ci) > -1 ? '<s style="--c:' + r[1] + '"></s>' : '<u></u>') + '</div>';
      });
    });
    mx.innerHTML = h;
    if (!anim) $$('s', mx).forEach(function (s) { s.style.transform = 'scale(1)'; });
  }

  /* ---------- Rotator ---------- */
  var rot = $$('#rotator span'), ri = 0;
  if (rot.length) setInterval(function () {
    var cur = rot[ri]; ri = (ri + 1) % rot.length; var nxt = rot[ri];
    if (anim) {
      gsap.to(cur, { yPercent: -110, duration: .7, ease: 'expo.inOut' });
      gsap.fromTo(nxt, { yPercent: 110 }, { yPercent: 0, duration: .7, ease: 'expo.inOut' });
    } else { cur.classList.remove('on'); nxt.classList.add('on'); }
  }, 2400);
  if (anim) { rot.forEach(function (s, i) { gsap.set(s, { y: 0, yPercent: i ? 110 : 0 }); }); }

  /* ---------- Without GSAP: show everything, done ---------- */
  if (!anim) {
    var ld = $('#loader'); if (ld) ld.remove();
    $$('[data-count]').forEach(runCount);
    $$('.reveal-up').forEach(function (e) { e.style.opacity = 1; e.style.transform = 'none'; });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Smooth scroll ---------- */
  var lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href'); if (id.length < 2 && id !== '#') return;
      var t = id === '#top' ? 0 : $(id); if (t === null) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(t, { offset: 0, duration: 1.6 }); else window.scrollTo(0, t ? t.offsetTop : 0);
    });
  });

  /* ---------- Preloader + intro ---------- */
  var loader = $('#loader'), seen = sessionStorage.getItem('rs-seen');
  var intro = gsap.timeline({ paused: true });
  intro
    .to('.hero-title .char', { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.045, ease: 'expo.out' })
    .fromTo('#hero .reveal-up', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.08, ease: 'expo.out' }, '-=1.0')
    .fromTo('.nav', { yPercent: -150 }, { yPercent: 0, duration: 1, ease: 'expo.out', clearProps: 'transform' }, '-=1')
    .add(function () { $$('#hero [data-count]').forEach(runCount); }, '-=.9');
  gsap.set('.char-up .char', { y: 0, yPercent: 115, rotate: 6 });

  if (lenis) lenis.stop();
  var lc = { v: 0 };
  gsap.to(lc, {
    v: 100, duration: seen ? 0.6 : 1.8, ease: 'power2.inOut',
    onUpdate: function () { $('#loaderNum').textContent = Math.round(lc.v); $('#loaderBar').style.width = lc.v + '%'; },
    onComplete: function () {
      sessionStorage.setItem('rs-seen', '1');
      gsap.to(loader, { yPercent: -100, duration: 1, ease: 'expo.inOut', onComplete: function () { loader.remove(); } });
      intro.delay(0.45).play();
      if (lenis) lenis.start();
    }
  });

  /* ---------- Scroll reveals ---------- */
  ScrollTrigger.batch($$('.reveal-up').filter(function (e) { return !e.closest('#hero'); }), {
    start: 'top 88%', once: true,
    onEnter: function (els) {
      gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: 0.09, ease: 'expo.out', overwrite: true });
      els.forEach(function (el) { $$('[data-count]', el).forEach(runCount); if (el.hasAttribute('data-count')) runCount(el); });
    }
  });
  $$('[data-count]').forEach(function (el) {
    if (el.closest('.reveal-up') || el.closest('#hero')) return;
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: function () { runCount(el); } });
  });
  $$('.split-line > span').forEach(function (s) {
    gsap.from(s, { yPercent: 110, rotate: 4, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: s.parentElement, start: 'top 90%' } });
  });
  gsap.to('.contact-title .char', {
    yPercent: 0, rotate: 0, duration: 1.2, stagger: 0.04, ease: 'expo.out',
    scrollTrigger: { trigger: '.contact-title', start: 'top 85%' }
  });

  /* ---------- Hero parallax ---------- */
  gsap.to('.hero-title', { yPercent: 25, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.blob.b1', { x: -120, y: 160, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.blob.b3', { x: 140, y: -60, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
  $$('.blob').forEach(function (b, i) {
    gsap.to(b, { scale: 1.15, duration: 6 + i * 2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  });
  if (fine) {
    $('#hero').addEventListener('mousemove', function (e) {
      var x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      gsap.to('.blob.b1', { xPercent: x * 20, yPercent: y * 20, duration: 1.5, ease: 'power3.out' });
      gsap.to('.blob.b2', { xPercent: -x * 25, yPercent: -y * 25, duration: 1.5, ease: 'power3.out' });
    });
  }

  /* ---------- Marquees (scroll-velocity aware) ---------- */
  $$('[data-marquee]').forEach(function (track) {
    track.innerHTML += track.innerHTML;
    var speed = parseFloat(track.getAttribute('data-marquee')) || 1, x = 0, dir = 1;
    gsap.ticker.add(function () {
      var v = lenis ? lenis.velocity : 0;
      if (v > 0.5) dir = 1; else if (v < -0.5) dir = -1;
      x -= (speed * 0.6 + Math.min(Math.abs(v) * 0.08, 4)) * dir;
      var w = track.scrollWidth / 2;
      if (x <= -w) x += w; if (x > 0) x -= w;
      track.style.transform = 'translate3d(' + x + 'px,0,0)';
    });
  });

  /* ---------- Bento ---------- */
  $$('[data-glow]').forEach(function (t) {
    t.addEventListener('mousemove', function (e) {
      var r = t.getBoundingClientRect();
      t.style.setProperty('--mx', (e.clientX - r.left) + 'px'); t.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
  $$('[data-parallax]').forEach(function (img) {
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  var st = $('#statement');
  if (st) {
    st.innerHTML = st.textContent.split(' ').map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
    gsap.to($$('.w', st), { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: st, start: 'top 85%', end: 'bottom 45%', scrub: true } });
  }
  gsap.to('#ringFg', { strokeDashoffset: 0, duration: 2, ease: 'power3.inOut', scrollTrigger: { trigger: '.t-ring', start: 'top 85%' } });

  /* ---------- Responsive scroll scenes ---------- */
  var mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', function () {
    // stacking build cards
    var builds = $$('.build');
    builds.forEach(function (card, i) {
      var next = builds[i + 1];
      if (next) {
        gsap.to(card, { scale: 0.9, filter: 'brightness(.45)', ease: 'none',
          scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 90px', scrub: true } });
      }
      gsap.fromTo($('[data-shot]', card), { yPercent: 0 }, { yPercent: -14, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });

  // experience
  gsap.to('#railFill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#timeline', start: 'top 60%', end: 'bottom 60%', scrub: true } });
  $$('.job').forEach(function (j) {
    ScrollTrigger.create({ trigger: j, start: 'top 62%', onEnter: function () { j.classList.add('lit'); }, onLeaveBack: function () { j.classList.remove('lit'); } });
    gsap.from(j, { x: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: j, start: 'top 88%' } });
  });
  gsap.from('#expBar .fill', { scaleX: 0, duration: 1.4, stagger: 0.2, ease: 'expo.out', scrollTrigger: { trigger: '#expBar', start: 'top 85%' } });

  // education
  gsap.to('#eduFill', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#edu', start: 'top 80%', end: 'bottom 50%', scrub: true } });

  // matrix dots
  ScrollTrigger.create({ trigger: '#matrix', start: 'top 80%', once: true, onEnter: function () {
    gsap.to('#matrix s', { scale: 1, duration: 0.7, stagger: { each: 0.03, from: 'start' }, ease: 'back.out(3)' });
  } });
  // universe entrance
  gsap.from('.core', { scale: 0, duration: 1.4, ease: 'elastic.out(1, .6)', scrollTrigger: { trigger: '#stageBox', start: 'top 75%' } });
  gsap.from('#orbits ellipse', { scale: 0.2, opacity: 0, transformOrigin: '50% 50%', duration: 1.6, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '#stageBox', start: 'top 75%' } });

  // floating tags
  $$('[data-float]').forEach(function (f, i) { gsap.to(f, { y: -14, duration: 2.4 + i * 0.4, yoyo: true, repeat: -1, ease: 'sine.inOut' }); });

  /* ---------- Pointer effects (desktop) ---------- */
  if (fine) {
    // device tilt
    $$('[data-tilt]').forEach(function (d) {
      var p = d.parentElement;
      p.addEventListener('mousemove', function (e) {
        var r = p.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(d, { rotateY: x * 16, rotateX: -y * 12, duration: .8, ease: 'power3.out' });
      });
      p.addEventListener('mouseleave', function () { gsap.to(d, { rotateY: -10, rotateX: 6, duration: 1.2, ease: 'elastic.out(1,.5)' }); });
    });
    // win cards tilt
    $$('[data-tilt-card]').forEach(function (c) {
      c.addEventListener('mousemove', function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
        gsap.to(c, { rotateY: (x - .5) * 14, rotateX: -(y - .5) * 14, transformPerspective: 900, duration: .6, ease: 'power3.out' });
      });
      c.addEventListener('mouseleave', function () { gsap.to(c, { rotateY: 0, rotateX: 0, duration: 1, ease: 'elastic.out(1,.5)' }); });
    });
    // magnetic
    $$('.magnetic').forEach(function (m) {
      m.addEventListener('mousemove', function (e) {
        var r = m.getBoundingClientRect();
        gsap.to(m, { x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: .6, ease: 'power3.out' });
      });
      m.addEventListener('mouseleave', function () { gsap.to(m, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1,.4)' }); });
    });
    // cursor
    var cur = $('#cursor'), ring = $('#cursorRing'), lab = $('#cursorLabel');
    var cx = gsap.quickTo(cur, 'x', { duration: .1 }), cy = gsap.quickTo(cur, 'y', { duration: .1 });
    var rx = gsap.quickTo(ring, 'x', { duration: .45, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: .45, ease: 'power3' });
    window.addEventListener('mousemove', function (e) { cx(e.clientX); cy(e.clientY); rx(e.clientX); ry(e.clientY); });
    document.addEventListener('mouseover', function (e) {
      var t = e.target.closest('[data-cursor], a, button, .node');
      ring.classList.remove('big', 'hover'); lab.textContent = '';
      if (!t) return;
      var l = t.getAttribute('data-cursor');
      if (l && l !== 'hover') { ring.classList.add('big'); lab.textContent = l; } else ring.classList.add('hover');
    });
  }

  /* ---------- Nav ---------- */
  var nav = $('#nav'), lastY = 0, links = $$('#navLinks a');
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: function (s) {
    var y = s.scroll();
    nav.classList.toggle('hide', y > lastY && y > 400);
    lastY = y;
  } });
  links.forEach(function (a) {
    var sec = $(a.getAttribute('href')); if (!sec) return;
    ScrollTrigger.create({ trigger: sec, start: 'top 50%', end: 'bottom 50%', onToggle: function (s) { if (s.isActive) { links.forEach(function (l) { l.classList.remove('active'); }); a.classList.add('active'); } } });
  });

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
