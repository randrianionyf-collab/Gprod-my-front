"use client";

import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import { ClientOptionApi, FactureApi } from "@/interfaces/facture.interface";
import { FactureForm, emptyFactureForm } from "@/models/facture.model";
import { toFactureForm } from "@/lib/facture.mapper";
import { EntityFormCard, FORM_STYLES } from "@/components/common/EntityFormCard";

interface Props {
  clients: ClientOptionApi[];
  editing: FactureApi | null;
  onSubmit: (form: FactureForm) => Promise<boolean>;
  onCancel: () => void;
}

export function FactureFormFields({
  clients,
  editing,
  onSubmit,
  onCancel,
}: Props) {
  const [form, setForm] = useState(emptyFactureForm);

  useEffect(() => {
    setForm(editing ? toFactureForm(editing) : emptyFactureForm);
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
      setForm(emptyFactureForm);
    }
  }

  return (
    <EntityFormCard
      title={editing ? "Modifier une facture" : "Ajouter une facture"}
      subtitle="Renseignez les informations de facturation."
      isEditing={Boolean(editing)}
      onSubmit={handleSubmit}
      onCancel={onCancel}
    >
      <div>
        <label htmlFor="clientId" className={FORM_STYLES.label}>
          Client
        </label>
        <select
          id="clientId"
          name="clientId"
          value={form.clientId}
          onChange={handleChange}
          required
          className={FORM_STYLES.input}
        >
          <option value="">Choisir un client</option>
          {clients.map((client) => (
            <option key={client.id} value={client.id}>
              {client.nom}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="montantTotal" className={FORM_STYLES.label}>
            Montant total (Ar)
          </label>
          <input
            id="montantTotal"
            type="number"
            name="montantTotal"
            placeholder="0"
            min={0}
            step="0.01"
            value={form.montantTotal}
            onChange={handleChange}
            required
            className={FORM_STYLES.input}
          />
        </div>

        <div>
          <label htmlFor="dateFacture" className={FORM_STYLES.label}>
            Date de facture
          </label>
          <input
            id="dateFacture"
            type="date"
            name="dateFacture"
            value={form.dateFacture}
            onChange={handleChange}
            className={FORM_STYLES.input}
          />
        </div>
      </div>

      <div>
        <label htmlFor="statut" className={FORM_STYLES.label}>
          Statut
        </label>
        <select
          id="statut"
          name="statut"
          value={form.statut}
          onChange={handleChange}
          className={FORM_STYLES.input}
        >
          <option value="en_attente">En attente</option>
          <option value="payee">Payée</option>
          <option value="annulee">Annulée</option>
        </select>
      </div>
    </EntityFormCard>
  );
}