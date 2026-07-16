"use client";
import { Command } from "lucide-react";
import { Burst } from "@/components/burst";
import { Composer } from "@/components/composer";
import { useHydrated, useStore } from "@/lib/store";

export default function Home() {
  const name = useStore((s) => s.name);
  const hydrated = useHydrated();

  return (
    <div className="grid flex-1 place-items-center px-6 pb-16">
      <div className="mx-auto w-full max-w-[744px]">
        <div className="mb-8 flex items-center justify-center gap-4">
          <Burst size={40} className="text-ac" />
          <h1 className="font-serif text-[42px] leading-none">Back at it, {hydrated ? name : "…"}</h1>
        </div>
        <Composer autoFocus />
        <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-mu">
          <Command size={11} /> K to search · ⏎ to send · ⇧⏎ for a new line
        </p>
      </div>
    </div>
  );
}
