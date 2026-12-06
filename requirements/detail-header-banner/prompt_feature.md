# Detail header and banner — requirement

Detail pages still render the Hubs navbar and the Hubs hero (`cnc-hero` or the dark `section--dark-grey` title block). Home already uses `header.dynex-site` and `section.dynex-hero`.

## Root fix, every page

In `loadDocument`, not only on home:

1. Replace `<header class="h3d-navbar">` with `customerHeaderHtml()`.
2. Inject `customerHeroCss()` and the `dynex-lang` script so EN | VI works on every page.
3. Replace the first banner with the home banner shell (navy, eyebrow, H1, lede, Request a Quote + Explore Services, photo on the right).
   - `cnc-hero`: keep that page’s H1, first paragraph, and hero image.
   - Else the first `section--dark-grey` that contains an `h1` (partner network, services, contact, thank-you). If it has no photo, use `/images/brand/dynex-hero-products.jpg`.
4. Home keeps its own hero, including the stats row. Do not copy the stats row onto detail banners.
5. Drop `hero-toggle.js` on every page. The Hubs hero it targets is gone.

## Done when

- About, a service detail, and partner-network each have `header.dynex-site` and `section.dynex-hero`, and no `h3d-navbar` / `cnc-hero`.
- Service detail H1 is still that service’s name.
- `pnpm typecheck` and the related unit tests pass.
