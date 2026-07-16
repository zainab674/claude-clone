"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Box, Briefcase, CodeXml, ListTodo, MessageSquare, Palette, PanelLeft,
  Plus, Search, Shapes, SlidersHorizontal,
} from "lucide-react";
import clsx from "clsx";
import { useHydrated, useStore } from "@/lib/store";
import { AccountMenu } from "./account-menu";

const NAV = [
  [MessageSquare, "Chats", "/chats"],
  [Box, "Projects", "/projects"],
  [Shapes, "Artifacts", "/artifacts"],
  [Briefcase, "Customize", "/customize"],
] as const;

const PRODUCTS = [[CodeXml, "Code"], [ListTodo, "Cowork"], [Palette, "Design"]] as const;

const row = "flex h-9 w-full items-center gap-3 rounded-lg px-2 text-[13.5px] transition-colors";

function Item({ icon: Icon, label, href }: { icon: typeof Box; label: string; href?: string }) {
  const active = usePathname() === href;
  const cls = clsx(row, active ? "bg-sf" : "text-mu hover:bg-sf hover:text-tx");
  const inner = <><Icon size={17} strokeWidth={1.9} /><span className="truncate">{label}</span></>;
  return href ? <Link href={href} className={cls}>{inner}</Link> : <button className={cls}>{inner}</button>;
}

const Label = ({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) => (
  <div className="mb-1 mt-5 flex items-center justify-between px-2">
    <span className="text-[11px] uppercase tracking-wider text-mu">{children}</span>
    {action}
  </div>
);

export function Sidebar({ onClose, onSearch }: { onClose: () => void; onSearch: () => void }) {
  const path = usePathname();
  const chats = useStore((s) => s.chats);
  const hydrated = useHydrated();

  return (
    <aside className="flex w-[264px] shrink-0 flex-col border-r border-line bg-sb max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-40">
      <div className="flex h-[52px] items-center justify-between px-3">
        <Link href="/" className="font-serif text-xl">Claude</Link>
        <div className="flex gap-0.5">
          <button onClick={onSearch} title="Search  ⌘K" className="grid h-8 w-8 place-items-center rounded-lg text-mu transition-colors hover:bg-sf hover:text-tx">
            <Search size={16} />
          </button>
          <button onClick={onClose} title="Collapse sidebar" className="grid h-8 w-8 place-items-center rounded-lg text-mu transition-colors hover:bg-sf hover:text-tx">
            <PanelLeft size={16} />
          </button>
        </div>
      </div>

      <div className="px-2">
        <Item icon={Plus} label="New chat" href="/" />
        {NAV.map(([Icon, label, href]) => <Item key={href} icon={Icon} label={label} href={href} />)}
        <Label>Products</Label>
        {PRODUCTS.map(([Icon, label]) => <Item key={label} icon={Icon} label={label} />)}
        <Label action={
          <button title="Sort" className="grid h-6 w-6 place-items-center rounded text-mu transition-colors hover:bg-sf hover:text-tx">
            <SlidersHorizontal size={13} />
          </button>
        }>Recents</Label>
      </div>

      <nav className="sc flex-1 overflow-y-auto px-2 pb-2">
        {hydrated
          ? chats.map((c) => (
              <Link key={c.id} href={`/chat/${c.id}`}
                className={clsx("flex h-8 items-center truncate rounded-lg px-2 text-[13px] transition-colors",
                  path === `/chat/${c.id}` ? "bg-sf" : "text-mu hover:bg-sf hover:text-tx")}>
                {c.title}
              </Link>
            ))
          : Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="mx-2 my-2 h-3 animate-pulse rounded bg-sf" style={{ width: `${55 + ((i * 13) % 35)}%` }} />
            ))}
      </nav>

      <AccountMenu />
    </aside>
  );
}
