"use client";

import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import { UserApi } from "@/interfaces/user.interface";
import { UserForm, emptyUserForm } from "@/models/user.model";
import { toUserForm } from "@/lib/user.mapper";
import { EntityFormCard, FORM_STYLES } from "@/components/common/EntityFormCard";

interface Props {
  editing: UserApi | null;
  onSubmit: (form: UserForm) => Promise<boolean>;
  onCancel: () => void;
}

export function UserFormFields({ editing, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState(emptyUserForm);

  useEffect(() => {
    setForm(editing ? toUserForm(editing) : emptyUserForm);
  }, [editing]);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const success = await onSubmit(form);
    if (success) {
      setForm(emptyUserForm);
    }
  }

  return (
    <EntityFormCard
      title={editing ? "Modifier un utilisateur" : "Ajouter un utilisateur"}
      subtitle="Renseignez les informations du compte."
      isEditing={Boolean(editing)}
      onSubmit={handleSubmit}
      onCancel={onCancel}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="firstName" className={FORM_STYLES.label}>
            Prénom
          </label>
          <input
            id="firstName"
            name="firstName"
            placeholder="Prénom"
            value={form.firstName}
            onChange={handleChange}
            required
            className={FORM_STYLES.input}
          />
        </div>

        <div>
          <label htmlFor="lastName" className={FORM_STYLES.label}>
            Nom
          </label>
          <input
            id="lastName"
            name="lastName"
            placeholder="Nom"
            value={form.lastName}
            onChange={handleChange}
            required
            className={FORM_STYLES.input}
          />
        </div>
      </div>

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
          required
          className={FORM_STYLES.input}
        />
      </div>

      <div>
        <label htmlFor="password" className={FORM_STYLES.label}>
          Mot de passe
        </label>
        <input
          id="password"
          type="password"
          name="password"
          placeholder="Mot de passe"
          value={form.password}
          onChange={handleChange}
          required={!editing}
          className={FORM_STYLES.input}
        />
      </div>
    </EntityFormCard>
  );
}