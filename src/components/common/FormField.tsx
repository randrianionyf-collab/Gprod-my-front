"use client";

import { InputHTMLAttributes, useState } from "react";
import { UseFormRegisterReturn } from "react-hook-form";

interface FormFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "name"> {
  id: string;
  label: string;
  registration: UseFormRegisterReturn;
  errorMessage?: string;
}

export function FormField({
  id,
  label,
  type = "text",
  registration,
  errorMessage,
  className = "",
  ...props
}: FormFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  const isPasswordField = type === "password";
  const resolvedType = isPasswordField
    ? showPassword
      ? "text"
      : "password"
    : type;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-medium text-zinc-700 sm:text-sm"
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          type={resolvedType}
          {...registration}
          {...props}
          aria-invalid={!!errorMessage}
          className={`w-full rounded-xl border bg-[#f7f8fa] py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition focus:bg-white focus:outline-none focus:ring-2 ${
            isPasswordField ? "pl-3.5 pr-11 sm:pl-4 sm:pr-12" : "px-3.5 sm:px-4"
          } ${
            errorMessage
              ? "border-red-500 focus:border-red-600 focus:ring-red-500/15"
              : "border-zinc-200 focus:border-zinc-950 focus:ring-zinc-950/10"
          } ${className}`}
        />

        {isPasswordField && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={
              showPassword
                ? "Masquer le mot de passe"
                : "Afficher le mot de passe"
            }
            aria-pressed={showPassword}
            className="absolute inset-y-0 right-0 flex cursor-pointer items-center justify-center px-3 text-zinc-500 transition hover:text-zinc-900 focus:outline-none"
          >
            {showPassword ? (
              /* Œil ouvert */
              <svg
                className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            ) : (
              /* Œil fermé (barré) */
              <svg
                className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
                <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
                <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
                <path d="m2 2 20 20" />
              </svg>
            )}
          </button>
        )}
      </div>

      {errorMessage && (
        <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {errorMessage}
        </p>
      )}
    </div>
  );
}