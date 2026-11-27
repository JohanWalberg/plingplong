# plingplong

A door and a doorbell. Ring it and someone different opens every time. In
Swedish (`/sv`) and English (`/en`).

"Pling plong" is the sound a Swedish doorbell makes.

## Local development

Requirements: Node 22 or later, pnpm 11.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

## Checks

```bash
pnpm typecheck
pnpm i18n:check   # both message catalogues have the same keys
pnpm build && pnpm start
pnpm test:e2e     # Playwright, against http://localhost:3000 (or E2E_BASE_URL)
```

## Where things are

- `src/components/door/door.tsx`: the door, the bell, the sound and the visitors.
- `src/lib/ring-count.ts`, `src/app/api/ring`: the count of every ring by everyone, kept in one file (on Render: the disk at `/var/data`; locally: `.data/`).
- `messages/sv.json`, `messages/en.json`: every line the visitors say.
- `render.yaml`: the deploy. A push to `main` goes live on plingplong.se.

To add a visitor, give it an id and an emoji in `VISITORS` in `door.tsx` and a
`name` and `line` under `door.visitors` in both message files.

This repository used to hold a rental-listing site. It is in the git history
up to the commit before "Front page becomes a doorbell".
