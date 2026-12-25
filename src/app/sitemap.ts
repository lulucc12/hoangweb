import { MetadataRoute } from 'next';
import { allBlogPosts } from '@/lib/blog-posts';
import { servicePages } from '@/lib/service-pages';

// Ngày sửa định vị/technical đợt này; trang tĩnh và trang dịch vụ cũ
// không có publishedAt dùng mốc này thay vì bịa ngày cũ.
const SITE_UPDATED = '2026-12-26T00:00:00+07:00';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.crisisshield.biz.vn';
  return [
    { url: baseUrl, priority: 1, lastModified: SITE_UPDATED },
    { url: `${baseUrl}/services`, priority: 0.9, lastModified: SITE_UPDATED },
    ...servicePages.map((page) => ({
      url: `${baseUrl}${page.path}`,
      priority: 0.9,
      lastModified: page.publishedAt ?? SITE_UPDATED,
    })),
    { url: `${baseUrl}/process`, priority: 0.8, lastModified: SITE_UPDATED },
    { url: `${baseUrl}/faq`, priority: 0.8, lastModified: SITE_UPDATED },
    { url: `${baseUrl}/about`, priority: 0.7, lastModified: SITE_UPDATED },
    { url: `${baseUrl}/contact`, priority: 0.7, lastModified: SITE_UPDATED },
    { url: `${baseUrl}/blog`, priority: 0.7, lastModified: SITE_UPDATED },
    { url: `${baseUrl}/tin-tuc`, priority: 0.8, lastModified: SITE_UPDATED },
    ...allBlogPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      priority: 0.6,
      lastModified: post.updatedAt ?? post.publishedAt,
    })),
    { url: `${baseUrl}/privacy`, priority: 0.3, lastModified: SITE_UPDATED },
    { url: `${baseUrl}/terms`, priority: 0.3, lastModified: SITE_UPDATED },
  ];
}
