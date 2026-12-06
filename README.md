# DYNEX

Next.js app at the repository root. Page HTML lives in `site/`. Images, fonts, and CSS are linked from `public/` into `site/`, so Vercel can serve them as static files.

## Local

```bash
pnpm install
pnpm dev
```

Open http://localhost:3456/

`pnpm dev` serves the current source. You do not need `pnpm build` for local testing. Stop `pnpm start` first if port 3456 is taken.

## Vercel

Import this repository. Leave the root directory as the repository root. Framework preset: Next.js.

Environment variables:

- `NEXT_PUBLIC_SITE_URL` = `https://www.dynex.vn`
- `VERCEL_SUPPORT_LARGE_FUNCTIONS` = `1`

The page HTML is read on the server and is larger than the standard 250 MB function limit. The second variable turns on Vercel's large-function path for that route. Images stay in `public/` and are not packed into the function.

Install command: `pnpm install`. Build command: `pnpm build`.

Client URL after the domain is connected: https://www.dynex.vn
