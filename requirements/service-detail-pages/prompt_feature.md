# Service detail pages — requirement

Home “Learn more →” on the four capability cards still points at the Hubs pages that were removed from the public whitelist:

| Card | Old href (404) | Restored shell | New path |
|---|---|---|---|
| 01 Sourcing & Quality Assurance | `/cnc-machining/` | `https://www.hubs.com/cnc-machining/` | `/services/sourcing-qa/` |
| 02 Logistic Services | `/3d-printing/` | `https://www.hubs.com/3d-printing/` | `/services/logistics/` |
| 03 Product Design & Improvement | `/sheet-metal-fabrication/` | `https://www.hubs.com/sheet-metal-fabrication/` | `/services/product-design/` |
| 04 OEM & ODM | `/injection-molding/` | `https://www.hubs.com/injection-molding/` | `/services/oem-odm/` |

## Keep

- Full Hubs document: layout, images, CSS, header, footer. Save as `site/services/{slug}/index.html`.
- Render through `DynexPage` / `loadDocument` (same shell as about/services).
- Color overlay `dynexBrandColorsCss` and text swap `applyDynexCopy` only. Copy map already turns “CNC machining” / “3D printing” / “Sheet metal fabrication” / “Injection molding” into the four DYNEX service names.

## Change

- Card overlay link and “Learn more →” href become the new path. Do not point them at `/services/` or the old Hubs slug.
- Whitelist + sitemap include the four paths. Any other slug stays 404.
- Title and description for these four come from `content/dynex.ts` `services` (name + summary), not the Hubs `<title>`.

## Do not

- Rebuild the page in React.
- Swap the shell for `site/dynex/`.
- Add product, careers, or other IA routes.
