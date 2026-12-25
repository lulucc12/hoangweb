import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Kiến thức khôi phục Facebook, gỡ bài viết",
  description: "Hướng dẫn khôi phục tài khoản Facebook bị khóa, đình chỉ 180 ngày, bị hack, checkpoint và xử lý bài viết bóc phốt, lộ thông tin, review ảo qua kênh chính thức.",
  path: "/blog",
  keywords: ["hướng dẫn khôi phục facebook", "facebook bị đình chỉ 180 ngày", "gỡ bài bóc phốt"],
});

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
