import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import BlogTags from '@/components/BlogTags';
import QuickContactCta from '@/components/QuickContactCta';
import { allBlogPosts, formatPublishedAt, type BlogPost } from '@/lib/blog-posts';

const groups: { id: string; label: string; description: string; match: (post: BlogPost) => boolean }[] = [
  {
    id: 'dinh-chi-180-ngay',
    label: 'Khóa / đình chỉ 180 ngày',
    description: 'Bị vô hiệu hóa, đình chỉ 180 ngày, khóa 282/956, giấy tờ không khớp và kháng nghị bị từ chối.',
    match: (post) =>
      /180|282|956|vô hiệu hóa|giấy tờ|kháng nghị/i.test(`${post.title} ${post.slug}`) &&
      !/hack|lừa đảo/i.test(post.title),
  },
  {
    id: 'bi-hack',
    label: 'Bị hack / chiếm quyền',
    description: 'Bị đổi email, số điện thoại, mất quyền truy cập và cách nhận biết dịch vụ lấy lại tài khoản lừa đảo.',
    match: (post) => /hack|chiếm quyền|lừa đảo dịch vụ/i.test(post.title),
  },
  {
    id: 'fanpage-bm',
    label: 'Fanpage & BM',
    description: 'Mất quyền quản trị Fanpage, BM bị chuyển, tài khoản quảng cáo bị hạn chế, nhân viên cũ hoặc agency giữ quyền.',
    match: (post) => post.category === 'Fanpage & BM' || /fanpage|bm|quảng cáo/i.test(post.title),
  },
  {
    id: 'boc-phot-danh-tieng',
    label: 'Bóc phốt / danh tiếng',
    description: 'Bị bóc phốt, xuyên tạc, review ảo, giả mạo thương hiệu, khủng hoảng truyền thông và bảo vệ danh tiếng.',
    match: () => true,
  },
];

function groupPosts(posts: BlogPost[]) {
  const remaining = [...posts];
  return groups
    .map((group) => {
      const posts = remaining.filter(group.match);
      for (const post of posts) remaining.splice(remaining.indexOf(post), 1);
      return { ...group, posts };
    })
    .filter((group) => group.posts.length > 0);
}

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ tag?: string }> }) {
  const { tag } = await searchParams;
  const allTags = [...new Set(allBlogPosts.flatMap((post) => post.tags))];
  const activeTag = tag && allTags.includes(tag) ? tag : undefined;
  const visiblePosts = activeTag ? allBlogPosts.filter((post) => post.tags.includes(activeTag)) : allBlogPosts;
  const grouped = groupPosts(visiblePosts);

  return (
    <div className="bg-neutral-50 pt-24 pb-24">
      <section className="page-hero px-4 py-14 text-center text-white sm:py-20">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-gold-300">Bài viết / Hướng dẫn</p>
        <h1 className="mx-auto mb-6 max-w-4xl text-3xl font-bold leading-tight sm:text-4xl">
          Kiến thức xử lý sự cố Facebook &amp; khủng hoảng truyền thông
        </h1>
        <p className="mx-auto max-w-2xl text-primary-200">
          Chọn đúng cụm tình huống bên dưới rồi bấm vào thẻ bài để đọc hướng dẫn chi tiết: đình chỉ 180 ngày, bị hack, mất quyền Fanpage/BM, bị bóc phốt.
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-primary-200">
          Tin mới và phân tích bảo mật mạng xã hội nằm tại{' '}
          <Link href="/tin-tuc" className="font-bold text-gold-300 underline-offset-4 hover:underline">
            trang Tin tức
          </Link>
          .
        </p>
        <nav aria-label="Nhóm bài viết" className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-3">
          {grouped.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="inline-flex min-h-[48px] items-center rounded-full border border-gold-400/60 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-gold-500 hover:text-primary-950"
            >
              {group.label} ({group.posts.length} bài)
            </a>
          ))}
        </nav>
        <nav aria-label="Lọc bài viết theo thẻ" className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2">
          <Link
            href="/blog"
            aria-current={!activeTag ? 'page' : undefined}
            className={`inline-flex min-h-[44px] items-center rounded-full border px-3.5 py-2 text-sm font-bold transition ${!activeTag ? 'border-gold-500 bg-gold-500 text-primary-950' : 'border-white/30 bg-white/5 text-white hover:border-gold-400 hover:text-gold-300'}`}
          >
            Tất cả bài viết
          </Link>
          {allTags.map((item) => (
            <Link
              key={item}
              href={`/blog?tag=${encodeURIComponent(item)}`}
              aria-current={activeTag === item ? 'page' : undefined}
              className={`inline-flex min-h-[44px] items-center rounded-full border px-3.5 py-2 text-sm font-bold transition ${activeTag === item ? 'border-gold-500 bg-gold-500 text-primary-950' : 'border-white/30 bg-white/5 text-white hover:border-gold-400 hover:text-gold-300'}`}
            >
              #{item} ({allBlogPosts.filter((post) => post.tags.includes(item)).length})
            </Link>
          ))}
        </nav>
        {activeTag && (
          <p className="mx-auto mt-5 max-w-2xl text-sm font-semibold text-gold-300">
            Đang lọc {visiblePosts.length} bài theo thẻ #{activeTag}. Bấm “Tất cả bài viết” để bỏ lọc.
          </p>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-12">
          <QuickContactCta />
        </div>

        {grouped.map((group) => (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="mb-16 scroll-mt-28 last:mb-0">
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
                  <Link href={`/blog/${post.slug}`} aria-label={`Đọc bài: ${post.title}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold-500">
                    <img src={post.image} alt="" className="h-40 w-full object-cover" loading="lazy" width={400} height={300} decoding="async" />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="mb-4 w-max rounded-full bg-primary-50 px-3 py-1 text-sm font-bold text-primary-800">
                      {post.category}
                    </span>
                    <h3 className="mb-3 text-xl font-bold leading-snug text-primary-900 group-hover:text-primary-700">
                      <Link href={`/blog/${post.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500">{post.title}</Link>
                    </h3>
                    <p className="mb-5 flex-1 text-sm leading-relaxed text-neutral-600">{post.excerpt}</p>
                    <div className="mb-5">
                      <BlogTags tags={post.tags} label={`Thẻ của bài ${post.title}`} />
                    </div>
                    <p className="mb-4 text-sm font-medium text-neutral-600"><time dateTime={post.publishedAt}>{formatPublishedAt(post.publishedAt)}</time> · {post.readTime} đọc</p>
                    <Link href={`/blog/${post.slug}`} className="inline-flex min-h-[48px] w-max items-center gap-1 rounded-xl bg-gold-500 px-4 py-3 text-sm font-bold text-primary-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500">
                      Đọc bài hướng dẫn <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </section>
    </div>
  );
}
