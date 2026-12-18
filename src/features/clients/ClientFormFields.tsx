"use client";

import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import { ClientApi } from "@/interfaces/client.interface";
import { ClientForm, emptyClientForm } from "@/models/client.model";
import { toClientForm } from "@/lib/client.mapper";
import { EntityFormCard, FORM_STYLES } from "@/components/common/EntityFormCard";

interface Props {
  editing: ClientApi | null;
  onSubmit: (form: ClientForm) => Promise<boolean>;
  onCancel: () => void;
}

export function ClientFormFields({ editing, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState(emptyClientForm);

  useEffect(() => {
    setForm(editing ? toClientForm(editing) : emptyClientForm);
  }, [editing]);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const success = await onSubmit(form);
    if (success) {
      setForm(emptyClientForm);
    }
  }

  return (
    <EntityFormCard
      title={editing ? "Modifier un client" : "Ajouter un client"}
      subtitle="Renseignez les coordonnées du client."
      isEditing={Boolean(editing)}
      onSubmit={handleSubmit}
      onCancel={onCancel}
    >
      <div>
        <label htmlFor="nom" className={FORM_STYLES.label}>Nom</label>
        <input id="nom" name="nom" placeholder="Nom" value={form.nom} onChange={handleChange} required className={FORM_STYLES.input} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className={FORM_STYLES.label}>Email</label>
          <input id="email" type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} className={FORM_STYLES.input} />
        </div>
        <div>
          <label htmlFor="telephone" className={FORM_STYLES.label}>Téléphone</label>
          <input type="tel" id="telephone" name="telephone" pattern="[0-9]{3} [0-9]{2} [0-9]{3} [0-9]{2}" placeholder="033 00 000 00" value={form.telephone} onChange={handleChange} className={FORM_STYLES.input} />
        </div>
      </div>

      <div>
        <label htmlFor="adresse" className={FORM_STYLES.label}>Adresse</label>
        <input id="adresse" name="adresse" placeholder="Adresse" value={form.adresse} onChange={handleChange} className={FORM_STYLES.input} />
      </div>
    </EntityFormCard>
  );
}