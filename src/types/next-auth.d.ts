// src/types/next-auth.d.ts
import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    firstName: string;
    lastName: string;
    accessToken: string;
    refreshToken: string;
  }

  interface Session {
    accessToken: string;
    user: {
      id: string;
      firstName: string;
      lastName: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    firstName: string;
    lastName: string;
    accessToken: string;
    refreshToken: string;
  }
}