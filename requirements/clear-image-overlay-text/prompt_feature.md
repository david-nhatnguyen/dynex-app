# Clear blue text on images — requirement

Labels such as FDM, SLS, MJF, SLA sit inside `<a class="u-anchor-overlay">` stretched over the photo. Hubs CSS sets that text to `color: transparent`. The brand overlay then paints `a.u-anchor-overlay` and `main a` blue, so the label shows on the picture.

## Fix at the shared render, every page

1. In `loadDocument`, after copy and before home-only transforms, empty every `u-anchor-overlay`. Keep the link. If there is no `aria-label`, copy the removed text into one.
2. Brand CSS must not set color on `.u-anchor-overlay`. Exclude it from the content-link blue rules. Do not add a new component.
3. Titles under the photo (`.title`, Learn more) stay.
4. Remove every `trustpilot-container` and `trustpilot-widget`. The Trustpilot script is already dropped, so the fallback word “Trustpilot” is painted blue on the hero photo. The photo stays.

## Done when

- Logistics body has `class="u-anchor-overlay"…></a>` and still has `<div class="title">FDM</div>`.
- Brand CSS has no `a.u-anchor-overlay` blue rule and the link rules use `:not(.u-anchor-overlay)`.
- `pnpm typecheck` and the related unit tests pass.
