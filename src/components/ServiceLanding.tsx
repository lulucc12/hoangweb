import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  FileText,
  KeyRound,
  ListChecks,
  MessageCircle,
  Phone,
  Scale,
  TriangleAlert,
} from 'lucide-react';
import BlogTags from '@/components/BlogTags';
import ConsultationRequestForm from '@/components/ConsultationRequestForm';
import CitationAssets180 from '@/components/CitationAssets180';
import Disclaimer from '@/components/Disclaimer';
import { ContactActionLink } from '@/components/ContactActionLink';
import { formatPublishedAt, getBlogPost } from '@/lib/blog-posts';
import { servicePages, type ServicePage } from '@/lib/service-pages';
import { siteName, siteUrl, truncateAtWord } from '@/lib/seo';

function jsonLd(page: ServicePage) {
  const url = new URL(page.path, siteUrl).toString();
  const graph = [
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: page.h1,
      description: page.metaDescription,
      url,
      serviceType: page.cardTitle,
      areaServed: 'VN',
      provider: {
        '@type': 'Organization',
        name: siteName,
        url: siteUrl,
        telephone: '+84877852153',
      },
      ...(page.pricing
        ? {
            offers: page.pricing.map((row) => {
              // Giá thấp nhất trích từ chính chuỗi giá công khai trên trang;
              // "Miễn phí" = 0. Không suy diễn giá cho trang không có bảng giá.
              const match = row.price.match(/\d[\d.]*/);
              const price = /miễn phí/i.test(row.price)
                ? 0
                : match
                  ? Number(match[0].replace(/\./g, ''))
                  : undefined;
              return {
                '@type': 'Offer',
                name: row.item,
                description: `${row.price}. ${row.note}`,
                ...(price !== undefined ? { price } : {}),
                priceCurrency: 'VND',
                availability: 'https://schema.org/InStock',
                url,
              };
            }),
          }
        : {}),
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: page.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Trang chủ',
          item: siteUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Dịch vụ',
          item: new URL('/services', siteUrl).toString(),
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: page.cardTitle,
          item: url,
        },
      ],
    },
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function ContactButtons({ source, dark = true }: { source: string; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <ContactActionLink
        action="call"
        source={source}
        className="btn-gold-shine min-h-[56px] flex-1 px-6 py-4 text-base font-bold text-primary-950 sm:flex-none sm:px-8"
      >
        <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
        Gọi: 0877 852 153
      </ContactActionLink>
      <ContactActionLink
        action="zalo"
        source={source}
        className={`min-h-[56px] flex-1 px-6 py-4 text-base font-bold sm:flex-none sm:px-8 ${
          dark ? 'btn-zalo-glow text-white' : 'bg-primary-800 text-white hover:bg-primary-900'
        }`}
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        Nhắn Zalo: 0877 852 153
      </ContactActionLink>
    </div>
  );
}

export default function ServiceLanding({ page }: { page: ServicePage }) {
  const otherServices = servicePages.filter((item) => item.slug !== page.slug);

  return (
    <div className="bg-neutral-50 pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd(page)).replace(/</g, '\\u003c'),
        }}
      />

      {/* Hero: trả lời ngay + nút liên hệ dễ chạm */}
      <section className="hero-luxe relative overflow-hidden">
        <div className="hero-sparkles" aria-hidden="true" />
        <div className="hero-aurora" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <nav aria-label="Đường dẫn" className="mb-6 flex flex-wrap items-center gap-1 text-sm text-primary-200">
            <Link href="/" className="inline-flex min-h-[44px] items-center py-2 hover:text-white">
              Trang chủ
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            <Link href="/services" className="inline-flex min-h-[44px] items-center py-2 hover:text-white">
              Dịch vụ
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span aria-current="page" className="py-1 font-semibold text-gold-300">
              {page.cardTitle}
            </span>
          </nav>

          <div className="hero-badge mb-5 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-white/10 px-3 py-1.5 text-sm font-semibold text-gold-300">
            <span className="dot-live h-2 w-2 shrink-0 rounded-full bg-gold-300" aria-hidden="true" />
            {page.eyebrow}
          </div>

          <h1 className="hero-title mb-6 max-w-4xl text-4xl font-bold leading-[1.12] md:text-5xl">{page.h1}</h1>

          {page.directAnswer.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="mb-4 max-w-3xl text-base leading-8 text-primary-100 md:text-lg">
              {paragraph}
            </p>
          ))}

{page.publishedAt ? (
            <p className="mt-2 text-sm font-medium text-primary-200">
              Cập nhật: <time dateTime={page.publishedAt}>{formatPublishedAt(page.publishedAt)}</time> (giờ Việt Nam)
            </p>
          ) : null}
          {page.tags ? (
            <div className="mt-4">
              <BlogTags tags={page.tags} label="Thẻ dịch vụ" />
            </div>
          ) : null}

          <div className="mt-8">
            <ContactButtons source={`Service page: ${page.slug}`} />
            <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-primary-200">
              <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
{page.pricing
                ? 'Cam kết: không bao giờ hỏi mật khẩu hay mã xác thực của bạn. Kiểm tra ca miễn phí, giá công khai theo bảng giá dưới đây, hoàn cọc 100% nếu không gỡ được trong 30 ngày.'
                : 'Cam kết: không bao giờ hỏi mật khẩu hay mã xác thực của bạn. Giá báo riêng qua tin nhắn sau khi đánh giá tình trạng cụ thể.'}
            </p>
          </div>
        </div>
      </section>

      {/* Ba giới hạn thật, nói rõ ngay từ đầu */}
      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            <div className="card-luxe rounded-2xl border border-neutral-200 p-6">
              <KeyRound className="icon-glow mb-4 h-11 w-11 rounded-xl bg-primary-900 p-2.5 text-gold-300" aria-hidden="true" />
              <h2 className="mb-2 text-lg font-bold text-primary-900">Không hỏi mật khẩu, mã xác thực</h2>
              <p className="text-base leading-7 text-neutral-700">
                Mọi bước đều thực hiện trên tài khoản của chính bạn qua kênh chính thức của nền tảng. Ai hỏi mật khẩu hoặc mã xác thực đều là dấu hiệu rủi ro.
              </p>
            </div>
            <div className="card-luxe rounded-2xl border border-neutral-200 p-6">
              <Scale className="icon-glow mb-4 h-11 w-11 rounded-xl bg-primary-900 p-2.5 text-gold-300" aria-hidden="true" />
              <h2 className="mb-2 text-lg font-bold text-primary-900">Quyết định cuối thuộc nền tảng</h2>
              <p className="text-base leading-7 text-neutral-700">
                Chúng tôi chuẩn bị hồ sơ và đi đúng quy trình chính thức, nhưng không cam kết chắc chắn kết quả thay Meta hay bất kỳ nền tảng nào.
              </p>
            </div>
            <div className="card-luxe rounded-2xl border border-neutral-200 p-6">
              <Banknote className="icon-glow mb-4 h-11 w-11 rounded-xl bg-primary-900 p-2.5 text-gold-300" aria-hidden="true" />
{page.pricing ? (
                <>
                  <h2 className="mb-2 text-lg font-bold text-primary-900">Giá công khai, hoàn cọc 100%</h2>
                  <p className="text-base leading-7 text-neutral-700">
                    Kiểm tra ca miễn phí, bảng giá công khai ngay trên trang này. Cọc 50% khi nhận ca, không gỡ được trong 30 ngày hoàn cọc 100%.
                  </p>
                </>
              ) : (
                <>
                  <h2 className="mb-2 text-lg font-bold text-primary-900">Giá báo riêng sau đánh giá</h2>
                  <p className="text-base leading-7 text-neutral-700">
                    Mỗi trường hợp khác nhau về tình trạng, bằng chứng và khối lượng hồ sơ. Giá được báo riêng qua tin nhắn sau khi đánh giá, không báo một giá chung.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>


      {page.pricing ? (
        <section className="bg-white py-12 md:py-16" aria-labelledby="bang-gia">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 id="bang-gia" className="heading-luxe mb-4 text-3xl font-bold text-primary-900">Bảng giá công khai</h2>
            <p className="mb-8 max-w-3xl leading-8 text-neutral-600">
              Giá chốt rõ sau bước kiểm tra ca miễn phí, trước khi nhận tiền cọc. Chỉ nhận ca có căn cứ vi phạm chính sách nền tảng hoặc pháp luật.
            </p>
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-subtle">
              <div className="hidden grid-cols-[1.1fr_1fr_1.6fr] gap-4 bg-primary-900 px-6 py-4 text-sm font-bold text-white md:grid">
                <span>Hạng mục</span>
                <span>Giá</span>
                <span>Ghi chú</span>
              </div>
              {page.pricing.map((row, index) => (
                <div
                  key={row.item}
                  className={`grid gap-2 px-5 py-5 md:grid-cols-[1.1fr_1fr_1.6fr] md:gap-4 md:px-6 ${index > 0 ? 'border-t border-neutral-200' : ''} ${index % 2 === 1 ? 'bg-neutral-50' : 'bg-white'}`}
                >
                  <h3 className="text-base font-bold leading-7 text-primary-900">{row.item}</h3>
                  <p className="text-base font-bold leading-7 text-gold-600">{row.price}</p>
                  <p className="text-base leading-7 text-neutral-700">{row.note}</p>
                </div>
              ))}
            </div>
            {page.pricingNote ? <p className="mt-6 leading-8 text-neutral-600">{page.pricingNote}</p> : null}
            <div className="mt-6">
              <ContactButtons source={`Service page pricing: ${page.slug}`} dark={false} />
            </div>
          </div>
        </section>
      ) : null}

      {page.images ? (
        <section className="py-12 md:py-16" aria-labelledby="hinh-anh-dich-vu">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 id="hinh-anh-dich-vu" className="heading-luxe mb-8 text-3xl font-bold text-primary-900">Quy trình gỡ bài viết qua hình ảnh</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {page.images.map((image) => (
                <figure key={image.src} className="card-luxe overflow-hidden rounded-2xl border border-neutral-200 bg-white">
                  <img src={image.src} alt={image.alt} width={1200} height={675} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" />
                  <figcaption className="px-5 py-4 text-sm font-medium leading-6 text-neutral-700">{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {page.pricing ? (
        <section className="bg-white py-12 md:py-16" aria-labelledby="kiem-tra-ca">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 id="kiem-tra-ca" className="heading-luxe mb-4 text-3xl font-bold text-primary-900">Gửi link bài viết, kiểm tra ca miễn phí</h2>
            <p className="mb-8 max-w-3xl leading-8 text-neutral-600">
              Điền họ tên, số Zalo và dán link bài viết, video hoặc kết quả tìm kiếm cần gỡ vào ô mô tả. Chúng tôi phân loại căn cứ gỡ và báo giá cụ thể trước khi bạn quyết định. Không gửi mật khẩu hay mã xác thực.
            </p>
            <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-4 sm:p-6">
              <ConsultationRequestForm source={`Trang dich vu go bai viet: ${page.slug}`} className="max-w-none mx-0" />
            </div>
          </div>
        </section>
      ) : null}

      {/* Phân biệt tình huống */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="heading-luxe mb-4 text-3xl font-bold text-primary-900">Bạn đang ở tình huống nào?</h2>
          <p className="mb-8 max-w-3xl leading-8 text-neutral-600">{page.situationsIntro}</p>

          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-subtle">
            <div className="hidden grid-cols-[1fr_1.2fr_1.2fr] gap-4 bg-primary-900 px-6 py-4 text-sm font-bold text-white md:grid">
              <span>Tình huống</span>
              <span>Dấu hiệu nhận biết</span>
              <span>Hướng xử lý</span>
            </div>
            {page.situations.map((situation, index) => (
              <div
                key={situation.caseName}
                className={`grid gap-3 px-5 py-5 md:grid-cols-[1fr_1.2fr_1.2fr] md:gap-4 md:px-6 ${
                  index > 0 ? 'border-t border-neutral-200' : ''
                } ${index % 2 === 1 ? 'bg-neutral-50' : 'bg-white'}`}
              >
                <h3 className="text-base font-bold leading-7 text-primary-900">{situation.caseName}</h3>
                <p className="text-base leading-7 text-neutral-700">
                  <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-gold-600 md:hidden">
                    Dấu hiệu nhận biết
                  </span>
                  {situation.signs}
                </p>
                <p className="text-base leading-7 text-neutral-700">
                  <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-gold-600 md:hidden">
                    Hướng xử lý
                  </span>
                  {situation.direction}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 leading-8 text-neutral-600">
            Chưa chắc mình thuộc tình huống nào? Gửi ảnh chụp thông báo bạn đang thấy qua Zalo, chúng tôi giúp phân loại trước khi bạn quyết định bước tiếp theo.
          </p>
          <div className="mt-4">
            <ContactButtons source={`Service page situations: ${page.slug}`} dark={false} />
          </div>
        </div>
      </section>

      {page.slug === 'mo-khoa-facebook-vo-hieu-hoa' ? <CitationAssets180 /> : null}

      {/* Bước qua kênh chính thức */}
      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="heading-luxe mb-4 text-3xl font-bold text-primary-900">Các bước qua kênh chính thức của nền tảng</h2>
          <p className="mb-8 max-w-3xl leading-8 text-neutral-600">{page.stepsIntro}</p>
          <ol className="grid gap-5 md:grid-cols-2">
            {page.steps.map((step, index) => (
              <li key={step.slice(0, 32)} className="card-luxe flex gap-4 rounded-2xl border border-neutral-200 p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-900 text-base font-bold text-gold-300">
                  {index + 1}
                </span>
                <p className="text-sm leading-7 text-neutral-700">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 leading-8 text-neutral-600">
            Xem tổng thể cách chúng tôi tiếp nhận và xử lý một vụ việc tại trang{' '}
            <Link href="/process" className="font-semibold text-primary-800 underline decoration-gold-500 decoration-2 underline-offset-4">
              quy trình làm việc
            </Link>
            , hoặc đọc các{' '}
            <Link href="/faq" className="font-semibold text-primary-800 underline decoration-gold-500 decoration-2 underline-offset-4">
              câu hỏi thường gặp
            </Link>{' '}
            trước khi liên hệ.
          </p>
        </div>
      </section>

      {/* Giấy tờ + lỗi làm mất cơ hội */}
      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-5xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl bg-primary-900 p-6 text-white md:p-8">
            <h2 className="mb-5 flex items-center gap-3 text-2xl font-bold text-white">
              <FileText className="h-6 w-6 shrink-0 text-gold-300" aria-hidden="true" />
              Giấy tờ, bằng chứng cần chuẩn bị
            </h2>
            <ul className="space-y-3">
              {page.documents.map((document) => (
                <li key={document.slice(0, 32)} className="flex items-start gap-2.5 text-sm leading-7 text-primary-100">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                  {document}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-red-200 bg-white p-6 md:p-8">
            <h2 className="mb-5 flex items-center gap-3 text-2xl font-bold text-primary-900">
              <TriangleAlert className="h-6 w-6 shrink-0 text-crisis-red" aria-hidden="true" />
              Lỗi làm mất cơ hội
            </h2>
            <ul className="space-y-3">
              {page.mistakes.map((mistake) => (
                <li key={mistake.slice(0, 32)} className="flex items-start gap-2.5 text-sm leading-7 text-neutral-700">
                  <TriangleAlert className="mt-1 h-4 w-4 shrink-0 text-crisis-red" aria-hidden="true" />
                  {mistake}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ riêng của cụm */}
      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="heading-luxe mb-8 text-3xl font-bold text-primary-900">Câu hỏi thường gặp</h2>
          <div className="space-y-4">
            {page.faqs.map((faq) => (
              <details key={faq.question} className="group rounded-2xl border border-neutral-200 bg-neutral-50 px-5 py-2 md:px-6">
                <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-2 text-base font-bold leading-7 text-primary-900 [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronRight
                    className="h-5 w-5 shrink-0 text-gold-600 transition-transform group-open:rotate-90"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-4 text-sm leading-7 text-neutral-700">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Bài blog liên quan */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="heading-luxe mb-8 flex items-center gap-3 text-3xl font-bold text-primary-900">
            <BookOpen className="h-7 w-7 shrink-0 text-gold-600" aria-hidden="true" />
            Bài viết liên quan — bấm thẻ để đọc chi tiết
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {page.blogLinks.map((blog) => {
              const relatedPost = getBlogPost(blog.slug);
              const tags = relatedPost?.tags ?? [];
              return (
                <article
                  key={blog.slug}
                  className="card-luxe group overflow-hidden rounded-2xl border border-neutral-200 transition hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-xl"
                >
                  {relatedPost && (<Link href={`/blog/${blog.slug}`} aria-label={`Đọc bài: ${blog.title}`} className="block"><img src={relatedPost.image} alt={truncateAtWord(relatedPost.title, 110)} width={800} height={450} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" /></Link>)}
                  <div className="p-6">
                  <h3 className="mb-2 text-lg font-bold leading-7 text-primary-900 group-hover:text-primary-700">
                    <Link href={`/blog/${blog.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500">{blog.title}</Link>
                  </h3>
                  <p className="mb-3 text-sm leading-7 text-neutral-600">{blog.note}</p>
                  {relatedPost && <p className="mb-5 text-sm font-medium text-neutral-600"><time dateTime={relatedPost.publishedAt}>{formatPublishedAt(relatedPost.publishedAt)}</time> · {relatedPost.readTime} đọc</p>}
                  <div className="mb-5">
                    <BlogTags tags={tags} label={`Thẻ của bài ${blog.title}`} />
                  </div>
                  <Link href={`/blog/${blog.slug}`} aria-label={`Đọc bài: ${blog.title}`} className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-gold-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500">
                    Đọc bài hướng dẫn
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 pb-12 sm:px-6 lg:px-8">
        <Link href="/blog" className="inline-flex min-h-[52px] items-center gap-2 rounded-xl border-2 border-primary-950 px-5 py-3 text-[15px] font-bold text-primary-950 transition hover:bg-primary-950 hover:text-white">
          Xem tất cả bài viết / hướng dẫn <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Dịch vụ liên quan + liên kết nội bộ */}
      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="heading-luxe mb-8 flex items-center gap-3 text-3xl font-bold text-primary-900">
            <ListChecks className="h-7 w-7 shrink-0 text-gold-600" aria-hidden="true" />
            Tình huống của bạn có thể thuộc dịch vụ khác
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {otherServices.map((service) => (
              <Link
                key={service.slug}
                href={service.path}
                className="card-luxe group rounded-2xl border border-neutral-200 p-6"
              >
                <h3 className="mb-2 text-lg font-bold leading-7 text-primary-900 group-hover:text-primary-700">
                  {service.cardTitle}
                </h3>
                <p className="mb-4 text-sm leading-7 text-neutral-600">{service.cardDescription}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-gold-600">
                  Xem dịch vụ
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-8 leading-8 text-neutral-600">
            Xem toàn bộ{' '}
            <Link href="/services" className="font-semibold text-primary-800 underline decoration-gold-500 decoration-2 underline-offset-4">
              danh sách dịch vụ
            </Link>
            ,{' '}
            <Link href="/process" className="font-semibold text-primary-800 underline decoration-gold-500 decoration-2 underline-offset-4">
              quy trình làm việc
            </Link>
            ,{' '}
            <Link href="/faq" className="font-semibold text-primary-800 underline decoration-gold-500 decoration-2 underline-offset-4">
              câu hỏi thường gặp
            </Link>{' '}
            hoặc gửi yêu cầu qua trang{' '}
            <Link href="/contact" className="font-semibold text-primary-800 underline decoration-gold-500 decoration-2 underline-offset-4">
              liên hệ
            </Link>
            .
          </p>
        </div>
      </section>

      {/* CTA cuối + tuyên bố */}
      <section className="section-luxe-dark relative overflow-hidden py-14 md:py-20">
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-white/10 px-3 py-1.5 text-sm font-semibold text-gold-300">
            <BadgeCheck className="h-4 w-4" aria-hidden="true" />
            {page.pricing ? 'Kiểm tra ca miễn phí, giá công khai, hoàn cọc 100% nếu không gỡ được trong 30 ngày' : 'Đánh giá tình trạng trước, báo giá riêng qua tin nhắn'}
          </div>
          <h2 className="mb-4 max-w-3xl text-3xl font-bold leading-tight text-white md:text-4xl">
            Gửi ảnh chụp thông báo bạn đang thấy, chúng tôi giúp phân loại đúng tình huống
          </h2>
          <p className="mb-8 max-w-3xl leading-8 text-primary-100">
            Không cần gửi mật khẩu hay mã xác thực. Chỉ cần mô tả sự cố, thời điểm xảy ra và những bước bạn đã thử — phần còn lại chúng ta trao đổi rõ ràng trước khi quyết định.
          </p>
          <ContactButtons source={`Service page final CTA: ${page.slug}`} />
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Disclaimer />
        </div>
      </section>
    </div>
  );
}
