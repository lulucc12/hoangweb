// Mã đo lường công khai của Crisis Shield (không phải bí mật).
export const GA_MEASUREMENT_ID = "G-ENJTSEYQ8R";
export const GTM_ID = "GTM-P3LZLJXB";

type AnalyticsParams = Record<string, string | number | boolean>;

export type ServiceGroup = 'khoi-phuc-facebook' | 'go-bai-viet' | 'chung';

const RECOVERY_PATHS = [
  '/services/mo-khoa-facebook-vo-hieu-hoa',
  '/services/facebook-dinh-chi-180-ngay',
  '/services/khoi-phuc-facebook-bi-hack',
  '/services/checkpoint-956-282',
  '/services/xac-minh-danh-tinh-facebook',
  '/services/mat-2fa-email-so-dien-thoai',
  '/services/chi-phi-khoi-phuc-facebook',
  '/services/mat-quyen-quan-tri-fanpage',
  '/services/mat-quyen-bm-tai-khoan-quang-cao',
];

const TAKEDOWN_PATHS = ['/dich-vu-go-bai-viet', '/services/defamation'];

/** Phân loại trụ cột dịch vụ theo đường dẫn trang, không chứa dữ liệu cá nhân. */
export function serviceGroupForPath(pathname: string): ServiceGroup {
  if (RECOVERY_PATHS.some((path) => pathname.startsWith(path))) return 'khoi-phuc-facebook';
  if (TAKEDOWN_PATHS.some((path) => pathname.startsWith(path))) return 'go-bai-viet';
  return 'chung';
}

/** Phân loại trụ cột theo lựa chọn dịch vụ trong form. */
export function serviceGroupForSelection(service: string): ServiceGroup {
  const text = service.toLowerCase();
  if (/gỡ bài|bóc phốt|nội dung vi phạm|review|bôi nhọ/.test(text)) return 'go-bai-viet';
  if (/khôi phục|mở khóa|tài khoản|facebook bị|checkpoint|danh tính|fanpage|bm/.test(text)) {
    return 'khoi-phuc-facebook';
  }
  return 'chung';
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Gửi sự kiện sang GA4. Chỉ truyền tham số không chứa dữ liệu cá nhân
 * của khách (không tên, số điện thoại, nội dung tin nhắn, query string).
 */
export function trackEvent(eventName: string, params: AnalyticsParams = {}) {
  if (typeof window === "undefined") return;
  const payload = {
    ...params,
    page_path: window.location.pathname,
  };
  if (typeof window.gtag !== "function") {
    // Hàng đợi chuẩn gtag khi thư viện chưa tải xong, tránh mất sự kiện đầu.
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
  window.gtag("event", eventName, payload);
}
