# muuka-site

The public site for Muuka, the iOS bill tracker (app repo: `gogs8/muuka`). Static files,
published by GitHub Pages at https://gogs8.github.io/muuka-site/ — every push to `main`
goes live within a minute. No build step, no framework, no tracking scripts.

- `index.html` — the product page (v6, "the cut phone"): hero, the four-step routine on the
  ink panel, three card rows, "What Muuka is not", the empty Home on lime, footer. Store id
  6813149654 in every App Store link; the `og:image` is `img/og.png`.
- `page.css`, `page.js` — the product page's own stylesheet and script (≈ 4 KB, deferred:
  IntersectionObservers for the routine, the entrances and the last phone; nothing else).
- `support.html` — Support (what the app does, contact leelo.studio@gmail.com).
- `privacy.html` — Privacy policy. Its URL is on the App Store listing; keep it truthful
  to what the app stores (bills, payments, an anonymous or Apple-signed account).
- `style.css` — the stylesheet of the two secondary pages: warm paper, ink text, Manrope,
  rounded cards. Keep the look in step with the app.
- `fonts/` — self-hosted Manrope (latin, latin-ext) and DM Mono.
- `img/screens/` — the app screens the product page shows, rendered by `studio/screens-v6.js`
  (HTML replicas, headless Chrome, 786 × 1704 webp, `@3x` for the two whole-Home renders)
  plus the row/header crops that the routine and the last phone animate.
- `studio/` — gitignored. The briefs, art direction, motion spec, decisions, QA and perf
  reviews, the shot scripts (`v6-shots.js`, `perf-v6.js`) and their screenshots, the OG and
  QR generators, and the earlier versions as `.bak`. Nothing in it ships.

## Rules learned

- Compositor only: transitions on `opacity` and `transform` (one `filter` on the h1), no
  keyframes, no scroll or resize listener. CLS must stay 0.
- No libraries. Plain HTML/CSS/JS; the inline head script arms the hero, `page.js` does the rest,
  and a failed `page.js` falls back to the complete static page.
- The App Store badge is Apple's official artwork, untouched.
- v6 is light only (`color-scheme: light`); the secondary pages follow the system.
- Every phone is the one `.phone` component sized by `--pw`; screens are cut by their
  container, except the last one on lime, which stands whole.

## How we work

- Goran (designer) reviews every change in the browser before it is pushed; give him
  one step at a time when he has to do something himself, and wait for "done".
- Local preview: `python3 -m http.server 4173` from this folder.
- Croatian or English in chat, whichever he uses. The pages stay in English.
