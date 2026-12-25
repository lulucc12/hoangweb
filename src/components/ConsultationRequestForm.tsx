'use client';

import { useState, FormEvent } from 'react';
import { MessageCircle, Zap, Loader2, Shield } from 'lucide-react';
import { logActivity } from '@/lib/activity';
import { serviceGroupForSelection, trackEvent } from '@/lib/analytics';

interface ConsultationRequestFormProps {
  source?: string;
  className?: string;
}

export default function ConsultationRequestForm({ source = 'Trang Chủ', className = 'max-w-xl mx-auto' }: ConsultationRequestFormProps) {
  const openZalo = (message: string) => {
    const zaloUrl = `https://zalo.me/1221769728911537809?text=${encodeURIComponent(message)}`;
    const newWindow = window.open(zaloUrl, '_blank', 'noopener,noreferrer');
    if (!newWindow) {
      window.location.href = zaloUrl;
    }
  };

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Khôi phục tài khoản Facebook bị khóa/hack',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsSubmitted(false);

    const payload = {
      name: formData.name,
      phone: formData.phone,
      service: formData.service,
      message: formData.message,
      source,
    };

    const zaloMessage = `Chào anh Hoàng, tôi cần tư vấn:\n- Họ tên: ${formData.name}\n- SĐT: ${formData.phone}\n- Dịch vụ: ${formData.service}\n- Nội dung: ${formData.message}`;
    openZalo(zaloMessage);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        // Chỉ ghi loại form, không gửi dữ liệu khách lên Analytics.
        trackEvent('generate_lead', { form_type: 'consultation', service_group: serviceGroupForSelection(formData.service) });
      }
    } catch {
      // If webhook fails, still open Zalo so user can contact directly.
    }

    try {
      await logActivity({
        title: 'Yêu cầu tư vấn mới',
        source: payload.source,
        name: payload.name,
        phone: payload.phone,
      });
    } catch {
      // ignore activity log errors
    }

    setIsSubmitted(true);
    setFormData({ name: '', phone: '', service: 'Khôi phục tài khoản Facebook bị khóa/hack', message: '' });
    setIsSubmitting(false);

    setTimeout(() => {
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <form onSubmit={handleSubmit} className={`p-0 ${className}`}>
      <h2 className="text-xl sm:text-2xl font-bold mb-4">Gửi Yêu Cầu Tư Vấn Cho Doanh Nghiệp Và Cá Nhân, Tổ Chức</h2>

      {isSubmitted && (
        <div className="mb-2 rounded-xl bg-green-50 border border-green-200 p-2.5 text-green-900 text-sm">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-600" />
            <p className="font-semibold">Đã tiếp nhận yêu cầu. Đang kết nối Zalo để trao đổi tiếp...</p>
          </div>
        </div>
      )}

      <label className="mb-2 block text-base font-bold text-primary-900">Họ và Tên *</label>
      <input
        required
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        placeholder="Họ và tên"
        className="w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3.5 mb-4 text-base min-h-[52px] transition focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
      />

      <label className="mb-2 block text-base font-bold text-primary-900">Số Điện Thoại / Zalo *</label>
      <input
        required
        value={formData.phone}
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        placeholder="Số điện thoại / Zalo"
        className="w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3.5 mb-4 text-base min-h-[52px] transition focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
      />

      <label className="mb-2 block text-base font-bold text-primary-900">Dịch vụ cần tư vấn</label>
      <select
        value={formData.service}
        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
        className="w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3.5 mb-4 text-base min-h-[52px] transition focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
      >
        <option>Khôi phục tài khoản Facebook bị khóa/hack</option>
        <option>Facebook bị đình chỉ 180 ngày / checkpoint 956, 282</option>
        <option>Xác minh danh tính Facebook / mất 2FA, email, số điện thoại</option>
        <option>Mất quyền quản trị Fanpage / BM</option>
        <option>Gỡ bài viết bóc phốt, bôi nhọ, lộ thông tin</option>
        <option>Khiếu nại nội dung vi phạm khác</option>
      </select>

      <label className="mb-2 block text-base font-bold text-primary-900">Mô tả tình huống *</label>
      <textarea
        required
        rows={2}
        value={formData.message}
        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        placeholder="Ví dụ: Facebook bị khóa/hack, bài viết bị gỡ nhầm, thông tin cá nhân bị xuyên tạc, hoặc kết quả tìm kiếm sai lệch về bạn..."
        className="w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3.5 mb-4 text-base min-h-[52px] transition focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-4 min-h-[56px] text-base font-bold shadow-sm transition duration-200 ease-out ${
          isSubmitting ? 'cursor-not-allowed bg-neutral-400' : 'bg-gold-500 text-primary-950 hover:bg-gold-400 hover:shadow-md'
        }`}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            ĐANG GỬI...
          </>
        ) : (
          <>
            <Zap className="w-5 h-5" />
            GỬI YÊU CẦU TƯ VẤN
          </>
        )}
      </button>

      <p className="mt-4 text-center text-sm leading-6 text-neutral-700">
        🔒 Bảo mật thông tin • Không bao giờ yêu cầu mật khẩu hay mã xác thực • Phản hồi trong giờ hành chính • Kết quả cuối cùng phụ thuộc vào quy trình và quyết định của nền tảng
      </p>
    </form>
  );
}
