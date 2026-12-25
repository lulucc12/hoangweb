import type { Metadata } from 'next';
import ServiceLanding from '@/components/ServiceLanding';
import { getServicePage } from '@/lib/service-pages';
import { createMetadata } from '@/lib/seo';

const page = getServicePage('xac-minh-danh-tinh-facebook');

export const metadata: Metadata = createMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  keywords: page.keywords,
  image: '/og/services/xac-minh-danh-tinh-facebook.png',
});

export default function Page() {
  return <ServiceLanding page={page} />;
}
