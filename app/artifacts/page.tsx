import { Shapes } from "lucide-react";
import clsx from "clsx";
import { ARTIFACTS } from "@/lib/data";
import { Page } from "@/components/ui";

export default function Artifacts() {
  return (
    <div className="sc flex-1 overflow-y-auto">
      <Page title="Artifacts">
        <div className="overflow-hidden rounded-xl border border-line bg-sf">
          {ARTIFACTS.map(([name, kind, when], i) => (
            <button key={name} className={clsx("flex h-12 w-full items-center gap-3 px-4 text-left transition-colors hover:bg-sf2", i && "border-t border-line")}>
              <Shapes size={15} className="shrink-0 text-mu" />
              <span className="flex-1 truncate text-[13.5px]">{name}</span>
              <span className="text-[11px] text-mu">{kind}</span>
              <span className="w-[76px] text-right text-[11px] text-mu">{when}</span>
            </button>
          ))}
        </div>
      </Page>
    </div>
  );
}
