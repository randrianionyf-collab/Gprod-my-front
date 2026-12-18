Oui, tout à fait ! On peut créer un composant de formulaire générique EntityFormCard (ou ResourceForm) qui unifie le style carte (rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs), les champs stylisés (rounded-xl border border-zinc-200 bg-[#f9fafb] px-3.5 py-2.5 text-sm), les boutons (#D9F473 / #c7e576 en vert lime et Annuler), tout en laissant chaque formulaire passer ses champs spécifiques (children ou un tableau de configuration de champs).
(Note au passage sur ProviderFormFields.tsx : ligne 35, setForm(emptyClientForm) utilise emptyClientForm au lieu de emptyProviderForm — à corriger pour éviter une erreur de référence.)
1. Composant commun : components/EntityFormCard.tsx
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
          : "max-w-3xl"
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
          {isEditing && onCancel && (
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

2. Classes réutilisables pour les inputs / labels / selects
Tu peux exporter des constantes de style (ou un petit helper FormField) pour garder exactement le même rendu sur tous les champs :
export const FORM_STYLES = {
  label: "block text-xs font-semibold text-zinc-700 mb-1.5",
  input:
    "w-full rounded-xl border border-zinc-200 bg-[#f9fafb] px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none transition",
};

3. Exemples d'application sur tes formulaires
ClientFormFields.tsx
"use client";

import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import { ClientApi } from "@/interfaces/client.interface";
import { ClientForm, emptyClientForm } from "@/models/client.model";
import { toClientForm } from "@/lib/client.mapper";
import { EntityFormCard, FORM_STYLES } from "@/components/EntityFormCard";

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
          <input id="telephone" name="telephone" placeholder="Téléphone" value={form.telephone} onChange={handleChange} className={FORM_STYLES.input} />
        </div>
      </div>

      <div>
        <label htmlFor="adresse" className={FORM_STYLES.label}>Adresse</label>
        <input id="adresse" name="adresse" placeholder="Adresse" value={form.adresse} onChange={handleChange} className={FORM_STYLES.input} />
      </div>
    </EntityFormCard>
  );
}

CategoryFormFields.tsx
"use client";

import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import { CategoryApi } from "@/interfaces/category.interface";
import { CategoryForm, emptyCategoryForm } from "@/models/category.model";
import { toCategoryForm } from "@/lib/category.mapper";
import { EntityFormCard, FORM_STYLES } from "@/components/EntityFormCard";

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

Le même modèle s'applique directement à FactureFormFields, ProviderFormFields (en corrigeant emptyProviderForm), UserFormFields, et même ProduitFormFields (en passant la colonne fournisseurs dans la prop aside).
Veux-tu que je te donne aussi la version adaptée pour FactureFormFields, ProviderFormFields et UserFormFields ?


Voici les versions adaptées avec EntityFormCard et FORM_STYLES pour FactureFormFields, ProviderFormFields et UserFormFields, ainsi que l'adaptation de ProduitFormFields avec aside pour tout harmoniser.
1. FactureFormFields.tsx
"use client";

import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import { ClientOptionApi, FactureApi } from "@/interfaces/facture.interface";
import { FactureForm, emptyFactureForm } from "@/models/facture.model";
import { toFactureForm } from "@/lib/facture.mapper";
import { EntityFormCard, FORM_STYLES } from "@/components/EntityFormCard";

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

2. ProviderFormFields.tsx
"use client";

import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import { ProviderApi } from "@/interfaces/provider.interface";
import { ProviderForm, emptyProviderForm } from "@/models/provider.model";
import { toProviderForm } from "@/lib/provider.mapper";
import { EntityFormCard, FORM_STYLES } from "@/components/EntityFormCard";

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

3. UserFormFields.tsx
"use client";

import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import { UserApi } from "@/interfaces/user.interface";
import { UserForm, emptyUserForm } from "@/models/user.model";
import { toUserForm } from "@/lib/user.mapper";
import { EntityFormCard, FORM_STYLES } from "@/components/EntityFormCard";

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

4. ProduitFormFields.tsx (avec EntityFormCard + aside)
"use client";

import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import {
  CategorieOptionApi,
  FournisseurOptionApi,
  ProduitApi,
} from "@/interfaces/produit.interface";
import { ProduitForm, emptyProduitForm } from "@/models/produit.model";
import { toProduitForm } from "@/lib/produit.mapper";
import { EntityFormCard, FORM_STYLES } from "@/components/EntityFormCard";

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

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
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

Tous les formulaires partagent désormais la même structure visuelle et la même logique de boutons (Enregistrer / Ajouter + Annuler).
