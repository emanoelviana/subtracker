"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function RootLayout({ children }: LayoutProps<"/">) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const credentials = sessionStorage.getItem("credenciais");

    if (!credentials) return router.push("/login");

    const base64 = btoa(credentials);

    fetch("/api/login", {
      headers: { Authorization: `Basic ${base64}` },
    }).then((res) => {
      if (!res.ok) return router.push("/login");
      setIsAuthenticated(true);
    });
  }, [router]);

  if (!isAuthenticated) return null;

  return <>{children}</>;
}
