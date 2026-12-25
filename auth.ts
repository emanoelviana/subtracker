import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
// import Email from "next-auth/providers/nodemailer";
// import { MemoryAdapter } from "./memoryAdapter";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google],

  pages: {
    signIn: "/login",
  },

  callbacks: {
    authorized: ({ auth }) => !!auth,
  },
});
