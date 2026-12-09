# Agent instructions (dynex-app)

Durable principles for agents in this repo. Skill lists live in `.cursor/rules/agent-pipeline.mdc` and installed packages under `~/.agents/skills/` ([pskoett/pskoett-ai-skills](https://github.com/pskoett/pskoett-ai-skills)). Every request: classify → **Read** required `SKILL.md` files → emit `[pipeline]` audit lines (see agent-pipeline gate).

## Core principles

1. **Think before coding** — surface assumptions; ask when ambiguous; push back on overbuild.
2. **Simplicity first** — only what was asked; no speculative abstractions.
3. **Surgical changes** — touch only what the request requires; match existing style.
4. **Goal-driven execution** — state `[step] → verify: [check]`; loop until green.
5. **Learn and improve** — after user corrections or verified heals, log under `.learnings/` and promote via self-improvement when recurrence warrants.

## Verification

Dynex QC contract (see `.cursor/skills/dynex-qc/SKILL.md`):

- Typecheck: `pnpm typecheck`
- Tests: `pnpm test` or `tsx <related>.test.ts`
- Lint: on files just edited when ESLint is configured for them
- **No browser** unless the user says «nhìn UI» (then `dynex-browser-qc`: one navigate + short snapshot)

Do not treat mocked/unit green alone as visual proof; also do not open a browser by default.

## UI / clone context

- One web clone → one context. Map: `docs/ui-ux-skills-context.md`, registry `.cursor/context/sources.json`.
- Dynex locked UI: `CONTEXT.md` + `.cursor/skills/dynex-app/SKILL.md`.
- `/compact` and `/context` use **`.cursor/skills/session-context`** (not the pskoett history skill).

## When `not_commit/rules.md` is attached

1. Enhance the ask → write **one** `requirements/{feature}/prompt_feature.md`
2. Implement from that file
3. QC per Verification above
4. Update Dynex CONTEXT/skill if UI/UX locked patterns changed
