# Match customer visual (colors + text style) — requirement

## Enhanced prompt

So sánh Next (`:3456`) với expect khách (`http://127.0.0.1:5500/not_commit/customer-style/dynex-website%203/index.html`).

**Kết luận phân tích:** Overlay màu lên HTML Hubs **không thể** đặt màu đúng như khách (header cream / hero navy / cards / motto orange / typography Montserrat+Inter). Cần **render HTML + CSS khách** cho 5 core pages, giữ Next routes / SEO / aliases.

| Route | Customer file |
| --- | --- |
| `/` | `index.html` |
| `/about/` | `about.html` |
| `/services/` | `services.html` |
| `/contact/` | `contact.html` |
| `/thank-you/` | `thank-you.html` |

Assets: copy `css/`, `js/`, `images/` → `site/dynex/` (public via symlink hoặc rewrite path `/dynex/...`).

## Scope

### In

1. Materialize `site/dynex/` từ customer-style (html + css + js + images/logo).
2. Rewrite asset/href paths trong HTML khách → `/dynex/...` + Next routes (`about.html`→`/about/`…).
3. `loadDocument` / `DynexPage` đọc file khách theo kind (không hubs mirror cho 5 pages).
4. Bỏ phụ thuộc hubs brand overlay cho pages khách (CSS khách đã đủ). Giữ hydrate logo nếu cần.
5. Unit: file tồn tại + path rewrite; tsc + test.
6. CONTEXT/skill: render source = customer HTML.

### Out

- Giữ Hubs DOM rồi “đoán” placement màu.
- Browser dài / screenshot trừ «nhìn UI».

## Acceptance

- [x] 5 pages load HTML/CSS khách.
- [x] Header cream, hero navy, CTA orange, blue chỉ link — theo `style.css` khách.
- [x] Text/typography từ CSS khách (Montserrat/Inter).
- [x] QC tsc + unit; CONTEXT cập nhật.
