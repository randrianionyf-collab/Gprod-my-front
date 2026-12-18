import { api } from "@/lib/api-client";
import { ProviderApi } from "@/interfaces/provider.interface";
import { ProviderForm } from "@/models/provider.model";
import { toProviderPayload } from "@/lib/provider.mapper";

export const ProviderService = {
  getAll: async (): Promise<ProviderApi[]> => {
    const response = await api.get("/fournisseurs");

    return response.data.data;
  },

  getById: async (id: string): Promise<ProviderApi> => {
    const response = await api.get(`/fournisseurs/${id}`);

    return response.data.data;
  },

  create: (form: ProviderForm) =>
    api.post("/fournisseurs", toProviderPayload(form)),

  update: (id: string, form: FournisseurForm) =>
    api.put(`/fournisseurs/${id}`, toProviderPayload(form)),

  remove: (id: string) => api.delete(`/fournisseurs/${id}`),
};