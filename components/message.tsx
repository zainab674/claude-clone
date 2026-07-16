import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import type { Msg } from "@/lib/data";
import { Burst } from "./burst";

export function Message({ m, streaming }: { m: Msg; streaming?: boolean }) {
  if (m.role === "user")
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] whitespace-pre-wrap rounded-2xl border border-line bg-sf px-4 py-2.5 text-[15px]">
          {m.text}
        </div>
      </div>
    );

  return (
    <div className="flex gap-4">
      <Burst size={19} className="mt-1.5 shrink-0 text-ac" />
      <div className="md min-w-0 flex-1">
        <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>{m.text}</Markdown>
        {streaming && <span className="caret" />}
      </div>
    </div>
  );
}
