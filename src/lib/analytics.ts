// Mã đo lường công khai của Crisis Shield (không phải bí mật).
export const GA_MEASUREMENT_ID = "G-ENJTSEYQ8R";
export const GTM_ID = "GTM-P3LZLJXB";

type AnalyticsParams = Record<string, string | number | boolean>;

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
