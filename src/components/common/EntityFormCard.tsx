"use client";

import { FormEvent, ReactNode } from "react";

interface EntityFormCardProps {
  title: string;
  subtitle?: string;
  isEditing: boolean;
  submitLabel?: string;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onCancel?: () => void;
  children: ReactNode;
  aside?: ReactNode;
  formId?: string;
}

export function EntityFormCard({
  title,
  subtitle,
  isEditing,
  submitLabel,
  onSubmit,
  onCancel,
  children,
  aside,
  formId,
}: EntityFormCardProps) {
  const buttonText = submitLabel ?? (isEditing ? "Enregistrer" : "Ajouter");

  return (
    <form
      id={formId}
      onSubmit={onSubmit}
      className={
        aside
          ? "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          : "w-full"
      }
    >
      <div
        className={`${
          aside ? "lg:col-span-7" : "w-full"
        } bg-white rounded-2xl border border-zinc-200/80 p-6 space-y-5 shadow-xs`}
      >
        <div>
          <h2 className="text-base font-bold text-zinc-900">{title}</h2>
          {subtitle && (
            <p className="text-xs text-zinc-400 mt-0.5">{subtitle}</p>
          )}
        </div>

        <div className="space-y-4">{children}</div>

        <div className="pt-4 border-t border-zinc-100 flex items-center justify-end gap-2.5">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 rounded-full border border-zinc-200 text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition cursor-pointer"
            >
              Annuler
            </button>
          )}
          <button
            type="submit"
            className="px-5 py-2 rounded-full bg-[#D9F473] hover:bg-[#cde962] text-xs font-semibold text-[#1E1E1E] transition cursor-pointer"
          >
            {buttonText}
          </button>
        </div>
      </div>

      {aside && <div className="lg:col-span-5">{aside}</div>}
    </form>
  );
}

export const FORM_STYLES = {
  label: "block text-xs font-semibold text-zinc-700 mb-1.5",
  input:
    "w-full rounded-xl border border-zinc-200 bg-[#f9fafb] px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none transition",
};