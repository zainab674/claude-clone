import { MOCK, MODEL_IDS, type Msg } from "./data";

/** onChunk always receives the full text so far, not the delta. */
type Sink = (text: string) => void;

const pick = (seed: string) =>
  MOCK[Math.abs([...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7)) % MOCK.length];

async function mock(seed: string, onChunk: Sink) {
  const full = pick(seed);
  for (let i = 0; i < full.length; ) {
    i += 3 + Math.floor(Math.random() * 6);
    onChunk(full.slice(0, i));
    await new Promise((r) => setTimeout(r, 20));
  }
}

/** Browser -> Anthropic, no server in between. The header below is the opt-in
 *  that makes CORS work; it's named "dangerous" because the key is exposed to
 *  anything running on the page. Fine for a local clone, not for production. */
async function live(key: string, model: string, msgs: Msg[], system: string, onChunk: Sink) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: MODEL_IDS[model] ?? MODEL_IDS["Sonnet 5"],
      max_tokens: 2048,
      stream: true,
      ...(system ? { system } : {}),
      messages: msgs.map((m) => ({ role: m.role, content: m.text })),
    }),
  });
  if (!res.ok || !res.body) throw new Error(`${res.status} — ${(await res.text()).slice(0, 160)}`);

  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = "", out = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    const lines = buf.split("\n");
    buf = lines.pop() ?? "";
    for (const line of lines) {
      if (!line.startsWith("data: ")) continue;
      const d = JSON.parse(line.slice(6));
      if (d.type === "content_block_delta" && d.delta?.type === "text_delta") onChunk((out += d.delta.text));
    }
  }
}

export async function reply(o: { key: string; model: string; msgs: Msg[]; system: string; onChunk: Sink }) {
  if (!o.key) return mock(o.msgs.at(-1)?.text ?? "", o.onChunk);
  try {
    await live(o.key, o.model, o.msgs, o.system, o.onChunk);
  } catch (e) {
    o.onChunk(`**That request didn't go through.**\n\n\`${(e as Error).message}\`\n\nCheck the key in Settings → Account, or clear it to go back to mock replies.`);
  }
}
