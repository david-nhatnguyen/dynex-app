# Customer hero section (home only) — requirement

## Enhanced prompt

Đổi **một phần trước**: section **Hero** trang home theo mock khách (`not_commit/customer-style/.../index.html` + screenshot user). Các section khác giữ Hubs shell. Generate **1 ảnh** hero QC (thay placeholder dashed).

### Expect (hero)

- Navy bg `#0E1B2C`, cream text `#F6F5F1`
- Eyebrow orange2: `Sourcing · Quality · Logistics · Design`
- H1 Montserrat 800 trắng: trusted sourcing & manufacturing partner…
- Sub on-dark `#BFCBDA`
- Primary CTA orange + navy text `Request a Quote` → `/contact/`
- Ghost CTA `Explore Services` → `#services` (anchor; services section chưa đổi → tạm `#manufacturing-capabilities` hoặc giữ `#services` cho lần sau)
- Cột phải: ảnh generate QC inspector (object-fit cover), không còn text placeholder
- Stats bar dưới hero: factories / years / categories / contact từ `content/dynex.ts` `company.stats`

### Hiện trạng

- Home = `site/index.html` Hubs `cnc-hero` (ảnh CNC + Trustpilot).
- Palette overlay đã có; chưa có markup hero khách.

## Scope

### In

1. Plug-in `applyCustomerHero(body)`: thay block `cnc-hero` (+ `hero-toggle.js`) bằng markup hero khách (scoped class `dynex-hero`).
2. `customerHeroCss()` — CSS scoped từ `style.css` khách (hero/stats/btn/eyebrow) + font Montserrat/Inter link; inject chỉ khi home.
3. Ảnh: `site/images/brand/hero-qc-inspector.jpg` (+ public) từ GenerateImage.
4. Wire trong `loadDocument` khi `pageFile([])` / home path.
5. Unit test: home có `dynex-hero` + img brand; không còn `cnc-hero`; about không đổi.
6. CONTEXT/skill: hero home = customer section; phần còn lại vẫn Hubs + color overlay.
7. `pnpm typecheck` + `pnpm test`.

### Out

- Đổi header / services / products / footer sang customer (lần sau).
- Sửa hàng loạt `site/index.html` markup (chỉ transform runtime).
- Browser trừ «nhìn UI».

## Acceptance

- [x] Home hero = layout + copy + màu khách; ảnh QC local.
- [x] Không còn Trustpilot/stickers CNC hero.
- [x] Pages khác không nhận hero customer.
- [x] typecheck + test xanh; CONTEXT/skill cập nhật.
