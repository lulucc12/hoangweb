import type { Metadata } from 'next';
import { ChevronRight, Newspaper } from 'lucide-react';
import Link from 'next/link';
import BlogTags from '@/components/BlogTags';
import Pagination, { PAGE_SIZE, parsePage } from '@/components/Pagination';
import QuickContactCta from '@/components/QuickContactCta';
import { getNewsPosts, newsGroups, newsKindLabel } from '@/lib/news';
import { formatPublishedAt, type BlogPost } from '@/lib/blog-posts';
import { createMetadata, truncateAtWord } from '@/lib/seo';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ nhom?: string; page?: string }>;
}): Promise<Metadata> {
  const { nhom, page } = await searchParams;
  const activeGroup = newsGroups.find((group) => group.id === nhom);
  if (activeGroup) {
    return createMetadata({
      title: `Tin tức nhóm ${activeGroup.label}`,
      description: `Tin tức và phân tích bảo mật mạng xã hội thuộc nhóm ${activeGroup.label} tại Crisis Shield.`,
      path: '/tin-tuc',
      noIndex: true,
    });
  }
  const totalPages = Math.max(1, Math.ceil(getNewsPosts().length / PAGE_SIZE));
  const currentPage = parsePage(page, totalPages);
  return createMetadata({
    title: currentPage > 1 ? `Tin tức bảo mật - trang ${currentPage}` : 'Tin tức bảo mật mạng xã hội',
    description:
      'Tin tức và phân tích bảo mật mạng xã hội: chính sách Meta, lừa đảo chiếm tài khoản, đình chỉ 180 ngày, Fanpage/BM và giả mạo thương hiệu, kèm hướng dẫn xử lý qua kênh chính thức.',
    path: currentPage > 1 ? `/tin-tuc?page=${currentPage}` : '/tin-tuc',
    keywords: ['tin tức bảo mật mạng xã hội', 'chính sách meta', 'facebook bị đình chỉ 180 ngày'],
  });
}

function groupPosts(posts: BlogPost[]) {
  // Gán bài theo nhóm cụ thể trước để Lừa đảo/Giả mạo không bị nhóm rộng nuốt mất,
  // nhưng vẫn hiển thị theo thứ tự newsGroups.
  const priority = ['lua-dao', 'gia-mao', 'dinh-chi', 'fanpage-bm', 'chinh-sach-meta', 'bao-mat-mang-xa-hoi'];
  const remaining = [...posts];
  const assigned = new Map<string, BlogPost[]>();
  for (const id of priority) {
    const group = newsGroups.find((item) => item.id === id);
    if (!group) continue;
    const matched = remaining.filter(group.match);
    for (const post of matched) remaining.splice(remaining.indexOf(post), 1);
    assigned.set(id, matched);
  }
  return newsGroups
    .map((group) => ({ ...group, posts: assigned.get(group.id) ?? [] }))
    .filter((group) => group.posts.length > 0);
}

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ nhom?: string; page?: string }>;
}) {
  const { nhom, page } = await searchParams;
  const posts = getNewsPosts();
  const grouped = groupPosts(posts);
  const activeGroup = grouped.find((group) => group.id === nhom);
  const allVisibleGroups = activeGroup ? [activeGroup] : grouped;
  const visibleCount = allVisibleGroups.reduce((sum, group) => sum + group.posts.length, 0);
  const flatPosts = allVisibleGroups.flatMap((group) =>
    group.posts.map((post) => ({ post, groupLabel: group.label })),
  );
  const totalPages = Math.max(1, Math.ceil(flatPosts.length / PAGE_SIZE));
  const currentPage = parsePage(page, totalPages);
  const pageItems = flatPosts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const visibleGroups = allVisibleGroups
    .map((group) => ({
      ...group,
      posts: pageItems.filter((item) => item.groupLabel === group.label).map((item) => item.post),
    }))
    .filter((group) => group.posts.length > 0);

  return (
    <div className="bg-neutral-50 pt-24 pb-24">
      <section className="page-hero px-4 py-14 text-center text-white sm:py-20">
        <p className="mb-3 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.22em] text-gold-300">
          <Newspaper className="h-4 w-4" aria-hidden="true" /> Tin tức
        </p>
        <h1 className="mx-auto mb-6 max-w-4xl text-3xl font-bold leading-tight text-white sm:text-4xl">
          Tin tức &amp; phân tích bảo mật mạng xã hội
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-8 text-primary-100">
          Chính sách Meta, lừa đảo chiếm tài khoản, đình chỉ 180 ngày, Fanpage/BM và giả mạo
          thương hiệu. Bài tin/phân tích mới được cập nhật tại đây; bài nền liên quan được ghi rõ
          nhãn để phân biệt với bài hướng dẫn xử lý từng tình huống.
        </p>
        <nav aria-label="Nhóm tin tức" className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-3">
          <Link
            href="/tin-tuc"
            aria-current={!activeGroup ? 'page' : undefined}
            className={`inline-flex min-h-[48px] items-center rounded-full border px-4 py-2.5 text-sm font-bold transition ${
              !activeGroup
                ? 'border-gold-500 bg-gold-500 text-primary-950'
                : 'border-gold-300/80 bg-primary-950/70 text-white shadow-sm hover:bg-gold-500 hover:text-primary-950'
            }`}
          >
            Tất cả ({posts.length} bài)
          </Link>
          {grouped.map((group) => (
            <Link
              key={group.id}
              href={`/tin-tuc?nhom=${group.id}`}
              aria-current={activeGroup?.id === group.id ? 'page' : undefined}
              className={`inline-flex min-h-[48px] items-center rounded-full border px-4 py-2.5 text-sm font-bold transition ${
                activeGroup?.id === group.id
                  ? 'border-gold-500 bg-gold-500 text-primary-950'
                  : 'border-gold-300/80 bg-primary-950/70 text-white shadow-sm hover:bg-gold-500 hover:text-primary-950'
              }`}
            >
              {group.label} ({group.posts.length} bài)
            </Link>
          ))}
        </nav>
        {activeGroup && (
          <p className="mx-auto mt-5 max-w-2xl text-sm font-semibold text-gold-300">
            Đang xem {visibleCount} bài thuộc nhóm {activeGroup.label}. Bấm “Tất cả” để xem mọi nhóm.
          </p>
        )}
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-primary-100">
          Cần hướng dẫn xử lý theo đúng tình huống của bạn?{' '}
          <Link href="/blog" className="font-bold text-gold-300 underline-offset-4 hover:underline">
            Xem Bài viết / Hướng dẫn
          </Link>{' '}
          hoặc{' '}
          <Link href="/services" className="font-bold text-gold-300 underline-offset-4 hover:underline">
            xem dịch vụ hỗ trợ
          </Link>
          .
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-12">
          <QuickContactCta />
        </div>

        {visibleGroups.map((group) => (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={`${group.id}-title`}
            className="mb-16 scroll-mt-28 last:mb-0"
          >
            <div className="mb-8 max-w-3xl">
              <h2 id={`${group.id}-title`} className="heading-luxe mb-2 text-2xl font-bold text-primary-900 md:text-3xl">
                {group.label}
              </h2>
              <p className="leading-8 text-neutral-600">{group.description}</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {group.posts.map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-xl"
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    aria-label={`Đọc bài: ${post.title}`}
                    className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold-500"
                  >
                    <img
                      src={post.image}
                      alt={truncateAtWord(post.title, 110)}
                      className="h-40 w-full object-cover"
                      loading="lazy"
                      width={400}
                      height={300}
                      decoding="async"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-4 flex flex-wrap gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-sm font-bold ${
                          post.kind === 'tin-tuc'
                            ? 'bg-gold-500 text-primary-950'
                            : 'bg-primary-50 text-primary-800'
                        }`}
                      >
                        {newsKindLabel(post)}
                      </span>
                      <span className="rounded-full bg-neutral-100 px-3 py-1 text-sm font-bold text-neutral-700">
                        {group.label}
                      </span>
                    </div>
                    <h3 className="mb-3 text-xl font-bold leading-snug text-primary-900 group-hover:text-primary-700">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mb-5 flex-1 text-sm leading-relaxed text-neutral-600">{post.excerpt}</p>
                    <div className="mb-5">
                      <BlogTags tags={post.tags} label={`Thẻ của bài ${post.title}`} />
                    </div>
                    <p className="mb-4 text-sm font-medium text-neutral-600">
                      <time dateTime={post.publishedAt}>{formatPublishedAt(post.publishedAt)}</time> · 
                      {post.readTime} đọc
                      {post.sourceLabel ? ` · Nguồn: ${post.sourceLabel}` : ''}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex min-h-[48px] w-max items-center gap-1 rounded-xl bg-gold-500 px-4 py-3 text-sm font-bold text-primary-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                    >
                      Đọc bài <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
        <Pagination
          basePath="/tin-tuc"
          page={currentPage}
          totalPages={totalPages}
          extraParams={activeGroup ? { nhom: activeGroup.id } : {}}
        />
      </section>
    </div>
  );
}
