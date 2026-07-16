"use client";
import { useState } from "react";
import { useTheme } from "next-themes";
import { KeyRound, Monitor, Moon, Shield, Sun, Trash2, User } from "lucide-react";
import clsx from "clsx";
import { USER } from "@/lib/data";
import { useHydrated, useStore } from "@/lib/store";
import { Btn, Card, Chips, Field, Page, Row, Toggle } from "@/components/ui";

const TABS = [[User, "Profile"], [Monitor, "Appearance"], [Shield, "Account"]] as const;

export default function Settings() {
  const [tab, setTab] = useState<string>("Profile");
  const { theme, setTheme } = useTheme();
  const { name, role, font, pin, apiKey, set } = useStore();
  const hydrated = useHydrated();

  return (
    <div className="sc flex-1 overflow-y-auto">
      <Page title="Settings">
        <div className="flex flex-wrap gap-6">
          <nav className="flex w-[148px] shrink-0 flex-col gap-0.5">
            {TABS.map(([Icon, t]) => (
              <button key={t} onClick={() => setTab(t)}
                className={clsx("flex h-8 items-center gap-3 rounded-lg px-2 text-[13px] transition-colors",
                  tab === t ? "bg-sf" : "text-mu hover:bg-sf hover:text-tx")}>
                <Icon size={14} />{t}
              </button>
            ))}
          </nav>

          <div className="flex min-w-[300px] flex-1 flex-col gap-3">
            {tab === "Profile" && (
              <>
                <Card>
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sf2 text-[15px] font-semibold">
                      {USER.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-[13.5px]">{USER.name}</div>
                      <div className="truncate text-xs text-mu">{USER.email}</div>
                    </div>
                  </div>
                </Card>
                <Card title="What should Claude call you?" sub="Used in the greeting on the home screen.">
                  <Field className="max-w-[280px]">
                    <input value={hydrated ? name : ""} onChange={(e) => set({ name: e.target.value })}
                      className="w-full bg-transparent text-[13px] outline-none" />
                  </Field>
                </Card>
                <Card title="What best describes your work?" sub="Helps Claude pitch answers at the right level.">
                  <Chips opts={["Engineering", "Design", "Research", "Other"]} value={role} onChange={(v) => set({ role: v })} />
                </Card>
              </>
            )}

            {tab === "Appearance" && (
              <>
                <Card title="Theme" sub="System follows your OS setting.">
                  <Chips opts={[[Moon, "dark"], [Sun, "light"], [Monitor, "system"]]}
                    value={hydrated ? (theme ?? "dark") : ""} onChange={setTheme} />
                </Card>
                <Card title="Font" sub="Applies to message text.">
                  <Chips opts={["Default", "Match system", "Dyslexic friendly"]} value={font} onChange={(v) => set({ font: v })} />
                </Card>
                <Card>
                  <Row title="Keep the sidebar open" sub="Remembered across reloads.">
                    <Toggle on={pin} onChange={(v) => set({ pin: v })} />
                  </Row>
                </Card>
              </>
            )}

            {tab === "Account" && (
              <>
                <Card>
                  <Row title={USER.plan} sub="Renews 1 August. Includes Opus 4.8 and higher limits.">
                    <Btn>Manage</Btn>
                  </Row>
                </Card>
                <Card>
                  <div className="flex items-center gap-2">
                    <KeyRound size={14} className="text-mu" />
                    <span className="text-[13.5px]">Anthropic API key</span>
                  </div>
                  <p className="mt-1 text-xs text-mu">
                    Optional. Leave this empty and replies come from the built-in mock stream. Add a key and the
                    browser calls the API directly — it stays in this browser, and there's no server to leak it.
                    Anyone with devtools open on this page can read it, so use a scoped key.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <Field className="flex-1">
                      <input type="password" placeholder="sk-ant-…" value={hydrated ? apiKey : ""}
                        onChange={(e) => set({ apiKey: e.target.value })}
                        className="w-full bg-transparent text-[13px] outline-none" />
                    </Field>
                    <button onClick={() => set({ apiKey: "" })} title="Clear key"
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line text-mu transition-colors hover:bg-sf2 hover:text-tx">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="mt-2 text-[11px] text-mu">
                    Replies are coming from {hydrated && apiKey ? "the live API." : "the mock stream."}
                  </div>
                </Card>
                <Card>
                  <Row title="Export your data" sub="Downloads every chat as JSON.">
                    <Btn onClick={() => {
                      const blob = new Blob([JSON.stringify(useStore.getState().chats, null, 2)], { type: "application/json" });
                      const a = document.createElement("a");
                      a.href = URL.createObjectURL(blob);
                      a.download = "claude-clone-chats.json";
                      a.click();
                      URL.revokeObjectURL(a.href);
                    }}>Export</Btn>
                  </Row>
                </Card>
              </>
            )}
          </div>
        </div>
      </Page>
    </div>
  );
}
