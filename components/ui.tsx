"use client";
import type { ComponentType, ReactNode } from "react";
import clsx from "clsx";

export const Page = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="mx-auto w-full max-w-[744px] px-6 pb-12 pt-2">
    <h1 className="mb-6 font-serif text-3xl">{title}</h1>
    {children}
  </div>
);

export const Card = ({ title, sub, children }: { title?: string; sub?: string; children?: ReactNode }) => (
  <div className="rounded-xl border border-line bg-sf p-4">
    {title && <div className="text-[13.5px]">{title}</div>}
    {sub && <div className="mt-1 text-xs text-mu">{sub}</div>}
    {children && <div className={clsx((title || sub) && "mt-3")}>{children}</div>}
  </div>
);

export const Row = ({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) => (
  <div className="flex items-center gap-4">
    <div className="min-w-0 flex-1">
      <div className="text-[13px]">{title}</div>
      {sub && <div className="mt-1 text-[11px] text-mu">{sub}</div>}
    </div>
    {children}
  </div>
);

export const Field = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={clsx("flex h-9 items-center rounded-lg border border-line bg-sb px-3", className)}>{children}</div>
);

type Opt = string | [ComponentType<{ size?: number }>, string];

export const Chips = ({ opts, value, onChange }: { opts: Opt[]; value: string; onChange: (v: string) => void }) => (
  <div className="flex flex-wrap gap-1">
    {opts.map((o) => {
      const [Icon, label] = Array.isArray(o) ? o : [null, o];
      return (
        <button key={label} onClick={() => onChange(label)}
          className={clsx("flex h-8 items-center gap-2 rounded-lg border border-line px-3 text-xs transition-colors",
            value === label ? "bg-sf2" : "text-mu hover:bg-sf2 hover:text-tx")}>
          {Icon && <Icon size={13} />}{label}
        </button>
      );
    })}
  </div>
);

export const Toggle = ({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) => (
  <button role="switch" aria-checked={on} onClick={() => onChange(!on)}
    className={clsx("h-5 w-[34px] shrink-0 rounded-full p-0.5 transition-colors", on ? "bg-ac" : "bg-sf2")}>
    <div className={clsx("h-4 w-4 rounded-full bg-white transition-transform", on && "translate-x-[14px]")} />
  </button>
);

export const Btn = ({ children, onClick }: { children: ReactNode; onClick?: () => void }) => (
  <button onClick={onClick}
    className="h-8 shrink-0 rounded-lg border border-line px-3 text-xs transition-colors hover:bg-sf2">
    {children}
  </button>
);

/** Shared menu-item styling for the Radix dropdowns. */
export const item = "flex h-8 w-full cursor-pointer select-none items-center gap-3 rounded-lg px-2 text-[13px] outline-none data-[highlighted]:bg-sf2";
export const panel = "pop z-50 rounded-xl border border-line bg-sf p-1 shadow-2xl";
