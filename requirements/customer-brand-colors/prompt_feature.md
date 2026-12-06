# Customer brand colors → clone shell — requirement

## Enhanced prompt

Áp **mã màu khách** từ `not_commit/customer-style/dynex-website 3/css/style.css` lên 5 public Next pages. **Tuyệt đối không** đổi structure/DOM/markup page — chỉ layer màu (CSS overlay + token SoT).

### Palette khách (`:root`)

| Token | Hex |
| --- | --- |
| navy | `#0E1B2C` |
| navy2 | `#17293F` |
| orange | `#F26B1D` |
| orange2 | `#F58A4B` |
| blue | `#2F80C8` |
| blue2 | `#1F5F99` |
| bg | `#F6F5F1` |
| bg2 | `#ECEAE3` |
| ink2 | `#46505E` |
| muted | `#5E6877` |
| line | `#DCD9D0` |
| rust | `#B8480C` |
| on-dark (text) | `#BFCBDA` |
| rule-dark | `#22364F` |

### Hiện trạng

- Public render: `loadDocument` + `PageFrame` (Hubs HTML/CSS shell).
- `content/dynex.ts` `theme` mới có cream/navy/orange/blue/photo — thiếu full token khách.
- Hubs shell: header `#000`, link `#0071E3`, layout `themeColor #000000`.

## Scope

### In

1. Mở rộng `theme` SoT = full palette khách (normalize lowercase hex).
2. `lib/dynex-brand-colors.ts`: CSS overlay (variables + override chrome: navbar, CTA, body/footer, link accent) — **không** sửa HTML structure.
3. Inject overlay vào cuối `styles` trong `loadDocument` (mọi core page).
4. `app/layout.tsx` `themeColor` → navy.
5. Unit test hex SoT khớp palette khách; tsc xanh.
6. Cập nhật CONTEXT + `dynex-app` skill.

### Out

- Đổi layout/DOM/sections/copy.
- Bật lại `composeDynexDocument` mockup.
- Browser / screenshot (trừ «nhìn UI»).

## Acceptance

- [x] Theme SoT đủ token khách.
- [x] Overlay inject trên mọi `loadDocument` page; DOM body không đổi vì màu.
- [x] Không sửa structure `site/**/index.html` markup.
- [x] `pnpm typecheck` + `pnpm test` xanh.
- [x] CONTEXT/skill ghi palette đã chốt.
