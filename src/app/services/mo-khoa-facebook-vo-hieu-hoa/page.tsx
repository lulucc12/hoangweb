import type { Metadata } from 'next';
import ServiceLanding from '@/components/ServiceLanding';
import { getServicePage } from '@/lib/service-pages';
import { createMetadata } from '@/lib/seo';

const page = getServicePage('mo-khoa-facebook-vo-hieu-hoa');

export const metadata: Metadata = createMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  keywords: page.keywords,
});

export default function Page() {
  return <ServiceLanding page={page} />;
}
