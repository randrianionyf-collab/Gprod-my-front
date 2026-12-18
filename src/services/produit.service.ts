import { api } from "@/lib/api-client";
import {
  CategorieOptionApi,
  FournisseurOptionApi,
  ProduitApi,
} from "@/interfaces/produit.interface";
import { ProduitForm } from "@/models/produit.model";
import { toProduitPayload } from "@/lib/produit.mapper";

export const produitService = {
  getAll: async (): Promise<ProduitApi[]> => {
    const response = await api.get("/produits");

    return response.data.data;
  },

  getCategories: async (): Promise<CategorieOptionApi[]> => {
    const response = await api.get("/categories");

    return response.data.data;
  },

  getFournisseurs: async (): Promise<FournisseurOptionApi[]> => {
    const response = await api.get("/fournisseurs");

    return response.data.data;
  },

  getById: async (id: string): Promise<ProduitApi> => {
    const response = await api.get(`/produits/${id}`);

    return response.data.data;
  },

  create: (form: ProduitForm) =>
    api.post("/produits", toProduitPayload(form)),

  update: (id: string, form: ProduitForm) =>
    api.put(`/produits/${id}`, toProduitPayload(form)),

  remove: (id: string) => api.delete(`/produits/${id}`),
};