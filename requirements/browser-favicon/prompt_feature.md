# Browser icon — requirement

Tab icon is still the Hubs hexagon (`site/images/icons/favicon-*.png`, apple icons, android icon).

Replace it with the DYNEX mark: navy tile `#0E1B2C`, blue stroke `#2F80C8`, orange arrow `#F26B1D`. Square, so the tab does not stretch the 160×150 customer SVG.

## In

- Source: `site/images/brand/favicon.svg`.
- Rasterize over the existing icon paths the layout and manifest already request (16, 32, 96, 120, 152, 180, 192, and the other apple sizes in that folder).
- Add `/favicon.ico` (16 + 32 + 48).
- Metadata lists the SVG first, then the PNGs.
- Manifest `theme_color` and `background_color` = `#0e1b2c`.

## Out

- Header logo, page structure, other brand images.
