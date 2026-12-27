"use client";

import Header from "@/components/Header";
import { useRouter } from "next/navigation";
import CardData from "@/components/CardData";
import { useState } from "react";
import TableHeader from "@/components/subscriptions/TableHeader";
import SubscriptionTable from "@/components/subscriptions/SubscriptionTable";
import SubscriptionDialog from "@/components/subscriptions/SubscriptionDialog";
import { signOut, useSession } from "next-auth/react";
import Text from "./Text";
import { formatCurrency } from "../lib/formatCurrency";

export default function Dashboard({
  subscriptions,
  monthlyCost,
  activeSubscriptions,
}) {
  const router = useRouter();
  const [editing, setEditing] = useState(null);
  const { data: session, status } = useSession();
  const user = session?.user;

  if (status === "unauthenticated") {
    router.replace("/login");
  }

  if (status === "loading") {
    return (
      <main className="min-h-dvh flex flex-col items-center justify-center">
        <Text as="h1" variant={"title-large"}>
          Carregando...
        </Text>
      </main>
    );
  }

  if (!user) return null;

  return (
    <>
      <Header
        initial={user.initial}
        onLogout={() => signOut({ redirectTo: "/login" })}
      />
      <main className="px-4 pt-6 pb-[calc(6rem+env(safe-area-inset-bottom))] text-[#1a1a1c] md:px-14 md:py-10">
        <div className="mx-auto max-w-332">
          <h1 className="sr-only mb-8 text-2xl text-[#737382] md:not-sr-only md:mb-8">
            Olá,{" "}
            <strong className="font-semibold text-[#1a1a1c]">
              {user.name}
            </strong>
          </h1>
          <div className="grid gap-4 md:max-w-206 md:grid-cols-2 md:gap-6">
            <CardData
              className="w-full! max-w-none!"
              title="Custo mensal"
              value={formatCurrency(monthlyCost)}
            />
            <CardData
              className="w-full! max-w-none!"
              title="Assinaturas ativas"
              value={activeSubscriptions}
            />
          </div>
          <section className="mt-8 grid gap-3 md:mt-14 md:gap-8">
            <TableHeader onAdd={() => setEditing({})} />
            <SubscriptionTable items={subscriptions} onEdit={setEditing} />
          </section>
        </div>
      </main>
      {editing && (
        <SubscriptionDialog item={editing} onClose={() => setEditing(null)} />
      )}
    </>
  );
}
