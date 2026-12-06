# EN | VI toggle — requirement

## Enhanced prompt

Nút `EN | VI` trên header home phải bấm được và đổi ngôn ngữ, cùng cơ chế khách (`js/main.js`): `data-vi` trên chữ, nhớ `localStorage` key `dynex-lang`. Không tạo route `/vi/` mới.

Phạm vi chữ: header (6 nav + Get a Quote) và hero (eyebrow, h1, sub, 2 nút). Phần Hubs bên dưới chưa có `data-vi` nên giữ EN.

## Scope

### In

1. `data-vi` trên copy header + hero (bản VI lấy từ HTML khách).
2. Nút `button[data-set=en|vi]`, class `on` cho ngôn ngữ đang chọn.
3. Script thật (không nhét `<script>` vào innerHTML): `dynexSetLang`, đọc `?lang=` rồi `localStorage`.
4. CSS nút: VI muted, EN/`.on` navy, cursor pointer.
5. Unit + CONTEXT. typecheck + test.

### Out

- Dịch toàn bộ body Hubs. Browser.

## Acceptance

- [x] Header có `data-set="vi"` và `data-vi="Giới thiệu"`.
- [x] Script home có `dynexSetLang` + key `dynex-lang`.
- [x] typecheck + test xanh.
