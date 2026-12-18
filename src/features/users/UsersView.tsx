"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUsers } from "@/hooks/useUsers";
import { UserApi } from "@/interfaces/user.interface";
import { UserForm } from "@/models/user.model";
import { UserFormFields } from "./UserFormFields";
import { UserTable } from "./UserTable";
import { ConfirmDialog } from "@/components/common/Modal/ConfirmDialog";
import { useConfirmDelete } from "@/hooks/useConfirmDelete";
import PageHeader from "@/components/common/pageheader.tsx";
import { Modal } from "@/components/common/Modal";
import { useEntityModal } from "@/hooks/useEntityModal";

export function UsersView() {
  const router = useRouter();
  const { users, error, save, remove, clearError } = useUsers();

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
        title="Utilisateurs"
        subtitle={`${users.length} utilisateurs`}
        actionLabel="Nouveau utilisateur"
        onAction={handleCreate}
      />

      <Modal open={isFormOpen} onClose={handleClose} size="xl">
        {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
        <UserFormFields
          editing={editing}
          onSubmit={handleSubmit}
          onCancel={() => router.push("/users")}
        />
      </Modal>

      {error && <p>{error}</p>}

      <UserTable 
        users={users} 
        onEdit={handleEdit} 
        onDelete={confirmDelete.ask} 
      />

      <ConfirmDialog
        open={confirmDelete.open}
        title="Supprimer cet utilisateur ?"
        message="L'utilisateur sera définitivement supprimé. Cette action est irréversible."
        loading={confirmDelete.loading}
        error={confirmDelete.failed ? error : ""}
        onConfirm={confirmDelete.confirm}
        onCancel={confirmDelete.cancel}
      />
    </div>
  );
}