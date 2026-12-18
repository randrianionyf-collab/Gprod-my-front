"use client";

interface AuthSubmitButtonProps {
  isSubmitting: boolean;
  idleText?: string;
  loadingText?: string;
  className?: string;
}

export function AuthSubmitButton({
  isSubmitting,
  idleText = "Se connecter",
  loadingText = "Connexion...",
  className = "",
}: AuthSubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      aria-busy={isSubmitting}
      className={`flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#d8ef78] px-4 py-3 text-sm font-semibold text-zinc-950 transition duration-200 hover:bg-[#cde862] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-75 ${className}`}
    >
      {isSubmitting && (
        <svg
          className="h-4 w-4 animate-spin text-zinc-950"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}

      <span className="inline-flex items-center">
        {isSubmitting ? (
          <>
            <span>{loadingText.replace(/\.+$/, "")}</span>
            <span className="ml-0.5 inline-flex gap-0.5" aria-hidden="true">
              <span className="animate-bounce [animation-delay:-0.3s]">.</span>
              <span className="animate-bounce [animation-delay:-0.15s]">.</span>
              <span className="animate-bounce">.</span>
            </span>
          </>
        ) : (
          idleText
        )}
      </span>
    </button>
  );
}