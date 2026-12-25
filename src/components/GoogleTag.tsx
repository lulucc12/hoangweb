'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { GA_MEASUREMENT_ID, GTM_ID, serviceGroupForPath, trackEvent } from '@/lib/analytics';

/**
 * Google Tag Manager + Google Analytics 4, mỗi thẻ nạp đúng một lần
 * tại root layout. GA4 gửi page_view thủ công theo pathname để đúng
 * với điều hướng phía client của Next.js mà không đếm trùng lượt đầu.
 * Lưu ý vận hành: trong container GTM không đặt thêm thẻ GA4
 * Configuration/page_view cho cùng mã đo lường, tránh đếm trùng.
 */
export default function GoogleTag() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    trackEvent('page_view', { page_location: `${window.location.origin}${pathname}`, service_group: serviceGroupForPath(pathname) });
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute('href') || '';
      // Chỉ ghi loại liên hệ và đường dẫn trang; không gửi href/text
      // vì liên kết Zalo từ form có thể chứa nội dung khách nhập.
      if (href.startsWith('tel:')) {
        trackEvent('click_call', { method: 'phone', service_group: serviceGroupForPath(window.location.pathname) });
      } else if (href.includes('zalo.me')) {
        trackEvent('click_zalo', { method: 'zalo', service_group: serviceGroupForPath(window.location.pathname) });
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return (
    <>
      {/* Google Tag Manager */}
      <Script id="google-tag-manager" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      {/* Google Analytics 4 */}
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      />
      <Script id="google-analytics-config" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false });`}
      </Script>
    </>
  );
}

/** Phần noscript của GTM, đặt ngay sau thẻ mở body trong root layout. */
export function GoogleTagNoScript() {
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
