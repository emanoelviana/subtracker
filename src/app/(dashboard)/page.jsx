import Dashboard from "@/components/Dashboard";
import { auth } from "auth";
import {
  getUserSubscriptions,
  getSubscriptionSummary,
} from "@/db/queries/subscriptions";

export default async function DashboardPage() {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return <p>Usuário não encontrado</p>;

  const [subscriptions, summary] = await Promise.all([
    getUserSubscriptions(userId),
    getSubscriptionSummary(userId),
  ]);

  return (
    <Dashboard
      subscriptions={subscriptions}
      monthlyCost={summary.monthlyCost}
      activeSubscriptions={summary.activeSubscriptions}
    />
  );
}
