import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { conferirLogin } from "@/lib/usuarios";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    CredentialsProvider({
      credentials: { email: {}, senha: {} },
      async authorize({ email, senha }) {
        return conferirLogin(email, senha);
      },
    }),
  ],
  session: { strategy: "jwt", maxAge: 60 * 60 },
  pages: { signIn: "/login" },
  callbacks: {
    authorized: ({ auth }) => !!auth,
  },
});
