"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { LoginInput } from "@/schemas/LoginSchema";

export function useLogin() {
  const router = useRouter();
  const [error, setError] = useState("");


  async function login(values: LoginInput) {
    setError("");
  
    try {
      const result = await signIn("credentials", {
        ...values,
        redirect: false,
      });
  
      if (result?.error) {
        setError("Email ou mot de passe incorrect");
        return;
      }
  
      router.replace("/dashboard");
      router.refresh();
  
    } catch {
      setError("Impossible de contacter le serveur.");
    }
  }


  function clearError() {
    setError("");
  }

  return { login, error, clearError };
  
}