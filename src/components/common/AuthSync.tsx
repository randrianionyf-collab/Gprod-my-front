"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useAuthStore } from "@/stores/auth.store";

export default function AuthSync() {
  const { data: session, status } = useSession();
  const setUser = useAuthStore((state) => state.setUser);
  const clearUser = useAuthStore((state) => state.clearUser);

  useEffect(() => {
    if (status === "authenticated" && session.user) {
      setUser({
        id: session.user.id,
        email: session.user.email ?? "",
        firstName: session.user.firstName,
        lastName: session.user.lastName,
      });
    }

    if (status === "unauthenticated") {
      clearUser();
    }
  }, [status, session, setUser, clearUser]);

  return null;
}