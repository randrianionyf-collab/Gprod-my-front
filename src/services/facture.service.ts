import { api } from "@/lib/api-client";
import { ClientOptionApi, FactureApi } from "@/interfaces/facture.interface";
import { FactureForm } from "@/models/facture.model";
import { toFacturePayload } from "@/lib/facture.mapper";

export const factureService = {
  getAll: async (): Promise<FactureApi[]> => {
    const response = await api.get("/factures");

    return response.data.data;
  },

  getClients: async (): Promise<ClientOptionApi[]> => {
    const response = await api.get("/clients");

    return response.data.data;
  },

  getById: async (id: string): Promise<FactureApi> => {
    const response = await api.get(`/factures/${id}`);

    return response.data.data;
  },

  create: (form: FactureForm) =>
    api.post("/factures", toFacturePayload(form)),

  update: (id: string, form: FactureForm) =>
    api.put(`/factures/${id}`, toFacturePayload(form)),

  remove: (id: string) => api.delete(`/factures/${id}`),
};