---
name: dynex-browser-qc
description: >-
  Token-cheap browser smoke for dynex-app via Cursor IDE browser MCP. Use when
  the user says «nhìn UI», browser verify, or reports a runtime overlay on
  localhost:3456. Prefer one navigate + one snapshot line; no pixel dumps.
---

# dynex-browser-qc

Browser chỉ khi user nhờ verify UI / runtime overlay. Mặc định vẫn dùng `dynex-qc` (tsc + unit).

## Tool

Namespace MCP: `cursor-ide-browser` (built-in Cursor — không cần `npx skills add`).

## Smoke (rẻ)

1. `browser_tabs` list — reuse tab nếu đã mở `localhost:3456`.
2. `browser_navigate` → `http://localhost:3456{route}` (background, không `position` trừ khi user muốn thấy UI).
3. `browser_lock` → `browser_snapshot` (accessibility YAML).
4. Báo **1–3 dòng**: route + title/h1 hoặc error overlay text. Không dán snapshot dài, không screenshot trừ khi user xin ảnh.
5. `browser_lock` unlock khi xong.

## Checklist 5 routes

`/`, `/about/`, `/services/`, `/contact/`, `/thank-you/`. Mỗi route: 200 + không overlay `Runtime SyntaxError` / `Unhandled Runtime Error`.

## Cấm

- Loop login / click lung tung.
- Full-page screenshot mặc định.
- CDP dump HTML cả trang.
- Chạy browser cho mọi PR — chỉ khi user «nhìn UI» hoặc báo lỗi runtime trên browser.
