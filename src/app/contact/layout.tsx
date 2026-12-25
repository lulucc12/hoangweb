import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Liên hệ khôi phục Facebook, gỡ bài viết",
  description: "Liên hệ Crisis Shield qua hotline, Zalo hoặc form để kiểm tra ca khôi phục tài khoản Facebook hoặc gỡ bài viết vi phạm. Không yêu cầu mật khẩu hay mã xác thực.",
  path: "/contact",
  keywords: ["liên hệ crisis shield", "hotline tư vấn", "zalo tư vấn"],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
