# INTERNAL LINK ARCHITECTURE — CrisisShield

## Nguyên tắc

- Mỗi bài viết link về đúng một landing trụ cột theo cụm của nó; không trộn hai trụ cột trong cùng khối liên kết.
- Bài trụ cột nhận inbound nhiều hơn bài vệ tinh (khắc phục tình trạng cũ: trụ cột 180 ngày 6 inbound, vệ tinh kháng nghị 27).
- Link ngữ cảnh trong thân bài + khối "Đi đúng trụ cột" cuối bài + serviceLink; related links giữ 2–4 bài cùng cụm.
- Facet ?tag=/?nhom= noindex,follow, canonical về danh sách gốc; không dùng facet làm landing.

## Sơ đồ hub

Trụ cột A: /services → landing dạng khóa. Bài 180 ngày/kháng nghị → /services/facebook-dinh-chi-180-ngay + bài trụ cột khoi-phuc-tai-khoan-facebook-bi-khoa. Bài hack → /services/khoi-phuc-facebook-bi-hack. Bài xác minh/checkpoint → /services/xac-minh-danh-tinh-facebook, /services/checkpoint-956-282. Bài mất 2FA/email/SĐT → /services/mat-2fa-email-so-dien-thoai. Bài Fanpage/BM → hai landing tương ứng. Bài chi phí → /services/chi-phi-khoi-phuc-facebook.

Trụ cột B: bài gỡ bài/giá/quy trình → /dich-vu-go-bai-viet. Bài bóc phốt/bôi nhọ/vu khống → /services/defamation. Bài review ảo/lộ thông tin → landing gỡ bài kèm ngữ cảnh phân loại.

Tin tức: link về bài hướng dẫn/landing cùng vấn đề; không link tin tức về trang dịch vụ không liên quan.

## Nghiệm thu

Crawl kiểm: 0 bài hướng dẫn thiếu serviceLink/hub link; inbound trụ cột 180 ngày và landing gỡ bài tăng so với baseline; 0 link hỏng nội bộ trong phạm vi crawl.
