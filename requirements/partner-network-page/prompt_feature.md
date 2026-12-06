# Partner network page — requirement

`/partner-network/` is linked from the Hubs shell (nav “our platform”, home and service cards) but the catch-all returns 404. Rebuild it the same way as about and the service pages.

## Approach

- Restore `https://www.hubs.com/partner-network/` to `site/partner-network/index.html`. Keep layout, images, and CSS. Rewrite hubs.com links to local paths. Relink Contentful images that are already on disk.
- Route `app/partner-network/page.tsx` through `DynexPage` / `loadDocument`. That applies the color overlay, DYNEX copy, logo swap, and empty image-overlay labels. Do not swap in the home header or `site/dynex/`.
- Whitelist + sitemap: `["partner-network"]`. Other slugs stay 404.
- `PageKind` gains `partner`. No customer HTML file for this page.

## Done when

- `resolveDynexPage(["partner-network"])` is kind `partner`.
- Loaded document has the Hubs navbar, brand color style, and no Protolabs/Hubs in the title.
- `pnpm typecheck` and `pnpm test` pass.
