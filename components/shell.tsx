"use client";
import { useEffect, useState } from "react";
import { ThemeProvider } from "next-themes";
import { Palette } from "./palette";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

export function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  const [search, setSearch] = useState(false);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setSearch((v) => !v); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <div className="flex h-dvh overflow-hidden">
        {open && <Sidebar onClose={() => setOpen(false)} onSearch={() => setSearch(true)} />}
        <main className="flex min-w-0 flex-1 flex-col">
          <Topbar sidebarOpen={open} onOpen={() => setOpen(true)} />
          {children}
        </main>
        <Palette open={search} onOpenChange={setSearch} />
      </div>
    </ThemeProvider>
  );
}
