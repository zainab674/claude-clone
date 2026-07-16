"use client";
import { useRouter } from "next/navigation";
import * as DM from "@radix-ui/react-dropdown-menu";
import { ChevronsUpDown, Download, HelpCircle, Languages, LogOut, Settings, Sparkles } from "lucide-react";
import clsx from "clsx";
import { USER } from "@/lib/data";
import { item, panel } from "./ui";

const Avatar = () => (
  <div className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-full bg-sf2 text-[11px] font-semibold">
    {USER.initials}
  </div>
);

export function AccountMenu() {
  const router = useRouter();
  const items: [typeof Settings, string, (() => void) | null, string?][] = [
    [Settings, "Settings", () => router.push("/settings")],
    [Languages, "Language", null, "English"],
    [HelpCircle, "Get help", null],
    [Sparkles, "View plans", null],
  ];

  return (
    <div className="flex items-center gap-2 border-t border-line p-2">
      <DM.Root>
        <DM.Trigger asChild>
          <button className="flex min-w-0 flex-1 items-center gap-2 rounded-lg p-0.5 text-left transition-colors hover:bg-sf">
            <Avatar />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px]">{USER.name}</div>
              <div className="text-[11px] text-mu">{USER.plan}</div>
            </div>
            <ChevronsUpDown size={13} className="mr-1 shrink-0 text-mu" />
          </button>
        </DM.Trigger>
        <DM.Portal>
          <DM.Content side="top" align="start" sideOffset={8} className={clsx(panel, "w-60")}>
            <div className="px-2 py-2">
              <div className="truncate text-[13px]">{USER.email}</div>
              <div className="text-[11px] text-mu">{USER.plan}</div>
            </div>
            <DM.Separator className="my-1 h-px bg-line" />
            {items.map(([Icon, label, onSelect, trail]) => (
              <DM.Item key={label} onSelect={() => onSelect?.()} className={item}>
                <Icon size={14} className="shrink-0 text-mu" />
                <span className="flex-1">{label}</span>
                {trail && <span className="text-[11px] text-mu">{trail}</span>}
              </DM.Item>
            ))}
            <DM.Separator className="my-1 h-px bg-line" />
            <DM.Item className={item}>
              <LogOut size={14} className="shrink-0 text-mu" />
              <span className="flex-1">Log out</span>
            </DM.Item>
          </DM.Content>
        </DM.Portal>
      </DM.Root>

      <button title="Get the desktop app"
        className="relative grid h-8 w-8 shrink-0 place-items-center rounded-lg text-mu transition-colors hover:bg-sf hover:text-tx">
        <Download size={15} />
        <span className="absolute right-[5px] top-[5px] h-1.5 w-1.5 rounded-full bg-[#5B9DF9]" />
      </button>
    </div>
  );
}
