'use client';

const SITE_URL = 'https://www.crisisshield.biz.vn';

export function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Crisis Shield - Khôi phục tài khoản Facebook & Dịch vụ gỡ bài viết',
    description:
      'Chuyên khôi phục tài khoản Facebook bị vô hiệu hóa, đình chỉ 180 ngày, bị hack, checkpoint 956/282, lỗi xác minh danh tính và dịch vụ gỡ bài viết vi phạm chính sách. Không yêu cầu mật khẩu hay mã xác thực, xử lý qua kênh chính thức của nền tảng. Hotline/Zalo 0877 852 153.',
    url: SITE_URL,
    telephone: '+84877852153',
    email: 'contact@crisisshield.biz.vn',
    areaServed: 'VN',
    availableLanguage: ['Vietnamese', 'English'],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+84877852153',
      contactType: 'customer service',
      availableLanguage: ['Vietnamese', 'English'],
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Thái Nguyên',
      addressRegion: 'Thái Nguyên',
      addressCountry: 'VN',
    },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function ServiceSchema() {
  const provider = {
    '@type': 'LocalBusiness',
    name: 'Crisis Shield',
    url: SITE_URL,
    telephone: '+84877852153',
  };
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Khôi phục tài khoản Facebook và gỡ bài viết vi phạm',
    provider,
    areaServed: 'VN',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Hai nhóm dịch vụ Crisis Shield',
      itemListElement: [
        {
          '@type': 'OfferCatalog',
          name: 'Khôi phục tài khoản Facebook',
          itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mở khóa Facebook bị vô hiệu hóa', url: `${SITE_URL}/services/mo-khoa-facebook-vo-hieu-hoa` } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mở khóa Facebook bị đình chỉ 180 ngày', url: `${SITE_URL}/services/facebook-dinh-chi-180-ngay` } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Khôi phục Facebook bị hack', url: `${SITE_URL}/services/khoi-phuc-facebook-bi-hack` } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Xử lý checkpoint 956, 282 Facebook', url: `${SITE_URL}/services/checkpoint-956-282` } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Hỗ trợ xác minh danh tính Facebook', url: `${SITE_URL}/services/xac-minh-danh-tinh-facebook` } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Khôi phục Facebook mất 2FA, email, số điện thoại', url: `${SITE_URL}/services/mat-2fa-email-so-dien-thoai` } },
          ],
        },
        {
          '@type': 'OfferCatalog',
          name: 'Dịch vụ gỡ bài viết',
          itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Dịch vụ gỡ bài viết Facebook, TikTok, YouTube, Google', url: `${SITE_URL}/dich-vu-go-bai-viet` } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Gỡ bài bóc phốt, bôi nhọ sai sự thật', url: `${SITE_URL}/services/defamation` } },
          ],
        },
      ],
    },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default function JsonLd() {
  return (
    <>
      <LocalBusinessSchema />
      <ServiceSchema />
      <OrganizationSchema />
    </>
  );
}

export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Crisis Shield',
    url: SITE_URL,
    logo: `${SITE_URL}/brand-logo.png`,
    founder: { '@type': 'Person', name: 'Hoàng Nguyễn' },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+84877852153',
        contactType: 'customer service',
        areaServed: 'VN',
        availableLanguage: ['Vietnamese', 'English'],
      },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Đồng Tiến, Phú Lạc',
      addressLocality: 'Đại Từ',
      addressRegion: 'Thái Nguyên',
      addressCountry: 'VN',
    },
    sameAs: [
      'https://www.facebook.com/hoangdvfb24',
      'https://t.me/CrisisShieldVN',
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
