import Link from 'next/link';

export const PAGE_SIZE = 24;

export function parsePage(value: string | undefined, totalPages: number): number {
  const page = Number.parseInt(value ?? '1', 10);
  if (!Number.isFinite(page) || page < 1) return 1;
  return Math.min(page, Math.max(totalPages, 1));
}

export default function Pagination({
  basePath,
  page,
  totalPages,
  extraParams = {},
}: {
  basePath: string;
  page: number;
  totalPages: number;
  extraParams?: Record<string, string>;
}) {
  if (totalPages <= 1) return null;
  const hrefFor = (target: number) => {
    const params = new URLSearchParams(extraParams);
    if (target > 1) params.set('page', String(target));
    const query = params.toString();
    return query ? `${basePath}?${query}` : basePath;
  };
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const linkClass =
    'inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm font-bold text-primary-900 transition hover:border-gold-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500';
  return (
    <nav aria-label="Phân trang danh sách bài viết" className="mt-14 flex flex-wrap items-center justify-center gap-2">
      {page > 1 && (
        <Link href={hrefFor(page - 1)} rel="prev" className={linkClass}>
          ← Trước
        </Link>
      )}
      {pages.map((target) => (
        <Link
          key={target}
          href={hrefFor(target)}
          aria-current={target === page ? 'page' : undefined}
          className={
            target === page
              ? 'inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl border border-gold-500 bg-gold-500 px-4 py-2.5 text-sm font-bold text-primary-950'
              : linkClass
          }
        >
          {target}
        </Link>
      ))}
      {page < totalPages && (
        <Link href={hrefFor(page + 1)} rel="next" className={linkClass}>
          Sau →
        </Link>
      )}
    </nav>
  );
}
