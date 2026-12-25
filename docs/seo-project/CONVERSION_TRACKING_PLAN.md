# CONVERSION TRACKING PLAN — CrisisShield

## Hai conversion riêng

- Conversion A — Khôi phục tài khoản Facebook (service_group = khoi-phuc-facebook)
- Conversion B — Dịch vụ gỡ bài Facebook (service_group = go-bai-viet)
- Trang chung (trang chủ, giới thiệu, liên hệ): service_group = chung; form phân loại theo lựa chọn dịch vụ của khách.

## Sự kiện GA4

| Sự kiện | Kích hoạt | Tham số |
|---|---|---|
| page_view | Mỗi lần đổi pathname | page_path, page_location, service_group |
| click_call | Bấm link tel: | method=phone, service_group, page_path |
| click_zalo | Bấm link zalo.me | method=zalo, service_group, page_path |
| generate_lead | Form gửi thành công | form_type, service_group, page_path |

Không gửi dữ liệu cá nhân (tên, SĐT, nội dung tin nhắn, query string) lên Analytics.

## KPI hàng tuần theo trụ cột

Click hotline, click Zalo, form submissions, lead đủ điều kiện (ghi tay từ Zalo/CRM), tỷ lệ chuyển đổi theo landing, landing tạo lead. Đối chiếu Search Console clicks theo cluster để tính chi phí cơ hội; chi phí tạo lead chỉ tính khi có dữ liệu quảng cáo thật.

## Việc còn thiếu

Quyền Search Console/GA4 hiện tại để đọc số mới; đánh dấu lead đủ điều kiện trong quy trình tiếp nhận; báo cáo tuần điền vào WEEKLY_SEO_REPORT.md.
