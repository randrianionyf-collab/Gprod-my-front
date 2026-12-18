export interface CategoryForm {
  code: string;
  nom: string;
  description: string;
  parentId: string;
}

export interface CategoryPayload {
  code: string;
  nom: string;
  description: string;
  parentId: string | null;
}

export const emptyCategoryForm: CategoryForm = {
  code: "",
  nom: "",
  description: "",
  parentId: "",
};