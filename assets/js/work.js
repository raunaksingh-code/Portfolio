/* Projects showcase: scroll-driven case files + sticky animated chart stage.
   Every number here comes from the project's own report / case-study page. */
(function () {
  'use strict';
  var list = document.getElementById('workList'), panels = document.getElementById('stagePanels');
  if (!list || !panels) return;
  var ICON = 'assets/img/icons/';
  var anim = document.documentElement.classList.contains('anim') && window.gsap && window.ScrollTrigger;

  /* ---------- tiny SVG chart kit (viewBox 600 x 320) ---------- */
  var W = 600, H = 320, PAD = { l: 18, r: 18, t: 34, b: 46 };
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function svg(inner) { return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid meet">' + inner + '</svg>'; }
  function grid() {
    var g = '';
    for (var i = 0; i <= 4; i++) { var y = PAD.t + (H - PAD.t - PAD.b) * i / 4; g += '<line class="gl" x1="' + PAD.l + '" x2="' + (W - PAD.r) + '" y1="' + y + '" y2="' + y + '"/>'; }
    return g;
  }
  // vertical bars: items [{l, v, t (label text), hi}]
  function bars(items, max, color) {
    var n = items.length, cw = (W - PAD.l - PAD.r) / n, bw = Math.min(cw * 0.52, 92), ih = H - PAD.t - PAD.b, out = grid();
    items.forEach(function (it, i) {
      var h = ih * it.v / max, x = PAD.l + cw * i + (cw - bw) / 2, y = PAD.t + ih - h;
      out += '<rect class="bar" style="--d:' + (i * 0.12) + 's" x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '" rx="8" fill="' + (it.hi ? color : 'rgba(255,255,255,.16)') + '"/>';
      out += '<text class="val" style="--d:' + (0.4 + i * 0.12) + 's" x="' + (x + bw / 2) + '" y="' + (y - 10) + '" text-anchor="middle">' + esc(it.t) + '</text>';
      out += '<text class="lab" x="' + (x + bw / 2) + '" y="' + (H - 18) + '" text-anchor="middle">' + esc(it.l) + '</text>';
    });
    return svg(out);
  }
  // grouped bars: groups [{l, a, b}] with legend names
  function grouped(groups, max, ca, cb, na, nb) {
    var n = groups.length, cw = (W - PAD.l - PAD.r) / n, bw = Math.min(cw * 0.26, 52), ih = H - PAD.t - PAD.b, out = grid();
    groups.forEach(function (g, i) {
      [[g.a, ca, -1], [g.b, cb, 1]].forEach(function (s, k) {
        var h = ih * s[0] / max, x = PAD.l + cw * i + cw / 2 + (k ? 4 : -bw - 4), y = PAD.t + ih - h;
        out += '<rect class="bar" style="--d:' + (i * 0.12 + k * 0.06) + 's" x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '" rx="6" fill="' + s[1] + '"/>';
        out += '<text class="val sm" style="--d:' + (0.4 + i * 0.12) + 's" x="' + (x + bw / 2) + '" y="' + (y - 8) + '" text-anchor="middle">' + s[0] + '%</text>';
      });
      out += '<text class="lab" x="' + (PAD.l + cw * i + cw / 2) + '" y="' + (H - 18) + '" text-anchor="middle">' + esc(g.l) + '</text>';
    });
    out += '<g class="legend-s"><rect x="' + PAD.l + '" y="4" width="10" height="10" rx="3" fill="' + ca + '"/><text x="' + (PAD.l + 16) + '" y="13">' + na + '</text>' +
      '<rect x="' + (PAD.l + 190) + '" y="4" width="10" height="10" rx="3" fill="' + cb + '"/><text x="' + (PAD.l + 206) + '" y="13">' + nb + '</text></g>';
    return svg(out);
  }
  // lines: series [{name, color, data}], labels
  function lines(labels, series, min, max, fmt) {
    var ih = H - PAD.t - PAD.b, iw = W - PAD.l - PAD.r - 40, out = grid();
    var X = function (i) { return PAD.l + 20 + iw * i / (labels.length - 1); };
    var Y = function (v) { return PAD.t + ih - ih * (v - min) / (max - min); };
    series.forEach(function (s, si) {
      var d = s.data.map(function (v, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); }).join(' ');
      if (s.area) out += '<path class="area" style="--d:.6s" d="' + d + ' L' + X(s.data.length - 1) + ' ' + (PAD.t + ih) + ' L' + X(0) + ' ' + (PAD.t + ih) + ' Z" fill="' + s.color + '"/>';
      out += '<path class="line" style="--d:' + (si * 0.2) + 's" pathLength="1" d="' + d + '" stroke="' + s.color + '"/>';
      s.data.forEach(function (v, i) {
        out += '<circle class="pt" style="--d:' + (0.5 + i * 0.1 + si * 0.2) + 's" cx="' + X(i) + '" cy="' + Y(v) + '" r="5" fill="' + s.color + '"/>';
        if (i === 0 || i === s.data.length - 1) out += '<text class="val sm" style="--d:' + (0.8 + si * 0.2) + 's" x="' + X(i) + '" y="' + (Y(v) - 14) + '" text-anchor="middle">' + fmt(v, s) + '</text>';
      });
    });
    labels.forEach(function (l, i) { out += '<text class="lab" x="' + X(i) + '" y="' + (H - 18) + '" text-anchor="middle">' + l + '</text>'; });
    if (series.length > 1) {
      out += '<g class="legend-s">' + series.map(function (s, i) { return '<rect x="' + (PAD.l + i * 190) + '" y="4" width="10" height="10" rx="3" fill="' + s.color + '"/><text x="' + (PAD.l + 16 + i * 190) + '" y="13">' + s.name + '</text>'; }).join('') + '</g>';
    }
    return svg(out);
  }
  // waterfall: steps [label, value, total?]
  function waterfall(steps, max, color) {
    var n = steps.length, cw = (W - PAD.l - PAD.r) / n, bw = cw * 0.62, ih = H - PAD.t - PAD.b, run = 0, out = grid();
    var Y = function (v) { return PAD.t + ih - ih * v / max; };
    steps.forEach(function (s, i) {
      var x = PAD.l + cw * i + (cw - bw) / 2, top, bot, fill, txt;
      if (s[2]) { top = s[1]; bot = 0; run = s[1]; fill = i === 0 ? 'rgba(255,255,255,.85)' : color; txt = '₹' + s[1]; }
      else { top = run; bot = run + s[1]; run = bot; fill = 'rgba(255,95,95,.75)'; txt = '−' + Math.abs(s[1]); }
      out += '<rect class="bar" style="--d:' + (i * 0.08) + 's" x="' + x + '" y="' + Y(top) + '" width="' + bw + '" height="' + Math.max(Y(bot) - Y(top), 2) + '" rx="4" fill="' + fill + '"/>';
      if (s[2] || Math.abs(s[1]) > 30) out += '<text class="val sm" style="--d:' + (0.5 + i * 0.08) + 's" x="' + (x + bw / 2) + '" y="' + (Y(top) - 8) + '" text-anchor="middle">' + txt + '</text>';
      out += '<text class="lab xs" x="' + (x + bw / 2) + '" y="' + (H - 18) + '" text-anchor="middle">' + s[0] + '</text>';
    });
    return svg(out);
  }
  // horizontal bars [{l, v, t}]
  function hbars(items, max, color) {
    var ih = H - PAD.t - PAD.b + 30, rh = ih / items.length, out = '';
    items.forEach(function (it, i) {
      var y = 14 + rh * i, w = (W - 190 - 70) * it.v / max;
      out += '<text class="lab l" x="0" y="' + (y + rh / 2 + 5) + '">' + esc(it.l) + '</text>';
      out += '<rect x="180" y="' + (y + rh * 0.2) + '" width="' + (W - 250) + '" height="' + (rh * 0.6) + '" rx="' + (rh * 0.3) + '" fill="rgba(255,255,255,.06)"/>';
      out += '<rect class="hbar" style="--d:' + (i * 0.1) + 's" x="180" y="' + (y + rh * 0.2) + '" width="' + w + '" height="' + (rh * 0.6) + '" rx="' + (rh * 0.3) + '" fill="' + color + '"/>';
      out += '<text class="val sm" style="--d:' + (0.5 + i * 0.1) + 's" x="' + (190 + w) + '" y="' + (y + rh / 2 + 5) + '">' + esc(it.t) + '</text>';
    });
    return svg(out);
  }
  function shot(src, url) {
    return '<div class="stage-shot"><div class="device-bar"><i></i><i></i><i></i><span>' + url + '</span></div><img src="' + src + '" alt="" loading="lazy"></div>';
  }

  /* ---------- projects ---------- */
  var P = [
    { id: 'qc', cat: 'ops', color: '#35d6b5', kind: 'Summer internship · Finance', title: 'Quick Clean Laundry Solutions', line: 'Evaluated site-level P&L and capex for on-premise laundries run on a Build-Own-Operate model.',
      role: 'Finance Intern · Apr–Jun 2026',
      stats: [['42→85%', 'machine utilisation, month 1 → 6'], ['27.5%', 'site EBITDA margin'], ['70%', 'faster turnaround by month 6']],
      tools: ['excel', 'python', 'flask'], href: 'case-studies/quick-clean.html',
      hl: ['85%', 'machine utilisation by month 6, up from 42%'],
      chart: function (c) { return hbars([{ l: 'Linen damage rate', v: 85, t: '85%' }, { l: 'Turnaround time', v: 70, t: '70%' }, { l: 'Linen par stock', v: 49, t: '49%' }, { l: 'Cost per kg', v: 30, t: '30%' }], 100, c); },
      cap: 'Improvement by month 6 at the representative site' },
    { id: 'brit', cat: 'finance', color: '#ff6b5b', kind: 'Equity research', title: 'Britannia Industries: equity due diligence', line: 'Full due-diligence view on India’s leading biscuit maker: Q3 FY26 results, valuation debate, competition and leadership change.',
      role: 'Individual report',
      stats: [['₹6,766', 'avg. 12-month analyst target'], ['~23–32%', 'implied upside'], ['43.3%', 'gross margin, Q3 FY26']],
      tools: ['excel'], href: 'case-studies/britannia.html',
      hl: ['₹4,885 Cr', 'Q3 FY26 revenue, with gross margin up to 43.3%'],
      chart: function (c) { return bars([{ l: 'Q3 FY25', v: 4463, t: '₹4,463 Cr' }, { l: 'Q2 FY26', v: 4752, t: '₹4,752 Cr' }, { l: 'Q3 FY26', v: 4885, t: '₹4,885 Cr', hi: 1 }], 5400, c); },
      cap: 'Quarterly revenue (₹ Cr)' },
    { id: 'wf', cat: 'analytics', color: '#5b8cff', kind: 'Data analytics · Python', title: 'Workforce & compensation analytics', line: 'Used EDA, clustering and regression on 913,384 job-seeker records to explain salary expectations.',
      role: 'Business Analytics project',
      stats: [['913K', 'records analysed'], ['+₹29.2K', 'expected salary per extra year of experience'], ['R² ≈ 0.05', 'experience explains little on its own']],
      tools: ['python', 'pandas', 'scikitlearn', 'matplotlib'], href: 'case-studies/workforce-analytics.html',
      hl: ['₹9.69 L vs ₹6.5 L', 'mean vs median expected salary: a few high earners skew the average'],
      chart: function (c) { return bars([{ l: 'Median expected salary', v: 650000, t: '₹6.5 L' }, { l: 'Mean expected salary', v: 969451, t: '₹9.69 L', hi: 1 }], 1150000, c); },
      cap: 'Expected salary: median vs mean' },
    { id: 'fo', cat: 'ops', color: '#ff7a45', kind: 'Supply chain · Group project', title: 'FreshOrigin: fresh fish supply chain', line: 'Designed a dock-to-door D2C supply chain for Mumbai, benchmarked on Licious. I built the live store and the KPI framework.',
      role: 'Website, KPI framework & integration',
      stats: [['₹104', 'CM2 per order, peak season'], ['208/day', 'orders to break even'], ['21', 'suppliers scored']],
      tools: ['excel', 'javascript', 'githubpages'], href: 'case-studies/fresh-origin.html', live: 'https://raunaksingh-code.github.io/Fresh-Origin-SCM/',
      hl: ['₹104', 'contribution (CM2) left from ₹655 of net revenue per order'],
      chart: function (c) { return waterfall([['Revenue', 655, 1], ['Raw mat.', -379], ['Waste', -19], ['Inbound', -12], ['Pack', -21], ['Last mile', -58], ['Gateway', -17], ['Refunds', -10], ['CM1', 139, 1], ['Mktg', -35], ['CM2', 104, 1]], 720, c); },
      cap: 'Unit economics per order, peak season (₹)' },
    { id: 'pir', cat: 'finance', color: '#a48bff', kind: 'Investment analysis', title: 'Piramal Enterprises: investor pitch', line: 'An investor-style deck on a diversified financial services and pharma group, covering strategy and five years of financials.',
      role: 'Group project',
      stats: [['₹16.5K Cr', 'revenue FY24, from ₹12K Cr in FY20'], ['1.6x→0.6x', 'debt / equity'], ['2.4x→5.0x', 'interest coverage']],
      tools: ['excel'], href: 'case-studies/piramal.html',
      hl: ['0.6x', 'debt / equity by FY24, down from 1.6x'],
      chart: function (c) { return lines(['FY20', 'FY21', 'FY22', 'FY23', 'FY24'], [{ name: 'Debt / equity (x)', color: c, data: [1.6, 1.2, 0.8, 0.7, 0.6] }, { name: 'Interest coverage (x)', color: 'rgba(255,255,255,.7)', data: [2.4, 3.0, 4.2, 4.5, 5.0] }], 0, 5.6, function (v) { return v.toFixed(1) + 'x'; }); },
      cap: 'Leverage falling while interest coverage doubles' },
    { id: 'coc', cat: 'finance', color: '#4fc3ff', kind: 'Financial management', title: 'Cost of capital: three Indian mid-caps', line: 'Built WACC, CAPM and dividend-growth estimates for Solar Industries, Deepak Nitrite and Pidilite.',
      role: 'Group project',
      stats: [['12.81%', 'blended Ke, Solar Industries'], ['11.83%', 'blended Ke, Deepak Nitrite'], ['11.92%', 'blended Ke, Pidilite']],
      tools: ['excel'], href: 'case-studies/coc-g8.html',
      hl: ['12.81%', 'highest blended cost of equity (Solar Industries), via CAPM and dividend growth'],
      chart: function (c) { return grouped([{ l: 'Solar', a: 12.81, b: 4.67 }, { l: 'Deepak Nitrite', a: 11.83, b: 3.66 }, { l: 'Pidilite', a: 11.92, b: 9.32 }], 15, c, 'rgba(255,255,255,.35)', 'Cost of equity (Ke)', 'After-tax cost of debt (Kd)'); },
      cap: 'Cost of equity vs after-tax cost of debt (%)' },
    { id: 'evera', cat: 'ops', color: '#f2b04d', kind: 'Strategy · Field project', title: 'EVERA: caffeine-free coffee startup', line: 'Strategy case on a startup turning upcycled date seeds into a coffee alternative, built on founder interviews and market research.',
      role: 'Group field project',
      stats: [['~54%', 'gross margin, 100 g pack'], ['₹80 → ₹174', 'unit cost → selling price'], ['82%', 'of respondents see no good alternative']],
      tools: ['excel'], href: 'case-studies/evera.html',
      hl: ['82%', 'of surveyed coffee drinkers see no good caffeine-free alternative'],
      chart: function (c) { return bars([{ l: 'Drink coffee daily', v: 74, t: '74%' }, { l: 'Want less caffeine', v: 62, t: '62%' }, { l: 'See no alternative', v: 82, t: '82%', hi: 1 }], 100, c); },
      cap: 'Consumer survey results' },
    { id: 'hul', cat: 'finance', color: '#5fd38a', kind: 'Financial accounting', title: 'Hindustan Unilever: ratio analysis', line: 'Vertical and ratio analysis of HUL used to reach a data-backed investment decision.',
      role: 'Group assignment',
      stats: [['₹62,646 Cr', 'revenue, FY25 (est.)'], ['+33%', 'revenue growth, FY21 → FY25E'], ['5 years', 'of statements analysed']],
      tools: ['excel'], href: 'case-studies/fadm-assignment.html',
      hl: ['₹47K → ₹63K Cr', 'revenue, FY21 → FY25 (est.)'],
      chart: function (c) { return lines(['FY21', 'FY22', 'FY23', 'FY24', 'FY25E'], [{ name: 'Revenue', color: c, area: 1, data: [47028, 52446, 59794, 61931, 62646] }, { name: 'COGS', color: 'rgba(255,255,255,.6)', data: [21633, 24649, 31092, 29107, 28817] }], 0, 72000, function (v) { return '₹' + (v / 1000).toFixed(1) + 'K'; }); },
      cap: 'Revenue and cost of goods sold (₹ Cr)' },
    { id: 'pm', cat: 'analytics', color: '#2fd39a', kind: 'Product · Solo build', title: 'Placement Mantra', line: 'Designed and built my campus’s placement prep portal, with an AI coach that scores resumes for ATS and gives feedback on interview answers.',
      role: 'Solo · design, build, content',
      stats: [['4,290', 'real interview questions'], ['111', 'JDs from 70 companies'], ['7', 'timed mock tests']],
      tools: ['react', 'typescript', 'fastapi', 'googlegemini'], href: 'https://placementmantra.shop', ext: 1,
      hl: ['Live', 'placementmantra.shop'],
      chart: function () { return shot('assets/img/projects/pm-modules.jpg', 'placementmantra.shop'); },
      cap: 'Modules on the live site' }
  ];

  /* ---------- render ---------- */
  var listHtml = '', stageHtml = '';
  P.forEach(function (p, i) {
    var n = ('0' + (i + 1)).slice(-2);
    var viz = '<div class="viz" style="--c:' + p.color + '">' +
      '<div class="viz-hl"><b>' + p.hl[0] + '</b><span>' + p.hl[1] + '</span></div>' +
      '<div class="viz-chart">' + p.chart(p.color) + '</div>' +
      '<div class="viz-cap"><i></i>' + p.cap + '</div></div>';
    stageHtml += '<div class="panel" data-i="' + i + '" style="--c:' + p.color + '">' + viz + '</div>';
    listHtml += '<article class="case" data-i="' + i + '" data-cat="' + p.cat + '" style="--c:' + p.color + '">' +
      '<div class="case-head"><span class="case-n">' + n + '</span><span class="case-kind">' + p.kind + '</span></div>' +
      '<h3><a href="' + p.href + '"' + (p.ext ? ' target="_blank" rel="noopener"' : '') + '>' + p.title + '</a></h3>' +
      '<p class="case-line">' + p.line + '</p>' +
      '<div class="case-stats">' + p.stats.map(function (s) { return '<div><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div>' +
      '<div class="case-mobile-viz">' + viz + '</div>' +
      '<div class="case-foot"><div class="case-tools">' + p.tools.map(function (t) { return '<span title="' + t + '"><img src="' + ICON + t + '.svg" alt="' + t + '"></span>'; }).join('') +
      '<em>' + p.role + '</em></div>' +
      '<div class="case-ctas">' + (p.live ? '<a class="case-link ghost" href="' + p.live + '" target="_blank" rel="noopener">Live ↗</a>' : '') +
      '<a class="case-link" href="' + p.href + '"' + (p.ext ? ' target="_blank" rel="noopener"' : '') + ' data-cursor="' + (p.ext ? 'Visit' : 'Open') + '">' + (p.ext ? 'Visit site ↗' : 'Read case →') + '</a></div></div>' +
      '</article>';
  });
  list.innerHTML = listHtml; panels.innerHTML = stageHtml;
  document.getElementById('stageTotal').textContent = ('0' + P.length).slice(-2);

  var cases = [].slice.call(list.querySelectorAll('.case')), pans = [].slice.call(panels.querySelectorAll('.panel'));
  var current = -1;
  function activate(i) {
    if (i === current) return; current = i;
    cases.forEach(function (c) { c.classList.toggle('active', +c.dataset.i === i); });
    pans.forEach(function (p) { p.classList.toggle('active', +p.dataset.i === i); });
    var vis = cases.filter(function (c) { return !c.classList.contains('hide'); });
    var pos = vis.indexOf(cases[i]);
    document.getElementById('stageNum').textContent = ('0' + (pos + 1)).slice(-2);
    document.getElementById('stageTotal').textContent = ('0' + vis.length).slice(-2);
    document.getElementById('stageKind').textContent = P[i].kind;
    document.getElementById('stageBar').style.transform = 'scaleX(' + ((pos + 1) / vis.length) + ')';
    document.getElementById('workStage').style.setProperty('--c', P[i].color);
  }

  // which case is nearest the viewport centre
  function pick() {
    var mid = innerHeight * 0.5, best = -1, bd = 1e9;
    cases.forEach(function (c) {
      if (c.classList.contains('hide')) return;
      var r = c.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid);
      if (d < bd) { bd = d; best = +c.dataset.i; }
    });
    if (best > -1) activate(best);
  }
  window.addEventListener('scroll', pick, { passive: true });
  window.addEventListener('resize', pick);
  activate(0);

  // mobile: animate inline charts when they scroll in
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('in'); }); }, { threshold: 0.3 });
    cases.forEach(function (c) { io.observe(c.querySelector('.case-mobile-viz')); });
  }

  // filters
  var fb = document.getElementById('workFilters');
  fb.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    [].forEach.call(fb.children, function (x) { x.classList.toggle('on', x === b); });
    var f = b.dataset.f;
    cases.forEach(function (c) { c.classList.toggle('hide', f !== 'all' && c.dataset.cat !== f); });
    current = -1;
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    var first = cases.filter(function (c) { return !c.classList.contains('hide'); })[0];
    var sec = document.getElementById('projects');
    var top = sec.getBoundingClientRect().top + scrollY - 20;
    if (window.__lenis) window.__lenis.scrollTo(top, { duration: 1 }); else window.scrollTo({ top: top, behavior: 'smooth' });
    setTimeout(pick, 60); activate(+first.dataset.i);
  });

  // entrance animation for each case
  if (anim) {
    cases.forEach(function (c) {
      gsap.from(c.querySelectorAll('.case-head, h3, .case-line, .case-stats > div, .case-foot'), {
        y: 40, opacity: 0, duration: 1, stagger: 0.07, ease: 'expo.out',
        scrollTrigger: { trigger: c, start: 'top 80%' }
      });
    });
    gsap.from('#workStage', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '#workStage', start: 'top 85%' } });
  }
})();
