# Southeast Asia plant gallery — requirement

The “On the ground in Southeast Asia” carousel still shows Hubs photos and captions: China, Netherlands, Texas, United Kingdom, India, Shenzhen. The heading is already DYNEX. The slides are not.

## Change

In `loadDocument`, rewrite each `content-cards-gallery__slide` whose caption is one of those six. Keep the carousel. Replace:

- the photo (`src` and `data-src`)
- the caption and `alt`
- the fact table under the caption

New set, no people, no logos:

| Old caption | New caption | Image |
|---|---|---|
| 3D printing factory in Netherlands | CNC shop in Binh Duong, Vietnam | `/images/brand/dynex-plant-binh-duong.jpg` |
| 3D printing facility in Texas, US | Injection molding plant in Dong Nai | `/images/brand/dynex-plant-dong-nai.jpg` |
| 3D printing factory in United Kingdom | Sheet metal shop in Ho Chi Minh City | `/images/brand/dynex-plant-hcmc-metal.jpg` |
| CNC machining factory in India | Tooling workshop in Thu Dau Mot | `/images/brand/dynex-plant-thu-dau-mot.jpg` |
| Sheet metal facility in Shenzhen, China | Hardware assembly in Long An | `/images/brand/dynex-plant-long-an.jpg` |
| CNC machining factory in China | Export warehouse in Cat Lai | `/images/brand/dynex-plant-cat-lai.jpg` |

Applies on every page that contains the gallery (home, partner network, sourcing). Do not edit `site/**/index.html`.

## Done when

- Home HTML contains the Binh Duong caption and image, and not “factory in China” or “Netherlands”.
- `pnpm typecheck` and the gallery unit test pass.
