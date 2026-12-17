import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import BlogTags from '@/components/BlogTags';
import { createMetadata } from '@/lib/seo';
import { allBlogPosts, getBlogPost } from '@/lib/blog-posts';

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
    <div className="max-w-4xl mx-auto px-6 py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <nav aria-label="Đường dẫn" className="mb-6 text-sm text-neutral-500">
        <Link href="/" className="hover:text-primary-800">Trang chủ</Link>
        {' / '}
        <Link href="/blog" className="hover:text-primary-800">Kiến thức</Link>
      </nav>
      <span className="text-xs font-semibold text-primary-800 bg-primary-50 px-3 py-1 rounded-full">{post.category}</span>
      <h1 className="text-4xl font-bold my-6 text-primary-900 leading-tight">{post.title}</h1>
      <p className="text-sm text-neutral-500 mb-5">{post.readTime} đọc · Crisis Shield</p>
      <div className="mb-8">
        <BlogTags tags={post.tags} />
      </div>
      <img src={post.image} alt={post.title} width={1200} height={630} loading="lazy" decoding="async" className="w-full h-80 object-cover rounded-2xl mb-10" />
      <div className="text-lg leading-relaxed text-neutral-700 space-y-10">
        <div className="space-y-5">
          {post.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {post.sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="text-2xl font-bold text-primary-900">{section.heading}</h2>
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

      <section aria-labelledby="post-tags-title" className="mt-14 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8">
        <h2 id="post-tags-title" className="mb-2 text-xl font-bold text-primary-900">Thẻ bài viết</h2>
        <p className="mb-5 text-sm leading-relaxed text-neutral-600">Bấm một thẻ để xem các bài cùng tình huống.</p>
        <BlogTags tags={post.tags} />
      </section>

      {post.serviceLink && (
        <section className="mt-14 rounded-2xl border border-primary-200 bg-primary-50 p-8">
          <h2 className="text-2xl font-bold text-primary-900 mb-3">Dịch vụ liên quan</h2>
          <p className="text-neutral-700 leading-relaxed mb-6">
            Nếu tình huống của bạn phức tạp hơn các bước tự xử lý trong bài, xem trang dịch vụ tương ứng để biết phạm vi hỗ trợ, quy trình và giới hạn thật trước khi quyết định.
          </p>
          <Link href={post.serviceLink.href} className="inline-block rounded-xl bg-primary-900 px-5 py-3 font-semibold text-white">
            {post.serviceLink.label}
          </Link>
        </section>
      )}

      <aside className="mt-14 rounded-2xl bg-primary-900 p-8 text-white">
        <h2 className="text-2xl font-bold mb-3">Bạn đang gặp đúng tình huống này?</h2>
        <p className="text-primary-100 leading-relaxed mb-6">
          Nhắn Zalo hoặc gọi hotline 0877 852 153 để đội ngũ đánh giá tình trạng trước khi bạn thao tác sai làm mất cơ hội. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí được báo riêng qua tin nhắn sau khi đánh giá, rõ ràng trước khi bắt đầu.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="tel:0877852153" className="rounded-xl bg-amber-400 px-5 py-3 font-bold text-primary-950">Gọi 0877 852 153</a>
          <Link href="/contact" className="rounded-xl border border-white/30 px-5 py-3 font-semibold text-white">Liên hệ tư vấn</Link>
        </div>
      </aside>

      {relatedPosts.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold text-primary-900 mb-5">Bài liên quan</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {relatedPosts.map((relatedPost) => (
              <article key={relatedPost.slug} className="rounded-2xl border border-neutral-200 bg-white p-6">
                <span className="text-xs font-semibold text-primary-800 bg-primary-50 px-3 py-1 rounded-full">{relatedPost.category}</span>
                <h3 className="text-lg font-semibold text-primary-900 leading-snug mt-4 mb-3">
                  <Link href={`/blog/${relatedPost.slug}`} className="hover:text-primary-800">{relatedPost.title}</Link>
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-5">{relatedPost.excerpt}</p>
                <BlogTags tags={relatedPost.tags} label={`Thẻ của bài ${relatedPost.title}`} />
              </article>
            ))}
          </div>
        </section>
      )}

      <nav aria-label="Liên kết liên quan" className="mt-12 flex flex-wrap gap-3">
        <Link href="/services" className="rounded-xl bg-primary-900 px-5 py-3 font-semibold text-white">Xem dịch vụ hỗ trợ</Link>
        <Link href="/process" className="rounded-xl border border-primary-200 px-5 py-3 font-semibold text-primary-900">Quy trình xử lý</Link>
        <Link href="/faq" className="rounded-xl border border-primary-200 px-5 py-3 font-semibold text-primary-900">Câu hỏi thường gặp</Link>
        <Link href="/contact" className="rounded-xl border border-primary-200 px-5 py-3 font-semibold text-primary-900">Liên hệ tư vấn</Link>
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
