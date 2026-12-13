import type { Metadata, Viewport } from "next";
import { Manrope, Inter } from "next/font/google";
import { stoConfig } from "@/config/sto.config";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: `${stoConfig.business.name} — запись и расчёт стоимости онлайн`,
  description: `${stoConfig.business.name} в ${stoConfig.business.city}: онлайн-расчёт стоимости ремонта и запись на удобное время без звонков.`,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#c45a12",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${manrope.variable} ${inter.variable} h-full antialiased`}>
      <body
        className="min-h-full flex flex-col bg-[var(--color-bg)] text-[var(--color-fg)]"
        style={{ fontFamily: "var(--font-body)" }}
      >
        {children}
      </body>
    </html>
  );
}
