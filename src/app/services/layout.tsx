import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Dịch vụ khôi phục Facebook và gỡ bài viết",
  description: "Hai nhóm dịch vụ riêng: khôi phục tài khoản Facebook bị khóa, bị hack, đình chỉ 180 ngày, checkpoint, xác minh danh tính; và gỡ bài viết bóc phốt, lộ thông tin, vi phạm chính sách.",
  path: "/services",
  keywords: ["dịch vụ khôi phục facebook", "mở khóa facebook", "dịch vụ gỡ bài viết"],
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
