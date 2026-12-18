import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import BlogTags from '@/components/BlogTags';
import { createMetadata } from '@/lib/seo';
import { allBlogPosts, formatPublishedAt, getBlogPost } from '@/lib/blog-posts';

export function generateStaticParams() {
  return allBlogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const relatedPosts = post.related
    .map((relatedSlug) => getBlogPost(relatedSlug))
    .filter((relatedPost) => relatedPost !== undefined);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: `https://www.crisisshield.biz.vn${post.image}`,
    author: { '@type': 'Organization', name: 'Crisis Shield' },
    publisher: {
      '@type': 'Organization',
      name: 'Crisis Shield',
      logo: { '@type': 'ImageObject', url: 'https://www.crisisshield.biz.vn/brand-logo.png' },
    },
    datePublished: post.publishedAt,
    keywords: post.tags.join(', '),
    mainEntityOfPage: `https://www.crisisshield.biz.vn/blog/${slug}`,
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: 'https://www.crisisshield.biz.vn' },
      { '@type': 'ListItem', position: 2, name: 'Kiến thức', item: 'https://www.crisisshield.biz.vn/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: `https://www.crisisshield.biz.vn/blog/${slug}` },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-24 sm:px-6 sm:pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <nav aria-label="Đường dẫn" className="mb-6 flex flex-wrap items-center gap-2 text-base font-medium text-neutral-700">
        <Link href="/" className="hover:text-primary-800">Trang chủ</Link>
        {' / '}
        <Link href="/blog" className="hover:text-primary-800">Kiến thức</Link>
      </nav>
      <span className="inline-flex min-h-[36px] items-center rounded-full border border-gold-500/50 bg-gold-300/20 px-4 py-1.5 text-sm font-bold text-primary-900">{post.category}</span>
      <h1 className="heading-luxe my-6 text-4xl font-bold leading-tight text-primary-900">{post.title}</h1>
      <p className="mb-5 text-base font-medium text-neutral-700"><time dateTime={post.publishedAt}>{formatPublishedAt(post.publishedAt)}</time> · {post.readTime} đọc · Crisis Shield</p>
      {post.sourceLabel && (
        <p className="mb-5 text-sm font-medium text-neutral-600">
          Nguồn: {post.sourceUrl ? (
            <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-primary-800 underline decoration-gold-500 decoration-2 underline-offset-4">{post.sourceLabel}</a>
          ) : post.sourceLabel}
        </p>
      )}
      <div className="mb-8">
        <BlogTags tags={post.tags} />
      </div>
      <img src={post.image} alt={post.title} width={1200} height={630} loading="lazy" decoding="async" className="mb-8 aspect-[16/9] w-full rounded-3xl border border-neutral-200 object-cover shadow-[0_22px_54px_rgba(10,26,51,.16)] sm:mb-10" />
      {post.sections.length > 1 && (
        <nav aria-label="Mục lục bài viết" className="sub-card mb-10 p-5 sm:p-6">
          <h2 className="mb-3 text-xl font-bold text-primary-900">Mục lục</h2>
          <ol className="space-y-1">
            {post.sections.map((section, index) => (
              <li key={section.heading}>
                <a href={`#muc-${index + 1}`} className="flex min-h-[48px] items-center gap-3 rounded-xl px-3 py-2 font-semibold leading-6 text-primary-900 transition hover:bg-primary-50">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary-900 text-sm font-bold text-gold-300">{index + 1}</span>
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className="article-body space-y-10 text-lg leading-8 text-neutral-700">
        <div className="space-y-5">
          {post.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {post.sections.map((section, index) => (
          <section key={section.heading} id={`muc-${index + 1}`} className="space-y-4">
            <h2 className="heading-luxe text-2xl font-bold text-primary-900">{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets && (
              <ul className="list-disc pl-6 space-y-2">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <section aria-labelledby="post-tags-title" className="sub-card mt-14 p-6 sm:p-8">
        <h2 id="post-tags-title" className="mb-2 text-xl font-bold text-primary-900">Thẻ bài viết</h2>
        <p className="mb-5 text-sm leading-relaxed text-neutral-600">Bấm một thẻ để xem các bài cùng tình huống.</p>
        <BlogTags tags={post.tags} />
      </section>

      {post.serviceLink && (
        <section className="sub-card mt-14 border-gold-500/50 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-primary-900 mb-3">Dịch vụ liên quan</h2>
          <p className="text-neutral-700 leading-relaxed mb-6">
            Nếu tình huống của bạn phức tạp hơn các bước tự xử lý trong bài, xem trang dịch vụ tương ứng để biết phạm vi hỗ trợ, quy trình và giới hạn thật trước khi quyết định.
          </p>
          <Link href={post.serviceLink.href} className="btn-gold-shine inline-flex min-h-[56px] items-center rounded-2xl px-6 py-3 font-bold text-primary-950">
            {post.serviceLink.label}
          </Link>
        </section>
      )}

      <aside className="section-luxe-dark mt-14 rounded-3xl p-6 text-white sm:p-8">
        <h2 className="text-2xl font-bold mb-3">Bạn đang gặp đúng tình huống này?</h2>
        <p className="text-primary-100 leading-relaxed mb-6">
          Nhắn Zalo hoặc gọi hotline 0877 852 153 để đội ngũ đánh giá tình trạng trước khi bạn thao tác sai làm mất cơ hội. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí được báo riêng qua tin nhắn sau khi đánh giá, rõ ràng trước khi bắt đầu.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="tel:0877852153" className="btn-gold-shine inline-flex min-h-[56px] items-center rounded-2xl px-6 py-3 font-bold text-primary-950">Gọi 0877 852 153</a>
          <a href="https://zalo.me/0877852153" target="_blank" rel="noopener noreferrer" className="btn-zalo-glow inline-flex min-h-[56px] items-center rounded-2xl border border-white/25 px-6 py-3 font-bold text-white">Nhắn Zalo</a>
          <Link href="/contact" className="inline-flex min-h-[56px] items-center rounded-2xl border border-white/30 px-6 py-3 font-bold text-white">Liên hệ tư vấn</Link>
        </div>
      </aside>

      {relatedPosts.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold text-primary-900 mb-5">Bài liên quan</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {relatedPosts.map((relatedPost) => (
              <article key={relatedPost.slug} className="sub-card sub-card-hover overflow-hidden">
                <Link href={`/blog/${relatedPost.slug}`} aria-label={relatedPost.title}><img src={relatedPost.image} alt="" width={800} height={450} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" /></Link>
                <div className="p-6">
                <span className="inline-flex rounded-full bg-primary-50 px-3 py-1.5 text-sm font-bold text-primary-800">{relatedPost.category}</span>
                <h3 className="text-lg font-semibold text-primary-900 leading-snug mt-4 mb-3">
                  <Link href={`/blog/${relatedPost.slug}`} className="hover:text-primary-800">{relatedPost.title}</Link>
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">{relatedPost.excerpt}</p>
                <p className="mb-5 text-sm font-medium text-neutral-600"><time dateTime={relatedPost.publishedAt}>{formatPublishedAt(relatedPost.publishedAt)}</time> · {relatedPost.readTime} đọc</p>
                <BlogTags tags={relatedPost.tags} label={`Thẻ của bài ${relatedPost.title}`} />
                <Link href={`/blog/${relatedPost.slug}`} className="mt-5 inline-flex min-h-[48px] items-center font-bold text-gold-600">Đọc bài hướng dẫn →</Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <nav aria-label="Liên kết liên quan" className="mt-12 flex flex-wrap gap-3">
        <Link href="/services" className="inline-flex min-h-[52px] items-center rounded-2xl bg-primary-900 px-5 py-3 font-bold text-white">Xem dịch vụ hỗ trợ</Link>
        <Link href="/process" className="inline-flex min-h-[52px] items-center rounded-2xl border border-primary-200 bg-white px-5 py-3 font-bold text-primary-900">Quy trình xử lý</Link>
        <Link href="/faq" className="inline-flex min-h-[52px] items-center rounded-2xl border border-primary-200 bg-white px-5 py-3 font-bold text-primary-900">Câu hỏi thường gặp</Link>
        <Link href="/contact" className="inline-flex min-h-[52px] items-center rounded-2xl border border-primary-200 bg-white px-5 py-3 font-bold text-primary-900">Liên hệ tư vấn</Link>
      </nav>
    </div>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return createMetadata({
      title: 'Bài viết không tồn tại',
      description: 'Trang bài viết không tồn tại.',
      path: '/blog',
    });
  }

  return createMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    keywords: [...post.keywords, ...post.tags],
    image: post.image,
  });
}
