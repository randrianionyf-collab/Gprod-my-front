"use client";

import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import { ProviderApi } from "@/interfaces/provider.interface";
import { ProviderForm, emptyProviderForm } from "@/models/provider.model";
import { toProviderForm } from "@/lib/provider.mapper";
import { EntityFormCard, FORM_STYLES } from "@/components/common/EntityFormCard";

interface Props {
  editing: ProviderApi | null;
  onSubmit: (form: ProviderForm) => Promise<boolean>;
  onCancel: () => void;
}

export function ProviderFormFields({ editing, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState(emptyProviderForm);

  useEffect(() => {
    setForm(editing ? toProviderForm(editing) : emptyProviderForm);
  }, [editing]);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const success = await onSubmit(form);
    if (success) {
      setForm(emptyProviderForm);
    }
  }

  return (
    <EntityFormCard
      title={editing ? "Modifier un fournisseur" : "Ajouter un fournisseur"}
      subtitle="Renseignez les coordonnées du fournisseur."
      isEditing={Boolean(editing)}
      onSubmit={handleSubmit}
      onCancel={onCancel}
    >
      <div>
        <label htmlFor="nom" className={FORM_STYLES.label}>
          Nom
        </label>
        <input
          id="nom"
          name="nom"
          placeholder="Nom"
          value={form.nom}
          onChange={handleChange}
          required
          className={FORM_STYLES.input}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className={FORM_STYLES.label}>
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className={FORM_STYLES.input}
          />
        </div>

        <div>
          <label htmlFor="telephone" className={FORM_STYLES.label}>
            Téléphone
          </label>
          <input
            id="telephone"
            name="telephone"
            placeholder="Téléphone"
            value={form.telephone}
            onChange={handleChange}
            className={FORM_STYLES.input}
          />
        </div>
      </div>

      <div>
        <label htmlFor="adresse" className={FORM_STYLES.label}>
          Adresse
        </label>
        <input
          id="adresse"
          name="adresse"
          placeholder="Adresse"
          value={form.adresse}
          onChange={handleChange}
          className={FORM_STYLES.input}
        />
      </div>
    </EntityFormCard>
  );
}