"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCategories } from "@/hooks/useCategories";
import { CategoryApi } from "@/interfaces/category.interface";
import { CategoryForm } from "@/models/category.model";
import { CategoryFormFields } from "./CategoryFormFields";
import { CategoryTable } from "./CategoryTable";
import { CategoryDetails } from "./CategoryDetails";
import { ConfirmDialog } from "@/components/common/Modal/ConfirmDialog";
import { useConfirmDelete } from "@/hooks/useConfirmDelete";
import PageHeader from "@/components/common/pageheader.tsx";
import { Modal } from "@/components/common/Modal";
import { useEntityModal } from "@/hooks/useEntityModal";

export function CategoryView() {
  const router = useRouter();
  const {
    categories,
    details,
    error,
    save,
    remove,
    fetchDetails,
    clearDetails,
    clearError,
  } = useCategories();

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
      <PageHeader
        title="Catégories"
        subtitle={`${categories.length} catégories`}
        actionLabel="Nouveau catégories"
        onAction={handleCreate}
      />

      {error && <p>{error}</p>}

      <CategoryTable
        categories={categories}
        onDetails={handleDetails}
        onEdit={handleEdit}
        onDelete={confirmDelete.ask}
      />



      <Modal open={isFormOpen} onClose={handleClose} size="xl">
        {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
        <CategoryFormFields
          categories ={ categories}
          editing = {editing}
          onSubmit = {handleSubmit}
          onCancel = {() => router.push("/categories")}
        />
      </Modal>

      <Modal open={isDetailsOpen} onClose={handleClose} size="xl">
        {error ? (
          <p className="text-sm text-red-600">{error}</p>
        ) : details ? (
           <CategoryDetails details={details} onClose={clearDetails} />
        ) : (
          <p className="text-sm text-zinc-500">Chargement des détails…</p>
        )}
      </Modal>
      <ConfirmDialog
        open={confirmDelete.open}
        title="Supprimer cette catégorie ?"
        message="La catégorie sera définitivement supprimé. Cette action est irréversible."
        loading={confirmDelete.loading}
        error={confirmDelete.failed ? error : ""}
        onConfirm={confirmDelete.confirm}
        onCancel={confirmDelete.cancel}
      />
    </div>
  );
}
