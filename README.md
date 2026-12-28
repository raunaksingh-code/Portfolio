# Raunak Singh — Portfolio

A static, single-page professional portfolio (finance & business analytics), built as plain HTML/CSS/JS — no build step, no framework.

## View it locally

Build and serve only the public files.

```
python build_site.py
python -m http.server 8000 --directory _site
```

Visit `http://localhost:8000`. Keep source documents private. Never serve the repository root.

## Deployment

The GitHub Pages workflow publishes only `_site/` on pushes to main. Use the same output directory for any other host.

## Structure

- `index.html`: the animated home page (dark theme). It has a preloader, a kinetic hero, a bento "About" grid, stacking "Builds" cards, a "Selected work" showcase (case cards with a sticky animated chart per project; data in `assets/js/work.js`), an experience timeline, the "Skill universe" (orbiting skills and a skills x projects matrix), wins, education and contact.
  - `assets/css/site.css`: its styles.
  - `assets/js/site.js`: all its animation, plus the skill data. The `RINGS` array feeds the orbit and the `ROWS` and `COLS` arrays feed the matrix. Edit those arrays to add or change skills.
  - `assets/vendor/`: local copies of GSAP 3.12.5, ScrollTrigger and Lenis 1.1.13, so the site needs no CDN.
  - `assets/img/icons/`: tool logos. Most come from devicon (MIT) and simple-icons (CC0); `excel.svg` is hand-drawn.
  - With "reduce motion" turned on, or without JavaScript, every section still shows, just without animation.
- `case-studies/fresh-origin.html`: the FreshOrigin supply chain case study. It uses `assets/css/visual.css` and `assets/js/visual.js`.
- `case-studies/*.html` (the other seven): older detail pages using `assets/css/style.css`, `assets/js/main.js` and `assets/js/case-charts.js`.
- `assets/img/profile.jpg`: the headshot. `assets/img/projects/`: screenshots and report figures.
- `legacy_streamlit_app/`: the previous Streamlit version, kept for reference and no longer live.

## Updating content

Edit case studies in `case-studies/` and project summaries in `assets/js/work.js`. Keep reports, workbooks and the CV out of Git and the public site.
