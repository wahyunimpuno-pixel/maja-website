# MAJA Corporate Website

**Tagline:** Connecting Resources. Enabling Opportunities.  
**Design Direction:** Modern Supply Chain Technology  
**Languages:** Bahasa Indonesia (`id`), English (`en`), Simplified Chinese (`zh`)  
**Direct Business Phone / WhatsApp:** `+62 855-7320-054` (`https://wa.me/628557320054`)  
**Live Website:** `https://wahyunimpuno-pixel.github.io/maja-website/`

## Structure

- `index.html` — Semantic HTML5 corporate website covering all 9 Blueprint sections with `hreflang` SEO, Open Graph, and JSON-LD `Organization` schema.
- `css/styles.css` — MAJA design system (`#071426`, `#0B1F38`, `#2878FF`, `#FFFFFF`, `#F3F5F8`, `#AAB7C8`), `Space Grotesk` + `Inter`, button sheen/ripple animations, card hover elevation/gleam, skeleton shimmer loader, scroll reveal, hero parallax, and `prefers-reduced-motion` support.
- `js/i18n.js` — Corporate config (`MAJA_CONFIG`) and complete trilingual UI localization (`MAJA_I18N`).
- `js/cms-data.js` — Localized CMS store (3 editorial desks, 4 services, 5 industries, 9 conceptual supply network nodes, and **12 original long-form articles** in ID, EN, and 中文).
- `js/app.js` — Interactive controller for localization, skeleton shimmer loading, supply network SVG map, article reader modal, and Buyer/Supplier inquiry forms generating prefilled WhatsApp `628557320054` messages.
- `data/cms-schema.json` — Ready-to-use Webflow CMS collection schema for `Articles`, `Services`, `Industries`, and `Authors`.
- `assets/` — 6 bespoke generated supply chain images (optimized `.jpg`, `.webp`, and compact `thumb-*.jpg`).
- `sitemap.xml` & `robots.txt` — Multilingual SEO templates (replace `https://example.com` with your production domain).

## Corporate Legal Identity

- **NIB:** `2212260057331` (configured in `js/i18n.js` under `MAJA_CONFIG.nib` and in `index.html` JSON-LD schema; automatically rendered across **About / Legal Identity**, **Contact**, and **Footer**).
