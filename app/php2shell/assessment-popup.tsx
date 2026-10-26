"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Anton } from "next/font/google";
import { X } from "lucide-react";
import AssessmentForm from "./assessment-form";

const anton = Anton({ weight: "400", subsets: ["latin"] });

// Opens once the visitor has scrolled this far down, about three mouse-wheel
// scrolls. Distance rather than a count of scrolls, because quick wheel turns
// and trackpad swipes run together and can't be counted reliably.
const OPEN_AFTER_SCROLL_PX = 300;
// No point interrupting someone already looking at the page's own form
function isAssessmentInView() {
  const section = document.getElementById("assessment");
  if (!section) return false;
  const { top, bottom } = section.getBoundingClientRect();
  return top < window.innerHeight && bottom > 0;
}

export default function AssessmentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Opens once per page load: the listener goes away once it has opened
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < OPEN_AFTER_SCROLL_PX || isAssessmentInView()) return;
      setIsOpen(true);
      window.removeEventListener("scroll", onScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // showModal gives the dialog focus trapping, Escape to close and the top layer
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;

    dialog.showModal();
    // Otherwise the close button takes focus and shows its focus ring on open
    dialog.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="php2shell-popup-title"
      tabIndex={-1}
      onClose={() => setIsOpen(false)}
      // The panel fills the dialog, so a click on the dialog itself is on the backdrop
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto bg-[#140304] p-0 outline-none text-white shadow-[0_0_80px_rgba(220,30,30,0.35)] animate-in fade-in slide-in-from-bottom-4 duration-300 backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={() => dialogRef.current?.close()}
        className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center text-white/60 transition hover:text-white"
        aria-label="Close"
      >
        <X size={20} />
      </button>

      <div className="relative aspect-[1411/1282] w-full">
        <Image
          src="/media/popup-banner-php2shell.jpeg"
          alt=""
          fill
          sizes="(min-width: 32rem) 32rem, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-[#140304]" />
      </div>

      {/* Pulled up over the banner's dark lower edge */}
      <div className="relative -mt-[22%] px-5 pb-8 text-center sm:px-8">
        <h2
          id="php2shell-popup-title"
          className={`${anton.className} text-[2.6rem] uppercase leading-[1.02] tracking-wide sm:text-5xl`}
        >
          Your PHP website
          <br />
          is at <span className="text-[#ff2a22]">risk!!!</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xs text-xs leading-5 text-zinc-300">
          Let&apos;s assess your PHP environment and help you address potential
          security gaps.
        </p>
        <p className="mt-6 text-base font-light text-zinc-200">
          Secure Your Platform With SketchMonk
        </p>
        <div className="mt-5">
          <AssessmentForm tone="dark" submitLabel="Get Your Free Assessment Now" />
        </div>
      </div>
    </dialog>
  );
}
