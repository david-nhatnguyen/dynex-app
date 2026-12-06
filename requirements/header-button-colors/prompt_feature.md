# Header menu + button colors — requirement

## Enhanced prompt

Menu bar và button home chưa khớp ảnh khách vì link Hubs / overlay brand ép `a { color: blue !important }`. Khóa màu + hình nút đúng `style.css` khách, đè bằng `!important`.

### Menu (`header.dynex-site`)

- Nền cream `#F6F5F1`, chữ nav `#0E1B2C`, 15px / 600, không gạch chân, không xanh
- EN `#0E1B2C` 800, VI `#5E6877` 600
- `Get a Quote`: nền `#F26B1D`, chữ `#0E1B2C`, radius 8px, padding 13px 22px, không border

### Hero buttons

- `Request a Quote`: nền `#F26B1D`, chữ `#0E1B2C`, 16px / 700, padding 16px 28px, radius 8px
- `Explore Services`: nền trong suốt, viền `2px solid #5A6B82`, chữ `#F6F5F1`, weight 600, radius 8px

## Scope

### In

1. `customer-hero-css.ts`: color/background/border/radius `!important` trên nav + 3 nút.
2. Overlay `dynex-brand-colors`: loại `.dynex-hero__btn` và `.dynex-site__quote` khỏi rule link xanh.
3. Unit assert CSS chứa các hex + `!important`.
4. typecheck + test. CONTEXT một dòng.

### Out

- Đổi section dưới hero. Browser.

## Acceptance

- [x] Nav không bị xanh; CTA header cam + chữ navy.
- [x] Request a Quote cam/navy; Explore Services ghost viền `#5A6B82` chữ cream.
- [x] typecheck + test xanh.
