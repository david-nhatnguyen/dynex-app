# Restore original structure — color only — requirement

## Enhanced prompt

User chốt: **giữ structure/content page gốc** (Hubs mirror `site/{slug}/index.html`). **Chỉ đổi mã màu** theo palette khách (`not_commit/customer-style/.../css/style.css`). Không render HTML/CSS customer-style làm page content.

Sai lệch cần sửa: bước `match-customer-visual` đã đổi core pages sang `site/dynex/*.html` → thay structure/content. Phải revert.

### Expect

| Layer | Source |
| --- | --- |
| DOM / sections / copy / CSS shell | `site/index.html`, `site/about/…`, `site/services/…`, `site/contact/…`, `site/thank-you/…` |
| Mã màu | Overlay `lib/dynex-brand-colors.ts` + SoT `content/dynex.ts` `theme` / `brandTriad` (Orange/Blue/Black = navy) |
| Logo | `applyDynexLogo` → `/images/brand/logo.svg` (không đổi layout) |

Customer HTML (`site/dynex/`, `not_commit/customer-style/`) = **palette / logo reference only**, không phải render source.

## Scope

### In

1. `DynexPage` → `loadDocument(pageFile(bare))` (không `customer: true`, không `customerPageFile`).
2. `loadDocument` mặc định: inject brand-colors + `applyDynexCopy` + `applyDynexLogo` + `hydrateLazyAssets`. Có thể giữ/gỡ nhánh `customer` dead code.
3. `next.config.ts` tracing → `site/**/index.html` (không `site/dynex/*`).
4. Unit: assert home doc = hubs shell + `dynex-brand-colors`; bỏ assert render customer HTML.
5. CONTEXT + `dynex-app` skill + `docs/ui-ux-skills-context.md`: structure gốc + color overlay.
6. `pnpm typecheck` + `pnpm test`.

### Out

- Đổi markup `site/**/index.html`.
- Thay sections/copy bằng customer HTML.
- Browser / screenshot (trừ «nhìn UI»).

## Acceptance

- [x] Core pages load `site/{slug}/index.html` (Hubs DOM).
- [ ] Styles chứa `id="dynex-brand-colors"`; không inline `dynex-customer-css` trên core path.
- [x] Palette SoT vẫn khớp hex khách.
- [x] `pnpm typecheck` + `pnpm test` xanh.
- [x] CONTEXT/skill: color-only trên shell gốc.
