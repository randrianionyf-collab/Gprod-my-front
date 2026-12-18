"use client";

import { ReactNode } from "react";
import { SessionProvider } from "next-auth/react";
import AuthSync from "@/components/common/AuthSync";

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <SessionProvider refetchInterval={5 * 60} refetchOnWindowFocus>
      <AuthSync />
      {children}
    </SessionProvider>
  );
}