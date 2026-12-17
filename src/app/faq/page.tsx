import { Shield, MessageCircle, Clock, FileText, ChevronDown, Phone } from 'lucide-react';
import { ContactActionLink } from '@/components/ContactActionLink';

const faqs = [
  {
    question: 'Làm sao biết tài khoản Facebook bị khóa hay bị hack?',
    answer:
      'Nếu bạn không thể đăng nhập, nhận thông báo tài khoản bị vô hiệu hóa, mã xác minh không hoạt động hoặc có hoạt động lạ trên tài khoản, đó là dấu hiệu tài khoản bị khóa/hack. Chúng tôi giúp phân tích tình huống và đề xuất bước xử lý tiếp theo.',
  },
  {
    question: 'Tôi cần chuẩn bị những thông tin nào để yêu cầu hỗ trợ?',
    answer:
      'Bạn chỉ cần cung cấp họ tên, số điện thoại/Zalo, mô tả ngắn tình huống và link tài khoản hoặc nội dung liên quan. Nếu có, hãy nêu rõ thời điểm sự cố và các bước bạn đã thử.',
  },
  {
    question: 'Thời gian tư vấn và xử lý mất bao lâu?',
    answer:
      'Chúng tôi phản hồi ngay, chậm nhất trong 30 phút sau khi nhận được yêu cầu, và bắt đầu phân tích tình huống trong cùng ngày. Thời gian xử lý tiếp theo phụ thuộc vào tính chất sự cố và phản hồi từ nền tảng, nhưng chúng tôi ưu tiên đẩy nhanh mọi bước để giải quyết trong thời gian ngắn nhất.',
  },
  {
    question: 'Có chắc chắn khôi phục được tài khoản không?',
    answer:
      'Không dịch vụ nào có thể đảm bảo 100% do phụ thuộc vào chính sách và quyết định của Facebook. Chúng tôi cam kết hỗ trợ theo quy trình chuyên nghiệp, tối ưu bằng chứng và thủ tục để tăng cơ hội thành công.',
  },
  {
    question: 'Dịch vụ này có hỗ trợ khiếu nại nội dung vi phạm hay tin xấu?',
    answer:
      'Có. Chúng tôi hỗ trợ soạn hồ sơ khiếu nại, yêu cầu gỡ bài sai sự thật, xử lý nội dung xuyên tạc và bảo vệ danh tiếng doanh nghiệp/cá nhân trên mạng xã hội.',
  },
  {
    question: 'Làm sao để liên hệ nhanh với đội ngũ của bạn?',
    answer:
      'Gọi hotline/Zalo 0877 852 153 hoặc gửi yêu cầu qua form trên website. Chúng tôi sẽ liên hệ lại ngay khi nhận được thông tin để hướng dẫn bước đầu tiên.',
  },
  {
    question: 'Chi phí dịch vụ được xác định thế nào?',
    answer:
      'Chi phí phụ thuộc vào mức độ phức tạp, số lượng kênh và loại sự cố nên không có bảng giá chung. Sau khi đánh giá hồ sơ, chúng tôi báo giá riêng qua tin nhắn/Zalo, rõ ràng trước khi bắt đầu để bạn cân nhắc.',
  },
  {
    question: 'Tại sao nên sử dụng dịch vụ chuyên môn thay vì tự xử lý?',
    answer:
      'Xử lý sai bước có thể khiến tình huống nghiêm trọng hơn hoặc mất bằng chứng. Đội ngũ chuyên môn giúp chọn kênh phù hợp, chuẩn bị hồ sơ chính xác và kiểm soát rủi ro truyền thông hiệu quả.',
  },
  {
    question: 'Tôi có phải đưa mật khẩu hoặc mã xác thực không?',
    answer:
      'Không. Không bao giờ đưa mật khẩu, mã xác thực hay mã khôi phục cho bất kỳ ai. Crisis Shield chỉ cần mô tả tình huống, ảnh chụp màn hình thông báo và thông tin chính chủ cần thiết để đánh giá hồ sơ; các bước xác minh do chính bạn thực hiện trên kênh chính thức của nền tảng.',
  },
  {
    question: 'Tài khoản bị đình chỉ 180 ngày thì còn kịp kháng nghị không?',
    answer:
      'Hãy chụp lại nguyên màn hình thông báo và kiểm tra thời hạn Facebook nêu. Với nhiều trường hợp đình chỉ, Meta cho thời gian kháng nghị trong hạn hiển thị trên màn hình; quá hạn hoặc kháng nghị không thành công có thể dẫn tới vô hiệu hóa vĩnh viễn. Đừng gửi kháng nghị vội khi giấy tờ chưa khớp tên, ngày sinh và ảnh trên tài khoản.',
  },
  {
    question: 'Fanpage bị mất quyền quản trị, BM bị chuyển đi thì xử lý thế nào?',
    answer:
      'Trước hết khôi phục tài khoản cá nhân quản trị nếu bị hack, sau đó rà soát quyền Fanpage, danh mục doanh nghiệp (BM) và người còn quyền hợp lệ để chọn đúng kênh khiếu nại của Meta. Cần bằng chứng chính chủ như giấy tờ doanh nghiệp, lịch sử quản trị và ảnh chụp màn hình thay đổi quyền.',
  },
  {
    question: 'Bị bóc phốt, xuyên tạc thì cần giữ bằng chứng gì trước khi nhắn tin?',
    answer:
      'Giữ đường dẫn bài viết, tên và mã tài khoản đăng, thời điểm đăng, ảnh chụp màn hình toàn bộ nội dung và lượt chia sẻ. Nội dung quan trọng nên cân nhắc lập vi bằng. Không đăng bài đáp trả xúc phạm vì dễ làm vụ việc lan rộng.',
  },
];

export default function FAQPage() {
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) };
  return (
    <div className="bg-neutral-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <section className="page-hero py-14 text-center text-white sm:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="hero-title mb-4 text-4xl font-bold sm:text-5xl">FAQ - Câu hỏi thường gặp</h1>
          <p className="text-lg leading-8 text-primary-100">
            Các trả lời nhanh về khôi phục tài khoản, khiếu nại nội dung và xử lý khủng hoảng truyền thông.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.45fr]">
          <div className="space-y-4">
            {faqs.map((item, index) => (
              <details key={item.question} open={index === 0} className="faq-item sub-card overflow-hidden">
                <summary className="flex min-h-[64px] cursor-pointer items-center justify-between gap-4 px-5 py-4 sm:px-6">
                  <span className="text-lg font-bold leading-7 text-primary-900">{item.question}</span>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary-900 text-gold-300"><ChevronDown className="faq-chevron h-5 w-5" /></span>
                </summary>
                <p className="border-t border-neutral-100 px-5 py-5 text-base leading-8 text-neutral-700 sm:px-6">{item.answer}</p>
              </details>
            ))}
          </div>

          <aside className="sub-card h-fit p-6 lg:sticky lg:top-28">
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-900 mb-3">
                <Shield className="w-4 h-4" />
                Hỗ trợ nhanh 24/7
              </div>
              <p className="text-neutral-700 mb-4">
                Nếu bạn không tìm thấy câu trả lời phù hợp, hãy liên hệ ngay để nhận tư vấn cá nhân hóa cho tình huống của mình.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="mt-1 rounded-full bg-white p-2 text-primary-700">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500">Nhắn Zalo</p>
                    <p className="font-semibold text-primary-900">0877 852 153</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 rounded-full bg-white p-2 text-primary-700">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500">Thời gian</p>
                    <p className="font-semibold text-primary-900">Phản hồi nhanh trong ngày</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 rounded-full bg-white p-2 text-primary-700">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500">Hồ sơ</p>
                    <p className="font-semibold text-primary-900">Hướng dẫn chuẩn bị chi tiết</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="section-luxe-dark rounded-3xl p-6 text-white">
              <h3 className="mb-3 text-xl font-bold text-white">Nên làm gì tiếp theo?</h3>
              <p className="mb-5 leading-7 text-primary-100">
                Gửi mô tả ngắn tình huống, link tài khoản hoặc link nội dung vi phạm. Chúng tôi sẽ liên hệ lại và tư vấn bước xử lý tiếp theo.
              </p>
              <a
                href="/contact"
                className="btn-gold-shine inline-flex min-h-[56px] w-full items-center justify-center rounded-2xl px-5 py-3.5 font-bold text-primary-950"
              >
                Đến trang liên hệ
              </a>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <ContactActionLink action="call" source="FAQ" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-3 font-bold text-white"><Phone className="h-5 w-5" /> Gọi ngay</ContactActionLink>
                <ContactActionLink action="zalo" source="FAQ" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-3 font-bold text-white"><MessageCircle className="h-5 w-5" /> Nhắn Zalo</ContactActionLink>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
