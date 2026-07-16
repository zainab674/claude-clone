"use client";
import { useRouter } from "next/navigation";
import { useStore } from "./store";
import { reply } from "./reply";

/** The entire send path. Pass a chat id to append; omit it to start a new chat. */
export function useSend(chatId?: string) {
  const router = useRouter();

  return async (text: string) => {
    const s = useStore.getState();
    if (s.busy || !text.trim()) return;

    const id = chatId ?? s.create(text);
    if (!chatId) router.push(`/chat/${id}`);

    s.push(id, { role: "user", text });
    s.push(id, { role: "assistant", text: "" });
    s.set({ busy: true });

    const history = useStore.getState().chats.find((c) => c.id === id)!.msgs.slice(0, -1);
    const system = [s.prefs, s.style !== "Normal" ? `Write in a ${s.style.toLowerCase()} style.` : ""]
      .filter(Boolean).join("\n\n");

    await reply({
      key: s.apiKey,
      model: s.model,
      msgs: history,
      system,
      onChunk: (t) => useStore.getState().patch(id, t),
    });

    useStore.getState().set({ busy: false });
  };
}
