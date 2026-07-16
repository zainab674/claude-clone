"use client";
import { useState } from "react";
import { ArrowUp, Mic, Plus } from "lucide-react";
import { useStore } from "@/lib/store";
import { useSend } from "@/lib/send";
import { ModelMenu } from "./model-menu";

export function Composer({ chatId, autoFocus }: { chatId?: string; autoFocus?: boolean }) {
  const [draft, setDraft] = useState("");
  const busy = useStore((s) => s.busy);
  const send = useSend(chatId);

  // Draft stays local — putting keystrokes in the store re-renders the sidebar.
  const submit = () => {
    if (!draft.trim() || busy) return;
    const text = draft;
    setDraft("");
    void send(text);
  };

  return (
    <div className="rounded-2xl border border-line bg-sf px-3 pb-2 pt-3 shadow-sm">
      <textarea
        rows={1} value={draft} autoFocus={autoFocus} placeholder="How can I help you today?"
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); } }}
        className="sc mb-1 max-h-[200px] w-full resize-none bg-transparent text-[15px] leading-6 outline-none placeholder:text-mu"
      />
      <div className="flex items-center gap-1">
        <button title="Add content" className="grid h-8 w-8 place-items-center rounded-lg text-mu transition-colors hover:bg-sf2 hover:text-tx">
          <Plus size={17} />
        </button>
        <div className="flex-1" />
        <ModelMenu />
        <button title="Dictate" className="grid h-8 w-8 place-items-center rounded-lg text-mu transition-colors hover:bg-sf2 hover:text-tx">
          <Mic size={16} />
        </button>
        <button title="Send" onClick={submit} disabled={!draft.trim() || busy}
          className="ml-0.5 grid h-8 w-8 place-items-center rounded-lg bg-ac text-white transition-opacity disabled:opacity-30">
          <ArrowUp size={17} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}
