---
name: dynex-next-seo
description: >-
  Minimal Next.js App Router SEO for dynex-app core pages. Use when adding or
  editing page metadata, sitemap, robots, or JSON-LD for Dynex.
---

# dynex-next-seo

Áp cho home, about, services, bốn trang `/services/{slug}/`, contact, thank-you, partner-network.

## Rules

- Mỗi `page.tsx`: `metadata` hoặc `generateMetadata` với `title.absolute` hoặc template, `description`, `alternates.canonical`, `openGraph.url`.
- `app/sitemap.ts` chỉ liệt kê core URLs (không walk `site/`).
- `app/robots.ts`: allow `/`, trỏ sitemap.
- JSON-LD Organization giữ ở `layout` / `JsonLd`; đừng nhân bản Protolabs social.
- Prefer static metadata khi copy cố định; không fetch SEO data thừa.

## Ref

Chi tiết generic: `~/.agents/skills/seo-in-nextjs/`. Perf: `vercel-react-best-practices`.
