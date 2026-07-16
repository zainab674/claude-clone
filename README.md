# claude-clone

A frontend-only reproduction of the Claude interface. Next.js 16, no backend, no database.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Replies

Out of the box, replies come from a canned mock stream in `lib/reply.ts` — no key, no
network, works offline. Add an Anthropic API key under **Settings → Account** and the same
code path calls the real API straight from the browser instead.

That direct call needs the `anthropic-dangerous-direct-browser-access` header, which is
named the way it is for a reason: with no server, the key lives in `localStorage` and any
script on the page can read it. Fine for a local clone. Don't deploy it that way.

## Stack

| | |
|---|---|
| Next.js 16 · React 19 | App Router, Turbopack |
| Tailwind v4 | CSS-first `@theme`, no config file |
| zustand + persist | chats and settings in `localStorage` |
| Radix | dropdown menus (keyboard nav, focus return) |
| cmdk | ⌘K palette |
| react-markdown + rehype-highlight | assistant messages |
| next-themes | dark / light / system |

## Layout

```
app/          routes — one file per screen
components/   shell, sidebar, composer, menus
lib/
  data.ts     nav, models, demo history — all seed content lives here
  store.ts    zustand store + useHydrated
  reply.ts    mock stream and the live API call
  send.ts     the whole send path, ~20 lines
```

## Notes

- **Seed data.** `SEED` in `lib/data.ts` is eight fake conversations. Delete it and the
  app starts empty — nothing depends on it.
- **Hydration.** Anything persisted is gated on `useHydrated()`. Skipping that gate is how
  you get hydration mismatches, not how you avoid them.
- **Fonts.** Claude uses Styrene B and Copernicus, which are licensed. Geist and Newsreader
  are the closest free stand-ins. Swap them in `app/layout.tsx`.
- **The mark** in `components/burst.tsx` is drawn from scratch, not the real asset.

This is a UI exercise. Fine on GitHub, not fine as a product.
