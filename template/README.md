# Academic Project Page Template

A clean, single-page, **static** project page for a paper or research project.
No build step, no framework, no npm — just edit the HTML and open it in a browser.
Built with [Bulma](https://bulma.io/) and adapted from the popular
[Nerfies](https://github.com/nerfies/nerfies.github.io) project page (MIT / CC-BY-SA).

---

## 1. What you get

```
template/
├── index.html                 ← the whole page lives here (edit this first)
├── README.md                  ← this file
└── static/
    ├── css/index.css          ← colors, spacing, layout tweaks
    ├── js/index.js            ← carousel / slider init
    ├── images/                ← teaser, method, results, social preview (placeholders included)
    ├── videos/                ← optional looping/teaser videos
    └── pdfs/                  ← put paper.pdf here
```

The libraries (Bulma, Font Awesome, Academicons, bulma-carousel, bulma-slider)
are loaded from a CDN, so **you need an internet connection** the first time you
view the page. See [Working offline](#8-working-offline) to vendor them locally.

---

## 2. Quick start

1. **Preview it locally.** From this folder run a static server:
   ```bash
   python3 -m http.server 8000
   ```
   Then open <http://localhost:8000>. (Opening `index.html` directly also works,
   but a server avoids CORS quirks with some browsers.)

2. **Edit `index.html`** top-to-bottom. Every section is wrapped in a big comment
   banner (`<!-- ==== SECTION ==== -->`) so it's easy to find what to change.

3. **Drop in your assets** under `static/images`, `static/pdfs`, `static/videos`
   using the same filenames the HTML references (or update the `src`/`href`).

4. **Publish** — see [Deploying to GitHub Pages](#7-deploying-to-github-pages).

---

## 3. What to change (checklist)

Work through `index.html` in order. Each item below maps to a commented section.

### PAGE METADATA (`<head>`)
- [ ] `<title>` — browser tab + search result title.
- [ ] `<meta name="description">` — one-sentence summary for search/social.
- [ ] `<meta name="keywords">`, `<meta name="author">`.
- [ ] Open Graph + Twitter tags: `og:title`, `og:description`, `og:url`, `og:image`.
      Set `og:url` to your final page URL and `og:image` to a 1200×630 preview
      (`static/images/og-preview.png` is a placeholder you can replace).
- [ ] `favicon.ico` (optional) — drop one in `static/images/`.

### HERO (title / authors / buttons)
- [ ] `publication-title` — your paper title.
- [ ] `publication-venue` — conference/journal + year (or delete the line).
- [ ] **Authors**: duplicate one `<span class="author-block">…</span>` per author.
      The `<sup>` number links an author to an affiliation. Put each author's
      personal URL in the `href`.
- [ ] **Affiliations**: edit the second `publication-authors` block; keep the
      `<sup>` numbers consistent with the authors above.
- [ ] **Equal-contribution / notes** line — edit or delete.
- [ ] **Action buttons** (`publication-links`): keep the ones you need
      (Paper, arXiv, Code, Video, Data) and delete the rest. Update every `href`:
  - Paper → `static/pdfs/paper.pdf`
  - arXiv → `https://arxiv.org/abs/XXXX.XXXXX`
  - Code → your GitHub repo
  - Video → `#video` (jumps to the video section) or an external link
  - Data → your dataset link

### TEASER
- [ ] Replace `static/images/teaser.png`, **or** switch to a looping video by
      uncommenting the `<video>` block and deleting the `<img>`.
- [ ] Edit the caption `<h2 class="subtitle">`.

### ABSTRACT
- [ ] Replace the placeholder paragraphs with your abstract.

### VIDEO
- [ ] Replace `VIDEO_ID` in the YouTube `<iframe>` `src` with your video id
      (the part after `watch?v=`). Delete the whole section if you have no video.

### METHOD
- [ ] Replace the text and `static/images/method.png`; edit the `<figcaption>`.

### RESULTS CAROUSEL (optional)
- [ ] Add/remove `<div class="item">` blocks. Each holds one image + caption.
- [ ] Replace `static/images/result-*.png`. Delete the whole section if unused
      (the carousel just won't initialize — no error).

### BIBTEX
- [ ] Replace the citation inside `<pre><code>…</code></pre>`.

### FOOTER
- [ ] Keep the license/attribution or adjust to your preference (see
      [License & attribution](#9-license--attribution)).

---

## 4. Common customizations

### Add another action button
Copy a `link-block` span and change the icon + text + link:
```html
<span class="link-block">
  <a href="YOUR_URL" class="external-link button is-normal is-rounded is-dark">
    <span class="icon"><i class="fas fa-file-lines"></i></span>
    <span>Supplementary</span>
  </a>
</span>
```
Icons: [Font Awesome](https://fontawesome.com/search) (`fas`/`fab`/`far`) and
[Academicons](https://jpswalsh.github.io/academicons/) (`ai ai-arxiv`,
`ai ai-semantic-scholar`, `ai ai-google-scholar`, …).

### Add a new content section
Copy any `<section class="section">…</section>` block and edit the `title` and
`content`. Use `is-max-desktop` on the inner container to keep the reading width.

### Two-column / side-by-side content
Bulma columns:
```html
<div class="columns">
  <div class="column">left</div>
  <div class="column">right</div>
</div>
```

---

## 5. Changing colors & fonts

Open `static/css/index.css` and edit the variables at the top:
```css
:root {
  --accent-color: #363636;   /* buttons + link accents */
  --hero-bg: #ffffff;        /* hero background */
  --body-font: '…';          /* page font stack */
}
```
For deeper theming (Bulma's own primary/link colors, dark mode, etc.) you can
build a custom Bulma via its Sass variables — but that adds a build step and is
usually unnecessary.

---

## 6. Replacing the placeholder images

The included PNGs in `static/images/` are solid-color placeholders sized to
typical aspect ratios. Overwrite them with your own files using the same names,
or rename your files and update the `src` attributes in `index.html`.

Recommended sizes:
| File | Purpose | Suggested size |
|------|---------|----------------|
| `teaser.png` | Hero figure | ~1200 px wide |
| `method.png` | Method diagram | ~1200 px wide |
| `result-*.png` | Carousel slides | ~900 px wide |
| `og-preview.png` | Social share image | 1200 × 630 |

Any format works (`.png`, `.jpg`, `.webp`, `.gif`) — just match the extension in
the HTML. Compress large images (e.g. [squoosh.app](https://squoosh.app)) so the
page loads fast.

---

## 7. Deploying to GitHub Pages

1. Create a repo. For a URL like `https://USERNAME.github.io`, name the repo
   `USERNAME.github.io`. For a project URL like
   `https://USERNAME.github.io/my-project/`, use any repo name and it will be the
   path.
2. Put these files at the **repo root** (i.e. `index.html` at the top level).
3. Push to the `main` branch.
4. Repo → **Settings → Pages** → Source = *Deploy from a branch* → Branch =
   `main` / `/ (root)` → Save.
5. Wait ~1 minute; your page appears at the URL shown on that settings screen.
6. Update `og:url` in `index.html` to that final URL.

> Tip: keep all asset paths **relative** (they already are, e.g.
> `static/images/teaser.png`) so the page works at both root and subpath URLs.

---

## 8. Working offline

If you need the page to render without internet (e.g. air-gapped demo), vendor
the CDN libraries locally:

1. Download these into `static/` and keep the folder layout:
   - `bulma.min.css`
   - Font Awesome CSS + `webfonts/`
   - `academicons.min.css` + fonts
   - `bulma-carousel.min.css` / `.min.js`
   - `bulma-slider.min.css` / `.min.js`
2. In `index.html`, replace each `https://cdn…` URL with the local path
   (e.g. `static/css/bulma.min.css`).

Everything else already lives in the repo, so no other change is needed.

---

## 9. License & attribution

This template's layout is adapted from the
[Nerfies project page](https://github.com/nerfies/nerfies.github.io), released
under **Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0)**. If you keep
the layout, please retain the attribution line in the footer. Your own content
(text, figures, video) is yours; license it however you like.
