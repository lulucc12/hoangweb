import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Quy trình khôi phục Facebook và gỡ bài viết",
  description: "Quy trình kiểm tra ca, thu thập bằng chứng, chuẩn bị hồ sơ kháng nghị/khiếu nại qua kênh chính thức và theo dõi phản hồi từ nền tảng cho hai nhóm dịch vụ.",
  path: "/process",
  keywords: ["quy trình khôi phục facebook", "quy trình gỡ bài viết", "hồ sơ kháng nghị"],
});

export default function ProcessLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
