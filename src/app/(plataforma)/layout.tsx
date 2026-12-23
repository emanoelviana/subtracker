import { redirect } from "next/navigation";
import React, { Suspense } from "react";
import { auth } from "@/auth";

async function ApenasLogado(props: { children: React.ReactNode }) {
  const session = await auth();

  const children = props.children;

  if (!session) redirect("/login");

  return <>{children}</>;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <Suspense fallback={null}>
      <ApenasLogado>{children}</ApenasLogado>
    </Suspense>
  );
}
