import {
  Phone,
  MessageCircle,
  Shield,
  Zap,
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  Gavel,
  Target,
} from 'lucide-react';
import { ContactActionLink } from '@/components/ContactActionLink';
import { Playfair_Display } from 'next/font/google';

const playfair = Playfair_Display({ subsets: ['latin'] });

const solutionCards = [
  {
    title: 'Đánh giá tình huống & đề xuất phương án',
    description: 'Phân loại đúng dạng khóa tài khoản hoặc dạng vi phạm của bài viết trước khi chọn hướng xử lý.',
    icon: Zap,
    accent: 'blue',
  },
  {
    title: 'Căn cứ pháp lý & hồ sơ chuẩn',
    description: 'Xây dựng hồ sơ chuyên môn và kênh trình duyệt chính thức theo quy định nền tảng.',
    icon: Gavel,
    accent: 'purple',
  },
  {
    title: 'Yêu cầu gỡ nội dung & khôi phục',
    description: 'Nộp khiếu nại, đề nghị gỡ bài và phối hợp khôi phục tài khoản an toàn.',
    icon: Target,
    accent: 'green',
  },
  {
    title: 'Theo dõi & cập nhật tiến độ',
    description: 'Theo dõi phản hồi của nền tảng, bổ sung hồ sơ khi bị từ chối và cập nhật cho khách từng bước.',
    icon: AlertCircle,
    accent: 'orange',
  },
];

const trustStats = [
  ['24/7', 'Hỗ trợ nhanh'],
  ['Hồ sơ', 'Có căn cứ'],
  ['Tiến độ', 'Báo cáo rõ'],
];

const platforms = ['Facebook', 'TikTok', 'YouTube', 'Google', 'Fanpage / BM', 'Instagram'];

export function HeroSection() {
  return (
    <section className="hero-luxe relative overflow-hidden bg-primary-950 text-white">
      <div aria-hidden className="hero-aurora" />
      <div aria-hidden className="hero-sparkles" />
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold-500/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-primary-600/25 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:pb-20 lg:pt-16">
        <div>
          <div className="hero-badge mb-5 inline-flex items-center gap-2.5 rounded-full border border-gold-500/60 bg-white/5 px-4 py-2 text-sm font-semibold text-gold-300">
            <span className="dot-live h-2 w-2 rounded-full bg-gold-400" />
            Tiếp nhận 24/7 · Bảo mật thông tin · Tư vấn bước đầu rõ ràng
          </div>
          <h1 className={`${playfair.className} hero-title mb-5 text-[2.35rem] font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]`}>
            Khôi phục tài khoản Facebook bị khóa, bị hack &amp; gỡ bài viết vi phạm
          </h1>
          <p className="mb-6 max-w-2xl text-[17px] leading-8 text-primary-100 sm:text-lg">
            Đừng tự mò mẫm rồi thao tác sai làm mất bằng chứng. Crisis Shield đánh giá tình huống, chuẩn bị hồ sơ có căn cứ và đồng hành theo dõi đến khi có phản hồi từ nền tảng — bạn biết rõ mình đang ở bước nào.
          </p>
          <ul className="mb-7 space-y-3 text-[16px] leading-7 text-white sm:text-[17px]">
            {[
              'Khôi phục tài khoản bị vô hiệu hóa, đình chỉ 180 ngày, bị hack, checkpoint 956/282',
              'Gỡ bài viết bóc phốt, bôi nhọ, lộ thông tin cá nhân — giá công khai, hoàn cọc 100% nếu không gỡ được trong 30 ngày',
              'Hồ sơ có căn cứ pháp lý, nộp đúng kênh chính thức của nền tảng',
              'Không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn',
              'Bảo mật thông tin trao đổi, báo cáo tiến độ rõ ràng từng bước',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-gold-400" />
                <span className="text-white">{item}</span>
              </li>
            ))}
          </ul>
          <div className="grid gap-3 min-[480px]:grid-cols-2">
            <ContactActionLink action="call" source="Hero CTA" className="min-h-[64px] flex-col gap-0.5 btn-gold-shine rounded-2xl bg-gold-500 p-4 font-bold text-primary-950 shadow-lg shadow-black/20 transition hover:bg-gold-400">
              <span className="flex items-center gap-2 text-sm"><Phone className="h-5 w-5" /> GỌI TƯ VẤN 24/7</span>
              <span className="text-xl tracking-wide">0877 852 153</span>
            </ContactActionLink>
            <ContactActionLink action="zalo" source="Hero CTA" className="btn-zalo-glow min-h-[64px] flex-col gap-0.5 rounded-2xl border border-white/30 bg-white/10 p-4 font-bold text-white transition hover:bg-white/15">
              <span className="flex items-center gap-2 text-sm"><MessageCircle className="h-5 w-5 text-gold-300" /> NHẮN TIN ZALO</span>
              <span className="text-xl tracking-wide">TƯ VẤN NGAY</span>
            </ContactActionLink>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div aria-hidden className="hero-frame" />
          <img src="/card-crisis.png" alt="Khôi phục tài khoản Facebook và gỡ bài viết vi phạm" width={400} height={300} fetchPriority="high" decoding="async" className="hero-image relative aspect-[4/3] w-full rounded-[1.75rem] object-cover shadow-2xl shadow-black/40" />
          <div className="trust-strip relative mx-4 -mt-10 grid grid-cols-3 divide-x divide-white/15 rounded-2xl px-2 py-4 text-center backdrop-blur sm:mx-8">
            {trustStats.map(([value, label]) => (
              <div key={label} className="px-1">
                <div className="trust-num text-xl font-extrabold sm:text-2xl">{value}</div>
                <div className="mt-0.5 text-[13px] font-medium leading-5 text-primary-100">{label}</div>
              </div>
            ))}
          </div>
          <ul className="mt-6 grid gap-3 text-[15px] leading-6 text-primary-100 [&_li]:text-primary-100 sm:grid-cols-2">
            <li className="flex gap-2.5"><FileText className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />Chuẩn bị hồ sơ, bằng chứng và phương án tư vấn phù hợp với từng tình huống</li>
            <li className="flex gap-2.5"><Gavel className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />Áp dụng căn cứ pháp lý phù hợp theo quy định hiện hành và quy trình nền tảng</li>
            <li className="flex gap-2.5"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />Theo dõi tiến trình xử lý và phản hồi qua kênh chính thức</li>
            <li className="flex gap-2.5"><Shield className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />Đề xuất lộ trình xử lý rõ ràng và báo cáo tiến độ minh bạch</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ContractInvoiceSection() {
  return (
    <section className="py-14 sm:py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card-luxe rounded-3xl border border-neutral-200/80 bg-white/95 p-6 sm:p-8 md:p-10 shadow-[0_12px_40px_rgba(15,23,42,0.05)]">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-gold-500/15 px-3.5 py-1.5 text-sm font-bold text-gold-600 ring-1 ring-gold-500/40 mb-4">
                <Shield className="w-4 h-4" />
                Minh bạch và đúng quy trình
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-primary-900 mb-4">
                Quy trình đánh giá và tư vấn
              </h2>
              <p className="text-base md:text-lg text-neutral-600 mb-6">
                Kiểm tra ca trước, xác định đúng dạng khóa hoặc dạng vi phạm rồi mới chốt phương án và chi phí.
              </p>
              <ul className="grid gap-3 text-neutral-700">
                <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-gold-600 mt-0.5" /> Định hướng xử lý rõ ràng theo mục tiêu ưu tiên.</li>
                <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-gold-600 mt-0.5" /> Chuẩn bị hồ sơ chuyên môn và phương án triển khai an toàn.</li>
                <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-gold-600 mt-0.5" /> Theo dõi tiến độ và cập nhật khách hàng một cách rõ ràng.</li>
              </ul>
            </div>
            <div className="rounded-xl border border-primary-100 bg-primary-900 p-8 text-white shadow-sm">
              <div className="text-sm uppercase tracking-[0.24em] text-primary-200 font-semibold mb-4">Quy trình tư vấn</div>
              <div className="space-y-4 text-[15px] leading-7 text-primary-100">
                <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                  <div className="font-semibold mb-2">1. Đánh giá tình huống</div>
                  <div>Xác định tài khoản thuộc dạng khóa nào, hoặc bài viết vi phạm chính sách ở điểm nào.</div>
                </div>
                <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                  <div className="font-semibold mb-2">2. Xây dựng phương án</div>
                  <div>Lên lộ trình, hồ sơ và kênh xử lý phù hợp với nền tảng.</div>
                </div>
                <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                  <div className="font-semibold mb-2">3. Theo dõi tiến độ</div>
                  <div>Theo dõi phản hồi của nền tảng, bổ sung hồ sơ khi cần và cập nhật khách hàng.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceFocusSection() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card-luxe rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 md:p-12 shadow-subtle">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-start">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-gold-500/15 px-3.5 py-1.5 text-sm font-bold text-gold-600 ring-1 ring-gold-500/40 mb-4">
                <Shield className="w-4 h-4" />
                Hai nhóm dịch vụ riêng: khôi phục Facebook · gỡ bài viết
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-primary-900 mb-4">
                Khôi phục tài khoản Facebook và gỡ bài viết vi phạm
              </h2>
              <p className="text-base md:text-lg text-neutral-600 mb-6">
                Mỗi nhóm dịch vụ có quy trình, hồ sơ và điều kiện riêng. Ca khôi phục được kiểm tra tình trạng và báo giá riêng; ca gỡ bài có bảng giá công khai và cam kết hoàn cọc.
              </p>
              <ul className="space-y-3.5 text-[16px] leading-7 text-neutral-700">
                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-gold-600 mt-0.5" /> Phân loại đúng tình huống: dạng khóa tài khoản hoặc dạng vi phạm của nội dung.</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-gold-600 mt-0.5" /> Chuẩn bị tài liệu, chứng cứ, hồ sơ khôi phục và yêu cầu gỡ nội dung.</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-gold-600 mt-0.5" /> Hỗ trợ khôi phục quyền truy cập Facebook, Fanpage, BM và khiếu nại gỡ nội dung vi phạm.</li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustSection() {
  return null;
}

export function SolutionsSection() {
  return null;
}

export function PlatformsSection() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-900 mb-4">Các kênh và nền tảng hỗ trợ triển khai</h2>
          <p className="text-sm md:text-base text-neutral-600 max-w-2xl mx-auto">
            Khôi phục tài khoản tập trung vào Facebook và tài sản liên quan; gỡ bài viết xử lý trên Facebook, TikTok, YouTube và kết quả tìm kiếm Google.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-stretch">
          {platforms.map((platform) => (
            <div key={platform} className="card-luxe bg-white rounded-2xl p-6 text-center border border-neutral-200 shadow-[0_8px_24px_rgba(15,23,42,0.04)] hover:border-gold-500 hover:shadow-[0_12px_32px_rgba(15,23,42,0.08)] transition-all h-full flex items-center justify-center">
              <div className="font-semibold text-primary-900">{platform}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
