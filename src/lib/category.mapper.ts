import { CategoryApi } from "@/interfaces/category.interface";
import { CategoryForm, CategoryPayload } from "@/models/category.model";

export function toCategoryForm(category: CategoryApi): CategoryForm {
  return {
    code: category.code,
    nom: category.nom,
    description: category.description ?? "",
    parentId: category.parent ? category.parent.id : "",
  };
}

export function toCategoryPayload(form: CategoryForm): CategoryPayload {
  return {
    code: form.code,
    nom: form.nom,
    description: form.description,
    parentId: form.parentId || null,
  };
}