'use client';

import { CheckCircle, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import QuickContactCta from '@/components/QuickContactCta';

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const stats = [
    { value: '2', label: 'Nhóm dịch vụ chuyên biệt' },
    { value: '0', label: 'Lần hỏi mật khẩu, mã xác thực' },
    { value: '100%', label: 'Hoàn cọc gỡ bài nếu không gỡ được trong 30 ngày' },
    { value: '24/7', label: 'Tiếp nhận kiểm tra ca' },
  ];

  const methodology = [
    { title: 'Tiếp nhận', desc: 'Đánh giá hồ sơ và xác minh thông tin tài khoản theo căn cứ pháp lý.' },
    { title: 'Xây dựng hồ sơ', desc: 'Soạn đơn khiếu nại chuẩn mực, đúng quy định.' },
    { title: 'Thực thi', desc: 'Gửi yêu cầu qua kênh chính thức, theo dõi sát sao.' },
    { title: 'Kết quả', desc: 'Bàn giao phản hồi và hướng dẫn kháng nghị khi cần.' },
  ];

  const highlights = [
    'Chuyên sâu hai nhóm việc: khôi phục tài khoản Facebook và gỡ bài viết vi phạm chính sách.',
    'Làm việc theo quy trình rõ ràng: tiếp nhận, đánh giá, xây hồ sơ, theo dõi và báo cáo minh bạch.',
    'Không sử dụng cách thức trái phép, không lạm dụng thao tác kỹ thuật, luôn giữ đúng quy định của nền tảng và pháp luật.',
  ];

  const commitments = [
    'Sẵn sàng chia sẻ mục tiêu, phạm vi làm việc, thời gian dự kiến và rủi ro trước khi triển khai.',
    'Báo cáo tiến độ theo từng giai đoạn để khách hàng luôn nắm được tình hình.',
    'Khi kết quả bị từ chối, tư vấn phương án thay thế thay vì giấu thực tế hoặc hứa hẹn không thực tế.',
  ];

  const faqs = [
    { q: 'Có cam kết thành công 100% không?', a: 'Không. Kết quả phụ thuộc vào quy định của từng nền tảng và bằng chứng pháp lý. Chúng tôi làm việc dựa trên quy trình chuẩn, minh bạch và thực tế.' },
    { q: 'Thông tin có được bảo mật không?', a: 'Có. Mọi thông tin và bằng chứng đều được xử lý với mức độ bảo mật cao, phù hợp với mục đích hỗ trợ vụ việc.' },
    { q: 'Thời gian xử lý mất bao lâu?', a: 'Ca gỡ bài gấp hoặc rõ vi phạm thường xử lý trong 30 phút đến vài giờ, ca khó vài ngày. Ca khôi phục tài khoản phụ thuộc thời gian xét duyệt của Meta; chúng tôi nói rõ mốc dự kiến sau khi kiểm tra ca, không hứa ngày chắc chắn.' },
  ];

  return (
    <div className="bg-neutral-50 min-h-screen pb-16 pt-24 sm:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <section className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6 mb-14 lg:gap-10 items-start">
          <div className="sub-card p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start gap-6 mb-6">
              <img
                src="/hoangnguyen_n.jpg"
                alt="Hoàng Nguyễn"
                width={112}
                height={112}
                loading="lazy"
                decoding="async"
                className="h-28 w-28 rounded-full border-4 border-gold-300 object-cover shadow-[0_18px_42px_rgba(10,26,51,.22)]"
              />
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.22em] text-gold-600">Giới thiệu Crisis Shield</p><h1 className="heading-luxe text-3xl font-bold text-primary-900 mb-4">Hoàng Nguyễn</h1>
                <p className="text-sm font-medium text-neutral-800 mb-1">Người đại diện của CRISIS SHIELD</p>
                <p className="text-sm font-semibold text-neutral-900 mb-3">Đơn vị vận hành: HOANG NGUYEN CRISIS SHIELD MEDIA</p>
                <p className="text-neutral-700 leading-relaxed">
                  Crisis Shield chuyên hai nhóm dịch vụ riêng biệt: khôi phục tài khoản Facebook bị vô hiệu hóa, đình chỉ 180 ngày, bị hack, checkpoint, lỗi xác minh danh tính; và gỡ bài viết bóc phốt, bôi nhọ, lộ thông tin cá nhân vi phạm chính sách. Mọi ca đều được kiểm tra trước, xử lý qua kênh chính thức của nền tảng và nói rõ giới hạn ngay từ đầu.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-neutral-200 bg-primary-50/70 p-5">
                <div className="text-sm font-semibold text-primary-900 mb-1">Phạm vi hoạt động</div>
                <div className="text-sm text-neutral-600">Khôi phục tài khoản Facebook và gỡ bài viết vi phạm chính sách nền tảng.</div>
              </div>
              <div className="rounded-2xl border border-neutral-200 bg-primary-50/70 p-5">
                <div className="text-sm font-semibold text-primary-900 mb-1">Cách làm việc</div>
                <div className="text-sm text-neutral-600">Minh bạch, có căn cứ, có quy trình và luôn báo cáo tiến độ rõ ràng.</div>
              </div>
            </div>
          </div>

          <div className="section-luxe-dark rounded-[2rem] border border-gold-500/40 p-6 text-white shadow-[0_22px_54px_rgba(10,26,51,.24)] sm:p-8">
            <h2 className="text-xl font-semibold mb-4 text-white">Điều khách hàng nên biết trước khi hợp tác</h2>
            <ul className="space-y-4 text-base leading-7 text-primary-100">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-gold-300 mt-0.5 flex-shrink-0" />
                <span>Phạm vi hỗ trợ và mục tiêu xử lý sẽ được xác định rõ ngay từ đầu.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-gold-300 mt-0.5 flex-shrink-0" />
                <span>Khách hàng được cập nhật tiến độ theo từng giai đoạn thay vì chỉ chờ đợi.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-gold-300 mt-0.5 flex-shrink-0" />
                <span>Không hứa hẹn kết quả 100% nếu phụ thuộc vào quyết định của nền tảng.</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-14">
          {stats.map((s, i) => (
            <div key={i} className="stat-luxe overflow-hidden rounded-2xl border border-neutral-200 bg-white p-5 text-center sm:p-6">
              <div className="stat-num text-3xl font-extrabold">{s.value}</div>
              <div className="mt-1 text-sm font-semibold text-neutral-700">{s.label}</div>
            </div>
          ))}
        </section>

        <section className="sub-card mb-14 p-6 sm:p-8">
          <h2 className="heading-luxe text-2xl font-bold text-primary-900 mb-6">Kinh nghiệm thực tế</h2>
          <p className="text-neutral-700 leading-relaxed mb-4">
            Cách làm việc của Crisis Shield dựa trên hồ sơ có căn cứ: phân loại đúng dạng khóa hoặc dạng vi phạm, chuẩn bị bằng chứng đối chứng, nộp đúng kênh chính thức và cập nhật tiến độ thay vì hứa hẹn kết quả tuyệt đối.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-neutral-200 bg-primary-50/70 p-5">
              <div className="text-sm font-semibold text-primary-900 mb-1">Khôi phục tài khoản</div>
              <div className="text-sm text-neutral-600">Hỗ trợ xử lý tình huống bị khóa, bị hack hoặc mất quyền truy cập.</div>
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-primary-50/70 p-5">
              <div className="text-sm font-semibold text-primary-900 mb-1">Hồ sơ có căn cứ</div>
              <div className="text-sm text-neutral-600">Bằng chứng đối chứng từng luận điểm, nộp đúng hạng mục vi phạm của nền tảng.</div>
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-primary-50/70 p-5">
              <div className="text-sm font-semibold text-primary-900 mb-1">Gỡ bài viết</div>
              <div className="text-sm text-neutral-600">Giá công khai, kiểm tra ca miễn phí, hoàn cọc 100% nếu không gỡ được trong 30 ngày.</div>
            </div>
          </div>
        </section>

        <section className="grid lg:grid-cols-2 gap-6 mb-14 lg:gap-10">
          <div className="sub-card p-6 sm:p-7">
            <h2 className="heading-luxe text-2xl font-bold text-primary-900 mb-6">Dịch vụ trọng tâm</h2>
            <ul className="space-y-3 text-neutral-700">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-primary-700 mt-0.5 flex-shrink-0" />
                <span>Khôi phục tài khoản Facebook bị khóa, bị hack hoặc mất quyền truy cập.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-primary-700 mt-0.5 flex-shrink-0" />
                <span>Tư vấn hồ sơ khiếu nại vi phạm bản quyền, thương hiệu hoặc nội dung sai sự thật.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-primary-700 mt-0.5 flex-shrink-0" />
                <span>Gỡ bài viết bóc phốt, lộ thông tin, mạo danh, vi phạm bản quyền theo bảng giá công khai.</span>
              </li>
            </ul>
          </div>

          <div className="sub-card p-6 sm:p-7">
            <h2 className="heading-luxe text-2xl font-bold text-primary-900 mb-6">Điểm khác biệt</h2>
            <div className="space-y-4">
              {highlights.map((item, i) => (
                <div key={i} className="rounded-2xl border border-neutral-200 bg-primary-50/70 p-5">
                  <p className="text-sm text-neutral-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="heading-luxe text-2xl font-bold text-primary-900 mb-6">Quy trình làm việc minh bạch</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {methodology.map((m, i) => (
              <div key={i} className="sub-card p-6">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-primary-900 text-lg font-extrabold text-gold-300">{i + 1}</div>
                <div className="mb-2 text-lg font-bold text-primary-900">{m.title}</div>
                <div className="text-base leading-7 text-neutral-700">{m.desc}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="sub-card mb-14 p-6 sm:p-8">
          <h2 className="heading-luxe text-2xl font-bold text-primary-900 mb-6">Cam kết với khách hàng</h2>
          <div className="space-y-4">
            {commitments.map((item, i) => (
              <div key={i} className="flex items-start gap-3 text-neutral-700">
                <CheckCircle className="w-4 h-4 text-primary-700 mt-0.5 flex-shrink-0" />
                <span className="leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="heading-luxe text-2xl font-bold text-primary-900 mb-6">Câu hỏi thường gặp</h2>
          <div className="rounded-2xl border border-neutral-100 bg-white p-2 shadow-sm">
            {faqs.map((f, i) => (
              <div key={i} className={`border-b border-neutral-100 ${i === faqs.length - 1 ? 'border-b-0' : ''}`}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i} className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold text-primary-900 transition-colors hover:bg-primary-50"
                >
                  <span className="font-medium">{f.q}</span>
                  <ChevronDown className={`w-4 h-4 text-neutral-500 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && <p className="px-5 pb-5 text-base leading-8 text-neutral-700">{f.a}</p>}
              </div>
            ))}
          </div>
        </section>

        <QuickContactCta />
      </div>
    </div>
  );
}