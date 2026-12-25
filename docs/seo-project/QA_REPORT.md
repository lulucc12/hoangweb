# QA REPORT — CrisisShield SEO Project

Ngày: 26/12/2026 · Phạm vi: phase nền hai trụ cột. Kiểm độc lập trên bản build production local trước deploy; build thành công không tự coi là nghiệm thu.

| # | Kiểm tra | Kết quả |
|---|---|---|
| 1 | Build production | ĐẠT — 126 trang, TypeScript sạch |
| 2 | Routing trang mới + cũ | ĐẠT — 5 route dịch vụ mới và trang cũ trả 200 |
| 3 | 404 ngoài dự kiến / redirect loop | ĐẠT — URL không tồn tại trả 404 |
| 4 | Canonical | ĐẠT — host www, phân trang tự trỏ, facet về danh sách gốc |
| 5 | Sitemap hợp lệ + lastmod | ĐẠT — 118 URL, 118 lastmod |
| 6 | Robots không chặn nhầm | ĐẠT — chặn /api/, /admin, khai sitemap |
| 7 | Schema JSON-LD, không rating tự khai | ĐẠT — không AggregateRating trong source; Offer price đúng bảng giá công khai |
| 8 | Title/description/H1 trang tiền | ĐẠT — title trang chủ "Khôi phục tài khoản Facebook & gỡ bài viết \| Crisis Shield" |
| 9 | Internal link hub hai trụ cột | ĐẠT — khối hub theo cụm trong template bài viết |
| 10 | CTA hotline/Zalo/form | ĐẠT — CTA gọi/Zalo hiện trên mobile, form giữ luồng |
| 11 | Tracking service_group | ĐẠT — page_view/click_call/click_zalo/generate_lead kèm service_group |
| 12 | Mobile/desktop | ĐẠT — screenshot mobile 390x844 trang chủ hai trụ cột rõ, không vỡ layout |
| 13 | Không còn số liệu 1500+/85%+/200+ | ĐẠT — grep sạch |
| 14 | Không mất nội dung ngoài kế hoạch | ĐẠT — 97 bài giữ nguyên URL, chỉ thêm 5 trang |
| 15 | Deploy + kiểm live + rollback | Đẩy GitHub main tự triển khai; rollback bằng git revert commit này |

Còn lại chưa nghiệm thu được: Core Web Vitals field (PageSpeed API 429), số index Search Console mới (phiên đăng xuất), lead thật theo service_group (cần thời gian chạy live).
