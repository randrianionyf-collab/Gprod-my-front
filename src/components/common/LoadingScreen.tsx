import React from "react";

interface LoadingScreenProps {
  message?: string;
  fullScreen?: boolean;
}

export default function LoadingScreen({
  message = "Chargement de votre espace...",
  fullScreen = true,
}: LoadingScreenProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-center justify-center bg-gray-200 ${
        fullScreen ? "min-h-screen w-full" : "h-full min-h-[320px] w-full"
      }`}
    >
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-gray-200/80 bg-white/90 px-8 py-7 shadow-sm backdrop-blur-xs">
        {/* Double anneau animé */}
        <div className="relative flex h-12 w-12 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gray-900/10" />
          <span className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-gray-900" />
        </div>

        {/* Texte + points animés */}
        <div className="flex items-center gap-1 text-sm font-medium text-gray-700">
          <span>{message}</span>
          <span className="inline-flex gap-0.5">
            <span className="animate-bounce [animation-delay:-0.2s]">.</span>
            <span className="animate-bounce [animation-delay:-0.1s]">.</span>
            <span className="animate-bounce">.</span>
          </span>
        </div>
      </div>
    </div>
  );
}