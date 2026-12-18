import { api } from "@/lib/api-client";
import { CategoryApi } from "@/interfaces/category.interface";
import { CategoryForm } from "@/models/category.model";
import { toCategoryPayload } from "@/lib/category.mapper";

export const categoryService = {
  getAll: async (): Promise<CategoryApi[]> => {
    const response = await api.get("/categories");

    return response.data.data;
  },

  getById: async (id: string): Promise<CategoryApi> => {
    const response = await api.get(`/categories/${id}`);

    return response.data.data;
  },

  create: (form: CategoryForm) => api.post("/categories", toCategoryPayload(form)),

  update: (id: string, form: CategoryForm) =>
    api.put(`/categories/${id}`, toCategoryPayload(form)),

  remove: (id: string) => api.delete(`/categories/${id}`),
};