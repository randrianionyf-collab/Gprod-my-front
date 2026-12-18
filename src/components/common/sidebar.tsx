"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SideLink {
  label: string;
  href: string;
  badge?: string;
}

const sidelink: SideLink[] = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Produits", href: "/produits" },
  { label: "Catégories", href: "/categories" },
  { label: "Clients", href: "/clients" },
  { label: "Fournisseurs", href: "/providers" },
  { label: "Factures", href: "/factures" },
  { label: "Utilisateurs", href: "/users" },
];

interface NavLinksProps {
  onNavigate?: () => void;
}

interface SideBarProps {
  isOpen: boolean;
  onClose: () => void;
}

function NavLinks({ onNavigate }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Navigation principale">
      <ul className="space-y-1.5">
        {sidelink.map((s) => {
          const isActive =
            pathname === s.href || pathname.startsWith(`${s.href}/`);

          return (
            <li key={s.href}>
              <Link
                href={s.href}
                onClick={onNavigate}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                  isActive
                    ? "bg-white font-semibold text-zinc-950 shadow-sm"
                    : "font-medium text-zinc-400 hover:bg-white/5 hover:text-zinc-100"
                }`}
              >
                <span>{s.label}</span>
                {s.badge && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      isActive
                        ? "bg-zinc-950 text-white"
                        : "bg-[#d8ef78] text-zinc-950"
                    }`}
                  >
                    {s.badge}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default function SideBar({ isOpen, onClose }: SideBarProps) {
  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[1px] transition-opacity lg:hidden"
        />
      )}

      <aside
        id="main-sidebar"
        aria-label="Barre latérale"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col justify-between overflow-y-auto bg-[#121212] p-4 text-zinc-400 transition-transform duration-200 ease-out lg:z-30 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="mb-8 flex items-center justify-between px-2 pt-1">
            <span className="text-lg font-semibold tracking-tight text-white">
              GProd
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer le menu"
              className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white lg:hidden"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <Suspense fallback={<div className="h-64" />}>
            <NavLinks onNavigate={onClose} />
          </Suspense>
        </div>

        <div className="mt-6 rounded-2xl bg-[#d8ef78] p-4 text-zinc-950">
          <p className="text-sm font-bold">Espace Gestion</p>
          <p className="mt-1 text-xs text-zinc-800">
            Suivez vos stocks, factures et clients en temps réel.
          </p>
          <Link
            href="/factures"
            onClick={onClose}
            className="mt-3.5 flex w-full items-center justify-center rounded-xl bg-[#121212] px-3 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800"
          >
            Voir les factures
          </Link>
        </div>
      </aside>
    </>
  );
}