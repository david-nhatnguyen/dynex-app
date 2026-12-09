# Heals

Verified runtime fixes from `self-healing`. Search by Pattern-Key before filing a duplicate; bump Recurrence-Count on match.

### HEAL-20261210-01
- Pattern-Key: inline-script-safeinline-lt
- Summary: PageFrame `safeInline` replaces `<` with `\\u003c`; `y<0` in dynex-hash-scroll became SyntaxError so the whole IIFE never ran — nav fell through to raw `/#products` thrash.
- Status: verified
- Trigger: Browser About → Services → Products; scrollRestoration stayed `auto`; `new Function(script)` failed after safeInline.
- Active-Context: dynex-hash-scroll click intercept + land
- Related Files: lib/dynex-hash-scroll.ts, components/PageFrame.tsx, lib/dynex-hash-scroll.test.ts
- Recurrence-Count: 1
- Last-Seen: 2026-12-10
- Proof: About→Services→Products lands `#products` delta≤2px, productsTop≈94, 0 scroll reversals; test asserts no `<` + parse after safeInline.

<!--
### HEAL-YYYYMMDD-XX
- Pattern-Key:
- Summary:
- Status: verified|pending-verify|abandoned
- Trigger:
- Active-Context:
- Related Files:
- Recurrence-Count: 1
- Last-Seen: YYYY-MM-DD
-->
