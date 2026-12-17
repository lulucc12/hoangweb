import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import QuickContactCta from '@/components/QuickContactCta';
import { allBlogPosts } from '@/lib/blog-posts';

export default function BlogPage() {
  return (
    <div className="bg-neutral-50 pt-24 pb-24">
      <section className="bg-primary-900 py-20 text-white text-center">
        <h1 className="text-4xl font-bold mb-6">Kiến thức xử lý sự cố Facebook & khủng hoảng truyền thông</h1>
        <p className="max-w-2xl mx-auto px-4 text-primary-200">
          Hướng dẫn theo đúng tình huống khách hàng thường gặp: tài khoản bị đình chỉ, bị hack, mất quyền Fanpage, bị bóc phốt, review ảo và giả mạo thương hiệu.
        </p>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <QuickContactCta />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allBlogPosts.map((post) => (
            <article key={post.slug} className="bg-white rounded-2xl shadow-sm p-6 flex flex-col border border-neutral-100">
              <span className="text-xs font-semibold text-primary-800 bg-primary-50 px-3 py-1 rounded-full w-max mb-4">{post.category}</span>
              <h2 className="text-xl font-semibold mb-3 text-primary-900 hover:text-primary-800 leading-snug"><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
              <p className="text-sm text-neutral-600 flex-1 mb-6 leading-relaxed">{post.excerpt}</p>
              <p className="text-xs text-neutral-500 mb-4">{post.readTime} đọc</p>
              <Link href={`/blog/${post.slug}`} className="text-primary-800 font-semibold text-sm flex items-center gap-1">Đọc bài <ChevronRight className="w-4 h-4"/></Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
