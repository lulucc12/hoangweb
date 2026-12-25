import type { Metadata } from "next";

export const siteName = "Crisis Shield";
export const siteUrl = "https://www.crisisshield.biz.vn";
export const defaultDescription =
  "Crisis Shield chuyên khôi phục tài khoản Facebook bị khóa, bị hack, đình chỉ 180 ngày và dịch vụ gỡ bài viết vi phạm. Không yêu cầu mật khẩu, xử lý qua kênh chính thức.";
export const defaultKeywords = [
  "khôi phục tài khoản facebook",
  "mở khóa facebook bị vô hiệu hóa",
  "facebook bị đình chỉ 180 ngày",
  "facebook bị hack",
  "checkpoint 956 282",
  "xác minh danh tính facebook",
  "dịch vụ gỡ bài viết",
  "gỡ bài bóc phốt facebook",
  "gỡ bài viết facebook",
];

const TITLE_SUFFIX = ` | ${siteName}`;

/** Cắt chuỗi ở ranh giới từ, không vượt quá max ký tự. */
export function truncateAtWord(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max + 1);
  const lastSpace = cut.lastIndexOf(" ");
  const result = (lastSpace > 0 ? cut.slice(0, lastSpace) : clean.slice(0, max))
    .replace(/[\s,;:|·–—-]+$/u, "")
    .trim();
  return result || clean.slice(0, max);
}

export function createMetadata({
  title,
  description = defaultDescription,
  path = "/",
  keywords = [],
  image = "/og-image.png",
  ogType = "website",
  publishedTime,
  modifiedTime,
  noIndex = false,
}: {
  title: string;
  description?: string;
  path?: string;
  keywords?: string[];
  image?: string;
  ogType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
}): Metadata {
  // Title render tối đa 60 ký tự, luôn giữ hậu tố thương hiệu.
  const baseTitle = title.includes(siteName)
    ? title.replace(TITLE_SUFFIX, "").replace(siteName, "").replace(/[\s|·–—-]+$/u, "").trim() || title
    : title;
  const fullTitle = `${truncateAtWord(baseTitle, 60 - TITLE_SUFFIX.length)}${TITLE_SUFFIX}`;
  const metaDescription = truncateAtWord(description, 160);
  const canonical = new URL(path, siteUrl).toString();

  return {
    title: fullTitle,
    description: metaDescription,
    keywords: [...defaultKeywords, ...keywords],
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical,
    },
    openGraph: {
      title: fullTitle,
      description: metaDescription,
      url: canonical,
      siteName,
      type: ogType,
      locale: "vi_VN",
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
      ...(ogType === "article"
        ? {
            publishedTime,
            modifiedTime: modifiedTime ?? publishedTime,
            authors: ["Hoàng Nguyễn"],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: metaDescription,
      images: [image],
    },
    robots: noIndex
      ? {
          index: false,
          follow: true,
          googleBot: { index: false, follow: true },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    category: "business",
    applicationName: siteName,
    authors: [{ name: "Hoàng Nguyễn" }],
  };
}
