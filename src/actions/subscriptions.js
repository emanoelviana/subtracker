import { db } from "../lib/db.js";

export const getSubscriptionList = async (
  selection = "*",
  from = "subscriptions",
) => {
  try {
    const data = await db.execute(
      `SELECT ${selection} FROM ${from} ORDER BY situation DESC`,
    );
    return data?.rows.map((row) => ({ ...row }));
  } catch (error) {
    console.error(error);
    return {};
  }
};

export const getMonthlyCost = async () => {
  try {
    const data = await db.execute(
      `SELECT sum(price) FROM subscriptions WHERE situation = 1`,
    );
    return data?.rows.map((row) => ({ ...row }));
  } catch (error) {
    console.error(error);
    return {};
  }
};

export const getActiveSubscriptionsNumber = async () => {
  try {
    const data = await db.execute(
      `SELECT count(situation) FROM subscriptions WHERE situation = 1`,
    );
    return data?.rows.map((row) => ({ ...row }));
  } catch (error) {
    console.error(error);
    return {};
  }
};
