"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useProviders } from "@/hooks/useProviders";
import { ProviderApi } from "@/interfaces/provider.interface";
import { ProviderForm } from "@/models/provider.model";
import { ProviderFormFields } from "./ProviderFormFields";
import { ProviderTable } from "./ProviderTable";
import { ProviderDetails } from "./ProviderDetails";
import { ConfirmDialog } from "@/components/common/Modal/ConfirmDialog";
import { useConfirmDelete } from "@/hooks/useConfirmDelete";
import PageHeader from "@/components/common/pageheader.tsx";
import { Modal } from "@/components/common/Modal";
import { useEntityModal } from "@/hooks/useEntityModal";

export function ProviderView() {
  const router = useRouter();
  const {
    providers,
    details,
    error,
    save,
    remove,
    fetchDetails,
    clearDetails,
    clearError
  } = useProviders();

  const confirmDelete = useConfirmDelete(remove);

  const { modal, openCreate, openEdit, openDetails, close } =
    useEntityModal<ProduitApi>();

  const isFormOpen = modal?.mode === "create" || modal?.mode === "edit";
  const isDetailsOpen = modal?.mode === "details";
  const editing = modal?.mode === "edit" ? modal.item : null;

  function handleCreate() {
    clearError();
    openCreate();
  }

  function handleEdit(produit: ProduitApi) {
    clearError();
    openEdit(produit);
  }

  function handleDetails(id: string) {
    clearError();
    openDetails(id);
    fetchDetails(id);
  }

  async function handleSubmit(form: ProduitForm) {
    const success = await save(editing?.id ?? null, form);

    if (success) {
      handleClose();
    }

    return success;
  }

  function handleClose() {
    close();
    clearDetails();
  }


  return (
    <div>
      {/*import PageHeader from "@/components/common/pageheader.tsx"; */}
      <PageHeader
        title="Fournisseur"
        subtitle={`${providers.length} fournisseurs`}
        actionLabel="Nouveau fournisseur"
        onAction={() => router.push("/providers/nouveau")}
      />

      {error && <p>{error}</p>}

      <ProviderTable
        providers={providers}
        onDetails={handleDetails}
        onEdit={handleEdit}
        onDelete={confirmDelete.ask}
      />

      <Modal open={isFormOpen} onClose={handleClose} size="xl">
        {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
        <ProviderFormFields
        editing = {editing}
        onSubmit = {handleSubmit}
        onCancel = {handleClose}
        />
      </Modal>

      <Modal open={isDetailsOpen} onClose={handleClose} size="xl">
        {error ? (
          <p className="text-sm text-red-600">{error}</p>
        ) : details ? (
           <ProviderDetails details={details} onClose={clearDetails} />
        ) : (
          <p className="text-sm text-zinc-500">Chargement des détails…</p>
        )}
      </Modal>

      <ConfirmDialog
        open={confirmDelete.open}
        title="Supprimer ce fournisseur ?"
        message="Le fournisseur sera définitivement supprimé. Cette action est irréversible."
        loading={confirmDelete.loading}
        error={confirmDelete.failed ? error : ""}
        onConfirm={confirmDelete.confirm}
        onCancel={confirmDelete.cancel}
      />
    </div>
  );
}
