"use client";
import { useTheme } from "next-themes";
import { Ghost, Moon, PanelLeft, Sun } from "lucide-react";
import { useHydrated } from "@/lib/store";

const btn = "grid h-8 w-8 place-items-center rounded-lg text-mu transition-colors hover:bg-sf hover:text-tx";

export function Topbar({ sidebarOpen, onOpen }: { sidebarOpen: boolean; onOpen: () => void }) {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useHydrated();

  return (
    <header className="flex h-[52px] shrink-0 items-center gap-0.5 px-3">
      {!sidebarOpen && <button onClick={onOpen} title="Open sidebar" className={btn}><PanelLeft size={16} /></button>}
      <div className="flex-1" />
      <button title="Switch theme" className={btn}
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
        {hydrated && resolvedTheme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
      </button>
      <button title="Incognito chat" className={btn}><Ghost size={18} /></button>
    </header>
  );
}
