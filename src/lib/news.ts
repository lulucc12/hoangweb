import { allBlogPosts, type BlogPost } from '@/lib/blog-posts';

/**
 * Trang Tin tức bảo mật mạng xã hội.
 *
 * Bài tin/phân tích mới (lịch cập nhật 5 tiếng) khai báo trong blog-posts.ts
 * với `kind: 'tin-tuc'`, kèm `publishedAt` và `sourceLabel`/`sourceUrl` khi
 * trích nguồn chính thức. Bài như vậy tự xuất hiện tại /tin-tuc và vẫn mở
 * tại /blog/[slug] như mọi bài khác.
 *
 * Trong lúc chưa có bài tin riêng, trang dùng các bài phân tích/hướng dẫn
 * hiện có liên quan làm nền và ghi rõ nhãn để khách không nhầm là tin mới.
 */
export const newsGroups: {
  id: string;
  label: string;
  description: string;
  match: (post: BlogPost) => boolean;
}[] = [
  {
    id: 'bao-mat-mang-xa-hoi',
    label: 'Bảo mật mạng xã hội',
    description: 'Chiếm quyền tài khoản, xác thực hai yếu tố, giám sát sớm và phòng ngừa sự cố trên Facebook, TikTok.',
    match: (post) =>
      post.tags.includes('Bị hack') ||
      /bảo mật|giám sát truyền thông|an ninh mạng/i.test(`${post.title} ${post.category}`),
  },
  {
    id: 'chinh-sach-meta',
    label: 'Chính sách Meta',
    description: 'Quy định, xét duyệt và khiếu nại theo kênh chính thức của Meta: vô hiệu hóa, hạn chế quảng cáo, nội dung sai sự thật.',
    match: (post) =>
      /chính sách|quy trình|báo cáo nội dung|xác minh doanh nghiệp|luật an ninh/i.test(post.title),
  },
  {
    id: 'lua-dao',
    label: 'Lừa đảo',
    description: 'Dấu hiệu lừa đảo dịch vụ lấy lại tài khoản, nhắn tin vay tiền, đòi mật khẩu, mã xác thực và tiền cọc.',
    match: (post) => post.tags.includes('Lừa đảo mở khóa') || /lừa đảo/i.test(post.title),
  },
  {
    id: 'dinh-chi',
    label: 'Đình chỉ / khóa tài khoản',
    description: 'Đình chỉ 180 ngày, vô hiệu hóa, khóa 282/956, giấy tờ khớp và kháng nghị bị từ chối.',
    match: (post) =>
      post.tags.some((tag) => ['Đình chỉ 180 ngày', 'Vô hiệu hóa', 'Khóa 282', 'Khóa 956'].includes(tag)),
  },
  {
    id: 'fanpage-bm',
    label: 'Fanpage / BM',
    description: 'Mất quyền quản trị Fanpage, BM bị chuyển hoặc bị khóa, tài khoản quảng cáo bị hạn chế và thanh toán.',
    match: (post) => post.category === 'Fanpage & BM' || post.tags.includes('Fanpage') || post.tags.includes('BM'),
  },
  {
    id: 'gia-mao',
    label: 'Giả mạo thương hiệu',
    description: 'Tài khoản giả mạo thương hiệu, đổi tên Fanpage khi bị chiếm quyền và hồ sơ khiếu nại bảo vệ thương hiệu.',
    match: (post) => post.tags.includes('Giả mạo thương hiệu') || /giả mạo/i.test(post.title),
  },
];

/** Bài tin/phân tích mới nhất trước; bài nền giữ thứ tự hiện có. */
export function getNewsPosts(): BlogPost[] {
  const news = allBlogPosts
    .filter((post) => post.kind === 'tin-tuc')
    .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''));
  const foundation = allBlogPosts.filter(
    (post) => post.kind !== 'tin-tuc' && newsGroups.some((group) => group.match(post)),
  );
  return [...news, ...foundation];
}

export function newsKindLabel(post: BlogPost): string {
  return post.kind === 'tin-tuc' ? 'Tin tức / Phân tích' : 'Phân tích & hướng dẫn liên quan';
}
