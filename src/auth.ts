import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { apiPublic } from "@/lib/api-public";
import { LoginResponse } from "@/interfaces/auth.interface";

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: { strategy: "jwt" , maxAge: 60 * 60 * 24 },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        try {
          const response = await apiPublic.post("/Authentification/Login", {
            email: credentials.email,
            password: credentials.password,
          });

          const data: LoginResponse = response.data.data;

          return {
            id: String(data.id),
            email: data.email,
            firstName: data.firstName,
            lastName: data.lastName,
            accessToken: data.token,
            refreshToken: data.refreshToken,
          };
        } catch {
          return null;
        }
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
      }

      return token;
    },

    session({ session, token }) {
      session.accessToken = token.accessToken;
      session.user.id = token.id;
      session.user.firstName = token.firstName;
      session.user.lastName = token.lastName;

      return session;
    },
  },
});