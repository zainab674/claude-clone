"use client";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { MessageSquare } from "lucide-react";
import { useStore } from "@/lib/store";

export function Palette({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const router = useRouter();
  const chats = useStore((s) => s.chats);

  return (
    <Command.Dialog
      open={open} onOpenChange={onOpenChange} label="Search your chats"
      overlayClassName="fixed inset-0 z-50 bg-black/45"
      contentClassName="pop fixed left-1/2 top-[14vh] z-50 w-[calc(100%-2rem)] max-w-[520px] -translate-x-1/2 overflow-hidden rounded-2xl border border-line bg-sf shadow-2xl"
    >
      <div className="flex h-12 items-center gap-3 border-b border-line px-4">
        <Command.Input placeholder="Search your chats" className="flex-1 bg-transparent text-sm outline-none placeholder:text-mu" />
        <kbd className="rounded border border-line px-1.5 text-[11px] text-mu">esc</kbd>
      </div>
      <Command.List className="sc max-h-72 overflow-y-auto p-1">
        <Command.Empty className="px-3 py-7 text-center text-[13px] text-mu">
          Nothing matches. Try fewer words.
        </Command.Empty>
        {chats.map((c) => (
          <Command.Item key={c.id} value={c.title}
            onSelect={() => { router.push(`/chat/${c.id}`); onOpenChange(false); }}
            className="flex h-9 cursor-pointer select-none items-center gap-3 rounded-lg px-2 text-[13px] data-[selected=true]:bg-sf2">
            <MessageSquare size={14} className="shrink-0 text-mu" />
            <span className="truncate">{c.title}</span>
          </Command.Item>
        ))}
      </Command.List>
    </Command.Dialog>
  );
}
