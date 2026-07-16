export type Msg = { role: "user" | "assistant"; text: string };
export type Chat = { id: string; title: string; msgs: Msg[] };

export const USER = { name: "Alex Rivera", initials: "AR", email: "alex@example.com", plan: "Max plan" };

export const MODELS: [string, string][] = [
  ["Opus 4.8", "Powerful for complex challenges"],
  ["Sonnet 5", "Balanced speed and intelligence"],
  ["Haiku 4.5", "Fastest for everyday tasks"],
  ["Fable 5", "Mythos tier · safety-gated"],
];

/** UI name -> API model string. Only used when a key is set. */
export const MODEL_IDS: Record<string, string> = {
  "Opus 4.8": "claude-opus-4-8",
  "Sonnet 5": "claude-sonnet-5",
  "Haiku 4.5": "claude-haiku-4-5-20251001",
  "Fable 5": "claude-fable-5",
};

export const STYLES: [string, string][] = [
  ["Normal", "How Claude usually writes"],
  ["Concise", "Shorter, fewer preambles"],
  ["Explanatory", "More context and reasoning"],
  ["Formal", "Polished and precise"],
];

export const PROJECTS: [string, string][] = [
  ["Client work", "12 chats · shared"],
  ["Personal", "4 chats · private"],
  ["Research notes", "9 chats · private"],
  ["Design system", "2 chats · shared"],
];

export const ARTIFACTS: [string, string, string][] = [
  ["Sidebar component", "React", "2h ago"],
  ["Rate limiter sketch", "TypeScript", "Yesterday"],
  ["Q3 summary", "Markdown", "3 days ago"],
  ["Auth flow", "Mermaid", "Last week"],
];

export const MOCK = [
  `Short answer: the composer owns its own draft, and the store owns everything else.

## Why it's split that way
Keystrokes shouldn't re-render the sidebar. The draft lives in local state and only crosses into the store on submit — which is also the moment **Recents** gets its new row.

- Auto-title is the first 42 characters of message one
- \`⏎\` sends, \`⇧⏎\` inserts a newline
- \`field-sizing: content\` handles textarea growth, so there's no resize observer

\`\`\`ts
const send = useSend(chatId);
await send(text); // creates the chat if there isn't one, then streams
\`\`\`

Drop a key into Settings → Account and the same path calls the real API instead.`,

  `Two things are going on here, and only one of them is a bug.

## The real one
Your interval closes over a stale \`chats\`, so every tick writes the same slice. Read through \`getState()\` instead of the render-time snapshot:

\`\`\`ts
onChunk: (text) => useStore.getState().patch(id, text),
\`\`\`

## The one that isn't
The flash on first paint is \`next-themes\` doing its job — it can't know the theme until hydration. \`suppressHydrationWarning\` on \`<html>\` is the sanctioned fix, not a workaround.`,

  `Worth pushing back on the framing a little.

"Minimum lines" and "readable in six months" usually point the same direction — but they diverge on state. One \`useReducer\` with eight action types is fewer lines than four \`zustand\` slices, and considerably worse to live in.

- Fewer lines is a good tiebreaker
- It's a bad primary objective
- What you actually want is fewer *concepts*

Here that's four: chat, message, model, theme. Everything else is rendering.`,

  `Depends on the constraint you're optimising for.

| Approach | Lines | Wins on |
|---|---|---|
| Radix primitives | ~30 | keyboard nav, focus return, collisions |
| Hand-rolled popover | ~12 | nothing, once you need a11y |
| Native \`<dialog>\` | ~8 | modals only, styling is awkward |

The middle row looks cheapest until the first keyboard user hits it. Radix is doing more work than the line count suggests.`,
];

const TITLES = [
  "Refactoring a payment webhook",
  "Postgres won't use my index",
  "Weekend itinerary for Kyoto",
  "Explaining CRDTs without the math",
  "Cover letter draft — round two",
  "Sourdough starter won't rise",
  "Naming things in a design system",
  "Debugging a CORS preflight",
];

/** Demo history. Delete this and the app starts empty — nothing depends on it. */
export const SEED: Chat[] = TITLES.map((title, i) => ({
  id: `demo-${i}`,
  title,
  msgs: [
    { role: "user", text: title },
    { role: "assistant", text: MOCK[i % MOCK.length] },
  ],
}));
