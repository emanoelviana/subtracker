"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { subscriptionSchema } from "../lib/subscriptionSchema.js";
import { auth } from "auth";
import { db } from "../db";
import { subscriptions } from "../db/schema.js";

// Sem id: cria. Com id: edita.
export async function saveSubscription(dados, id) {
  const session = await auth();

  const userId = session.user.id;

  // Confere de novo no servidor, com as mesmas regras: a tela pode ser burlada
  const result = subscriptionSchema.safeParse(dados);
  if (!result.success) return { error: result.error.issues[0].message };

  const valores = {
    ...result.data,
    renewal_date: result.data.renewalDate || null,
    price: result.data.price * 100,
  };

  if (id) {
    // UPDATE subscriptions SET ... WHERE id = ? AND user_id = ?
    await db
      .update(subscriptions)
      .set(valores)
      .where(and(eq(subscriptions.id, id), eq(subscriptions.userId, userId)));
  } else {
    // INSERT INTO subscriptions (...) VALUES (...)
    await db.insert(subscriptions).values({ ...valores, userId });
  }

  revalidatePath("/"); // o painel busca a lista de novo
  return {};
}

export async function deleteSubscription(id) {
  const userId = await getUserId();

  // DELETE FROM subscriptions WHERE id = ? AND user_id = ?
  await db
    .delete(subscriptions)
    .where(and(eq(subscriptions.id, id), eq(subscriptions.userId, userId)));

  revalidatePath("/");
}
