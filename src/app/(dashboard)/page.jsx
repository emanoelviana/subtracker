import {
  getSubscriptionList,
  getActiveSubscriptionsNumber,
  getMonthlyCost,
} from "../../actions/subscriptions";
import Dashboard from "../../components/Dashboard";

export default async function HomePage() {
  const subscriptions = await getSubscriptionList();
  const monthlyCost = await getMonthlyCost();
  const activeSubscriptionsNumber = await getActiveSubscriptionsNumber();

  return (
    <Dashboard
      dbSubscriptions={subscriptions}
      monthlyCost={monthlyCost}
      activeSubscriptionsNumber={activeSubscriptionsNumber}
    />
  );
}
