import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";
import type { Metadata } from "next";
import "./globals.css";
import BackgroundMusic from "@/components/layout/BackgroundMusic";

export const metadata: Metadata = {
  title: {
    default: "شیرین نگار | دنیای شیرینی و دسر",
    template: "%s | شیرین نگار",
  },
  description:
    "شیرین نگار؛ مجموعه‌ای از خوشمزه‌ترین شیرینی‌ها و دسرها همراه با دستور پخت کامل و آسان.",
  keywords: [
    "شیرین نگار",
    "دسر",
    "شیرینی",
    "دستور پخت",
    "طرز تهیه دسر",
    "طرز تهیه شیرینی",
  ],
  applicationName: "شیرین نگار",
  authors: [{ name: "شیرین نگار" }],
  creator: "شیرین نگار",
  openGraph: {
    title: "شیرین نگار | دنیای شیرینی و دسر",
    description:
      "خوشمزه‌ترین دسرها و شیرینی‌ها را با دستور پخت کامل در شیرین نگار پیدا کن.",
    locale: "fa_IR",
    type: "website",
    siteName: "شیرین نگار",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <BackgroundMusic />
        {children}
      </body>
    </html>
  );
}
