
"use client"

import { LogOut } from "lucide-react"
import { signOut, useSession } from "next-auth/react"
import { useEffect, useRef, useState } from "react"

export default function ProfileMenu() {
  const { data: session } = useSession()
  const [open, setOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // La session expose firstName / lastName (voir auth.ts), pas "name"
  const firstName = session?.user?.firstName?.trim() ?? ""
  const lastName = session?.user?.lastName?.trim() ?? ""
  const email = session?.user?.email ?? ""

  const displayName =
    [firstName, lastName].filter(Boolean).join(" ") || "Utilisateur"
  const initials =
    `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() ||
    email.charAt(0).toUpperCase() ||
    "?"

  useEffect(() => {
    if (!open) return

    const handleClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }

    document.addEventListener("mousedown", handleClick)
    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("mousedown", handleClick)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open])

  const handleLogout = async () => {
    if (loggingOut) return
    setLoggingOut(true)
    await signOut({ callbackUrl: "/login" })
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Menu du profil"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-900 text-sm font-bold text-lime-300 transition hover:bg-zinc-700"
      >
        {initials}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-2 w-64 rounded-2xl bg-white p-4 shadow-xl"
        >
          <div className="border-b border-zinc-200 pb-3">
            <p className="truncate text-sm font-semibold text-zinc-900">
              {displayName}
            </p>
            {email && (
              <p className="truncate text-xs text-zinc-500">{email}</p>
            )}
          </div>

          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            disabled={loggingOut}
            className="mt-3 flex w-full items-center gap-2 rounded-full bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700 disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" />
            {loggingOut ? "Déconnexion..." : "Se déconnecter"}
          </button>
        </div>
      )}
    </div>
  )
}