# MASTER AUDIT — CrisisShield SEO Project

Ngày lập: 26/12/2026 · Website: https://www.crisisshield.biz.vn · Nguồn: 3 bộ audit độc lập 26/12/2026 (A 54/100, B 57/90 phần kiểm được, C 55/100), kiểm live, source code (Next.js, repo lulucc12/hoangweb), Search Console/GA4 ghi nhận 21/12/2026.

## Kiến trúc hệ thống

- Framework: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4. Render tĩnh (prerender) cho bài viết và trang dịch vụ.
- Nội dung: bài viết trong `src/lib/blog-posts.ts` (97 bài: 38 tin tức, 59 hướng dẫn), trang dịch vụ trong `src/lib/service-pages.ts`, template `src/components/ServiceLanding.tsx`.
- Metadata: `src/lib/seo.ts` (`createMetadata`), layout từng khu vực trong `src/app/*/layout.tsx`.
- Sitemap: `src/app/sitemap.ts` tự sinh từ dữ liệu; robots: `src/app/robots.ts` (chặn /api/, /admin).
- Schema: `src/components/JsonLd.tsx` toàn cục + schema từng trang/bài.
- Đo lường: GA4 `G-ENJTSEYQ8R` + GTM, sự kiện page_view/click_call/click_zalo/generate_lead trong `src/components/GoogleTag.tsx`, `src/lib/analytics.ts`.
- Deploy: đẩy GitHub main tự triển khai hosting. Domain phụ `hoangnguyenmxh.name.vn` phục vụ trùng toàn site, canonical chéo về domain chính, chưa redirect (chờ duyệt hợp nhất).

## Kết luận kiểm toán

SEO yếu về khả năng ra khách (54–55/100), nền kỹ thuật khá: HTTPS/308/www/robots/sitemap/canonical/prerender đều tốt, 113 URL sitemap trả 200. Google Việt Nam thật 25–26/12/2026: "dịch vụ gỡ bài viết" và "cách lấy lại tài khoản Facebook bị khóa 180 ngày" đều ngoài trang đầu. Search Console 21/12: 43 trang index, 3 click/113 hiển thị/28 ngày. GA4: 13/21 phiên organic.

Vấn đề lớn (cả 3 audit đồng thuận): định vị khủng hoảng truyền thông lệch dịch vụ lõi; domain phụ trùng; thiếu landing intent tiền; title/meta quá dài hàng loạt; alt ảnh thiếu; schema global lặp; sitemap thiếu lastmod; facet query + listing nặng; cannibalization cụm 180 ngày; giá khôi phục chưa công khai; off-page/brand mention rất mỏng; số liệu uy tín 1500+/85%+/200+ chưa bằng chứng.

Giới hạn: không có Search Console/GA4 hiện tại (phiên đăng xuất), không Ahrefs/Semrush/Keyword Planner — search volume, độ khó, CPC, backlink, DA/DR, Core Web Vitals field đều N/A, không bịa số.

## Định hướng chốt 26/12/2026

Hai trụ cột kinh doanh riêng biệt: (1) Khôi phục tài khoản Facebook, (2) Dịch vụ gỡ bài viết Facebook. Tách keyword, landing, nội dung, CTA, tracking. Không hứa gỡ mọi nội dung, không hứa khôi phục tuyệt đối, không tuyên bố can thiệp trái phép hệ thống Facebook.

Chi tiết: THREE_AUDITS_COMPARISON.md, BUSINESS_AND_SEO_STRATEGY.md, TECHNICAL_BACKLOG.md, IMPLEMENTATION_ROADMAP.md.
