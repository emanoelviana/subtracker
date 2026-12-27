import { eq } from "drizzle-orm";
import { db } from "../index";
import { users } from "../schema";

export async function getUsersByEmail(email) {
  const result = await db.select().from(users).where(eq(users.email, email));
  return result[0];
}

export async function createUser(user) {
  await db
    .insert(users)
    .values({
      name: user.name,
      email: user.email,
      photo: user.photo,
    })
    .onConflictDoNothing({ target: users.email });
}
