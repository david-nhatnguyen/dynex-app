# Errors

User corrections and repeated mistakes. Promote high-recurrence items into rules/skills.

### ERR-20261210-01
- Pattern-Key: hash-scroll-interval-thrash
- Summary: Cross-page `/#section` (About/Services → Products) nhảy dựt — script không chạy (safeInline `<`→`\\u003c` phá `y<0`) + typo `return p==="/");`.
- Priority: high
- Status: fixed
- Area: lib/dynex-hash-scroll.ts
- Related Files: lib/dynex-hash-scroll.ts, components/PageFrame.tsx, CONTEXT.md
- Recurrence-Count: 4
- Last-Seen: 2026-12-10
- Fix: không dùng `<` trong inline hash-scroll (dùng `y>0?y:0`); sửa `onHome`; stash+assign `/` + một smooth land; test parse sau safeInline.

<!--
### ERR-YYYYMMDD-XX
- Pattern-Key:
- Summary:
- Priority:
- Status: pending|fixed|promoted
- Area:
- Related Files:
- Recurrence-Count: 1
- Last-Seen: YYYY-MM-DD
-->
