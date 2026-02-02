import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://timebudget.autonomousclara.com'),
  title: "TimeBudget - Gerencie seu tempo como dinheiro",
  description: "App gratuito para controlar seu tempo. Defina um orçamento diário, registre onde gasta suas horas e visualize padrões. 100% privado, sem conta.",
  keywords: ["time tracking", "gestão de tempo", "produtividade", "time budget", "controle de tempo"],
  authors: [{ name: "Clara" }],
  openGraph: {
    title: "TimeBudget - Gerencie seu tempo como dinheiro",
    description: "App gratuito para controlar seu tempo. 100% privado, sem conta.",
    type: "website",
    url: "https://timebudget.autonomousclara.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="antialiased min-h-screen bg-slate-950 text-gray-100">
        {children}
      </body>
    </html>
  );
}
