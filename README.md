# Raunak Singh — Portfolio

A static, single-page professional portfolio (finance & business analytics), built as plain HTML/CSS/JS — no build step, no framework.

## View it locally

Just open `index.html` in a browser, or serve it so relative links behave normally:

```
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy it for free (pick one)

- **GitHub Pages**: push this folder to a GitHub repo, then enable Pages on the `main` branch (root). Your CV can link to `https://<username>.github.io/<repo>`.
- **Vercel**: `vercel` (or drag-and-drop the folder into vercel.com) — no config needed, it's static.
- **Netlify**: drag-and-drop the folder into app.netlify.com/drop.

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
- `assets/docs/`: the downloadable CV and source reports.
- `legacy_streamlit_app/`: the previous Streamlit version, kept for reference and no longer live.

## Updating content

All content is real, sourced from `Raunak Singh_CV.pdf` and the case-study reports in `assets/docs/`. To edit a case study, open its file directly in `case-studies/` — each page is self-contained (Objective, Methodology, Assumptions, Key Findings, Key Takeaways, Tools, Downloads). The summary card on `index.html` (inside `#caseGrid`) is a separate, shorter blurb that links to the detail page — update both if a case study's framing changes. There's no CMS or data file layer; everything is plain HTML.
