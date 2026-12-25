import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Điều khoản hợp tác",
  description: "Điều khoản dịch vụ khôi phục tài khoản Facebook và gỡ bài viết của Crisis Shield.",
  path: "/terms",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
