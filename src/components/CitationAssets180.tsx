import Link from 'next/link';
import { ArrowRight, CheckCircle2, ExternalLink, ShieldAlert } from 'lucide-react';

const decisionRows = [
  {
    notice: 'Đình chỉ 180 ngày, còn nút kháng nghị',
    meaning: 'Meta đang cho thời hạn để bạn yêu cầu xem xét lại. Đây không phải thời gian chờ tự mở khóa.',
    channel: 'Đăng nhập Facebook, mở đúng thông báo đình chỉ và dùng nút kháng nghị/yêu cầu xem xét lại mà Meta hiển thị cho tài khoản đó.',
    firstMove: 'Chụp nguyên văn thông báo, ghi ngày hết hạn, kiểm tra giấy tờ khớp tên/ngày sinh trước khi gửi một hồ sơ nhất quán.',
  },
  {
    notice: 'Bị vô hiệu hóa, còn biểu mẫu hoặc nút xem xét',
    meaning: 'Tài khoản đã bị Meta vô hiệu hóa nhưng thông báo vẫn mở một đường xem xét hoặc xác minh danh tính.',
    channel: 'Đi theo đúng nút/biểu mẫu trong thông báo khi đăng nhập, hoặc Trung tâm trợ giúp của Facebook.',
    firstMove: 'Chuẩn bị giấy tờ rõ nét và giải trình ngắn, đúng sự thật; không gửi nhiều hồ sơ mâu thuẫn qua nhiều biểu mẫu.',
  },
  {
    notice: 'Khóa xác minh danh tính dạng 282, 956',
    meaning: 'Facebook đang kiểm tra danh tính/bảo mật, chưa nhất thiết là vô hiệu hóa vĩnh viễn.',
    channel: 'Hoàn thành đúng bước xác minh Meta yêu cầu trên tài khoản: giấy tờ, mã qua email/số điện thoại hoặc video selfie nếu được yêu cầu.',
    firstMove: 'Dùng thiết bị và mạng quen thuộc khi có thể; ảnh giấy tờ phải rõ, đủ góc, không chỉnh sửa.',
  },
  {
    notice: 'Bị hack, bị đổi email/số điện thoại',
    meaning: 'Vấn đề chính là chiếm quyền truy cập, không phải kháng nghị vi phạm. Xử lý chậm có thể lan sang Fanpage, BM và quảng cáo.',
    channel: 'Kênh tài khoản bị xâm nhập chính thức của Meta và thư thông báo bảo mật gửi về email gốc, nếu còn nhận được.',
    firstMove: 'Giữ nguyên email thông báo của Meta, khóa phiên lạ nếu còn vào được, bảo vệ Fanpage/BM và kiểm tra giao dịch quảng cáo lạ.',
    href: '/services/khoi-phuc-facebook-bi-hack',
    hrefLabel: 'Xem hướng khôi phục Facebook bị hack',
  },
  {
    notice: 'Kháng nghị bị từ chối hoặc đã quá hạn',
    meaning: 'Cơ hội hẹp hơn nhiều. Nếu Meta nói quyết định là cuối cùng hoặc hết hạn kháng nghị, không nên tin lời hứa khôi phục chắc chắn.',
    channel: 'Chỉ dùng thêm đường xem xét nếu chính thông báo của Meta còn mở; không có “cổng nội bộ” thay Meta quyết định.',
    firstMove: 'Đánh giá lại toàn bộ lịch sử trước khi tốn thêm chi phí; bảo vệ Fanpage/BM và dữ liệu còn truy cập được.',
  },
];

const checklist = [
  {
    title: 'Tên',
    detail: 'Tên trên giấy tờ cần khớp hoặc giải trình được mối liên hệ với tên hiển thị trên Facebook. Không dùng giấy tờ của người khác.',
  },
  {
    title: 'Ngày sinh',
    detail: 'Đối chiếu ngày sinh trên tài khoản với giấy tờ. Lệch ngày/tháng/năm do nhập sai cần được ghi rõ trong giải trình, không tự sửa ảnh giấy tờ.',
  },
  {
    title: 'Ảnh giấy tờ',
    detail: 'Chụp rõ nét, đủ bốn góc, không lóa, không cắt mất thông tin Meta yêu cầu. Chỉ tải lên biểu mẫu chính thức của Meta, không gửi cho người lạ qua tin nhắn.',
  },
  {
    title: 'Ảnh đại diện và video selfie',
    detail: 'Nếu Meta yêu cầu video selfie, quay đủ sáng, thấy rõ toàn bộ khuôn mặt, làm đúng chuyển động trên màn hình. Tài khoản ít ảnh mặt thật có thể cần thêm bước xác minh.',
  },
  {
    title: 'Email và số điện thoại gốc',
    detail: 'Xác nhận bạn còn nhận được thư/tin nhắn ở email và số điện thoại gắn với tài khoản hay không; đây là kênh Meta gửi kết quả và yêu cầu bổ sung.',
  },
  {
    title: 'Thiết bị, mạng và dòng thời gian',
    detail: 'Ghi lại thiết bị/mạng thường đăng nhập, ngày xuất hiện thông báo, các lần đã kháng nghị và nguyên văn trả lời của Meta.',
  },
];

const scamWarnings = [
  'Hỏi mật khẩu, mã xác thực hai yếu tố hoặc mã đăng nhập gửi về điện thoại/email của bạn.',
  'Cam kết “bao về 100%”, hẹn chắc chắn mở trong vài giờ, hoặc nói có người nội bộ Meta xử lý riêng.',
  'Thu cọc không hợp đồng/phạm vi rõ ràng, không đánh giá tình trạng và hạn kháng nghị trước khi nhận tiền.',
  'Tài khoản đã quá hạn hoặc Meta đã kết luận cuối cùng nhưng vẫn hứa khôi phục chắc chắn.',
  'Yêu cầu gửi ảnh giấy tờ qua tin nhắn cá nhân, trang giả giao diện Meta hoặc đường dẫn lạ thay vì biểu mẫu chính thức.',
  'Dùng giấy tờ người khác, chỉnh sửa ảnh giấy tờ hoặc tạo tài khoản mạo danh để “kháng nghị hộ”.',
];

export default function CitationAssets180() {
  return (
    <>
      <section id="so-do-quyet-dinh-180-ngay" className="scroll-mt-28 bg-white py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="mb-3 text-sm font-bold uppercase tracking-wide text-gold-600">
            Tài liệu tham khảo · Cập nhật 17/12/2026
          </p>
          <h2 className="heading-luxe mb-4 text-3xl font-bold text-primary-900">
            Sơ đồ quyết định: Facebook bị khóa, đình chỉ 180 ngày đi kênh nào?
          </h2>
          <p className="mb-8 max-w-3xl leading-8 text-neutral-600">
            Đọc đúng thông báo trên màn hình trước khi bấm kháng nghị. Đình chỉ 180 ngày, vô hiệu hóa, khóa xác minh
            danh tính 282/956 và bị hack là bốn tình huống khác nhau; đi sai kênh có thể làm mất cơ hội còn lại.
            Thời hạn và nút bấm trên chính thông báo của tài khoản bạn luôn là căn cứ cuối cùng, vì Meta có thể thay
            đổi giao diện và thời hạn theo khu vực.
          </p>

          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-subtle">
            <div className="hidden grid-cols-[1fr_1.15fr_1.25fr_1.25fr] gap-4 bg-primary-900 px-6 py-4 text-sm font-bold text-white lg:grid">
              <span>Thông báo bạn thấy</span>
              <span>Ý nghĩa</span>
              <span>Kênh chính thức</span>
              <span>Việc làm đầu tiên</span>
            </div>
            {decisionRows.map((row, index) => (
              <div
                key={row.notice}
                className={`grid gap-3 px-5 py-5 lg:grid-cols-[1fr_1.15fr_1.25fr_1.25fr] lg:gap-4 lg:px-6 ${
                  index > 0 ? 'border-t border-neutral-200' : ''
                } ${index % 2 === 1 ? 'bg-neutral-50' : 'bg-white'}`}
              >
                <h3 className="text-base font-bold leading-7 text-primary-900">{row.notice}</h3>
                <p className="text-sm leading-7 text-neutral-600">
                  <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-gold-600 lg:hidden">Ý nghĩa</span>
                  {row.meaning}
                </p>
                <p className="text-sm leading-7 text-neutral-600">
                  <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-gold-600 lg:hidden">
                    Kênh chính thức
                  </span>
                  {row.channel}
                </p>
                <div className="text-sm leading-7 text-neutral-600">
                  <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-gold-600 lg:hidden">
                    Việc làm đầu tiên
                  </span>
                  <p>{row.firstMove}</p>
                  {row.href ? (
                    <Link
                      href={row.href}
                      className="mt-2 inline-flex items-center gap-1.5 font-bold text-primary-800 underline decoration-gold-500 decoration-2 underline-offset-4"
                    >
                      {row.hrefLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
            <a
              href="https://www.facebook.com/help"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-primary-800 underline decoration-gold-500 decoration-2 underline-offset-4"
            >
              Trung tâm trợ giúp chính thức của Facebook
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="https://www.facebook.com/hacked"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-primary-800 underline decoration-gold-500 decoration-2 underline-offset-4"
            >
              Kênh chính thức cho tài khoản bị xâm nhập
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/blog/facebook-dinh-chi-180-ngay-khang-nghi"
              className="inline-flex items-center gap-1.5 text-primary-800 underline decoration-gold-500 decoration-2 underline-offset-4"
            >
              Bài hướng dẫn kháng nghị đình chỉ 180 ngày
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section id="checklist-giay-to-khop" className="scroll-mt-28 py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="heading-luxe mb-4 text-3xl font-bold text-primary-900">
            Checklist giấy tờ khớp trước khi kháng nghị Facebook
          </h2>
          <p className="mb-8 max-w-3xl leading-8 text-neutral-600">
            Kiểm tra đủ sáu mục dưới đây trước khi gửi. Một hồ sơ nhất quán tốt hơn nhiều lần gửi trùng với thông tin
            mâu thuẫn. Crisis Shield không bao giờ hỏi mật khẩu hay mã xác thực; giá hỗ trợ được báo riêng qua tin
            nhắn sau khi đánh giá tình trạng cụ thể.
          </p>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {checklist.map((item) => (
              <div key={item.title} className="card-luxe rounded-2xl border border-neutral-200 bg-white p-6">
                <CheckCircle2 className="mb-4 h-8 w-8 text-gold-600" aria-hidden="true" />
                <h3 className="mb-2 text-lg font-bold text-primary-900">{item.title}</h3>
                <p className="text-sm leading-7 text-neutral-600">{item.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 leading-8 text-neutral-600">
            Đọc thêm:{' '}
            <Link
              href="/blog/giay-to-khong-khop-ten-ngay-sinh-khang-nghi-facebook"
              className="font-semibold text-primary-800 underline decoration-gold-500 decoration-2 underline-offset-4"
            >
              giấy tờ không khớp tên, ngày sinh khi kháng nghị Facebook
            </Link>{' '}
            và{' '}
            <Link
              href="/blog/khang-nghi-facebook-bi-tu-choi-con-duong-nao"
              className="font-semibold text-primary-800 underline decoration-gold-500 decoration-2 underline-offset-4"
            >
              kháng nghị Facebook bị từ chối còn đường nào
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="canh-bao-lua-dao-mo-khoa" className="scroll-mt-28 bg-white py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 md:p-8">
            <h2 className="mb-4 flex items-start gap-3 text-3xl font-bold text-primary-900">
              <ShieldAlert className="mt-1 h-8 w-8 shrink-0 text-crisis-red" aria-hidden="true" />
              Cảnh báo lừa đảo dịch vụ mở khóa Facebook
            </h2>
            <p className="mb-6 max-w-3xl leading-8 text-neutral-700">
              Dừng lại ngay nếu một bên có bất kỳ dấu hiệu nào dưới đây. Quyết định mở khóa cuối cùng thuộc về Meta;
              không đơn vị nào có thể cam kết chắc chắn thay Meta.
            </p>
            <ul className="grid gap-4 md:grid-cols-2">
              {scamWarnings.map((warning) => (
                <li key={warning} className="flex items-start gap-2.5 text-sm leading-7 text-neutral-700">
                  <ShieldAlert className="mt-1 h-4 w-4 shrink-0 text-crisis-red" aria-hidden="true" />
                  {warning}
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-8 text-neutral-700">
              Đọc thêm:{' '}
              <Link
                href="/blog/dau-hieu-lua-dao-dich-vu-lay-lai-tai-khoan-facebook"
                className="font-semibold text-primary-800 underline decoration-gold-500 decoration-2 underline-offset-4"
              >
                dấu hiệu lừa đảo dịch vụ lấy lại tài khoản Facebook
              </Link>
              . Nếu cần đánh giá tình trạng, chỉ gửi ảnh chụp thông báo và mô tả sự cố qua{' '}
              <Link
                href="/contact"
                className="font-semibold text-primary-800 underline decoration-gold-500 decoration-2 underline-offset-4"
              >
                trang liên hệ
              </Link>
              ; không gửi mật khẩu hay mã xác thực.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
