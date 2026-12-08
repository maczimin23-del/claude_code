import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { pricingConfig } from "@/config/pricing";
import { LocaleProvider } from "@/lib/i18n/LocaleContext";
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
  title: pricingConfig.businessName,
  description: "Химчистка мягкой мебели на дому — расчёт стоимости и заявка онлайн.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4338ca",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${manrope.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--color-bg)] text-[var(--color-fg)]" style={{ fontFamily: "var(--font-body)" }}>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
