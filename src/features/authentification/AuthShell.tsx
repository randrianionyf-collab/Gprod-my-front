import { ReactNode } from "react";

interface AuthShellProps {
  children: ReactNode;
}

export function AuthShell({ children }: AuthShellProps) {
  return (
    <main className="flex min-h-dvh w-full items-center justify-center bg-zinc-200 px-4 py-6 sm:px-6 sm:py-10">
      <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-300/80 sm:max-w-md sm:rounded-3xl sm:p-8">
        {children}
      </div>
    </main>
  );
}