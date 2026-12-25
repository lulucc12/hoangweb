import type { Metadata } from 'next';
import ServiceLanding from '@/components/ServiceLanding';
import { getServicePage } from '@/lib/service-pages';
import { createMetadata } from '@/lib/seo';

const page = getServicePage('chi-phi-khoi-phuc-facebook');

export const metadata: Metadata = createMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  keywords: page.keywords,
  image: '/og/services/chi-phi-khoi-phuc-facebook.png',
});

export default function Page() {
  return <ServiceLanding page={page} />;
}
