import { eq, sum, and, count } from "drizzle-orm";
import { db } from "../index";
import { subscriptions } from "../schema";

export async function getUserSubscriptions(userId) {
  return db
    .select()
    .from(subscriptions)
    .where(eq(subscriptions.userId, userId));
}

export async function getSubscriptionSummary(userId) {
  const [result] = await db
    .select({
      monthlyCost: sum(subscriptions.price),
      activeSubscriptions: count(),
    })
    .from(subscriptions)
    .where(
      and(eq(subscriptions.userId, userId), eq(subscriptions.active, true)),
    );

  return {
    monthlyCost: Number(result.monthlyCost ?? 0),
    activeSubscriptions: result.activeSubscriptions,
  };
}
