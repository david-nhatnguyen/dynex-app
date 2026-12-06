# Restore clone UI 100% — requirement

## Enhanced prompt

Đưa 5 public pages về **UI/CSS/markup clone gốc** (Hubs mirror trong `site/`), render qua Next App Router. **Không** dùng layout Dynex mockup (`composeDynexDocument` / `frameCss`).

| Route | HTML nguồn | Ghi chú |
| --- | --- | --- |
| `/` | `site/index.html` | đã có |
| `/about/` | `site/about/index.html` | fetch hubs `/about/` |
| `/contact/` | `site/contact/index.html` | fetch hubs `/contact/`; alias `/context/` |
| `/services/` | `site/services/index.html` | fetch closest hubs page nếu `/services/` 404 |
| `/thank-you/` | `site/thank-you/index.html` | fetch hoặc clone contact shell; alias `/thankyou/` |

Giữ: `PageFrame` + `loadDocument` + `applyDynexCopy` (brand text). Whitelist route + 404 ngoài list. Không redesign.

## Scope

### In

1. Fetch/localize HTML còn thiếu vào `site/{slug}/index.html`.
2. `DynexPage` / routes → `loadDocument(pageFile(bare))`, metadata từ doc.
3. Bỏ render `composeDynexDocument` trên 5 pages.
4. Catch-all vẫn `notFound()`. Sitemap/SEO core set.
5. Unit + tsc. Cập nhật CONTEXT/skills.

### Out

- Dynex cream/navy mockup UI.
- Browser QC trừ «nhìn UI».
- Restore toàn bộ hubs slug ngoài whitelist.

## Acceptance

- [x] Home visual = mirror `site/index.html` (cùng CSS/DOM shell).
- [x] about/contact/services/thank-you có `site/**/index.html` + loadDocument.
- [x] Không inject `frameCss` / `.dynex-hero` mockup trên public pages.
- [x] `pnpm typecheck` + `pnpm test` xanh.

## Note

- `/services/` hubs 404 → dùng HTML `/quality-assurance/` (cùng CSS shell).
- `/thank-you/` không có trên hubs → shell `contact` + main Thank you.
