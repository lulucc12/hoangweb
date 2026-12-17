import Link from 'next/link';

export default function BlogTags({ tags, label = 'Thẻ bài viết' }: { tags: string[]; label?: string }) {
  if (tags.length === 0) return null;

  return (
    <nav aria-label={label} className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Link
          key={tag}
          href={`/blog?tag=${encodeURIComponent(tag)}`}
          className="inline-flex min-h-[44px] items-center rounded-full border border-gold-500/50 bg-amber-50 px-3.5 py-2 text-sm font-bold text-primary-900 transition hover:border-gold-500 hover:bg-gold-500 hover:text-primary-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
        >
          #{tag}
        </Link>
      ))}
    </nav>
  );
}
