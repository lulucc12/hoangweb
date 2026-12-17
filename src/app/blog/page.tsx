import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import QuickContactCta from '@/components/QuickContactCta';
import { allBlogPosts, type BlogPost } from '@/lib/blog-posts';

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

function groupPosts() {
  const remaining = [...allBlogPosts];
  return groups
    .map((group) => {
      const posts = remaining.filter(group.match);
      for (const post of posts) remaining.splice(remaining.indexOf(post), 1);
      return { ...group, posts };
    })
    .filter((group) => group.posts.length > 0);
}

export default function BlogPage() {
  const grouped = groupPosts();

  return (
    <div className="bg-neutral-50 pt-24 pb-24">
      <section className="bg-primary-900 px-4 py-16 text-center text-white sm:py-20">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-gold-300">Bài viết / Hướng dẫn</p>
        <h1 className="mx-auto mb-6 max-w-4xl text-3xl font-bold leading-tight sm:text-4xl">
          Kiến thức xử lý sự cố Facebook &amp; khủng hoảng truyền thông
        </h1>
        <p className="mx-auto max-w-2xl text-primary-200">
          Chọn đúng cụm tình huống bên dưới rồi bấm vào thẻ bài để đọc hướng dẫn chi tiết: đình chỉ 180 ngày, bị hack, mất quyền Fanpage/BM, bị bóc phốt.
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
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  aria-label={`Đọc bài: ${post.title}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                >
                  <img src={post.image} alt="" className="h-40 w-full object-cover" loading="lazy" width={400} height={300} decoding="async" />
                  <div className="flex flex-1 flex-col p-6">
                    <span className="mb-4 w-max rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary-800">
                      {post.category}
                    </span>
                    <h3 className="mb-3 text-xl font-bold leading-snug text-primary-900 group-hover:text-primary-700">
                      {post.title}
                    </h3>
                    <p className="mb-6 flex-1 text-sm leading-relaxed text-neutral-600">{post.excerpt}</p>
                    <p className="mb-4 text-xs text-neutral-500">{post.readTime} đọc</p>
                    <span className="inline-flex min-h-[48px] w-max items-center gap-1 rounded-xl bg-gold-500 px-4 py-3 text-sm font-bold text-primary-950">
                      Đọc bài hướng dẫn <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </section>
    </div>
  );
}
