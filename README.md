# JKEXAM · Study Design (current build, 23 Dec 2026)

Open `index.html` in this folder. It is the current build, identical to the
shown JKEXAM redesign (md5 `27560934cf3e8eea8bd408a8c1aa8a3f`, 1,170,558 bytes).

## What is in this pack
- `index.html` · the complete site in one file (inline CSS + JS). Open this.
- `src/styles.css` · extracted 1:1 from the `<style>` block of this same
  `index.html` for developers splitting it into a codebase.
- `src/app.js` · extracted 1:1 from the main `<script>` block at the end of
  `<body>` in this same `index.html` (the two tiny theme/member bootstrap
  scripts stay in the HTML head/body).
- `assets/` · logo.png + the four carousel images the page references.
- `claude/*.dc.html` · board index mapping each screen to its region in
  `index.html`.

## Latest design decisions in this build
- Desktop (above 1024px): every page stretches full width like Study, one
  scheme for all routes: `--page-gutter: 28px`, no centred max-width cap.
  Hero banners, sections, grids, footer content and the nav pill share the
  same 28px left/right edges on Home, Courses, Study and every other page.
- Mobile: no footer at all, not even a tiny legal line. Privacy / Terms /
  Refund live in the mobile Profile page. Desktop keeps the full footer.
- Mobile top bar has no Log in; the bottom-bar Profile icon opens login for
  guests and the Profile menu when logged in.
- Login is Google + Apple + email/password. Join Class demo code: JK2026.

If the desktop pages look centred with wide empty margins, you are opening
an older copy of `index.html`; use the one in this pack.
- Select exam sheet (mobile + desktop): "Clear selection" is always
  visible at the bottom of the sheet, beside Browse all exams.
- Notifications panel: All / Alerts / JKEXAM / Activity filters sit
  on one line on desktop (and phone).
