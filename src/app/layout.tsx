import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansArabic = Noto_Sans_Arabic({
  variable: "--font-noto-sans-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "PROPALYYOUSSEF | مدرسة قوة الأعداد للتحليل الرقمي المتقدم",
  description:
    "أتقن التحليل الرقمي المتقدم وطور قراراتك في أسواق المال من خلال منهج احترافي قائم على النظريات الرقمية المتقدمة والخبرة العملية في الأسواق المالية.",
  openGraph: {
    title: "PROPALYYOUSSEF",
    description:
      "مدرسة قوة الأعداد للتحليل الرقمي المتقدم",
    locale: "ar_AR",
    siteName: "PROPALYYOUSSEF",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansArabic.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
