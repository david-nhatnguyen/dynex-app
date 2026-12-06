# Customer logo + header color harmony — requirement

## Enhanced prompt

1. Thay logo Protolabs → logo khách (`not_commit/customer-style/dynex-website 3/images/logo.svg`).
2. Phân tích / chỉnh header cho **hài hòa**: không biến cả header thành xanh; blue đúng 100% palette khách và **chỉ** dùng đúng chỗ.

### Phân tích header (khách CSS)

| Surface | Màu khách | Không được |
| --- | --- | --- |
| Header bar | cream `--bg` `#F6F5F1` | Blue / navy fill cả bar |
| Nav text | navy `--navy` `#0E1B2C` | Blue text toàn nav |
| Nav hover | orange underline `#F26B1D` | |
| CTA Get quote | orange bg + navy text | Blue button |
| Logo | `logo.svg` (DYNE + mark blue/orange) | `pl_logo_white.svg` |
| Blue `#2F80C8` | **chỉ** link nội dung / accent phụ | Không sơn header |

**Bug hiện tại:** overlay `a { color: blue !important }` nhuộm link navbar → header nhìn “toàn xanh”; logo white SVG trên cream gần như mất / lệch brand.

## Scope

### In

1. Copy logo (+ favicon) vào `site/images/brand/`.
2. `applyDynexLogo` trong `loadDocument`: thay block SVG logo navbar/footer → `<img src="/images/brand/logo.svg">`.
3. Sửa `dynex-brand-colors`: bỏ blue toàn cục trên `a`; nav = navy; blue chỉ content links; header = cream chắc chắn.
4. Unit test logo path + CSS không set `.h3d-navbar a` thành blue.
5. CONTEXT + skill.

### Out

- Đổi DOM structure sections.
- Redesign mockup frame.
- Browser trừ «nhìn UI».

## Acceptance

- [x] Logo DYNEX khách trên header/footer.
- [x] Header cream + nav navy; blue không phủ header.
- [x] Blue content links = `#2F80C8`.
- [x] tsc + unit xanh; CONTEXT cập nhật.
