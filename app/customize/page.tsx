"use client";
import { Check } from "lucide-react";
import clsx from "clsx";
import { STYLES } from "@/lib/data";
import { useHydrated, useStore } from "@/lib/store";
import { Card, Page } from "@/components/ui";

export default function Customize() {
  const { style, prefs, set } = useStore();
  const hydrated = useHydrated();

  return (
    <div className="sc flex-1 overflow-y-auto">
      <Page title="Customize">
        <div className="flex flex-col gap-3">
          <Card title="Response style" sub="Applies to new chats.">
            <div className="flex flex-col gap-1">
              {STYLES.map(([name, desc]) => (
                <button key={name} onClick={() => set({ style: name })}
                  className={clsx("flex items-center gap-3 rounded-lg border border-line px-3 py-2 text-left transition-colors",
                    hydrated && style === name ? "bg-sf2" : "hover:bg-sf2")}>
                  <Check size={14} className={clsx("shrink-0 text-ac", !(hydrated && style === name) && "opacity-0")} />
                  <span>
                    <span className="block text-[13px]">{name}</span>
                    <span className="text-[11px] text-mu">{desc}</span>
                  </span>
                </button>
              ))}
            </div>
          </Card>

          <Card title="What should Claude know about you?"
                sub="Sent at the start of every chat. Keep it short — a few lines beats a paragraph.">
            <div className="rounded-lg border border-line bg-sb px-3 py-2">
              <textarea rows={4} value={hydrated ? prefs : ""} onChange={(e) => set({ prefs: e.target.value })}
                placeholder="I build web apps. Skip the setup explanations and show me the code."
                className="w-full resize-none bg-transparent text-[13px] leading-relaxed outline-none placeholder:text-mu" />
            </div>
            <div className="mt-2 text-[11px] text-mu">{hydrated ? prefs.length : 0}/1500</div>
          </Card>
        </div>
      </Page>
    </div>
  );
}
