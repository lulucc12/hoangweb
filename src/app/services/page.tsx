'use client';

import Link from 'next/link';
import { Phone, MessageCircle, Check, Shield, FileText, Gavel, Target, Clock, AlertCircle, ArrowRight } from 'lucide-react';
import Disclaimer from '@/components/Disclaimer';
import QuickContactCta from '@/components/QuickContactCta';
import { ContactActionLink } from '@/components/ContactActionLink';
import { servicePages } from '@/lib/service-pages';

export default function ServicesPage() {
  const platformProcedures = [
    {
      platform: 'Khôi phục tài khoản Facebook',
      time: 'Phụ thuộc xét duyệt của Meta, báo mốc dự kiến sau kiểm tra ca',
      measures: [
        'Phân loại dạng khóa: vô hiệu hóa, đình chỉ 180 ngày, checkpoint, xác minh danh tính',
        'Rà soát giấy tờ khớp tên, ngày sinh, ảnh đại diện trên tài khoản',
        'Kháng nghị qua biểu mẫu và kênh hỗ trợ chính thức của Meta',
        'Xử lý mất quyền truy cập do hack, mất 2FA, email, số điện thoại',
        'Bảo mật lại tài khoản sau khôi phục: đổi mật khẩu, bật xác thực hai yếu tố',
      ],
      legalBasis: 'Điều khoản và Tiêu chuẩn cộng đồng của Meta, quy trình kháng nghị chính thức',
    },
    {
      platform: 'Gỡ bài viết Facebook, TikTok, YouTube, Google',
      time: 'Ca gấp/dễ 30 phút–vài giờ, ca khó vài ngày',
      measures: [
        'Kiểm tra ca miễn phí, phân loại nội dung vi phạm chính sách nào',
        'Giữ bằng chứng và lập hồ sơ đối chứng từng thông tin sai',
        'Khiếu nại đúng hạng mục: riêng tư, mạo danh, bản quyền, quấy rối, sai sự thật',
        'Gỡ kết quả tìm kiếm Google chứa thông tin cá nhân thuộc diện chấp nhận',
        'Kháng nghị khi nền tảng từ chối vòng đầu, theo dõi tái đăng',
      ],
      legalBasis: 'Chính sách nội dung của từng nền tảng, quy định bảo vệ dữ liệu cá nhân',
    },
  ];

  const packages = [
    {
      name: 'Khôi phục tài khoản Facebook',
      subtitle: 'Vô hiệu hóa, đình chỉ 180 ngày, bị hack, checkpoint 956/282, xác minh danh tính, mất 2FA/email/SĐT, mất quyền Fanpage/BM',
      price: 'Báo giá riêng sau kiểm tra ca',
      duration: 'Theo thời gian xét duyệt của Meta',
      features: [
        'Kiểm tra tình trạng và phân loại đúng dạng khóa trước khi nhận ca',
        'Không yêu cầu mật khẩu hay mã xác thực; khách tự thao tác bước đăng nhập nhạy cảm',
        'Chuẩn bị giấy tờ khớp thông tin tài khoản, kháng nghị qua kênh chính thức',
        'Báo giá và điều kiện cọc/hoàn tiền rõ ràng theo từng ca trước khi làm',
        'Cập nhật tiến độ, đọc lý do từ chối và bổ sung hồ sơ khi cần',
      ],
      highlight: true,
    },
    {
      name: 'Dịch vụ gỡ bài viết',
      subtitle: 'Bóc phốt, bôi nhọ sai sự thật, lộ thông tin cá nhân, mạo danh, vi phạm bản quyền trên Facebook, TikTok, YouTube, Google',
      price: 'Giá công khai từ 1.490.000đ',
      duration: 'Ca gấp/dễ 30 phút–vài giờ, ca khó vài ngày',
      features: [
        'Kiểm tra ca miễn phí, chỉ nhận khi có căn cứ vi phạm chính sách',
        'Giá công khai: Facebook/TikTok 1.990.000–2.990.000đ, YouTube 2.490.000–3.490.000đ, Google 1.490.000đ/link',
        'Cọc 50%, phần còn lại chỉ thu khi bài đã gỡ và khách xác nhận',
        'Không gỡ được trong 30 ngày hoàn cọc 100%',
        'Không báo cáo bẩn hàng loạt, không mạo danh, không đe dọa người đăng',
      ],
      highlight: false,
    },
  ];

  return (
    <div className="bg-neutral-50 pt-20">
      <section className="page-hero py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="hero-title text-4xl md:text-5xl font-bold mb-6">
            Khôi Phục Tài Khoản Facebook & Dịch Vụ Gỡ Bài Viết
          </h1>
          <p className="text-lg leading-8 text-primary-100 max-w-3xl mx-auto">
            Hai nhóm dịch vụ riêng biệt, không trộn lẫn: khôi phục tài khoản Facebook bị khóa, bị hack, đình chỉ 180 ngày; và gỡ bài viết bóc phốt, lộ thông tin, vi phạm chính sách với giá công khai.
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Disclaimer />
        </div>
      </section>

      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sub-card p-6 sm:p-8 md:p-10">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-start">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-3 py-1 text-sm font-semibold text-primary-800 mb-4">
                  <Shield className="w-4 h-4" />
                  Hai trụ cột dịch vụ chuyên biệt
                </div>
                <h2 className="text-3xl font-bold text-primary-900 mb-4">Chọn đúng trụ cột: tài khoản của bạn bị khóa, hay bài viết của người khác đang gây hại?</h2>
                <p className="text-lg text-neutral-600 mb-6">
                  Tài khoản bị khóa đi đường kháng nghị với giấy tờ khớp thông tin. Bài viết vi phạm đi đường khiếu nại nội dung với bằng chứng đối chứng. Hai việc khác nhau hoàn toàn về hồ sơ, điều kiện và chi phí, nên Crisis Shield tách riêng từng trang dịch vụ.
                </p>
                <ul className="space-y-3 text-sm text-neutral-700">
                  <li className="flex items-start gap-2"><Check className="w-5 h-5 text-green-500 mt-0.5" />Kiểm tra ca và phân loại đúng dạng khóa hoặc dạng vi phạm trước khi nhận.</li>
                  <li className="flex items-start gap-2"><Check className="w-5 h-5 text-green-500 mt-0.5" />Không yêu cầu mật khẩu hay mã xác thực; mọi bước nhạy cảm khách tự thao tác.</li>
                  <li className="flex items-start gap-2"><Check className="w-5 h-5 text-green-500 mt-0.5" />Báo giá, điều kiện cọc và hoàn tiền rõ ràng trước khi bắt đầu.</li>
                </ul>
              </div>
              <div className="section-luxe-dark rounded-3xl p-6 text-white sm:p-8">
                <h3 className="text-xl font-bold mb-4">Thông tin nên chuẩn bị</h3>
                <ul className="space-y-4 text-base leading-7 text-primary-100">
                  <li>• Email hoặc số điện thoại liên kết với tài khoản</li>
                  <li>• Ảnh CCCD/CMND hoặc giấy tờ xác minh danh tính</li>
                  <li>• Màn hình lỗi đăng nhập, thông báo khóa hoặc cảnh báo bảo mật</li>
                  <li>• Thời điểm tài khoản bị khóa và các bước đã thử</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-3 py-1 text-sm font-semibold text-primary-800 mb-4">
              <AlertCircle className="w-4 h-4" />
              Chọn đúng tình huống của bạn
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary-900 mb-3">
              Mỗi tình huống một trang dịch vụ riêng
            </h2>
            <p className="text-neutral-600">
              Mở khóa vô hiệu hóa, đình chỉ 180 ngày, checkpoint 956/282, xác minh danh tính, mất 2FA, bị hack, mất quyền Fanpage/BM, chi phí khôi phục, gỡ bài viết và gỡ bài bóc phốt — xem trang chuyên biệt để biết giấy tờ cần chuẩn bị và lỗi cần tránh.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicePages.map((service) => (
              <Link
                key={service.slug}
                href={service.path}
                className="sub-card group block p-6 md:p-7"
              >
                <h3 className="text-lg font-bold leading-7 text-primary-900 mb-2 group-hover:text-primary-700">
                  {service.cardTitle}
                </h3>
                <p className="mb-5 text-base leading-7 text-neutral-700">{service.cardDescription}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-gold-600">
                  Xem hướng xử lý
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-14 text-primary-900">Quy trình theo từng trụ cột dịch vụ</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {platformProcedures.map((procedure) => (
              <div key={procedure.platform} className="sub-card p-6 sm:p-8">
                <h3 className="text-xl font-bold text-primary-900 mb-4">{procedure.platform}</h3>
                <ul className="space-y-2 mb-4">
                  {procedure.measures.map((measure, i) => (
                    <li key={i} className="flex items-start gap-3 text-base leading-7 text-neutral-700">
                      <Check className="w-4 h-4 text-green-500 mt-0.5" />
                      {measure}
                    </li>
                  ))}
                </ul>
                <div className="rounded-2xl bg-primary-50 p-4 text-sm leading-6 text-neutral-700">
                  <strong>Căn cứ:</strong> {procedure.legalBasis}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-neutral-50 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-14 text-primary-900">Hai nhóm dịch vụ và điều kiện chi phí</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {packages.map((pkg) => (
              <div key={pkg.name} className={`sub-card p-6 sm:p-8 ${pkg.highlight ? 'relative border-gold-500 ring-2 ring-gold-500/40' : ''}`}>
                {pkg.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold-500 text-primary-950 text-sm font-bold px-4 py-1.5 rounded-full">
                    Trụ cột 1
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                <p className="mb-3 text-base leading-7 text-neutral-700">{pkg.subtitle}</p>
                <p className="mb-1 text-base font-bold text-primary-900">{pkg.price}</p>
                <p className="mb-6 text-sm font-medium text-neutral-600">{pkg.duration}</p>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-base leading-7 text-neutral-800">
                      <Check className="w-5 h-5 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <ContactActionLink action="zalo" source="Services package" className="btn-gold-shine flex min-h-[56px] w-full items-center justify-center rounded-2xl px-5 py-3 text-center font-bold text-primary-950">Nhận tư vấn miễn phí</ContactActionLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <QuickContactCta />
      </section>

      {/* CTA Liên hệ Đồng bộ */}
      <section className="section-luxe-dark py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Tài khoản bị khóa hay bài viết đang gây hại?
          </h2>
          <p className="mb-8 text-lg text-primary-100">
            Gửi ảnh chụp màn hình khóa hoặc link bài viết qua Zalo để kiểm tra ca trước
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ContactActionLink
              action="call"
              source="Services CTA"
              className="btn-gold-shine inline-flex min-h-[60px] items-center justify-center gap-2 rounded-2xl px-8 py-4 text-lg font-bold text-primary-950"
            >
              Gọi: 0877 852 153
            </ContactActionLink>
            <ContactActionLink
              action="zalo"
              source="Services CTA"
              className="btn-zalo-glow inline-flex min-h-[60px] items-center justify-center gap-2 rounded-2xl border border-white/25 px-8 py-4 text-lg font-bold text-white"
            >
              <MessageCircle className="w-6 h-6" />
              Nhắn Zalo: 0877 852 153
            </ContactActionLink>
          </div>
        </div>
      </section>
    </div>
  );
}