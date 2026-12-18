import { api } from "@/lib/api-client";
import { LoginResponse } from "@/interfaces/auth.interface";
import { LoginForm } from "@/models/auth.model";

export const authService = {
  login: async (form: LoginForm): Promise<LoginResponse> => {
    const response = await api.post("/Authentification/Login", form);

    return response.data.data;
  },
};