import { PROJECTS } from "@/lib/data";
import { Page } from "@/components/ui";

export default function Projects() {
  return (
    <div className="sc flex-1 overflow-y-auto">
      <Page title="Projects">
        <div className="grid gap-3 sm:grid-cols-2">
          {PROJECTS.map(([name, meta]) => (
            <button key={name} className="rounded-xl border border-line bg-sf p-4 text-left transition-colors hover:bg-sf2">
              <div className="text-[13.5px]">{name}</div>
              <div className="mt-1 text-xs text-mu">{meta}</div>
            </button>
          ))}
        </div>
      </Page>
    </div>
  );
}
