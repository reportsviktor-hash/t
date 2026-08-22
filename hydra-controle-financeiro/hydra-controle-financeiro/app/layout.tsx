import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { FinanceProvider } from "@/lib/finance-context";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });

export const metadata: Metadata = {
  title: "Hydra — Controle Financeiro",
  description: "Controle suas receitas e despesas mensais",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${sora.variable} font-sans`}>
        <FinanceProvider>{children}</FinanceProvider>
      </body>
    </html>
  );
}
