# DYNEX

The DYNEX website: plain HTML + CSS in `web/`, styled with the original template's CSS and filled with the customer's content (English and Vietnamese). Vercel serves `web/` as static files; the only server code is the quote form handler in `api/rfq.mjs`.

## Local

```bash
pnpm install
pnpm dev              # serves web/ on http://localhost:3456
```

The local server does not run `api/rfq.mjs`, so sending the quote form only works on Vercel (or with `vercel dev`).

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

## Quote form

`/contact/` posts to `/api/rfq`. The function checks the required fields, skips bots (hidden `company_website` field), writes the request to the Vercel runtime log as a line starting with `RFQ`, and sends the visitor to `/thank-you/`. It does not send email yet; connect an email service in `api/rfq.mjs` for that. Vercel limits a request to 4.5 MB, so larger drawings have to come by email.

## Vercel

`vercel.json` sets everything: no framework, output directory `web`, and a build command that only checks `web/index.html` exists. Install command: `pnpm install`. No environment variables are needed.

Client URL after the domain is connected: https://www.dynex.vn
