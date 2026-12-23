import type { NextAuthConfig } from "next-auth";
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

const config = {
  providers: [Google],

  pages: {
    signIn: "/login",
  },

  callbacks: {
    authorized: ({ auth }) => !!auth,
  },
} satisfies NextAuthConfig;

export const { handlers, auth, signIn, signOut } = NextAuth(config);
