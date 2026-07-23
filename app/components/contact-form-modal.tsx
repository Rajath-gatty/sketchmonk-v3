"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import ContactForm from "@/app/components/contact-form";

export function ContactFormModal({
  children,
}: {
  children: (openModal: () => void) => React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const openModal = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, closeModal]);

  // Close when clicking outside the panel (on the overlay)
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) {
      closeModal();
    }
  };

  return (
    <>
      {children(openModal)}

      {isOpen && (
        <div
          ref={overlayRef}
          onClick={handleOverlayClick}
          className="fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto bg-black/60 backdrop-blur-sm p-4 sm:p-8 animate-in fade-in duration-300"
          role="dialog"
          aria-modal="true"
          aria-label="Contact form"
        >
          <div
            ref={panelRef}
            className="relative my-auto w-full max-w-2xl bg-[#e8e8e5] dark:bg-[#1a1a1f] shadow-2xl animate-in slide-in-from-bottom-4 fade-in duration-300"
          >
            {/* Close button */}
            <button
              onClick={closeModal}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center text-[#20202c]/60 transition hover:text-[#20202c] dark:text-white/60 dark:hover:text-white cursor-pointer"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {/* Contact form - render only the form portion */}
            <div className="px-6 py-8 sm:px-10 sm:py-10">
              <ContactForm />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
