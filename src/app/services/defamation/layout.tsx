import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Khiếu nại bóc phốt, tin đồn sai sự thật trên mạng xã hội",
  description: "Hỗ trợ đánh giá bằng chứng, soạn hồ sơ khiếu nại nội dung bóc phốt, xuyên tạc, tin đồn sai sự thật và bảo vệ danh tiếng cá nhân, doanh nghiệp.",
  path: "/services/defamation",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
