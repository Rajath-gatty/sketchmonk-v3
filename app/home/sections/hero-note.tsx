"use client";

import { useState } from "react";
import { X } from "lucide-react";

// Closable note in the hero's bottom-right corner. On small screens it sits
// below the hero content instead, so it never covers the buttons.
export function HeroNote({ text }: { text: string }) {
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <aside className="premium-reveal premium-delay-2 relative mx-auto mt-10 w-full max-w-sm border border-white/15 bg-black/45 p-5 pr-12 text-left backdrop-blur-md sm:absolute sm:bottom-8 sm:right-6 sm:mt-0 lg:right-8">
      <p className="text-sm leading-6 text-zinc-200">{text}</p>
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Close note"
        className="absolute right-2 top-2 flex h-8 w-8 cursor-pointer items-center justify-center text-white/60 transition hover:text-white"
      >
        <X size={16} />
      </button>
    </aside>
  );
}
