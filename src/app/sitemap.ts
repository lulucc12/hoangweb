import { MetadataRoute } from 'next';
import { allBlogPosts } from '@/lib/blog-posts';
import { servicePages } from '@/lib/service-pages';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.crisisshield.biz.vn';
  return [
    { url: baseUrl, priority: 1 },
    { url: `${baseUrl}/services`, priority: 0.9 },
    ...servicePages.map((page) => ({
      url: `${baseUrl}${page.path}`,
      priority: 0.9,
    })),
    { url: `${baseUrl}/process`, priority: 0.8 },
    { url: `${baseUrl}/faq`, priority: 0.8 },
    { url: `${baseUrl}/about`, priority: 0.7 },
    { url: `${baseUrl}/contact`, priority: 0.7 },
    { url: `${baseUrl}/blog`, priority: 0.7 },
    { url: `${baseUrl}/tin-tuc`, priority: 0.8 },
    ...allBlogPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      priority: 0.6,
    })),
    { url: `${baseUrl}/privacy`, priority: 0.3 },
    { url: `${baseUrl}/terms`, priority: 0.3 },
  ];
}
