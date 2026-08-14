# Alex Rivera — Portfolio Website

Production-ready, multi-page personal portfolio built with semantic HTML5,
WCAG 2.2 AA accessibility, and full on-page SEO. No build step required —
open `index.html` in a browser or deploy the folder as-is to any static host.

## Folder Structure

```
portfolio/
├── index.html          Home
├── about.html           About
├── projects.html        Projects (case studies)
├── skills.html           Skills (with accessible progress meters)
├── resume.html            Resume (experience timeline + PDF download)
├── contact.html            Contact (accessible form)
├── robots.txt
├── sitemap.xml
├── css/
│   └── style.css        Single stylesheet, mobile-first, design tokens
├── js/
│   └── main.js           Mobile nav toggle + form validation (progressive enhancement)
├── images/
│   ├── favicon.svg      (included — real, lightweight SVG icon)
│   └── README.txt        Notes on production image assets to add
└── assets/
    └── (add alex-rivera-resume.pdf here for the Resume page download link)
```

**Before deploying:** replace `https://www.alexrivera.dev/` in all canonical/OG/Twitter
tags and `sitemap.xml` with your real domain, add real photos per `images/README.txt`,
and add a `favicon-32.png` / `apple-touch-icon.png` for broader icon support.

---

## Accessibility Checklist (WCAG 2.2 AA)

- [x] **Skip-to-content link** on every page, first focusable element, visible on focus
- [x] **Landmark regions**: `<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>` used correctly and uniquely labeled where more than one instance exists (`aria-label="Primary"` vs `"Footer"`)
- [x] **Single, logical heading hierarchy** per page: one `<h1>`, followed by properly nested `<h2>`–`<h3>` (verified per page, no skipped levels)
- [x] **Keyboard accessibility**: all interactive elements (nav links, mobile menu toggle, form fields, buttons) are natively focusable elements — no `<div>`-as-button anti-patterns
- [x] **Visible focus indicators**: custom 3px outline with offset on every focusable element via `:focus-visible`, exceeding the WCAG 2.2 SC 2.4.11 minimum area
- [x] **Color contrast**: all text/background pairs verified ≥4.5:1 (body text) and ≥3:1 (large text/UI components); tokens documented in `css/style.css`
- [x] **Accessible forms**: every input has a associated `<label for>`, `aria-required`, `aria-describedby` linking to hint/error text, and `aria-invalid` state toggling
- [x] **Error identification**: errors announced via `role="alert"` on a per-field basis, plus a page-level `role="status"`/`role="alert"` summary; focus moves to the first invalid field on failed submit
- [x] **Autocomplete attributes**: `name`, `email` fields use standard `autocomplete` tokens (WCAG 2.2 SC 1.3.5)
- [x] **No reliance on color alone**: required fields marked with both an asterisk *and* the word "required" conveyed to assistive tech via `aria-required`
- [x] **Meaningful alt text** on every content image; decorative icons use `aria-hidden="true"`
- [x] **External link context**: links opening third-party sites include visually-hidden "(opens external site)" text
- [x] **`aria-current="page"`** on the active navigation item, in both header and (implicitly) page structure
- [x] **Accessible progress meters** on the Skills page using `role="progressbar"` with `aria-valuenow/min/max` and `aria-labelledby`
- [x] **`prefers-reduced-motion`** respected — smooth scroll and transitions disabled for users who request it
- [x] **Mobile menu toggle** uses `aria-expanded` and `aria-controls` to communicate state, not just visual change
- [x] **No positive `tabindex`** values anywhere; natural DOM/reading order matches visual order
- [x] **Text resize**: layout uses `rem`/`clamp()` units and reflows correctly up to 200% browser zoom without loss of content or function
- [x] **Fully usable without JavaScript**: HTML5 `required`/`type="email"` provide native validation fallback if `main.js` fails to load

## SEO Checklist

- [x] Unique, descriptive `<title>` per page (50–60 characters)
- [x] Unique `meta name="description"` per page (~150–160 characters)
- [x] `rel="canonical"` on every page pointing to its clean URL
- [x] `meta name="robots" content="index, follow"` explicitly set
- [x] Open Graph tags (`og:type`, `og:title`, `og:description`, `og:url`, `og:image`, `og:site_name`, `og:locale`) on every page
- [x] Twitter Card tags (`summary_large_image`) with title/description/image/alt
- [x] Favicon (SVG + PNG fallback + Apple touch icon references)
- [x] Structured, single-`<h1>`-per-page heading hierarchy for topical clarity
- [x] `robots.txt` present, allowing full crawl and referencing the sitemap
- [x] `sitemap.xml` listing all six pages with priority/changefreq hints
- [x] JSON-LD structured data: `Person` schema on Home, `CollectionPage` on Projects
- [x] Descriptive, keyword-relevant `alt` text doubling as image SEO signal
- [x] Semantic `<article>` wrapping for each project case study (content portability/snippetability)
- [x] Human-readable, hyphen-free-but-descriptive file names (`about.html`, `projects.html`, etc.)

## Semantic HTML Checklist

- [x] `<header>` for site branding + navigation (once per page)
- [x] `<nav aria-label="Primary">` and `<nav aria-label="Footer">` distinctly labeled
- [x] `<main id="main-content">` wraps the unique page content, exactly once per page
- [x] `<section aria-labelledby="...">` for each thematic content block, labeled by its own heading
- [x] `<article>` for self-contained, independently distributable content (project case studies, "How I Work" style content)
- [x] `<aside>` for tangential/complementary content (About page "What I Value", Contact page "Other Ways to Reach Me")
- [x] `<footer>` for site-wide closing content, with its own nested `<nav>`
- [x] `<fieldset>`/`<legend>` grouping related form fields (Your Details / Your Message)
- [x] `<ol>` used for the resume timeline (inherently sequential/chronological) vs `<ul>` for unordered lists (tags, nav)
- [x] No `<div>` or `<span>` used where a semantic element would suffice; `<div>` reserved strictly for layout wrappers with no semantic meaning
- [x] `<time>`-appropriate content (timeline dates) presented as plain readable text since exact machine-readable dates weren't required — swap to `<time datetime="">` if precise dates are added

## Lighthouse Optimization Checklist

**Performance**
- [x] Single external stylesheet, no render-blocking web fonts (system font stack)
- [x] `loading="lazy"` + `decoding="async"` on all below-the-fold images
- [x] `fetchpriority="high"` on the hero LCP image only
- [x] Explicit `width`/`height` on every `<img>` to prevent Cumulative Layout Shift
- [x] Minimal, deferred JavaScript (`defer` attribute, one small file, no frameworks/libraries)
- [x] No unused CSS frameworks — hand-authored, purpose-built stylesheet
- [x] `sticky` header uses CSS only, no scroll-linked JS

**Accessibility:** see checklist above — all items map directly to Lighthouse's axe-core-based audit categories (names/labels, contrast, ARIA validity, focus order).

**SEO:** see checklist above — title, description, canonical, crawlability, and mobile viewport meta are all present.

**Best Practices**
- [x] `viewport` meta tag with `width=device-width, initial-scale=1.0` (no zoom disabling)
- [x] No console errors expected — vanilla JS with defensive `if (element)` checks before use
- [x] HTTPS assumed at deploy (canonical URLs use `https://`)
- [x] No deprecated HTML elements (`<font>`, `<center>`, `<marquee>`, etc.)
- [x] Valid `lang="en"` attribute on `<html>`

**To reach 95+ Performance in production:**
1. Compress and serve `profile-photo.jpg`, `project-*.jpg`, and `og-cover.jpg` as WebP/AVIF (with JPG fallback via `<picture>`), sized to their actual display dimensions.
2. Self-host or inline any custom webfont with `font-display: swap` if you move off the system font stack.
3. Serve over HTTP/2+ with gzip/Brotli compression and cache headers (host-dependent, e.g., Netlify/Vercel/Cloudflare Pages handle this automatically).

---

## Explanation of Every Accessibility Feature

| Feature | WCAG Reference | Why it matters |
|---|---|---|
| Skip link | 2.4.1 Bypass Blocks | Lets keyboard/screen-reader users jump past repeated nav on every page load |
| Landmarks (`header`/`nav`/`main`/`footer`/`aside`) | 1.3.1, 2.4.1 | Screen readers expose these as a navigable landmark list, letting users jump directly to content |
| One `<h1>` + logical nesting | 1.3.1, 2.4.6 | Screen reader users often navigate by heading; skipped levels or duplicate H1s break that mental map |
| Visible focus outline | 2.4.7, 2.4.11 (new in 2.2) | Sighted keyboard users must be able to see where focus is at all times, with sufficient size/contrast |
| Labeled form fields + `aria-describedby` | 1.3.1, 3.3.2, 4.1.2 | Screen readers announce the label and any hint/error text as part of the field's accessible name/description |
| `aria-invalid` + `role="alert"` errors | 3.3.1, 3.3.3, 4.1.3 | Errors are announced immediately and programmatically tied to their field, not just shown visually |
| `autocomplete` attributes | 1.3.5 | Lets browsers/assistive tech auto-fill common fields, reducing cognitive and motor burden |
| Focus moved to first error on submit | 3.3.1 | Keyboard/screen-reader users aren't left stranded after a failed submit with no indication of where to fix input |
| `aria-expanded`/`aria-controls` on nav toggle | 4.1.2 | Communicates the collapsed/expanded state of the mobile menu to assistive tech, not just visually |
| `role="progressbar"` skill meters | 1.1.1, 4.1.2 | Visual bar-chart-style meters have no inherent semantics; this exposes the value/range to screen readers |
| `alt` text on all images | 1.1.1 | Screen reader and non-visual users get equivalent information to sighted users |
| External link indicators | 3.2.5 (best practice) | Warns users before context changes to a new site/tab |
| `prefers-reduced-motion` support | 2.3.3 | Prevents motion-triggered discomfort (vestibular disorders) for users who've opted out at the OS level |
| Functions without JavaScript | 4.1.2 (robustness) | Native HTML validation (`required`, `type="email"`) ensures the form remains usable if JS fails to load |
| Sufficient color contrast | 1.4.3 | Ensures text is readable for users with low vision or color perception differences |
| No positive `tabindex` | 2.4.3 | Preserves a predictable tab order matching the visual/reading order |

---

## Notes for Production Handoff

- Run the HTML through the [W3C Validator](https://validator.w3.org/) after inserting real content/images.
- Run an automated audit (Lighthouse CI or `axe DevTools`) as part of your CI pipeline to catch regressions.
- Manually test with a screen reader (NVDA on Windows, VoiceOver on macOS/iOS) and keyboard-only navigation before each release.
- Replace all placeholder contact details, social links, and the resume PDF with real assets.
