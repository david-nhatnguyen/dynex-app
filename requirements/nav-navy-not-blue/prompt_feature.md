# Nav navy, not link-blue — requirement

## Enhanced prompt

Menu home đang xanh vì `PageFrame` bọc body trong `<main>` và overlay `main a { color: blue !important }` thắng `.dynex-site__nav a`. Ảnh khách: chữ menu navy `#0E1B2C`.

## Scope

### In

1. Class `dynex-site__navlink` trên 6 link menu.
2. Overlay blue loại `.dynex-site__navlink` và `.dynex-site__logo`.
3. Logo + nav giữ `#0E1B2C !important`.
4. Unit + CONTEXT. typecheck + test.

### Out

- Đổi hero/nút cam. Browser.

## Acceptance

- [x] CSS blue có `:not(.dynex-site__navlink)`.
- [x] Header HTML có class đó trên About…Contact.
- [x] typecheck + test xanh.
