// Metadata của trang này khai báo trong page.tsx qua createMetadata
// (dữ liệu tại src/lib/service-pages.ts), giữ nguyên URL /services/defamation.
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
