import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { nanoid } from "nanoid";
import { SEED, type Chat, type Msg } from "./data";

type State = {
  chats: Chat[];
  busy: boolean;
  model: string; tier: string; apiKey: string;
  name: string; role: string; font: string; pin: boolean;
  style: string; prefs: string;
  set: (p: Partial<State>) => void;
  create: (title: string) => string;
  push: (id: string, m: Msg) => void;
  patch: (id: string, text: string) => void;
  remove: (id: string) => void;
};

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      chats: SEED,
      busy: false,
      model: "Opus 4.8", tier: "Max", apiKey: "",
      name: "alex", role: "Engineering", font: "Default", pin: true,
      style: "Normal", prefs: "",

      set: (p) => set(p),

      create: (title) => {
        const id = nanoid(8);
        set({ chats: [{ id, title: title.slice(0, 42), msgs: [] }, ...get().chats] });
        return id;
      },

      push: (id, m) =>
        set({ chats: get().chats.map((c) => (c.id === id ? { ...c, msgs: [...c.msgs, m] } : c)) }),

      /** Rewrites the last message in place — how streaming lands. */
      patch: (id, text) =>
        set({
          chats: get().chats.map((c) =>
            c.id !== id ? c : { ...c, msgs: c.msgs.map((m, i) => (i === c.msgs.length - 1 ? { ...m, text } : m)) },
          ),
        }),

      remove: (id) => set({ chats: get().chats.filter((c) => c.id !== id) }),
    }),
    { name: "claude-clone", version: 1, partialize: ({ busy, ...rest }) => rest },
  ),
);

/** localStorage doesn't exist during SSR. Gate anything persisted on this. */
export function useHydrated() {
  const [h, setH] = useState(false);
  useEffect(() => setH(true), []);
  return h;
}
