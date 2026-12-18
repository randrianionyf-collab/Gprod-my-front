"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLogin } from "@/hooks/useLogin";
import { LoginSchema, LoginInput } from "@/schemas/LoginSchema";
import { AuthShell } from "./AuthShell";
import { AuthHeader } from "./AuthHeader";
import { FormField } from "@/components/common/FormField";
import { AuthModal } from "./AuthModal";
import { AuthSubmitButton } from "./AuthSubmitButton";

export function LoginForm() {
  const { login, error, clearError } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { email: "", password: "" },
  });

  return (
    <>
      <AuthShell>
        <AuthHeader
          badge="Espace membre"
          title="Connexion"
          subtitle="Saisissez votre email et votre mot de passe."
        />

        <form
          onSubmit={handleSubmit(login)}
          noValidate
          className="space-y-4 sm:space-y-5"
        >
          <FormField
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="nom@exemple.com"
            registration={register("email")}
            errorMessage={errors.email?.message}
          />

          <FormField
            id="password"
            label="Mot de passe"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            registration={register("password")}
            errorMessage={errors.password?.message}
          />

          <AuthSubmitButton
            isSubmitting={isSubmitting}
            idleText="Se connecter"
            loadingText="Connexion..."
          />
        </form>
      </AuthShell>

     <AuthModal error={error} onClose={clearError} />
    </>
  );
}