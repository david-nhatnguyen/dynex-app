# DYNEX

The DYNEX website: plain HTML + CSS in `web/`, styled with the original template's CSS and filled with the customer's content (English and Vietnamese). Vercel serves `web/` as static files; the only server code is the (currently unused) quote form handler in `api/rfq.mjs`.

## Local

```bash
pnpm install
pnpm dev              # serves web/ on http://localhost:3456
```

## Change the site

Pages are generated; edit the generator, not the files in `web/`.

```bash
pnpm build:static     # regenerate web/ from scripts/phase2-build.py (needs Python 3 + Pillow)
pnpm build:theme      # regenerate the optional DYNEX colour theme from the template CSS
pnpm test             # SEO, headings, alt text, links, JSON-LD, sitemap
pnpm test:visual      # headless Chrome screenshots at 1440/768/390 into tests/visual/out/
```

- Page text, sections and meta: `scripts/phase2-build.py`
- Hand-written CSS and JS: `scripts/web-src/dynex.css`, `scripts/web-src/main.js`
- Photos (Unsplash, see `CREDITS.md`): `scripts/web-src/photos/`
- Favicon, app icon and template icons: `scripts/web-src/brand/`

Commit the regenerated `web/` together with the source change: Vercel deploys `web/` as it is.

Colours: the site uses the template colours. A "DYNEX colors" switch in the top bar (and in the mobile menu) turns on an Orange / Blue / Black theme taken from the logo, so the two can be compared; the choice is remembered, and `?theme=brand` or `?theme=template` in a link sets it. The theme is generated from the template's own rules (`scripts/build-theme-css.mjs` → `scripts/web-src/dynex-theme.css`), so the template CSS itself is not edited.

## Contact and quote form

`/contact/` shows phone, email and office only: the quote form was removed at the customer's request (screen recording of 2026-12-24). Phone, email and WeChat come from `COMPANY` in `scripts/phase2-build.py`; the WeChat line appears once `"wechat"` is filled in.

`api/rfq.mjs` (logs a request to the Vercel runtime log) and `/thank-you/` are kept in case the form comes back, but no page links to them.

## Vercel

`vercel.json` sets everything: no framework, output directory `web`, and a build command that only checks `web/index.html` exists. Install command: `pnpm install`. No environment variables are needed.

Client URL after the domain is connected: https://www.dynex.vn
