"use client";

import { useProduits } from "@/hooks/useProduits";
import { useEntityModal } from "@/hooks/useEntityModal";
import { ProduitApi } from "@/interfaces/produit.interface";
import { ProduitForm } from "@/models/produit.model";
import { Modal } from "@/components/common/Modal";
import { ConfirmDialog } from "@/components/common/Modal/ConfirmDialog";
import { useConfirmDelete } from "@/hooks/useConfirmDelete";
import PageHeader from "@/components/common/pageheader";
import { ProduitTable } from "./ProduitTable";
import { ProduitFormFields } from "./ProduitFormFields";
import { ProduitDetails } from "./ProduitDetails";

export function ProduitView() {
  const {
    produits,
    categories,
    fournisseurs,
    details,
    error,
    save,
    remove,
    fetchDetails,
    clearDetails,
    clearError,
  } = useProduits();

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

  function handleClose() {
    close();
    clearDetails();
  }

  async function handleSubmit(form: ProduitForm) {
    const success = await save(editing?.id ?? null, form);

    if (success) {
      handleClose();
    }

    return success;
  }


  return (
    <div>
      <PageHeader
        title="Produits"
        subtitle={`${produits.length} produits au catalogue`}
        actionLabel="Nouveau produit"
        onAction={handleCreate}
      />

      {/* Erreur de la page (ex. suppression impossible) */}
      {error && !modal && <p className="mb-3 text-sm text-red-600">{error}</p>}

      <ProduitTable
        produits={produits}
        onDetails={handleDetails}
        onEdit={handleEdit}
        onDelete={confirmDelete.ask}
      />

      {/* Modale : créer / modifier */}
      <Modal open={isFormOpen} onClose={handleClose} size="xl">
        {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
        <ProduitFormFields
          categories={categories}
          fournisseurs={fournisseurs}
          editing={editing}
          onSubmit={handleSubmit}
          onCancel={handleClose}
        />
      </Modal>

      {/* Modale : détails */}
      <Modal open={isDetailsOpen} onClose={handleClose} size="xl">
        {error ? (
          <p className="text-sm text-red-600">{error}</p>
        ) : details ? (
          <ProduitDetails details={details} onClose={handleClose} />
        ) : (
          <p className="text-sm text-zinc-500">Chargement des détails…</p>
        )}
      </Modal>

      <ConfirmDialog
        open={confirmDelete.open}
        title="Supprimer ce produit ?"
        message="Le produit sera définitivement supprimé. Cette action est irréversible."
        loading={confirmDelete.loading}
        error={confirmDelete.failed ? error : ""}
        onConfirm={confirmDelete.confirm}
        onCancel={confirmDelete.cancel}
      />
    </div>
  );
}