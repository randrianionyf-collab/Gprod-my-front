"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFactures } from "@/hooks/useFactures";
import { FactureApi } from "@/interfaces/facture.interface";
import { FactureForm } from "@/models/facture.model";
import { FactureFormFields } from "./FactureFormFields";
import { FactureTable } from "./FactureTable";
import { FactureDetails } from "./FactureDetails";
import { ConfirmDialog } from "@/components/common/Modal/ConfirmDialog";
import { useConfirmDelete } from "@/hooks/useConfirmDelete";
import PageHeader from "@/components/common/pageheader.tsx";
import { Modal } from "@/components/common/Modal";
import { useEntityModal } from "@/hooks/useEntityModal";
import FactureCanvasClient from "./FactureCanvasClient";

export function FactureView() {
  const router = useRouter();
  const {
    factures,
    clients,
    details,
    error,
    save,
    remove,
    fetchDetails,
    clearDetails,
    clearError
  } = useFactures();

  const confirmDelete = useConfirmDelete(remove);

  const { modal, openCreate, openEdit, openDetails, close } =
    useEntityModal<ProduitApi>();

  const isFormOpen = modal?.mode === "create" || modal?.mode === "edit";
  const isDetailsOpen = modal?.mode === "details";
  const editing = modal?.mode === "edit" ? modal.item : null;

  const [invoice, setInvoice] = useState<FactureApi | null>(null);

  function handleCreate() {
    clearError();
    openCreate();
  }

  function handleEdit(produit: FactureApi) {
    clearError();
    openEdit(produit);
  }

  function handleDetails(id: string) {
    clearError();
    openDetails(id);
    fetchDetails(id);
  }

  async function handleSubmit(form: FactureApi) {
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

  function handleGenerate() {
    if (!details) return;
  
    setInvoice(details);
    handleClose();
  }

  return (
    <div>
      {/*import PageHeader from "@/components/common/pageheader.tsx"; */}
      <PageHeader
        title="Facture"
        subtitle={`${factures.length} factures`}
        actionLabel="Nouveau facture"
        onAction={handleCreate}
      />


      {error && <p>{error}</p>}

      <FactureTable
        factures={factures}
        onDetails={handleDetails}
        onEdit={handleEdit}
        onDelete={confirmDelete.ask}
      />

      <Modal open={isFormOpen} onClose={handleClose} size="xl">
        {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
        <FactureFormFields
        clients={clients}
        editing={editing}
        onSubmit={handleSubmit}
        onCancel={handleClose}
        />
      </Modal>

      <Modal open={isDetailsOpen} onClose={handleClose} size="xl">
        {error ? (
          <p className="text-sm text-red-600">{error}</p>
        ) : details ? (
          <FactureDetails
            details={details}
            onClose={handleClose}
            onGenerate={handleGenerate}
          />
        ) : (
          <p className="text-sm text-zinc-500">Chargement des détails…</p>
        )}
      </Modal>

      <Modal open={invoice !== null} onClose={() => setInvoice(null)} size="xl">
        {invoice && (
          <FactureCanvasClient
            facture={invoice}
            onClose={() => setInvoice(null)}
          />
        )}
      </Modal>

      <ConfirmDialog
        open={confirmDelete.open}
        title="Supprimer cette facture ?"
        message="La facture sera définitivement supprimé. Cette action est irréversible."
        loading={confirmDelete.loading}
        error={confirmDelete.failed ? error : ""}
        onConfirm={confirmDelete.confirm}
        onCancel={confirmDelete.cancel}
      />
    </div>
  );
}