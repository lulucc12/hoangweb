import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Điều khoản hợp tác",
  description: "Điều khoản hợp tác dịch vụ tư vấn xử lý khủng hoảng truyền thông của Crisis Shield.",
  path: "/terms",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
