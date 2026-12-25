# TECHNICAL BACKLOG — CrisisShield

| ID | Vấn đề | Bằng chứng | Giải pháp | File/module | Ưu tiên | Nghiệm thu |
|---|---|---|---|---|---|---|
| T-01 | Định vị khủng hoảng truyền thông lệch hai trụ cột | 3 audit đồng thuận; title/schema/services | Viết lại title/description/schema/nav theo hai trụ cột | seo.ts, layout, JsonLd, HomeSections, services | P0 | Không còn định vị agency khủng hoảng ở tầng chính |
| T-02 | Số liệu 1500+/85%+/200+ chưa bằng chứng | Audit A CON-01, C P0-03 | Gỡ, thay cam kết kiểm chứng được | page.tsx, about | P0 | Grep không còn 3 số |
| T-03 | Domain phụ trùng toàn site | 3 audit; canonical chéo, chưa redirect | 301/308 sau duyệt + URL mapping | DNS/hosting | P0 chờ duyệt | Redirect mapping kiểm thử trước/sau |
| T-04 | Thiếu landing intent tiền | 3 audit | Tạo 5 landing: 180, xác minh, 956/282, mất 2FA, chi phí | service-pages.ts + routes | P1 | Mỗi trang một intent, vào sitemap |
| T-05 | Title/meta quá dài hàng loạt | A 95/96, B 107/113 | createMetadata cắt ranh giới từ ≤60/≤160 | seo.ts | P1 | Mẫu title/meta trang tiền đạt chuẩn |
| T-06 | Alt ảnh thiếu/rỗng | B 490/606 mẫu 113 URL | Alt mô tả template thẻ + hero | blog template, listing | P1 | Crawl lại mẫu 113 URL |
| T-07 | Sitemap thiếu lastmod | 3 audit | lastModified từ publishedAt/ngày sửa | sitemap.ts | P2 | sitemap.xml có lastmod |
| T-08 | OG image SVG, og:type website mọi trang | Audit A TEC-03, B CS-P2-01 | PNG 1200x630 từng bài, og:type article | seo.ts, blog template, public/og | P2 | Meta OG bài viết là PNG + article |
| T-09 | Schema global lặp, Offer thiếu price, thiếu dateModified | 3 audit | Schema đúng trụ cột, Offer price từ bảng giá công khai, dateModified, author Person | JsonLd, ServiceLanding, blog template | P2 | JSON-LD hợp lệ, không rating tự khai |
| T-10 | Facet query + listing payload nặng | B/C crawl 59 facet, ~868KB | Phân trang server 24/trang, facet noindex,follow | blog/page, tin-tuc/page | P1 | Payload giảm, URL bài giữ nguyên |
| T-11 | Internal link dồn sai bài, thiếu ngữ cảnh | A: trụ cột 6 vs vệ tinh 27 inbound | Khối hub theo cụm + serviceLink fallback | blog template | P1 | 0 bài hướng dẫn thiếu hub link |
| T-12 | Tracking gộp hai trụ cột | Master prompt | service_group A/B mọi sự kiện | analytics.ts, GoogleTag, forms | P1 | Sự kiện GA4 kèm service_group |
| T-13 | Link Zalo http:// | Audit C | Chuẩn hoá https:// | toàn site | P2 | Grep sạch http://zalo |
| T-14 | CWV chưa đo | PSI 429 (B/C) | Đo PageSpeed có API key + field data GSC | — | P2 | Số LCP/INP/CLS thật ghi báo cáo tuần |
| T-15 | Index hiện tại chưa đo | GSC phiên đăng xuất | Đăng nhập GSC/GA4, xuất baseline, gửi index landing | — | P1 chờ quyền | Số index/query thật |

Rủi ro: sửa metadata hàng loạt qua template có thể cắt mất từ khóa cuối title — cắt ở ranh giới từ và kiểm mẫu trang tiền. Phân trang đổi URL danh sách (?page=) — giữ canonical từng trang, không đổi URL bài. Rollback: git revert commit deploy.
