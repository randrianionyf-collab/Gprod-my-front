import axios from "axios";
import { getSession } from "next-auth/react";
import { signOut } from "next-auth/react";

let isSigningOut = false;

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use(async (config) => {
  const session = await getSession();

  if (session?.accessToken) {
    config.headers.Authorization = `Bearer ${session.accessToken}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401 && !isSigningOut) {
      isSigningOut = true;
      await signOut({ callbackUrl: "/login" });
    }
    return Promise.reject(error);
  }
);