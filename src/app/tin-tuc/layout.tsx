import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Tin tức bảo mật mạng xã hội",
  description:
    "Tin tức và phân tích bảo mật mạng xã hội: chính sách Meta, lừa đảo chiếm tài khoản, đình chỉ 180 ngày, Fanpage/BM và giả mạo thương hiệu, kèm hướng dẫn xử lý qua kênh chính thức.",
  path: "/tin-tuc",
  keywords: [
    "tin tức bảo mật mạng xã hội",
    "chính sách meta",
    "lừa đảo facebook",
    "facebook bị đình chỉ 180 ngày",
    "giả mạo thương hiệu",
  ],
});

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
