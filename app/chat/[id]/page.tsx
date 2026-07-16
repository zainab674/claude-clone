"use client";
import { use, useEffect, useRef } from "react";
import { notFound } from "next/navigation";
import { Composer } from "@/components/composer";
import { Message } from "@/components/message";
import { useHydrated, useStore } from "@/lib/store";

export default function ChatPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); // params is a promise in Next 16
  const chat = useStore((s) => s.chats.find((c) => c.id === id));
  const busy = useStore((s) => s.busy);
  const hydrated = useHydrated();
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [chat?.msgs]);

  if (!hydrated) return null; // chats live in localStorage; nothing to render server-side
  if (!chat) notFound();

  return (
    <>
      <div ref={scroller} className="sc flex-1 overflow-y-auto">
        <div className="mx-auto flex w-full max-w-[744px] flex-col gap-6 px-6 pb-8 pt-4">
          {chat.msgs.map((m, i) => (
            <Message key={i} m={m} streaming={busy && i === chat.msgs.length - 1} />
          ))}
        </div>
      </div>
      <div className="shrink-0 px-6 pb-5">
        <div className="mx-auto w-full max-w-[744px]">
          <Composer chatId={id} autoFocus />
        </div>
      </div>
    </>
  );
}
