"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useClients } from "@/hooks/useClients";
import { ClientApi } from "@/interfaces/client.interface";
import { ClientForm } from "@/models/client.model";
import { ClientFormFields } from "./ClientFormFields";
import { ClientTable } from "./ClientTable";
import { ClientDetails } from "./ClientDetails";
import { ConfirmDialog } from "@/components/common/Modal/ConfirmDialog";
import { useConfirmDelete } from "@/hooks/useConfirmDelete";
import PageHeader from "@/components/common/pageheader.tsx";
import { Modal } from "@/components/common/Modal";
import { useEntityModal } from "@/hooks/useEntityModal";


export function ClientView() {
  const router = useRouter();
  const {
    clients,
    details,
    error,
    save,
    remove,
    fetchDetails,
    clearDetails,
    clearError, 
  } = useClients();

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
        title="Client"
        subtitle={`${clients.length} clients`}
        actionLabel="Nouveau clients"
        onAction={handleCreate}
      />

      {error && <p>{error}</p>}

      <ClientTable
        clients={clients}
        onDetails={handleDetails}
        onEdit={handleEdit}
        onDelete={confirmDelete.ask}
      />

      <Modal open={isFormOpen} onClose={handleClose} size="xl">
        {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
        <ClientFormFields
        editing = {editing} 
        onSubmit = {handleSubmit}
        onCancel = {handleClose}
        />
      </Modal>

      <Modal open={isDetailsOpen} onClose={handleClose} size="xl">
        {error ? (
          <p className="text-sm text-red-600">{error}</p>
        ) : details ? (
           <ClientDetails details={details} onClose={clearDetails} />
        ) : (
          <p className="text-sm text-zinc-500">Chargement des détails…</p>
        )}
      </Modal>

      <ConfirmDialog
        open={confirmDelete.open}
        title="Supprimer ce client ?"
        message="Le client sera définitivement supprimé. Cette action est irréversible."
        loading={confirmDelete.loading}
        error={confirmDelete.failed ? error : ""}
        onConfirm={confirmDelete.confirm}
        onCancel={confirmDelete.cancel}
      />
    </div>
  );
}