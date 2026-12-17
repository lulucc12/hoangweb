'use client';

import { Phone, MessageCircle, Mail, MapPin } from 'lucide-react';
import Disclaimer from '@/components/Disclaimer';
import QuickContactCta from '@/components/QuickContactCta';
import ConsultationRequestForm from '@/components/ConsultationRequestForm';

export default function ContactPage() {

  return (
    <div className="bg-neutral-50 pb-16 pt-20 sm:pb-20">
      <section className="page-hero px-4 py-14 text-center text-white sm:py-20">
        <h1 className="hero-title mx-auto mb-5 max-w-4xl text-4xl font-bold leading-tight">Liên Hệ Tư Vấn Quản Trị Rủi Ro Truyền Thông & Khôi Phục Tài Khoản</h1>
        <p className="mx-auto max-w-3xl text-lg leading-8 text-primary-100">Chúng tôi sẵn sàng hỗ trợ doanh nghiệp, tổ chức và cá nhân trong các tình huống liên quan đến tài khoản, nội dung mạng xã hội và các rủi ro phát sinh trên môi trường trực tuyến.</p>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Disclaimer />

        <div className="mt-8">
          <QuickContactCta />
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-primary-900">Thông Tin Liên Hệ</h2>
            <div className="sub-card space-y-4 p-5 sm:p-6">
              <a href="tel:0877852153" className="flex min-h-[76px] items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-4 transition hover:border-gold-500">
                  <div className="w-12 h-12 rounded-xl bg-gold-300/40 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-slate-700" />
                </div>
                <div>
                  <div className="text-sm text-neutral-500">Hotline / Zalo</div>
                  <div className="text-lg font-bold text-primary-900">0877 852 153</div>
                </div>
              </a>
              <a href="mailto:contact@crisisshield.biz.vn" className="flex min-h-[76px] items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-4 transition hover:border-gold-500">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-primary-100 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary-800" />
                </div>
                <div>
                  <div className="text-sm text-neutral-500">Email</div>
                  <div className="break-all font-bold text-primary-900">contact@crisisshield.biz.vn</div>
                </div>
              </a>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white border border-neutral-200">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary-800" />
                </div>
                <div>
                  <div className="text-sm text-neutral-500">Địa chỉ</div>
                  <div className="font-bold text-primary-900">Đồng Tiến, Phú Lạc, Đại Từ, Thái Nguyên</div>
                </div>
              </div>
            </div>
            <div className="section-luxe-dark rounded-3xl p-6 text-white">
              <h3 className="mb-3 text-xl font-bold text-white">Các tình huống thường gặp</h3>
              <ul className="space-y-3 text-base leading-7 text-primary-100">
                <li>• Khôi phục tài khoản Facebook bị khóa, bị hack hoặc bị chiếm quyền</li>
                <li>• Hỗ trợ khiếu nại nội dung vi phạm, xuyên tạc hoặc ảnh hưởng uy tín</li>
                <li>• Tư vấn bảo vệ danh tính, quản trị tài sản số và kiểm soát rủi ro truyền thông</li>
              </ul>
            </div>
          </div>

          <div className="sub-card p-5 sm:p-7"><ConsultationRequestForm source="Trang Liên hệ" className="mx-auto max-w-none" /></div>
        </div>
      </section>
    </div>
  );
}