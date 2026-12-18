"use client";

import { useState } from "react";
import { LogOut } from "lucide-react";

interface NavbarProps {
  firstName?: string;
  lastName?: string;
  userEmail?: string;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  onLogout: () => void | Promise<void>;
}

export default function Navbar({
  firstName = "",
  lastName = "",
  userEmail = "",
  isMenuOpen,
  onToggleMenu,
  onLogout,
}: NavbarProps) {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const firstInitial = firstName.trim().charAt(0);
  const lastInitial = lastName.trim().charAt(0);
  const initials =
    `${firstInitial}${lastInitial}`.toUpperCase() ||
    userEmail.trim().charAt(0).toUpperCase() ||
    "?";

  const displayName =
    [firstName.trim(), lastName.trim()].filter(Boolean).join(" ") ||
    "Utilisateur";

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await onLogout();
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="flex items-center justify-between gap-3 rounded-2xl bg-white/80 px-4 py-3 shadow-xs backdrop-blur-xs">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onToggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="main-sidebar"
          aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#222] text-sm font-bold text-[#d9ef6b] transition hover:opacity-90 lg:hidden"
        >
          {initials}
        </button>

        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold text-[#1c1c1c] sm:text-[15px]">
            {displayName}
          </span>
          {userEmail ? (
            <span className="truncate text-xs text-[#5f5f5f] sm:text-[13px]">
              {userEmail}
            </span>
          ) : null}
        </div>
      </div>

      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
        aria-label="Se déconnecter"
        className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#d8ef78] px-4 text-xs font-semibold text-black transition hover:bg-red-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-60 sm:h-12 sm:px-6 sm:text-sm"
      >
        {isMenuOpen ? (
          <span>{isLoggingOut ? "Déconnexion..." : "Se déconnecter"}</span>
        ) : (
          <LogOut className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </header>
  );
}