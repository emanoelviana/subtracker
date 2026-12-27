import { db } from "@/db";
import { users } from "@/db/schema";
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized: ({ auth }) => !!auth,

    signIn({ user, profile }) {
      return !!(user.name && user.email && profile?.email_verified);
    },

    async jwt({ token, user }) {
      if (user?.email) {
        const userBasicInfo = {
          name: user.name ?? user.email,
          photo: user.image,
        };

        const [userCurrentId] = await db
          .insert(users)
          .values({ ...userBasicInfo, email: user.email })
          .onConflictDoUpdate({ target: users.email, set: userBasicInfo })
          .returning({ id: users.id });

        token.userId = userCurrentId.id;
      }
      return token;
    },

    session({ session, token }) {
      if (token.userId) session.user.id = String(token.userId);
      return session;
    },
  },
});
