"use client"

import {
  Box,
  FileText,
  LayoutGrid,
  type LucideIcon,
  Tag,
  Truck,
  User,
  Users,
  X,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect } from "react"

type SidebarProps = {
  open: boolean
  onClose: () => void
}

type SidebarLink = {
  label: string
  href: string
  icon: LucideIcon
}

// Les href doivent correspondre aux dossiers de src/app/(private)/
const links: SidebarLink[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutGrid },
  { label: "Produits", href: "/produits", icon: Box },
  { label: "Catégories", href: "/categories", icon: Tag },
  { label: "Clients", href: "/clients", icon: Users },
  { label: "Fournisseurs", href: "/providers", icon: Truck },
  { label: "Factures", href: "/factures", icon: FileText },
  { label: "Utilisateurs", href: "/users", icon: User },
]

function isActivePath(pathname: string, href: string) {
  // /produits, /produits/nouveau, /produits/12/modifier... restent actifs
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname()

  // Échap pour fermer + blocage du scroll de la page quand le menu mobile est ouvert
  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [open, onClose])

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-30 bg-black/50 transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        id="main-sidebar"
        aria-label="Barre latérale"
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col overflow-y-auto bg-zinc-900 p-4 text-zinc-300 transition-[transform,visibility] duration-300 lg:sticky lg:h-screen lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full max-lg:invisible"
        }`}
      >
        <div className="flex items-center justify-between p-2">
          <div className="flex items-center gap-3">
            <div className="h-7 w-7 rounded-lg bg-lime-300" />
            <span className="text-xl font-bold text-white">GProd</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le menu"
            className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Navigation principale" className="mt-8 flex-1">
          <ul className="flex flex-col gap-2">
            {links.map((link) => {
              const active = isActivePath(pathname, link.href)
              const Icon = link.icon

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-full px-4 py-3 text-sm font-medium transition ${
                      active
                        ? "bg-white text-zinc-900"
                        : "hover:bg-zinc-800 hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="flex-1">{link.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="mt-6 rounded-2xl bg-lime-300 p-4 text-zinc-900">
          <h3 className="text-lg font-bold">Espace Gestion</h3>
          <p className="mt-1 text-xs">
            Suivez vos stocks, factures et clients en temps réel.
          </p>

          <Link
            href="/factures"
            onClick={onClose}
            className="mt-4 block rounded-full bg-zinc-900 py-3 text-center text-sm font-semibold text-white transition hover:bg-zinc-700"
          >
            Voir les factures
          </Link>
        </div>
      </aside>
    </>
  )
}
