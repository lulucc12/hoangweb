'use client';

import BlogTags from '@/components/BlogTags';
import { AlertTriangle, Clock, FileText, Globe, Lock, MessageCircle, Shield, ShieldCheck, Users, Zap } from 'lucide-react';
import ProcessTimeline from '@/components/ProcessTimeline';
import {
  HeroSection,
  ContractInvoiceSection,
  ServiceFocusSection,
  TrustSection,
  SolutionsSection,
  PlatformsSection,
} from '@/components/home/HomeSections';
import ConsultationRequestForm from '@/components/ConsultationRequestForm';
import QuickContactCta from '@/components/QuickContactCta';
import Link from 'next/link';
import { formatPublishedAt } from '@/lib/blog-posts';

const caseCards = [
  {
    title: 'Tài khoản Facebook bị vô hiệu hóa, bị đình chỉ 180 ngày',
    subtitle: 'Khôi phục tài khoản bị vô hiệu hóa do lỗi hệ thống hoặc báo cáo sai.',
    image: '/card-facebook-disabled.png',
    href: '/services/mo-khoa-facebook-vo-hieu-hoa',
  },
  {
    title: 'Tài khoản bị hack / chiếm quyền',
    subtitle: 'Giải pháp nhanh cho tài khoản bị truy cập trái phép.',
    image: '/card-account-hacked.png',
    href: '/services/khoi-phuc-facebook-bi-hack',
  },
  {
    title: 'Dịch vụ gỡ bài viết bóc phốt, lộ thông tin',
    subtitle: 'Kiểm tra ca miễn phí, giá công khai, hoàn cọc 100% nếu không gỡ được trong 30 ngày.',
    image: '/dich-vu-go-bai-viet/go-bai-facebook.svg',
    href: '/dich-vu-go-bai-viet',
  },
  {
    title: 'Nội dung bị gỡ nhầm',
    subtitle: 'Hỗ trợ khiếu nại với nền tảng để phục hồi bài viết và uy tín.',
    image: '/card-content-removed.png',
    href: '/services/defamation',
  },
  {
    title: 'Facebook bị đình chỉ 180 ngày, checkpoint 956/282',
    subtitle: 'Phân biệt đúng dạng khóa, chuẩn bị giấy tờ khớp và kháng nghị trong hạn đếm ngược.',
    image: '/card-crisis.png',
    href: '/services/facebook-dinh-chi-180-ngay',
  },
  {
    title: 'Fanpage / Ads gặp sự cố',
    subtitle: 'Tư vấn xử lý khi quảng cáo, fanpage hoặc tài khoản quảng cáo bị hạn chế.',
    image: '/article-images/khung-hoang-truyen-thong-24-gio-dau.svg',
    href: '/services/mat-quyen-bm-tai-khoan-quang-cao',
  },
  {
    title: 'Bị bóc phốt, bôi nhọ sai sự thật',
    subtitle: 'Giữ bằng chứng, đối chứng từng luận điểm sai và khiếu nại gỡ bài đúng hạng mục vi phạm.',
    image: '/card-reputation.png',
    href: '/services/defamation',
  },
];

const featuredArticles = [
  {
    title: 'Facebook bị đình chỉ 180 ngày: còn kịp kháng nghị không, giấy tờ cần khớp gì?',
    excerpt: 'Còn trong hạn đếm ngược trên màn hình là còn cửa kháng nghị. Điều quyết định là giấy tờ khớp thông tin tài khoản và gửi đúng quy trình ngay từ lần đầu.',
    href: '/blog/facebook-dinh-chi-180-ngay-khang-nghi',
    publishedAt: '2026-12-18T02:06:00+07:00',
    tags: ['Đình chỉ 180 ngày', 'Vô hiệu hóa', 'Giấy tờ khớp'],
    image: '/article-images/facebook-dinh-chi-180-ngay-khang-nghi.svg',
  },
  {
    title: 'Giấy tờ không khớp tên, ngày sinh khi kháng nghị Facebook bị vô hiệu hóa: xử lý thế nào?',
    excerpt: 'Lệch dấu, lệch thứ tự tên khác hẳn tài khoản mang tên người khác hoặc ngày sinh khai sai. Phân biệt đúng mức lệch trước khi gửi kháng nghị quyết định cơ hội còn lại.',
    href: '/blog/giay-to-khong-khop-ten-ngay-sinh-khang-nghi-facebook',
    publishedAt: '2026-12-18T02:43:00+07:00',
    tags: ['Giấy tờ khớp', 'Vô hiệu hóa', 'Đình chỉ 180 ngày'],
    image: '/article-images/giay-to-khong-khop-ten-ngay-sinh-khang-nghi-facebook.svg',
  },
  {
    title: 'Khóa Facebook 282, 956 là gì? Khác vô hiệu hóa vĩnh viễn thế nào?',
    excerpt: '282 và 956 là cách cộng đồng gọi tắt theo số đuôi đường dẫn kiểm tra của Meta. Nhận biết đúng dạng khóa giúp bạn không đi nhầm hướng xử lý.',
    href: '/blog/khoa-facebook-282-956-la-gi',
    publishedAt: '2026-12-18T02:06:00+07:00',
    tags: ['Khóa 282', 'Khóa 956', 'Đình chỉ 180 ngày', 'Vô hiệu hóa'],
    image: '/article-images/khoa-facebook-282-956-la-gi.svg',
  },
  {
    title: 'Facebook bị hack đổi email, số điện thoại: làm ngay trong giờ đầu tiên',
    excerpt: 'Kẻ gian đổi email, số điện thoại chưa phải là hết đường. Email cũ của bạn thường nhận được thư hoàn tác, và trang khôi phục chính thức của Meta xử lý đúng tình huống này.',
    href: '/blog/facebook-bi-hack-doi-email-so-dien-thoai',
    publishedAt: '2026-12-18T02:06:00+07:00',
    tags: ['Bị hack'],
    image: '/article-images/facebook-bi-hack-doi-email-so-dien-thoai.svg',
  },
  {
    title: 'Mất quyền quản trị Fanpage, BM bị chuyển: phân biệt mất quyền, bị hack, bị Meta hạn chế',
    excerpt: 'Mất quyền Fanpage, bị hack chiếm BM và bị Meta hạn chế tài sản trông giống nhau nhưng xử lý hoàn toàn khác nhau. Xác định đúng loại sự cố trước khi gửi bất kỳ yêu cầu nào.',
    href: '/blog/mat-quyen-quan-tri-fanpage-bm',
    publishedAt: '2026-12-18T02:06:00+07:00',
    tags: ['Fanpage', 'BM'],
    image: '/article-images/mat-quyen-quan-tri-fanpage-bm.svg',
  },
  {
    title: 'Bị bóc phốt, xuyên tạc trên Facebook: giữ bằng chứng, lập vi bằng và khiếu nại thế nào?',
    excerpt: 'Việc đầu tiên khi bị bóc phốt không phải là đăng bài đáp trả, mà là giữ bằng chứng. Bài đăng có thể bị xóa bất cứ lúc nào, và mọi con đường xử lý đều cần chứng cứ.',
    href: '/blog/bi-boc-phot-xuyen-tac-giu-bang-chung',
    publishedAt: '2026-12-18T02:06:00+07:00',
    tags: ['Bóc phốt'],
    image: '/article-images/bi-boc-phot-xuyen-tac-giu-bang-chung.svg',
  },
];

export default function HomePage() {
  return (
    <div className="bg-neutral-50">
      <HeroSection />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16 relative z-10">
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 text-center text-slate-900">
          <div className="stat-luxe rounded-2xl border border-gold-500/40 bg-white p-5 shadow-sm">
            <div className="stat-num text-[1.85rem] font-extrabold">2</div>
            <div className="text-sm font-medium text-slate-600 mt-1.5 leading-6">Nhóm dịch vụ chuyên biệt: khôi phục Facebook và gỡ bài viết</div>
          </div>
          <div className="stat-luxe rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="stat-num text-[1.85rem] font-extrabold">0</div>
            <div className="text-sm font-medium text-slate-600 mt-1.5 leading-6">Lần yêu cầu mật khẩu hay mã xác thực của bạn</div>
          </div>
          <div className="stat-luxe rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="stat-num text-[1.85rem] font-extrabold">100%</div>
            <div className="text-sm font-medium text-slate-600 mt-1.5 leading-6">Hoàn cọc gỡ bài nếu không gỡ được trong 30 ngày</div>
          </div>
          <div className="stat-luxe rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="stat-num text-[1.85rem] font-extrabold">24/7</div>
            <div className="text-sm font-medium text-slate-600 mt-1.5 leading-6">Tiếp nhận kiểm tra ca qua hotline và Zalo</div>
          </div>
        </div>
        <div className="reveal mt-14 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-gold-600 mb-3">Bạn đang gặp tình huống nào?</p>
          <h2 className="heading-luxe text-2xl md:text-3xl font-bold text-slate-900 mb-3">Chọn đúng vấn đề của bạn — nhận định hướng bước đầu tiên</h2>
          <p className="text-base leading-8 text-slate-600">Mỗi sự cố có nguyên nhân và kênh xử lý khác nhau. Đánh giá đúng ngay từ đầu giúp bạn tránh thao tác sai làm mất bằng chứng, tránh gửi khiếu nại sai kênh và rút ngắn thời gian chờ trong mù mờ.</p>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {caseCards.map((card) => (
            <Link key={card.title} href={card.href} aria-label={`Xem chi tiết: ${card.title}`} className="case-card reveal block rounded-3xl border border-slate-200 bg-white p-5 shadow-sm overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-gold-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500">
              <div className="mb-3 overflow-hidden rounded-3xl bg-white shadow-sm">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-44 sm:h-40 w-full object-cover rounded-none transition-transform duration-300 hover:scale-105"
                  loading="lazy"
                  width={400}
                  height={300}
                  decoding="async"
                />
              </div>
              <h3 className="text-[17px] font-bold leading-7 text-slate-900 mb-1.5">{card.title}</h3>
              <p className="text-[15px] leading-7 text-slate-600">{card.subtitle}</p>
              <span className="mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-primary-950 px-4 py-3 text-[15px] font-bold text-white">Tôi đang gặp tình huống này <span aria-hidden>→</span></span>
            </Link>
          ))}
        </div>
      </div>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8" aria-labelledby="bai-viet-noi-bat">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-gold-600">Bài viết / Hướng dẫn</p>
            <h2 id="bai-viet-noi-bat" className="heading-luxe mb-3 text-2xl font-bold text-slate-900 md:text-3xl">Đọc hướng dẫn theo đúng tình huống của bạn</h2>
            <p className="text-base leading-8 text-slate-600">Bấm vào từng thẻ để mở bài chi tiết. Ưu tiên các bài về khóa, đình chỉ 180 ngày mà khách đang gặp nhiều nhất.</p>
          </div>
          <Link href="/blog" className="inline-flex min-h-[52px] items-center gap-2 rounded-xl border-2 border-primary-950 px-5 py-3 text-[15px] font-bold text-primary-950 transition hover:bg-primary-950 hover:text-white">Xem tất cả bài viết <span aria-hidden>→</span></Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredArticles.map((article) => (
            <article key={article.href} className="case-card reveal group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-gold-500/60 hover:shadow-xl">
              <Link href={article.href} aria-label={`Đọc bài: ${article.title}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold-500">
                <img src={article.image} alt={article.title} className="h-40 w-full object-cover" loading="lazy" width={400} height={300} decoding="async" />
              </Link>
              <div className="p-5">
                <div className="mb-4">
                  <BlogTags tags={article.tags} label={`Thẻ của bài ${article.title}`} />
                </div>
                <h3 className="mb-2 text-[17px] font-bold leading-7 text-slate-900 group-hover:text-primary-800">
                  <Link href={article.href} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500">{article.title}</Link>
                </h3>
                <p className="text-[15px] leading-7 text-slate-600">{article.excerpt}</p>
                <p className="mt-3 text-sm font-medium text-slate-600"><time dateTime={article.publishedAt}>{formatPublishedAt(article.publishedAt)}</time></p>
                <Link href={article.href} className="mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-gold-500 px-4 py-3 text-[15px] font-bold text-primary-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500">Đọc bài hướng dẫn <span aria-hidden>→</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ServiceFocusSection />
      <ContractInvoiceSection />
      <TrustSection />
      <SolutionsSection />
      <ProcessTimeline />

      

      <section className="py-14 sm:py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card-luxe reveal rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 md:p-10 shadow-sm">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-gold-600 mb-3">Thông tin pháp lý</p>
                <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4">Xử lý dựa trên bằng chứng, quy trình và điều kiện thực tế</h2>
                <p className="text-base leading-8 text-slate-600">
                  Mọi phương án được xây dựng trên cơ sở đánh giá tình huống, hồ sơ bằng chứng và quy định hiện hành để giảm rủi ro không cần thiết. Không đơn vị nào có thể cam kết chắc chắn nền tảng sẽ khôi phục — điều làm được là chuẩn bị hồ sơ đúng, đủ và nộp đúng kênh chính thức, đồng thời nói rõ giới hạn ngay từ đầu.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { title: 'Bằng chứng', desc: 'Thu thập và sắp xếp tài liệu, ảnh chụp, nội dung liên quan.' },
                  { title: 'Quy trình', desc: 'Phân chia từng bước xử lý để dễ theo dõi và kiểm soát.' },
                  { title: 'Nền tảng', desc: 'Tuân thủ quy định và phương thức tiếp cận phù hợp với từng nền tảng.' },
                  { title: 'Đánh giá', desc: 'Đề xuất phương án tối ưu dựa trên mục tiêu và rủi ro thực tế.' },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl border border-slate-200 bg-neutral-50 p-5">
                    <h3 className="text-base font-semibold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-[15px] leading-7 text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-luxe-dark py-14 sm:py-20 bg-primary-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="heading-luxe heading-luxe-center text-2xl md:text-3xl font-bold mb-4 text-slate-100">
              Vì sao khách hàng tin chọn Crisis Shield khi sự cố xảy ra?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="icon-glow w-16 h-16 bg-white/10 ring-1 ring-gold-500/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-gold-400" />
              </div>
              <div className="text-xl font-bold mb-2">Tiếp nhận yêu cầu 24/7</div><p className="text-[15px] leading-7 text-primary-100">Gọi hoặc nhắn Zalo để mô tả sự cố và nhận hướng dẫn bước đầu.</p>
            </div>
            <div className="text-center">
              <div className="icon-glow w-16 h-16 bg-white/10 ring-1 ring-gold-500/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-gold-400" />
              </div>
              <div className="text-xl font-bold mb-2">Hồ sơ chuẩn pháp lý</div><p className="text-[15px] leading-7 text-primary-100">Bằng chứng và yêu cầu được sắp xếp theo quy định của nền tảng.</p>
            </div>
            <div className="text-center">
              <div className="icon-glow w-16 h-16 bg-white/10 ring-1 ring-gold-500/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-gold-400" />
              </div>
              <div className="text-xl font-bold mb-2">Theo dõi tiến độ</div><p className="text-[15px] leading-7 text-primary-100">Cập nhật tình trạng hồ sơ thay vì để khách hàng chờ trong im lặng.</p>
            </div>
            <div className="text-center">
              <div className="icon-glow w-16 h-16 bg-white/10 ring-1 ring-gold-500/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-gold-400" />
              </div>
              <div className="text-xl font-bold mb-2">Báo cáo chi tiết</div><p className="text-[15px] leading-7 text-primary-100">Kết quả, lý do và phương án tiếp theo được trình bày rõ ràng.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card-luxe reveal rounded-3xl border border-slate-200 bg-neutral-50 p-6 sm:p-8 md:p-10 shadow-sm">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-gold-600 mb-3">Tư vấn nhanh</p>
                <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4">Đừng để sự cố lan xa thêm — nhận hướng dẫn xử lý ngay hôm nay</h2>
                <p className="text-base leading-8 text-slate-600">
                  Để lại thông tin bên dưới, đội ngũ sẽ đánh giá tình huống và định hướng đúng một trong hai nhóm dịch vụ: khôi phục tài khoản Facebook hoặc gỡ bài viết vi phạm. Sợ lộ thông tin? Mọi trao đổi được giữ bảo mật. Chưa biết bắt đầu từ đâu? Đó chính là việc của chúng tôi. Đã tự khiếu nại mà chưa có kết quả? Chúng tôi rà soát lại hồ sơ và kênh xử lý cho bạn. Giá gỡ bài công khai trên trang dịch vụ; chi phí khôi phục báo riêng qua tin nhắn/Zalo sau khi kiểm tra từng ca, rõ ràng trước khi bắt đầu.
                </p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
                <ConsultationRequestForm source="Trang Chủ" className="max-w-none mx-0" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuickContactCta />
      <PlatformsSection />
    </div>
  );
}