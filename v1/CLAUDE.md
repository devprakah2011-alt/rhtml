# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a static multi-page website for **ProsperEdge Financial Services** — a personal financial advisory brand for Ritesh Kumar (NISM-certified financial planner). There is no build system, package manager, or server-side code. All pages open directly in a browser.

## Development

Open any `.html` file directly in a browser. No build step, no local server required (though a simple HTTP server avoids CORS quirks with relative paths):

```
# Python
python -m http.server 8080

# Node (npx)
npx serve .
```

## Architecture

### Pages

9 HTML files: `index.html`, `about.html`, `services.html`, `awards.html`, `blog.html`, `contact.html`, `consultation.html`, `privacy.html`, `terms.html`.

`consultation.html` is not in the main navbar — it is only reachable via CTA buttons. `privacy.html` and `terms.html` are footer-only links and do not include a `.cta-strip`.

### Page Structure

Every HTML page is self-contained with no templating or includes. The navbar, footer, and all scripts are duplicated inline across every file. Changes to shared elements (navbar, footer) must be applied to **all 9 pages manually**.

- Fixed navbar (`#mainNav`)
- Page-specific content sections
- `.cta-strip` gradient banner before the footer (on most pages — absent on `privacy.html`, `terms.html`)
- Footer with contact details and legal links

### Navbar Variants

There are two navbar modes, controlled by CSS classes on `#mainNav`:

- **Inner pages** (`about.html`, `services.html`, etc.): `solid-nav` is baked directly into the `<nav class>` attribute in HTML, so the navbar is always opaque on load.
- **Home page** (`index.html`): the navbar starts with class `scrolled` in HTML; `script.js` adds `solid-nav` on `$(document).ready`. A `hero-nav` (transparent) mode exists in CSS but is currently commented out in `script.js`.

The `scrolled` class (added by JS on scroll > 60 px) adds a subtle shadow on top of `solid-nav`.

### CSS (`style.css`)

Single flat stylesheet organized by section comment headers. Key design tokens in `:root`:

- `--gradient: linear-gradient(135deg, #2d6a9f 0%, #4caf50 100%)` — the primary brand element, used for icons, buttons, gradient text fills, and section backgrounds.
- `--dark: #1a2535`, `--blue: #2d6a9f`, `--green: #4caf50`

**Scroll-triggered card animations**: cards start at `transform: translateY(30px)` and JS adds `.animate-in` to transition them to `translateY(0)`. The selector list in `script.js` (line 52–54) and in CSS (line 1175–1187) must be kept in sync when adding new card types.

**Inner pages** use `.page-hero` (dark gradient banner with breadcrumb) instead of `.hero-section`.

**Policy pages** (`privacy.html`, `terms.html`) use `.policy-section` + `.policy-box` layout.

### JavaScript (`script.js`)

jQuery-based, runs on `$(document).ready`. Key behaviors:

- **Navbar**: always applies `solid-nav`; adds `scrolled` on scroll > 60 px.
- **Hero animation**: `[data-aos]` elements on the home page get class `visible` after 300 ms. This is a custom lightweight implementation — **not** the `aos` npm library. Only `index.html` uses `data-aos`.
- **Scroll card animations**: `.animate-in` added with staggered delay (100 ms × `i % 3`) as cards enter viewport.
- **Skill bars**: `data-width` attribute on `.skill-fill` elements drives the animated width (used on `about.html`).
- **Counters**: `.stat-item h3` text is parsed for a numeric value; jQuery `.animate()` counts up to it. The suffix (e.g. `+`, `Cr+`) is preserved by stripping digits to get the suffix string.
- **FAQ accordion**: `.faq-item.open` toggle; clicking a question closes any open item first.
- **Contact form**: UI-only simulation — 1.5 s spinner, then shows `#formSuccess`, resets after 3.5 s. No backend. To integrate, replace the `setTimeout` block with a `fetch` to Formspree/EmailJS.

### Dependencies (CDN only)

- Bootstrap 5.3.2 — grid, navbar collapse, utilities
- Font Awesome 6.5.0 — all icons
- jQuery 3.7.1 — all JS interactions
- Google Fonts: Playfair Display (headings) + DM Sans (body)

### Active-page nav highlighting

Each page manually sets `class="nav-link active-page"` on its own nav item. There is no automation — update the correct `<a>` tag when adding or renaming pages.
