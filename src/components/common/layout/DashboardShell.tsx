"use client"

import { useCallback, useState } from "react"
import Sidebar from "./Sidebar"
import Navbar from "./Navbar"

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  const closeSidebar = useCallback(() => setOpen(false), [])

  return (
    <div className="min-h-screen bg-zinc-100 lg:flex">
      <Sidebar open={open} onClose={closeSidebar} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar onMenuClick={() => setOpen(true)} />

        <main className="flex-1 bg-zinc-200 p-4 lg:mx-2 lg:mb-2 lg:rounded-[1.75rem] lg:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}