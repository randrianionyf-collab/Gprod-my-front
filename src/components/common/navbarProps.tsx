"use client";
import SubmitButton from "@/components/common/SubmitButton";

interface NavbarProps {
  firstName: string;
  lastName: string;
  userEmail: string;
  onLogout: () => void;
}

export default function NavbarProps({
  firstName,
  lastName,
  userEmail,
  onLogout,
}: NavbarProps) {
  
  const initials = `${lastName.charAt(0)}${firstName.charAt(0)}`.toUpperCase();

  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#222] text-base font-bold text-[#d9ef6b]">
          {initials}
        </span>

        <div className="flex flex-col">
          <span className="text-[15px] font-semibold text-[#1c1c1c]">
            {lastName} {firstName}
          </span>
          <span className="text-[13px] text-[#5f5f5f]">{userEmail}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">

        <button
          onClick={onLogout}
          className="h-13 rounded-full bg-[#d8ef78] px-6 text-sm font-semibold text-black hover:bg-red-800 hover:text-white"
        >
          Se déconnecter
        </button>
      </div>
    </header>
  );
}