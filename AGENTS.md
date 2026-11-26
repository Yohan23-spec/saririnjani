# Repository Guide

- This is a dependency-free static site: six root HTML pages share `css/style.css`, `js/data.js`, and `js/main.js`. There are no package manifests, build scripts, or automated checks; preview from a static server (the README suggests VS Code Live Server) and verify affected pages in a browser.
- `js/data.js` must load before `js/main.js` on every page. It supplies the property name, description, address, email, map URL, WhatsApp number/message, and Booking.com URL to `data-*` placeholders.
- Keep `whatsappNumber`, `mapUrl`, and `bookingUrl` unset until official values are available: `main.js` deliberately renders disabled controls instead of creating fake reservation links. Use an international WhatsApp number without `+` (for example, `628123456789`).
- The current site is an explicitly fictional demo. Before publishing, replace all demo copy, prices, locations, images, page metadata, and external Unsplash images—not only the fields in `js/data.js`. Add canonical/Open Graph URLs and a sitemap only after the final domain is known; `robots.txt` intentionally has no sitemap URL yet.
- Store approved property photos in `assets/images/`; use descriptive filenames, WebP/AVIF when available, and accurate `alt` text. Do not publish the current illustrative placeholders as property documentation.
- Headers, navigation, and footers are duplicated in each HTML page. When changing shared navigation or common chrome, update all six pages and retain the correct page’s `aria-current="page"`. Gallery lightbox markup exists only in `gallery.html` and is activated by `[data-lightbox]` in `js/main.js`.
- Preserve the existing Indonesian language (`lang="id"`) and accessibility wiring (skip link, navigation labels, `aria-expanded`, visible focus styles, and reduced-motion support) when editing markup or interactions.
- Follow the scope-control and surgical-change requirements in `CLAUDE.md`.
