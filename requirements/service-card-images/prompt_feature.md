# Service card images — requirement

Replace the four home capability photos. Keep the card layout, copy, and Learn more links.

## Images

Studio stills, cream ground `#F4F1EA`, no people, no text, no logo. Subject fully in frame. Files:

| Card | File |
|---|---|
| 01 Sourcing & Quality Assurance | `/images/brand/dynex-service-sourcing.jpg` |
| 02 Logistic Services | `/images/brand/dynex-service-logistics.jpg` |
| 03 Product Design & Improvement | `/images/brand/dynex-service-design.jpg` |
| 04 OEM & ODM | `/images/brand/dynex-service-oem.jpg` |

Swap `src` and `data-src` of the first image in each card at render time. Do not edit `site/index.html`.

Card CSS uses `aspect-ratio: 8.4/5` and `object-position: top`, which clips the subject. Override to `object-position: center` for these cards only.
