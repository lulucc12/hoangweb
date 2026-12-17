'use client';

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

const caseCards = [
  {
    title: 'Tài khoản Facebook bị vô hiệu hóa, bị đình chỉ 180 ngày',
    subtitle: 'Khôi phục tài khoản bị vô hiệu hóa do lỗi hệ thống hoặc báo cáo sai.',
    image: '/card-facebook-disabled.png',
  },
  {
    title: 'Tài khoản bị hack / chiếm quyền',
    subtitle: 'Giải pháp nhanh cho tài khoản bị truy cập trái phép.',
    image: '/card-account-hacked.png',
  },
  {
    title: 'Nội dung bị gỡ nhầm',
    subtitle: 'Hỗ trợ khiếu nại với nền tảng để phục hồi bài viết và uy tín.',
    image: '/card-content-removed.png',
  },
  {
    title: 'Khủng hoảng truyền thông',
    subtitle: 'Ứng phó khi thông tin xấu lan truyền trên mạng xã hội.',
    image: '/card-crisis.png',
  },
  {
    title: 'Fanpage / Ads gặp sự cố',
    subtitle: 'Tư vấn xử lý khi quảng cáo, fanpage hoặc tài khoản quảng cáo bị hạn chế.',
    image: '/card-ads-issue.png',
  },
  {
    title: 'Danh tiếng cá nhân & thương hiệu',
    subtitle: 'Kiểm soát vi phạm, bóc phốt và sai lệch thông tin.',
    image: '/card-reputation.png',
  },
];

export default function HomePage() {
  return (
    <div className="bg-neutral-50">
      <HeroSection />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16 relative z-10">
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 text-center text-slate-900">
          <div className="stat-luxe rounded-2xl border border-gold-500/40 bg-white p-5 shadow-sm">
            <div className="stat-num text-[1.85rem] font-extrabold">1500+</div>
            <div className="text-sm font-medium text-slate-600 mt-1.5 leading-6">Hồ sơ đã xử lý thực tế</div>
          </div>
          <div className="stat-luxe rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="stat-num text-[1.85rem] font-extrabold">85%+</div>
            <div className="text-sm font-medium text-slate-600 mt-1.5 leading-6">Tỉ lệ thành công</div>
          </div>
          <div className="stat-luxe rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="stat-num text-[1.85rem] font-extrabold">200+</div>
            <div className="text-sm font-medium text-slate-600 mt-1.5 leading-6">Doanh nghiệp đã phục vụ</div>
          </div>
          <div className="stat-luxe rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="stat-num text-[1.85rem] font-extrabold">30p–48h</div>
            <div className="text-sm font-medium text-slate-600 mt-1.5 leading-6">Phản hồi sơ bộ ban đầu</div>
          </div>
        </div>
        <div className="reveal mt-14 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-gold-600 mb-3">Bạn đang gặp tình huống nào?</p>
          <h2 className="heading-luxe text-2xl md:text-3xl font-bold text-slate-900 mb-3">Chọn đúng vấn đề của bạn — nhận định hướng bước đầu tiên</h2>
          <p className="text-base leading-8 text-slate-600">Mỗi sự cố có nguyên nhân và kênh xử lý khác nhau. Đánh giá đúng ngay từ đầu giúp bạn tránh thao tác sai làm mất bằng chứng, tránh gửi khiếu nại sai kênh và rút ngắn thời gian chờ trong mù mờ.</p>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {caseCards.map((card) => (
            <div key={card.title} className="case-card reveal rounded-3xl border border-slate-200 bg-white p-5 shadow-sm overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-gold-500/60">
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
              <Link href="/contact" className="mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-primary-950 px-4 py-3 text-[15px] font-bold text-white transition hover:bg-primary-800">Tôi đang gặp tình huống này <span aria-hidden>→</span></Link>
            </div>
          ))}
        </div>
      </div>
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
                  Để lại thông tin bên dưới, đội ngũ sẽ đánh giá tình huống và định hướng phương án phù hợp: khôi phục tài khoản, khiếu nại nội dung hay kiểm soát danh tiếng. Sợ lộ thông tin? Mọi trao đổi được giữ bảo mật. Chưa biết bắt đầu từ đâu? Đó chính là việc của chúng tôi. Đã tự khiếu nại mà chưa có kết quả? Chúng tôi rà soát lại hồ sơ và kênh xử lý cho bạn. Chi phí được báo riêng qua tin nhắn/Zalo sau khi đánh giá từng trường hợp, rõ ràng trước khi bắt đầu.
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