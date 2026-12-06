# Hero QC photo — requirement

## Enhanced prompt

Thay caption `[Photo: DYNEX QC inspector checking products at a partner factory]` bằng ảnh generate: inspector QC tại nhà máy đối tác, tông navy/cam, không chữ/logo. Giữ khung phải hero (420×400, radius 16px, cover).

## Scope

### In

1. Ảnh `site/images/brand/dynex-qc-inspector.jpg` (public qua symlink `images`).
2. `customerHeroHtml` dùng `<img alt="DYNEX QC inspector checking products at a partner factory">`.
3. CSS `.dynex-hero__ph` bỏ nét đứt, `object-fit: cover`.
4. Unit + CONTEXT. typecheck + test.

### Out

- Đổi header/nút. Browser.

## Acceptance

- [x] Home hero phải là ảnh QC, không còn caption `[Photo:`.
- [x] File ảnh tồn tại dưới `site/images/brand/`.
- [x] typecheck + test xanh.
