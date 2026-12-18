//10
//cadre commun

import type { Metadata } from "next";
import "./globals.css"; //pas supprimer
import { Navbar } from "./components/Navbar";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mes Films", //changer par le titre que je veux avoir pour le site
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-gray-50 text-gray-900">
        <Navbar />
        <main className="mx-auto w-full max-w-3xl p-6">{children}</main>
      </body>
    </html>
  );
}
