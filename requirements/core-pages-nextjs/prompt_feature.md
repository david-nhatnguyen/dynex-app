# Core pages → Next.js (Dynex) — requirement

## Enhanced prompt

Audit + hoàn tất chuyển site Dynex sang Next.js App Router. **Chỉ giữ 5 surface public** (style/CSS/content giữ nguyên; không redesign):

| User note | Route | Kind | Ghi chú |
| --- | --- | --- | --- |
| home | `/` | home | `app/page.tsx` → `DynexPage` / `composeDynexDocument` |
| about | `/about/` | about | dedicated route |
| context | `/contact/` | contact | **context = contact**; alias `/context/` → redirect |
| services | `/services/` | services | list 4 services; không deep slug |
| thanksyou | `/thank-you/` | thankyou | alias `/thankyou/` → redirect |

Mục tiêu phụ: agent skills lean (coding Next/SEO + QC rẻ token) để planning + code lần sau không cần nhắc lại.

## Hiện trạng (đã phân tích)

- Stack: Next 15 App Router, `pnpm dev` → `:3456`.
- **5 pages đã wire Next.js** qua `lib/dynex-page.tsx` + `composeDynexDocument` + `PageFrame` (shell CSS từ `site/index.html`).
- Catch-all `app/[...slug]` → `notFound()` (không serve HTML Hubs).
- Sitemap/robots chỉ core set. RFQ success → `/thank-you/`.
- Skills đã có: `dynex-app`, `dynex-qc`, `dynex-next-seo`, `vercel-react-best-practices`, `seo-in-nextjs`, `vercel-composition-patterns`.
- Giữ `app/quality/sample-qc-report` (PDF asset, link từ home) — **không** phải marketing page.
- Cần: sync skills vào `.agents/skills/`, skill coding lean, dọn config tracing thừa, QC `tsc` + unit, cập nhật CONTEXT.

## Scope

### In

1. Xác nhận 5 routes + alias; metadata SEO đủ (title, description, canonical, OG).
2. Whitelist: slug ngoài list → 404.
3. Không đổi copy/CSS/nội dung Dynex hiện có — chỉ architecture Next.
4. Xóa / không serve page marketing thừa ngoài whitelist.
5. Agent skills: coding Next/SEO lean + QC (tsc + unit, không browser mặc định).
6. Unit test whitelist / thankyou / reject hubs slug.

### Out

- Redesign visual / đổi content.
- Products / careers / legal / service detail.
- Browser / screenshot / E2E.
- Login / checkout.

## Skills (kéo / tạo)

| Skill | Path | Vai trò |
| --- | --- | --- |
| vercel-react-best-practices | `.agents/skills/` | Perf React/Next |
| vercel-composition-patterns | `.agents/skills/` | Composition |
| seo-in-nextjs | `.agents/skills/` | Metadata, sitemap, robots, JSON-LD |
| dynex-next-seo | `.agents/skills/dynex-next-seo/` | SEO tối thiểu 5 pages |
| dynex-next-coding | `.cursor/skills/dynex-next-coding/` | Planning + code lean clone→Next |
| dynex-app | `.cursor/skills/dynex-app/` | UI locked Dynex |
| dynex-qc | `.cursor/skills/dynex-qc/` | QC rẻ: tsc + unit |

## Implementation contract

1. Routes giữ nguyên: home/about/services/contact/thank-you + aliases context/thankyou.
2. Render: `DynexPage` → `composeDynexDocument` → `PageFrame`. Không `loadDocument` Hubs.
3. `app/sitemap.ts` chỉ `CORE_BARE_PATHS`.
4. `next.config.ts`: bỏ tracing `site/**/index.html` cho catch-all (site chỉ còn shell).
5. Tests xanh: `content/resolve-page.test.ts` (+ tests hiện có).
6. Verify: `pnpm typecheck` + `pnpm test`. Không browser trừ «nhìn UI».

## Acceptance

- [x] 5 URL trả Dynex document (không Hubs copy).
- [x] `/blog/`, `/cnc-machining/`, … → 404.
- [x] `/context/` → `/contact/`; `/thankyou/` → `/thank-you/`.
- [x] Sitemap ≤ core set.
- [x] Skills sync + `dynex-next-coding` lean.
- [x] `next.config` tracing gọn.
- [x] Unit test + tsc xanh.
- [x] CONTEXT + skills cập nhật sau ship.

## Prompt kích hoạt code (copy-paste)

```
Implement requirements/core-pages-nextjs/prompt_feature.md end-to-end.
Confirm 5 pages already on DynexPage; keep style/CSS/content 100%.
Sync SEO/perf skills; add dynex-next-coding lean; tighten next.config tracing.
Run pnpm typecheck + pnpm test. No browser. Update CONTEXT.md + dynex skills.
```
