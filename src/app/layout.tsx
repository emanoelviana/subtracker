import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "@/app/globals.css";
import { SessionProvider } from "next-auth/react";

const geist = Geist({
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "SubTracker",
  description: "Gerencie suas assinaturas digitais de forma fácil",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body className={`${geist.className} min-h-dvh`}>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
