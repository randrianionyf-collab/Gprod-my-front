import { api } from "@/lib/api-client";
import { UserApi } from "@/interfaces/user.interface";
import { UserForm } from "@/models/user.model";

export const userService = {
  getAll: async (): Promise<UserApi[]> => {
    const response = await api.get("/users");

    return response.data.data;
  },

  create: (form: UserForm) => api.post("/users", form),

  update: (id: string, form: UserForm) => api.put(`/users/${id}`, form),

  remove: (id: string) => api.delete(`/users/${id}`),
};