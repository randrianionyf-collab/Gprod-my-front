"use client";

import { ReactNode, useEffect } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  size?: "sm" | "md" | "xl";
  children: ReactNode;
}

const SIZES = {
  sm: "max-w-sm",
  md: "max-w-xl",
  xl: "max-w-5xl",
};

export function Modal({
  open,
  onClose,
  title,
  size = "xl",
  children,
}: ModalProps) {
  // Fermeture avec la touche Échap
  useEffect(() => {
    if (!open) return;

    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  // Empêche la page derrière de défiler quand la modale est ouverte
  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  if (!open) {
    return null;
  }

  return (
    // Fond sombre : un clic dessus ferme la modale
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      {/* Boîte : stopPropagation pour qu'un clic dedans ne ferme pas */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className={`relative ${SIZES[size]} overflow-y-auto rounded-3xl bg-[#f7f8fa] p-5 shadow-xl`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-zinc-600 transition hover:bg-zinc-200"
        >
          ✕
        </button>

        {title && (
          <h2 className="mb-4 pr-10 text-lg font-bold text-zinc-900">
            {title}
          </h2>
        )}

        {children}
      </div>
    </div>
  );
}
