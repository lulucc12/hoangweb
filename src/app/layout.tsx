import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatbotPlaceholder from "@/components/ChatbotPlaceholder";
import StickyBottomBar from "@/components/StickyBottomBar";
import ZaloPopup from "@/components/ZaloPopup";
import JsonLd from "@/components/JsonLd";
import GoogleTag, { GoogleTagNoScript } from "@/components/GoogleTag";
import { createMetadata } from "@/lib/seo";

const inter = Inter({
  subsets: ["vietnamese", "latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = createMetadata({
  title: "Xử lý khủng hoảng truyền thông & khôi phục Facebook",
  description:
    "Tài khoản Facebook bị khóa, bị hack hoặc nội dung sai sự thật đang lan? Crisis Shield đánh giá hồ sơ, khiếu nại đúng kênh chính thức, bảo mật thông tin. Hotline/Zalo 0877 852 153.",
  keywords: [
    "hỗ trợ khiếu nại bảo vệ thương hiệu",
    "quản trị danh tiếng doanh nghiệp",
    "chiến lược truyền thông khủng hoảng",
    "giải quyết tranh chấp thông tin",
    "kiểm soát rủi ro thông tin",
  ],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${inter.variable} h-full antialiased`}>
      <head>
        <JsonLd />
        <GoogleTag />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0f172a" />
      </head>
      <body className="min-h-full flex flex-col bg-neutral-50">
        <GoogleTagNoScript />
        <Header />
        <main className="flex-1 pt-16 sm:pt-[72px]">{children}</main>
        <Footer />
        <ChatbotPlaceholder />
        <ZaloPopup />
        <StickyBottomBar />
      </body>
    </html>
  );
}