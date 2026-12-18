"use client";

import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import {
  CategorieOptionApi,
  FournisseurOptionApi,
  ProduitApi,
} from "@/interfaces/produit.interface";
import { ProduitForm, emptyProduitForm } from "@/models/produit.model";
import { toProduitForm } from "@/lib/produit.mapper";
import { EntityFormCard, FORM_STYLES } from "@/components/common/EntityFormCard";

interface Props {
  categories: CategorieOptionApi[];
  fournisseurs: FournisseurOptionApi[];
  editing: ProduitApi | null;
  onSubmit: (form: ProduitForm) => Promise<boolean>;
  onCancel: () => void;
}

export function ProduitFormFields({
  categories,
  fournisseurs,
  editing,
  onSubmit,
  onCancel,
}: Props) {
  const [form, setForm] = useState(emptyProduitForm);

  useEffect(() => {
    setForm(editing ? toProduitForm(editing) : emptyProduitForm);
  }, [editing]);

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleFournisseur(id: string) {
    if (form.fournisseurIds.includes(id)) {
      setForm({
        ...form,
        fournisseurIds: form.fournisseurIds.filter((item) => item !== id),
      });
    } else {
      setForm({ ...form, fournisseurIds: [...form.fournisseurIds, id] });
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const success = await onSubmit(form);
    if (success) {
      setForm(emptyProduitForm);
    }
  }

  const selectedCount = form.fournisseurIds.length;

  const asideContent = (
    <div className="bg-white rounded-2xl border border-zinc-200/80 p-6 flex flex-col justify-between min-h-[380px] shadow-xs">
      <div className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-zinc-900">Fournisseurs</h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            Cochez les fournisseurs de ce produit.
          </p>
        </div>

        <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
          {fournisseurs.map((fournisseur) => {
            const checked = form.fournisseurIds.includes(fournisseur.id);
            const count =
              (fournisseur as { _count?: { produits?: number }; produitsCount?: number })
                ._count?.produits ??
              (fournisseur as { produitsCount?: number }).produitsCount;

            return (
              <label
                key={fournisseur.id}
                className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 cursor-pointer transition ${
                  checked
                    ? "border-zinc-900 bg-[#f4f9e6]"
                    : "border-zinc-200 bg-[#f9fafb] hover:border-zinc-300"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleFournisseur(fournisseur.id)}
                    className="h-4 w-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900 accent-[#18181b]"
                  />
                  <span className="text-sm font-medium text-zinc-800 truncate">
                    {fournisseur.nom}
                  </span>
                </div>

                {typeof count === "number" && (
                  <span className="text-xs text-zinc-400 shrink-0">
                    {count} produits
                  </span>
                )}
              </label>
            );
          })}
        </div>
      </div>

      <div className="pt-4 mt-4 border-t border-zinc-100">
        <p className="text-xs text-zinc-400">
          {selectedCount === 0
            ? "Aucun fournisseur sélectionné"
            : `${selectedCount} fournisseur${selectedCount > 1 ? "s" : ""} sélectionné${selectedCount > 1 ? "s" : ""}`}
        </p>
      </div>
    </div>
  );

  return (
    <EntityFormCard
      formId="produit-form"
      title={editing ? "Modifier un produit" : "Ajouter un produit"}
      subtitle="Renseignez les informations du produit et son stock."
      isEditing={Boolean(editing)}
      submitLabel={editing ? "Enregistrer" : "Enregistrer le produit"}
      onSubmit={handleSubmit}
      onCancel={onCancel}
      aside={asideContent}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="code" className={FORM_STYLES.label}>
            Code produit
          </label>
          <input
            id="code"
            name="code"
            placeholder="PRD-0000"
            value={form.code}
            onChange={handleChange}
            required
            className={FORM_STYLES.input}
          />
        </div>

        <div>
          <label htmlFor="nom" className={FORM_STYLES.label}>
            Nom du produit
          </label>
          <input
            id="nom"
            name="nom"
            placeholder="Ex. Riz Makalioka 5 kg"
            value={form.nom}
            onChange={handleChange}
            required
            className={FORM_STYLES.input}
          />
        </div>
      </div>

      <div>
        <label htmlFor="description" className={FORM_STYLES.label}>
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          placeholder="Décrivez brièvement le produit"
          value={form.description}
          onChange={handleChange}
          className={`${FORM_STYLES.input} resize-none`}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="prix" className={FORM_STYLES.label}>
            Prix (Ar)
          </label>
          <input
            id="prix"
            type="number"
            name="prix"
            placeholder="0"
            min={0}
            step="0.01"
            value={form.prix}
            onChange={handleChange}
            required
            className={FORM_STYLES.input}
          />
        </div>

        <div>
          <label htmlFor="stock" className={FORM_STYLES.label}>
            Stock
          </label>
          <input
            id="stock"
            type="number"
            name="stock"
            placeholder="0"
            min={0}
            value={form.stock}
            onChange={handleChange}
            required
            className={FORM_STYLES.input}
          />
        </div>

        <div>
          <label htmlFor="categorieId" className={FORM_STYLES.label}>
            Catégorie
          </label>
          <select
            id="categorieId"
            name="categorieId"
            value={form.categorieId}
            onChange={handleChange}
            required
            className={FORM_STYLES.input}
          >
            <option value="">Choisir une catégorie</option>
            {categories.map((categorie) => (
              <option key={categorie.id} value={categorie.id}>
                {categorie.nom}
              </option>
            ))}
          </select>
        </div>
      </div>
    </EntityFormCard>
  );
}