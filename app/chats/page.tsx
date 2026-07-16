"use client";
import Link from "next/link";
import { MessageSquare } from "lucide-react";
import clsx from "clsx";
import { Page } from "@/components/ui";
import { useHydrated, useStore } from "@/lib/store";

export default function Chats() {
  const chats = useStore((s) => s.chats);
  const hydrated = useHydrated();

  return (
    <div className="sc flex-1 overflow-y-auto">
      <Page title="Your chats">
        {!hydrated ? null : chats.length === 0 ? (
          <p className="text-sm text-mu">Nothing here yet. Start a chat and it'll show up.</p>
        ) : (
          <div className="overflow-hidden rounded-xl border border-line bg-sf">
            {chats.map((c, i) => (
              <Link key={c.id} href={`/chat/${c.id}`}
                className={clsx("flex h-11 items-center gap-3 px-4 transition-colors hover:bg-sf2", i && "border-t border-line")}>
                <MessageSquare size={14} className="shrink-0 text-mu" />
                <span className="truncate text-[13.5px]">{c.title}</span>
                <span className="ml-auto shrink-0 text-[11px] text-mu">{c.msgs.length} messages</span>
              </Link>
            ))}
          </div>
        )}
      </Page>
    </div>
  );
}
