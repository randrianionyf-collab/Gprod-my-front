import { api } from "@/lib/api-client";
import { ClientApi } from "@/interfaces/client.interface";
import { ClientForm } from "@/models/client.model";
import { toClientPayload } from "@/lib/client.mapper";

export const clientService = {
  getAll: async (): Promise<ClientApi[]> => {
    const response = await api.get("/clients");

    return response.data.data;
  },

  getById: async (id: string): Promise<ClientApi> => {
    const response = await api.get(`/clients/${id}`);

    return response.data.data;
  },

  create: (form: ClientForm) => api.post("/clients", toClientPayload(form)),

  update: (id: string, form: ClientForm) =>
    api.put(`/clients/${id}`, toClientPayload(form)),

  remove: (id: string) => api.delete(`/clients/${id}`),
};