import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid flex-1 place-items-center px-6 text-center">
      <div>
        <h1 className="font-serif text-3xl">This chat is gone</h1>
        <p className="mt-2 text-sm text-mu">It was deleted, or the link points somewhere that never existed.</p>
        <Link href="/" className="mt-5 inline-flex h-9 items-center rounded-lg border border-line px-4 text-[13px] transition-colors hover:bg-sf">
          Start a new chat
        </Link>
      </div>
    </div>
  );
}
