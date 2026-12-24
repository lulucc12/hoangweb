import type { Metadata } from 'next';
import ServiceLanding from '@/components/ServiceLanding';
import { getServicePage } from '@/lib/service-pages';
import { createMetadata } from '@/lib/seo';

const page = getServicePage('dich-vu-go-bai-viet');

export const metadata: Metadata = createMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  keywords: page.keywords,
  image: '/dich-vu-go-bai-viet/kiem-tra-ca-mien-phi.svg',
});

export default function Page() {
  return <ServiceLanding page={page} />;
}
