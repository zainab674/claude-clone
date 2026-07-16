"use client";
import * as DM from "@radix-ui/react-dropdown-menu";
import { Check, ChevronDown } from "lucide-react";
import clsx from "clsx";
import { MODELS } from "@/lib/data";
import { useStore } from "@/lib/store";
import { panel } from "./ui";

export function ModelMenu() {
  const { model, tier, set } = useStore();
  return (
    <DM.Root>
      <DM.Trigger className="flex h-8 items-center gap-1.5 rounded-lg px-2 text-[13px] transition-colors hover:bg-sf2">
        {model} <span className="text-mu">{tier}</span> <ChevronDown size={13} className="text-mu" />
      </DM.Trigger>
      <DM.Portal>
        <DM.Content side="top" align="end" sideOffset={6} className={clsx(panel, "w-[268px]")}>
          {MODELS.map(([name, desc]) => (
            <DM.Item key={name} onSelect={() => set({ model: name })}
              className="flex cursor-pointer select-none items-start gap-2 rounded-lg px-2 py-2 outline-none data-[highlighted]:bg-sf2">
              <Check size={14} className={clsx("mt-[3px] shrink-0 text-ac", model !== name && "opacity-0")} />
              <span className="min-w-0">
                <span className="block text-[13px]">{name}</span>
                <span className="text-[11px] text-mu">{desc}</span>
              </span>
            </DM.Item>
          ))}
          <DM.Separator className="my-1 h-px bg-line" />
          <div className="flex gap-1 p-0.5">
            {["Max", "Standard"].map((t) => (
              <button key={t} onClick={() => set({ tier: t })}
                className={clsx("h-7 flex-1 rounded-lg text-xs transition-colors",
                  tier === t ? "bg-sf2" : "text-mu hover:bg-sf2 hover:text-tx")}>
                {t}
              </button>
            ))}
          </div>
        </DM.Content>
      </DM.Portal>
    </DM.Root>
  );
}
