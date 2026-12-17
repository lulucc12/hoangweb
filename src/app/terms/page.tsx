
import QuickContactCta from '@/components/QuickContactCta';

export default function TermsPage() {
  return (
    <div className="bg-neutral-50 pb-16 pt-24 sm:pb-20"><div className="mx-auto max-w-4xl px-4 sm:px-6">
      <header className="page-hero mb-8 rounded-3xl px-6 py-10 text-white sm:px-10"><p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-gold-300">Crisis Shield</p><h1 className="hero-title text-4xl font-bold leading-tight">Điều khoản hợp tác</h1></header>
      
      <div className="legal-prose sub-card space-y-8 p-6 sm:p-10">
        <p className="lead text-lg mb-8">Crisis Shield hướng tới sự minh bạch và chuyên nghiệp. Dưới đây là các nguyên tắc hợp tác giúp chúng ta làm việc hiệu quả và tin tưởng lẫn nhau.</p>

        <h3>1. Về dịch vụ của chúng tôi</h3>
        <p>Chúng tôi cung cấp giải pháp tư vấn chiến lược và hỗ trợ chuyên môn trong việc xử lý các vấn đề trên không gian mạng. Trọng tâm của chúng tôi là hướng dẫn bạn các bước xây dựng hồ sơ chuẩn mực để làm việc với các đơn vị quản lý nền tảng.</p>
        <p>Trong đó, dịch vụ khôi phục tài khoản Facebook bị khóa/hack được thực hiện theo quy trình chính thức của Meta, gồm xác minh danh tính, chuẩn bị hồ sơ khôi phục và theo dõi ticket đến khi có quyết định.</p>

        <h3>2. Nguyên tắc phối hợp</h3>
        <p>Để đạt kết quả tốt, sự phối hợp là cần thiết:</p>
        <ul>
          <li><strong>Thông tin:</strong> Bạn cung cấp các dữ liệu/bằng chứng đúng với thực tế vụ việc.</li>
          <li><strong>Sự thống nhất:</strong> Các phương án triển khai đều được thảo luận và thống nhất giữa hai bên trước khi bắt đầu.</li>
        </ul>

        <h3>3. Sự thấu hiểu về kết quả</h3>
        <p>Chúng tôi cam kết đồng hành và nỗ lực hết mình. Tuy nhiên, quyết định cuối cùng về việc xử lý nội dung thuộc thẩm quyền của nền tảng (Meta, TikTok, Google...). Chúng tôi không đưa ra các cam kết mang tính chủ quan đối với các quyết định nằm ngoài sự kiểm soát của mình.</p>

        <h3>4. Bảo mật thông tin (Tuyệt đối)</h3>
        <p>Chúng tôi không lưu trữ dữ liệu cá nhân của khách hàng trên hệ thống. Mọi thông tin trao đổi chỉ nhằm mục đích giải quyết vụ việc và được xóa bỏ ngay sau khi công việc hoàn tất theo yêu cầu của bạn. Chúng tôi cam kết không tiết lộ thông tin dự án ra bên ngoài.</p>

        <h3>5. Về chi phí</h3>
        <p>Các khoản chi phí dịch vụ được thống nhất rõ ràng trước khi bắt đầu và không phát sinh thêm chi phí ngoài thỏa thuận.</p>

        <h3>6. Liên hệ</h3>
        <p>Nếu có bất kỳ băn khoăn nào, bạn hãy liên hệ trực tiếp để được giải đáp nhanh chóng:</p>
        <p><strong>Hotline:</strong> 0877 852 153 - <strong>Email:</strong> contact@crisisshield.biz.vn</p>
      </div>

      <div className="mt-10"><QuickContactCta /></div>
    </div></div>
  );
}