"use client";

import React, { useEffect, useState } from "react";
import SideBar from "@/components/common/sidebar";
import Navbar from "@/components/common/navbar";

interface PrivateShellProps {
  children: React.ReactNode;
  firstName: string;
  lastName: string;
  userEmail: string;
  onLogout: () => void | Promise<void>;
}

export default function PrivateShell({
  children,
  firstName,
  lastName,
  userEmail,
  onLogout,
}: PrivateShellProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="min-h-screen bg-gray-200 font-sans lg:pl-64">
      <SideBar isOpen={isOpen} onClose={() => setIsOpen(false)} />

      <div className="flex min-h-screen flex-1 flex-col px-3 py-4 sm:px-6">
        <Navbar
          firstName={firstName}
          lastName={lastName}
          userEmail={userEmail}
          isMenuOpen={isOpen}
          onToggleMenu={() => setIsOpen((prev) => !prev)}
          onLogout={onLogout}
        />

        <main className="flex-1 pt-6">{children}</main>
      </div>
    </div>
  );
}