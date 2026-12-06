---
name: dynex-next-coding
description: >-
  Lean Next.js App Router coding for dynex-app (clone → Next, SEO, token-cheap).
  Use when planning or implementing pages, routes, SEO, or RFQ wiring in this repo.
---

# dynex-next-coding

Planning + code **rẻ token**. Code có thể đơn giản; **test + whitelist phải chuẩn**.

## Trước khi code

1. Đọc `CONTEXT.md` + `.cursor/skills/dynex-app/SKILL.md`.
2. Chỉ đụng whitelist: `/`, `/about/`, `/services/`, `/services/{sourcing-qa,logistics,product-design,oem-odm}/`, `/contact/`, `/thank-you/`, `/partner-network/` (+ alias context/thankyou).
3. Reuse `DynexPage` / `loadDocument` / `PageFrame` — HTML nằm trong `site/{slug}/index.html`.
4. Không đổi CSS/DOM clone; không bật lại `composeDynexDocument` mockup trừ khi user yêu cầu redesign.

## Pattern page

```tsx
import { DynexPage, dynexMetadata } from "@/lib/dynex-page";
export const metadata = dynexMetadata("about", ["about"]);
export default function AboutPage() {
  return <DynexPage kind="about" bare={["about"]} />;
}
```

- Alias: `redirect()` only (`/context/`→contact, `/thankyou/`→thank-you).
- Catch-all: `notFound()` — không mirror HTML Hubs.

## SEO (nhẹ)

Skill `dynex-next-seo` + `seo-in-nextjs`. Mỗi page: title absolute, description, canonical, OG url. Sitemap = `CORE_BARE_PATHS` only.

## Perf

Skill `vercel-react-best-practices`: tránh waterfall, tránh barrel nặng, metadata tĩnh khi copy cố định.

## QC sau code

Skill `dynex-qc`: `pnpm typecheck` + `pnpm test`. Không browser trừ user nói «nhìn UI».

## Không làm

Redesign, page ngoài whitelist, login/checkout, E2E/screenshot mặc định, paste log dài.
