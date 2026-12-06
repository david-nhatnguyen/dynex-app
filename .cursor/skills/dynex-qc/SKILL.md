---
name: dynex-qc
description: >-
  Cheap QC for dynex-app. Use after coding or when the user asks to verify,
  test, or QC. Prefer TypeScript check + unit tests; never open a browser
  unless the user says «nhìn UI».
---

# dynex-qc

## Default (rẻ)

1. `pnpm typecheck`.
2. `pnpm test` (hoặc `tsx path/to/*.test.ts` cho file vừa sửa).
3. Báo: pass/fail + 1 dòng path fail. Không dán log dài.

## Hợp đồng route (core pages)

Whitelist public: `/`, `/about/`, `/services/`, `/services/sourcing-qa/`, `/services/logistics/`, `/services/product-design/`, `/services/oem-odm/`, `/contact/`, `/thank-you/`, `/partner-network/`.
Alias: `/context/` → contact, `/thankyou/` → thank-you. Mọi slug Hubs cũ phải 404.

## Cấm mặc định

Browser / screenshot / CDP dump mặc định. Khi user nói «nhìn UI» hoặc báo runtime overlay: skill `dynex-browser-qc` (1 navigate + 1 snapshot ngắn).

## SEO smoke (không browser)

Đọc `dynexMetadata` / `sitemap.ts` / `robots.ts`: đủ title, description, canonical cho mọi path trong `CORE_BARE_PATHS` (gồm 4 trang dịch vụ). Sitemap chỉ `CORE_BARE_PATHS`. Thiếu thì fail QC.

## Coding contract

Reuse `DynexPage` + `loadDocument` (clone HTML). Public body không chứa `dynex-hero` / `frameCss` mockup. Alias redirect OK. Catch-all = 404. Không browser trừ «nhìn UI».
