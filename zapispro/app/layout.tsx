import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";

const display = Manrope({ variable: "--font-display", subsets: ["latin", "cyrillic"], weight: ["600", "700", "800"] });
const body = Inter({ variable: "--font-body", subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "ZapisPro — сайты с онлайн-записью и расчётом цены для бизнеса",
  description:
    "Делаем сайты с калькулятором стоимости и мгновенной онлайн-записью для бизнеса в Казахстане — клиника, салон, автосервис. Без звонков, без потерянных заявок.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">{children}</body>
    </html>
  );
}
