# Brand triad Orange / Blue / Black — requirement

## Enhanced prompt

Khách comment: **gam màu chủ đạo là Orange / Blue / Black**.

Phân tích so với `not_commit/customer-style/dynex-website 3/css/style.css` + site clone hiện tại; thể hiện rõ triad trên overlay màu (không đổi DOM structure).

### Phân tích (đã chốt)

| Khách nói | Token CSS khách | Hex | Vai trò |
| --- | --- | --- | --- |
| **Orange** | `--orange` / `--orange2` / `--rust` | `#F26B1D` / `#F58A4B` / `#B8480C` | CTA, accent, eyebrow trên nền tối, border nhấn |
| **Blue** | `--blue` / `--blue2` | `#2F80C8` / `#1F5F99` | Link, secondary accent, border xen kẽ |
| **Black** | `--navy` / `--navy2` (**không** `#000` thuần) | `#0E1B2C` / `#17293F` | Nền tối: hero, footer, `section--black`, chữ chính |

**Supporting (không chủ đạo):** `--bg` cream `#F6F5F1`, `--bg2`, `--ink2`, `--muted`, `--line` — nền sáng / chữ phụ.

**Gap lần trước:** Token đã có trong `theme` + overlay nhẹ, nhưng **chưa ghi triad** vào CONTEXT/skill và chưa remap đủ hubs chrome (`#0071E3` Apple blue, `#000` thuần, `#e66400`) → triad chưa “đọc” rõ trên clone.

## Scope

### In

1. Export `brandTriad` SoT (orange / blue / black=navy) trong `content/dynex.ts`.
2. Tăng overlay `dynex-brand-colors`: remap hubs blue/black/orange accents → triad; CTA primary → orange; dark sections → navy.
3. Unit test triad hex.
4. CONTEXT + `dynex-app` skill: ghi rõ Orange/Blue/Black = chủ đạo; cream = supporting.

### Out

- Đổi structure/DOM/copy.
- Thay font / layout mockup.
- Browser trừ «nhìn UI».

## Acceptance

- [x] `brandTriad` + theme navy = Black khách.
- [x] Overlay remap hubs `#0071E3` / dark `#000` surfaces / orange accents → triad.
- [x] Docs/skills nêu triad rõ.
- [x] `pnpm typecheck` + `pnpm test` xanh.
