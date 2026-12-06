# Customer footer — requirement

The live footer is still the Hubs menu: five columns, social icons, newsletter (“Ask DYNEX for a quote”), and blue links. The customer footer is a short navy bar.

## Keep

The page still ends in one `<footer>`. Do not edit `site/**/index.html`. Replace that footer in `loadDocument` so every page gets the same bar.

## Remove

Newsletter, social icons, language flags, extra columns (second About, Quality, guides, product categories).

## Content (customer labels)

- Logo DYNE + mark, tagline **Trusted Connection**
- **Services:** Sourcing & QA, Logistic Services, Product Design, OEM & ODM → the four `/services/{slug}/` paths
- **Company:** About Us → `/about/`, Products → `/#products`, Contact → `/contact/`
- **Contact:** address and phone from `company` in `content/dynex.ts`, `sales@dynex.vn`
- Line: `© 2026 DYNEX · www.dynex.vn`

## Color

Navy background. Column titles cream. Links `#BFCBDA`, hover white. Copyright `#8C9AAD` above a `#22364F` rule. Footer links must not take the content-link blue (`main a`).

## Done when

Home HTML has `footer.dynex-foot`, the four service labels, and no newsletter or “Sign me up”. `pnpm typecheck` and the footer unit checks pass.
