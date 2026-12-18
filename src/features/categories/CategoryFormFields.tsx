"use client";

import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import { CategoryApi } from "@/interfaces/category.interface";
import { CategoryForm, emptyCategoryForm } from "@/models/category.model";
import { toCategoryForm } from "@/lib/category.mapper";
import { EntityFormCard, FORM_STYLES } from "@/components/common/EntityFormCard";

interface Props {
  categories: CategoryApi[];
  editing: CategoryApi | null;
  onSubmit: (form: CategoryForm) => Promise<boolean>;
  onCancel: () => void;
}

export function CategoryFormFields({
  categories,
  editing,
  onSubmit,
  onCancel,
}: Props) {
  const [form, setForm] = useState(emptyCategoryForm);

  useEffect(() => {
    setForm(editing ? toCategoryForm(editing) : emptyCategoryForm);
  }, [editing]);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const success = await onSubmit(form);
    if (success) {
      setForm(emptyCategoryForm);
    }
  }

  return (
    <EntityFormCard
      title={editing ? "Modifier une catégorie" : "Ajouter une catégorie"}
      isEditing={Boolean(editing)}
      onSubmit={handleSubmit}
      onCancel={onCancel}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="code" className={FORM_STYLES.label}>Code</label>
          <input id="code" name="code" placeholder="Code" value={form.code} onChange={handleChange} required className={FORM_STYLES.input} />
        </div>
        <div>
          <label htmlFor="nom" className={FORM_STYLES.label}>Nom</label>
          <input id="nom" name="nom" placeholder="Nom" value={form.nom} onChange={handleChange} required className={FORM_STYLES.input} />
        </div>
      </div>

      <div>
        <label htmlFor="description" className={FORM_STYLES.label}>Description</label>
        <input id="description" name="description" placeholder="Description" value={form.description} onChange={handleChange} className={FORM_STYLES.input} />
      </div>

      <div>
        <label htmlFor="parentId" className={FORM_STYLES.label}>Catégorie parente</label>
        <select id="parentId" name="parentId" value={form.parentId} onChange={handleChange} className={FORM_STYLES.input}>
          <option value="">Aucune catégorie parente</option>
          {categories
            .filter((categorie) => categorie.id !== editing?.id)
            .map((categorie) => (
              <option key={categorie.id} value={categorie.id}>
                {categorie.nom}
              </option>
            ))}
        </select>
      </div>
    </EntityFormCard>
  );
}