"use client"

import { Menu, Search } from "lucide-react"
import ProfileMenu from "./ProfileMenu"

type NavbarProps = {
  onMenuClick: () => void
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 bg-zinc-100 px-4 py-3 lg:px-6">
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Ouvrir le menu"
        aria-controls="main-sidebar"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-white lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="relative hidden max-w-sm flex-1 sm:block">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input
          type="search"
          placeholder="Rechercher..."
          aria-label="Rechercher"
          className="h-11 w-full rounded-full bg-white pl-11 pr-4 text-sm outline-none focus:ring-2 focus:ring-lime-300"
        />
      </div>

      <div className="ml-auto">
        <ProfileMenu />
      </div>
    </header>
  )
}