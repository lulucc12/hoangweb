import type { Metadata } from 'next';
import Link from 'next/link';
import { allBlogPosts, formatPublishedAt } from '@/lib/blog-posts';
import { servicePages } from '@/lib/service-pages';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Mục lục toàn bộ bài viết và dịch vụ',
  description:
    'Toàn bộ bài hướng dẫn khôi phục Facebook, gỡ bài viết, tin tức bảo mật và trang dịch vụ của Crisis Shield trên một trang, xếp theo nhóm và ngày đăng.',
  path: '/muc-luc-bai-viet',
});

// Mục lục HTML: một trang liên kết thẳng tới mọi bài viết và trang dịch vụ,
// để người đọc (và Google) tới được từng bài trong một bước thay vì lật
// qua nhiều trang phân trang của /blog và /tin-tuc.
export default function MucLucBaiVietPage() {
  const posts = [...allBlogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const categories = [...new Set(posts.map((post) => post.category))];

  return (
    <div className="bg-neutral-50 pt-24 pb-24">
      <section className="page-hero px-4 py-14 text-center text-white sm:py-20">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-gold-300">Mục lục</p>
        <h1 className="mx-auto mb-6 max-w-4xl text-3xl font-bold leading-tight sm:text-4xl">
          Toàn bộ bài viết và dịch vụ Crisis Shield
        </h1>
        <p className="mx-auto max-w-2xl text-primary-200">
          {posts.length} bài viết và {servicePages.length} trang dịch vụ, xếp theo nhóm. Bấm vào tên bài để đọc hướng dẫn chi tiết.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="heading-luxe mb-6 text-2xl font-bold text-primary-900">Trang dịch vụ</h2>
        <ul className="mb-14 space-y-2">
          {servicePages.map((page) => (
            <li key={page.path}>
              <Link
                href={page.path}
                className="flex min-h-[48px] items-center rounded-xl border border-neutral-200 bg-white px-4 py-3 font-semibold text-primary-900 transition hover:border-gold-500/60 hover:text-primary-700"
              >
                {page.cardTitle}
              </Link>
            </li>
          ))}
        </ul>

        {categories.map((category) => (
          <section key={category} className="mb-14">
            <h2 className="heading-luxe mb-6 text-2xl font-bold text-primary-900">
              {category} ({posts.filter((post) => post.category === category).length} bài)
            </h2>
            <ul className="space-y-2">
              {posts
                .filter((post) => post.category === category)
                .map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="flex min-h-[48px] flex-col justify-center rounded-xl border border-neutral-200 bg-white px-4 py-3 transition hover:border-gold-500/60 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <span className="font-semibold text-primary-900">{post.title}</span>
                      <time dateTime={post.publishedAt} className="shrink-0 text-sm text-neutral-500">
                        {formatPublishedAt(post.publishedAt)}
                      </time>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </section>
    </div>
  );
}
