import type { Metadata } from 'next';
import ServiceLanding from '@/components/ServiceLanding';
import { getServicePage } from '@/lib/service-pages';
import { createMetadata } from '@/lib/seo';

const page = getServicePage('mat-2fa-email-so-dien-thoai');

export const metadata: Metadata = createMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  keywords: page.keywords,
  image: '/og/services/mat-2fa-email-so-dien-thoai.png',
});

export default function Page() {
  return <ServiceLanding page={page} />;
}
