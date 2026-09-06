import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";
import type { Metadata } from "next";
import "./globals.css";
import BackgroundMusic from "@/components/layout/BackgroundMusic";

export const metadata: Metadata = {
  title: {
    default: "نگار شیرین | دنیای شیرینی و دسر",
    template: "%s | نگار شیرین",
  },
  description:
    "نگار شیرین؛ مجموعه‌ای از خوشمزه‌ترین شیرینی‌ها و دسرها همراه با دستور پخت کامل و آسان.",
  keywords: [
    "نگار شیرین",
    "دسر",
    "شیرینی",
    "دستور پخت",
    "طرز تهیه دسر",
    "طرز تهیه شیرینی",
  ],
  applicationName: "نگار شیرین",
  authors: [{ name: "نگار شیرین" }],
  creator: "نگار شیرین",
  openGraph: {
    title: "نگار شیرین | دنیای شیرینی و دسر",
    description:
      "خوشمزه‌ترین دسرها و شیرینی‌ها را با دستور پخت کامل در نگار شیرین پیدا کن.",
    locale: "fa_IR",
    type: "website",
    siteName: "نگار شیرین",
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
