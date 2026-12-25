import type { Metadata } from 'next';
import ServiceLanding from '@/components/ServiceLanding';
import { getServicePage } from '@/lib/service-pages';
import { createMetadata } from '@/lib/seo';

const page = getServicePage('facebook-dinh-chi-180-ngay');

export const metadata: Metadata = createMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  keywords: page.keywords,
  image: '/og/services/facebook-dinh-chi-180-ngay.png',
});

export default function Page() {
  return <ServiceLanding page={page} />;
}
