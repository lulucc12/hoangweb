# THREE AUDITS COMPARISON — CrisisShield

Đọc toàn bộ 24 file của 3 bộ audit 26/12/2026 (A: đội nhà, có source + kiểm live + số Search Console/GA4 21/12; B: crawl live 113 URL sitemap + 59 URL facet; C: crawl 173 URL). Không lấy trung bình số mâu thuẫn.

## Cả 3 cùng xác nhận

Định vị khủng hoảng truyền thông lệch dịch vụ lõi; domain phụ hoangnguyenmxh.name.vn trùng toàn site chưa redirect; thiếu landing intent tiền (180 ngày riêng, xác minh danh tính, 282/956, mất quyền truy cập); title/meta quá dài hàng loạt; alt ảnh thiếu diện rộng; schema global lặp lệch định vị, thiếu dateModified; sitemap 113 URL không lastmod; facet ?tag=/?nhom= index được link dày; /blog + /tin-tuc trùng listing, payload nặng, chưa phân trang thật; cannibalization cụm 180 ngày; giá khôi phục chưa công khai; off-page/brand mention rất mỏng, backlink/DA/volume/CWV N/A; PAM không xác định được; nền kỹ thuật HTTPS/canonical/robots/prerender tốt.

## Hai bộ xác nhận

Số liệu uy tín 1500+/85%+/200+ chưa bằng chứng (A, C); rating 4.9/5 (150) tự khai trong snippet (A, B — crawl schema của B không thấy AggregateRating, cần kiểm HTML live); redirect www/https 308 + 404 thật (B, C); PageSpeed API 429 nên CWV N/A (B, C); vắng mặt truy vấn nhu cầu trong mẫu (B, C; A đo Google VN thật cùng kết luận).

## Chỉ một bộ phát hiện

A: OG image SVG, Offer thiếu price, 6 bài legacy mỏng, cặp cannibalization đo Jaccard, ~55% số từ ở bài tin, số Search Console/GA4 thật, chưa có Google Business Profile. B: og:type website mọi trang, TTFB, SERP vô hiệu hóa vĩnh viễn lệch sang bài tự xóa. C: link Zalo http://, canonical /admin, facet tách 53 tag + 6 nhom, sitemap đối thủ.

## Số liệu mâu thuẫn và phân xử

- Điểm: A 54/100, B 57/90 phần kiểm được (từ chối chấm tổng khi off-page N/A), C 55/100. Khác biệt phán đoán + phương pháp tổng điểm; giữ cả ba, không trung bình.
- Số bài: A 96 source snapshot, B/C 97 live — dùng 97 cho live.
- URL crawl: B 113+59, C 173 = 113+59+1 biến thể trang chủ — khớp phạm vi.
- Alt thiếu: B 490/606 (113 URL sitemap), C 1.144/1.268 (173 URL gồm facet lặp ảnh) — mẫu chuẩn theo dõi: 113 URL sitemap.
- Title/meta dài: A 95/96 bài, B 107/113, C 108/173 — khác mẫu số, cùng hướng.
- Payload listing: B /blog 868.119 byte, /tin-tuc 813.096 byte; C gọi ~868 KB nén cho cả hai — số C chưa đủ căn cứ về nén; số từ listing của C phình ~3,5 lần do đếm trùng payload RSC, không dùng.
- Redirect domain phụ: B đề xuất 308, A/C 301 — quyết định triển khai, chờ duyệt.
- Rating schema: chưa bộ nào chứng minh được trong HTML live; kiểm bằng grep JSON-LD trang chủ/about + domain phụ.
- SERP: chỉ số đo Google Việt Nam thật của A là hạng thật; mẫu chỉ mục nội bộ của B/C không trích thành vị trí.

## Cập nhật theo định hướng hai trụ cột

Hủy đề xuất hạ cấp/loại bỏ gỡ bài của brief cũ. Gỡ bài là trụ cột B ngang hàng, cluster/landing/CTA/tracking riêng. Keyword CSV làm lại hai cluster (B/C cũ có 0 từ khóa gỡ bài). Bài gỡ bài/bóc phốt/review ảo là tài sản cluster B, không phải drift. Fanpage/BM thuộc trụ cột A mở rộng. Tracking tách Conversion A/B. Phạm vi đa nền tảng của landing gỡ bài giữ nguyên, Facebook là mặt tiền.

## Đủ căn cứ làm ngay vs chờ duyệt

Làm ngay: metadata, alt, sitemap lastmod, schema đúng trụ cột + Offer price + dateModified + og:type article, OG PNG, internal link ngữ cảnh/hub, phân trang listing, facet noindex, Zalo HTTPS, landing intent còn thiếu, tracking hai trụ cột, gỡ số liệu uy tín chưa bằng chứng (master prompt yêu cầu không trình bày như dữ liệu đã xác minh).

Chờ duyệt: redirect domain phụ/DNS, khoảng giá khôi phục công khai, xóa/noindex/gộp hàng loạt, cấp quyền Search Console/GA4, định danh PAM, mở rộng Instagram/TikTok.
