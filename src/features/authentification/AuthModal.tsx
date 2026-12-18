"use client";

import { useEffect } from "react";

interface AuthModalProps {
  error: string | null;
  onClose?: () => void;
}

export function AuthModal({ error, onClose }: AuthModalProps) {
  useEffect(() => {
    if (!error || !onClose) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [error, onClose]);

  if (!error) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 px-4 py-6 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl ring-1 ring-zinc-200 sm:max-w-md sm:rounded-3xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">
              Authentification
            </span>
            <h2
              id="auth-modal-title"
              className="mt-2 text-lg font-bold tracking-tight text-zinc-950 sm:text-xl"
            >
              Erreur de connexion
            </h2>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la fenêtre"
              className="cursor-pointer rounded-lg px-2 py-1 text-sm font-semibold text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900"
            >
              ✕
            </button>
          )}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-zinc-600">{error}</p>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="mt-6 w-full cursor-pointer rounded-xl bg-[#d8ef78] px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-[#cde862] active:scale-[0.99]"
          >
            Réessayer
          </button>
        )}
      </div>
    </div>
  );
}