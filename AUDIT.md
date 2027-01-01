# Audit notes

## 2027-01-02: Hero banner wired in (first integration)

A site-wide hero banner for this repo was scoped (`image-needs-2027-01-01.csv`)
but never generated or wired into the site until now. This is the repo's
**first** hero banner — not a replacement of any prior image.

- Source art: `heroes/driving-school-hub_hero-hero.png` (2560x1097, 21:9,
  ChatGPT-generated per the scoped prompt) from the 2027-01-02 image batch.
- Converted to two JPEGs (no real alpha channel needed — flat illustration,
  photographic-style JPEG compresses far smaller than lossless PNG at this
  size) and committed at:
  - `docs/hero.jpg` — 1600x686, quality 86 (~252 KB)
  - `docs/hero-800.jpg` — 800x343, quality 85 (~90 KB)
- Wired into `index.html` as a new `.landing-hero` block at the very top of
  `#landing-view`, above the existing `.landing-head` title/intro block:
  ```html
  <div class="landing-hero">
    <img class="landing-hero-img" src="docs/hero-800.jpg"
         srcset="docs/hero-800.jpg 800w, docs/hero.jpg 1600w"
         sizes="(max-width: 700px) 100vw, 1500px"
         width="1600" height="686" loading="eager"
         alt="A car, a motorcycle and a bicycle sharing a quiet suburban intersection at golden hour">
  </div>
  ```
- Styled in `style.css` (`.landing-hero`, `.landing-hero-img`): full-width,
  `aspect-ratio: 21/9`, `object-fit: cover`, rounded corners + themed border
  to match the existing card styling.
- Verified: `npm run test:all` passes (73/73) on a fresh clone; live Pages
  demo (`https://avioweave.github.io/driving-school/`) shows the real banner
  at the top of the landing page with zero console errors.
