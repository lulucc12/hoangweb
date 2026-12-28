export type BlogSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  category: string;
  /** 'tin-tuc' = bài tin/phân tích mới, hiện tại /tin-tuc. Bỏ trống = bài hướng dẫn. */
  kind?: 'tin-tuc' | 'huong-dan';
  /** Ngày giờ đăng thật, ISO 8601 kèm múi giờ Việt Nam. Bài cũ chỉ có ngày thì giờ để 00:00 và giao diện chỉ hiện ngày. */
  publishedAt: string;
  /** Ngày giờ cập nhật thật nếu bài đã sửa sau đăng; bỏ trống = chưa cập nhật. */
  updatedAt?: string;
  /** Tên nguồn chính thức của bài tin, nếu có. */
  sourceLabel?: string;
  sourceUrl?: string;
  readTime: string;
  image: string;
  keywords: string[];
  tags: string[];
  intro: string[];
  sections: BlogSection[];
  related: string[];
  serviceLink?: {
    href: string;
    label: string;
  };
};

export const blogPosts: BlogPost[] = [

  {
    slug: 'phim-ngan-ai-facebook-tiktok-link-xem-tron-bo-chiem-tai-khoan-quang-ninh',
    kind: 'tin-tuc',
    publishedAt: '2026-12-28T18:05:00+07:00',
    sourceLabel: 'Gia đình Online, bài “Cảnh báo bẫy lừa đảo từ trào lưu xem phim ngắn AI trên Facebook, Tiktok” đăng ngày 28/12/2026 lúc 06:30, dẫn cảnh báo của Phòng Cảnh sát hình sự Công an TP Quảng Ninh: các đoạn phim ngắn tạo bằng AI được đăng để thu hút lượt xem, rồi chèn link lạ vào bình luận hoặc bài viết với lời mời xem trọn bộ, xem tập tiếp theo, xem bản đầy đủ không quảng cáo; link có thể dẫn tới website giả mạo hoặc chứa mã độc, khiến người dùng lộ đăng nhập, bị chiếm Facebook, Zalo, thu thập ảnh, danh bạ, thông tin cá nhân',
    sourceUrl: 'https://giadinhonline.vn/canh-bay-lua-dao-tu-trao-luu-xem-phim-ngan-ai-tren-facebook-tiktok-d215234.html',
    title: 'Phim ngắn AI trên Facebook, TikTok và link “xem trọn bộ” trong bình luận: công an Quảng Ninh cảnh báo bẫy chiếm tài khoản, thu thập ảnh và danh bạ',
    description: 'Ngày 28/12/2026, Gia đình Online đăng cảnh báo của Phòng Cảnh sát hình sự Công an TP Quảng Ninh về trào lưu phim ngắn AI trên Facebook, TikTok: đoạn phim kịch tính chỉ là mồi, link “xem trọn bộ tại đây”, “xem tập tiếp theo”, “xem bản đầy đủ không quảng cáo” chèn trong bình luận hoặc bài viết mới là điểm nguy hiểm, có thể dẫn tới website giả mạo hoặc mã độc. Người dùng đăng nhập, tải ứng dụng không rõ nguồn gốc hoặc cấp quyền bất thường có thể bị chiếm Facebook, Zalo, lộ ảnh, danh bạ, rồi bị dùng chính tài khoản đó nhắn vay tiền người thân hoặc cắt ghép ảnh cá nhân để đe dọa, tống tiền. Crisis Shield phân tích riêng vì sao phần bình luận là nơi niềm tin bị vay mượn, và việc cần làm khi đã bấm link hoặc đã đăng nhập.',
    excerpt: 'Đoạn phim ngắn không lấy được tài khoản của bạn. Câu “xem trọn bộ tại đây” nằm trong bình luận mới làm việc đó, khi bạn tự đăng nhập vào một trang giả hoặc tự cấp quyền cho một ứng dụng lạ.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/phim-ngan-ai-facebook-tiktok-link-xem-tron-bo-chiem-tai-khoan-quang-ninh.svg',
    keywords: ['phim ngắn ai facebook tiktok link xem trọn bộ lừa đảo', 'bấm link xem tập tiếp theo bị chiếm tài khoản facebook', 'công an quảng ninh cảnh báo phim ngắn ai', 'tải ứng dụng xem phim ngắn cấp quyền danh bạ nguy hiểm', 'facebook bị chiếm nhắn vay tiền người thân xử lý'],
    tags: ['Lừa đảo', 'Bị hack', 'Fanpage', 'Quyền riêng tư'],
    intro: [
      'Ngày 28/12/2026 lúc 06:30, Gia đình Online đăng bài “Cảnh báo bẫy lừa đảo từ trào lưu xem phim ngắn AI trên Facebook, Tiktok”, dẫn cảnh báo của Phòng Cảnh sát hình sự Công an TP Quảng Ninh. Theo bài báo, các bộ phim ngắn tạo dựng bằng trí tuệ nhân tạo với tình tiết kịch tính, hình ảnh bắt mắt đang xuất hiện ngày càng phổ biến trên Facebook, TikTok, và trào lưu này đang bị lợi dụng để lừa đảo, đánh cắp thông tin cá nhân, chiếm đoạt tài khoản mạng xã hội và tài sản của người dùng.',
      'Điểm đáng chú ý của cảnh báo không nằm ở bản thân đoạn phim, mà ở bước tiếp theo: link lạ được chèn vào phần bình luận hoặc bài viết kèm lời mời xem trọn bộ, xem tập tiếp theo, xem bản đầy đủ không quảng cáo. Bài viết dưới đây ghi lại đúng cảnh báo đã công bố, rồi tách riêng phân tích của Crisis Shield: vì sao một link nằm dưới một video đang hot lại được tin hơn một tin nhắn lạ, vì sao trẻ em và người cao tuổi là nhóm cảnh báo nhắc riêng, và người đã bấm link, đã đăng nhập hoặc đã cài ứng dụng cần xử lý theo thứ tự nào.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố ngày 28/12/2026: từ đoạn phim ngắn tới chiếm tài khoản',
        bullets: [
          'Theo Gia đình Online, đối tượng đăng các đoạn phim ngắn AI có nội dung hấp dẫn để thu hút lượng lớn lượt xem, tương tác, lợi dụng tâm lý tò mò, thích khám phá nội dung mới lạ của người dùng.',
          'Sau đó, đối tượng chèn đường link lạ vào phần bình luận hoặc bài viết, kèm nội dung như “Xem trọn bộ tại đây”, “Bấm vào để xem tập tiếp theo”, “Xem bản đầy đủ không quảng cáo”. Thực chất, đây có thể là đường dẫn tới website giả mạo hoặc chứa mã độc.',
          'Khi người dùng truy cập, đăng nhập tài khoản, tải ứng dụng không rõ nguồn gốc hoặc cấp các quyền truy cập bất thường, thiết bị và dữ liệu cá nhân có nguy cơ bị xâm phạm. Từ đó đối tượng có thể chiếm quyền kiểm soát tài khoản Facebook, Zalo, thu thập hình ảnh, danh bạ, thông tin cá nhân để tiếp tục lừa đảo.',
          'Tài khoản bị chiếm đoạt có thể bị dùng để nhắn tin vay tiền người thân, bạn bè; giả danh chính chủ để lừa chuyển khoản; hoặc dùng hình ảnh cá nhân cắt ghép, tạo dựng nội dung giả mạo nhằm đe dọa, tống tiền.',
          'Nghiêm trọng hơn, nếu người dùng lộ thông tin đăng nhập, mã xác thực hoặc cài phần mềm độc hại có khả năng kiểm soát thiết bị, đối tượng có thể lợi dụng để thực hiện giao dịch trái phép, gây thiệt hại về tài sản.',
        ],
        paragraphs: [
          'Cảnh báo được đăng ngày 28/12/2026 là cảnh báo phòng ngừa về một thủ đoạn đang xuất hiện; bài báo không công bố số vụ, số nạn nhân hay số tiền thiệt hại cụ thể gắn với phim ngắn AI, và bài viết này không suy ra quy mô thiệt hại từ cảnh báo đó.',
        ],
      },
      {
        heading: 'Khuyến cáo đã công bố của Phòng Cảnh sát hình sự Công an TP Quảng Ninh',
        bullets: [
          'Tuyệt đối không nhấn vào đường link lạ gắn trong bình luận, tin nhắn hoặc bài đăng với lời mời xem phim trọn bộ, nhận quà, tải ứng dụng không rõ nguồn gốc.',
          'Không cung cấp mật khẩu, mã OTP, thông tin tài khoản ngân hàng, hình ảnh giấy tờ tùy thân cho bất kỳ cá nhân, tổ chức không xác định nào; không tùy tiện cấp quyền truy cập danh bạ, tin nhắn, dữ liệu cá nhân cho ứng dụng không đáng tin cậy.',
          'Sử dụng mật khẩu mạnh, bật xác thực hai yếu tố cho các tài khoản mạng xã hội và thường xuyên kiểm tra thiết bị, phiên đăng nhập để kịp thời phát hiện hoạt động bất thường.',
          'Hướng dẫn trẻ em, người cao tuổi và các thành viên trong gia đình nhận biết đường link giả mạo, không truy cập nội dung không rõ nguồn gốc và không làm theo yêu cầu của người lạ trên mạng xã hội.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: phần bình luận là nơi niềm tin bị vay mượn',
        paragraphs: [
          'Thủ đoạn này hoạt động vì nó tách mồi câu khỏi cái bẫy. Đoạn phim ngắn nằm trên Facebook, TikTok thật, trong ứng dụng thật, với lượt xem và bình luận thật của người dùng thật; người xem vì thế mặc định cả khu vực xung quanh đoạn phim cũng thuộc về nền tảng. Nhưng link trong bình luận không phải nội dung của nền tảng: bất kỳ tài khoản nào cũng bình luận được, kể cả tài khoản mới lập chỉ để rải link dưới các video đang hot, và link đó có thể xuất hiện dưới một video hoàn toàn không liên quan tới đối tượng. Người xem kiểm chứng đoạn phim bằng cảm giác “đang ở trong Facebook”, trong khi thứ cần kiểm chứng là đích đến của link, một trang hoàn toàn nằm ngoài Facebook. Quy tắc thực tế rút ra là: độ tin cậy của nơi bạn đang đứng không chuyển sang nơi link dẫn tới. Trước khi đăng nhập ở bất kỳ trang nào mở ra từ bình luận, hãy tự hỏi vì sao xem tiếp một đoạn phim lại cần mật khẩu Facebook, Zalo của bạn, trong khi chính ứng dụng bạn đang dùng không yêu cầu đăng nhập lại.',
          'Mắt xích thứ hai là khoảng trống tò mò mà phim ngắn cố tình tạo ra. Phim ngắn nhiều tập thường cắt đúng đoạn cao trào, và lời mời “xem tập tiếp theo”, “xem bản đầy đủ không quảng cáo” đến đúng lúc người xem đang muốn biết kết cục nhất, đồng thời hứa hẹn bỏ qua phiền toái quảng cáo. Ở trạng thái đó, một màn hình đăng nhập hay một yêu cầu cài ứng dụng, cấp quyền danh bạ, ảnh, thông báo rất dễ bị bấm qua như một thủ tục nhỏ. Nhưng quyền truy cập danh bạ và thư viện ảnh không phải thủ tục xem phim: đó chính là nguyên liệu cho vòng lừa đảo tiếp theo mà cảnh báo đã nêu, từ nhắn vay tiền đúng tên người thân trong danh bạ tới cắt ghép ảnh cá nhân để đe dọa, tống tiền. Một ứng dụng xem phim xin quyền danh bạ, tin nhắn là dấu hiệu dừng lại, không phải điều kiện để xem tiếp.',
          'Mắt xích thứ ba là người bị hại tiếp theo không phải người bấm link. Khi tài khoản Facebook, Zalo bị chiếm, đối tượng thừa hưởng toàn bộ uy tín sẵn có của chủ tài khoản: bạn bè, người thân nhận tin nhắn vay tiền từ đúng tài khoản quen, đúng ảnh đại diện, đúng cách xưng hô lấy từ lịch sử trò chuyện. Cảnh báo của công an Quảng Ninh nhắc riêng trẻ em và người cao tuổi cũng vì lý do này: đây là nhóm xem phim ngắn nhiều, ít thói quen kiểm tra đích đến của link, và khi tài khoản của ông bà, cha mẹ bị chiếm, tin nhắn vay tiền gửi cho con cháu có sức thuyết phục cao nhất. Việc hướng dẫn trong gia đình vì vậy nên cụ thể thành một câu dễ nhớ: xem phim thì xem trong ứng dụng, link trong bình luận bảo đăng nhập lại hoặc cài thêm ứng dụng thì dừng, gọi người nhà kiểm tra trước.',
          'Với chủ Fanpage, kênh TikTok đăng phim ngắn thật: phần bình luận dưới video của bạn có thể bị tài khoản lạ rải link xem trọn bộ giả, và người xem mất tài khoản sẽ quay lại trách kênh của bạn. Hãy ghim bình luận chính thức nêu rõ kênh không đăng link xem phim ngoài nền tảng, bật bộ lọc từ khóa chứa link lạ, ẩn hoặc xóa bình luận rải link, báo cáo tài khoản rải link theo hạng mục lừa đảo và lưu ảnh chụp kèm đường link hồ sơ. Việc này không ngăn được mọi tài khoản mới, nhưng cắt được con đường mà người xem tin rằng link đó do kênh đăng.',
        ],
      },
      {
        heading: 'Đã bấm link, đã đăng nhập hoặc đã cài ứng dụng thì làm gì ngay?',
        bullets: [
          'Nếu mới bấm link nhưng chưa nhập mật khẩu, chưa cài ứng dụng, chưa cấp quyền: đóng trang đó, không quay lại, và kiểm tra nhanh phiên đăng nhập của Facebook, Zalo xem có thiết bị lạ không. Chỉ bấm xem một trang không tự nó lấy được mật khẩu của bạn; rủi ro bắt đầu khi bạn nhập thông tin, tải file hoặc cấp quyền.',
          'Nếu đã nhập mật khẩu hoặc mã OTP vào trang mở ra từ link: đổi mật khẩu ngay trên ứng dụng chính thức bằng thiết bị sạch, đăng xuất mọi phiên lạ, bật xác thực hai yếu tố, kiểm tra email, số điện thoại khôi phục có bị thay đổi không. Đổi cả mật khẩu email nếu dùng chung một mật khẩu, vì email là chìa khóa đặt lại mọi tài khoản khác.',
          'Nếu đã cài ứng dụng không rõ nguồn gốc hoặc đã cấp quyền danh bạ, ảnh, tin nhắn: gỡ ứng dụng đó, thu hồi quyền đã cấp trong cài đặt điện thoại, kiểm tra ứng dụng ngân hàng và đổi mật khẩu, mã PIN nếu từng nhập thông tin ngân hàng sau khi cài. Liên hệ ngân hàng ngay nếu thấy giao dịch lạ, đúng tinh thần cảnh báo về giao dịch trái phép khi thiết bị bị phần mềm độc hại kiểm soát.',
          'Báo cho người thân, bạn bè qua kênh khác rằng tài khoản của bạn có thể đã bị chiếm và mọi tin nhắn vay tiền, nhờ chuyển khoản trong thời gian này cần gọi điện xác minh trực tiếp. Bước này chặn được thiệt hại lớn nhất, vì nạn nhân tiếp theo thường là người thân tin vào tài khoản của bạn.',
          'Giữ bằng chứng trước khi xóa: chụp màn hình bài đăng, bình luận chứa link, đường link hồ sơ tài khoản rải link, trang đăng nhập giả và ứng dụng đã cài. Nếu đã mất tiền hoặc bị đe dọa bằng ảnh cắt ghép, mang bộ bằng chứng này trình báo cơ quan công an nơi cư trú; không chuyển thêm tiền cho đối tượng đe dọa, vì trả tiền không bảo đảm nội dung bị xóa.',
        ],
      },
      {
        heading: 'Giới hạn cần nhớ',
        paragraphs: [
          'Cảnh báo đăng ngày 28/12/2026 của Phòng Cảnh sát hình sự Công an TP Quảng Ninh, qua Gia đình Online, là khuyến cáo phòng ngừa: cảnh báo không nêu số vụ, không nêu tên một Fanpage, kênh TikTok hay ứng dụng cụ thể nào, và không khẳng định mọi phim ngắn AI hay mọi link xem phim đều là lừa đảo. Nhiều kênh phim ngắn hoạt động bình thường ngay trong nền tảng; điểm phân biệt nằm ở việc link trong bình luận kéo bạn ra ngoài ứng dụng, đòi đăng nhập lại, cài ứng dụng lạ hoặc cấp quyền không liên quan tới việc xem phim.',
          'Crisis Shield không gỡ được mọi link lừa đảo trên internet và không thay ngân hàng hay cơ quan công an thu hồi tiền đã chuyển. Phần việc của Crisis Shield là kiểm tra miễn phí tình trạng tài khoản Facebook bị chiếm quyền, Fanpage bị rải link, giả mạo, xử lý qua kênh chính thức của nền tảng kèm bằng chứng, báo giá rõ ràng trước khi bắt đầu; Crisis Shield không yêu cầu mật khẩu hay mã OTP qua tin nhắn và không hứa khôi phục được mọi tài khoản trong mọi trường hợp.',
        ],
      },
    ],
    related: ['facebook-bi-hack-nhan-tin-vay-tien-ban-be', 'facebook-bi-hack-bat-xac-thuc-hai-yeu-to', 'bi-dang-anh-nhay-cam-rieng-tu-khong-dong-y-go-khan-cap-facebook-tiktok'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, chiếm quyền' },
  },

  {
    slug: 'phong-tro-ao-facebook-zalo-lua-tien-coc-hai-phong-hai-vu-an',
    kind: 'tin-tuc',
    publishedAt: '2026-12-28T13:05:00+07:00',
    sourceLabel: 'Báo Văn Hóa, bài “Cảnh giác bẫy phòng trọ ảo trên mạng xã hội, mất tiền cọc” đăng ngày 28/12/2026 lúc 08:40: tại Hải Phòng, các đối tượng lập tài khoản ảo trên Facebook, Zalo, đăng ảnh phòng đẹp tải trên mạng, rao giá rẻ, kéo người thuê sang Zalo rồi thúc chuyển tiền cọc giữ chỗ và chặn liên lạc. Bài báo nêu hai vụ đã xét xử tại Tòa án Nhân dân khu vực 3 - Hải Phòng: một vụ lừa 17 người, chiếm đoạt 15,4 triệu đồng trong quý 1/2026, bị tuyên 12 tháng tù ngày 12/08/2026; một vụ chiếm đoạt 23,85 triệu đồng của 4 nạn nhân từ cuối năm 2025 đến giữa năm 2026, bị tuyên 12 tháng tù ngày 26/11/2026',
    sourceUrl: 'https://baovanhoa.vn/canh-giac-bay-lua-tien-coc-tu-nhung-phong-tro-ao-gia-re-tren-mang-xa-hoi.html',
    title: '“Phòng trọ ảo” trên Facebook, Zalo ở Hải Phòng: ảnh đẹp tải trên mạng, giá 1,8 triệu đồng, thúc cọc 1 triệu giữ chỗ rồi đổi tên tài khoản — hai vụ đã tuyên án 12 tháng tù',
    description: 'Ngày 28/12/2026, Báo Văn Hóa đăng bài cảnh giác bẫy “phòng trọ ảo” trên mạng xã hội tại Hải Phòng, nêu hai vụ lừa tiền cọc đã bị Tòa án Nhân dân khu vực 3 - Hải Phòng xét xử: một đối tượng lập nhiều tài khoản ảo, dùng tên giả rao phòng 1,8 triệu đồng/tháng trong nhóm sinh viên, kéo người thuê sang Zalo, thúc chuyển 1 triệu đồng cọc giữ chỗ rồi chặn liên lạc, bị bóc phốt thì đổi tên tài khoản để lừa tiếp, tổng cộng lừa 17 người với 15,4 triệu đồng; vụ thứ hai dùng ảnh nhà đẹp trên mạng, giảm giá nếu thanh toán trước, chiếm đoạt 23,85 triệu đồng của 4 nạn nhân. Crisis Shield phân tích riêng vì sao số tiền cọc nhỏ lại là điểm yếu của người thuê, và vì sao kiểm chứng phải nằm ngoài cuộc trò chuyện với người rao tin.',
    excerpt: 'Mốc nguy hiểm không phải lúc xem ảnh phòng. Nó là câu “chuyển cọc ngay kẻo người khác thuê mất”, kèm yêu cầu rời nhóm Facebook sang Zalo riêng — nơi không còn người ngoài nhìn thấy cuộc trao đổi.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/phong-tro-ao-facebook-zalo-lua-tien-coc-hai-phong-hai-vu-an.svg',
    keywords: ['phòng trọ ảo facebook zalo lừa tiền cọc', 'thuê phòng trọ online bị lừa tiền cọc giữ chỗ', 'rao cho thuê phòng giá rẻ facebook lừa đảo hải phòng', 'chuyển tiền cọc thuê nhà rồi bị chặn liên lạc phải làm gì', 'gỡ tài khoản rao thuê phòng giả mạo facebook'],
    tags: ['Lừa đảo', 'Giả mạo thương hiệu', 'Fanpage', 'Quyền riêng tư'],
    intro: [
      'Ngày 28/12/2026 lúc 08:40, Báo Văn Hóa đăng bài “Cảnh giác bẫy phòng trọ ảo trên mạng xã hội, mất tiền cọc”, ghi nhận tại Hải Phòng nhiều đối tượng dựng “phòng trọ ảo” trên Facebook, Zalo để nhắm vào sinh viên, người lao động từ nơi khác đến tìm phòng gần trường học, nơi làm việc với chi phí tiết kiệm. Chỉ bằng vài bức ảnh đẹp tải trên mạng cùng lời mời chào hấp dẫn, đối tượng thúc ép người thuê chuyển tiền đặt cọc giữ chỗ rồi lập tức cắt đứt liên lạc.',
      'Khác với một cảnh báo phòng ngừa chung, bài báo ngày 28/12/2026 nêu hai vụ cụ thể đã bị đưa ra xét xử, với số nạn nhân, số tiền chiếm đoạt và mức án rõ ràng. Bài viết dưới đây ghi lại đúng thông tin đã công bố, rồi tách riêng phân tích của Crisis Shield: vì sao khoản cọc “chỉ 1 triệu” khiến người thuê hạ cảnh giác, vì sao việc bị kéo từ nhóm công khai sang Zalo riêng làm mất lớp kiểm chứng của cộng đồng, và người đã chuyển tiền cần giữ bằng chứng gì trước khi tài khoản đổi tên hoặc biến mất.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố ngày 28/12/2026: hai vụ phòng trọ ảo đã xét xử tại Hải Phòng',
        bullets: [
          'Vụ thứ nhất: theo Báo Văn Hóa, tại phường Gia Viên, cơ quan công an làm rõ hành vi của một đối tượng lập nhiều tài khoản ảo, chuyên rao cho thuê phòng trọ “ma” trong các nhóm sinh viên. Cuối tháng 3/2026, đối tượng dùng tên giả đăng tin cho thuê phòng tại một địa chỉ cụ thể ở Hải Phòng với giá chỉ 1,8 triệu đồng/tháng.',
          'Khi có người liên hệ, đối tượng kéo sang Zalo trò chuyện rồi hối thúc chuyển 1 triệu đồng tiền cọc giữ chỗ; tiền vừa vào tài khoản thì lập tức chặn liên lạc. Bị nạn nhân đăng bài bóc phốt, đối tượng đổi tên tài khoản để tiếp tục lừa, chiếm đoạt thêm tiền của một sinh viên khác vào ngày 01/04/2026.',
          'Tổng cộng trong quý 1/2026, đối tượng này lừa 17 người với số tiền 15,4 triệu đồng và nhận bản án 12 tháng tù ngày 12/08/2026 của Tòa án Nhân dân khu vực 3 - Hải Phòng.',
          'Vụ thứ hai nhắm vào phân khúc căn hộ, homestay: đối tượng dùng tài khoản ẩn danh tiếp cận khách, lấy ảnh nhà đẹp trên mạng gửi qua Zalo để tạo vỏ bọc uy tín, tung chiêu giảm giá nếu thanh toán trước hoặc đòi thêm phí bảo quản tài sản. Từ cuối năm 2025 đến giữa năm 2026, đối tượng chiếm đoạt 23,85 triệu đồng của 4 nạn nhân và bị Tòa án Nhân dân khu vực 3 - Hải Phòng tuyên phạt 12 tháng tù về tội lừa đảo chiếm đoạt tài sản ngày 26/11/2026.',
          'Theo thẩm phán được bài báo trích dẫn, điểm chung của các vụ án này là đối tượng khai thác sự thiếu cảnh giác và tâm lý sợ mất cơ hội thuê phòng tốt của nạn nhân; người dân được nhắc tuyệt đối không chuyển tiền chỉ dựa trên lời hứa hẹn hay hình ảnh ảo trên không gian mạng.',
        ],
        paragraphs: [
          'Hai vụ việc trên là vụ án đã xét xử với bản án cụ thể, không phải ước tính thiệt hại toàn thành phố. Bài báo ngày 28/12/2026 cũng nêu trong năm 2026 Tòa án Nhân dân hai cấp thành phố Hải Phòng đã giải quyết 3.051/3.066 vụ án hình sự, nhưng con số đó là tổng số vụ án hình sự nói chung, không phải số vụ lừa đảo phòng trọ; bài viết này không dùng con số đó để suy ra quy mô của thủ đoạn phòng trọ ảo.',
        ],
      },
      {
        heading: 'Dấu hiệu nhận diện và khuyến cáo đã công bố',
        bullets: [
          'Phòng giá rẻ bất thường so với mặt bằng khu vực; ảnh minh họa đẹp nhưng xuất hiện ở nhiều địa chỉ khác nhau khi tra cứu ngược.',
          'Tài khoản đăng tin thiếu minh bạch, mới lập, ít lịch sử, hoặc thường xuyên đổi số điện thoại, đổi tên sau khi bị phản ánh.',
          'Đòn tâm lý hối thúc “chuyển khoản ngay kẻo người khác thuê mất”, giảm giá nếu thanh toán trước, hoặc phát sinh thêm phí bảo quản tài sản, phí giữ chỗ ngoài thỏa thuận ban đầu.',
          'Người thuê cần đến tận nơi kiểm tra thực tế và gặp trực tiếp chủ nhà, hoặc xác minh kỹ giấy ủy quyền nếu người cho thuê không phải chủ nhà. Trước khi giao tiền, cần có văn bản đặt cọc rõ ràng ghi đủ thông tin người nhận, địa chỉ, số tiền, thời hạn và điều kiện hoàn trả; chưa kiểm chứng được tính xác thực thì tốt nhất dừng giao dịch.',
          'Nếu đã trở thành nạn nhân: nhanh chóng lưu lại toàn bộ bằng chứng gồm tin nhắn, bài đăng, đường dẫn tài khoản, hóa đơn chuyển tiền, số tài khoản ngân hàng của đối tượng, đồng thời báo ngay cho ngân hàng và cơ quan công an để được hỗ trợ xử lý.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: vì sao cọc nhỏ và Zalo riêng là hai mắt xích quyết định',
        paragraphs: [
          'Mắt xích thứ nhất là kích thước khoản tiền. Một khoản cọc 1 triệu đồng nằm dưới ngưỡng khiến nhiều người thuê sẵn sàng “thử một lần” để giữ phòng giá rẻ, nhất là sinh viên mới đến thành phố, chưa có mạng lưới người quen tại chỗ. Nhưng với đối tượng, chính số tiền nhỏ mới là mô hình: vụ thứ nhất lừa 17 người trong một quý để thu 15,4 triệu đồng, tức mỗi nạn nhân mất một khoản đủ nhỏ để nhiều người ngại trình báo, ngại theo đuổi, trong khi đối tượng chỉ cần đổi tên tài khoản sau mỗi lần bị bóc phốt là tiếp tục được. Người thuê vì vậy không nên đo rủi ro bằng số tiền cọc, mà bằng khả năng kiểm chứng người nhận: cọc nhỏ cho một người không xác minh được danh tính vẫn là tiền chuyển vào tài khoản cá nhân không rõ chủ, rất khó thu hồi.',
          'Mắt xích thứ hai là việc rời khỏi không gian công khai. Tin rao nằm trong nhóm sinh viên, nơi người khác có thể bình luận cảnh báo, nhưng cuộc thương lượng bị kéo sang Zalo riêng, nơi chỉ còn hai người và không ai nhìn thấy lời thúc giục. Khi nạn nhân quay lại nhóm bóc phốt, đối tượng đã đổi tên tài khoản, và bài cảnh báo gắn với một cái tên không còn tồn tại. Cách tự vệ tương ứng là giữ kiểm chứng ở ngoài cuộc trò chuyện: tự đến địa chỉ phòng theo địa chỉ đã rao mà không cần người rao dẫn đường, hỏi người dân, bảo vệ, chủ nhà xung quanh xem phòng có thật cho thuê không, tra ngược ảnh phòng để xem ảnh có xuất hiện ở địa chỉ khác không, và đối chiếu tên chủ tài khoản nhận cọc với tên người cho thuê trong văn bản đặt cọc. Bốn kiểm tra này không cần đối tượng hợp tác, nên đối tượng không thể dựng sẵn đáp án.',
          'Mắt xích thứ ba là địa chỉ thật bị dùng làm mồi. Trong vụ thứ nhất, tin rao gắn với một địa chỉ cụ thể, điều khiến người thuê tin phòng tồn tại. Nhưng địa chỉ tồn tại không chứng minh người rao có quyền cho thuê địa chỉ đó. Đây là điểm phân biệt quan trọng với nhiều thủ đoạn giả mạo khác: bằng chứng “có thật” mà đối tượng đưa ra — ảnh phòng thật, địa chỉ thật, thậm chí ảnh nhà đẹp thật của người khác — chỉ chứng minh vật được rao tồn tại ở đâu đó, không chứng minh người đang nhắn tin với bạn là chủ của nó. Quyền cho thuê mới là thứ cần kiểm chứng, bằng gặp trực tiếp tại phòng, giấy tờ nhà hoặc ủy quyền, và văn bản đặt cọc ghi rõ người nhận.',
          'Với chủ nhà, chủ homestay, quản lý tòa nhà thật: ảnh phòng của bạn có thể đang bị lấy để rao lừa ở nơi khác, và nạn nhân mất tiền sẽ tìm đến địa chỉ thật của bạn. Nếu phát hiện tin rao dùng ảnh, địa chỉ của mình, hãy chụp màn hình kèm đường link tài khoản, đăng cảnh báo trên kênh chính thức của mình, báo cáo tài khoản, bài đăng theo hạng mục lừa đảo, giả mạo và lưu hồ sơ. Việc gỡ một tài khoản rao giả không bảo đảm đối tượng không lập tài khoản mới, nhưng cảnh báo công khai trên kênh chính thức giúp người thuê kiểm chứng được đâu là đầu mối thật trước khi chuyển cọc.',
        ],
      },
      {
        heading: 'Đã chuyển tiền cọc rồi thì làm gì ngay?',
        bullets: [
          'Dừng mọi khoản chuyển tiếp theo, kể cả khi đối tượng nói cần thêm phí bảo quản tài sản, phí xác nhận hoặc khoản cuối để giữ phòng. Liên hệ ngay ngân hàng của bạn, cung cấp thời gian, số tiền, số tài khoản nhận và đề nghị hỗ trợ tra soát theo quy định; việc liên hệ sớm quan trọng hơn việc tranh luận thêm với đối tượng.',
          'Giữ bằng chứng trước khi tài khoản đổi tên hoặc biến mất: chụp màn hình bài đăng kèm tên nhóm và đường link tài khoản, toàn bộ tin nhắn Facebook, Zalo, số điện thoại, số tài khoản ngân hàng nhận tiền, biên lai chuyển khoản. Chụp kèm đường link hồ sơ, không chỉ chụp nội dung chat, vì tên hiển thị có thể thay đổi như trong vụ việc đã công bố.',
          'Trình báo cơ quan công an nơi bạn cư trú hoặc nơi xảy ra việc chuyển tiền, mang theo bộ bằng chứng trên. Số tiền nhỏ không có nghĩa là không trình báo được: chính nhiều nạn nhân cùng trình báo mới giúp cơ quan chức năng nối các vụ việc của cùng một đối tượng, như vụ 17 người trong một quý đã được làm rõ.',
          'Đăng cảnh báo trong nhóm nơi bạn thấy tin rao, ghi rõ số tài khoản ngân hàng, số điện thoại đã dùng để nhận cọc — đây là thông tin khó đổi hơn tên tài khoản — nhưng không đăng thông tin cá nhân của người khác khi chưa chắc chắn, tránh biến cảnh báo thành bóc phốt sai người.',
          'Báo cáo tài khoản, bài đăng trên Facebook, Zalo theo hạng mục lừa đảo. Nếu bạn là chủ nhà bị lấy ảnh, địa chỉ để rao giả, chuẩn bị giấy tờ chứng minh quyền sở hữu, quản lý nhà và ảnh gốc để hồ sơ báo cáo có căn cứ.',
        ],
      },
      {
        heading: 'Giới hạn cần nhớ',
        paragraphs: [
          'Bài báo ngày 28/12/2026 của Báo Văn Hóa nêu hai vụ án đã xét xử tại Hải Phòng với số nạn nhân và số tiền cụ thể của từng vụ; bài báo không công bố tổng số vụ phòng trọ ảo trên cả nước và bài viết này không suy rộng hai vụ việc thành thống kê toàn quốc. Mức án 12 tháng tù là bản án của hai vụ cụ thể, không phải khung hình phạt áp dụng cho mọi trường hợp.',
          'Crisis Shield không môi giới thuê nhà và không xác minh được mọi tin rao phòng trên mạng xã hội. Phần việc của Crisis Shield nằm ở phía nền tảng: kiểm tra miễn phí hồ sơ tài khoản, Fanpage rao thuê giả mạo ảnh, địa chỉ, thương hiệu của chủ nhà, doanh nghiệp, xử lý qua kênh báo cáo chính thức kèm bằng chứng và báo giá rõ ràng trước khi bắt đầu; Crisis Shield không yêu cầu mật khẩu hay mã OTP qua tin nhắn và không hứa gỡ được mọi tài khoản trong mọi trường hợp, cũng không thay ngân hàng hay cơ quan công an thu hồi tiền cọc đã chuyển.',
        ],
      },
    ],
    related: ['gia-mao-fanpage-khach-san-resort-5-sao-lua-dat-coc-booking', 'gia-mao-fanpage-zalo-co-so-luu-tru-festival-hoa-da-lat-tet-phu-thuy-canh-bao', 'go-bai-boc-phot-sai-su-that-facebook'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ xử lý tài khoản, Fanpage giả mạo, nội dung lừa đảo' },
  },

  {
    slug: "facebook-dinh-chi-180-ngay-duoc-mo-lai-lam-gi-ngay",
    kind: "huong-dan",
    publishedAt: "2026-12-28T10:00:00+07:00",
    title: "Facebook đình chỉ 180 ngày được mở lại: việc phải làm ngay trong ngày đầu",
    description: "Kháng nghị thành công, tài khoản Facebook đình chỉ 180 ngày được mở lại. Kiểm tra gì trong ngày đầu: bảo mật, thiết bị đăng nhập, Fanpage, nhóm, quảng cáo, nội dung vi phạm cũ và lỗi khiến tài khoản bị đình chỉ lại.",
    excerpt: "Được mở lại sau đình chỉ 180 ngày không có nghĩa mọi thứ trở lại như cũ ngay lập tức. Ngày đầu tiên quyết định tài khoản có ổn định lâu dài hay bị khóa lại: kiểm tra bảo mật, dọn nội dung rủi ro, rà soát Fanpage, quảng cáo và hiểu rõ giới hạn còn lại.",
    category: "Khôi phục Facebook",
    readTime: "6 phút",
    image: "/article-images/facebook-dinh-chi-180-ngay-duoc-mo-lai-lam-gi-ngay.svg",
    keywords: [
      "facebook đình chỉ 180 ngày được mở lại làm gì",
      "kháng nghị 180 ngày thành công tài khoản mở lại",
      "sau khi mở khóa facebook 180 ngày bị khóa lại",
      "kiểm tra bảo mật sau khi khôi phục facebook",
      "facebook mở lại sau đình chỉ còn bị hạn chế không"
    ],
    tags: ["Đình chỉ 180 ngày", "Khôi phục Facebook", "Bảo mật", "Facebook"],
    intro: [
      "Sau nhiều tuần chờ kháng nghị, bạn đăng nhập được trở lại: thông báo đình chỉ 180 ngày biến mất, trang cá nhân, bạn bè, tin nhắn còn đó. Phản ứng thường gặp là đăng bài ngay, chạy quảng cáo lại, nhắn tin hàng loạt cho khách. Đây cũng là lúc nhiều tài khoản bị hạn chế hoặc đình chỉ lại, vì nguyên nhân gốc chưa được dọn và hệ thống vẫn theo dõi tài khoản vừa qua vòng xét duyệt.",
      "Bài này liệt kê việc phải làm trong ngày đầu sau khi được mở lại, theo thứ tự: khóa bảo mật trước, kiểm tra trạng thái tài khoản, Fanpage, nhóm, quảng cáo, dọn nội dung và hành vi rủi ro, rồi mới quay lại hoạt động bình thường theo nhịp tăng dần. Mục tiêu không chỉ là vào được tài khoản, mà là giữ được tài khoản."
    ],
    sections: [
      {
        heading: "Giờ đầu tiên: khóa bảo mật, kiểm tra thiết bị đăng nhập",
        bullets: [
          "Đổi mật khẩu mới, mạnh, không trùng mật khẩu nơi khác; bật xác thực hai yếu tố bằng ứng dụng xác thực hoặc khóa bảo mật, lưu mã dự phòng ở nơi an toàn. Đây là việc làm trước mọi việc khác, kể cả trước khi đăng bài thông báo đã trở lại.",
          "Kiểm tra lịch sử đăng nhập, thiết bị đang hoạt động: đăng xuất mọi thiết bị lạ, thiết bị cũ không còn dùng. Kiểm tra email, số điện thoại khôi phục có đúng của bạn không; kẻ gian từng chiếm tài khoản thường để lại email, số điện thoại của chúng.",
          "Rà soát ứng dụng, trang web đã kết nối với tài khoản: gỡ quyền truy cập của ứng dụng lạ, công cụ tự động, dịch vụ tăng tương tác. Nhiều vụ đình chỉ bắt nguồn từ công cụ bên thứ ba đăng bài, nhắn tin thay bạn mà bạn không nhớ đã cấp quyền."
        ]
      },
      {
        heading: "Kiểm tra trạng thái: tài khoản, Fanpage, nhóm, quảng cáo còn hạn chế gì?",
        bullets: [
          "Mở phần trạng thái tài khoản, chất lượng tài khoản để xem còn cảnh báo, hạn chế tính năng, nội dung vi phạm nào đang ghi nhận. Tài khoản được mở lại vẫn có thể còn hạn chế đăng bài, livestream, quảng cáo trong một thời gian; biết rõ giới hạn giúp không vô tình vi phạm tiếp.",
          "Fanpage, nhóm bạn quản trị: kiểm tra quyền quản trị còn đủ không, có quản trị viên lạ nào được thêm trong thời gian đình chỉ không, bài viết hẹn giờ, nội dung chờ duyệt có gì rủi ro không. Tài khoản bán hàng cần kiểm tra thêm đơn hàng, tin nhắn khách trong thời gian bị đình chỉ để xử lý tồn đọng.",
          "Tài khoản quảng cáo, phương thức thanh toán: kiểm tra chiến dịch có tự chạy lại không, ngân sách, thẻ thanh toán có bị thay đổi không. Không vội bật lại quảng cáo cũ nếu nội dung quảng cáo chính là nguyên nhân đình chỉ; sửa nội dung, trang đích trước khi chạy lại."
        ]
      },
      {
        heading: "Dọn nguyên nhân gốc: nội dung và hành vi khiến bị đình chỉ",
        bullets: [
          "Xem lại nội dung bị gắn vi phạm, bài viết, video, bình luận liên quan tới lý do đình chỉ: xóa hoặc sửa nội dung vi phạm chính sách, kể cả nội dung cũ từ lâu. Để nguyên nội dung đã bị cảnh báo là cách nhanh nhất bị đình chỉ lại với mức nặng hơn.",
          "Dừng hành vi rủi ro: đăng bài, nhắn tin hàng loạt giống nhau, kết bạn, tham gia nhóm ồ ạt, dùng công cụ tự động, mua bán tài khoản, chạy quảng cáo sản phẩm bị hạn chế. Hệ thống xét cả hành vi sau mở khóa; tài khoản vừa được mở lại mà hoạt động bất thường ngay sẽ bị chú ý.",
          "Tên, ngày sinh trên tài khoản nên khớp giấy tờ thật từ bây giờ: nếu lần đình chỉ sau cần xác minh lại, hồ sơ nhất quán giúp kháng nghị nhanh hơn nhiều. Không đổi tên, ngày sinh liên tục trong thời gian ngắn."
        ]
      },
      {
        heading: "Quay lại hoạt động theo nhịp tăng dần",
        paragraphs: [
          "Tuần đầu: hoạt động như người dùng bình thường, đăng bài vừa phải, trả lời tin nhắn khách, tránh livestream bán hàng cường độ cao, tránh chạy quảng cáo ngân sách lớn ngay. Tăng dần khi tài khoản ổn định, không còn cảnh báo mới.",
          "Thông báo cho khách hàng, đối tác tài khoản đã hoạt động lại bằng một bài viết ngắn, ghim đầu trang; đồng thời giữ kênh liên lạc dự phòng (số điện thoại, Zalo, Fanpage phụ) vì không tài khoản nào miễn nhiễm đình chỉ trong tương lai.",
          "Sao lưu dữ liệu quan trọng: tải bản sao thông tin tài khoản, lưu danh sách khách hàng, nội dung bán hàng ở nơi khác. Bài học lớn nhất sau 180 ngày đình chỉ là đừng để toàn bộ công việc kinh doanh phụ thuộc một tài khoản duy nhất."
        ]
      },
      {
        heading: "Giới hạn thật và khi nào cần đánh giá lại",
        paragraphs: [
          "Được mở lại là quyết định của Meta sau xét duyệt; không ai cam kết tài khoản sẽ không bị đình chỉ lại nếu vi phạm tiếp hoặc nếu hệ thống phát hiện vi phạm cũ chưa xử lý. Điều bạn kiểm soát được là bảo mật sạch, nội dung sạch và hành vi bình thường.",
          "Cần đánh giá lại ngay khi: mở lại nhưng mất quyền quản trị Fanpage, nhóm; tài khoản quảng cáo vẫn bị vô hiệu hóa; nhận cảnh báo vi phạm mới dù chưa hoạt động; hoặc bị đình chỉ lại trong thời gian ngắn. Crisis Shield kiểm tra tình trạng và tư vấn hướng đi trước; giá khôi phục tài khoản báo riêng qua tin nhắn sau khi xem hồ sơ. Không bao giờ cung cấp mật khẩu, mã xác thực cho bất kỳ ai, kể cả người tự xưng hỗ trợ khôi phục."
        ]
      },
      {
        heading: "Câu hỏi thường gặp",
        bullets: [
          "Được mở lại rồi có bị khóa lại không? Có thể, nếu nội dung, hành vi vi phạm tiếp tục hoặc vi phạm cũ bị phát hiện thêm. Dọn nội dung rủi ro và hoạt động bình thường trong tuần đầu là cách giảm nguy cơ thực tế nhất.",
          "Fanpage, nhóm trong thời gian đình chỉ có mất không? Thường vẫn còn nếu không bị xử lý riêng, nhưng quyền quản trị, bài hẹn giờ cần kiểm tra ngay ngày đầu, nhất là khi bạn là quản trị viên duy nhất.",
          "Bao lâu thì chạy quảng cáo lại được? Phụ thuộc trạng thái tài khoản quảng cáo và nội dung quảng cáo. Kiểm tra chất lượng tài khoản trước; sửa nội dung từng vi phạm rồi chạy lại ngân sách nhỏ, tăng dần.",
          "Có nên tạo tài khoản dự phòng ngay không? Nên có kênh liên lạc dự phòng cho khách hàng, nhưng tạo nhiều tài khoản giống hệt để né đình chỉ là hành vi vi phạm chính sách và có thể khiến cả cụm tài khoản bị xử lý."
        ]
      }
    ],
    related: ["facebook-dinh-chi-180-ngay-khang-nghi", "khang-nghi-facebook-180-ngay-bi-yeu-cau-bo-sung-giay-to", "dem-nguoc-180-ngay-facebook-tinh-tu-khi-nao", "facebook-dinh-chi-180-ngay-du-lieu-anh-tin-nhan-co-mat-khong"],
    serviceLink: {
      href: "/services/facebook-dinh-chi-180-ngay",
      label: "Xem dịch vụ hỗ trợ kháng nghị Facebook đình chỉ 180 ngày"
    }
  },

  {
    slug: "anh-cccd-bi-nguoi-khac-dang-cong-khai-facebook-go-the-nao",
    kind: "huong-dan",
    publishedAt: "2026-12-28T09:56:00+07:00",
    title: "Ảnh CCCD của mình bị người khác đăng công khai trên Facebook: gỡ thế nào?",
    description: "Người khác đăng ảnh CCCD, giấy tờ tùy thân của bạn lên Facebook, Zalo, TikTok để bóc phốt, đòi nợ, đe dọa. Cách báo cáo lộ thông tin cá nhân đúng kênh, bằng chứng cần chuẩn bị, gỡ khỏi Google và việc phải làm để tránh bị mạo danh vay tiền, mở tài khoản.",
    excerpt: "Ảnh CCCD bị đăng công khai là dạng lộ thông tin nguy hiểm nhất: số định danh, ngày sinh, địa chỉ đủ để kẻ gian mạo danh vay tiền, mở tài khoản, đăng ký dịch vụ. Gỡ bài là việc đầu tiên, nhưng chưa đủ nếu không xử lý bản sao và khóa các đường mạo danh.",
    category: "Gỡ bài viết",
    readTime: "6 phút",
    image: "/article-images/anh-cccd-bi-nguoi-khac-dang-cong-khai-facebook-go-the-nao.svg",
    keywords: ["ảnh cccd bị đăng công khai facebook gỡ thế nào", "người khác đăng ảnh căn cước của mình lên mạng", "báo cáo lộ thông tin cá nhân cccd facebook", "gỡ ảnh giấy tờ tùy thân bị đăng zalo tiktok", "bị đăng cccd đòi nợ bóc phốt phải làm sao"],
    tags: ["Gỡ bài viết", "Quyền riêng tư", "CCCD", "Facebook"],
    intro: [
      "Bạn phát hiện ảnh CCCD của mình, rõ số định danh, họ tên, ngày sinh, địa chỉ, bị đăng công khai trên Facebook, trong nhóm Zalo hoặc kèm bài bóc phốt, đòi nợ, cảnh báo lừa đảo. Người đăng có thể là người quen cũ, chủ nợ, người bán hàng tranh chấp, hoặc kẻ gian dùng giấy tờ của bạn để dựng uy tín. Mỗi giờ ảnh còn công khai là thêm người chụp lại, lưu về, và nguy cơ mạo danh tăng lên.",
      "Bài này tách rõ thứ tự xử lý: giữ bằng chứng mà không làm lan thêm, báo cáo lộ thông tin cá nhân qua kênh chính thức của từng nền tảng, gỡ bản sao khỏi kết quả tìm kiếm Google, và các bước khóa đường mạo danh sau khi gỡ. Đây là trường hợp nền tảng thường xử lý nghiêm vì giấy tờ định danh thuộc nhóm thông tin cá nhân nhạy cảm, nhưng hồ sơ vẫn cần đúng bằng chứng và đúng lý do."
    ],
    sections: [
      {
        heading: "Bước 1: giữ bằng chứng, không tự đăng lại để thanh minh",
        bullets: [
          "Chụp màn hình bài đăng: tài khoản đăng, thời gian, nội dung kèm theo, ảnh CCCD hiển thị, bình luận, lượt chia sẻ. Lưu đường dẫn bài viết, đường dẫn tài khoản đăng; nếu trong nhóm kín, chụp cả tên nhóm và số thành viên.",
          "Không đăng bài đính chính kèm lại ảnh CCCD, không gửi ảnh giấy tờ cho người lạ tự xưng hỗ trợ gỡ bài. Mỗi lần đăng lại là một bản sao mới, và giấy tờ gửi sai người có thể bị dùng để mạo danh chính bạn.",
          "Ghi lại mọi nơi ảnh đã xuất hiện: Facebook, Zalo, TikTok, trang web, kết quả tìm kiếm Google theo họ tên, số điện thoại. Danh sách này là kế hoạch gỡ của bạn; thiếu một nơi là ảnh vẫn còn đường lan."
        ]
      },
      {
        heading: "Bước 2: báo cáo lộ thông tin cá nhân trên từng nền tảng",
        bullets: [
          "Facebook: báo cáo bài viết theo lý do vi phạm quyền riêng tư, lộ thông tin cá nhân; Meta có kênh riêng cho việc đăng giấy tờ định danh, thông tin tài chính của người khác. Khi được yêu cầu xác minh, chuẩn bị giấy tờ chứng minh bạn là người trong ảnh, gửi qua đúng biểu mẫu chính thức của nền tảng.",
          "TikTok, Zalo: báo cáo bài đăng, tài khoản theo lý do lộ thông tin cá nhân, quấy rối; đính kèm ảnh chụp bài đăng và nêu rõ đây là giấy tờ định danh của bạn bị đăng không có sự đồng ý.",
          "Giới hạn thật: nền tảng xét theo chính sách quyền riêng tư của họ. Ảnh CCCD rõ số định danh đăng công khai là trường hợp vi phạm rõ ràng, cơ hội gỡ cao; ảnh đã che mờ một phần, chỉ còn họ tên, số điện thoại thì hồ sơ yếu hơn và cần thêm căn cứ quấy rối, đe dọa, sai sự thật đi kèm."
        ]
      },
      {
        heading: "Bước 3: gỡ khỏi Google và các bản sao đã lan",
        bullets: [
          "Tìm họ tên, số điện thoại, số CCCD trên Google: nếu bài đăng hoặc trang web chứa giấy tờ xuất hiện trong kết quả tìm kiếm, gửi yêu cầu gỡ thông tin cá nhân khỏi kết quả tìm kiếm của Google kèm đường dẫn cụ thể. Gỡ khỏi Google không xóa bài gốc, nhưng cắt đường người lạ tìm thấy.",
          "Ảnh chụp màn hình thường lan sang nhóm khác, trang bóc phốt, kênh TikTok đọc lại nội dung. Xử lý từng bản sao theo kênh của nền tảng đó, ưu tiên nơi lượt xem lớn nhất trước, giữ nguyên bằng chứng gốc để đối chiếu.",
          "Nếu người đăng là người quen, chủ nợ: yêu cầu gỡ trực tiếp bằng tin nhắn ngắn, rõ ràng, lưu lại việc đã yêu cầu. Không thỏa thuận bằng cách gửi thêm giấy tờ, tiền bạc ngoài căn cứ pháp lý; nội dung đe dọa, tống tiền, gây thiệt hại nghiêm trọng thì trình báo cơ quan công an kèm bằng chứng đã lưu."
        ]
      },
      {
        heading: "Bước 4: khóa đường mạo danh sau khi gỡ",
        bullets: [
          "Ảnh CCCD đủ để kẻ gian thử mở tài khoản ngân hàng, ví điện tử, đăng ký sim, vay tiền trực tuyến mạo danh. Theo dõi thông báo lạ từ ngân hàng, nhà mạng, ứng dụng tài chính; thấy tài khoản, khoản vay không phải của mình thì liên hệ ngay tổ chức đó và trình báo.",
          "Siết quyền riêng tư: ẩn số điện thoại, ngày sinh, danh sách bạn bè trên mạng xã hội; bật xác thực hai yếu tố cho email, ngân hàng, Facebook, Zalo. Không gửi ảnh CCCD qua tin nhắn cho người lạ, kể cả người tự xưng nhân viên ngân hàng, công an, hỗ trợ khôi phục tài khoản.",
          "Tìm kiếm định kỳ họ tên, số điện thoại của mình trong vài tuần sau đó: bài bị gỡ thường được đăng lại bằng tài khoản khác, nhất là trong tranh chấp đòi nợ, bóc phốt. Bộ bằng chứng đã lưu giúp báo cáo lần sau nhanh hơn."
        ]
      },
      {
        heading: "Khi nào nên nhờ hỗ trợ chuyên nghiệp, chi phí ra sao?",
        paragraphs: [
          "Tự báo cáo phù hợp khi chỉ có một bài đăng và nền tảng phản hồi tốt. Nên nhờ hỗ trợ khi ảnh lan nhiều nền tảng, đăng lại liên tục sau khi gỡ, kèm đe dọa, tống tiền, hoặc báo cáo tự làm bị từ chối dù giấy tờ rõ ràng.",
          "Crisis Shield kiểm tra ca miễn phí trước khi báo giá. Giá dịch vụ gỡ bài công khai: Facebook, TikTok từ 1.990.000–2.990.000đ; YouTube từ 2.490.000–3.490.000đ; gỡ thông tin khỏi kết quả tìm kiếm Google 1.490.000đ cho mỗi đường dẫn. Đặt cọc 50%, hoàn cọc 100% nếu không gỡ được trong 30 ngày. Ca cấp bách, dễ xử lý thường xong trong 30 phút đến vài giờ; ca khó mất vài ngày. Chỉ đi đường chính thức của nền tảng, không hack, không báo cáo spam, không nhận gỡ nội dung đúng sự thật, bài báo chí hay đánh giá trung thực."
        ]
      },
      {
        heading: "Câu hỏi thường gặp",
        bullets: [
          "Người đăng nói tôi nợ tiền nên có quyền đăng CCCD, đúng không? Tranh chấp nợ không cho phép đăng giấy tờ định danh của người khác công khai. Việc nợ nần xử lý bằng thỏa thuận, cơ quan chức năng; đăng CCCD vẫn là lộ thông tin cá nhân để báo cáo gỡ.",
          "Ảnh CCCD đã bị chụp lại nhiều nơi, gỡ bài gốc còn ý nghĩa không? Có. Gỡ bài gốc và các bản sao tìm thấy cắt đường lan chính; kết hợp gỡ khỏi Google và khóa mạo danh là cách giảm thiệt hại thực tế nhất, dù không ai cam kết xóa sạch mọi bản lưu riêng tư.",
          "Tôi có phải gửi CCCD của mình để chứng minh khi báo cáo không? Chỉ gửi qua biểu mẫu chính thức của nền tảng khi được yêu cầu xác minh, không gửi qua tin nhắn cho tài khoản cá nhân tự xưng hỗ trợ, kể cả người nhận gỡ bài thuê.",
          "Đăng CCCD của người khác có bị xử lý pháp lý không? Tùy mức độ và hậu quả, hành vi công khai thông tin cá nhân, giấy tờ của người khác có thể bị xử phạt và phải bồi thường. Trường hợp đe dọa, tống tiền, gây thiệt hại lớn nên trình báo cơ quan công an kèm bằng chứng."
        ]
      }
    ],
    related: [
      "bi-lo-so-dien-thoai-cccd-tren-mang-xa-hoi-phai-lam-gi",
      "xoa-thong-tin-ca-nhan-khoi-ket-qua-tim-kiem-google-so-dien-thoai-cccd",
      "dang-anh-cccd-ve-may-bay-lich-trinh-facebook-zalo-lo-thong-tin-ca-nhan",
      "go-tin-tuyen-dung-gia-dung-ten-cong-ty-facebook-tiktok"
    ],
    serviceLink: {
      href: "/dich-vu-go-bai-viet",
      label: "Xem dịch vụ gỡ bài viết, xử lý lộ thông tin cá nhân, kiểm tra ca miễn phí"
    }
  },

  {
    slug: "go-tin-tuyen-dung-gia-dung-ten-cong-ty-facebook-tiktok",
    kind: "huong-dan",
    publishedAt: "2026-12-28T09:52:00+07:00",
    title: "Tin tuyển dụng giả dùng tên, logo công ty trên Facebook, TikTok: gỡ thế nào?",
    description: "Kẻ gian lấy tên, logo, ảnh văn phòng của công ty đăng tin tuyển dụng giả, thu phí hồ sơ, dụ ứng viên chuyển tiền, gửi CCCD. Cách báo cáo giả mạo thương hiệu đúng kênh, bằng chứng doanh nghiệp cần chuẩn bị và cảnh báo ứng viên kịp thời.",
    excerpt: "Tin tuyển dụng giả không chỉ lừa ứng viên mất phí, mất giấy tờ. Nó còn kéo theo hàng loạt đánh giá xấu, tin nhắn chất vấn đổ về công ty thật. Xử lý đúng gồm ba việc song song: cảnh báo công khai, báo cáo giả mạo kèm bằng chứng thương hiệu và rà soát bản sao trên các nền tảng.",
    category: "Gỡ bài viết",
    readTime: "6 phút",
    image: "/article-images/go-tin-tuyen-dung-gia-dung-ten-cong-ty-facebook-tiktok.svg",
    keywords: ["gỡ tin tuyển dụng giả dùng tên công ty", "báo cáo fanpage tuyển dụng giả mạo thương hiệu", "công ty bị lấy tên đăng tin tuyển dụng lừa đảo", "gỡ bài tuyển dụng giả facebook tiktok", "ứng viên bị lừa phí hồ sơ tuyển dụng giả"],
    tags: ["Gỡ bài viết", "Giả mạo thương hiệu", "Tuyển dụng", "Facebook"],
    intro: [
      "Một Fanpage mới lập lấy đúng tên, logo, ảnh văn phòng và cả bài viết của công ty bạn, đăng tin tuyển dụng lương cao, không cần kinh nghiệm, rồi nhắn ứng viên đóng phí hồ sơ, phí đồng phục, phí giữ chỗ hoặc gửi ảnh CCCD hai mặt để \"làm thủ tục\". Ứng viên chuyển tiền xong bị chặn liên lạc, quay sang nhắn tin, đánh giá một sao, đăng bài cảnh báo nhắc tên công ty thật. Bộ phận nhân sự mất nhiều ngày giải thích cho một việc công ty không hề làm.",
      "Bài này đi theo thứ tự xử lý Crisis Shield áp dụng cho doanh nghiệp bị giả mạo tuyển dụng: giữ bằng chứng trước khi tin bị xóa hoặc đổi tên, cảnh báo ứng viên trên kênh chính thức, báo cáo giả mạo thương hiệu qua kênh của từng nền tảng với bộ bằng chứng đủ mạnh, và xử lý các bản sao trên TikTok, Zalo, trang rao việc. Mỗi bước có giới hạn thật cần biết để không hứa với ban lãnh đạo điều nền tảng không cam kết."
    ],
    sections: [
      {
        heading: "Bước 1: giữ bằng chứng trước khi tin tuyển dụng giả biến mất",
        bullets: [
          "Chụp màn hình toàn cảnh: tên Fanpage, tài khoản đăng, đường dẫn (URL), thời gian đăng, nội dung tin tuyển dụng, mức lương, yêu cầu đóng phí, số điện thoại, Zalo, số tài khoản nhận tiền, mã QR nếu có. Chụp thêm trang giới thiệu của Fanpage giả và các bài viết khác của nó.",
          "Lưu bằng chứng ứng viên bị lừa: ảnh chụp đoạn chat yêu cầu chuyển tiền, biên lai, số tài khoản nhận. Đây là yếu tố biến hồ sơ từ \"trùng tên thương hiệu\" thành \"giả mạo để lừa đảo\", có trọng lượng xét duyệt cao hơn hẳn.",
          "Ghi lại danh sách mọi nơi tin giả xuất hiện: nhóm Facebook việc làm, TikTok, Zalo, trang rao vặt. Tin tuyển dụng giả thường đăng cùng một nội dung ở nhiều nơi; gỡ một nơi mà bỏ sót nơi khác thì ứng viên vẫn tiếp tục bị lừa và vẫn quay về chất vấn công ty."
        ]
      },
      {
        heading: "Bước 2: cảnh báo ứng viên trên kênh chính thức của công ty",
        paragraphs: [
          "Đăng thông báo ngắn trên Fanpage, website chính thức và ghim đầu trang: công ty chỉ tuyển dụng qua kênh nào, không thu bất kỳ khoản phí hồ sơ, đồng phục, giữ chỗ nào, không yêu cầu gửi CCCD qua tin nhắn trước khi phỏng vấn. Nêu rõ dấu hiệu nhận diện kênh giả: đường dẫn, số điện thoại, số tài khoản đã ghi nhận.",
          "Thông báo này có hai tác dụng: ứng viên tìm tên công ty trước khi chuyển tiền sẽ thấy cảnh báo, và khi báo cáo nền tảng, đây là bằng chứng công khai cho thấy công ty không liên quan tới tin giả. Giữ giọng điệu bình tĩnh, không công kích ứng viên đã bị lừa; họ là nạn nhân và cũng là nguồn bằng chứng quan trọng."
        ]
      },
      {
        heading: "Bước 3: báo cáo giả mạo thương hiệu trên Facebook, TikTok, Zalo",
        bullets: [
          "Facebook: báo cáo Fanpage, tài khoản theo lý do giả mạo doanh nghiệp, tổ chức; nếu công ty có quyền sở hữu nhãn hiệu, dùng thêm kênh báo cáo vi phạm quyền sở hữu trí tuệ của Meta kèm giấy chứng nhận đăng ký nhãn hiệu, giấy phép kinh doanh, đường dẫn kênh chính thức. Báo cáo từ phía chủ thương hiệu kèm giấy tờ luôn mạnh hơn báo cáo của người ngoài.",
          "TikTok: báo cáo tài khoản giả mạo doanh nghiệp và từng video tuyển dụng giả; đính kèm bằng chứng thương hiệu và đoạn chat thu phí nếu có. Zalo: báo cáo tài khoản, nhóm theo lý do giả mạo, lừa đảo, kèm ảnh chụp yêu cầu chuyển tiền.",
          "Giới hạn thật: nền tảng xét theo chính sách giả mạo và sở hữu trí tuệ của họ. Fanpage chỉ trùng tên, không dùng logo, không thu tiền thường khó gỡ hơn Fanpage sao chép nguyên nhận diện và nhắn thu phí. Không nền tảng nào cam kết thời gian xử lý cho từng báo cáo; hồ sơ đủ giấy tờ thương hiệu và bằng chứng lừa tiền thường được xét nhanh hơn rõ rệt."
        ]
      },
      {
        heading: "Bước 4: ứng viên đã chuyển tiền, gửi CCCD thì xử lý thế nào?",
        bullets: [
          "Hướng dẫn ứng viên giữ biên lai, số tài khoản nhận, thời gian chuyển và liên hệ ngân hàng của họ để yêu cầu tra soát; số tiền lớn hoặc nhiều nạn nhân thì trình báo cơ quan công an. Công ty không có nghĩa vụ hoàn tiền thay kẻ lừa đảo, nhưng hướng dẫn đúng giúp ứng viên bớt bức xúc và giảm đánh giá xấu vô căn cứ.",
          "Ứng viên đã gửi ảnh CCCD cần được cảnh báo nguy cơ bị dùng mở tài khoản, vay tiền, đăng ký dịch vụ mạo danh: theo dõi thông báo lạ từ ngân hàng, nhà mạng, không gửi thêm giấy tờ, mã xác thực cho bất kỳ ai tự xưng nhân sự công ty.",
          "Nếu tin giả lan rộng, cân nhắc gửi thông tin cảnh báo tới các nhóm việc làm, trang tuyển dụng nơi tin giả đã đăng để quản trị viên gỡ bài và ghim cảnh báo. Đây là đường hợp lệ và thường nhanh hơn chờ nền tảng xét duyệt."
        ]
      },
      {
        heading: "Khi nào nên nhờ hỗ trợ chuyên nghiệp, chi phí ra sao?",
        paragraphs: [
          "Tự xử lý phù hợp khi chỉ có một Fanpage giả, chưa ai chuyển tiền và công ty đủ giấy tờ thương hiệu. Nên nhờ hỗ trợ khi tin giả xuất hiện trên nhiều nền tảng, lập lại liên tục sau khi gỡ, đã có ứng viên mất tiền, gửi giấy tờ, hoặc báo cáo tự làm bị từ chối dù đủ bằng chứng.",
          "Crisis Shield kiểm tra ca miễn phí trước khi báo giá. Giá dịch vụ gỡ bài, xử lý nội dung giả mạo công khai: Facebook, TikTok từ 1.990.000–2.990.000đ; YouTube từ 2.490.000–3.490.000đ; gỡ thông tin khỏi kết quả tìm kiếm Google 1.490.000đ cho mỗi đường dẫn. Đặt cọc 50%, hoàn cọc 100% nếu không gỡ được trong 30 ngày. Ca cấp bách, dễ xử lý thường xong trong 30 phút đến vài giờ; ca khó mất vài ngày. Chỉ đi đường chính thức của nền tảng, không hack, không báo cáo spam hàng loạt, không nhận gỡ tin tuyển dụng thật của đối thủ."
        ]
      },
      {
        heading: "Câu hỏi thường gặp",
        bullets: [
          "Công ty chưa đăng ký nhãn hiệu thì báo cáo được không? Vẫn báo cáo giả mạo, lừa đảo được bằng giấy phép kinh doanh, kênh chính thức và bằng chứng thu phí ứng viên; có đăng ký nhãn hiệu thì thêm kênh sở hữu trí tuệ, hồ sơ mạnh hơn.",
          "Gỡ xong Fanpage giả lại lập cái mới thì sao? Lưu sẵn bộ bằng chứng và mẫu cảnh báo để báo cáo lần sau nhanh hơn; đồng thời duy trì thông báo ghim trên kênh chính thức vì đó là nơi ứng viên kiểm tra trước khi chuyển tiền.",
          "Có nên nhắn tin dọa Fanpage giả không? Không. Kẻ gian thường xóa bài, đổi tên, đổi số tài khoản ngay khi bị phát hiện, làm bằng chứng yếu đi. Giữ bằng chứng và báo cáo lặng lẽ hiệu quả hơn.",
          "Ứng viên đăng bài bóc phốt nhầm công ty thật thì sao? Trả lời công khai bằng thông báo cảnh báo và hướng dẫn trình báo; nếu bài viết sai sự thật vẫn không gỡ sau khi đã cung cấp bằng chứng, xử lý theo đường gỡ bài sai sự thật của từng nền tảng."
        ]
      }
    ],
    related: [
      "tai-khoan-gia-mao-thuong-hieu-facebook-tiktok",
      "go-tai-khoan-dung-anh-dai-dien-gia-mao-vay-tien-lua-ban-be",
      "tuyen-dung-viec-nhe-luong-cao-cho-thue-tai-khoan-mang-xa-hoi-ngan-hang-vinh-long",
      "bi-lo-so-dien-thoai-cccd-tren-mang-xa-hoi-phai-lam-gi"
    ],
    serviceLink: {
      href: "/dich-vu-go-bai-viet",
      label: "Xem dịch vụ gỡ bài viết, xử lý giả mạo thương hiệu, kiểm tra ca miễn phí"
    }
  },

  {
    slug: 'fanpage-thay-tu-vi-phong-thuy-ai-gia-mao-giai-han-so-may-man-dai-phuoc',
    kind: 'tin-tuc',
    publishedAt: '2026-12-28T08:05:00+07:00',
    sourceLabel: 'Cổng thông tin điện tử xã Đại Phước (Đồng Nai), bài “Công an xã Đại Phước cảnh báo thủ đoạn lừa đảo núp bóng hoạt động tâm linh trên mạng xã hội” đăng ngày 08/12/2026: nhiều tài khoản, hội nhóm, Fanpage trên Facebook, TikTok, Zalo tự xưng “thầy phong thủy”, “chuyên gia tử vi”, “thầy tâm linh”, có thể dùng AI tạo hình ảnh, video, giọng nói giả mạo người nổi tiếng hoặc người có uy tín, thu thập họ tên, ngày tháng năm sinh, địa chỉ, tình trạng gia đình, công việc, rồi phán vận hạn chung chung để dụ mua “số may mắn”, vật phẩm phong thủy hoặc chuyển tiền “giải hạn”, “cắt duyên âm”, “hóa giải vận xấu”, số tiền có thể tăng dần từ vài triệu đến hàng chục, thậm chí hàng trăm triệu đồng. Cảnh báo là khuyến cáo phòng ngừa, không công bố số nạn nhân hay một vụ án cụ thể',
    sourceUrl: 'https://daiphuoc.dongnai.gov.vn/vi/news/an-ninh-quoc-phong/cong-an-xa-dai-phuoc-canh-bao-thu-doan-lua-dao-nup-bong-hoat-dong-tam-linh-tren-mang-xa-hoi-1949.html',
    title: 'Fanpage “thầy tử vi, phong thủy” dùng AI giả hình ảnh, giọng nói người uy tín, phán “gặp hạn lớn” rồi bán “số may mắn”, “giải hạn”: Công an xã Đại Phước cảnh báo chuỗi thu thập ngày sinh, ép chuyển tiền và bắt giữ bí mật',
    description: 'Ngày 08/12/2026, Công an xã Đại Phước (Đồng Nai) cảnh báo thủ đoạn lừa đảo núp bóng hoạt động tâm linh trên Facebook, TikTok, Zalo: Fanpage, tài khoản tự xưng thầy phong thủy, chuyên gia tử vi được đầu tư hình ảnh chuyên nghiệp, có thể dùng AI giả mạo hình ảnh, video, giọng nói của người nổi tiếng, người có uy tín; xem miễn phí để tạo lòng tin, thu thập ngày tháng năm sinh và thông tin gia đình, phán vận hạn chung chung, rồi bán “số may mắn”, bùa, vòng, đá phong thủy hoặc thu tiền làm lễ “giải hạn” với số tiền tăng dần. Crisis Shield phân tích riêng vì sao đây không chỉ là chuyện mất tiền mua vật phẩm: bộ thông tin cá nhân nạn nhân tự khai, áp lực thời gian và yêu cầu giữ bí mật mới là ba mắt xích khiến nạn nhân khó dừng lại và khó được người thân can ngăn kịp.',
    excerpt: 'Dấu hiệu nguy hiểm nhất không nằm ở lời phán. Nó nằm ở ba yêu cầu đi kèm: khai ngày tháng năm sinh, địa chỉ, chuyện gia đình; chuyển tiền ngay hôm nay vào tài khoản cá nhân hoặc mã QR; và giữ bí mật, không kể với người thân.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/fanpage-thay-tu-vi-phong-thuy-ai-gia-mao-giai-han-so-may-man-dai-phuoc.svg',
    keywords: ['fanpage thầy tử vi phong thủy lừa đảo giải hạn', 'mua số may mắn số đổi vận trên facebook bị lừa', 'ai giả giọng nói người nổi tiếng xem tử vi lừa đảo', 'bị dụ chuyển tiền giải hạn cắt duyên âm phải làm gì', 'gỡ fanpage giả mạo người nổi tiếng facebook'],
    tags: ['Lừa đảo', 'Giả mạo thương hiệu', 'Fanpage', 'Quyền riêng tư'],
    intro: [
      'Ngày 08/12/2026, Cổng thông tin điện tử xã Đại Phước (Đồng Nai) đăng cảnh báo của Công an xã Đại Phước về thủ đoạn lừa đảo núp bóng hoạt động tâm linh trên mạng xã hội. Theo cảnh báo, thời gian gần đây trên Facebook, TikTok, Zalo xuất hiện nhiều tài khoản, hội nhóm, Fanpage tự xưng là “thầy phong thủy”, “chuyên gia tử vi”, “thầy tâm linh” để tiếp cận người dùng, đưa ra lời phán về vận hạn, tài lộc, tình duyên, sức khỏe, gia đạo, từ đó dụ mua “số may mắn”, vật phẩm phong thủy hoặc chuyển tiền thực hiện dịch vụ “giải hạn”, “hóa giải vận xấu” nhằm trục lợi, chiếm đoạt tài sản.',
      'Điểm đáng chú ý của cảnh báo ngày 08/12/2026 là vai trò của AI trong việc dựng vỏ bọc uy tín: đối tượng có thể sử dụng công nghệ trí tuệ nhân tạo, hình ảnh, video và giọng nói giả mạo, kể cả hình ảnh, giọng nói của người nổi tiếng hoặc người có uy tín, khiến người dân khó phân biệt thật, giả. Bài viết dưới đây ghi lại đúng thủ đoạn, dấu hiệu nhận diện và khuyến cáo đã công bố, rồi tách riêng phân tích của Crisis Shield về phần ít được nhìn thấy nhất: thông tin cá nhân nạn nhân tự khai trong lúc xem tử vi, và cách xử lý Fanpage giả mạo, giữ bằng chứng khi đã chuyển tiền.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố ngày 08/12/2026: từ xem miễn phí đến chuyển tiền tăng dần',
        bullets: [
          'Dựng vỏ bọc: đối tượng lập tài khoản mạng xã hội, Fanpage với hình ảnh, video được đầu tư chuyên nghiệp, tự giới thiệu có khả năng xem tử vi, phong thủy hoặc sở hữu khả năng tâm linh đặc biệt; một số trường hợp dùng hình ảnh, giọng nói của người nổi tiếng hoặc người có uy tín để tạo lòng tin.',
          'Thu thập thông tin rồi phán chung chung: sau khi tiếp cận, đối tượng tìm cách lấy họ tên, ngày tháng năm sinh, địa chỉ, tình trạng gia đình, công việc, rồi đưa ra lời phán dễ tác động tâm lý như “Năm nay gặp hạn lớn”, “Gia đình sắp có chuyện không may”, “Tài chính đang gặp vận xấu” hoặc “Nếu không hóa giải kịp thời sẽ ảnh hưởng đến người thân”.',
          'Bán giải pháp có thu phí: mua “số may mắn”, “số đổi vận”; mua bùa hộ mệnh, vòng phong thủy, đá phong thủy được quảng cáo đã “trì chú”, “khai quang”; hoặc chuyển tiền làm nghi lễ “giải hạn”, “cắt duyên âm”, “hóa giải vận xấu”. Giá trị các khoản tiền có thể tăng dần từ vài triệu đến hàng chục, thậm chí hàng trăm triệu đồng.',
          'Tạo lòng tin bằng miễn phí: ban đầu đối tượng có thể cho xem tử vi miễn phí, đưa ra một số nhận định dễ trùng khớp với hoàn cảnh cá nhân, sau đó yêu cầu tham gia gói dịch vụ giá trị cao hơn với lý do phải làm nghi lễ đặc biệt hoặc chuyển thêm tiền mới hoàn tất hóa giải.',
          'Ép thời gian và cô lập nạn nhân: dùng lời lẽ đe dọa, tạo áp lực như “phải làm lễ ngay hôm nay”, “qua thời điểm này sẽ không hóa giải được”, đồng thời yêu cầu giữ bí mật, không trao đổi với người thân. Sau khi nhận tiền, đối tượng có thể chặn liên lạc, xóa tài khoản hoặc tiếp tục viện lý do để yêu cầu chuyển thêm.',
        ],
        paragraphs: [
          'Cảnh báo ngày 08/12/2026 không công bố số nạn nhân, tổng số tiền thiệt hại hay danh tính một Fanpage cụ thể. Đây là khuyến cáo phòng ngừa theo phương thức, thủ đoạn đã ghi nhận, không phải thông báo kết quả điều tra một vụ án, và không khẳng định mọi tài khoản, Fanpage về tử vi, phong thủy trên mạng xã hội đều là lừa đảo.',
        ],
      },
      {
        heading: 'Dấu hiệu nhận diện và khuyến cáo chính thức của Công an xã Đại Phước',
        bullets: [
          'Người lạ chủ động nhắn tin, gọi điện phán tai họa, vận hạn của bản thân hoặc gia đình, sau đó yêu cầu trả tiền để “giải hạn”, “hóa giải”.',
          'Quảng cáo bán “số may mắn”, “số đổi vận”, cam kết số lô, đề hoặc cá cược chắc chắn trúng, bảo đảm chính xác 100%.',
          'Yêu cầu chuyển tiền gấp vào tài khoản cá nhân, tài khoản không rõ danh tính hoặc quét mã QR do đối tượng cung cấp.',
          'Thông tin về người cung cấp dịch vụ, địa chỉ hoạt động, nguồn gốc vật phẩm không rõ ràng, không thể kiểm chứng; dùng hình ảnh, video, giọng nói người nổi tiếng, người có uy tín nhưng không có căn cứ xác thực.',
          'Liên tục viện lý do chưa đủ lễ, cần mua thêm vật phẩm, phải bổ sung chi phí để yêu cầu chuyển tiền nhiều lần; yêu cầu giữ bí mật, không kể với người thân.',
          'Không chuyển tiền mua “số may mắn”, vật phẩm được quảng cáo có khả năng thay đổi vận mệnh hay dịch vụ “giải hạn” theo yêu cầu của tài khoản chưa được xác minh; hạn chế cung cấp thông tin cá nhân, ngày tháng năm sinh, số điện thoại, địa chỉ, thông tin gia đình, hình ảnh và video riêng tư cho tài khoản xem bói, tử vi, phong thủy không rõ nguồn gốc.',
          'Không quét mã QR, truy cập đường link lạ hoặc thực hiện giao dịch tài chính theo hướng dẫn khi chưa xác minh danh tính và mục đích giao dịch. Khi nhận lời cảnh báo vận hạn hoặc yêu cầu làm lễ có thu phí, bình tĩnh dừng giao dịch, kiểm chứng thông tin và trao đổi với người thân trước khi quyết định; tuyệt đối không tiếp tục chuyển tiền với tâm lý muốn lấy lại số tiền đã mất.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: ba mắt xích thật sự giữ nạn nhân lại',
        paragraphs: [
          'Mắt xích thứ nhất là bộ hồ sơ nạn nhân tự khai. Để “xem tử vi”, người dùng thường tự nguyện gửi họ tên, ngày tháng năm sinh, số điện thoại, địa chỉ, tình trạng hôn nhân, công việc, thậm chí ảnh chân dung, ảnh gia đình. Từng thông tin riêng lẻ trông vô hại, nhưng gộp lại chúng đủ để đối tượng cá nhân hóa lời phán cho lần sau, mạo danh chính nạn nhân khi liên hệ người thân, hoặc bán, chuyển cho nhóm lừa đảo khác dựng kịch bản đúng hoàn cảnh. Vì vậy thiệt hại của thủ đoạn này không kết thúc ở khoản tiền “giải hạn”: nếu đã khai nhiều thông tin, nạn nhân cần coi đó là một lần lộ dữ liệu cá nhân và cảnh giác các cuộc gọi, tin nhắn nhắc đúng ngày sinh, chuyện gia đình trong thời gian tới — đúng chi tiết không còn chứng minh người gọi là thật.',
          'Mắt xích thứ hai là tính không thể kiểm chứng của “giải pháp”. Một món hàng có thể đối chiếu giá, một dịch vụ thường có địa chỉ, hóa đơn, điều khoản hoàn tiền; còn “số may mắn”, vật phẩm “đã khai quang”, nghi lễ làm từ xa thì người mua không có cách độc lập nào xác nhận đã thực hiện hay chưa, và mọi kết quả xấu đều có thể bị giải thích là “chưa đủ lễ”, “cần bổ sung”. Chính khoảng trống kiểm chứng đó cho phép yêu cầu chuyển tiền lặp lại nhiều lần mà không cần đưa ra bằng chứng mới. Dấu hiệu phân biệt thực tế nhất vì thế không phải lời phán đúng hay sai, mà là cấu trúc giao dịch: tài khoản nhận tiền cá nhân, không danh tính, không địa chỉ kiểm chứng được, giá tăng dần và không có điểm dừng rõ ràng.',
          'Mắt xích thứ ba là yêu cầu giữ bí mật. Cảnh báo ngày 08/12/2026 nêu rõ đối tượng yêu cầu nạn nhân không trao đổi với người thân, kèm áp lực “phải làm lễ ngay hôm nay”. Hai yếu tố này cắt đúng cơ chế tự bảo vệ thông thường nhất: hỏi một người ngoài cuộc. Một lời phán nghe rất thuyết phục khi đang lo lắng một mình thường lộ rõ tính chung chung khi kể lại cho người thân. Vì vậy quy tắc dừng an toàn nhất là đảo ngược yêu cầu của đối tượng: càng bị thúc giục chuyển tiền ngay và giữ bí mật, càng phải dừng lại và kể cho ít nhất một người thân trước khi quyết định — việc trì hoãn một ngày không làm mất cơ hội nào có thật, nhưng chuyển tiền vào tài khoản cá nhân thì rất khó lấy lại.',
          'Về hình ảnh, giọng nói người nổi tiếng, người có uy tín xuất hiện trên Fanpage “thầy” nào đó: cảnh báo cho biết AI có thể tạo hình ảnh, video, giọng nói giả mạo. Người xem không nên tự kết luận một video là thật chỉ vì mặt và giọng giống, cũng không nên kết luận người thật trong video có liên quan. Cách kiểm chứng đúng là tìm thông báo trên kênh chính thức của chính người đó hoặc đơn vị của họ; không có xác nhận ở kênh chính thức thì coi nội dung là chưa xác thực, và báo cáo Fanpage theo hạng mục giả mạo, lừa đảo kèm đường link, ảnh chụp màn hình.',
        ],
      },
      {
        heading: 'Đã chuyển tiền hoặc đã khai thông tin cá nhân thì làm gì ngay?',
        bullets: [
          'Dừng mọi giao dịch, không chuyển thêm tiền dưới bất kỳ hình thức nào, kể cả khi đối tượng nói chỉ còn một khoản cuối để hoàn tất lễ hoặc để được hoàn tiền. Theo khuyến cáo chính thức, nhanh chóng liên hệ ngân hàng hoặc đơn vị cung cấp dịch vụ thanh toán để thông báo, đề nghị hỗ trợ theo quy định.',
          'Giữ đầy đủ bằng chứng trước khi đối tượng xóa tài khoản: tin nhắn, lịch sử cuộc gọi, đường link, tên tài khoản, Fanpage, số điện thoại, số tài khoản ngân hàng, mã QR, nội dung chuyển khoản và tài liệu liên quan, để cung cấp cho cơ quan công an khi trình báo. Chụp màn hình kèm đường link hồ sơ, không chỉ chụp phần nội dung chat.',
          'Báo cáo Fanpage, tài khoản trên Facebook, TikTok, Zalo theo đúng hạng mục giả mạo, lừa đảo; nếu Fanpage dùng hình ảnh, giọng nói của bạn, người thân hoặc thương hiệu của bạn, chuẩn bị giấy tờ, bằng chứng quyền sở hữu hình ảnh, thương hiệu để hồ sơ báo cáo có căn cứ.',
          'Nếu đã khai ngày tháng năm sinh, số điện thoại, địa chỉ, thông tin gia đình: đổi mật khẩu các tài khoản quan trọng nếu mật khẩu có dùng ngày sinh, bật xác thực hai yếu tố, cảnh báo người thân về khả năng có tài khoản giả mạo chính bạn nhắn vay tiền, và không xác thực bất kỳ yêu cầu chuyển tiền nào chỉ bằng chi tiết cá nhân đúng.',
          'Kể cho người thân ngay, kể cả khi đối tượng đã dặn giữ bí mật và kể cả khi số tiền còn nhỏ. Việc người thân biết sớm giúp chặn khoản chuyển tiếp theo và giúp nạn nhân không tự xoay xở một mình với áp lực “lấy lại tiền đã mất”.',
        ],
      },
      {
        heading: 'Giới hạn cần nhớ',
        paragraphs: [
          'Cảnh báo ngày 08/12/2026 của Công an xã Đại Phước là khuyến cáo phòng ngừa về một phương thức, thủ đoạn; cảnh báo không nêu số vụ, số nạn nhân, tổng thiệt hại và không kết luận về bất kỳ Fanpage, cá nhân cụ thể nào. Khoản tiền “có thể tăng dần từ vài triệu đến hàng chục, thậm chí hàng trăm triệu đồng” là mức cảnh báo về diễn biến thủ đoạn, không phải thống kê thiệt hại đã xác minh tại địa phương.',
          'Crisis Shield không đánh giá niềm tin tâm linh của bất kỳ ai và không khẳng định mọi dịch vụ tử vi, phong thủy đều là lừa đảo. Phần việc của Crisis Shield nằm ở phía nền tảng: kiểm tra miễn phí hồ sơ Fanpage, tài khoản giả mạo hình ảnh, giọng nói, thương hiệu hoặc đăng nội dung lừa đảo, xử lý qua kênh báo cáo chính thức kèm bằng chứng và báo giá rõ ràng trước khi bắt đầu; Crisis Shield không yêu cầu mật khẩu hay mã OTP qua tin nhắn và không hứa gỡ được mọi Fanpage trong mọi trường hợp.',
        ],
      },
    ],
    related: ['deepfake-goi-video-gia-mao-nguoi-than-facebook-zalo-chiem-tai-khoan', 'go-tai-khoan-dung-anh-dai-dien-gia-mao-vay-tien-lua-ban-be', 'bi-lo-so-dien-thoai-cccd-tren-mang-xa-hoi-phai-lam-gi'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ xử lý Fanpage, tài khoản giả mạo, nội dung lừa đảo' },
  },

  {
    slug: 'meta-canh-bao-phu-huynh-instagram-tai-khoan-nghi-tong-tien-anh-rieng-tu-thanh-thieu-nien',
    kind: 'tin-tuc',
    publishedAt: '2026-12-28T03:05:00+07:00',
    sourceLabel: 'Meta Newsroom (about.fb.com), thông cáo “Continuing Our Fight Against Sextortion: Educating Teens and Empowering Parents” đăng ngày 08/12/2026: Instagram bắt đầu gửi cảnh báo cho phụ huynh đang giám sát khi con tương tác với tài khoản có khả năng liên quan lừa đảo tống tiền bằng ảnh riêng tư (sextortion) — gồm tài khoản chỉ có điểm giống các tài khoản đã bị gỡ vì hành vi này nhưng chưa có bằng chứng vi phạm; cảnh báo hiện có trên Instagram cho phụ huynh giám sát tại Mỹ, Anh, Canada và Australia, Meta nói hy vọng mở rộng sớm hơn nhưng chưa công bố ngày áp dụng cho Việt Nam. Cùng thông cáo, Meta cho biết tuần trước đó hãng đã thông báo tự động gỡ hơn 1,8 triệu tài khoản bị nghi liên quan tống tiền bằng ảnh riêng tư từ Nigeria và Bờ Biển Ngà trong ba tháng, đồng thời phối hợp cơ quan thực thi pháp luật trong một chiến dịch chung tại Tây Phi — đây là số liệu Meta tự công bố',
    sourceUrl: 'https://about.fb.com/news/2026/12/meta-continues-fight-against-sextortion-educating-teens-and-empowering-parents/',
    title: 'Chính sách Meta: Instagram bắt đầu cảnh báo phụ huynh khi con tương tác với tài khoản nghi tống tiền bằng ảnh riêng tư — Việt Nam chưa nằm trong đợt đầu',
    description: 'Ngày 08/12/2026, Meta thông báo Instagram đã triển khai cảnh báo mới cho phụ huynh đang giám sát tài khoản của con: khi thanh thiếu niên nhận thông báo an toàn vì sắp theo dõi, đang trò chuyện hoặc vừa tương tác với tài khoản bị nghi liên quan lừa đảo tống tiền bằng ảnh riêng tư, phụ huynh giám sát cũng nhận được cảnh báo cùng lúc kèm hướng dẫn hỗ trợ con. Đợt đầu chỉ gồm Mỹ, Anh, Canada và Australia; Meta chưa công bố ngày áp dụng tại Việt Nam và cảnh báo chỉ gửi tới phụ huynh đã bật giám sát. Crisis Shield phân tích riêng ý nghĩa thật của thay đổi này: giá trị lớn nhất không nằm ở việc “bắt quả tang” mà ở việc phá vỡ sự im lặng, xấu hổ mà kẻ tống tiền dựa vào — và phụ huynh tại Việt Nam cần chuẩn bị cuộc trò chuyện, cài đặt riêng tư và quy trình giữ bằng chứng ngay từ bây giờ thay vì chờ tính năng về nước.',
    excerpt: 'Cảnh báo mới của Instagram không chứng minh con đã gửi ảnh riêng tư hay đã bị tống tiền. Nó chỉ là một tín hiệu để phụ huynh mở lời đúng lúc — trước khi kẻ gian dùng sự xấu hổ và sợ hãi để ép con im lặng, chuyển tiền hoặc gửi thêm ảnh.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/meta-canh-bao-phu-huynh-instagram-tai-khoan-nghi-tong-tien-anh-rieng-tu-thanh-thieu-nien.svg',
    keywords: ['instagram cảnh báo phụ huynh tài khoản nghi tống tiền ảnh riêng tư', 'con bị đe dọa phát tán ảnh riêng tư phải làm gì', 'sextortion thanh thiếu niên instagram meta 2026', 'phụ huynh giám sát instagram con an toàn', 'gỡ ảnh nhạy cảm bị đăng không đồng ý facebook instagram'],
    tags: ['Chính sách Meta', 'Bảo mật tài khoản', 'Lừa đảo', 'Quyền riêng tư'],
    intro: [
      'Ngày 08/12/2026, Meta đăng thông cáo trên Meta Newsroom về đợt cập nhật mới chống lừa đảo tống tiền bằng ảnh riêng tư (sextortion) nhắm vào thanh thiếu niên. Điểm mới đáng chú ý nhất không phải một nút bấm mới cho người dùng phổ thông, mà là một kênh thông tin mới trong gia đình: khi Instagram gửi thông báo an toàn cho thanh thiếu niên về một tài khoản đáng ngờ, phụ huynh đang giám sát tài khoản của con cũng nhận được cảnh báo tương ứng, kèm giải thích chuyện gì đã xảy ra và cách hỗ trợ con.',
      'Crisis Shield ghi lại đúng thông tin Meta đã công bố ngày 08/12/2026, tách riêng phần phân tích về giới hạn của tính năng — đợt đầu chưa gồm Việt Nam, chỉ phụ huynh đã bật giám sát mới nhận cảnh báo, và tài khoản bị gắn cờ ở hai trong ba tình huống mới chỉ là tài khoản có điểm giống tài khoản tống tiền đã bị gỡ, chưa có bằng chứng vi phạm — cùng phần việc phụ huynh tại Việt Nam làm được ngay hôm nay mà không cần chờ tính năng.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Meta đã công bố ngày 08/12/2026',
        bullets: [
          'Cảnh báo phụ huynh mới được xây dựng trên các thông báo an toàn (Safety Notices) Instagram vốn đã gửi cho thanh thiếu niên. Từ đợt cập nhật này, mỗi khi thanh thiếu niên nhận một trong ba thông báo dưới đây, phụ huynh đang giám sát cũng nhận cảnh báo cùng lúc.',
          'Tình huống một: thanh thiếu niên định theo dõi một tài khoản có khả năng liên quan lừa đảo tống tiền bằng ảnh riêng tư — Instagram hiện cửa sổ nhắc thận trọng khi theo dõi người không quen biết, đồng thời báo cho phụ huynh giám sát.',
          'Tình huống hai: thanh thiếu niên đang trò chuyện với một tài khoản như vậy — Instagram hiện cửa sổ nhắc cảnh giác với lừa đảo và kiểm tra kỹ hồ sơ, đồng thời báo cho phụ huynh giám sát.',
          'Tình huống ba: thanh thiếu niên vừa tương tác với một tài khoản đã bị Meta gỡ vì tống tiền bằng ảnh riêng tư — Instagram thông báo cho thanh thiếu niên kèm cách nhận hỗ trợ, và nay báo cho phụ huynh giám sát cùng thời điểm.',
          'Meta định nghĩa rõ phạm vi gắn cờ: tài khoản đáng ngờ là tài khoản có một số điểm giống các tài khoản đã bị gỡ vì tống tiền bằng ảnh riêng tư, nhưng Meta chưa thấy bằng chứng về hành vi vi phạm. Cảnh báo vì vậy là tín hiệu thận trọng, không phải kết luận tài khoản kia là kẻ tống tiền, và càng không phải bằng chứng thanh thiếu niên đã gửi ảnh riêng tư hay đã bị hại.',
          'Cảnh báo hiện có trên Instagram cho phụ huynh giám sát tại Mỹ, Anh, Canada và Australia. Meta nói hy vọng mở rộng rộng hơn trong thời gian sớm nhưng thông cáo ngày 08/12/2026 không nêu ngày áp dụng cho Việt Nam hay các nước khác. Meta khuyến khích phụ huynh bật giám sát của phụ huynh để nhận các cảnh báo này cùng các thông tin, kiểm soát khác.',
          'Cùng thông cáo, Meta cho biết tuần trước đó hãng đã thông báo tự động gỡ hơn 1,8 triệu tài khoản bị nghi liên quan tống tiền bằng ảnh riêng tư từ Nigeria và Bờ Biển Ngà trong ba tháng, và phối hợp cơ quan thực thi pháp luật trong một chiến dịch chung chống tội phạm tống tiền bằng ảnh riêng tư tại Tây Phi. Đây là số liệu và mô tả do Meta tự công bố; Crisis Shield không có điều kiện kiểm chứng độc lập con số này.',
          'Phần còn lại của thông cáo là giáo dục phòng ngừa: video hướng dẫn nhận diện dấu hiệu tống tiền bằng ảnh riêng tư nhắm tới nam thanh niên và thiếu niên nam — nhóm Meta nói thường là mục tiêu của thủ đoạn này — cùng nội dung giáo dục cho thanh thiếu niên xây dựng với hội đồng thanh niên của NoFiltr và chiến dịch Know2Protect của Bộ An ninh Nội địa Mỹ. Thông điệp xuyên suốt Meta nêu: nạn nhân không có lỗi và không đơn độc.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: kẻ tống tiền dựa vào im lặng, cảnh báo phá vỡ đúng điểm đó',
        paragraphs: [
          'Crisis Shield phân tích: tống tiền bằng ảnh riêng tư khác lừa đảo chuyển tiền thông thường ở thứ kẻ gian nắm giữ. Tiền chỉ là một yêu cầu; đòn bẩy thật là sự xấu hổ và nỗi sợ gia đình, nhà trường biết chuyện. Kẻ gian thường bắt đầu bằng một tài khoản giả mạo người trẻ, hấp dẫn, làm quen nhanh, chuyển cuộc trò chuyện sang kênh riêng tư hơn, dụ gửi ảnh riêng tư, rồi lập tức đổi giọng: đe dọa gửi ảnh cho bạn bè, người thân nếu không chuyển tiền, mua thẻ quà tặng hoặc gửi thêm ảnh. Nạn nhân càng im lặng và làm theo, yêu cầu tiếp theo càng đến nhanh, vì mỗi lần chuyển tiền đều chứng minh đòn bẩy còn tác dụng.',
          'Đặt trong cơ chế đó, cảnh báo cho phụ huynh có giá trị ở thời điểm nó xuất hiện. Hai trong ba tình huống kích hoạt cảnh báo — sắp theo dõi, đang trò chuyện với tài khoản đáng ngờ — nằm ở giai đoạn trước khi thiệt hại xảy ra, khi một cuộc trò chuyện bình tĩnh trong gia đình còn ngăn được bước tiếp theo. Tình huống thứ ba, tương tác với tài khoản đã bị gỡ, giúp phụ huynh biết con có thể đang lo sợ một mình ngay cả khi kẻ gian đã bị nền tảng xử lý. Nói cách khác, tính năng này không thay phụ huynh giám sát từng tin nhắn; nó tạo ra một lý do chính đáng, đúng lúc để mở lời — thứ nhiều gia đình thiếu nhất khi chủ đề là ảnh riêng tư.',
          'Giới hạn cũng phải nói thẳng. Thứ nhất, Việt Nam chưa nằm trong đợt đầu công bố ngày 08/12/2026, và Meta chưa nêu ngày mở rộng, nên phụ huynh trong nước hôm nay không thể trông vào cảnh báo này. Thứ hai, chỉ phụ huynh đã bật giám sát mới nhận cảnh báo; tài khoản thanh thiếu niên không liên kết giám sát thì không có ai được báo. Thứ ba, gắn cờ dựa trên điểm giống hành vi của tài khoản đã bị gỡ: một tài khoản mới tinh, chưa giống mẫu nào Meta đã thấy, có thể không kích hoạt cảnh báo nào, và cuộc trò chuyện bị chuyển sang ứng dụng khác thì cảnh báo của Instagram không đi theo được. Thứ tư, cảnh báo đến tay phụ huynh chỉ có tác dụng nếu phản ứng đầu tiên là bảo vệ con, không phải tra hỏi, tịch thu điện thoại hay trách móc — phản ứng làm con xấu hổ thêm sẽ dạy con giấu kỹ hơn ở lần sau, đúng điều kẻ tống tiền mong muốn.',
        ],
      },
      {
        heading: 'Phụ huynh tại Việt Nam làm gì ngay, không chờ tính năng',
        bullets: [
          'Mở cuộc trò chuyện trước khi có sự cố, bằng câu nói rõ ràng và không đe dọa: nếu có người lạ dụ gửi ảnh riêng tư rồi đe dọa, đó là tội phạm tống tiền, con không có lỗi, và việc đầu tiên là nói với bố mẹ hoặc người lớn đáng tin cậy — không chuyển tiền, không gửi thêm ảnh, không tự xóa cuộc trò chuyện. Thỏa thuận trước một “câu cầu cứu” đơn giản để con dùng khi khó mở lời trực tiếp.',
          'Cùng con rà soát cài đặt riêng tư trên Instagram, Facebook, TikTok: tài khoản để riêng tư, chỉ người quen biết mới theo dõi và nhắn tin được, tắt hiển thị trạng thái hoạt động và vị trí nếu không cần, kiểm tra danh sách người theo dõi, đang theo dõi để gỡ tài khoản lạ, tài khoản mới lập, tài khoản dùng ảnh người mẫu, người nổi tiếng. Bật xác thực hai yếu tố cho tài khoản của con và của chính phụ huynh, vì tài khoản bị chiếm quyền cũng là đường kẻ gian lấy ảnh, danh bạ bạn bè để tống tiền.',
          'Dạy con ba dấu hiệu dừng lại ngay: người mới quen khen ngợi, tỏ tình quá nhanh và đòi chuyển sang ứng dụng nhắn tin khác; yêu cầu giữ bí mật với gia đình; bất kỳ yêu cầu gửi ảnh riêng tư, chuyển tiền, mua thẻ quà tặng kèm đe dọa. Gặp một trong ba dấu hiệu, dừng trả lời và báo người lớn — không cần tự xác minh tài khoản kia thật hay giả.',
          'Nếu con đã bị đe dọa: giữ nguyên bằng chứng gồm tên tài khoản, đường link hồ sơ, ảnh chụp màn hình cuộc trò chuyện, số điện thoại, số tài khoản nhận tiền nếu có; không chuyển tiền, không gửi thêm ảnh, không xóa tài khoản hay tin nhắn trước khi lưu bằng chứng. Báo cáo tài khoản ngay trong ứng dụng, chặn liên lạc sau khi đã lưu bằng chứng, và trình báo cơ quan công an nơi cư trú khi có đe dọa, tống tiền — xử lý người đe dọa thuộc cơ quan chức năng, không phải việc gia đình tự thương lượng.',
          'Nếu ảnh riêng tư đã bị đăng hoặc bị đe dọa đăng: báo cáo nội dung ngay trên nền tảng theo mục ảnh riêng tư, khỏa thân không đồng ý; đồng thời tìm hiểu kênh ngăn phát tán lại như StopNCII.org cho người trưởng thành và các kênh bảo vệ trẻ em tương ứng cho người dưới 18 tuổi, vì gỡ một bài đăng không tự ngăn bản sao xuất hiện ở nơi khác. Gia đình không tự liên hệ, trả tiền cho tài khoản đe dọa để “mua lại” ảnh — không có gì bảo đảm ảnh bị xóa sau khi trả tiền.',
        ],
      },
      {
        heading: 'Giới hạn cần nhớ',
        paragraphs: [
          'Thông cáo ngày 08/12/2026 của Meta không công bố lịch mở rộng cảnh báo phụ huynh ra ngoài Mỹ, Anh, Canada và Australia, nên việc phụ huynh tại Việt Nam chưa thấy tính năng này là đúng với thông tin đã công bố, không phải lỗi cài đặt. Con số hơn 1,8 triệu tài khoản bị gỡ là số liệu Meta tự công bố về tài khoản bị nghi liên quan, không phải số vụ tống tiền đã được cơ quan chức năng kết luận, và không nói lên mức độ rủi ro cụ thể tại Việt Nam.',
          'Cảnh báo của nền tảng, khi về tới Việt Nam, cũng không thay thế được cuộc trò chuyện trong gia đình và việc trình báo khi có đe dọa thật. Nếu ảnh riêng tư của bạn hoặc người thân đang bị đăng, bị đe dọa đăng trên Facebook, Instagram, TikTok, Crisis Shield kiểm tra hồ sơ miễn phí trước, chỉ xử lý qua kênh báo cáo chính thức của nền tảng kèm bằng chứng, và báo giá gỡ bài rõ ràng trước khi bắt đầu; Crisis Shield không yêu cầu mật khẩu hay mã OTP qua tin nhắn và không thương lượng, trả tiền thay gia đình cho tài khoản tống tiền.',
        ],
      },
    ],
    related: ['bi-dang-anh-nhay-cam-rieng-tu-khong-dong-y-go-khan-cap-facebook-tiktok', 'meta-siet-tai-khoan-thanh-thieu-nien-facebook-instagram-xac-dinh-do-tuoi', 'quang-cao-hack-zalo-doc-trom-tin-nhan-chong-thu-thap-anh-rieng-tu-tong-tien-da-nang'],
    serviceLink: { href: '/dich-vu-go-bai-viet', label: 'Xem dịch vụ gỡ bài, ảnh riêng tư bị đăng không đồng ý' },
  },

  {
    slug: 'meta-tu-chuyen-trung-tam-tai-khoan-thanh-meta-account-facebook-instagram',
    kind: 'tin-tuc',
    publishedAt: '2026-12-27T22:05:00+07:00',
    sourceLabel: 'Meta Newsroom (about.fb.com), thông cáo “Meta Account: The Simpler Way to Access Your Apps and Devices” đăng ngày 23/04/2026: Trung tâm tài khoản (Accounts Center) sẽ tự động được cập nhật thành Meta Account trong khoảng một năm, người dùng được thông báo khi việc chuyển đổi diễn ra; mật khẩu, xác thực hai yếu tố và email được quản lý tập trung, khóa mật khẩu (passkey) dùng được trên Instagram bên cạnh Facebook và Messenger, WhatsApp chỉ tham gia nếu đã thêm vào Trung tâm tài khoản hoặc tự chọn thêm sau; người dùng có thể giữ các Meta Account riêng cho từng ứng dụng. Bối cảnh cuối tháng 12/2026: Storyboard18 đăng ngày 24/12/2026 phân tích đợt chuyển đổi tự động này, nêu không có lựa chọn ở lại hệ thống cũ, hồ sơ trong cùng Meta Account có thể đăng nhập lẫn nhau theo tính năng “Logging in with profiles” và việc tách hồ sơ không đảo ngược phần thông tin đã kết hợp trước đó theo trang trợ giúp của Meta được bài báo dẫn lại',
    sourceUrl: 'https://about.fb.com/news/2026/04/meta-account/',
    title: 'Chính sách Meta: Trung tâm tài khoản tự chuyển thành Meta Account cho Facebook, Instagram — không cần bấm đồng ý, nhưng cần rà soát hồ sơ nào đang đăng nhập lẫn nhau',
    description: 'Meta đã thông báo từ ngày 23/04/2026 rằng Trung tâm tài khoản sẽ tự động được cập nhật thành Meta Account trong khoảng một năm và người dùng chỉ được thông báo khi việc chuyển đổi diễn ra. Cuối tháng 12/2026, khi đợt chuyển đổi tiếp tục tới tay nhiều người dùng, Storyboard18 phân tích điểm ít được chú ý: không có lựa chọn ở lại hệ thống cũ, các hồ sơ trong cùng một Meta Account có thể đăng nhập lẫn nhau, và tách hồ sơ ra sau đó không đảo ngược phần thông tin đã kết hợp. Crisis Shield phân tích riêng hệ quả bảo mật cho người dùng Facebook, Instagram tại Việt Nam: một mật khẩu, một email khôi phục và một phiên đăng nhập bị chiếm có thể chạm tới nhiều hồ sơ cùng lúc, nên việc cần làm ngay khi thấy thông báo chuyển đổi là rà soát danh sách hồ sơ, quyền đăng nhập chéo và tách riêng tài khoản công việc khỏi tài khoản cá nhân.',
    excerpt: 'Thấy thông báo “Meta Account đã sẵn sàng” không có nghĩa tài khoản bị hack, cũng không cần bấm xác nhận qua đường link nào. Điều cần kiểm tra là hồ sơ Facebook, Instagram, Threads nào đang nằm chung một Meta Account và hồ sơ nào có quyền đăng nhập vào hồ sơ còn lại.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/meta-tu-chuyen-trung-tam-tai-khoan-thanh-meta-account-facebook-instagram.svg',
    keywords: ['meta account là gì trung tâm tài khoản tự chuyển đổi', 'facebook instagram chung một meta account đăng nhập lẫn nhau', 'tách instagram khỏi meta account facebook', 'thông báo your meta account is here có phải lừa đảo', 'bảo mật facebook instagram passkey xác thực hai yếu tố'],
    tags: ['Chính sách Meta', 'Bảo mật tài khoản', 'Bị hack', 'Đình chỉ 180 ngày'],
    intro: [
      'Ngày 23/04/2026, Meta đăng thông cáo trên Meta Newsroom giới thiệu Meta Account bản cải tiến, xây dựng trên Trung tâm tài khoản (Accounts Center) hiện tại. Theo thông cáo, Trung tâm tài khoản sẽ tự động được cập nhật thành Meta Account, đợt triển khai diễn ra dần trong khoảng một năm và người dùng sẽ được thông báo khi tài khoản của mình được chuyển đổi. Meta nói trải nghiệm dùng ứng dụng hằng ngày không thay đổi; thay đổi nằm ở cách đăng nhập và nơi quản lý các cài đặt dùng chung.',
      'Cuối tháng 12/2026, khi thông báo chuyển đổi tiếp tục xuất hiện trên Facebook và Instagram của nhiều người dùng, Storyboard18 đăng bài phân tích ngày 24/12/2026 về mặt còn lại của thay đổi này: người dùng không được hỏi ý kiến trước và không có lựa chọn ở lại hệ thống Trung tâm tài khoản cũ. Crisis Shield ghi lại đúng thông tin Meta đã công bố, tách riêng phần phân tích của Storyboard18 và phần phân tích của Crisis Shield về rủi ro chiếm quyền liên kết, đình chỉ lan từ hồ sơ này sang hồ sơ khác và cách rà soát ngay sau khi tài khoản được chuyển đổi.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Meta đã công bố ngày 23/04/2026',
        bullets: [
          'Trung tâm tài khoản tự động được cập nhật thành Meta Account trong đợt triển khai kéo dài khoảng một năm; mọi ứng dụng, thiết bị đang nằm trong Trung tâm tài khoản sẽ xuất hiện trong Meta Account và người dùng được thông báo khi việc này diễn ra. Meta không nêu trong thông cáo lịch chuyển đổi riêng cho từng quốc gia, trong đó có Việt Nam.',
          'Meta Account hỗ trợ Facebook, Instagram, Messenger, Threads, Meta AI, kính AI và tai nghe Meta Quest. WhatsApp là tùy chọn: nếu trước đây đã thêm WhatsApp vào Trung tâm tài khoản thì WhatsApp được chuyển theo và vẫn gỡ ra được bất cứ lúc nào; nếu chưa thêm, WhatsApp vẫn tách riêng như hiện nay và tin nhắn, cuộc gọi cá nhân vẫn được mã hóa đầu cuối theo thông cáo.',
          'Người dùng có thể đặt một mật khẩu duy nhất để đăng nhập các ứng dụng, thiết bị của mình thay vì nhớ nhiều mật khẩu. Khóa mật khẩu (passkey) — đăng nhập bằng vân tay, nhận diện khuôn mặt hoặc mật khẩu thiết bị — dùng được trên Instagram bên cạnh Facebook và Messenger; passkey của WhatsApp được quản lý riêng trong WhatsApp.',
          'Các cài đặt dùng chung giữa các ứng dụng được quản lý tập trung trong Meta Account, gồm mật khẩu, xác thực hai yếu tố và địa chỉ email gắn với tài khoản. Cài đặt riêng của từng ứng dụng vẫn nằm trong ứng dụng đó, ví dụ ai xem được bài viết Facebook là cài đặt của Facebook, ai gắn thẻ bạn trong ảnh Instagram là cài đặt của Instagram.',
          'Không bắt buộc gom mọi ứng dụng vào một Meta Account: Meta nói người dùng có thể có Meta Account riêng cho từng ứng dụng hoặc thiết bị, ví dụ một Meta Account cho Facebook và một Meta Account khác cho hồ sơ Instagram, và có thể giữ WhatsApp tách riêng.',
        ],
      },
      {
        heading: 'Phân tích của Storyboard18 ngày 24/12/2026: điểm cần chú ý không nằm ở giao diện mới',
        bullets: [
          'Storyboard18 nêu người dùng được thông báo sau khi Trung tâm tài khoản đã chuyển thành Meta Account, thay vì được hỏi phê duyệt trước; không có lựa chọn từ chối đợt chuyển đổi hay ở lại hệ thống cũ. Muốn tách hồ sơ, người dùng phải tự vào cài đặt Meta Account, chọn Manage account, chọn hồ sơ muốn tách rồi chọn “Move out of this Meta Account”.',
          'Theo trang trợ giúp của Meta được Storyboard18 dẫn lại, các hồ sơ trong cùng một Meta Account có thể dùng để đăng nhập lẫn nhau qua tính năng “Logging in with profiles”, và mặc định các hồ sơ trong cùng Meta Account có thể đăng nhập vào nhau; với một số Meta Account, Meta tự động cho phép mọi hồ sơ đăng nhập lẫn nhau. Người dùng có thể chọn hồ sơ nào được đăng nhập vào hồ sơ nào, và quyền này không nhất thiết hai chiều.',
          'Cũng theo trang trợ giúp được dẫn lại, sau khi một hồ sơ được gỡ khỏi Meta Account, Meta sẽ ngừng kết hợp thông tin giữa các hồ sơ cho các mục đích đã nêu trong vòng bảy ngày; phần thông tin đã kết hợp trước đó vẫn giữ nguyên trạng thái đã kết hợp. Tách hồ sơ vì vậy ngăn việc kết hợp tiếp theo, không đảo ngược toàn bộ quá khứ.',
          'Storyboard18 kể một sự cố được báo cáo với tòa soạn: một nhân viên từng quản lý tài khoản Instagram của tổ chức, sau khi nghỉ việc và đăng xuất, đồng nghiệp còn quyền truy cập tài khoản tổ chức vẫn mở được hồ sơ Instagram cá nhân của người đã nghỉ trên một thiết bị khác mà không cần nhập mật khẩu của hồ sơ cá nhân đó. Đây là sự cố do một tòa soạn ghi nhận và đặt câu hỏi về cách quyền đăng nhập chéo được cấu hình; thông tin đã công bố không kèm phản hồi xác nhận của Meta về trường hợp cụ thể này, và bài viết này không coi đó là kết luận về mọi tài khoản.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: gom đăng nhập làm một điểm yếu chạm tới nhiều hồ sơ',
        paragraphs: [
          'Crisis Shield phân tích: Meta Account không tự nó làm tài khoản yếu đi — passkey và xác thực hai yếu tố quản lý tập trung là cải tiến thật. Rủi ro nằm ở thói quen cũ đi theo cấu trúc mới. Trước đây, Facebook và Instagram tách nhau còn là một lớp đệm vô tình: mất mật khẩu Instagram chưa chắc mất Facebook. Khi các hồ sơ nằm chung một Meta Account với một mật khẩu, một email khôi phục và quyền đăng nhập lẫn nhau, một phiên đăng nhập bị chiếm, một email khôi phục bị mất quyền kiểm soát hoặc một thiết bị quản trị nhiễm mã độc có thể chạm tới nhiều hồ sơ trong cùng một lần. Người bán hàng, chủ Fanpage và nhân viên agency là nhóm chịu hệ quả rõ nhất, vì hồ sơ cá nhân, hồ sơ công việc và tài khoản khách hàng thường nằm chung trên một chiếc điện thoại.',
          'Hệ quả thứ hai đã quen thuộc với khách hàng của Crisis Shield từ thời Trung tâm tài khoản: liên kết làm sự cố lan truyền. Facebook bị đình chỉ 180 ngày có thể kéo theo Instagram liên kết bị đình chỉ theo, và ngược lại việc kháng nghị phải xử lý đúng hồ sơ gốc gây ra đình chỉ. Meta Account giữ nguyên logic liên kết đó dưới tên mới, cộng thêm quyền đăng nhập chéo mặc định. Vì vậy câu hỏi quan trọng sau khi chuyển đổi không phải “giao diện mới trông thế nào” mà là “hồ sơ nào đang nằm chung với hồ sơ nào, và hồ sơ nào mở được hồ sơ còn lại”.',
          'Hệ quả thứ ba là lừa đảo ăn theo thông báo thật. Đợt chuyển đổi tự động tạo ra một mẫu thông báo chính thức mà kẻ gian sao chép được: email hoặc tin nhắn “xác nhận Meta Account”, “kích hoạt tài khoản Meta để tránh bị khóa” kèm đường link đăng nhập giả. Theo thông cáo của Meta, việc chuyển đổi diễn ra tự động và người dùng được thông báo khi nó diễn ra — không có bước bấm link xác nhận, nhập mật khẩu hay cung cấp mã xác thực để “hoàn tất chuyển đổi”. Bất kỳ yêu cầu nào như vậy đều nằm ngoài quy trình Meta đã công bố.',
        ],
      },
      {
        heading: 'Việc cần làm ngay khi thấy thông báo chuyển sang Meta Account',
        bullets: [
          'Mở cài đặt Meta Account ngay trong ứng dụng Facebook hoặc Instagram chính thức, không bấm đường link trong email, tin nhắn. Liệt kê toàn bộ hồ sơ đang nằm trong Meta Account: Facebook, Instagram, Threads, Messenger, Meta AI và thiết bị; hồ sơ nào không nhận ra hoặc không còn dùng thì gỡ ra và kiểm tra lại phiên đăng nhập.',
          'Kiểm tra quyền đăng nhập chéo giữa các hồ sơ (“Logging in with profiles”): chỉ giữ quyền đăng nhập lẫn nhau cho những hồ sơ bạn thật sự cần chuyển đổi nhanh; hồ sơ công việc, tài khoản khách hàng và hồ sơ cá nhân nên tách thành các Meta Account riêng theo đúng lựa chọn Meta đã công bố, thay vì để mặc định mở lẫn nhau.',
          'Rà soát ba thứ nay quản lý tập trung: email khôi phục còn truy cập được và là email của chính bạn; mật khẩu đủ mạnh, không dùng lại từ dịch vụ khác; xác thực hai yếu tố đã bật và phương thức dự phòng còn dùng được. Cân nhắc tạo passkey trên thiết bị chính vì passkey không bị lừa nhập vào trang đăng nhập giả như mật khẩu và mã OTP.',
          'Kiểm tra nơi đang đăng nhập trên từng hồ sơ và đăng xuất khỏi phiên, thiết bị không nhận ra, đặc biệt trên máy tính, điện thoại từng cho người khác mượn hoặc từng cài ứng dụng không rõ nguồn gốc. Đổi mật khẩu sau khi đăng xuất các phiên lạ, không đổi trước rồi để phiên lạ tiếp tục tồn tại.',
          'Với đội ngũ và agency: khi nhân viên nghỉ việc, việc đăng xuất khỏi tài khoản công việc là chưa đủ. Cần gỡ hồ sơ, thiết bị của người đó khỏi Meta Account liên quan, thu hồi quyền đăng nhập chéo, đổi mật khẩu và kiểm tra lại danh sách quản trị Fanpage, BM — đúng bài học từ sự cố Storyboard18 ghi nhận.',
        ],
      },
      {
        heading: 'Giới hạn cần nhớ',
        paragraphs: [
          'Thông cáo ngày 23/04/2026 của Meta không công bố lịch chuyển đổi theo quốc gia, nên việc tài khoản tại Việt Nam đã thấy Meta Account hay vẫn thấy Trung tâm tài khoản phụ thuộc đợt triển khai dần trong khoảng một năm; chưa thấy thông báo không có nghĩa tài khoản có vấn đề. Bài phân tích của Storyboard18 là quan điểm và ghi nhận của một tòa soạn về quyền riêng tư, quyền truy cập và dữ liệu quảng cáo, không phải kết luận của cơ quan quản lý hay xác nhận của Meta về từng trường hợp cụ thể.',
          'Nếu Facebook bị đình chỉ 180 ngày kéo theo Instagram liên kết, hoặc một hồ sơ trong Meta Account bị chiếm quyền và lan sang các hồ sơ còn lại, chi phí đánh giá hồ sơ của Crisis Shield được báo riêng qua tin nhắn sau khi xem tình trạng liên kết, thông báo đình chỉ và bằng chứng chiếm quyền cụ thể, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['instagram-bi-dinh-chi-theo-facebook-180-ngay-accounts-center', 'facebook-bi-hack-bat-xac-thuc-hai-yeu-to', 'meta-xoa-vinh-vien-ho-so-phu-facebook-chuyen-quyen-nhom-fanpage'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, chiếm quyền liên kết' },
  },


  {
    slug: 'tai-khoan-facebook-gia-mao-nguoi-anh-nuoi-em-thu-khoa-keu-goi-quyen-gop-dak-po',
    kind: 'tin-tuc',
    publishedAt: '2026-12-27T17:05:00+07:00',
    sourceLabel: 'Báo Dân Việt (danviet.vn), bài “Công an xã Đak Pơ cảnh báo chiêu trò mạo danh người anh nuôi em trai tốt nghiệp thủ khoa” đăng ngày 27/12/2026 lúc 11:49 GMT+7, đưa cảnh báo của Công an xã Đak Pơ, tỉnh Gia Lai: sau khi câu chuyện anh Nguyễn Ngọc Nhất Thương nhiều năm nuôi em trai Nguyễn Ngọc Thạch ăn học đến tốt nghiệp thủ khoa lan tỏa trên mạng xã hội, một số tài khoản Facebook giả mạo anh Thương đã xuất hiện, dùng tên gọi, hình ảnh và thông tin liên quan để tạo lòng tin; công an thông tin anh Thương chỉ dùng duy nhất một tài khoản Facebook chính chủ mang tên “Thuong Em” và khuyến cáo kiểm tra kỹ danh tính trước khi tương tác, chia sẻ, đặc biệt trước khi chuyển tiền cho tài khoản chưa được xác thực',
    sourceUrl: 'https://danviet.vn/cong-an-xa-dak-po-canh-bao-chieu-tro-mao-danh-nguoi-anh-nuoi-em-trai-tot-nghiep-thu-khoa-d1485839.html',
    title: 'Tài khoản Facebook giả mạo người anh nuôi em tốt nghiệp thủ khoa để kêu gọi quyên góp: Công an xã Đak Pơ cảnh báo — câu chuyện thật, nhân vật thật vẫn có thể dẫn tới tài khoản nhận tiền giả',
    description: 'Ngày 27/12/2026, Báo Dân Việt đưa cảnh báo của Công an xã Đak Pơ (Gia Lai): sau khi câu chuyện anh Nguyễn Ngọc Nhất Thương nhiều năm nuôi em trai Nguyễn Ngọc Thạch ăn học, em Thạch tốt nghiệp thủ khoa toàn khóa 57 Học viện Kỹ thuật Quân sự, lan tỏa trên mạng xã hội, một số tài khoản Facebook giả mạo anh Thương đã xuất hiện, sao chép tên, hình ảnh và thông tin từ trang chính chủ để tạo lòng tin, hướng tới kêu gọi quyên góp, hỗ trợ bằng tiền. Công an thông tin anh Thương chỉ sử dụng duy nhất một tài khoản Facebook chính chủ mang tên “Thuong Em”. Crisis Shield phân tích riêng vì sao câu chuyện càng thật, càng xúc động thì tài khoản giả càng dễ qua mặt người muốn giúp, và cách kiểm chứng tài khoản nhận tiền trước khi chuyển.',
    excerpt: 'Câu chuyện có thật, nhân vật có thật, hình ảnh cũng thật — nhưng tài khoản đang kêu gọi quyên góp có thể không phải của người trong câu chuyện. Công an xã Đak Pơ vừa cảnh báo các tài khoản Facebook giả mạo anh Nguyễn Ngọc Nhất Thương và công bố tài khoản chính chủ duy nhất của anh.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/tai-khoan-facebook-gia-mao-nguoi-anh-nuoi-em-thu-khoa-keu-goi-quyen-gop-dak-po.svg',
    keywords: ['tài khoản facebook giả mạo kêu gọi quyên góp', 'công an đak pơ cảnh báo mạo danh nhất thương', 'giả mạo người anh nuôi em thủ khoa facebook', 'kiểm chứng tài khoản quyên góp trước khi chuyển tiền', 'tài khoản chính chủ thuong em'],
    tags: ['Giả mạo thương hiệu', 'Lừa đảo', 'Bảo mật tài khoản'],
    intro: [
      'Ngày 27/12/2026 lúc 11:49, Báo Dân Việt đăng bài “Công an xã Đak Pơ cảnh báo chiêu trò mạo danh người anh nuôi em trai tốt nghiệp thủ khoa”, đưa cảnh báo của Công an xã Đak Pơ, tỉnh Gia Lai. Theo bài báo, những ngày gần đây câu chuyện anh Nguyễn Ngọc Nhất Thương ở xã Đak Pơ dành nhiều năm chăm lo, nuôi em trai Nguyễn Ngọc Thạch ăn học được chia sẻ rộng rãi; em Thạch vừa tốt nghiệp thủ khoa toàn khóa 57, Học viện Kỹ thuật Quân sự và được phong quân hàm trung úy.',
      'Lợi dụng sự quan tâm đó, một số đối tượng đã lập các tài khoản Facebook giả mạo anh Nguyễn Ngọc Nhất Thương, sử dụng tên gọi, hình ảnh và thông tin liên quan đến câu chuyện để tạo lòng tin với người dùng. Crisis Shield ghi lại đúng cảnh báo đã công bố, rồi tách riêng phần phân tích: vì sao những câu chuyện nhân văn lan tỏa nhanh là mảnh đất thuận lợi nhất cho tài khoản giả mạo kêu gọi quyên góp, và người muốn giúp cần kiểm chứng điều gì trước khi chuyển tiền.',
    ],
    sections: [
      {
        heading: 'Thông tin Công an xã Đak Pơ đã công bố qua Báo Dân Việt ngày 27/12/2026',
        bullets: [
          'Sau khi câu chuyện về anh Nguyễn Ngọc Nhất Thương và em trai Nguyễn Ngọc Thạch lan tỏa trên mạng xã hội, một số tài khoản Facebook giả mạo anh Thương đã xuất hiện, dùng tên gọi, hình ảnh và thông tin liên quan đến câu chuyện để tạo lòng tin.',
          'Theo Công an xã Đak Pơ, các đối tượng lừa đảo thường lợi dụng những câu chuyện có sức lan tỏa, đánh vào lòng trắc ẩn và tâm lý muốn giúp đỡ người gặp hoàn cảnh khó khăn để chiếm đoạt tài sản: khi một câu chuyện được quan tâm, chia sẻ rộng rãi, đối tượng nhanh chóng tạo tài khoản giả mạo, sao chép hình ảnh, nội dung từ trang cá nhân chính chủ rồi đăng thông tin kêu gọi quyên góp, hỗ trợ bằng tiền.',
          'Để người dân tránh nhầm lẫn, Công an xã Đak Pơ thông tin anh Nguyễn Ngọc Nhất Thương hiện chỉ sử dụng duy nhất một tài khoản mạng xã hội Facebook chính chủ mang tên “Thuong Em”, tại địa chỉ https://www.facebook.com/share/1KEZDo2VHd/ — mọi tài khoản khác mang tên, hình ảnh của anh đều không phải tài khoản chính chủ theo thông tin này.',
          'Giới hạn của thông tin đã công bố: cảnh báo không nêu số tài khoản giả mạo cụ thể, số người đã chuyển tiền hay số tiền thiệt hại; đây là cảnh báo phòng ngừa trước nguy cơ kêu gọi quyên góp giả mạo, bài viết này không bổ sung số liệu từ vụ việc khác.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức của Công an xã Đak Pơ',
        bullets: [
          'Kiểm tra kỹ danh tính tài khoản trước khi tương tác, chia sẻ, đặc biệt là trước khi chuyển tiền cho các tài khoản chưa được xác thực.',
          'Không vội tin những bài viết kêu gọi quyên góp trên các trang cá nhân không rõ nguồn gốc.',
          'Tuyệt đối không cung cấp thông tin cá nhân, mã OTP, thông tin tài khoản ngân hàng hoặc truy cập các đường link lạ theo yêu cầu của người không quen biết.',
          'Khi phát hiện tài khoản có dấu hiệu giả mạo, sử dụng hình ảnh người khác để kêu gọi quyên góp hoặc có hành vi lừa đảo, lưu lại thông tin, hình ảnh, đường link liên quan và thông báo cho cơ quan Công an gần nhất để được tiếp nhận, xử lý theo quy định.',
          'Dịp cuối năm, khi nhu cầu chia sẻ, hỗ trợ hoàn cảnh khó khăn được cộng đồng quan tâm, cần tỉnh táo, kiểm chứng thông tin trước khi tham gia hoạt động từ thiện, quyên góp trên không gian mạng.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: câu chuyện càng thật, tài khoản giả càng dễ được tin',
        paragraphs: [
          'Crisis Shield phân tích: thủ đoạn này khác các Fanpage từ thiện giả mạo dùng ảnh người bệnh, trẻ mồ côi không rõ danh tính ở một điểm then chốt — ở đây mọi thứ người xem kiểm tra được đều là thật. Nhân vật có thật, câu chuyện có thật, báo chí đưa tin thật, hình ảnh sao chép từ trang chính chủ cũng là ảnh thật. Người muốn giúp tra cứu tên nhân vật sẽ thấy hàng loạt bài báo xác nhận câu chuyện, và chính sự xác nhận đó vô tình trở thành “bằng chứng” cho tài khoản giả đang đứng trước mặt họ, dù các bài báo không hề xác nhận tài khoản đó.',
          'Khoảng trống nằm ở khâu cuối cùng: tài khoản nhận tiền. Câu chuyện thật không tự động chứng minh người đang nhắn tin với bạn là nhân vật trong câu chuyện, càng không chứng minh số tài khoản ngân hàng trong bài kêu gọi thuộc về người đó. Đối tượng giả mạo chỉ cần sao chép được bề mặt — tên, ảnh, vài bài đăng — trong vài phút, trong khi người xem thường kiểm chứng ở tầng câu chuyện rồi dừng lại, không kiểm chứng tiếp ở tầng tài khoản. Cảnh báo của Công an xã Đak Pơ cắt đúng khoảng trống này bằng cách công bố duy nhất một tài khoản chính chủ: từ thời điểm đó, mọi tài khoản còn lại tự động nằm ngoài vòng tin cậy, bất kể ảnh và nội dung giống đến đâu.',
          'Thời điểm cũng là một phần của thủ đoạn. Câu chuyện lan tỏa mạnh nhất trong vài ngày đầu, khi cảm xúc của cộng đồng đang cao và nhu cầu “làm một việc tốt ngay” mạnh nhất; tài khoản giả xuất hiện đúng cửa sổ đó, trước khi nhân vật chính kịp lên tiếng đính chính. Cuối năm càng thuận lợi vì quyên góp, hỗ trợ hoàn cảnh khó khăn là hành vi quen thuộc, ít ai thấy lạ khi thấy một bài kêu gọi. Người bị mạo danh chịu thiệt hai lớp: tiền của người ủng hộ bị chiếm đoạt dưới tên mình, và uy tín cá nhân bị kéo vào những lời kêu gọi mình không hề đưa ra.',
        ],
      },
      {
        heading: 'Cách kiểm chứng trước khi chuyển tiền cho một lời kêu gọi quyên góp',
        bullets: [
          'Tìm tài khoản chính chủ từ nguồn độc lập, không từ chính bài kêu gọi: bài báo, trang cơ quan, tổ chức đã đưa tin về nhân vật, hoặc thông báo của công an địa phương như trường hợp này. Tài khoản tự giới thiệu “trang chính thức” trong phần mô tả không phải bằng chứng.',
          'Đối chiếu ba thứ trên tài khoản định chuyển tiền: lịch sử hoạt động có trước thời điểm câu chuyện lan tỏa hay mới lập vài ngày; nội dung có phải chỉ sao chép lại bài đăng, hình ảnh của trang chính chủ; và tên chủ tài khoản ngân hàng nhận tiền có khớp với nhân vật, tổ chức được công bố hay là một cái tên hoàn toàn khác.',
          'Hỏi ngược qua kênh chính chủ: nhắn vào tài khoản chính chủ đã được công bố, hoặc liên hệ cơ quan, tổ chức đứng tên chương trình để hỏi họ có đang kêu gọi quyên góp qua tài khoản, số tài khoản đó hay không. Chậm một ngày để hỏi không làm mất ý nghĩa của khoản giúp, nhưng chuyển nhầm thì tiền thường không quay lại được.',
          'Không cung cấp mã OTP, mật khẩu, thông tin thẻ cho bất kỳ “thủ tục xác nhận quyên góp”, “hoàn tiền ủng hộ” hay “nhận quà tri ân” nào đi kèm bài kêu gọi; quyên góp thật chỉ cần bạn chuyển tiền đi, không cần bạn chứng minh danh tính bằng mã xác thực ngân hàng.',
          'Khi thấy tài khoản nghi giả mạo: chụp màn hình bài đăng, đường link tài khoản, số tài khoản ngân hàng được đăng kèm, báo cáo tài khoản đó trên Facebook theo diện giả mạo người khác, đồng thời thông báo cơ quan Công an gần nhất theo khuyến cáo chính thức — nhất là khi tài khoản đang tích cực kêu gọi chuyển tiền.',
        ],
      },
      {
        heading: 'Nếu bạn là người bị giả mạo kêu gọi quyên góp',
        bullets: [
          'Lên tiếng đính chính ngay trên tài khoản chính chủ và ghim bài đính chính: nêu rõ bạn chỉ dùng tài khoản nào, có hay không kêu gọi quyên góp, và nếu có thì duy nhất số tài khoản nào. Nhờ người thân, bạn bè, trang cộng đồng đã chia sẻ câu chuyện chia sẻ lại bài đính chính để nó chạy kịp tốc độ của tài khoản giả.',
          'Báo cáo từng tài khoản giả mạo trên Facebook theo diện mạo danh, kèm đường link tài khoản chính chủ và bằng chứng hình ảnh, nội dung bị sao chép; lưu lại toàn bộ đường link, ảnh chụp màn hình trước khi tài khoản giả bị xóa hoặc đổi tên, vì đó là chứng cứ khi trình báo công an.',
          'Trình báo cơ quan Công an nơi cư trú khi tài khoản giả đã kêu gọi, nhận tiền dưới tên bạn, kèm danh sách tài khoản giả, số tài khoản ngân hàng chúng đăng và các bài kêu gọi đã chụp lại — như cách Công an xã Đak Pơ đã vào cuộc cảnh báo trong trường hợp này.',
          'Khóa chặt tài khoản chính chủ trong lúc bị chú ý: đổi mật khẩu mạnh riêng, bật xác thực hai yếu tố, kiểm tra phiên đăng nhập lạ, vì giai đoạn câu chuyện lan tỏa cũng là lúc tài khoản thật dễ bị nhắm tới để chiếm quyền, biến giả mạo thành chiếm đoạt thật.',
        ],
      },
      {
        heading: 'Giới hạn cần nhớ',
        paragraphs: [
          'Cảnh báo của Công an xã Đak Pơ là khuyến cáo phòng ngừa; thông tin đã công bố không nêu số tài khoản giả mạo, số nạn nhân hay thiệt hại, và không khẳng định anh Nguyễn Ngọc Nhất Thương có hay không nhu cầu nhận hỗ trợ qua kênh chính chủ. Điều chắc chắn rút ra được chỉ gồm hai điểm: anh Thương chỉ dùng duy nhất một tài khoản Facebook chính chủ mang tên “Thuong Em” theo thông tin công an công bố, và mọi lời kêu gọi quyên góp dưới tên, hình ảnh của anh từ tài khoản khác đều cần bị coi là chưa xác thực cho tới khi được kiểm chứng qua kênh chính chủ.',
          'Nếu cá nhân, Fanpage hoặc tổ chức của bạn đang bị giả mạo để kêu gọi quyên góp, bán hàng hoặc chiếm đoạt tiền của người ủng hộ, khách hàng, chi phí đánh giá hồ sơ của Crisis Shield được báo riêng qua tin nhắn sau khi xem bằng chứng tài khoản giả mạo và thiệt hại cụ thể, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['fanpage-tu-thien-gia-mao-dip-tet-cong-an-quang-ninh-canh-bao-quyen-gop', 'go-tai-khoan-dung-anh-dai-dien-gia-mao-vay-tien-lua-ban-be', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ xử lý tài khoản giả mạo, nội dung bôi nhọ sai sự thật' },
  },


  {
    slug: 'ma-doc-file-lich-hop-thiep-moi-tai-lieu-cong-viec-tu-tai-khoan-dong-nghiep-bi-chiem-dai-phuoc',
    kind: 'tin-tuc',
    publishedAt: '2026-12-27T12:05:00+07:00',
    sourceLabel: 'Trang thông tin điện tử xã Đại Phước, Đồng Nai (daiphuoc.dongnai.gov.vn), bài “Cảnh giác thủ đoạn phát tán mã độc qua file lịch họp, thiệp mời, tài liệu công việc” đăng ngày 14/12/2026, đưa cảnh báo của Công an xã Đại Phước: đối tượng chiếm quyền tài khoản Zalo, Facebook của một người trong cơ quan hoặc nhóm trò chuyện, dùng chính tài khoản đó gửi tệp đính kèm dạng “lịch họp online”, “danh sách khen thưởng cuối năm”, “thiệp mời sự kiện”; mã độc có thể đánh cắp dữ liệu nội bộ, chiếm quyền tài khoản ngân hàng và chiếm đoạt tiền; khuyến cáo không mở tệp không rõ nguồn gốc kể cả từ tài khoản người quen, liên hệ trực tiếp người gửi để xác minh, không cung cấp OTP, mật khẩu, ghi nhớ nguyên tắc “3 KHÔNG - 2 NHỚ”',
    sourceUrl: 'http://daiphuoc.dongnai.gov.vn/vi/news/thong-tin-tuyen-truyen/canh-giac-thu-doan-phat-tan-ma-doc-qua-file-lich-hop-thiep-moi-tai-lieu-cong-viec-1962.html',
    title: 'Mã độc giả file “lịch họp”, “thiệp mời”, “danh sách khen thưởng” gửi từ tài khoản đồng nghiệp bị chiếm: Công an xã Đại Phước cảnh báo — vì sao người gửi là người quen vẫn chưa đủ để mở tệp?',
    description: 'Ngày 14/12/2026, Công an xã Đại Phước (Đồng Nai) cảnh báo thủ đoạn phát tán mã độc qua tệp giả dạng lịch họp online, danh sách khen thưởng cuối năm, thiệp mời sự kiện và tài liệu công việc. Điểm nguy hiểm nằm ở người gửi: đối tượng chiếm quyền tài khoản Zalo, Facebook của một người trong cơ quan hoặc nhóm trò chuyện rồi dùng chính tài khoản đó gửi tệp, lợi dụng tâm lý tin người quen và thói quen mở nhanh tài liệu. Mã độc có thể đánh cắp dữ liệu nội bộ, chiếm quyền tài khoản ngân hàng và chiếm đoạt tiền. Crisis Shield phân tích riêng vì sao “đúng tài khoản đồng nghiệp” không còn là bằng chứng an toàn, và quy trình xác minh hai kênh trước khi mở tệp trong nhóm làm việc, nhóm quản trị Fanpage.',
    excerpt: 'Tệp đính kèm đến từ đúng tài khoản Zalo, Facebook của đồng nghiệp, trong đúng nhóm làm việc, với cái tên rất quen: lịch họp online, danh sách khen thưởng cuối năm, thiệp mời sự kiện. Theo cảnh báo của Công an xã Đại Phước ngày 14/12/2026, đó có thể là mã độc gửi đi từ một tài khoản đã bị chiếm quyền.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/ma-doc-file-lich-hop-thiep-moi-tai-lieu-cong-viec-tu-tai-khoan-dong-nghiep-bi-chiem-dai-phuoc.svg',
    keywords: ['mã độc file lịch họp thiệp mời tài liệu công việc', 'tài khoản đồng nghiệp bị chiếm gửi file mã độc zalo facebook', 'công an đại phước cảnh báo mã độc danh sách khen thưởng cuối năm', 'không mở file đính kèm từ tài khoản người quen', '3 không 2 nhớ phòng lừa đảo mạng'],
    tags: ['Bị hack', 'Lừa đảo', 'Bảo mật tài khoản', 'Rò rỉ dữ liệu'],
    intro: [
      'Ngày 14/12/2026, Trang thông tin điện tử xã Đại Phước (Đồng Nai) đăng bài “Cảnh giác thủ đoạn phát tán mã độc qua file lịch họp, thiệp mời, tài liệu công việc”, đưa cảnh báo của Công an xã Đại Phước. Theo cảnh báo, các đối tượng thường chiếm quyền kiểm soát tài khoản Zalo, Facebook của một người trong cơ quan hoặc nhóm trò chuyện, sau đó sử dụng chính tài khoản này để gửi các tệp tin đính kèm có nội dung như “lịch họp online”, “danh sách khen thưởng cuối năm”, “thiệp mời sự kiện” đến những người khác.',
      'Crisis Shield ghi nhận và phân tích cảnh báo này ngày 27/12/2026 vì nó khác các bài mã độc giả tuyển dụng, hóa đơn hay tài liệu ôn thi đã viết trước đó ở một điểm quyết định: mồi nhử không đến từ người lạ. Nó đến từ tài khoản thật của đồng nghiệp, người quen trong nhóm — thứ mà hầu hết chúng ta vẫn dùng làm bằng chứng an toàn để mở tệp. Bài viết ghi lại đúng nội dung cảnh báo chính thức, rồi tách riêng phần phân tích của Crisis Shield.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Công an xã Đại Phước đã công bố ngày 14/12/2026',
        bullets: [
          'Thủ đoạn: đối tượng chiếm quyền kiểm soát tài khoản Zalo, Facebook của một người trong cơ quan hoặc nhóm trò chuyện, rồi dùng chính tài khoản đó gửi tệp đính kèm giả dạng “lịch họp online”, “danh sách khen thưởng cuối năm”, “thiệp mời sự kiện” và các tài liệu công việc tương tự cho những người còn lại.',
          'Cơ chế gây hại theo cảnh báo: lợi dụng tâm lý tin tưởng người quen và thói quen mở nhanh tài liệu trên máy tính, điện thoại, người nhận dễ tải xuống hoặc mở tệp mà không kiểm tra nguồn gốc. Khi đó, mã độc có thể âm thầm đánh cắp dữ liệu nội bộ, chiếm quyền kiểm soát tài khoản ngân hàng và thực hiện hành vi chiếm đoạt tiền trong tài khoản.',
          'Cảnh báo nhấn mạnh người dân cần nâng cao cảnh giác với tệp đính kèm qua Zalo, Facebook hoặc các nền tảng mạng xã hội khác, kể cả khi tin nhắn được gửi từ tài khoản của người quen.',
          'Giới hạn của thông tin đã công bố: đây là cảnh báo phòng ngừa, không nêu số nạn nhân, số tiền thiệt hại, tên cơ quan, nhóm cụ thể hay định dạng tệp mã độc; bài viết này không bổ sung các chi tiết đó từ vụ việc khác.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức trong cảnh báo',
        bullets: [
          'Không tùy tiện mở, tải xuống tệp đính kèm không rõ nguồn gốc, kể cả tệp được gửi từ tài khoản người quen.',
          'Chủ động liên hệ trực tiếp với người gửi để xác minh tính xác thực của tài liệu trước khi mở hoặc tải về.',
          'Không truy cập đường link lạ, không cài đặt ứng dụng không rõ nguồn gốc theo hướng dẫn từ tin nhắn.',
          'Không cung cấp mã OTP, mật khẩu ngân hàng và thông tin cá nhân cho bất kỳ ai qua điện thoại hoặc mạng xã hội.',
          'Khi phát hiện tài khoản của mình có dấu hiệu bị chiếm quyền kiểm soát hoặc nghi ngờ bị lừa đảo, kịp thời trình báo cơ quan Công an nơi gần nhất để được hướng dẫn, hỗ trợ xử lý.',
          'Nguyên tắc “3 KHÔNG - 2 NHỚ”: không bấm vào đường link lạ; không cung cấp thông tin bảo mật; không chuyển tiền theo yêu cầu đáng ngờ; nhớ kiểm chứng thông tin qua các kênh chính thống và nhớ trình báo cơ quan Công an khi phát hiện dấu hiệu nghi vấn.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: khi “đúng người gửi” không còn là bằng chứng an toàn',
        paragraphs: [
          'Crisis Shield phân tích: phần lớn lời khuyên phòng mã độc trước đây dựa vào việc nhận diện người lạ — địa chỉ email lạ, tài khoản mới lập, link rút gọn không rõ đích. Kịch bản trong cảnh báo này vô hiệu hóa toàn bộ lớp kiểm tra đó. Tài khoản gửi là tài khoản thật, có lịch sử trò chuyện thật, nằm trong nhóm làm việc thật, và tên tệp khớp đúng nhịp công việc cuối năm: lịch họp, danh sách khen thưởng, thiệp mời sự kiện. Thứ duy nhất bị thay đổi là người đang điều khiển tài khoản — và đó là thứ người nhận không nhìn thấy được từ màn hình chat.',
          'Hệ quả là điểm kiểm chứng phải dịch chuyển: từ “ai gửi?” sang “việc này có đúng quy trình thường lệ không, và người gửi có xác nhận được qua một kênh khác không?”. Một tệp lịch họp thật thường đi kèm thông báo họp qua kênh chính thức của cơ quan, doanh nghiệp; một danh sách khen thưởng thật thường có văn bản, quyết định hoặc thông báo nội bộ đối chiếu được. Tệp chỉ xuất hiện trong nhóm chat, kèm lời giục mở ngay, yêu cầu bật macro, cài phần mềm hoặc đăng nhập lại để xem nội dung là tệp phải dừng lại — bất kể avatar người gửi quen đến đâu.',
          'Mùa cuối năm làm rủi ro này cao hơn vì mật độ tệp công việc thật tăng mạnh: tổng kết, khen thưởng, lịch trực Tết, thiệp mời tất niên. Kẻ gian không cần bịa ra một nhu cầu mới; chúng chỉ cần chen một tệp giả vào dòng tệp thật đang chảy mỗi ngày, đúng lúc mọi người mở tài liệu nhanh nhất và ít kiểm tra nhất. Với nhóm quản trị Fanpage, BM, hậu quả còn nhân lên: một máy quản trị nhiễm mã độc từ tệp “kế hoạch truyền thông Tết” có thể lộ đồng thời phiên Facebook cá nhân, quyền Fanpage và tài khoản quảng cáo đang đăng nhập trên cùng máy.',
        ],
      },
      {
        heading: 'Quy trình xác minh hai kênh trước khi mở tệp trong nhóm làm việc',
        bullets: [
          'Dừng ở tên tệp: lịch họp, khen thưởng, thiệp mời gửi ngoài nhịp thông báo thường lệ, gửi vào giờ lạ, hoặc người gửi vốn không phụ trách việc đó — đều là lý do để chưa mở, dù tài khoản là của đồng nghiệp.',
          'Xác minh qua kênh thứ hai: gọi điện trực tiếp theo số đã lưu, hỏi trực tiếp tại nơi làm việc, hoặc nhắn qua một kênh khác với kênh vừa gửi tệp. Không xác minh bằng cách nhắn lại ngay trong chính cuộc trò chuyện đó, vì nếu tài khoản đã bị chiếm, người trả lời “đúng rồi, mở đi” cũng là đối tượng.',
          'Hỏi một câu chỉ người thật mới trả lời khớp ngữ cảnh: nội dung chính của tệp, ai chủ trì cuộc họp, văn bản nào ban hành danh sách. Câu trả lời vòng vo, thúc giục hoặc né tránh là tín hiệu dừng hẳn và cảnh báo cả nhóm.',
          'Kiểm tra yêu cầu đi kèm tệp: bật macro, tắt phần mềm diệt virus, cài ứng dụng, quét mã QR, đăng nhập lại Facebook, Zalo, ngân hàng để “xem tài liệu” — bất kỳ yêu cầu nào trong số này đều đủ để không mở tệp trên máy đang giữ quyền quản trị, tài khoản ngân hàng.',
          'Nếu người gửi xác nhận không hề gửi tệp: coi tài khoản của họ đã bị chiếm. Cảnh báo ngay trong nhóm bằng kênh khác, yêu cầu mọi người không mở tệp, và hỗ trợ chủ tài khoản đổi mật khẩu, đăng xuất các phiên lạ, bật xác thực hai yếu tố từ thiết bị an toàn.',
        ],
      },
      {
        heading: 'Đã mở tệp hoặc nghi máy nhiễm mã độc: thứ tự xử lý',
        bullets: [
          'Ngắt kết nối Internet của máy nghi nhiễm, không tiếp tục đăng nhập thêm tài khoản quan trọng trên máy đó và không đổi mật khẩu ngay trên chính máy nghi nhiễm.',
          'Từ một thiết bị an toàn khác: đổi mật khẩu Facebook, Zalo, thư điện tử chính và ngân hàng điện tử nếu có liên quan; đăng xuất khỏi mọi phiên đăng nhập không nhận ra; bật xác thực hai yếu tố bằng ứng dụng xác thực; kiểm tra email, số điện thoại khôi phục có bị thay đổi không.',
          'Liên hệ ngân hàng qua tổng đài chính thức nếu thấy giao dịch lạ hoặc nghi thông tin ngân hàng đã lộ, yêu cầu khóa, tạm khóa và hỗ trợ ngăn chặn giao dịch đang chờ xử lý.',
          'Cảnh báo nhóm làm việc, nhóm quản trị bằng kênh khác ngoài tài khoản, máy nghi nhiễm, vì tệp mã độc có thể đã được gửi tiếp dưới tên của chính bạn; đồng thời rà soát quyền quản trị Fanpage, BM, tài khoản quảng cáo nếu máy đó từng dùng để quản trị.',
          'Lưu giữ tệp đã nhận, tin nhắn, thời gian gửi, ảnh chụp màn hình và trình báo cơ quan Công an nơi gần nhất theo đúng khuyến cáo chính thức, nhất là khi có thiệt hại tài sản hoặc dữ liệu nội bộ bị lộ.',
        ],
      },
      {
        heading: 'Phòng ngừa cho cơ quan, doanh nghiệp và đội quản trị Fanpage',
        paragraphs: [
          'Crisis Shield khuyến nghị biến việc xác minh thành quy ước của nhóm thay vì phụ thuộc vào sự cẩn thận của từng người: tài liệu chính thức chỉ phát hành qua một kênh cố định đã thống nhất; tệp gửi trong nhóm chat luôn kèm thông báo đối chiếu trên kênh đó; ai nhận tệp bất thường có quyền — và được khuyến khích — gọi xác minh mà không bị coi là làm chậm việc. Một quy ước đơn giản như vậy cắt đứt đúng lợi thế của thủ đoạn này, vì đối tượng chiếm được một tài khoản nhưng không chiếm được quy trình của cả nhóm.',
          'Lớp phòng thủ thứ hai nằm ở chính các tài khoản thành viên: mật khẩu riêng cho Facebook, Zalo và thư điện tử, xác thực hai yếu tố bật cho mọi tài khoản trong nhóm làm việc, nhóm quản trị, và thói quen đăng xuất phiên lạ. Cảnh báo của Công an xã Đại Phước cho thấy mắt xích đầu tiên của chuỗi tấn công là một tài khoản bị chiếm; giữ chắc từng tài khoản thành viên vì vậy không còn là việc riêng của mỗi người, mà là điều kiện an toàn của cả nhóm.',
        ],
      },
    ],
    related: ['ma-doc-gia-tuyen-dung-hoa-don-ban-quyen-danh-cap-cookie-facebook-quang-cao-phu-tho', 'tai-lieu-on-thi-mien-phi-chiem-facebook-doi-mat-khau-van-bi-de-doa-anh-chinh-sua-da-nang', 'facebook-bi-hack-nhan-tin-vay-tien-ban-be'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, chiếm quyền' },
  },

  {
    slug: "khang-nghi-facebook-180-ngay-bi-yeu-cau-bo-sung-giay-to",
    kind: "huong-dan",
    publishedAt: "2026-12-27T10:00:00+07:00",
    title: "Kháng nghị Facebook 180 ngày bị yêu cầu bổ sung giấy tờ: gửi lại thế nào cho đúng?",
    description: "Đang kháng nghị đình chỉ 180 ngày, Facebook yêu cầu bổ sung hoặc gửi lại giấy tờ xác minh. Phân biệt yêu cầu bổ sung thật với thông báo từ chối, chuẩn bị giấy tờ khớp tên, ngày sinh và lỗi khiến hồ sơ bị trả lại lần hai.",
    excerpt: "Gửi giấy tờ rồi lại nhận yêu cầu bổ sung không có nghĩa hồ sơ đã hỏng. Đây thường là vòng xác minh thứ hai; gửi đúng thứ được yêu cầu, khớp thông tin tài khoản, quyết định kết quả hơn là gửi lại y hệt bộ cũ.",
    category: "Khôi phục Facebook",
    readTime: "6 phút",
    image: "/article-images/khang-nghi-facebook-180-ngay-bi-yeu-cau-bo-sung-giay-to.svg",
    keywords: ["kháng nghị facebook 180 ngày bổ sung giấy tờ", "facebook yêu cầu gửi lại giấy tờ xác minh", "kháng nghị đình chỉ 180 ngày xác minh bổ sung", "gửi lại cccd kháng nghị facebook bị trả hồ sơ"],
    tags: ["Đình chỉ 180 ngày", "Kháng nghị", "Giấy tờ", "Facebook"],
    intro: [
      "Nhiều người kháng nghị đình chỉ 180 ngày, gửi CCCD xong vài ngày lại nhận thông báo yêu cầu bổ sung hoặc gửi lại giấy tờ. Phản ứng thường gặp là gửi lại nguyên bộ ảnh cũ, hoặc hoảng loạn gửi thêm đủ loại giấy tờ khác nhau. Cả hai đều làm hồ sơ yếu đi: hệ thống yêu cầu bổ sung vì một điểm cụ thể chưa đạt, gửi lại thứ đã bị trả thì kết quả vẫn vậy.",
      "Bài này giúp phân biệt ba loại thông báo dễ nhầm — yêu cầu bổ sung thật, thông báo đang xét duyệt và quyết định từ chối — cách đọc đúng yêu cầu, chuẩn bị giấy tờ khớp tên, ngày sinh trên tài khoản, và những lỗi chụp, gửi khiến hồ sơ bị trả lại lần hai, lần ba cho đến khi hết hạn 180 ngày."
    ],
    sections: [
      {
        heading: "Ba thông báo dễ nhầm và cách phân biệt",
        bullets: [
          "Yêu cầu bổ sung: thông báo nêu cần thêm giấy tờ hoặc gửi lại giấy tờ rõ hơn, hồ sơ vẫn đang mở, thường kèm nút tải lên hoặc đường dẫn tiếp tục xác minh. Đây là tín hiệu hồ sơ còn sống, không phải từ chối.",
          "Đang xét duyệt: không yêu cầu thêm gì, chỉ báo đã nhận và đang xem xét. Việc cần làm là chờ, không gửi thêm giấy tờ qua kênh khác vì không có nơi tiếp nhận và dễ tạo hồ sơ trùng.",
          "Từ chối, giữ nguyên quyết định đình chỉ: thông báo nêu quyết định không thay đổi, có thể kèm lý do vi phạm. Lúc này gửi bổ sung vào cùng hồ sơ thường không còn tác dụng; cần đánh giá lại toàn bộ căn cứ trước khi tìm đường khác, thay vì bấm gửi lại theo quán tính."
        ]
      },
      {
        heading: "Đọc yêu cầu bổ sung: hệ thống đang thiếu điểm nào?",
        paragraphs: [
          "Yêu cầu bổ sung thường rơi vào vài nhóm: ảnh giấy tờ mờ, cắt góc, chói sáng không đọc được số và ngày sinh; giấy tờ không khớp tên hoặc ngày sinh khai trên tài khoản; giấy tờ hết hạn; hoặc cần thêm bằng chứng cho thấy bạn là chủ tài khoản như ảnh selfie, video selfie theo hướng dẫn trên màn hình. Đọc kỹ câu chữ trong thông báo và trên màn hình tải lên, vì đó là danh sách kiểm tra của vòng này.",
          "Nếu thông báo chỉ nói chung chung \"cần thêm thông tin\", hãy rà lại bộ đã gửi theo thứ tự: ảnh có rõ bốn góc không, tên trên giấy tờ có trùng tên tài khoản không, ngày sinh có lệch không, giấy tờ còn hạn không. Điểm lệch nào rõ nhất thì sửa điểm đó trước, đừng thay đổi mọi thứ cùng lúc khiến hồ sơ mất nhất quán với lần gửi đầu."
        ]
      },
      {
        heading: "Chuẩn bị bộ giấy tờ bổ sung cho đúng",
        bullets: [
          "Chụp giấy tờ trên nền phẳng, đủ sáng, không flash chói, thấy đủ bốn góc, không che tay lên thông tin; gửi ảnh gốc, không nén qua ứng dụng nhắn tin làm mờ chữ. Nếu giấy tờ có hai mặt và màn hình yêu cầu cả hai, gửi đủ cả hai mặt.",
          "Tên và ngày sinh: giấy tờ phải khớp thông tin tài khoản ở mức cao nhất có thể. Tên tài khoản là biệt danh, tên rút gọn hoặc ngày sinh khai sai là nguyên nhân trả hồ sơ phổ biến; trường hợp này cần kèm giải thích ngắn gọn, nhất quán và giấy tờ thứ hai hỗ trợ thay vì gửi một giấy tờ lệch hoàn toàn không lời giải thích.",
          "CCCD hết hạn hoặc đang làm lại: dùng giấy tờ còn hạn khác như hộ chiếu, giấy phép lái xe nếu màn hình chấp nhận; không gửi giấy tờ hết hạn kèm hy vọng hệ thống bỏ qua.",
          "Selfie, video selfie nếu được yêu cầu: quay theo đúng hướng dẫn trên màn hình, mặt rõ, không đeo kính râm, không dùng ảnh chụp sẵn hoặc ảnh của người khác. Đây là bước đối chiếu người thật với giấy tờ, làm sai là hồ sơ bị trả dù giấy tờ hoàn hảo."
        ]
      },
      {
        heading: "Lỗi khiến hồ sơ bị trả lại lần hai, lần ba",
        bullets: [
          "Gửi lại y hệt ảnh cũ đã bị trả vì mờ, cắt góc: hệ thống vẫn không đọc được, vòng bổ sung lặp lại và thời gian 180 ngày vẫn trôi.",
          "Mỗi lần gửi một loại giấy tờ khác nhau, tên, ngày sinh không nhất quán giữa các lần: hồ sơ trông như nhiều người khác nhau cùng kháng nghị một tài khoản.",
          "Nhờ người khác gửi giấy tờ của họ, dùng giấy tờ chỉnh sửa, ảnh chụp màn hình giấy tờ của người khác: đây là lỗi nghiêm trọng nhất, có thể khiến tài khoản bị vô hiệu hóa vĩnh viễn thay vì chỉ đình chỉ.",
          "Gửi bổ sung qua link lạ nhận qua tin nhắn, email giả danh Meta: kênh bổ sung thật chỉ nằm trong thông báo chính thức khi đăng nhập hoặc email từ địa chỉ của Meta; không bao giờ gửi CCCD, mã xác thực cho tài khoản cá nhân tự xưng hỗ trợ."
        ]
      },
      {
        heading: "Giới hạn thật và khi nào cần đánh giá lại hồ sơ",
        paragraphs: [
          "Bổ sung giấy tờ chỉ giải quyết phần xác minh danh tính. Nếu tài khoản bị đình chỉ vì vi phạm nội dung, quảng cáo hoặc hành vi, giấy tờ hoàn hảo vẫn không tự động mở khóa; quyết định cuối cùng thuộc về Meta theo chính sách của họ, không ai cam kết được kết quả hay thời gian. Điều người kháng nghị kiểm soát được là hồ sơ sạch, nhất quán và gửi đúng hạn.",
          "Nên đánh giá lại toàn bộ hồ sơ khi: bị yêu cầu bổ sung từ hai lần trở lên mà không rõ lý do, tên, ngày sinh lệch giấy tờ, tài khoản chưa đủ tuổi theo khai báo, hoặc đã nhận quyết định từ chối. Crisis Shield kiểm tra tình trạng và tư vấn hướng đi trước; giá khôi phục tài khoản báo riêng qua tin nhắn sau khi xem hồ sơ, không báo giá chung khi chưa biết tình trạng thật. Không bao giờ cung cấp mật khẩu, mã xác thực cho bất kỳ ai, kể cả người tự xưng hỗ trợ khôi phục."
        ]
      },
      {
        heading: "Câu hỏi thường gặp",
        bullets: [
          "Bị yêu cầu bổ sung có phải sắp được mở khóa không? Không chắc chắn. Đây là dấu hiệu hồ sơ đang được xét và cần thêm bằng chứng; kết quả phụ thuộc cả phần xác minh lẫn lý do đình chỉ gốc.",
          "Gửi bổ sung bao lâu có kết quả? Meta không cam kết mốc cố định cho từng hồ sơ. Gửi đúng, đủ ngay lần bổ sung đầu giúp tránh thêm vòng trả hồ sơ, là yếu tố rút ngắn thời gian thực tế nhất.",
          "Không còn giấy tờ nào khớp tên tài khoản thì sao? Cần đánh giá cụ thể mức lệch: biệt danh gần tên thật khác hẳn tên hoàn toàn khác. Đừng tự tạo giấy tờ giả; đó là đường khiến tài khoản mất vĩnh viễn.",
          "Hết hạn 180 ngày trong lúc đang bổ sung thì sao? Hạn đình chỉ là mốc tài khoản có thể bị vô hiệu hóa nếu không kháng nghị thành công; vì vậy mỗi vòng bổ sung cần gửi sớm, đúng, thay vì chờ sát hạn mới gửi lại."
        ]
      }
    ],
    related: ["facebook-dinh-chi-180-ngay-khang-nghi", "giay-to-khong-khop-ten-ngay-sinh-khang-nghi-facebook", "anh-giay-to-mo-cat-goc-selfie-khong-duoc-chap-nhan-facebook", "khang-nghi-facebook-bi-tu-choi-con-duong-nao"],
    serviceLink: {
      href: "/services/facebook-dinh-chi-180-ngay",
      label: "Xem dịch vụ hỗ trợ kháng nghị Facebook đình chỉ 180 ngày"
    }
  },

  {
    slug: "go-tai-khoan-dung-anh-dai-dien-gia-mao-vay-tien-lua-ban-be",
    kind: "huong-dan",
    publishedAt: "2026-12-27T09:56:00+07:00",
    title: "Bị lấy ảnh đại diện lập tài khoản giả vay tiền, lừa bạn bè: gỡ tài khoản giả mạo thế nào?",
    description: "Kẻ gian lấy ảnh đại diện, tên của bạn lập Facebook, Zalo, TikTok giả để nhắn vay tiền, bán hàng, lừa người quen. Cách báo cáo giả mạo đúng kênh, bằng chứng cần chuẩn bị và việc phải làm ngay để bạn bè không chuyển tiền.",
    excerpt: "Tài khoản giả dùng đúng ảnh và tên của bạn, nhắn cho bạn bè vay tiền hoặc nhờ chuyển khoản. Việc cần làm song song: cảnh báo người quen, báo cáo giả mạo kèm bằng chứng danh tính và xử lý các bản sao trên từng nền tảng.",
    category: "Gỡ bài viết",
    readTime: "6 phút",
    image: "/article-images/go-tai-khoan-dung-anh-dai-dien-gia-mao-vay-tien-lua-ban-be.svg",
    keywords: ["bị lấy ảnh đại diện lập tài khoản giả vay tiền", "gỡ tài khoản facebook giả mạo dùng ảnh của mình", "báo cáo tài khoản zalo giả mạo", "tài khoản tiktok giả mạo dùng ảnh đại diện", "giả mạo danh tính nhắn vay tiền bạn bè"],
    tags: ["Giả mạo", "Gỡ bài viết", "Facebook", "Zalo"],
    intro: [
      "Bạn bè nhắn hỏi \"sao tự nhiên vay tiền vậy\" trong khi bạn không hề nhắn. Kiểm tra mới thấy một tài khoản dùng đúng ảnh đại diện, đúng tên, thậm chí sao chép cả ảnh bìa và vài bài viết của bạn, đang nhắn cho danh sách bạn bè vay tiền, nhờ chuyển khoản hộ, bán hàng giá rẻ hoặc gửi link lạ. Đây là dạng giả mạo danh tính gây thiệt hại nhanh nhất vì người bị lừa là người quen tin tưởng bạn.",
      "Bài này tách rõ ba việc phải làm song song trong giờ đầu tiên: cảnh báo đúng người có nguy cơ chuyển tiền, báo cáo tài khoản giả mạo qua kênh chính thức của từng nền tảng với bằng chứng đủ mạnh, và rà soát xem tài khoản thật của bạn có đang bị chiếm quyền hay chỉ bị sao chép ảnh. Làm thiếu một việc, tài khoản giả bị gỡ xong vẫn có người đã chuyển tiền, hoặc gỡ tài khoản này lại mọc tài khoản khác."
    ],
    sections: [
      {
        heading: "Giờ đầu tiên: cảnh báo người quen trước, gỡ sau",
        bullets: [
          "Đăng thông báo ngắn trên tài khoản thật, ghim đầu trang: nêu rõ bạn chỉ dùng tài khoản này, không vay tiền, không nhờ chuyển khoản qua tin nhắn, ai nhận được tin nhắn vay tiền từ tài khoản mang tên bạn đều là giả mạo. Kèm ảnh chụp tài khoản giả (che số tài khoản ngân hàng nếu có) để bạn bè nhận diện.",
          "Nhắn trực tiếp cho nhóm người hay liên lạc và người từng chuyển tiền qua lại với bạn: họ là mục tiêu đầu tiên của kẻ giả mạo. Nhờ bạn bè báo cáo tài khoản giả và tuyệt đối không nhắn tin đôi co, không bấm link tài khoản giả gửi.",
          "Nếu đã có người chuyển tiền: giữ biên lai, số tài khoản nhận, thời gian chuyển và liên hệ ngay ngân hàng của người chuyển để yêu cầu tra soát, phong tỏa nếu còn kịp; đồng thời trình báo cơ quan công an nơi cư trú. Việc gỡ tài khoản giả không thay thế bước này."
        ]
      },
      {
        heading: "Phân biệt bị sao chép ảnh và bị chiếm tài khoản thật",
        paragraphs: [
          "Nếu bạn vẫn đăng nhập bình thường, mật khẩu không đổi, không có thiết bị lạ trong lịch sử đăng nhập, khả năng cao kẻ gian chỉ sao chép ảnh và thông tin công khai để lập tài khoản mới. Việc cần làm là báo cáo giả mạo và siết quyền riêng tư: ẩn danh sách bạn bè, hạn chế người lạ xem ảnh, bật xác thực hai yếu tố.",
          "Ngược lại, nếu tin nhắn vay tiền gửi đi từ chính tài khoản thật, hoặc bạn bị đăng xuất, đổi mật khẩu, đổi email, số điện thoại: đó là chiếm quyền tài khoản, phải xử lý khôi phục và bảo mật trước, vì báo cáo giả mạo không chạm được vào tài khoản thật đang bị kẻ gian cầm. Hai tình huống nhìn giống nhau nhưng đường xử lý hoàn toàn khác; xác định đúng ngay từ đầu giúp không mất thời gian."
        ]
      },
      {
        heading: "Báo cáo giả mạo trên Facebook, Zalo, TikTok: bằng chứng quyết định tốc độ",
        bullets: [
          "Facebook: mở tài khoản giả, chọn báo cáo trang cá nhân, lý do giả mạo người khác; nếu nền tảng yêu cầu xác minh, chuẩn bị giấy tờ tùy thân khớp tên, ảnh rõ mặt và link tài khoản thật của bạn. Báo cáo kèm xác minh danh tính của chính chủ có trọng lượng hơn nhiều so với báo cáo ẩn danh từ người ngoài.",
          "Zalo: mở hồ sơ tài khoản giả, dùng chức năng báo cáo với lý do giả mạo, lừa đảo; kèm ảnh chụp tin nhắn vay tiền, số điện thoại hoặc mã QR của tài khoản giả nếu hiển thị. Nhờ thêm bạn bè đã nhận tin nhắn cùng báo cáo từ phía người nhận.",
          "TikTok: báo cáo tài khoản theo lý do giả mạo danh tính, đính kèm bằng chứng bạn là chủ hình ảnh: link tài khoản chính, ảnh gốc chưa đăng hoặc giấy tờ khi được yêu cầu. Nếu tài khoản giả dùng video của bạn để bán hàng, báo cáo thêm từng video vi phạm.",
          "Giới hạn thật: nền tảng xét theo chính sách giả mạo của họ; tài khoản chỉ trùng tên, dùng ảnh khác thường khó gỡ hơn tài khoản sao chép nguyên ảnh và nhắn lừa tiền. Bằng chứng tin nhắn vay tiền, số tài khoản nhận tiền là yếu tố khiến hồ sơ được ưu tiên xét vì đã có dấu hiệu lừa đảo, không còn là tranh chấp tên gọi."
        ]
      },
      {
        heading: "Sau khi gỡ: chặn mọc lại và bảo vệ danh tính",
        bullets: [
          "Tìm kiếm định kỳ tên của bạn trên Facebook, Zalo, TikTok trong vài tuần sau đó: kẻ giả mạo thường lập tài khoản mới khi tài khoản cũ bị gỡ, nhất là khi đã lừa được tiền. Lưu sẵn bộ bằng chứng (ảnh chụp, link, giấy tờ) để báo cáo lần sau nhanh hơn.",
          "Siết quyền riêng tư tài khoản thật: ẩn danh sách bạn bè với người lạ, giới hạn người xem bài viết cũ chứa thông tin cá nhân, không đăng ảnh CCCD, vé máy bay, lịch trình. Bật xác thực hai yếu tố và kiểm tra thiết bị đăng nhập để loại trừ nguy cơ bị chiếm quyền thật.",
          "Cảnh báo bạn bè một quy tắc đơn giản: mọi yêu cầu chuyển tiền qua tin nhắn đều phải gọi điện xác nhận bằng số quen thuộc trước khi chuyển, kể cả khi tài khoản trông giống hệt người quen."
        ]
      },
      {
        heading: "Khi nào nên nhờ hỗ trợ, chi phí ra sao?",
        paragraphs: [
          "Tự báo cáo phù hợp khi chỉ có một tài khoản giả và chưa ai mất tiền. Nên nhờ hỗ trợ khi tài khoản giả xuất hiện trên nhiều nền tảng, lập lại liên tục sau khi gỡ, đã có người chuyển tiền, hoặc báo cáo tự làm bị từ chối dù đủ bằng chứng.",
          "Crisis Shield kiểm tra ca miễn phí trước khi báo giá. Giá dịch vụ gỡ bài, xử lý nội dung giả mạo công khai: Facebook, TikTok từ 1.990.000–2.990.000đ; YouTube từ 2.490.000–3.490.000đ; gỡ thông tin khỏi kết quả tìm kiếm Google 1.490.000đ cho mỗi đường dẫn. Đặt cọc 50%, hoàn cọc 100% nếu không gỡ được trong 30 ngày. Ca cấp bách, dễ xử lý thường xong trong 30 phút đến vài giờ; ca khó mất vài ngày. Chỉ đi đường chính thức của nền tảng, không hack tài khoản người khác, không báo cáo spam hàng loạt."
        ]
      },
      {
        heading: "Câu hỏi thường gặp",
        bullets: [
          "Tài khoản giả chặn tôi, không xem được để báo cáo thì sao? Nhờ bạn bè chưa bị chặn lấy link tài khoản và ảnh chụp tin nhắn; báo cáo vẫn gửi được kèm bằng chứng, không cần bạn trực tiếp mở được trang của tài khoản giả.",
          "Tôi không có giấy tờ khớp tên Facebook thì báo cáo được không? Vẫn báo cáo được bằng bằng chứng hình ảnh và tin nhắn lừa đảo, nhưng hồ sơ yếu hơn. Tên hiển thị lệch giấy tờ là lý do phổ biến khiến báo cáo giả mạo bị từ chối; cần chuẩn bị thêm bằng chứng bạn là người trong ảnh.",
          "Gỡ xong tài khoản giả có lấy lại được tiền bạn bè đã chuyển không? Không. Gỡ tài khoản chỉ chặn lừa tiếp; tiền đã chuyển phải xử lý qua ngân hàng và cơ quan công an bằng biên lai, số tài khoản nhận.",
          "Có nên nhắn tin dọa tài khoản giả không? Không nên. Kẻ gian thường xóa dấu vết hoặc đổi tên, đổi ảnh ngay khi bị phát hiện, khiến bằng chứng yếu đi. Giữ bằng chứng và báo cáo lặng lẽ hiệu quả hơn."
        ]
      }
    ],
    related: ["tai-khoan-gia-mao-thuong-hieu-facebook-tiktok", "facebook-bi-hack-nhan-tin-vay-tien-ban-be", "go-bai-boc-phot-trong-nhom-zalo-telegram", "dau-hieu-lua-dao-dich-vu-lay-lai-tai-khoan-facebook"],
    serviceLink: {
      href: "/dich-vu-go-bai-viet",
      label: "Xem dịch vụ gỡ bài viết, xử lý giả mạo, kiểm tra ca miễn phí"
    }
  },

  {
    slug: "go-bai-boc-phot-trong-nhom-zalo-telegram",
    kind: "huong-dan",
    publishedAt: "2026-12-27T09:52:00+07:00",
    title: "Bị bóc phốt trong nhóm Zalo, Telegram: gỡ bài thế nào khi không phải quản trị viên?",
    description: "Bài bóc phốt sai sự thật lan trong nhóm Zalo, Telegram kín thì báo cáo ở đâu, cần bằng chứng gì và giới hạn thật khi nền tảng không có nút gỡ như Facebook? Quy trình chính thức và cách chặn lan sang nơi khác.",
    excerpt: "Nhóm Zalo, Telegram không có cơ chế gỡ bài công khai như Facebook. Người bị bóc phốt vẫn có đường chính thức, nhưng phải đi đúng thứ tự: giữ bằng chứng, làm việc với quản trị nhóm, báo cáo nền tảng và chặn bản sao lan ra ngoài.",
    category: "Gỡ bài viết",
    readTime: "6 phút",
    image: "/article-images/go-bai-boc-phot-trong-nhom-zalo-telegram.svg",
    keywords: ["gỡ bài bóc phốt trong nhóm zalo", "bị bóc phốt trong nhóm telegram phải làm sao", "báo cáo tin nhắn sai sự thật zalo", "gỡ nội dung bôi nhọ telegram", "bị đăng ảnh thông tin cá nhân trong nhóm zalo"],
    tags: ["Gỡ bài viết", "Zalo", "Telegram", "Bóc phốt"],
    intro: [
      "Một bài bóc phốt đăng trên Facebook còn có nút báo cáo và đường dẫn công khai để theo dõi. Nhưng khi nội dung sai sự thật nằm trong nhóm Zalo của khu dân cư, nhóm phụ huynh, nhóm đồng nghiệp hay kênh Telegram vài nghìn thành viên, nhiều người lúng túng: không phải quản trị viên, không xóa được tin nhắn của người khác, chụp màn hình gửi đi khắp nơi chỉ làm bài lan thêm.",
      "Bài này đi theo đúng thứ tự xử lý mà Crisis Shield áp dụng cho các ca nhóm kín: giữ bằng chứng trước khi nội dung bị sửa hoặc thu hồi, làm việc với quản trị nhóm bằng yêu cầu cụ thể, báo cáo qua kênh chính thức của từng nền tảng, và song song chặn các bản sao đã lan sang Facebook, TikTok, Google. Mỗi bước đều có giới hạn thật cần biết trước để không mất thời gian vào đường không có kết quả."
    ],
    sections: [
      {
        heading: "Bước 1: giữ bằng chứng trước khi yêu cầu gỡ",
        bullets: [
          "Chụp màn hình toàn cảnh: tên nhóm, số thành viên, tên và ảnh đại diện tài khoản đăng, thời gian đăng, toàn bộ nội dung và các bình luận, lượt chuyển tiếp nếu thấy. Chụp thêm trang thông tin nhóm và hồ sơ người đăng để xác định đúng tài khoản.",
          "Quay màn hình ngắn thao tác mở nhóm, cuộn tới bài viết: video liền mạch có giá trị hơn ảnh cắt rời khi cần chứng minh nội dung từng tồn tại trong nhóm đó.",
          "Lưu link mời nhóm, tên người dùng (username) Telegram hoặc số điện thoại Zalo nếu hiển thị. Nội dung trong nhóm kín có thể bị thu hồi bất cứ lúc nào; không có bằng chứng thì cả quản trị nhóm lẫn nền tảng đều khó xử lý.",
          "Không tự đăng bài đính chính kèm ảnh chụp vào nhóm khác để \"minh oan\": mỗi lần đăng lại là một bản sao mới, và người xem thường chỉ nhớ nội dung bóc phốt."
        ]
      },
      {
        heading: "Bước 2: làm việc với quản trị nhóm bằng yêu cầu cụ thể",
        paragraphs: [
          "Với nhóm Zalo và nhóm Telegram, quản trị viên là người xóa được tin nhắn và gỡ thành viên nhanh nhất. Hãy nhắn riêng cho quản trị viên, nêu rõ: tin nhắn nào, đăng lúc nào, sai ở điểm nào, bằng chứng đúng sự thật là gì, và yêu cầu cụ thể gồm xóa tin nhắn, gỡ hoặc cảnh cáo tài khoản đăng, ghim thông báo đính chính ngắn nếu nhóm đã đọc rộng.",
          "Giữ giọng điệu bình tĩnh và ngắn gọn. Quản trị nhóm thường là người quen, trưởng nhóm phụ huynh hoặc admin cộng đồng; một yêu cầu rõ ràng kèm bằng chứng có cơ hội được xử lý trong vài giờ, trong khi tranh cãi công khai trong nhóm thường khiến bài bóc phốt được đẩy lên và chụp lại nhiều hơn. Nếu quản trị viên chính là người đăng hoặc bao che, chuyển thẳng sang bước báo cáo nền tảng và lưu lại việc đã từng yêu cầu gỡ."
        ]
      },
      {
        heading: "Bước 3: báo cáo qua kênh chính thức của Zalo và Telegram",
        bullets: [
          "Zalo: nhấn giữ tin nhắn hoặc mở hồ sơ tài khoản đăng để dùng chức năng báo cáo (report) trong ứng dụng, chọn lý do phù hợp như thông tin sai sự thật, quấy rối hoặc lộ thông tin cá nhân; đồng thời báo cáo cả nhóm nếu nhóm chuyên đăng nội dung bôi nhọ. Zalo xét duyệt theo quy định cộng đồng của nền tảng, không cam kết thời gian phản hồi cho từng báo cáo.",
          "Telegram: dùng chức năng Report trên tin nhắn, kênh hoặc nhóm, chọn lý do tương ứng; với nội dung lộ thông tin cá nhân, đe dọa hoặc giả mạo, có thể gửi thêm email tới bộ phận lạm dụng của Telegram kèm link tin nhắn (t.me/...) nếu là kênh, nhóm công khai. Nhóm riêng tư không có link công khai thì báo cáo trong ứng dụng là đường chính.",
          "Giới hạn thật cần biết: cả hai nền tảng đều xét theo chính sách của họ, không theo yêu cầu của người bị hại. Nội dung chỉ là ý kiến chê bai, tranh chấp dân sự hai chiều thường không bị gỡ; nội dung sai sự thật rõ ràng, lộ số điện thoại, CCCD, ảnh riêng tư, đe dọa hoặc giả mạo danh tính có cơ hội xử lý cao hơn nhiều."
        ]
      },
      {
        heading: "Bước 4: chặn bản sao đã lan ra ngoài nhóm",
        paragraphs: [
          "Bài bóc phốt trong nhóm kín hiếm khi dừng trong nhóm: ảnh chụp màn hình thường xuất hiện tiếp trên Facebook, TikTok hoặc bị lập thành bài viết tìm thấy trên Google. Hãy tìm theo tên, số điện thoại và vài cụm từ đặc trưng trong bài để lập danh sách mọi bản sao, rồi xử lý từng nơi theo kênh của nền tảng đó: báo cáo Facebook, TikTok, yêu cầu gỡ thông tin cá nhân khỏi kết quả tìm kiếm Google.",
          "Thứ tự hợp lý là xử lý nơi có lượt xem lớn nhất trước, đồng thời giữ nguyên bằng chứng gốc trong nhóm. Nếu người đăng tiếp tục đăng lại sau khi bị gỡ, hồ sơ các lần gỡ trước là bằng chứng quan trọng cho lần báo cáo sau và cho việc làm việc với cơ quan chức năng khi nội dung gây thiệt hại nghiêm trọng."
        ]
      },
      {
        heading: "Khi nào nên nhờ hỗ trợ chuyên nghiệp, chi phí ra sao?",
        paragraphs: [
          "Tự xử lý phù hợp khi quản trị nhóm hợp tác và nội dung chưa lan rộng. Nên nhờ hỗ trợ khi: quản trị viên không phản hồi hoặc chính là người đăng, nội dung đã lan sang nhiều nền tảng, có lộ thông tin cá nhân, ảnh riêng tư, hoặc người đăng dùng nhiều tài khoản đăng lại liên tục.",
          "Crisis Shield kiểm tra ca miễn phí trước khi báo giá. Giá dịch vụ gỡ bài công khai: Facebook, TikTok từ 1.990.000–2.990.000đ; YouTube từ 2.490.000–3.490.000đ; gỡ thông tin khỏi kết quả tìm kiếm Google 1.490.000đ cho mỗi đường dẫn. Đặt cọc 50%, hoàn cọc 100% nếu không gỡ được trong 30 ngày. Ca cấp bách, dễ xử lý thường xong trong 30 phút đến vài giờ; ca khó mất vài ngày. Crisis Shield chỉ đi đường chính thức của nền tảng, không hack, không báo cáo spam, không nhận gỡ nội dung đúng sự thật, bài báo chí hay đánh giá trung thực."
        ]
      },
      {
        heading: "Câu hỏi thường gặp",
        bullets: [
          "Không ở trong nhóm thì có gỡ được không? Vẫn xử lý được nếu có bằng chứng nội dung, thông tin nhóm và tài khoản đăng; người trong nhóm đáng tin cậy chụp giúp bằng chứng là cách thường dùng, tránh nhờ người lạ đăng nhập tài khoản của bạn.",
          "Người đăng đã thu hồi tin nhắn thì còn cần làm gì? Nếu nội dung đã bị chụp và lan ra ngoài, vẫn cần xử lý các bản sao; bằng chứng đã lưu từ trước là căn cứ. Nếu chưa lan và đã thu hồi, theo dõi thêm vài ngày thay vì làm lớn chuyện.",
          "Báo cáo Zalo, Telegram bao lâu có kết quả? Không nền tảng nào cam kết mốc cố định cho từng báo cáo; hồ sơ đủ bằng chứng, chọn đúng lý do thường được xét nhanh hơn. Không gửi báo cáo trùng lặp hàng loạt vì không giúp nhanh hơn.",
          "Có nên thuê người \"hack xóa nhóm\" không? Không. Đó là đường lừa đảo phổ biến: mất tiền, mất tài khoản, và nội dung vẫn còn. Mọi xử lý bền vững đều qua quản trị nhóm và kênh chính thức của nền tảng."
        ]
      }
    ],
    related: [
      "go-bai-boc-phot-trong-nhom-facebook-kin-nhom-rieng-tu",
      "go-bai-dang-lai-chup-man-hinh-lan-truyen-nhieu-noi-facebook-tiktok",
      "bi-boc-phot-xuyen-tac-giu-bang-chung",
      "xoa-thong-tin-ca-nhan-khoi-ket-qua-tim-kiem-google-so-dien-thoai-cccd"
    ],
    serviceLink: {
      href: "/dich-vu-go-bai-viet",
      label: "Xem dịch vụ gỡ bài viết, kiểm tra ca miễn phí"
    }
  },

  {
    slug: 'duong-day-gia-danh-shipper-quen-goi-dien-huong-dan-thao-tac-ngan-hang-son-la',
    kind: 'tin-tuc',
    publishedAt: '2026-12-27T07:05:00+07:00',
    sourceLabel: 'VOV (vov.gov.vn), bài “3 anh em ruột cầm đầu đường dây lừa đảo, chiếm đoạt hàng trăm tỷ đồng” đưa thông tin Công an tỉnh Sơn La công bố ngày 19/12/2026: chuyên án triệt phá ngày 17/11/2026 tại Hà Nội và Sơn La, bắt giữ 29 đối tượng giả danh nhân viên giao hàng, thu giữ hơn 6,7 tỷ đồng, 1 xe ô tô và 107 điện thoại di động; nhóm cầm đầu gồm 3 anh em ruột từng làm việc cho các nhóm lừa đảo tại Campuchia, thuê căn hộ chung cư ở Hà Nội, tuyển nhân viên gọi điện giả danh shipper từng giao hàng thành công để tạo lòng tin rồi hướng dẫn bị hại thao tác liên quan tài khoản ngân hàng, chiếm đoạt toàn bộ tiền trong tài khoản; hàng nghìn bị hại trên toàn quốc, số tiền chiếm đoạt ước tính hàng trăm tỷ đồng; ngày 27/11/2026 khởi tố 28 bị can theo Điều 290 Bộ luật Hình sự. ANTV (antv.gov.vn) ngày 22/12/2026 đưa tin biểu dương Ban chuyên án và ghi cơ quan điều tra đã khởi tố 29 bị can theo Điều 290, các quyết định tố tụng được Viện Kiểm sát nhân dân tỉnh Sơn La phê chuẩn',
    sourceUrl: 'https://vov.gov.vn/3-anh-em-ruot-cam-dau-duong-day-lua-dao-chiem-doat-hang-tram-ty-dong-dtnew-1179392',
    title: 'Đường dây giả danh “shipper quen” gọi điện hướng dẫn thao tác ngân hàng, vét sạch tài khoản: Công an Sơn La bắt 29 đối tượng, hàng nghìn bị hại, ước tính hàng trăm tỷ đồng — vì sao cuộc gọi giao hàng lại kết thúc bằng thao tác ngân hàng?',
    description: 'Ngày 19/12/2026, Công an tỉnh Sơn La công bố triệt phá đường dây giả danh nhân viên giao hàng chiếm đoạt tài sản trên không gian mạng: bắt giữ 29 đối tượng, thu giữ hơn 6,7 tỷ đồng, 1 xe ô tô, 107 điện thoại di động; nhóm cầm đầu là 3 anh em ruột từng làm việc cho các nhóm lừa đảo tại Campuchia, tuyển nhân viên gọi điện giả danh shipper từng giao hàng thành công để tạo lòng tin, rồi hướng dẫn bị hại thao tác liên quan tài khoản ngân hàng và chiếm đoạt toàn bộ tiền trong tài khoản. Cơ quan điều tra xác định hàng nghìn bị hại trên toàn quốc, số tiền ước tính hàng trăm tỷ đồng. Crisis Shield phân tích riêng điểm dừng duy nhất cần nhớ: giao hàng thật không bao giờ cần bạn thao tác tài khoản ngân hàng qua điện thoại.',
    excerpt: 'Cuộc gọi mở đầu bằng một việc rất quen: “anh/chị có đơn hàng, em từng giao cho mình rồi”. Nhưng đích đến không phải kiện hàng — mà là các thao tác trên tài khoản ngân hàng của người nghe. Đó là kịch bản của đường dây vừa bị Công an tỉnh Sơn La triệt phá, với hàng nghìn bị hại trên toàn quốc theo thông tin công bố ngày 19/12/2026.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/duong-day-gia-danh-shipper-quen-goi-dien-huong-dan-thao-tac-ngan-hang-son-la.svg',
    keywords: ['giả danh shipper gọi điện hướng dẫn thao tác ngân hàng', 'đường dây giả shipper sơn la 29 đối tượng', 'shipper quen gọi điện chiếm đoạt tài khoản ngân hàng', 'lừa đảo giả nhân viên giao hàng hàng nghìn bị hại', 'cuộc gọi giao hàng yêu cầu thao tác ngân hàng'],
    tags: ['Lừa đảo', 'Giả mạo thương hiệu', 'Bảo mật tài khoản'],
    intro: [
      'Ngày 19/12/2026, Công an tỉnh Sơn La công bố việc phối hợp triệt phá một đường dây chiếm đoạt tài sản trên không gian mạng bằng thủ đoạn giả danh nhân viên giao hàng (shipper), bắt giữ 29 đối tượng. Thông tin được VOV đưa lại cùng thời điểm; ngày 22/12/2026, ANTV đưa tin Ban Giám đốc Công an tỉnh Sơn La biểu dương Ban chuyên án. Theo thông tin đã công bố, nhóm cầm đầu gồm 3 anh em ruột trú tại xã Hòa Xá, TP Hà Nội, từng làm việc cho các nhóm lừa đảo tại Campuchia; sau khi trở về Việt Nam, nhóm thuê nhiều căn hộ chung cư tại Hà Nội làm địa điểm hoạt động và thường xuyên thay đổi nơi ở sau khi chiếm đoạt được khoản tiền lớn.',
      'Crisis Shield ghi nhận và phân tích vụ việc này ngày 27/12/2026 vì nó khác các cảnh báo giả shipper gửi link, mã QR mà Crisis Shield đã viết trước đó: ở đây không cần link, không cần mã QR — chỉ một cuộc gọi đóng vai “shipper quen” và việc hướng dẫn nạn nhân tự thao tác trên tài khoản ngân hàng của chính mình. Bài viết ghi lại đúng thông tin cơ quan công an đã công bố, gồm cả điểm chưa thống nhất về số bị can giữa hai nguồn chính thức, rồi tách riêng phần phân tích của Crisis Shield.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố: chuyên án 17/11, bắt 29 đối tượng, thu giữ hơn 6,7 tỷ đồng và 107 điện thoại',
        bullets: [
          'Ngày 17/11/2026, Phòng Cảnh sát hình sự Công an tỉnh Sơn La chủ trì, phối hợp Cục Cảnh sát hình sự, Cục Kỹ thuật nghiệp vụ (Bộ Công an), Phòng An ninh mạng Công an tỉnh Sơn La và Công an TP Hà Nội triển khai đồng bộ các biện pháp nghiệp vụ, triệt phá chuyên án tại nhiều địa điểm ở TP Hà Nội và tỉnh Sơn La, bắt giữ 29 đối tượng.',
          'Khám xét nơi ở của các đối tượng, lực lượng công an thu giữ hơn 6,7 tỷ đồng, 1 xe ô tô và 107 điện thoại di động các loại — những tài sản, phương tiện được xác định có liên quan đến hoạt động phạm tội.',
          'Kết quả điều tra ban đầu: nhóm cầm đầu gồm 3 anh em ruột, từng làm việc cho các nhóm lừa đảo tại Campuchia. Sau khi về Việt Nam, nhóm thuê nhiều căn hộ chung cư trên địa bàn TP Hà Nội làm địa điểm hoạt động, thường xuyên thay đổi nơi ở sau khi chiếm đoạt được khoản tiền lớn nhằm che giấu hành vi.',
          'Thủ đoạn: các đối tượng tuyển dụng nhân viên, tổ chức gọi điện cho người dân, giả danh nhân viên giao hàng đã từng giao hàng thành công để tạo lòng tin. Sau đó, chúng hướng dẫn bị hại thực hiện các thao tác liên quan đến tài khoản ngân hàng, từ đó chiếm đoạt toàn bộ số tiền có trong tài khoản.',
          'Đến thời điểm công bố, cơ quan điều tra xác định đường dây có hàng nghìn bị hại trên phạm vi toàn quốc, tổng số tiền bị chiếm đoạt ước tính lên đến hàng trăm tỷ đồng. Đây là con số ước tính trong quá trình điều tra, chưa phải kết luận cuối cùng của tòa án, và bài viết này giữ nguyên tính chất đó.',
          'Về tố tụng, hai nguồn chính thức ghi hai mốc khác nhau và Crisis Shield nêu rõ cả hai thay vì tự chọn một: VOV cho biết ngày 27/11/2026, Cơ quan Cảnh sát điều tra Công an tỉnh Sơn La đã khởi tố vụ án, khởi tố 28 bị can về tội “Sử dụng mạng máy tính, mạng viễn thông, phương tiện điện tử thực hiện hành vi chiếm đoạt tài sản” theo Điều 290 Bộ luật Hình sự; ANTV ngày 22/12/2026 ghi cơ quan điều tra đã khởi tố 29 bị can theo Điều 290, các quyết định tố tụng đã được Viện Kiểm sát nhân dân tỉnh Sơn La phê chuẩn. Số đối tượng bị bắt giữ được cả hai nguồn ghi là 29.',
          'Cơ quan Cảnh sát điều tra Công an tỉnh Sơn La đang tiếp tục mở rộng điều tra, đồng thời đề nghị những ai là bị hại trong vụ án khẩn trương liên hệ Cơ quan Cảnh sát điều tra (CSHS) Công an tỉnh Sơn La để trình báo, phối hợp giải quyết theo quy định của pháp luật.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: “shipper quen” nguy hiểm hơn shipper lạ ở điểm nào?',
        paragraphs: [
          'Crisis Shield phân tích: phần lớn cảnh báo giả shipper trước đây xoay quanh người lạ gửi link “xác nhận đơn”, mã QR “nhận tiền” hoặc yêu cầu chuyển phí giao hàng. Kịch bản trong vụ việc này bỏ qua cả link lẫn mã QR. Điểm tựa của nó là câu mở đầu đóng vai người đã từng giao hàng thành công cho chính bạn — một chi tiết nghe rất đời thường trong thời mua sắm online, khi gần như ai cũng có đơn đang chờ và không nhớ hết mặt, tên shipper từng giao cho mình. Lòng tin được dựng từ sự quen thuộc giả tạo đó, rồi cuộc gọi trượt dần từ chuyện kiện hàng sang chuyện tài khoản ngân hàng.',
          'Bước trượt đó chính là toàn bộ vụ lừa. Giao hàng thật chỉ cần ba việc: hẹn thời gian, xác nhận địa chỉ, thu tiền mặt hoặc xác nhận đã thanh toán trên ứng dụng của sàn, đơn vị vận chuyển. Không có bước nào trong quy trình giao hàng thật đòi hỏi người nhận mở ứng dụng ngân hàng, đọc mã xác thực, bấm xác nhận giao dịch hay “thao tác để hoàn phí, nhận lại tiền, xác minh tài khoản” theo hướng dẫn qua điện thoại. Vì vậy điểm dừng không nằm ở việc nhận diện giọng nói hay số điện thoại — hai thứ rất dễ làm giả — mà nằm ở nội dung yêu cầu: hễ cuộc gọi giao hàng chuyển sang thao tác ngân hàng, cuộc gọi đó đã rời khỏi việc giao hàng.',
          'Quy mô vụ việc cũng cho thấy đây không còn là lừa đảo đơn lẻ: tuyển nhân viên gọi điện, thuê nhiều căn hộ làm điểm hoạt động, thay đổi nơi ở sau các khoản chiếm đoạt lớn, 107 điện thoại bị thu giữ. Crisis Shield lưu ý giới hạn của thông tin đã công bố: cơ quan công an chưa công bố danh sách bị hại, chưa nêu cụ thể các thao tác ngân hàng mà nạn nhân bị hướng dẫn thực hiện, và chưa kết luận số tiền cuối cùng; người đọc không nên tự điền các chi tiết đó từ các vụ việc khác.',
        ],
      },
      {
        heading: 'Bốn điểm dừng trong một cuộc gọi giao hàng',
        bullets: [
          'Người gọi tự xưng shipper từng giao hàng cho bạn nhưng không nêu được đúng mã đơn, mặt hàng, sàn hoặc đơn vị vận chuyển mà bạn có thể tự kiểm tra trên ứng dụng: dừng, tự mở ứng dụng mua sắm, vận chuyển để xem trạng thái đơn thay vì nghe mô tả qua điện thoại.',
          'Cuộc gọi yêu cầu chuyển khoản trước tiền hàng, phí giao hàng, phí phát sinh vào tài khoản cá nhân: dừng. Đơn thật thu tiền khi giao hoặc thanh toán trong ứng dụng chính thức; phí phát sinh thật cũng có chứng từ trên hệ thống của đơn vị vận chuyển.',
          'Cuộc gọi hướng dẫn mở ứng dụng ngân hàng, đọc mã OTP, bấm xác nhận, “hoàn tiền”, “xác minh tài khoản”, “hủy đơn, hủy bảo hiểm hàng hóa” bằng thao tác ngân hàng: dừng ngay và cúp máy. Đây là bước chiếm đoạt trong kịch bản Công an Sơn La đã công bố, không phải thủ tục giao hàng.',
          'Người gọi thúc ép giữ máy, không cho cúp để “kiểm tra với người nhà, ngân hàng, tổng đài”: dừng. Áp lực thời gian là công cụ để nạn nhân không kịp đối chiếu; đơn hàng thật không biến mất chỉ vì bạn cúp máy gọi lại tổng đài chính thức.',
        ],
      },
      {
        heading: 'Đã thao tác theo hướng dẫn: thứ tự xử lý trong những phút đầu',
        bullets: [
          'Liên hệ ngay ngân hàng qua tổng đài chính thức in trên thẻ hoặc trong ứng dụng ngân hàng tự mở, yêu cầu khóa, tạm khóa tài khoản, thẻ, ngân hàng điện tử và đề nghị hỗ trợ ngăn chặn giao dịch đang chờ xử lý. Việc này đi trước mọi việc khác vì tiền chỉ còn cơ hội giữ lại khi chưa rời khỏi hệ thống.',
          'Lưu giữ số điện thoại gọi đến, thời gian cuộc gọi, tin nhắn, biên lai, lịch sử giao dịch và ảnh chụp màn hình các thao tác đã thực hiện; không xóa lịch sử cuộc gọi hay tin nhắn vì đó là chứng cứ trình báo.',
          'Trình báo cơ quan công an nơi gần nhất; nếu nghi mình là bị hại của đường dây trong vụ việc trên, liên hệ Cơ quan Cảnh sát điều tra (CSHS) Công an tỉnh Sơn La theo đúng đề nghị cơ quan công an đã công bố.',
          'Đổi mật khẩu ngân hàng điện tử, Facebook, Zalo, email từ thiết bị sạch nếu đã nhập thông tin vào bất kỳ trang, ứng dụng nào theo hướng dẫn; đăng xuất các phiên đăng nhập lạ và bật xác thực hai yếu tố.',
          'Không chuyển thêm tiền khi bị đe dọa, không nghe theo “bộ phận hỗ trợ thu hồi tiền” tự liên hệ sau đó — đây là lớp lừa thứ hai thường nhắm vào chính người vừa mất tiền.',
        ],
      },
      {
        heading: 'Phòng ngừa cho người bán hàng, chủ Fanpage: đừng để khách hàng của bạn thành nạn nhân mang tên thương hiệu của bạn',
        paragraphs: [
          'Crisis Shield khuyến nghị người bán hàng online và chủ Fanpage chủ động ghi rõ trên trang bán hàng, tin nhắn xác nhận đơn: đơn vị vận chuyển nào sẽ giao, thu tiền bằng hình thức nào, và câu cảnh báo ngắn “shop không bao giờ gọi điện yêu cầu khách thao tác tài khoản ngân hàng, đọc mã OTP hay chuyển phí vào tài khoản cá nhân”. Khi kẻ xấu giả danh shipper của chính đơn hàng thật, câu cảnh báo đặt sẵn đó là thứ giúp khách dừng lại đúng lúc, đồng thời bảo vệ thương hiệu khỏi bị hiểu nhầm là bên gây thiệt hại.',
          'Vụ việc Công an tỉnh Sơn La công bố cho thấy thủ đoạn giả danh giao hàng đã được tổ chức thành đường dây có nhân viên gọi điện chuyên nghiệp và thiệt hại ước tính hàng trăm tỷ đồng. Phòng thủ hiệu quả nhất vì vậy không phải là cố nhớ mặt shipper, mà là một nguyên tắc không ngoại lệ trong gia đình và trong shop: giao hàng thì không thao tác ngân hàng qua điện thoại, bất kể người gọi tự xưng quen đến đâu.',
        ],
      },
    ],
    related: ['fanpage-website-gia-mao-thuong-hieu-mua-sam-tet-binh-luan-ao-gia-shipper-vinh-long', 'gia-danh-nguoi-mua-gui-link-qr-nhan-tien-chiem-tai-khoan-nguoi-ban-xuan-mai', 'bien-lai-chuyen-khoan-gia-ma-qr-thanh-toan-trao-chiem-tai-khoan-ban-hang-livestream-xuan-mai'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ xử lý tài khoản giả mạo, nội dung bôi nhọ sai sự thật' },
  },


  {
    slug: 'ma-doc-gia-tuyen-dung-hoa-don-ban-quyen-danh-cap-cookie-facebook-quang-cao-phu-tho',
    kind: 'tin-tuc',
    publishedAt: '2026-12-27T01:50:00+07:00',
    sourceLabel: 'Cổng thông tin điện tử Bộ Công an (bocongan.gov.vn), bài “Công an tỉnh Phú Thọ đấu tranh, làm rõ đường dây sản xuất, mua bán và phát tán mã độc xuyên quốc gia” đăng ngày 07/12/2026: mã độc được phát tán qua thông tin tuyển dụng, hóa đơn thanh toán, thông báo vi phạm bản quyền giả mạo; sau khi xâm nhập, mã độc đánh cắp dữ liệu cá nhân, thông tin tài khoản Facebook, tài khoản quảng cáo, tên đăng nhập, mật khẩu và cookie phiên đăng nhập lưu trên trình duyệt; dữ liệu thu thập liên quan 52 quốc gia và vùng lãnh thổ, hơn 9.100 tệp (riêng Việt Nam 2.235 tệp), khoảng 7,8 GB, chứa hơn 300.000 thông tin đăng nhập, mật khẩu; ngày 19/11/2026 Công an tỉnh Phú Thọ khởi tố vụ án theo Điều 285 và Điều 289 Bộ luật Hình sự, điều tra vẫn tiếp tục',
    sourceUrl: 'https://bocongan.gov.vn/bai-viet/cong-an-tinh-phu-tho-dau-tranh-lam-ro-duong-day-san-xuat-mua-ban-va-phat-tan-ma-doc-xuyen-quoc-gia-1796619138',
    title: 'Mã độc giả tuyển dụng, hóa đơn, thông báo bản quyền đánh cắp cookie Facebook và tài khoản quảng cáo: đường dây xuyên quốc gia bị Công an Phú Thọ làm rõ — vì sao bật 2FA vẫn có thể mất phiên đăng nhập?',
    description: 'Ngày 07/12/2026, Cổng thông tin điện tử Bộ Công an thông tin Công an tỉnh Phú Thọ đã đấu tranh, làm rõ đường dây sản xuất, mua bán và phát tán mã độc xuyên quốc gia: tệp giả mạo thông tin tuyển dụng, hóa đơn thanh toán, thông báo vi phạm bản quyền dụ người dùng tải xuống; mã độc hoạt động ngầm, đánh cắp dữ liệu cá nhân, thông tin tài khoản Facebook, tài khoản quảng cáo, mật khẩu và cookie phiên đăng nhập trên trình duyệt. Dữ liệu thu thập liên quan 52 quốc gia và vùng lãnh thổ, hơn 9.100 tệp, riêng Việt Nam 2.235 tệp, khoảng 7,8 GB chứa hơn 300.000 thông tin đăng nhập, mật khẩu. Crisis Shield phân tích riêng vì sao mất cookie phiên đăng nhập khác mất mật khẩu, và chủ Fanpage, BM cần rà soát gì ngay.',
    excerpt: 'Mật khẩu mạnh và xác thực hai yếu tố bảo vệ cửa đăng nhập. Nhưng nếu mã độc lấy được cookie phiên đăng nhập đang mở trên trình duyệt, đối tượng có thể bước vào tài khoản Facebook, tài khoản quảng cáo như một phiên đã xác thực — đó là điểm đáng chú ý nhất trong vụ việc Công an tỉnh Phú Thọ thông tin ngày 07/12/2026.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/ma-doc-gia-tuyen-dung-hoa-don-ban-quyen-danh-cap-cookie-facebook-quang-cao-phu-tho.svg',
    keywords: ['mã độc đánh cắp cookie facebook tài khoản quảng cáo phú thọ', 'tệp giả tuyển dụng hóa đơn vi phạm bản quyền chứa mã độc', 'mất cookie phiên đăng nhập facebook dù bật 2fa', 'hơn 300000 thông tin đăng nhập mật khẩu bị thu thập', 'bảo mật fanpage bm máy tính nhiễm mã độc'],
    tags: ['Bị hack', 'Fanpage', 'BM', 'Bảo mật tài khoản', 'Rò rỉ dữ liệu'],
    intro: [
      'Ngày 07/12/2026, Cổng thông tin điện tử Bộ Công an đăng bài “Công an tỉnh Phú Thọ đấu tranh, làm rõ đường dây sản xuất, mua bán và phát tán mã độc xuyên quốc gia”. Theo thông tin đã công bố, mã độc được quảng cáo, mua bán và cho thuê trên mạng xã hội từ đầu năm 2025, phát tán bằng cách giả mạo thông tin tuyển dụng, hóa đơn thanh toán và thông báo vi phạm bản quyền để dụ người dùng tải tệp chứa mã độc. Sau khi xâm nhập máy tính, mã độc hoạt động ngầm và đánh cắp, trong đó có thông tin tài khoản Facebook, tài khoản quảng cáo cùng cookie phiên đăng nhập lưu trên trình duyệt.',
      'Crisis Shield ghi nhận và phân tích vụ việc này ngày 27/12/2026 vì nó chạm đúng một hiểu lầm phổ biến của chủ Fanpage, BM và người chạy quảng cáo: đã bật xác thực hai yếu tố thì không thể bị chiếm tài khoản. Bài viết dưới đây ghi lại đúng thông tin cơ quan công an đã công bố, rồi tách riêng phần phân tích của Crisis Shield về cookie phiên đăng nhập và thứ tự rà soát khi nghi máy tính quản trị đã nhiễm mã độc.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố ngày 07/12/2026: từ tệp giả mạo tới dữ liệu 52 quốc gia',
        bullets: [
          'Qua công tác nghiệp vụ, Phòng An ninh mạng Công an tỉnh Phú Thọ phát hiện đường dây sản xuất, mua bán và phát tán mã độc trên không gian mạng. Quá trình xác minh, điều tra bước đầu làm rõ: khoảng đầu năm 2024, hai đối tượng nảy sinh ý định sản xuất mã độc để kiếm tiền, tự nghiên cứu lập trình công cụ mã độc; đến đầu năm 2025 bắt đầu hợp tác quảng cáo, mua bán và cho thuê mã độc trên mạng xã hội nhằm thu lợi bất chính.',
          'Để phát tán, các đối tượng giả mạo thông tin tuyển dụng, hóa đơn thanh toán, thông báo vi phạm bản quyền nhằm dụ người dùng tải xuống tệp chứa mã độc. Theo cơ quan công an, các công cụ này có khả năng vượt qua tường lửa, né tránh cơ chế phát hiện và ngăn chặn của phần mềm diệt virus để xâm nhập trái phép vào máy tính.',
          'Sau khi xâm nhập, mã độc hoạt động ngầm, có khả năng chiếm quyền điều khiển máy tính, đánh cắp dữ liệu cá nhân, thông tin tài khoản Facebook, tài khoản quảng cáo, tên đăng nhập, mật khẩu và cookie phiên đăng nhập lưu trên trình duyệt. Từ dữ liệu thu thập được, các đối tượng có thể chiếm quyền kiểm soát tài khoản của nạn nhân để trục lợi.',
          'Kết quả đấu tranh bước đầu ghi nhận dữ liệu liên quan đến 52 quốc gia và vùng lãnh thổ thuộc 6 châu lục, với hơn 9.100 tệp dữ liệu; riêng tại Việt Nam có 2.235 tệp. Tổng dung lượng dữ liệu thu thập được khoảng 7,8 GB, chứa hơn 300.000 thông tin đăng nhập, mật khẩu. Số tiền các đối tượng có dấu hiệu thu lợi bất chính lên đến hàng tỷ đồng.',
          'Ngày 19/11/2026, Công an tỉnh Phú Thọ đã khởi tố vụ án hình sự về tội “Sản xuất, mua bán, trao đổi hoặc tặng cho công cụ, thiết bị, phần mềm để sử dụng vào mục đích trái pháp luật” theo Điều 285 và tội “Xâm nhập trái phép vào mạng máy tính, mạng viễn thông hoặc phương tiện điện tử của người khác” theo Điều 289 Bộ luật Hình sự. Cơ quan Cảnh sát điều tra Công an tỉnh Phú Thọ đang tiếp tục điều tra, xử lý theo quy định của pháp luật — bài viết này không suy đoán kết quả xử lý cuối cùng.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức của Công an tỉnh Phú Thọ',
        bullets: [
          'Nâng cao cảnh giác trước thông tin tuyển dụng, thư điện tử, hóa đơn và thông báo có dấu hiệu giả mạo; tuyệt đối không truy cập đường dẫn đáng ngờ, không mở hoặc cài đặt tệp tin, phần mềm không rõ nguồn gốc.',
          'Thường xuyên cập nhật phần mềm bảo mật, sử dụng xác thực hai lớp để bảo vệ tài khoản cá nhân.',
          'Khi phát hiện thiết bị có dấu hiệu nhiễm mã độc: nhanh chóng ngắt kết nối Internet, sử dụng thiết bị an toàn để thay đổi mật khẩu các tài khoản liên quan, đồng thời thông báo cho cơ quan công an để được hướng dẫn, hỗ trợ kịp thời.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: mất cookie phiên đăng nhập khác mất mật khẩu ở điểm nào?',
        paragraphs: [
          'Crisis Shield phân tích: mật khẩu và mã xác thực hai yếu tố bảo vệ thời điểm đăng nhập. Cookie phiên đăng nhập là thứ trình duyệt giữ lại sau khi bạn đã đăng nhập thành công, để các lần mở trang tiếp theo không phải nhập lại mật khẩu. Nếu mã độc lấy được cookie của một phiên đang còn hiệu lực, đối tượng có thể khôi phục phiên đó trên máy của họ và vào tài khoản ở trạng thái đã xác thực, không cần đi qua bước nhập mật khẩu và mã 2FA như một lần đăng nhập mới. Đây là lý do trong vụ việc trên, danh sách dữ liệu bị đánh cắp được cơ quan công an nêu riêng “cookie phiên đăng nhập lưu trên trình duyệt” bên cạnh tên đăng nhập và mật khẩu — hai thứ này mở hai cánh cửa khác nhau.',
          'Hệ quả thực tế với chủ Fanpage và BM nặng hơn tài khoản cá nhân thông thường: một máy tính quản trị nhiễm mã độc có thể đồng thời lộ phiên Facebook cá nhân của quản trị viên, quyền vào Fanpage, BM và tài khoản quảng cáo đang đăng nhập trên cùng trình duyệt. Đối tượng không cần “hack” từng tài sản một; chỉ cần một phiên quản trị còn sống là có thể thêm người, đổi quyền, chạy quảng cáo lạ hoặc dùng Fanpage phát tán nội dung lừa đảo, kéo theo Fanpage bị hạn chế và thương hiệu bị khách hàng hiểu nhầm.',
          'Cũng cần nói rõ giới hạn của phân tích này: cơ quan công an không công bố danh sách nạn nhân, không nói tài khoản Facebook hay tài khoản quảng cáo cụ thể nào trong 2.235 tệp tại Việt Nam đã bị chiếm quyền thành công, và Crisis Shield không bổ sung các chi tiết đó. Con số hơn 300.000 là thông tin đăng nhập, mật khẩu chứa trong dữ liệu thu thập được, không đồng nghĩa hơn 300.000 tài khoản đã bị chiếm.',
        ],
      },
      {
        heading: 'Ba mồi nhử trong vụ việc và cách tự kiểm tra trước khi mở tệp',
        bullets: [
          'Thông tin tuyển dụng giả mạo: tệp “hồ sơ”, “mô tả công việc” hoặc yêu cầu cài phần mềm phỏng vấn gửi qua mạng xã hội, thư điện tử lạ. Việc thật không buộc ứng viên chạy tệp lạ trên máy cá nhân để đọc mô tả công việc; hãy mở thông tin tuyển dụng trên trang chính thức tự tìm của doanh nghiệp.',
          'Hóa đơn thanh toán giả mạo: tệp đính kèm mang tên hóa đơn, biên lai, đối soát gửi tới người bán hàng, kế toán, người chạy quảng cáo. Trước khi mở, đối chiếu người gửi, mã số thuế, số hóa đơn và kênh nhận thường lệ; hóa đơn thật có thể tra cứu trên hệ thống của đơn vị phát hành thay vì chỉ dựa vào tệp đính kèm.',
          'Thông báo vi phạm bản quyền giả mạo: đây là mồi nhử đánh thẳng vào chủ Fanpage, kênh nội dung — nỗi sợ bị gỡ bài, hạn chế trang khiến người nhận bấm mở tệp “bằng chứng vi phạm” hoặc link “kháng nghị” ngay. Thông báo thật về vi phạm nằm trong phần chất lượng tài khoản, hộp thư hỗ trợ của chính nền tảng; tệp đính kèm từ địa chỉ lạ không phải kênh kháng nghị chính thức.',
          'Điểm chung để dừng lại: tệp yêu cầu bật macro, cài phần mềm, tắt diệt virus, đăng nhập lại Facebook để “xem nội dung” hoặc mở bằng quyền quản trị. Bất kỳ yêu cầu nào trong số đó đều đủ để không mở tệp trên máy đang giữ quyền quản trị Fanpage, BM.',
        ],
      },
      {
        heading: 'Nghi máy quản trị nhiễm mã độc: thứ tự xử lý để cắt phiên đăng nhập',
        bullets: [
          'Ngắt kết nối Internet của máy nghi nhiễm như khuyến cáo chính thức, không tiếp tục đăng nhập thêm tài khoản quan trọng trên máy đó và không đổi mật khẩu ngay trên chính máy nghi nhiễm.',
          'Từ một thiết bị an toàn khác: đổi mật khẩu Facebook, thư điện tử chính và các tài khoản liên quan; đăng xuất khỏi mọi phiên đăng nhập không nhận ra, đặc biệt các phiên trên máy nghi nhiễm — bước này mới cắt được cookie phiên đã bị lấy, chỉ đổi mật khẩu mà không đăng xuất các phiên cũ có thể vẫn để phiên lạ còn hiệu lực một thời gian.',
          'Rà soát quyền quản trị Fanpage, BM và tài khoản quảng cáo: người, đối tác, ứng dụng lạ được thêm gần đây; lịch sử thay đổi quyền, phương thức thanh toán và chiến dịch quảng cáo đang chạy. Ghi lại thời gian, ảnh chụp màn hình trước khi gỡ quyền lạ để còn bằng chứng đối chiếu.',
          'Bật lại xác thực hai yếu tố bằng ứng dụng xác thực, kiểm tra email, số điện thoại khôi phục có bị thay đổi không; nếu tài khoản đã bị đổi thông tin khôi phục hoặc mất quyền quản trị, đi theo kênh khôi phục, kháng nghị chính thức của nền tảng và lưu toàn bộ bằng chứng.',
          'Thông báo cơ quan công an khi có thiệt hại hoặc dấu hiệu chiếm đoạt, theo đúng khuyến cáo đã công bố; đồng thời cảnh báo khách hàng trên kênh chính thức nếu Fanpage từng phát tán nội dung lạ trong thời gian bị chiếm quyền.',
        ],
      },
      {
        heading: 'Phòng ngừa cho đội quản trị Fanpage, BM: tách máy, tách quyền, tách phiên',
        paragraphs: [
          'Crisis Shield khuyến nghị ba lớp tách bạch mà doanh nghiệp nhỏ vẫn làm được. Tách máy: máy dùng quản trị Fanpage, BM và tài khoản quảng cáo không mở tệp tuyển dụng, hóa đơn, “bằng chứng bản quyền” gửi từ người lạ; việc mở tệp lạ chuyển sang máy hoặc môi trường không giữ phiên quản trị. Tách quyền: mỗi người một tài khoản cá nhân thật, quyền quản trị cấp theo đúng vai trò, không dùng chung một tài khoản “admin tổng” cho cả đội và không để nhân viên cũ còn quyền sau khi nghỉ việc. Tách phiên: đăng xuất khỏi trình duyệt dùng chung, không lưu mật khẩu quản trị trên máy nhiều người dùng, và định kỳ rà soát nơi đang đăng nhập của từng quản trị viên.',
          'Vụ việc Công an tỉnh Phú Thọ thông tin cho thấy mã độc đánh cắp phiên đăng nhập đã được mua bán, cho thuê như một dịch vụ trên mạng xã hội, với dữ liệu nạn nhân tính bằng hàng nghìn tệp riêng tại Việt Nam. Phòng thủ vì vậy không thể chỉ dựa vào mật khẩu mạnh: nó nằm ở thói quen mở tệp, ở việc ai đang giữ phiên quản trị nào, và ở tốc độ cắt phiên khi có dấu hiệu lạ đầu tiên.',
        ],
      },
    ],
    related: ['nam-ung-dung-muse-gia-mao-app-store-chiem-phien-facebook-fanpage-bm', 'lo-lot-150-tai-khoan-he-thong-trong-yeu-luu-mat-khau-trinh-duyet-ma-doc', 'mat-quyen-quan-tri-fanpage-bm'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, chiếm quyền' },
  },

  {
    slug: 'gia-danh-nguoi-mua-gui-link-qr-nhan-tien-chiem-tai-khoan-nguoi-ban-xuan-mai',
    kind: 'tin-tuc',
    publishedAt: '2026-12-26T21:05:00+07:00',
    sourceLabel: 'Trường Cao đẳng Cộng đồng Hà Tây đăng lại cảnh báo của Công an xã Xuân Mai, bài “Cảnh báo thủ đoạn lợi dụng hoạt động mua bán, giao dịch trên mạng xã hội để lừa đảo, chiếm đoạt tài sản” đăng ngày 25/12/2026: sáu thủ đoạn gồm đăng tin bán hàng giá rẻ bất thường yêu cầu đặt cọc, thanh toán trước; giả danh người mua gửi đường link, mã QR xác nhận đơn, nhận tiền thanh toán, xác minh tài khoản để lấy thông tin ngân hàng, mật khẩu, mã OTP của người bán; giả danh nhân viên giao hàng yêu cầu chuyển khoản tiền hàng, phí giao hàng, phí phát sinh hoặc tiền hủy dịch vụ thu phí định kỳ, hội viên; lừa đảo trong hội nhóm mua bán, thanh lý; giả mạo tài khoản người thân, bạn bè vay tiền; tuyển cộng tác viên bán hàng trực tuyến nạp tiền làm nhiệm vụ',
    sourceUrl: 'https://htcc.edu.vn/canh-bao-thu-doan-loi-dung-hoat-dong-mua-ban-giao-dich-tren-mang-xa-hoi-de-lua-dao-chiem-doat-tai-san/',
    title: 'Giả danh người mua gửi link, mã QR “nhận tiền” để chiếm tài khoản của người bán: cảnh báo mua bán trên Facebook, Zalo, TikTok của Công an xã Xuân Mai — vì sao người bán cũng là mục tiêu?',
    description: 'Ngày 25/12/2026, Trường Cao đẳng Cộng đồng Hà Tây đăng lại cảnh báo của Công an xã Xuân Mai về thủ đoạn lợi dụng mua bán, giao dịch trên Facebook, Zalo, TikTok và sàn thương mại điện tử. Sáu thủ đoạn được nêu gồm bán hàng giá rẻ bất thường bắt đặt cọc; giả danh người mua gửi đường link, mã QR xác nhận đơn, nhận tiền, xác minh tài khoản để lấy thông tin ngân hàng, mật khẩu, mã OTP của người bán; giả danh nhân viên giao hàng đòi chuyển khoản phí hoặc tiền hủy dịch vụ thu phí định kỳ; lừa đảo thanh lý trong hội nhóm; giả mạo người thân vay tiền; tuyển cộng tác viên nạp tiền làm nhiệm vụ. Crisis Shield phân tích riêng phía người bán: nhận tiền thật không bao giờ cần nhập mật khẩu, mã OTP qua link người mua gửi.',
    excerpt: 'Người bán thường đề phòng khách bom hàng, chuyển khoản giả. Cảnh báo của Công an xã Xuân Mai nhắc phía còn lại: “người mua” gửi link, mã QR để bạn xác nhận đơn, nhận tiền — và thứ bị lấy không phải tiền hàng, mà là quyền kiểm soát tài khoản ngân hàng của chính người bán.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/gia-danh-nguoi-mua-gui-link-qr-nhan-tien-chiem-tai-khoan-nguoi-ban-xuan-mai.svg',
    keywords: ['giả danh người mua gửi link nhận tiền chiếm tài khoản người bán', 'mã qr xác nhận đơn hàng lừa đảo người bán facebook', 'công an xã xuân mai cảnh báo mua bán mạng xã hội 25/12/2026', 'giả danh nhân viên giao hàng đòi chuyển khoản hủy hội viên', 'bán hàng online bị gửi link nhập otp nhận tiền'],
    tags: ['Lừa đảo', 'Giả mạo thương hiệu', 'Fanpage', 'Bảo mật tài khoản'],
    intro: [
      'Ngày 25/12/2026, Trường Cao đẳng Cộng đồng Hà Tây đăng lại cảnh báo của Công an xã Xuân Mai với tiêu đề “Cảnh báo thủ đoạn lợi dụng hoạt động mua bán, giao dịch trên mạng xã hội để lừa đảo, chiếm đoạt tài sản”. Cảnh báo liệt kê sáu thủ đoạn trên Facebook, Zalo, TikTok và các sàn thương mại điện tử. Crisis Shield đã có nhiều bài về phía người mua bị Fanpage, website giả mạo lừa đặt cọc dịp Tết; bài viết này tập trung vào phần ít được nhắc hơn trong cảnh báo ngày 25/12: người bán cũng là mục tiêu, khi đối tượng giả danh người mua gửi đường link, mã QR “xác nhận đơn, nhận tiền thanh toán, xác minh tài khoản” để lấy thông tin ngân hàng, mật khẩu và mã OTP của người bán.',
      'Điểm cần nhớ ngay từ đầu: trong một giao dịch thật, người nhận tiền chỉ cần kiểm tra số dư, biến động số dư trong ứng dụng ngân hàng của chính mình. Không có bước nào buộc người bán phải bấm vào link người mua gửi, quét mã QR của người mua hay nhập mật khẩu, mã OTP để “nhận” tiền. Bài viết dưới đây ghi lại đúng sáu thủ đoạn và khuyến cáo đã công bố, rồi tách riêng phân tích của Crisis Shield cho người bán hàng online, chủ Fanpage và người thanh lý đồ trong hội nhóm.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố ngày 25/12/2026: sáu thủ đoạn trong mua bán trên mạng xã hội',
        bullets: [
          'Bán hàng giá rẻ bất thường: đối tượng lập tài khoản mạng xã hội ảo, đăng hình ảnh hàng hóa giá thấp hơn nhiều so với thị trường; khi có người liên hệ, yêu cầu chuyển tiền đặt cọc, thanh toán trước hoặc toàn bộ tiền hàng, sau đó chặn liên lạc, chiếm đoạt tài sản.',
          'Giả danh người mua: đối tượng liên hệ với người bán, giả vờ đặt mua hàng, rồi gửi đường link hoặc mã QR với lý do xác nhận đơn hàng, nhận tiền thanh toán, xác minh tài khoản. Khi người bán truy cập link, nhập thông tin tài khoản ngân hàng, mật khẩu hoặc mã OTP, đối tượng có thể chiếm quyền kiểm soát tài khoản và chiếm đoạt tiền.',
          'Giả danh nhân viên giao hàng: đối tượng gọi điện, nhắn tin thông báo có đơn hàng, yêu cầu người nhận chuyển khoản trước tiền hàng, phí giao hàng hoặc phí phát sinh; một số trường hợp giả danh nhân viên giao hàng, thông báo người dân đã đăng ký dịch vụ thu phí định kỳ hoặc hội viên để yêu cầu chuyển tiền hủy đăng ký, sau khi nhận tiền thì cắt đứt liên lạc.',
          'Lừa đảo trong hội nhóm mua bán: đối tượng tham gia hội nhóm, đăng tin bán hàng, thanh lý tài sản, điện thoại, xe máy, đồ điện tử giá hấp dẫn; khi người mua có nhu cầu, yêu cầu đặt cọc giữ hàng, sau đó không giao hàng hoặc giao hàng không đúng thỏa thuận rồi chiếm đoạt tiền.',
          'Giả mạo người thân, bạn bè: đối tượng chiếm quyền sử dụng hoặc lập tài khoản có hình ảnh, tên giống người thân, bạn bè, nhắn tin vay tiền, nhờ chuyển khoản gấp hoặc gửi thông tin tài khoản ngân hàng để nhận tiền; nhiều người chuyển tiền mà không kiểm tra, xác minh lại.',
          'Tuyển cộng tác viên bán hàng trực tuyến: đối tượng đăng tin tuyển cộng tác viên làm việc tại nhà, không cần kinh nghiệm, thu nhập cao; ban đầu giao nhiệm vụ nhỏ, trả khoản tiền thưởng tạo lòng tin, sau đó yêu cầu nạp tiền, chuyển tiền thực hiện nhiệm vụ hoặc nâng cấp tài khoản với số tiền ngày càng lớn rồi chiếm đoạt toàn bộ.',
          'Khuyến cáo chính thức: không chuyển tiền đặt cọc, thanh toán trước cho tài khoản bán hàng không rõ danh tính, chưa được xác minh uy tín; kiểm tra kỹ thông tin người bán, người mua, số điện thoại, địa chỉ giao dịch và đánh giá của khách hàng trước giao dịch; tuyệt đối không cung cấp mật khẩu ngân hàng, mã OTP, mã xác thực, thông tin thẻ ngân hàng cho bất kỳ ai; không truy cập link lạ, không quét mã QR không rõ nguồn gốc, không cài ứng dụng theo hướng dẫn của người lạ; khi nhận tin nhắn vay tiền, nhờ chuyển khoản từ người thân, bạn bè, gọi điện trực tiếp xác minh trước khi chuyển; không tham gia kiếm tiền trực tuyến, làm nhiệm vụ nhận hoa hồng phải nạp tiền hoặc chuyển tiền trước; khi phát hiện dấu hiệu lừa đảo, nhanh chóng liên hệ ngân hàng đề nghị hỗ trợ ngăn chặn giao dịch và trình báo cơ quan công an nơi gần nhất.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: vì sao người bán dễ bấm link “nhận tiền” hơn người mua',
        paragraphs: [
          'Crisis Shield phân tích: người bán online được rèn để sợ mất đơn hơn sợ mất tài khoản. Khách chốt nhanh, nói đã chuyển khoản, gửi kèm link hoặc mã QR “xác nhận để nhận tiền” đánh đúng tâm lý muốn hoàn tất giao dịch, giữ khách, tránh bị đánh giá chậm chạp. Đối tượng còn đảo ngược vai trò kiểm tra: thay vì người bán kiểm tra tiền đã vào chưa, “người mua” tạo một bước xác nhận giả khiến người bán tự nhập thông tin ngân hàng, mật khẩu, mã OTP vào trang của đối tượng. Trong giao dịch thật không tồn tại bước đó. Tiền chuyển đến tài khoản của bạn thì biến động số dư nằm trong ứng dụng ngân hàng của bạn, do bạn tự mở; người mua không có quyền, cũng không có công cụ nào để “kích hoạt” việc nhận tiền ở phía bạn. Mọi link, mã QR yêu cầu đăng nhập ngân hàng, nhập mật khẩu, mã OTP để nhận tiền đều phải coi là dấu hiệu chiếm tài khoản, bất kể trang đích trông giống ngân hàng, sàn thương mại điện tử hay đơn vị vận chuyển đến đâu.',
          'Lớp thứ hai là giả danh nhân viên giao hàng đòi tiền hủy dịch vụ thu phí định kỳ, hội viên. Thủ đoạn này không cần bạn đang mua bán gì: chỉ cần bạn từng đặt hàng online, từng dùng thử dịch vụ, nỗi lo bị trừ tiền hằng tháng đủ để nhiều người chuyển một khoản “phí hủy” cho người lạ. Crisis Shield lưu ý điểm phân biệt nằm ở kênh xử lý: hủy đăng ký, kiểm tra thu phí định kỳ phải làm trong ứng dụng, tài khoản chính thức của đơn vị cung cấp dịch vụ do bạn tự mở, hoặc qua tổng đài chính thức bạn tự tra cứu; không làm qua link trong tin nhắn, không chuyển tiền vào tài khoản cá nhân để “hủy”. Tương tự, phí giao hàng phát sinh thật phải đối chiếu được với mã đơn hàng, đơn vị vận chuyển và số tiền thu hộ đã thỏa thuận trước, không xuất hiện như một yêu cầu chuyển khoản gấp từ số lạ không tra cứu được đơn.',
          'Sáu thủ đoạn trong cảnh báo nhìn rời rạc nhưng dùng chung một nguyên liệu: giao dịch diễn ra trong tin nhắn, hội nhóm, nơi danh tính người đối diện chỉ là tên, ảnh đại diện và lời nói. Giá rẻ bất thường, thanh lý hấp dẫn, cộng tác viên thu nhập cao tạo lý do để chuyển tiền trước; giả danh người mua, nhân viên giao hàng, người thân tạo lý do để nhập thông tin, chuyển tiền gấp. Cách phòng thủ vì vậy không phải thuộc lòng từng kịch bản, mà là giữ hai ranh giới không đổi trong mọi giao dịch: tiền chỉ đi, đến qua kênh bạn tự kiểm chứng được, và mật khẩu, mã OTP không bao giờ là một bước của việc mua, bán, nhận hàng hay hủy dịch vụ.',
        ],
      },
      {
        heading: 'Việc cần làm: cho người bán, người mua và người thanh lý trong hội nhóm',
        bullets: [
          'Người bán nhận link, mã QR “xác nhận đơn, nhận tiền, xác minh tài khoản”: dừng giao dịch tại đó, không bấm link, không quét mã, không nhập bất cứ thông tin ngân hàng nào. Tự mở ứng dụng ngân hàng của mình kiểm tra biến động số dư; chưa thấy tiền vào thì coi như chưa thanh toán, bất kể ảnh chụp màn hình, biên lai, link xác nhận đối phương gửi. Yêu cầu người mua chuyển khoản theo thông tin tài khoản bạn cung cấp và chờ tiền thật vào tài khoản mới gửi hàng.',
          'Chủ Fanpage, shop bán qua tin nhắn: ghi sẵn quy tắc thanh toán trong tin nhắn mẫu và bài ghim — shop chỉ nhận chuyển khoản vào tài khoản mang tên nào, không gửi link nhận tiền, không yêu cầu khách hay nhân viên nhập mã OTP. Nhân viên trực Fanpage cần được dặn riêng, vì đối tượng thường nhắm lúc đông khách, ngoài giờ, khi người trực muốn chốt đơn nhanh. Bật xác thực hai yếu tố cho tài khoản quản trị Fanpage, kiểm tra định kỳ ai đang có quyền quản trị.',
          'Người mua hàng giá rẻ, thanh lý trong hội nhóm: kiểm tra thông tin người bán, số điện thoại, địa chỉ giao dịch, đánh giá của khách hàng trước khi đặt cọc; giá thấp hơn nhiều so với thị trường kèm yêu cầu đặt cọc giữ hàng, thanh toán toàn bộ vào tài khoản cá nhân là dấu hiệu cảnh báo nêu rõ. Ưu tiên giao dịch trực tiếp, kiểm tra hàng, hoặc kênh thanh toán có cơ chế giữ tiền của sàn.',
          'Nhận cuộc gọi, tin nhắn giả danh nhân viên giao hàng: đối chiếu mã đơn hàng, đơn vị vận chuyển, số tiền thu hộ đã thỏa thuận; không chuyển phí phát sinh, tiền hủy dịch vụ thu phí định kỳ, hội viên qua link hay tài khoản cá nhân. Muốn kiểm tra đăng ký dịch vụ, tự mở ứng dụng chính thức của đơn vị cung cấp hoặc gọi tổng đài chính thức bạn tự tra cứu.',
          'Nếu đã nhập mật khẩu, mã OTP vào link lạ: liên hệ ngay ngân hàng qua tổng đài chính thức để khóa, tạm khóa tài khoản, thẻ, ngân hàng điện tử và đề nghị hỗ trợ ngăn chặn giao dịch; đổi mật khẩu ngân hàng, Facebook, Zalo, email từ thiết bị sạch khác, đăng xuất phiên lạ, bật xác thực hai yếu tố. Lưu toàn bộ tin nhắn, đường link, mã QR, số tài khoản đối tượng gửi và trình báo cơ quan công an nơi gần nhất.',
          'Nếu đã chuyển tiền đặt cọc, phí hủy dịch vụ: ngừng chuyển thêm bất kỳ khoản nào, liên hệ ngân hàng ngay để đề nghị tra soát, hỗ trợ ngăn chặn nếu còn có thể, giữ sao kê, tin nhắn, ảnh chụp tài khoản đối phương và trình báo cơ quan công an. Không tin lời hứa “nạp thêm để hoàn tiền, mở khóa tiền” từ chính tài khoản đã nhận tiền của bạn.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo ngày 25/12/2026 là khuyến cáo phòng ngừa của Công an xã Xuân Mai được đăng lại; bài đăng không công bố số vụ, số nạn nhân hay thiệt hại cụ thể tại địa phương, và Crisis Shield không bổ sung các con số đó. Sáu thủ đoạn được nêu là các thủ đoạn phổ biến cần cảnh giác, không có nghĩa mọi người bán giá rẻ, mọi cộng tác viên bán hàng hay mọi nhân viên giao hàng liên hệ thu phí đều là lừa đảo; điểm phân biệt là yêu cầu chuyển tiền trước cho tài khoản không rõ danh tính, bấm link, quét mã QR nhập mật khẩu, mã OTP, và chuyển tiền gấp không đối chiếu được đơn hàng, dịch vụ.',
          'Giới hạn nữa cần nói rõ: ngân hàng và cơ quan công an là kênh xử lý khi tiền đã chuyển hoặc thông tin ngân hàng đã lộ; việc báo cáo tài khoản, Fanpage giả mạo trên nền tảng giúp gỡ bỏ điểm tiếp cận nạn nhân tiếp theo nhưng không tự thu hồi được tiền đã chuyển vào tài khoản đối tượng. Nếu Fanpage, tài khoản bán hàng của bạn bị chiếm quyền, bị giả mạo để lừa khách, Crisis Shield kiểm tra miễn phí trước và chỉ xử lý qua kênh chính thức của nền tảng kèm bằng chứng; Crisis Shield không yêu cầu mật khẩu hay mã OTP qua tin nhắn, và giá khôi phục tài khoản báo riêng sau khi kiểm tra ca.',
        ],
      },
    ],
    related: ['bien-lai-chuyen-khoan-gia-ma-qr-thanh-toan-trao-chiem-tai-khoan-ban-hang-livestream-xuan-mai', 'fanpage-website-gia-mao-thuong-hieu-mua-sam-tet-binh-luan-ao-gia-shipper-vinh-long', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, chiếm quyền' },
  },

  {
    slug: 'tai-lieu-on-thi-mien-phi-chiem-facebook-doi-mat-khau-van-bi-de-doa-anh-chinh-sua-da-nang',
    kind: 'tin-tuc',
    publishedAt: '2026-12-26T16:05:00+07:00',
    sourceLabel: 'Tạp chí An ninh mạng Việt Nam, bài “Mượn danh chia sẻ đề thi miễn phí để đánh cắp tài khoản” đăng ngày 26/12/2026, dẫn cảnh báo của Công an tỉnh An Giang và vụ việc do Công an TP Đà Nẵng thông tin: học sinh tìm tài liệu ôn tập Địa lý lớp 12 qua link chia sẻ trên Facebook, đăng nhập vào website yêu cầu tài khoản Facebook nhưng không xem được tài liệu; hôm sau tài khoản có dấu hiệu bị đăng nhập trái phép, bị mạo danh nhắn tin vay tiền, và dù đã đổi mật khẩu vẫn tiếp tục nhận tin nhắn đe dọa, hình ảnh cá nhân bị thu thập, chỉnh sửa để gây sức ép',
    sourceUrl: 'https://tapchianninhmang.vn/muon-danh-chia-se-de-thi-mien-phi-de-danh-cap-tai-khoan',
    title: 'Tài liệu ôn thi miễn phí chiếm Facebook: học sinh ở Đà Nẵng đổi mật khẩu vẫn bị đe dọa bằng ảnh cá nhân chỉnh sửa — vì sao đổi mật khẩu chưa đủ?',
    description: 'Ngày 26/12/2026, Tạp chí An ninh mạng Việt Nam đăng bài “Mượn danh chia sẻ đề thi miễn phí để đánh cắp tài khoản”, dẫn cảnh báo Công an tỉnh An Giang và vụ việc Công an TP Đà Nẵng thông tin: học sinh tìm tài liệu Địa lý lớp 12 qua link trên Facebook, đăng nhập vào trang giả mạo nhưng không xem được tài liệu; hôm sau tài khoản bị đăng nhập trái phép, mạo danh vay tiền, và dù đã đổi mật khẩu vẫn bị đe dọa bằng hình ảnh cá nhân đã thu thập, chỉnh sửa. Bài viết còn cảnh báo tệp Word, Excel, PDF ngụy trang tài liệu có thể chứa mã độc. Crisis Shield phân tích vì sao đổi mật khẩu chưa cắt hết rủi ro và thứ tự xử lý khi bị đe dọa.',
    excerpt: 'Đổi mật khẩu khóa được cánh cửa đăng nhập, nhưng không lấy lại được ảnh, tin nhắn và thông tin đối tượng đã kịp thu thập. Vụ việc ở Đà Nẵng cho thấy phần đe dọa có thể tiếp tục sau khi tài khoản đã đổi mật khẩu — và đó là lúc bằng chứng, trình báo quan trọng hơn việc trả lời tin nhắn.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/tai-lieu-on-thi-mien-phi-chiem-facebook-doi-mat-khau-van-bi-de-doa-anh-chinh-sua-da-nang.svg',
    keywords: ['tài liệu ôn thi miễn phí chiếm facebook đà nẵng', 'đổi mật khẩu vẫn bị đe dọa ảnh cá nhân chỉnh sửa', 'link đề thi miễn phí đánh cắp tài khoản học sinh', 'tệp word pdf tài liệu chứa mã độc', 'bị đe dọa phát tán ảnh sau khi bị hack facebook'],
    tags: ['Bị hack', 'Lừa đảo', 'Giả mạo thương hiệu', 'Bảo mật tài khoản'],
    intro: [
      'Ngày 26/12/2026, Tạp chí An ninh mạng Việt Nam đăng bài “Mượn danh chia sẻ đề thi miễn phí để đánh cắp tài khoản”, tổng hợp cảnh báo của Công an tỉnh An Giang về thủ đoạn mượn danh chia sẻ đề thi, tài liệu học tập miễn phí và một vụ việc cụ thể do Công an TP Đà Nẵng thông tin. Crisis Shield đã có bài riêng về cảnh báo của Công an tỉnh An Giang ngày 14/12/2026; bài viết này tập trung vào phần mới trong thông tin ngày 26/12: diễn biến sau khi tài khoản bị chiếm, khi nạn nhân đã đổi mật khẩu nhưng vẫn tiếp tục bị đe dọa, cùng cảnh báo về tệp tài liệu chứa mã độc.',
      'Theo vụ việc được thông tin, trong quá trình tìm tài liệu ôn tập môn Địa lý lớp 12, học sinh A.T. truy cập đường link được chia sẻ trên Facebook. Website yêu cầu đăng nhập tài khoản Facebook nhưng sau khi thực hiện, A.T. vẫn không thể xem tài liệu. Ngày hôm sau, tài khoản xuất hiện dấu hiệu bị đăng nhập trái phép, đối tượng mạo danh nạn nhân nhắn tin cho bạn bè, người thân để lừa vay tiền. Đáng chú ý, dù đã thay đổi mật khẩu, A.T. vẫn tiếp tục nhận tin nhắn đe dọa; đối tượng còn sử dụng hình ảnh cá nhân thu thập được để chỉnh sửa, gây sức ép, ảnh hưởng tâm lý và danh dự. Bài viết dưới đây ghi lại đúng thông tin đã công bố, rồi tách riêng phân tích của Crisis Shield.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố ngày 26/12/2026: từ link tài liệu tới đe dọa sau khi đổi mật khẩu',
        bullets: [
          'Theo Công an tỉnh An Giang được Tạp chí An ninh mạng Việt Nam dẫn lại, đối tượng đăng nội dung như “Tải trọn bộ đề thi miễn phí”, “Đề cương ôn tập mới nhất”, “Tài liệu học tập miễn phí” trên hội, nhóm học tập Facebook, Zalo và nhiều nền tảng khác, dùng tên gọi, hình ảnh tương tự trang chia sẻ học liệu uy tín để tạo lòng tin.',
          'Khi nhấn vào đường link, người dùng bị chuyển tới website giả mạo có giao diện gần giống Facebook, yêu cầu đăng nhập để xem hoặc tải tài liệu. Qua đó đối tượng thu thập tên đăng nhập, mật khẩu và mã xác thực OTP để chiếm quyền kiểm soát tài khoản.',
          'Vụ việc ở Đà Nẵng: học sinh A.T. tìm tài liệu Địa lý lớp 12, vào link chia sẻ trên Facebook, đăng nhập nhưng không xem được tài liệu; hôm sau tài khoản có dấu hiệu bị đăng nhập trái phép và bị mạo danh nhắn tin vay tiền bạn bè, người thân.',
          'Dù đã thay đổi mật khẩu, nạn nhân vẫn tiếp tục nhận tin nhắn đe dọa; hình ảnh cá nhân thu thập được bị chỉnh sửa để gây sức ép. Bài báo không công bố số tiền bị đòi, kết quả xử lý vụ việc hay danh tính đối tượng, và Crisis Shield không bổ sung các chi tiết đó.',
          'Ngoài trang đăng nhập giả mạo, bài viết cảnh báo đối tượng còn phát tán mã độc qua tệp ngụy trang tài liệu Word, Excel, PDF; mở tệp, cài phần mềm không rõ nguồn gốc hoặc cấp quyền truy cập bất thường có thể khiến thiết bị bị xâm nhập, dữ liệu cá nhân bị đánh cắp.',
          'Khuyến cáo chính thức: cảnh giác website tên miền bất thường, link rút gọn không rõ nguồn gốc, trang yêu cầu đăng nhập mạng xã hội, email để xem tài liệu được giới thiệu là công khai; kiểm tra địa chỉ trên thanh trình duyệt, không đánh giá độ tin cậy chỉ qua hình ảnh, logo, giao diện; ưu tiên tài liệu từ giáo viên, nhà trường, thư viện điện tử, nền tảng giáo dục uy tín; không cung cấp mật khẩu, mã OTP qua link lạ, không cài phần mềm không rõ nguồn gốc để tải tài liệu; bật xác thực hai yếu tố, dùng mật khẩu riêng cho từng tài khoản, kiểm tra lịch sử đăng nhập và thiết bị đang truy cập.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: đổi mật khẩu khóa cửa mới, không xóa được thứ đã bị lấy đi',
        paragraphs: [
          'Crisis Shield phân tích: chi tiết “đã đổi mật khẩu vẫn bị đe dọa” là điểm quan trọng nhất của vụ việc, vì nó phá vỡ suy nghĩ phổ biến rằng xử lý tài khoản bị hack chỉ là đổi mật khẩu. Đổi mật khẩu, đăng xuất phiên lạ và bật xác thực hai yếu tố là việc phải làm ngay để cắt quyền truy cập tiếp theo. Nhưng trong khoảng thời gian đối tượng đã vào được tài khoản, họ có thể đã xem, tải xuống ảnh cá nhân, tin nhắn, danh sách bạn bè và thông tin riêng tư. Những thứ đã bị sao chép ra ngoài không tự biến mất khi mật khẩu thay đổi. Vì vậy nạn nhân có thể đồng thời ở hai trạng thái: tài khoản đã an toàn hơn, nhưng phần đe dọa bằng ảnh chỉnh sửa, thông tin đã thu thập vẫn tiếp diễn. Hai trạng thái này cần hai cách xử lý khác nhau, và trộn lẫn chúng khiến nhiều người hoặc hoảng loạn chuyển tiền, hoặc chủ quan bỏ qua tin đe dọa vì nghĩ đổi mật khẩu là xong.',
          'Lớp thứ hai là tệp tài liệu chứa mã độc. Trang đăng nhập giả mạo lấy mật khẩu, mã OTP tại thời điểm bạn nhập; tệp Word, Excel, PDF ngụy trang và phần mềm không rõ nguồn gốc tấn công thiết bị, có thể mở đường lấy dữ liệu sau đó. Người dùng vì vậy phải kiểm tra cả hai cửa: trang đích có đòi đăng nhập Facebook, email, mã OTP không, và tệp tải về có đòi cài thêm phần mềm, cấp quyền bất thường không. Một tài liệu ôn thi thật không cần mật khẩu Facebook của bạn, không cần mã OTP và không cần bạn tắt cảnh báo bảo mật hay cấp quyền truy cập sâu vào thiết bị. Link được chia sẻ trong nhóm học tập quen thuộc cũng không bảo chứng điều gì, vì chính bài báo lưu ý tài khoản người quen có thể đã bị chiếm quyền và bị dùng để phát tán link độc hại.',
          'Với học sinh, sinh viên, sức ép tâm lý là một phần của thủ đoạn: ảnh cá nhân bị chỉnh sửa, đe dọa danh dự khiến nạn nhân sợ gia đình, nhà trường biết chuyện và dễ làm theo yêu cầu trong im lặng. Crisis Shield nói thẳng: im lặng và chuyển tiền không làm bằng chứng trong tay đối tượng biến mất, mà thường mở thêm yêu cầu tiếp theo. Việc cần làm là giữ bằng chứng, nói với phụ huynh, thầy cô hoặc người lớn đáng tin cậy và trình báo cơ quan công an khi bị đe dọa, tống tiền, như khuyến cáo trong bài báo. Đây không phải lỗi đáng xấu hổ của người tìm tài liệu ôn thi; đây là hành vi chiếm tài khoản và đe dọa của đối tượng.',
        ],
      },
      {
        heading: 'Việc cần làm: khi thấy link tài liệu, khi đã đăng nhập nhầm và khi đang bị đe dọa',
        bullets: [
          'Trước khi bấm: ưu tiên tài liệu từ giáo viên, nhà trường, thư viện điện tử, nền tảng giáo dục uy tín. Với link trong nhóm học tập, kiểm tra tên miền trên thanh trình duyệt; dừng ngay nếu trang đòi đăng nhập Facebook, email để xem tài liệu công khai, hoặc đòi mật khẩu, mã OTP. Không cài phần mềm không rõ nguồn gốc, không cấp quyền bất thường để mở tệp Word, Excel, PDF tải từ link lạ.',
          'Nếu đã nhập mật khẩu, mã OTP: mở ứng dụng Facebook chính thức hoặc tự gõ địa chỉ chính thức trên thiết bị quen thuộc, đổi mật khẩu ngay, đăng xuất mọi phiên, thiết bị lạ, kiểm tra email, số điện thoại khôi phục có bị đổi không, bật xác thực hai yếu tố và dùng mật khẩu riêng cho Facebook, email, ngân hàng. Đổi cả mật khẩu email liên kết nếu đã dùng chung mật khẩu.',
          'Báo ngay cho bạn bè, người thân qua kênh khác rằng tài khoản có thể bị mạo danh vay tiền, gửi link lạ; đồng thời rà soát tin nhắn đã gửi, bài đăng, ảnh và thông tin cá nhân trong tài khoản để biết đối tượng có thể đã tiếp cận những gì.',
          'Nếu đã mở tệp tài liệu nghi chứa mã độc hoặc cài phần mềm lạ: ngắt kết nối mạng của thiết bị nếu thấy dấu hiệu bất thường, không đăng nhập ngân hàng trên thiết bị đó, quét bằng phần mềm bảo mật uy tín đã có sẵn, đổi mật khẩu các tài khoản quan trọng từ một thiết bị sạch khác và cân nhắc nhờ kỹ thuật viên, nhà trường hỗ trợ kiểm tra thiết bị.',
          'Nếu đang bị đe dọa bằng ảnh cá nhân chỉnh sửa: không chuyển tiền, không gửi thêm ảnh, giấy tờ, mã OTP và không thương lượng một mình. Lưu toàn bộ tin nhắn đe dọa, tài khoản gửi, đường link, thời gian, ảnh bị chỉnh sửa nếu đối tượng gửi kèm; nói với phụ huynh, thầy cô và trình báo cơ quan công an gần nhất. Nếu ảnh nhạy cảm bị đăng, phát tán, báo cáo trên nền tảng theo hạng mục hình ảnh riêng tư không đồng thuận, quấy rối, đe dọa kèm bằng chứng, tách khỏi việc khôi phục tài khoản.',
          'Phụ huynh, giáo viên: hướng dẫn học sinh nhận diện website giả mạo nhất là mùa ôn thi, tuyển sinh, nhập học; cảnh giác lời mời “đề thi thật”, “đáp án độc quyền”, “tài liệu nội bộ”. Khi con em báo bị chiếm tài khoản, bị đe dọa, ưu tiên giữ bằng chứng và trình báo thay vì trách mắng khiến nạn nhân giấu tiếp.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Bài báo ngày 26/12/2026 dẫn cảnh báo của Công an tỉnh An Giang và vụ việc do Công an TP Đà Nẵng thông tin; bài báo không công bố kết quả điều tra, số tiền thiệt hại hay việc đối tượng đã bị xử lý ra sao, nên bài viết này không khẳng định các điểm đó và không coi mọi link tài liệu học tập, mọi tệp Word, PDF chia sẻ trong nhóm học tập đều là lừa đảo. Điểm phân biệt là yêu cầu đăng nhập, mật khẩu, mã OTP, cài phần mềm lạ và cấp quyền bất thường.',
          'Giới hạn nữa cần nói rõ: khôi phục, bảo vệ tài khoản Facebook xử lý được quyền truy cập và hỗ trợ báo cáo nội dung vi phạm trên nền tảng, nhưng không tự thu hồi được ảnh, dữ liệu đối tượng đã sao chép ra ngoài và không thay thế việc trình báo cơ quan công an khi bị đe dọa, tống tiền. Nếu tài khoản của bạn bị chiếm quyền, bị mạo danh vay tiền hoặc ảnh cá nhân bị chỉnh sửa, phát tán, Crisis Shield kiểm tra miễn phí trước và chỉ xử lý qua kênh chính thức của nền tảng kèm bằng chứng; Crisis Shield không yêu cầu mật khẩu hay mã OTP qua tin nhắn, và giá khôi phục tài khoản báo riêng sau khi kiểm tra ca.',
        ],
      },
    ],
    related: ['canh-bao-link-de-thi-mien-phi-gia-mao-chiem-tai-khoan-facebook', 'facebook-bi-hack-nhan-tin-vay-tien-ban-be', 'bi-dang-anh-nhay-cam-rieng-tu-khong-dong-y-go-khan-cap-facebook-tiktok'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, chiếm quyền' },
  },

  {
    slug: 'tuyen-dung-viec-nhe-luong-cao-cho-thue-tai-khoan-mang-xa-hoi-ngan-hang-vinh-long',
    kind: 'tin-tuc',
    publishedAt: '2026-12-26T11:05:00+07:00',
    sourceLabel: 'Cổng thông tin điện tử Công an tỉnh Vĩnh Long, bài “Cảnh giác bẫy tuyển dụng việc nhẹ lương cao trên không gian mạng” (trang nguồn không hiển thị ngày đăng trong bản đọc; Crisis Shield ghi nhận ngày 26/12/2026): đối tượng lập tài khoản mạng xã hội, hội nhóm tuyển dụng, Fanpage giả mạo doanh nghiệp, cửa hàng, trung tâm giới thiệu việc làm, hứa thu nhập cao, thời gian linh hoạt, không cần trình độ hay kinh nghiệm; sau đó yêu cầu nộp phí hồ sơ, giữ chỗ, đồng phục, đào tạo, bảo đảm, hoặc làm nhiệm vụ trực tuyến nạp tiền nhận hoa hồng; nguy hiểm hơn là dụ cho thuê, cho mượn, mua bán tài khoản ngân hàng, tài khoản mạng xã hội, cung cấp thông tin Căn cước, mã xác thực, nhận tiền rồi chuyển tiếp để che giấu dòng tiền lừa đảo',
    sourceUrl: 'https://congan.vinhlong.gov.vn/canh-bao-phuong-thuc-thu-doan-cua-toi-pham/canh-giac-bay-tuyen-dung-viec-nhe-luong-cao-tren-khong-gian-mang-8312.html',
    title: 'Bẫy tuyển dụng “việc nhẹ lương cao” trên Fanpage, hội nhóm: nộp phí, nạp tiền làm nhiệm vụ, rồi bị dụ cho thuê tài khoản mạng xã hội, ngân hàng, nhận tiền chuyển tiếp — công an Vĩnh Long cảnh báo',
    description: 'Công an tỉnh Vĩnh Long cảnh báo bẫy tuyển dụng việc nhẹ lương cao trên không gian mạng: đối tượng lập tài khoản mạng xã hội, hội nhóm tuyển dụng, Fanpage giả mạo doanh nghiệp, cửa hàng, trung tâm giới thiệu việc làm, trình bày chuyên nghiệp kèm ảnh văn phòng, giấy phép kinh doanh và nhận xét tích cực, hứa thu nhập cao, thời gian linh hoạt, không cần trình độ, kinh nghiệm. Sau khi tạo lòng tin, đối tượng yêu cầu nộp phí hồ sơ, giữ chỗ, đồng phục, đào tạo, tiền bảo đảm, hoặc làm nhiệm vụ đặt mua sản phẩm, tăng tương tác, đánh giá đơn hàng, nạp tiền ngày càng lớn để nhận hoa hồng. Cảnh báo nhấn mạnh thủ đoạn nguy hiểm hơn: dụ cho thuê, cho mượn, mua bán tài khoản ngân hàng, tài khoản mạng xã hội, cung cấp thông tin Căn cước, mã xác thực, nhận tiền rồi chuyển tiếp, có thể là cách che giấu dòng tiền phục vụ lừa đảo. Trang nguồn không hiển thị ngày đăng trong bản đọc; Crisis Shield ghi nhận ngày 26/12/2026 và tách riêng phân tích vì sao người cho thuê tài khoản không còn là nạn nhân đứng ngoài.',
    excerpt: 'Mất tiền nộp phí, nạp nhiệm vụ mới là lớp đầu. Lớp nguy hiểm hơn là khi “công việc” yêu cầu bạn cho thuê tài khoản ngân hàng, mạng xã hội, đưa ảnh Căn cước, mã OTP hoặc nhận tiền rồi chuyển tiếp: lúc đó tên của bạn đứng trên dòng tiền của người khác.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/tuyen-dung-viec-nhe-luong-cao-cho-thue-tai-khoan-mang-xa-hoi-ngan-hang-vinh-long.svg',
    keywords: ['tuyển dụng việc nhẹ lương cao lừa đảo công an vĩnh long', 'cho thuê tài khoản ngân hàng mạng xã hội nhận tiền chuyển tiếp', 'fanpage giả mạo doanh nghiệp tuyển dụng nộp phí hồ sơ', 'làm nhiệm vụ nạp tiền hoa hồng tuyển dụng online lừa đảo', 'cung cấp căn cước mã otp cho nhà tuyển dụng giả mạo'],
    tags: ['Lừa đảo', 'Giả mạo thương hiệu', 'Fanpage', 'Bảo mật tài khoản'],
    intro: [
      'Cổng thông tin điện tử Công an tỉnh Vĩnh Long đăng bài “Cảnh giác bẫy tuyển dụng việc nhẹ lương cao trên không gian mạng”, cảnh báo thủ đoạn lập tài khoản mạng xã hội, hội nhóm tuyển dụng, Fanpage giả mạo doanh nghiệp, cửa hàng, trung tâm giới thiệu việc làm để đăng tin tuyển nhân viên. Trang nguồn không hiển thị ngày đăng trong bản đọc, vì vậy bài viết này không gán một ngày đăng cụ thể cho cảnh báo; Crisis Shield ghi nhận và phân tích cảnh báo ngày 26/12/2026, thời điểm nhu cầu tìm việc, làm thêm dịp cuối năm, cận Tết tăng cao — đúng nhóm người cảnh báo nhắc tới: thanh niên, sinh viên và người lao động.',
      'Điểm đáng chú ý nhất của cảnh báo không nằm ở khoản phí hồ sơ hay tiền nạp nhiệm vụ, mà ở bước tiếp theo: đối tượng dụ người tìm việc cho thuê, cho mượn hoặc mua bán tài khoản ngân hàng, tài khoản mạng xã hội, cung cấp thông tin Căn cước, mã xác thực, hoặc nhận tiền rồi chuyển tiếp đến tài khoản khác để hưởng tiền công. Theo cơ quan công an, đây có thể là phương thức che giấu dòng tiền phục vụ hoạt động lừa đảo và các hành vi vi phạm pháp luật khác. Bài viết dưới đây ghi lại đúng cảnh báo đã công bố, rồi tách riêng phần phân tích của Crisis Shield về vì sao người cho thuê tài khoản, nhận tiền hộ không còn đứng ngoài vụ việc.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố: Fanpage, hội nhóm giả mạo doanh nghiệp dựng lòng tin tuyển dụng',
        bullets: [
          'Theo Công an tỉnh Vĩnh Long, thủ đoạn phổ biến là đối tượng lập tài khoản mạng xã hội, hội nhóm tuyển dụng, Fanpage giả mạo doanh nghiệp, cửa hàng, trung tâm giới thiệu việc làm hoặc sử dụng danh nghĩa nhà tuyển dụng để đăng thông tin tuyển nhân viên.',
          'Nội dung tuyển dụng thường được trình bày chuyên nghiệp, kèm hình ảnh văn phòng, giấy phép kinh doanh, thông tin doanh nghiệp hoặc những lời nhận xét tích cực nhằm tạo lòng tin.',
          'Khi có người liên hệ, đối tượng nhanh chóng tiếp cận, tư vấn và hứa hẹn mức thu nhập cao, thời gian làm việc linh hoạt, không cần trình độ chuyên môn hay kinh nghiệm.',
          'Sau khi tạo được sự tin tưởng, đối tượng đưa ra yêu cầu bất thường như nộp phí hồ sơ, phí giữ chỗ, phí đồng phục, phí đào tạo hoặc tiền bảo đảm để được nhận việc.',
          'Một số trường hợp yêu cầu người tìm việc thực hiện nhiệm vụ trực tuyến như đặt mua sản phẩm, tăng tương tác, đánh giá đơn hàng, bình chọn hoặc hoàn thành giao dịch để nhận hoa hồng; ban đầu nạn nhân có thể được hoàn trả một khoản tiền nhỏ tạo niềm tin, sau đó nhiệm vụ có giá trị lớn hơn, yêu cầu nạp thêm tiền với lý do nâng cấp nhiệm vụ, xác minh tài khoản, hoàn thành chỉ tiêu hoặc mở khóa khoản tiền đã tích lũy, rồi trì hoãn hoàn trả và chiếm đoạt toàn bộ số tiền khi người tham gia không còn khả năng chuyển tiền.',
          'Cảnh báo không công bố số vụ việc, số nạn nhân hay số tiền thiệt hại cụ thể. Đây là khuyến cáo phòng ngừa theo phương thức, thủ đoạn đã ghi nhận, không phải thông báo kết quả điều tra một vụ án cụ thể.',
        ],
      },
      {
        heading: 'Thủ đoạn nguy hiểm hơn trong cảnh báo: cho thuê tài khoản, đưa Căn cước, OTP, nhận tiền chuyển tiếp',
        bullets: [
          'Theo cơ quan công an, nguy hiểm hơn cả việc bị chiếm đoạt tiền, một số đối tượng lợi dụng tuyển dụng trực tuyến để dụ dỗ người dân tham gia những hoạt động có dấu hiệu vi phạm pháp luật: mời gọi làm việc lương cao, không cần trình độ, sau đó yêu cầu cho thuê, cho mượn hoặc mua bán tài khoản ngân hàng, tài khoản mạng xã hội, cung cấp thông tin Căn cước, thông tin định danh, mã xác thực hoặc nhận tiền rồi chuyển tiếp đến những tài khoản khác.',
          'Thực chất, đây có thể là phương thức đối tượng sử dụng để che giấu dòng tiền, phục vụ hoạt động lừa đảo và các hành vi vi phạm pháp luật khác. Người tham gia dù chỉ nghĩ đơn giản là làm thêm để nhận tiền công vẫn có nguy cơ bị lợi dụng, liên quan đến các vụ việc có tính chất phức tạp.',
          'Cảnh báo còn nêu chiêu trò tuyển dụng việc làm ở nước ngoài hứa thu nhập cao, bao ăn ở, chi phí thấp hoặc không mất phí; sau khi tạo lòng tin, đối tượng yêu cầu chuyển tiền làm thủ tục, đặt cọc, mua vé hoặc cung cấp giấy tờ cá nhân, một số trường hợp có nguy cơ bị đưa ra nước ngoài trái phép, bóc lột sức lao động hoặc cưỡng ép tham gia lừa đảo trên không gian mạng.',
          'Khuyến cáo chính thức: xác minh đầy đủ tên doanh nghiệp, địa chỉ hoạt động, mã số doanh nghiệp, người đại diện và thông tin liên hệ trước khi ứng tuyển; ưu tiên đơn vị, tổ chức giới thiệu việc làm có địa chỉ và hoạt động hợp pháp.',
          'Tuyệt đối không chuyển tiền cho nhà tuyển dụng dưới bất kỳ hình thức nào khi chưa xác minh rõ tính hợp pháp; không tham gia nhiệm vụ trực tuyến yêu cầu nạp tiền nhận hoa hồng; không cho thuê, cho mượn, mua bán tài khoản ngân hàng, tài khoản mạng xã hội; không cung cấp giấy tờ tùy thân, thông tin định danh, mật khẩu, mã OTP cho người không rõ ràng trên không gian mạng; đặc biệt không nhận tiền từ người không quen biết vào tài khoản cá nhân rồi chuyển tiếp theo yêu cầu để hưởng tiền công.',
          'Với lời mời làm việc ở nước ngoài: tìm hiểu kỹ đơn vị tuyển dụng, doanh nghiệp dịch vụ và điều kiện hợp đồng, không tự ý chuyển tiền hoặc giao giấy tờ cá nhân cho môi giới không rõ lai lịch. Khi phát hiện tuyển dụng có dấu hiệu giả mạo, lừa đảo hoặc bị đe dọa, ép buộc tham gia hoạt động trái pháp luật, lưu giữ chứng cứ, ngừng giao dịch và thông báo ngay cho cơ quan công an.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: cho thuê tài khoản là đưa tên mình đứng đầu dòng tiền của người khác',
        paragraphs: [
          'Crisis Shield phân tích: ba lớp của bẫy tuyển dụng này gây hại theo ba cách khác nhau, và lớp cuối khác hẳn hai lớp đầu. Nộp phí hồ sơ, phí giữ chỗ là mất một khoản tiền xác định. Nạp tiền làm nhiệm vụ là mất tiền theo cơ chế leo thang quen thuộc: khoản hoàn nhỏ ban đầu tạo niềm tin, rồi mỗi nhiệm vụ sau lớn hơn nhiệm vụ trước, kèm lý do nâng cấp, xác minh, mở khóa tiền đã tích lũy để người tham gia tự nạp tiếp thay vì dừng lại. Nhưng cho thuê tài khoản ngân hàng, tài khoản mạng xã hội, đưa ảnh Căn cước, mã OTP hay nhận tiền rồi chuyển tiếp không chỉ là mất tiền: nó biến danh tính và tài khoản của chính người tìm việc thành công cụ trong chuỗi lừa đảo người khác. Khi nạn nhân của một vụ lừa đảo khác chuyển tiền vào tài khoản mang tên bạn, hoặc một Fanpage, tài khoản mạng xã hội mang thông tin của bạn bị dùng để đăng tin giả mạo, đầu mối đầu tiên cơ quan chức năng, ngân hàng và nền tảng nhìn thấy là tên của bạn, không phải đối tượng đứng sau đã trả tiền công cho bạn.',
          'Đó là lý do lời hứa “chỉ cho mượn tài khoản, không làm gì sai, vẫn nhận tiền công” nguy hiểm hơn vẻ ngoài của nó. Người cho thuê thường không biết tiền đi qua tài khoản mình là tiền gì, của ai, và cũng không kiểm soát được tài khoản mạng xã hội, ảnh Căn cước, mã xác thực đã giao đi sẽ bị dùng vào việc gì: lập tài khoản giả mạo, xác minh danh tính cho tài khoản khác, hay tiếp tục dụ người tiếp theo. Cảnh báo của Công an tỉnh Vĩnh Long dùng đúng cụm từ cần nhớ: che giấu dòng tiền. Dòng tiền cần che giấu là dòng tiền không muốn lộ chủ thật, và người cho thuê tài khoản chính là lớp che đó. Crisis Shield không kết luận thay cơ quan điều tra về trách nhiệm pháp lý của từng trường hợp cụ thể — việc đó phụ thuộc vào việc người tham gia biết gì, làm gì và hưởng lợi ra sao — nhưng nói thẳng giới hạn này để người tìm việc hiểu: “em chỉ nhận tiền công, không biết gì” là câu phải giải trình sau khi sự việc xảy ra, không phải lá chắn ngăn sự việc xảy ra.',
          'Dấu hiệu nhận diện nằm ở tổ hợp, không nằm ở từng chi tiết riêng lẻ. Ảnh văn phòng, giấy phép kinh doanh, nhận xét tích cực trên Fanpage, hội nhóm tuyển dụng đều có thể sao chép hoặc dàn dựng, giống hệt cách trang bán hàng giả dựng bình luận khen. Tổ hợp phải dừng lại là: thu nhập cao bất thường so với công việc đơn giản, không rõ bản chất; không cần trình độ, kinh nghiệm; và một yêu cầu chạm vào tiền hoặc danh tính của bạn trước khi có hợp đồng, địa chỉ, pháp nhân kiểm chứng được — nộp phí, nạp tiền nhiệm vụ, cho thuê tài khoản, đưa Căn cước, OTP, nhận tiền chuyển tiếp. Một nhà tuyển dụng thật trả lương cho bạn; nhà tuyển dụng giả mạo trong cảnh báo này làm ngược lại: tiền và danh tính chảy từ bạn sang họ trước, còn “công việc” chỉ là câu chuyện bọc bên ngoài.',
        ],
      },
      {
        heading: 'Việc cần làm: trước khi ứng tuyển, khi bị yêu cầu cho thuê tài khoản và khi đã lỡ giao tài khoản, giấy tờ',
        bullets: [
          'Trước khi ứng tuyển qua Fanpage, hội nhóm, tài khoản mạng xã hội: xác minh tên doanh nghiệp, địa chỉ hoạt động, mã số doanh nghiệp, người đại diện và thông tin liên hệ qua kênh chính thức bạn tự tìm tới, không dùng số điện thoại, đường link do chính trang tuyển dụng nghi vấn cung cấp để tự xác minh trang đó.',
          'Không chuyển bất kỳ khoản phí hồ sơ, giữ chỗ, đồng phục, đào tạo, bảo đảm nào khi chưa xác minh rõ tính hợp pháp của việc tuyển dụng; không nạp tiền làm nhiệm vụ đặt mua sản phẩm, tăng tương tác, đánh giá đơn hàng để nhận hoa hồng, kể cả khi nhiệm vụ đầu tiên đã được hoàn một khoản nhỏ.',
          'Dừng ngay khi “công việc” yêu cầu cho thuê, cho mượn, mua bán tài khoản ngân hàng, tài khoản mạng xã hội, cung cấp ảnh Căn cước, thông tin định danh, mật khẩu, mã OTP, hoặc nhận tiền từ người lạ vào tài khoản cá nhân rồi chuyển tiếp để hưởng tiền công. Đây không còn là tuyển dụng, dù mức lương hứa hẹn cao đến đâu.',
          'Với lời mời làm việc ở nước ngoài bao ăn ở, chi phí thấp, không mất phí: kiểm tra kỹ đơn vị tuyển dụng, doanh nghiệp dịch vụ, điều kiện hợp đồng; không chuyển tiền đặt cọc, làm thủ tục, mua vé và không giao giấy tờ cá nhân cho môi giới không rõ lai lịch.',
          'Chủ doanh nghiệp, thương hiệu bị lập Fanpage, hội nhóm giả mạo tuyển dụng: công bố cố định kênh tuyển dụng chính thức và khẳng định rõ doanh nghiệp không thu phí hồ sơ, không yêu cầu ứng viên cho thuê tài khoản hay nạp tiền nhiệm vụ; lưu đường dẫn, ảnh chụp trang giả, tin nhắn dụ ứng viên và báo cáo giả mạo, lừa đảo trên nền tảng kèm bằng chứng, đồng thời kiểm tra quyền quản trị Fanpage, BM, bật xác thực hai yếu tố để trang thật không bị chiếm quyền dùng tiếp.',
          'Nếu đã nộp phí, nạp tiền nhiệm vụ: dừng mọi khoản chuyển tiếp theo kể cả khi đối tượng nói cần nạp thêm để mở khóa tiền đã tích lũy; liên hệ ngân hàng ngay đề nghị hỗ trợ kiểm tra, ngăn chặn giao dịch nếu còn khả năng; lưu tin nhắn, đường link, thông tin tài khoản nhận tiền, chứng từ và trình báo cơ quan công an gần nhất.',
          'Nếu đã cho thuê, cho mượn tài khoản, đưa ảnh Căn cước, mật khẩu, mã OTP hoặc đã nhận tiền chuyển tiếp: ngừng ngay, liên hệ ngân hàng đề nghị khóa, kiểm soát tài khoản liên quan, đổi mật khẩu Facebook, email, ngân hàng từ ứng dụng, website chính thức do bạn tự mở, đăng xuất phiên không nhận ra, bật xác thực hai yếu tố, kiểm tra email, số điện thoại khôi phục và danh sách quản trị Fanpage, BM nếu tài khoản giữ quyền quản trị; lưu giữ toàn bộ tin nhắn, thỏa thuận tiền công, lịch sử giao dịch và chủ động trình báo cơ quan công an để được hướng dẫn, thay vì chờ bị gọi tên trong vụ việc của người khác.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo của Công an tỉnh Vĩnh Long là khuyến cáo phòng ngừa về phương thức, thủ đoạn tuyển dụng việc nhẹ lương cao; trang nguồn không hiển thị ngày đăng trong bản đọc và không công bố số vụ, số nạn nhân hay số tiền thiệt hại, nên bài viết không bổ sung các con số đó và không khẳng định mọi tin tuyển dụng online, mọi công việc làm thêm dịp cuối năm đều là lừa đảo. Việc làm thật vẫn tồn tại; điểm phân biệt là pháp nhân kiểm chứng được, hợp đồng rõ ràng và việc nhà tuyển dụng không yêu cầu tiền, tài khoản, giấy tờ định danh của bạn trước khi bạn làm ra đồng lương đầu tiên.',
          'Một giới hạn nữa cần nói thẳng: báo cáo Fanpage, hội nhóm tuyển dụng giả mạo trên Facebook hay nền tảng khác giúp nền tảng xem xét gỡ trang, nhưng không tự thu hồi được tiền đã nộp phí, nạp nhiệm vụ, và không tự xóa được lịch sử giao dịch đã đi qua tài khoản bạn cho thuê, cho mượn; việc ngăn chặn giao dịch, truy xét dòng tiền và xác định trách nhiệm thuộc về ngân hàng và cơ quan công an. Nếu tài khoản Facebook, Fanpage của bạn bị chiếm quyền, bị dùng để đăng tin tuyển dụng, bán hàng giả mạo, Crisis Shield kiểm tra miễn phí trước và chỉ xử lý qua kênh báo cáo, kháng nghị chính thức của nền tảng kèm bằng chứng; Crisis Shield không yêu cầu bạn đưa mật khẩu hay mã OTP qua tin nhắn.',
        ],
      },
    ],
    related: ['lam-nhiem-vu-online-facebook-telegram-suyt-mat-150-trieu-ha-tinh', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'lua-ban-bm-facebook-260-trieu-khoi-to-hung-yen-mua-tai-khoan-quang-cao'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, bị giả mạo' },
  },

  {
    slug: 'facebook-dinh-chi-180-ngay-ban-be-con-thay-trang-ca-nhan-bai-viet-khong',
    kind: 'huong-dan',
    publishedAt: '2026-12-26T10:00:00+07:00',
    title: 'Facebook bị đình chỉ 180 ngày: bạn bè còn thấy trang cá nhân, bài viết và ảnh của bạn không?',
    description: 'Tài khoản Facebook bị đình chỉ 180 ngày thì người khác còn tìm thấy trang cá nhân, xem bài viết cũ, ảnh và bình luận không? Phân biệt đình chỉ, vô hiệu hóa và khóa tạm thời, cách kiểm tra từ tài khoản khác và việc nên làm trong lúc chờ kháng nghị.',
    excerpt: 'Bị đình chỉ không đồng nghĩa trang cá nhân biến mất ngay với mọi người. Mức hiển thị phụ thuộc trạng thái tài khoản, cài đặt quyền riêng tư cũ và từng nội dung; đừng suy từ việc bạn không đăng nhập được.',
    category: 'Khôi phục Facebook',
    readTime: '6 phút',
    image: '/article-images/facebook-dinh-chi-180-ngay-ban-be-con-thay-trang-ca-nhan-bai-viet-khong.svg',
    keywords: ['facebook đình chỉ 180 ngày bạn bè còn thấy trang cá nhân không', 'tài khoản bị đình chỉ người khác có xem được bài viết không', 'facebook bị vô hiệu hóa bạn bè có tìm thấy không', 'kiểm tra trang cá nhân facebook bị đình chỉ từ tài khoản khác'],
    tags: ['Đình chỉ 180 ngày', 'Facebook', 'Trang cá nhân', 'Kháng nghị'],
    intro: [
      'Khi Facebook báo tài khoản bị đình chỉ 180 ngày, câu hỏi nhiều người lo ngay sau hạn kháng nghị là: bạn bè, khách hàng còn thấy trang cá nhân, bài viết bán hàng, ảnh và bình luận cũ của mình không? Có người sợ khách tưởng mình chặn họ; có người ngược lại sợ nội dung cũ vẫn hiện trong khi mình không vào sửa, xóa hay trả lời được.',
      'Không có một đáp án chung cho mọi tài khoản. "Bạn không đăng nhập được" và "người khác không thấy gì" là hai chuyện khác nhau. Bài này tách rõ ba trạng thái dễ nhầm — đình chỉ chờ kháng nghị, tài khoản bị vô hiệu hóa và khóa/xác minh tạm thời — cách tự kiểm tra bằng tài khoản khác mà không làm hỏng hồ sơ, và việc nên thông báo cho khách trong lúc chờ.',
    ],
    sections: [
      {
        heading: 'Ba trạng thái dễ nhầm và mức hiển thị thường gặp',
        bullets: [
          'Đình chỉ chờ kháng nghị (màn hình đếm 180 ngày): bạn bị chặn đăng nhập, đăng bài và tương tác. Trang cá nhân có thể vẫn còn trong danh sách bạn bè, tin nhắn cũ vẫn nằm trong hộp thư của người kia, nhưng bài viết, ảnh và khả năng tìm kiếm thường bị hạn chế mạnh hoặc không mở được tùy trường hợp. Đừng kết luận chỉ từ một lần tìm kiếm.',
          'Tài khoản bị vô hiệu hóa sau khi kháng nghị bị từ chối hoặc quá hạn: trang cá nhân thường không còn hiển thị như một tài khoản đang hoạt động, người khác khó tìm thấy, nhưng tin nhắn, bình luận, bài được gắn thẻ và nội dung người khác đăng về bạn không tự biến mất theo.',
          'Khóa xác minh tạm thời (checkpoint 956/282, yêu cầu xác minh danh tính): đây chưa phải đình chỉ 180 ngày. Sau khi xác minh đạt, tài khoản thường trở lại; trong lúc khóa, hiển thị cũng có thể bị hạn chế. Nhầm hai trạng thái này khiến nhiều người kháng nghị sai cửa.',
          'Fanpage, nhóm và tài khoản quảng cáo là đối tượng riêng: trang cá nhân bị đình chỉ không tự xóa Fanpage bạn quản trị, nhưng nếu bạn là quản trị viên duy nhất thì Fanpage mất người điều hành. Bài viết trên Fanpage vẫn có thể hiện với khách trong khi bạn không trả lời được.',
        ],
      },
      {
        heading: 'Cách kiểm tra đúng từ bên ngoài, không làm hỏng hồ sơ',
        bullets: [
          'Nhờ một người bạn đáng tin cậy (không dùng tài khoản giả mạo danh bạn) tìm tên bạn, mở từ danh sách bạn bè và từ một bài viết/bình luận cũ, chụp lại kết quả kèm ngày giờ. Kiểm tra cả ba đường: tìm kiếm, danh sách bạn bè, link trực tiếp tới trang cá nhân nếu còn lưu.',
          'Kiểm tra riêng Fanpage, nhóm bán hàng và bài viết được gắn thẻ: khách còn thấy giá, số điện thoại, bài ghim cũ không; có ai khác còn quyền quản trị để ghim thông báo tạm thời không.',
          'Ghi lại những gì còn hiện mà gây rủi ro: số điện thoại, địa chỉ, ảnh giấy tờ, thông tin ngân hàng trong bài cũ. Đây là danh sách xử lý ngay khi lấy lại được tài khoản, hoặc báo cáo quyền riêng tư nếu nội dung bị người khác đăng lại.',
          'Không tạo tài khoản mới mạo danh chính mình để "kiểm tra" rồi kết bạn, nhắn tin cho toàn bộ khách: tài khoản mới dễ bị khóa tiếp, khách dễ nhầm với giả mạo, và việc này không giúp hồ sơ kháng nghị gốc.',
        ],
      },
      {
        heading: 'Việc nên làm trong lúc chờ kháng nghị 180 ngày',
        bullets: [
          'Ưu tiên kháng nghị đúng cửa trước: giấy tờ khớp tên, ngày sinh trên tài khoản, ảnh rõ bốn góc, video selfie theo hướng dẫn trên màn hình nếu được yêu cầu. Hạn 180 ngày là hạn gửi kháng nghị, không phải thời gian chờ tự mở.',
          'Nếu bán hàng: thông báo qua kênh khách đã biết (số điện thoại, Zalo, Fanpage còn quản trị viên khác) rằng tài khoản đang bị đình chỉ, đang kháng nghị qua kênh chính thức, và cảnh báo khách không chuyển tiền cho tài khoản mới lạ tự xưng là bạn. Kẻ giả mạo thường xuất hiện đúng lúc này.',
          'Chuẩn bị danh sách quyền cần khôi phục sau khi mở: quản trị Fanpage, BM, tài khoản quảng cáo, nhóm. Kiểm tra ai còn quyền, bổ sung quản trị viên dự phòng đáng tin cậy cho Fanpage/nhóm khi có thể, để một tài khoản bị khóa không kéo theo toàn bộ kênh bán hàng.',
          'Lưu bằng chứng trạng thái: ảnh chụp màn hình đình chỉ có ngày, email thông báo của Meta, kết quả kiểm tra hiển thị từ tài khoản bạn bè. Hồ sơ này dùng khi kháng nghị bị từ chối hoặc cần đối chiếu về sau.',
        ],
      },
      {
        heading: 'Lỗi làm mất cơ hội và giới hạn thật',
        bullets: [
          'Nghe lời "chờ hết 180 ngày tự mở": hết hạn mà chưa kháng nghị đạt, tài khoản có thể bị vô hiệu hóa vĩnh viễn. Đây là lỗi mất cơ hội phổ biến nhất của cụm 180 ngày.',
          'Gửi giấy tờ của người khác, giấy tờ đã sửa ảnh, hoặc video selfie quay lại màn hình: hồ sơ bị từ chối và mỗi lần từ chối làm vòng sau khó hơn.',
          'Đưa mật khẩu, mã xác thực cho người hứa "mở khóa hiển thị lại trong vài giờ": không kênh chính thức nào cần mật khẩu của bạn qua tin nhắn.',
          'Giới hạn thật: Crisis Shield không quyết định được Meta hiển thị hay ẩn trang cá nhân trong thời gian đình chỉ, và không hứa kháng nghị nào cũng đạt. Việc làm được là kiểm tra đúng trạng thái, chuẩn bị hồ sơ giấy tờ khớp và đi đúng cửa kháng nghị chính thức; giá khôi phục tài khoản báo riêng qua tin nhắn sau khi kiểm tra ca, không công khai một giá chung cho mọi trường hợp.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Bạn bè còn nhắn tin cho tôi được không? Tin nhắn cũ vẫn nằm trong hộp thư của họ; bạn có trả lời được hay không phụ thuộc trạng thái đình chỉ và việc Messenger còn dùng được. Đừng hứa với khách qua kênh bạn không kiểm soát được.',
          'Bài viết cũ bị người khác chụp màn hình đăng lại thì sao? Đó là nội dung của người đăng lại, xử lý bằng báo cáo quyền riêng tư, thông tin sai lệch trên từng bài đăng lại, tách khỏi hồ sơ kháng nghị tài khoản.',
          'Tôi nên tạo tài khoản mới để bán hàng tiếp không? Nếu tạo, dùng đúng danh tính thật của bạn, thông báo rõ kênh chính thức và không dùng để lách quyết định đình chỉ; tài khoản mới lập để né tránh có thể bị khóa tiếp. Ưu tiên vẫn là kháng nghị tài khoản gốc giữ bạn bè, khách hàng và quyền quản trị.',
        ],
      },
    ],
    related: ['khoi-phuc-tai-khoan-facebook-bi-khoa', 'facebook-dinh-chi-180-ngay-du-lieu-anh-tin-nhan-co-mat-khong', 'facebook-dinh-chi-180-ngay-messenger-con-dung-duoc-khong', 'dem-nguoc-180-ngay-facebook-tinh-tu-khi-nao'],
    serviceLink: { href: '/services/facebook-dinh-chi-180-ngay', label: 'Xem dịch vụ hỗ trợ Facebook bị đình chỉ 180 ngày' },
  },
  {
    slug: 'go-livestream-boc-phot-facebook-tiktok-video-phat-lai',
    kind: 'huong-dan',
    publishedAt: '2026-12-26T09:56:00+07:00',
    title: 'Gỡ livestream bóc phốt trên Facebook, TikTok: buổi live đã kết thúc nhưng video phát lại vẫn còn thì xử lý thế nào?',
    description: 'Bị livestream bóc phốt sai sự thật, lộ số điện thoại, hình ảnh riêng tư trên Facebook, TikTok: cách giữ bằng chứng khi live đang chạy và sau khi thành video phát lại, báo cáo đúng hạng mục, xử lý bản cắt đăng lại và giá dịch vụ công khai.',
    excerpt: 'Livestream có hai đời sống: lúc đang phát và video phát lại sau đó. Gỡ được bản phát lại chưa đủ nếu đoạn cắt đã bị tải xuống đăng lại nơi khác; phải xử lý cả ba lớp cùng lúc.',
    category: 'Bảo vệ danh tiếng',
    readTime: '7 phút',
    image: '/article-images/go-livestream-boc-phot-facebook-tiktok-video-phat-lai.svg',
    keywords: ['gỡ livestream bóc phốt facebook', 'xóa video phát lại livestream tiktok bóc phốt', 'bị livestream vu khống lộ số điện thoại báo cáo thế nào', 'gỡ đoạn cắt livestream đăng lại'],
    tags: ['Gỡ bài', 'Livestream', 'Facebook', 'TikTok', 'Bóc phốt'],
    intro: [
      'Livestream bóc phốt gây thiệt hại khác bài viết ở tốc độ và cảm xúc: người phát nói trực tiếp, đọc tên, số điện thoại, địa chỉ, chiếu ảnh chụp màn hình, khán giả bình luận dồn dập và nhiều người quay lại màn hình ngay trong lúc phát. Khi buổi live kết thúc, nó thường trở thành video phát lại nằm trên trang cá nhân, Fanpage hoặc kênh TikTok, tiếp tục được chia sẻ như một video bình thường.',
      'Vì vậy xử lý livestream phải tính ba lớp: buổi live đang chạy, video phát lại chính thức và các đoạn cắt do người xem tải xuống đăng lại. Bài này hướng dẫn giữ bằng chứng cho từng lớp, báo cáo đúng hạng mục trên Facebook và TikTok, và giới hạn thật: nội dung phản ánh trải nghiệm thật, không sai lệch, không lộ thông tin cá nhân thì không gỡ được chỉ vì nó gây khó chịu.',
    ],
    sections: [
      {
        heading: 'Bước 1: giữ bằng chứng ngay, kể cả khi live đang chạy',
        bullets: [
          'Quay màn hình đoạn có nội dung sai sự thật, lộ thông tin cá nhân: thấy rõ tên tài khoản phát, thời gian, lời nói hoặc chữ trên màn hình. Ghi lại phút thứ mấy trong buổi live xuất hiện từng nội dung vi phạm; hồ sơ có mốc thời gian cụ thể được xét nhanh và đúng hơn báo cáo chung chung.',
          'Lưu link buổi live, link video phát lại sau khi kết thúc, tên tài khoản, Fanpage, kênh TikTok và số người xem, lượt chia sẻ nếu hiện. Chụp cả phần mô tả, bình luận ghim vì số điện thoại, địa chỉ thường bị ghim ở đó.',
          'Lưu bằng chứng đối chứng: hóa đơn, hợp đồng, tin nhắn gốc chứng minh câu nói trong live sai ở điểm nào. Với thông tin cá nhân bị đọc lên, ghi rõ đó là số điện thoại, địa chỉ, CCCD hay hình ảnh riêng tư của ai.',
          'Tìm các đoạn cắt đăng lại: tìm theo tên bạn, tên cửa hàng, cụm từ đặc trưng trong buổi live trên Facebook, TikTok, YouTube và Google. Mỗi đoạn cắt là một link gỡ riêng; lập danh sách ngay từ đầu thay vì xử lý lẻ tẻ.',
          'Không vào live đôi co, không huy động người quen vào bình luận chửi lại: tương tác đó đẩy buổi live tới thêm người xem và tạo thêm đoạn cắt. Việc của bạn là bằng chứng và hồ sơ, không phải thắng thua trong khung bình luận.',
        ],
      },
      {
        heading: 'Bước 2: báo cáo đúng hạng mục trên từng nền tảng',
        bullets: [
          'Facebook: mở video phát lại, chọn báo cáo video, chọn hạng mục khớp nhất — quấy rối, xâm phạm quyền riêng tư nếu lộ thông tin cá nhân, thông tin sai lệch nếu vu khống có đối chứng, hình ảnh riêng tư không đồng thuận nếu có. Mô tả ngắn gọn kèm mốc thời gian: "phút 12:30 đọc số điện thoại..., phút 18:05 nói... sai vì bằng chứng kèm theo".',
          'TikTok: báo cáo video phát lại hoặc đoạn cắt theo hạng mục quấy rối, thông tin cá nhân, thông tin sai lệch tương ứng; nếu live còn đang chạy, báo cáo ngay trong buổi live để nền tảng can thiệp sớm, đồng thời vẫn lưu bằng chứng cho bản phát lại.',
          'YouTube (nếu đoạn cắt đăng lại ở đó): báo cáo theo chính sách quấy rối, quyền riêng tư; lộ số điện thoại, địa chỉ, giấy tờ là căn cứ rõ. Video dùng hình ảnh, giọng nói của bạn sai sự thật cần đối chứng cụ thể từng đoạn.',
          'Bị từ chối vòng đầu: đọc lý do, bổ sung đúng điểm thiếu — thường là bằng chứng đối chứng hoặc chứng minh bạn là người bị nêu — rồi kháng nghị. Không gửi lại nguyên văn nhiều lần, không báo cáo sai hạng mục hàng loạt.',
          'Song song: nếu nội dung đe dọa, tống tiền, kêu gọi đến nhà, cửa hàng quấy rối, lưu bằng chứng và trình báo cơ quan công an. Báo cáo nền tảng gỡ video; xử lý người phát tán thuộc cơ quan chức năng.',
        ],
      },
      {
        heading: 'Lỗi làm mất cơ hội gỡ livestream',
        bullets: [
          'Chờ live kết thúc mới bắt đầu lưu bằng chứng: người phát có thể xóa bản phát lại, sửa mô tả, gỡ bình luận ghim, làm mất mốc thời gian và nội dung gốc để đối chiếu.',
          'Chỉ gỡ video phát lại mà bỏ đoạn cắt: người tìm tên bạn thường thấy đoạn cắt ngắn, giật tít trên TikTok, Facebook trước cả bản gốc.',
          'Báo cáo "bóc phốt tôi" mà không chỉ ra câu nào sai, bằng chứng thật là gì: nền tảng xếp vào tranh chấp, ý kiến cá nhân và từ chối.',
          'Trả tiền, đưa mật khẩu cho dịch vụ hứa "sập live trong vài phút" bằng báo cáo spam, tài khoản ảo: live có thể bị gián đoạn tạm thời rồi phát lại, hồ sơ chính thức của bạn yếu đi và tài khoản của bạn có rủi ro bị khóa.',
          'Tự đăng video đáp trả nêu thông tin cá nhân của người kia: bạn chuyển từ người bị hại thành người vi phạm, bị báo cáo ngược.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Nền tảng chỉ gỡ nội dung vi phạm chính sách: vu khống có bằng chứng đối chứng, lộ thông tin cá nhân, hình ảnh không đồng thuận, quấy rối, đe dọa. Livestream phản ánh trải nghiệm thật, ý kiến cá nhân, phê bình dịch vụ không kèm thông tin sai lệch thì không gỡ được bằng đường báo cáo. Gỡ video cũng không xóa được bản quay trong máy người xem; cách bền là xử lý bản phát lại, đoạn cắt công khai và kết quả tìm kiếm, theo dõi tái đăng thời gian đầu.',
        ],
      },
      {
        heading: 'Giá dịch vụ gỡ livestream, video bóc phốt của Crisis Shield',
        paragraphs: [
          'Kiểm tra và phân loại ca: miễn phí. Gửi link live, video phát lại, đoạn cắt và bằng chứng đối chứng qua Zalo 0877852153, Crisis Shield xác nhận gỡ được bằng cửa nào, thời gian dự kiến và giá trước khi bạn quyết định. Không cần gửi mật khẩu hay mã xác thực.',
          'Gỡ một video, livestream phát lại Facebook hoặc TikTok: 1.990.000–2.990.000đ; YouTube: 2.490.000–3.490.000đ; gỡ kết quả tìm kiếm Google chứa thông tin cá nhân: 1.490.000đ/link. Ca khẩn, căn cứ rõ như lộ số điện thoại, CCCD, ảnh riêng tư thường xử lý trong 30 phút đến vài giờ; ca vu khống cần đối chứng, kháng nghị mất vài ngày.',
          'Điều kiện: cọc 50% khi nhận ca, phần còn lại chỉ thu khi nội dung đã gỡ và bạn xác nhận. Không gỡ được trong 30 ngày: hoàn cọc 100%. Crisis Shield chỉ đi đường báo cáo, khiếu nại chính thức, không hack tài khoản người phát, không báo cáo spam hàng loạt.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Live đã bị xóa nhưng đoạn cắt vẫn còn thì sao? Xử lý từng đoạn cắt như video độc lập, kèm bằng chứng gốc bạn đã lưu; đây là lý do phải quay màn hình ngay khi live đang chạy.',
          'Người phát dùng tài khoản ảo, không biết là ai thì gỡ được không? Gỡ nội dung không cần biết danh tính người đăng; xác định người phát tán để xử lý pháp lý là việc của cơ quan công an.',
          'Bao lâu gỡ được? Căn cứ rõ thường 30 phút đến vài giờ; ca cần đối chứng, kháng nghị vài ngày. Thời gian cuối cùng do nền tảng quyết định, cam kết của Crisis Shield là hoàn cọc 100% nếu không gỡ được trong 30 ngày.',
        ],
      },
    ],
    related: ['go-bai-boc-phot-sai-su-that-facebook', 'go-video-tiktok-youtube-dang-hinh-anh-khong-xin-phep', 'bi-boc-phot-xuyen-tac-giu-bang-chung', 'go-bai-dang-lai-chup-man-hinh-lan-truyen-nhieu-noi-facebook-tiktok'],
    serviceLink: { href: '/dich-vu-go-bai-viet', label: 'Xem dịch vụ gỡ livestream, video bóc phốt' },
  },
  {
    slug: 'go-bai-dang-lai-chup-man-hinh-lan-truyen-nhieu-noi-facebook-tiktok',
    kind: 'huong-dan',
    publishedAt: '2026-12-26T09:52:00+07:00',
    title: 'Bài bóc phốt bị chụp màn hình đăng lại nhiều nơi: gỡ bài gốc rồi vẫn còn bản lan truyền thì làm thế nào?',
    description: 'Bài bóc phốt sai sự thật bị chụp màn hình, đăng lại trên Facebook, TikTok, nhóm kín và lên Google: cách lập danh sách bản lan truyền, thứ tự ưu tiên gỡ, bằng chứng dùng chung và giá dịch vụ công khai.',
    excerpt: 'Gỡ bài gốc không tự gỡ các bản chụp màn hình. Mỗi bản đăng lại là một nội dung độc lập trên nền tảng; xử lý theo danh sách ưu tiên sẽ nhanh và rẻ hơn đuổi theo từng link rời rạc.',
    category: 'Bảo vệ danh tiếng',
    readTime: '7 phút',
    image: '/article-images/go-bai-dang-lai-chup-man-hinh-lan-truyen-nhieu-noi-facebook-tiktok.svg',
    keywords: ['gỡ bài đăng lại chụp màn hình bóc phốt', 'bài bóc phốt lan truyền nhiều nơi gỡ thế nào', 'xóa ảnh chụp màn hình đăng lại facebook tiktok', 'gỡ kết quả google bài bóc phốt đăng lại'],
    tags: ['Gỡ bài', 'Bóc phốt', 'Lan truyền', 'Facebook', 'TikTok'],
    intro: [
      'Tình huống quen thuộc: bài bóc phốt gốc đã gỡ, hoặc người đăng đã xóa, nhưng ảnh chụp màn hình của bài đó vẫn xuất hiện trong nhóm khác, trên TikTok, trang cá nhân người lạ và kết quả tìm kiếm Google khi gõ tên bạn hoặc tên cửa hàng. Khách hàng nhìn thấy bản lan truyền, không nhìn thấy bài gốc đã biến mất.',
      'Nguyên tắc cần hiểu trước: mỗi bản đăng lại là một nội dung độc lập. Nền tảng không tự suy ra "bài gốc đã gỡ thì mọi bản chụp cũng phải gỡ"; từng link cần báo cáo riêng, nhưng dùng chung một bộ bằng chứng đối chứng. Bài này hướng dẫn lập danh sách, xếp thứ tự ưu tiên để không tốn tiền gỡ những bản không ai thấy trước những bản đang gây thiệt hại thật.',
    ],
    sections: [
      {
        heading: 'Bước 1: lập danh sách bản lan truyền trước khi báo cáo bất kỳ link nào',
        bullets: [
          'Tìm theo nhiều cụm: tên bạn, tên cửa hàng, số điện thoại, cụm từ đặc trưng trong bài gốc, trên Facebook, TikTok, YouTube và Google. Ghi từng link kèm nền tảng, tài khoản đăng, ngày đăng, lượt xem, chia sẻ, bình luận nếu hiện.',
          'Phân loại từng bản: nguyên văn chụp màn hình, cắt một phần, đăng lại kèm bình luận thêm thắt, video đọc lại nội dung. Bản có thêm thông tin sai mới cần đối chứng riêng cho phần thêm đó.',
          'Đánh dấu bản nào lộ thông tin cá nhân (số điện thoại, CCCD, địa chỉ, ảnh riêng tư): đây là căn cứ gỡ rõ nhất, xử lý trước. Bản chỉ là ý kiến, phản ánh trải nghiệm thật không sai lệch thì không thuộc diện gỡ.',
          'Lưu ảnh chụp, quay màn hình từng bản kèm link trước khi báo cáo: người đăng có thể xóa hoặc sửa khi biết bị khiếu nại, và bạn cần bằng chứng cho kháng nghị, cho cơ quan công an nếu có đe dọa, tống tiền.',
          'Chuẩn bị một bộ hồ sơ dùng chung: bằng chứng đối chứng từng câu sai, giấy tờ chứng minh bạn là người, doanh nghiệp bị nêu, quyết định gỡ bài gốc nếu đã có. Quyết định gỡ gốc là chi tiết hỗ trợ tốt nhưng không thay báo cáo từng bản.',
        ],
      },
      {
        heading: 'Bước 2: thứ tự ưu tiên gỡ để tiền và thời gian đi đúng chỗ',
        bullets: [
          'Ưu tiên 1: bản lộ thông tin cá nhân, hình ảnh riêng tư, đe dọa — căn cứ rõ, xử lý nhanh, thiệt hại trực tiếp.',
          'Ưu tiên 2: bản đang có lượt xem, chia sẻ cao, nằm trong nhóm đông thành viên, kênh TikTok nhiều người theo dõi, hoặc xuất hiện trang đầu Google khi tìm tên bạn, tên cửa hàng — đây là bản khách hàng thật sự nhìn thấy.',
          'Ưu tiên 3: bản ít tương tác, nhóm nhỏ, tài khoản ít người theo dõi. Vẫn gỡ nhưng sau; đừng để một link không ai thấy chiếm trước ngân sách của link đang lan.',
          'Báo cáo từng link đúng hạng mục của nền tảng đó, mô tả ngắn gọn dẫn về cùng bộ đối chứng. Bị từ chối thì kháng nghị bằng điểm còn thiếu, không gửi lại nguyên văn.',
          'Sau khi gỡ đợt đầu, theo dõi tái đăng 2–4 tuần: tìm lại theo cùng cụm từ khóa mỗi tuần, bản mới xuất hiện xử lý ngay bằng hồ sơ sẵn có. Lan truyền thường có đợt sóng thứ hai khi ai đó chụp lại bản cũ.',
        ],
      },
      {
        heading: 'Lỗi làm mất cơ hội và tốn tiền oan',
        bullets: [
          'Chỉ gỡ bài gốc rồi dừng: bản chụp màn hình mới là thứ khách thấy trên Google, TikTok.',
          'Báo cáo hàng loạt sai hạng mục, thuê báo cáo spam: nền tảng xét nội dung theo chính sách, số lượng báo cáo sai không thay hồ sơ đối chứng và có thể làm tài khoản của bạn bị hạn chế.',
          'Đôi co trong từng bài đăng lại, đe dọa người đăng: mỗi bình luận của bạn đẩy bài lên, tạo thêm ảnh chụp mới.',
          'Đưa mật khẩu, mã xác thực cho dịch vụ hứa xóa mọi bản lan truyền trong vài giờ: không cửa chính thức nào cần mật khẩu của bạn.',
          'Không lưu bằng chứng trước khi báo cáo: bản bị xóa mất dấu vết, nhưng người đăng tải lại bản khác và bạn không chứng minh được đây là cùng một vụ tái đăng.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Không ai xóa được ảnh chụp màn hình trong máy cá nhân của người đã lưu, và không cam kết được 100% mọi bản lan truyền biến mất vĩnh viễn. Mục tiêu thực tế là gỡ các bản công khai gây thiệt hại, đưa kết quả tìm kiếm về trạng thái sạch và chặn đợt tái đăng. Nội dung đúng sự thật, phản ánh trải nghiệm thật, báo chí, đánh giá trung thực không thuộc diện gỡ; Crisis Shield chỉ nhận ca có căn cứ chính sách, pháp lý rõ ràng.',
        ],
      },
      {
        heading: 'Giá dịch vụ gỡ bài đăng lại, bản lan truyền của Crisis Shield',
        paragraphs: [
          'Kiểm tra và phân loại ca: miễn phí. Gửi danh sách link lan truyền qua Zalo 0877852153, Crisis Shield xếp ưu tiên, xác nhận link nào gỡ được, thời gian và giá trước khi bạn quyết định. Không cần gửi mật khẩu hay mã xác thực.',
          'Gỡ một bài, video Facebook hoặc TikTok: 1.990.000–2.990.000đ; YouTube: 2.490.000–3.490.000đ; gỡ kết quả tìm kiếm Google: 1.490.000đ/link. Ca khẩn, căn cứ rõ thường xử lý trong 30 phút đến vài giờ; ca khó cần đối chứng, kháng nghị mất vài ngày. Nhiều bản trong cùng vụ sẽ được báo giá theo danh sách ưu tiên trước khi nhận ca.',
          'Điều kiện: cọc 50% khi nhận ca, phần còn lại chỉ thu khi nội dung đã gỡ và bạn xác nhận. Không gỡ được trong 30 ngày: hoàn cọc 100%. Crisis Shield chỉ đi đường báo cáo, khiếu nại chính thức, không hack tài khoản người đăng, không báo cáo spam.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Bài gốc đã gỡ, vì sao bản chụp màn hình vẫn còn? Vì đó là nội dung do tài khoản khác đăng, nền tảng xét từng nội dung riêng. Hồ sơ đối chứng dùng chung giúp các báo cáo sau nhanh hơn.',
          'Bản đăng lại trong nhóm kín, tôi không mở được link thì sao? Nhờ thành viên chụp, quay màn hình và lưu link bài; vẫn báo cáo được với Meta kèm bằng chứng, như hướng dẫn gỡ bài trong nhóm kín của Crisis Shield.',
          'Gỡ hết một lần có tái đăng nữa không? Có thể. Theo dõi tìm kiếm theo tên, số điện thoại trong vài tuần đầu và xử lý bản mới ngay bằng hồ sơ sẵn có là phần không thể bỏ.',
        ],
      },
    ],
    related: ['go-bai-boc-phot-sai-su-that-facebook', 'go-bai-boc-phot-trong-nhom-facebook-kin-nhom-rieng-tu', 'xoa-thong-tin-ca-nhan-khoi-ket-qua-tim-kiem-google-so-dien-thoai-cccd', 'go-livestream-boc-phot-facebook-tiktok-video-phat-lai'],
    serviceLink: { href: '/dich-vu-go-bai-viet', label: 'Xem dịch vụ gỡ bài viết và bản lan truyền' },
  },

  {
    slug: 'fanpage-website-gia-mao-thuong-hieu-mua-sam-tet-binh-luan-ao-gia-shipper-vinh-long',
    kind: 'tin-tuc',
    publishedAt: '2026-12-26T06:05:00+07:00',
    sourceLabel: 'Cổng thông tin điện tử Công an tỉnh Vĩnh Long, bài “Cảnh giác lừa đảo mua bán hàng hóa trên không gian mạng dịp Tết” (trang nguồn không hiển thị ngày đăng trong bản đọc; Crisis Shield ghi nhận ngày 26/12/2026): đối tượng lập Fanpage, website giả mạo cửa hàng, doanh nghiệp, thương hiệu uy tín, sao chép hình ảnh, thông tin sản phẩm, địa chỉ và quảng cáo của cơ sở thật, dùng nhiều tài khoản bình luận, đánh giá tích cực và đăng ảnh khách nhận hàng để tạo lòng tin, thúc giục đặt cọc hoặc thanh toán toàn bộ vào tài khoản ngân hàng cá nhân; một thủ đoạn khác là giả danh nhân viên giao hàng, chăm sóc khách hàng, hỗ trợ thanh toán gửi link, mã QR tới website giả để lấy thông tin cá nhân, tài khoản ngân hàng, mật khẩu, mã OTP',
    sourceUrl: 'https://congan.vinhlong.gov.vn/canh-bao-phuong-thuc-thu-doan-cua-toi-pham/canh-giac-lua-dao-mua-ban-hang-hoa-tren-khong-gian-mang-dip-tet-8458.html',
    title: 'Fanpage, website giả mạo thương hiệu mùa mua sắm Tết: bình luận, đánh giá ảo tạo lòng tin, rồi giả shipper, chăm sóc khách hàng gửi link, QR lấy OTP — công an Vĩnh Long cảnh báo',
    description: 'Công an tỉnh Vĩnh Long cảnh báo thủ đoạn lừa đảo mua bán hàng hóa trên không gian mạng dịp Tết: lập Fanpage, website giả mạo cửa hàng, doanh nghiệp, thương hiệu có uy tín bằng cách sao chép hình ảnh, thông tin sản phẩm, địa chỉ và nội dung quảng cáo của cơ sở thật; dùng nhiều tài khoản bình luận, đánh giá tích cực, đăng ảnh khách nhận hàng, xác nhận giao dịch thành công để tạo lòng tin; thúc giục chuyển tiền đặt cọc hoặc thanh toán toàn bộ vào tài khoản ngân hàng cá nhân. Cảnh báo còn nêu thủ đoạn giả danh nhân viên giao hàng, chăm sóc khách hàng, hỗ trợ thanh toán gửi link, mã QR tới website giả để lấy mật khẩu, mã OTP, và chương trình quà miễn phí, trúng thưởng, nhiệm vụ mua sắm dụ chuyển tiền ngày càng lớn. Trang nguồn không hiển thị ngày đăng trong bản đọc; Crisis Shield ghi nhận ngày 26/12/2026, ghi đúng cảnh báo đã công bố và tách riêng phân tích về vì sao bình luận ảo không chứng minh được trang thật.',
    excerpt: 'Ảnh sản phẩm thật, địa chỉ thật, bình luận khen và ảnh khách nhận hàng đều có thể bị sao chép hoặc dàn dựng. Thứ duy nhất trang giả không sao chép được là kênh chính thức bạn tự tìm tới và tài khoản nhận tiền khớp với doanh nghiệp đó.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/fanpage-website-gia-mao-thuong-hieu-mua-sam-tet-binh-luan-ao-gia-shipper-vinh-long.svg',
    keywords: ['fanpage giả mạo thương hiệu mua sắm tết lừa đảo', 'website giả mạo cửa hàng bình luận đánh giá ảo đặt cọc', 'giả danh shipper chăm sóc khách hàng gửi link qr lấy otp', 'công an vĩnh long cảnh báo lừa đảo mua bán hàng hóa dịp tết', 'mua hàng online tết chuyển tiền tài khoản cá nhân lừa đảo'],
    tags: ['Lừa đảo', 'Giả mạo thương hiệu', 'Fanpage', 'Bảo mật tài khoản'],
    intro: [
      'Cổng thông tin điện tử Công an tỉnh Vĩnh Long đăng bài “Cảnh giác lừa đảo mua bán hàng hóa trên không gian mạng dịp Tết”, cảnh báo các đối tượng lợi dụng mạng xã hội và nền tảng mua bán trực tuyến để lập Fanpage, website giả mạo cửa hàng, doanh nghiệp hoặc thương hiệu có uy tín. Trang nguồn không hiển thị ngày đăng trong bản đọc, vì vậy bài viết này không gán một ngày đăng cụ thể cho cảnh báo; Crisis Shield ghi nhận và phân tích cảnh báo ngày 26/12/2026, đúng thời điểm nhu cầu mua sắm cuối năm và dịp Tết tăng cao.',
      'Điểm đáng chú ý của cảnh báo nằm ở cách lòng tin được dựng lên: trang giả sao chép hình ảnh, thông tin sản phẩm, địa chỉ và quảng cáo của cơ sở thật, rồi dùng nhiều tài khoản để bình luận, đánh giá tích cực, đăng ảnh khách nhận hàng và xác nhận giao dịch thành công. Sau khi người mua liên hệ, đối tượng thúc giục đặt hàng, yêu cầu chuyển tiền đặt cọc hoặc thanh toán toàn bộ vào tài khoản ngân hàng cá nhân. Bài viết dưới đây ghi lại đúng cảnh báo đã công bố, rồi tách riêng phần phân tích của Crisis Shield cho cả người mua lẫn chủ thương hiệu đang bị mạo danh.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố: trang giả sao chép cơ sở thật, bình luận ảo dựng lòng tin',
        bullets: [
          'Theo Công an tỉnh Vĩnh Long, các đối tượng lập tài khoản Fanpage, website giả mạo cửa hàng, doanh nghiệp hoặc thương hiệu có uy tín, sao chép hình ảnh, thông tin sản phẩm, địa chỉ và nội dung quảng cáo của các cơ sở kinh doanh thật, rồi đăng chương trình khuyến mãi hấp dẫn như giảm giá sâu, thanh lý cuối năm, bán hàng đồng giá, tặng quà tri ân, miễn phí vận chuyển hoặc ưu đãi đặc biệt khi mua số lượng lớn.',
          'Để tạo lòng tin, đối tượng sử dụng nhiều tài khoản mạng xã hội để bình luận, đánh giá tích cực, đăng hình ảnh khách hàng nhận hàng, xác nhận đã giao dịch thành công.',
          'Khi người mua liên hệ, đối tượng nhanh chóng tư vấn, thúc giục đặt hàng với lý do số lượng có hạn, chương trình sắp kết thúc hoặc giá ưu đãi chỉ áp dụng trong thời gian ngắn, sau đó yêu cầu chuyển tiền đặt cọc, thanh toán toàn bộ đơn hàng vào tài khoản ngân hàng cá nhân.',
          'Ngay sau khi nhận được tiền, đối tượng có thể chặn liên lạc, xóa tài khoản, đóng trang bán hàng hoặc tiếp tục viện nhiều lý do để yêu cầu người mua chuyển thêm tiền.',
          'Cảnh báo không công bố số vụ việc, số nạn nhân hay số tiền thiệt hại cụ thể. Đây là khuyến cáo phòng ngừa theo phương thức, thủ đoạn đã ghi nhận, không phải thông báo kết quả điều tra một vụ án cụ thể.',
        ],
      },
      {
        heading: 'Thủ đoạn thứ hai trong cảnh báo: giả shipper, chăm sóc khách hàng và quà, nhiệm vụ mua sắm',
        bullets: [
          'Đối tượng giả danh nhân viên giao hàng, chăm sóc khách hàng hoặc bộ phận hỗ trợ thanh toán, thông báo đơn hàng bị lỗi, chưa xác nhận thanh toán, cần cập nhật thông tin hoặc hoàn tiền.',
          'Đối tượng gửi đường link, mã QR hoặc hướng dẫn người mua truy cập website giả mạo để nhập thông tin cá nhân, thông tin tài khoản ngân hàng, mật khẩu, mã OTP. Khi người mua làm theo, thông tin có thể bị đánh cắp, tạo điều kiện để đối tượng chiếm quyền kiểm soát tài khoản và chiếm đoạt tài sản.',
          'Một số đối tượng quảng cáo chương trình nhận quà miễn phí, trúng thưởng, hoàn tiền, tích điểm đổi quà hoặc tham gia nhiệm vụ mua sắm trực tuyến. Ban đầu chúng có thể tạo lòng tin bằng khoản lợi ích nhỏ, sau đó yêu cầu chuyển tiền, nộp phí hoặc thực hiện giao dịch có giá trị ngày càng lớn; khi nạn nhân không còn khả năng chuyển tiền, đối tượng lập tức cắt đứt liên lạc.',
          'Khuyến cáo chính thức: kiểm tra kỹ tên cửa hàng, địa chỉ, số điện thoại, lịch sử hoạt động và mức độ uy tín của người bán; đối chiếu thông tin trên kênh chính thức của doanh nghiệp, thương hiệu; không vội chuyển tiền đặt cọc hoặc thanh toán toàn bộ cho tài khoản cá nhân chưa được xác minh; cảnh giác mặt hàng giá thấp bất thường so với thị trường.',
          'Tuyệt đối không cung cấp mật khẩu, mã OTP, thông tin tài khoản ngân hàng, dữ liệu cá nhân cho người lạ; không truy cập đường link không rõ nguồn gốc, không quét mã QR hoặc cài đặt ứng dụng theo hướng dẫn của tài khoản chưa được xác thực. Khi nhận thông báo về đơn hàng, hoàn tiền, trúng thưởng hoặc nhận quà, chủ động liên hệ đơn vị cung cấp dịch vụ qua số điện thoại, website và kênh thông tin chính thức để kiểm tra.',
          'Khi phát hiện dấu hiệu bị lừa đảo, nhanh chóng liên hệ ngân hàng đề nghị hỗ trợ kiểm tra, ngăn chặn giao dịch nếu còn khả năng; lưu giữ tin nhắn, hình ảnh, đường link, thông tin tài khoản nhận tiền, chứng từ giao dịch và trình báo cơ quan công an nơi gần nhất. Không tiếp tục chuyển tiền cho bất kỳ cá nhân nào tự xưng có khả năng lấy lại tiền đã mất, vì đây có thể là thủ đoạn lừa đảo tiếp nối.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: bình luận khen nằm trên trang giả thì không chứng minh được gì',
        paragraphs: [
          'Crisis Shield phân tích: người mua thường kiểm chứng một Fanpage bằng chính nội dung trên Fanpage đó — ảnh sản phẩm đẹp, địa chỉ rõ ràng, nhiều bình luận khen, ảnh khách nhận hàng, xác nhận giao dịch thành công. Cảnh báo của Công an tỉnh Vĩnh Long cho thấy cả bốn lớp bằng chứng đó đều nằm trong tầm tay đối tượng: ảnh, địa chỉ và quảng cáo sao chép từ cơ sở thật; bình luận, đánh giá và ảnh nhận hàng do nhiều tài khoản của đối tượng dựng lên. Một trang giả tự đăng lời khen cho chính nó không khác gì một người tự viết thư giới thiệu cho mình. Bằng chứng chỉ có giá trị khi nó nằm ngoài quyền kiểm soát của người đang muốn bạn chuyển tiền: kênh chính thức của thương hiệu mà bạn tự tìm tới, số điện thoại trên bao bì, hóa đơn cũ, website bạn đã biết từ trước, hoặc lịch sử hoạt động dài hạn khớp với thương hiệu thật.',
          'Dấu hiệu quyết định thường xuất hiện ở bước cuối, không phải bước đầu. Trang có thể giống thật đến từng ảnh sản phẩm, nhưng tài khoản nhận tiền lại là tài khoản ngân hàng cá nhân không khớp tên doanh nghiệp, kèm áp lực “số lượng có hạn, chương trình sắp kết thúc” để bạn không kịp đối chiếu. Crisis Shield không khẳng định mọi cửa hàng nhận tiền vào tài khoản cá nhân đều là lừa đảo — nhiều hộ kinh doanh nhỏ hoạt động thật theo cách đó — nhưng tổ hợp gồm giá rẻ bất thường, thúc giục chuyển ngay, tài khoản nhận tiền không đối chiếu được với kênh chính thức và trang mới xuất hiện hoặc không có lịch sử rõ ràng là tổ hợp phải dừng lại. Cách kiểm tra rẻ nhất là rời khỏi cuộc trò chuyện: tự tìm kênh chính thức của thương hiệu, hỏi thẳng chương trình khuyến mãi và số tài khoản nhận tiền có phải của họ không, trước khi chuyển bất kỳ khoản đặt cọc nào.',
          'Thủ đoạn giả shipper, chăm sóc khách hàng nguy hiểm ở chỗ nó đến sau khi bạn đã đặt hàng thật, nên thông tin đơn hàng nghe rất khớp. Nhưng khớp thông tin không đồng nghĩa đúng người: thông tin đơn có thể lộ từ nhiều khâu, và yêu cầu quyết định vẫn là dấu hiệu nhận diện — bấm link, quét QR, nhập mật khẩu, mã OTP để “xác nhận thanh toán” hoặc “nhận hoàn tiền”. Một đơn vị giao hàng, chăm sóc khách hàng thật không cần mật khẩu và mã OTP ngân hàng của bạn để hoàn tiền. Với chủ thương hiệu, mặt còn lại của cảnh báo cũng quan trọng không kém: trang giả dùng chính ảnh, địa chỉ và quảng cáo của bạn để lấy tiền của khách, rồi khách quay lại khiếu nại với thương hiệu thật. Việc cần làm không chỉ là báo cáo trang giả trên nền tảng, mà còn công bố rõ kênh chính thức duy nhất, số tài khoản nhận tiền chính thức và cảnh báo khách ngay trên trang thật, để khách có một điểm đối chiếu nằm ngoài trang giả.',
        ],
      },
      {
        heading: 'Việc cần làm: người mua, chủ thương hiệu và khi đã lỡ chuyển tiền, nhập OTP',
        bullets: [
          'Trước khi đặt cọc mua hàng dịp Tết trên Fanpage, website lạ: đối chiếu tên trang, địa chỉ, số điện thoại và lịch sử hoạt động với kênh chính thức của thương hiệu mà bạn tự tìm tới, không dùng số điện thoại, đường link do chính trang nghi vấn cung cấp để “xác minh” trang đó.',
          'Không coi bình luận khen, đánh giá tích cực, ảnh khách nhận hàng trên cùng một trang là bằng chứng trang thật, nhất là khi giá rẻ bất thường và bị thúc giục chuyển tiền ngay vì sắp hết hàng, sắp hết khuyến mãi.',
          'Kiểm tra tài khoản nhận tiền: tên chủ tài khoản có khớp doanh nghiệp, cửa hàng trên kênh chính thức không. Không đối chiếu được thì không chuyển tiền đặt cọc, không thanh toán toàn bộ vào tài khoản cá nhân chưa xác minh.',
          'Nhận cuộc gọi, tin nhắn tự xưng nhân viên giao hàng, chăm sóc khách hàng, hỗ trợ thanh toán báo đơn lỗi, hoàn tiền: không bấm link, không quét QR, không nhập mật khẩu, mã OTP. Tự liên hệ lại qua số điện thoại, website, kênh chính thức của đơn vị bán hàng, vận chuyển để kiểm tra.',
          'Chủ thương hiệu, chủ Fanpage: công bố cố định trên trang thật danh sách kênh chính thức và tài khoản nhận tiền chính thức, ghim cảnh báo trang giả khi phát hiện, lưu đường dẫn, ảnh chụp trang giả, tin nhắn dụ khách chuyển tiền và báo cáo giả mạo, lừa đảo trên nền tảng kèm bằng chứng. Đồng thời kiểm tra quyền quản trị Fanpage, BM, bật xác thực hai yếu tố để trang thật không bị chiếm quyền rồi dùng tiếp để lừa khách.',
          'Nếu đã chuyển tiền: dừng mọi khoản chuyển tiếp theo kể cả khi đối tượng viện lý do sai cú pháp, thiếu phí, cần chuyển thêm để hoàn tiền; liên hệ ngân hàng ngay đề nghị hỗ trợ kiểm tra, ngăn chặn giao dịch nếu còn khả năng; lưu tin nhắn, hình ảnh, đường link, thông tin tài khoản nhận tiền, chứng từ và trình báo cơ quan công an gần nhất. Không thuê dịch vụ “lấy lại tiền” yêu cầu chuyển thêm phí, mật khẩu hay mã OTP.',
          'Nếu đã nhập mật khẩu, mã OTP trên website giả: đổi mật khẩu ngân hàng, Facebook, email liên quan từ ứng dụng, website chính thức do bạn tự mở, đăng xuất phiên không nhận ra, bật xác thực hai yếu tố, kiểm tra email, số điện thoại khôi phục và danh sách người có quyền quản trị Fanpage, BM nếu tài khoản đó giữ quyền quản trị.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo của Công an tỉnh Vĩnh Long là khuyến cáo phòng ngừa về phương thức, thủ đoạn dịp Tết; trang nguồn không hiển thị ngày đăng trong bản đọc và không công bố số vụ, số nạn nhân hay số tiền thiệt hại, nên bài viết không bổ sung các con số đó và không khẳng định mọi Fanpage bán hàng giá rẻ dịp Tết đều là giả mạo. Nếu cơ quan chức năng công bố vụ việc cụ thể, đó là thông tin mới cần cập nhật riêng.',
          'Một giới hạn nữa cần nói thẳng: báo cáo trang giả trên Facebook, TikTok hay nền tảng khác giúp nền tảng xem xét gỡ trang, nhưng không tự thu hồi được tiền đã chuyển vào tài khoản cá nhân của đối tượng; việc ngăn chặn giao dịch, truy xét tài khoản nhận tiền thuộc về ngân hàng và cơ quan công an. Nếu thương hiệu của bạn bị lập Fanpage, website giả mạo hoặc Fanpage thật bị chiếm quyền, đổi tên để lừa khách, Crisis Shield kiểm tra miễn phí trước và chỉ xử lý qua kênh báo cáo, kháng nghị chính thức của nền tảng kèm bằng chứng; Crisis Shield không yêu cầu bạn đưa mật khẩu hay mã OTP qua tin nhắn.',
        ],
      },
    ],
    related: ['tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'gia-mao-fanpage-khach-san-resort-5-sao-lua-dat-coc-booking', 'bien-lai-chuyen-khoan-gia-ma-qr-thanh-toan-trao-chiem-tai-khoan-ban-hang-livestream-xuan-mai'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, bị giả mạo' },
  },

  {
    slug: 'lam-nhiem-vu-online-facebook-telegram-suyt-mat-150-trieu-ha-tinh',
    kind: 'tin-tuc',
    publishedAt: '2026-12-26T01:05:00+07:00',
    sourceLabel: 'Cổng thông tin điện tử Công an tỉnh Hà Tĩnh đăng ngày 25/12/2026 lúc 16:17, thông tin vụ việc khoảng 16 giờ ngày 24/12/2026 tại Ngân hàng Agribank Chi nhánh Tây Sơn: một thanh niên cùng bố mẹ rút 150 triệu đồng từ sổ tiết kiệm để nạp làm “nhiệm vụ online” nhận thưởng sau khi tham gia chương trình kiếm tiền trên Facebook rồi được hướng dẫn sang Telegram; cán bộ ngân hàng tạm dừng giao dịch, phối hợp Công an xã Sơn Tây xác minh và ngăn chặn trước khi tiền được chuyển đi',
    sourceUrl: 'https://congan.hatinh.gov.vn/bai-viet/kip-thoi-ngan-chan-vu-lua-dao-qua-hinh-thuc-lam-nhiem-vu-online-12570',
    title: '“Làm nhiệm vụ online” từ Facebook sang Telegram: suýt rút 150 triệu đồng tiền tiết kiệm của gia đình để nạp, ngân hàng và công an Hà Tĩnh ngăn kịp',
    description: 'Ngày 25/12/2026, Công an tỉnh Hà Tĩnh thông tin: khoảng 16 giờ ngày 24/12/2026, một thanh niên cùng bố mẹ đến Ngân hàng Agribank Chi nhánh Tây Sơn yêu cầu rút 150 triệu đồng từ sổ tiết kiệm để chuyển cho đối tượng “làm nhiệm vụ online” nhận thưởng. Trước đó anh tham gia chương trình kiếm tiền trực tuyến trên Facebook, được hướng dẫn sang Telegram, nhận một khoản tiền nhỏ tạo lòng tin rồi bị yêu cầu nạp 150 triệu đồng để tiếp tục nhiệm vụ. Cán bộ ngân hàng tạm dừng giao dịch, phối hợp Công an xã Sơn Tây xác minh, ngăn chặn trước khi tiền chuyển đi. Bài ghi đúng thông tin đã công bố và tách riêng phân tích Crisis Shield về cơ chế “thưởng nhỏ trước, nạp lớn sau” cùng điểm dừng cuối cùng tại quầy ngân hàng.',
    excerpt: 'Khoản thưởng nhỏ ban đầu không phải bằng chứng chương trình thật. Trong vụ việc ở Hà Tĩnh, nó là bước tạo lòng tin trước khi đối tượng yêu cầu nạp 150 triệu đồng, lớn tới mức gia đình phải rút sổ tiết kiệm.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/lam-nhiem-vu-online-facebook-telegram-suyt-mat-150-trieu-ha-tinh.svg',
    keywords: ['làm nhiệm vụ online lừa đảo 150 triệu hà tĩnh', 'kiếm tiền online facebook telegram nạp tiền nhận thưởng', 'công an hà tĩnh ngăn chặn lừa đảo nhiệm vụ online 24/12/2026', 'nhận thưởng nhỏ rồi nạp tiền lớn lừa đảo', 'rút sổ tiết kiệm nạp nhiệm vụ online'],
    tags: ['Lừa đảo', 'Bảo mật tài khoản', 'Facebook'],
    intro: [
      'Ngày 25/12/2026 lúc 16:17, Cổng thông tin điện tử Công an tỉnh Hà Tĩnh đăng thông tin về một vụ lừa đảo qua hình thức “làm nhiệm vụ online” được ngăn chặn kịp thời. Khoảng 16 giờ ngày 24/12/2026, tại Ngân hàng Agribank Chi nhánh Tây Sơn, một thanh niên cùng bố mẹ đến yêu cầu rút 150 triệu đồng từ sổ tiết kiệm để chuyển vào một tài khoản ngân hàng khác. Nhận thấy số tiền giao dịch lớn nhưng khách hàng không trình bày rõ ràng mục đích chuyển tiền, nhân viên ngân hàng chủ động tạm dừng giao dịch và liên hệ Công an xã Sơn Tây để phối hợp xác minh.',
      'Bài viết dưới đây ghi lại đúng trình tự vụ việc theo thông tin Công an tỉnh Hà Tĩnh đã công bố, rồi tách riêng phần phân tích của Crisis Shield: vì sao khoản thưởng nhỏ ban đầu khiến người tham gia tin tưởng, vì sao đối tượng chuyển cuộc trò chuyện từ Facebook sang Telegram trước khi yêu cầu nạp số tiền lớn, và gia đình, ngân hàng có những điểm dừng nào để cắt chuỗi lừa đảo trước khi tiền rời khỏi tài khoản.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố: thưởng nhỏ trước, yêu cầu nạp 150 triệu đồng sau',
        bullets: [
          'Theo Công an tỉnh Hà Tĩnh, trước đó thanh niên này tham gia một chương trình kiếm tiền trực tuyến trên Facebook. Sau đó, các đối tượng hướng dẫn anh chuyển sang ứng dụng Telegram để thực hiện các nhiệm vụ và nhận tiền thưởng.',
          'Ban đầu, anh được nhận một khoản tiền nhỏ nên nảy sinh tâm lý tin tưởng, tiếp tục tham gia theo hướng dẫn. Nguồn công bố không nêu số tiền thưởng nhỏ này là bao nhiêu, và bài viết không bổ sung con số đó.',
          'Khi đã tạo được lòng tin, các đối tượng yêu cầu anh nạp 150 triệu đồng để tiếp tục thực hiện nhiệm vụ, với lời hứa hẹn sẽ nhận được khoản tiền thưởng lớn hơn.',
          'Do không có đủ tiền, anh kể lại sự việc với bố mẹ và được gia đình đồng ý đến ngân hàng rút tiền tiết kiệm để chuyển cho các đối tượng. Tại quầy, anh cùng gia đình cho biết số tiền dùng để thực hiện các nhiệm vụ trực tuyến nhằm nhận tiền thưởng, đồng thời liên tục đề nghị ngân hàng nhanh chóng chuyển tiền vào tài khoản đã được cung cấp để tránh bị mất nhiệm vụ và khoản thưởng dự kiến nhận được.',
          'Nhận thấy đây là dấu hiệu điển hình của thủ đoạn lừa đảo qua hình thức “làm nhiệm vụ online”, Công an xã Sơn Tây phối hợp với nhân viên ngân hàng tuyên truyền, giải thích, phân tích phương thức, thủ đoạn của các đối tượng. Sau đó, anh mới trình bày rõ sự việc.',
          'Vụ việc được ngăn chặn trước khi tiền được chuyển đi, giúp gia đình tránh được thiệt hại 150 triệu đồng. Thông tin công bố không nêu danh tính chủ tài khoản nhận tiền, không nêu kết quả truy xét đối tượng và không khẳng định khoản thưởng nhỏ ban đầu đến từ nguồn nào.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: khoản thưởng nhỏ là chi phí mua lòng tin',
        paragraphs: [
          'Crisis Shield phân tích: điểm khiến thủ đoạn “làm nhiệm vụ online” khó tự dừng nằm ở khoản tiền nhỏ nhận được lúc đầu. Người tham gia thường tự kiểm chứng bằng một câu hỏi sai: “Nếu lừa đảo thì sao họ lại trả tiền cho mình?”. Câu hỏi đúng phải là: “Khoản tiền nhỏ đó chứng minh được điều gì về khoản nạp lớn sắp tới?”. Nó chỉ chứng minh đối tượng sẵn sàng chi một khoản nhỏ để mua lòng tin, đúng như cách vụ việc ở Hà Tĩnh diễn ra: thưởng nhỏ đến trước, yêu cầu nạp 150 triệu đồng đến sau, kèm lời hứa thưởng lớn hơn. Một chương trình kiếm tiền thật không cần người lao động nạp tiền tiết kiệm của gia đình để được tiếp tục làm việc; khi tiền phải đi từ túi người tham gia sang tài khoản do người lạ cung cấp trước khi nhận thưởng, đó không còn là thu nhập, đó là khoản đặt cược không có gì bảo đảm.',
          'Bước chuyển từ Facebook sang Telegram cũng cần nhìn đúng vai trò của nó. Facebook là nơi chương trình kiếm tiền tiếp cận người tham gia, còn Telegram là nơi cuộc trò chuyện được đưa vào không gian riêng, khó bị người ngoài nhìn thấy và khó bị nền tảng nơi quảng cáo xuất hiện xử lý trực tiếp. Crisis Shield không khẳng định mọi chương trình chuyển sang Telegram đều là lừa đảo, nhưng tổ hợp dấu hiệu trong vụ việc này rất rõ: lời mời kiếm tiền trên mạng xã hội, chuyển ứng dụng nhắn tin để làm nhiệm vụ, thưởng nhỏ tạo lòng tin, rồi yêu cầu nạp số tiền lớn hơn nhiều lần kèm áp lực “chuyển nhanh kẻo mất nhiệm vụ, mất thưởng”. Áp lực thời gian chính là thứ khiến người tham gia thúc giục cả ngân hàng làm nhanh, như chi tiết anh liên tục đề nghị chuyển tiền ngay tại quầy. Khi một cơ hội kiếm tiền không cho bạn thời gian kiểm chứng, thứ nó bảo vệ không phải khoản thưởng của bạn mà là kịch bản của đối tượng.',
          'Chi tiết đáng chú ý thứ ba là tiền không còn là tiền của riêng người tham gia. Khi khoản nạp vượt quá khả năng của một cá nhân, kịch bản kéo thêm bố mẹ và sổ tiết kiệm của gia đình vào, biến một quyết định trên điện thoại thành thiệt hại của cả nhà. Đây là lý do điểm dừng tại quầy ngân hàng trong vụ việc này có giá trị: nhân viên ngân hàng nhìn thấy hai dấu hiệu mà người trong cuộc không còn nhìn thấy, gồm số tiền lớn rút từ sổ tiết kiệm và mục đích chuyển tiền không trình bày rõ ràng. Việc tạm dừng giao dịch và gọi công an xã phối hợp xác minh đã cắt chuỗi lừa đảo ở mắt xích cuối cùng, trước khi tiền rời khỏi hệ thống ngân hàng và trở nên khó thu hồi. Bài học không nằm ở chỗ “ngân hàng sẽ luôn ngăn được”, mà ở chỗ gia đình cần một quy tắc dừng từ trước khi ra quầy: bất kỳ khoản nạp nào để nhận thưởng, kể cả khi đã từng nhận thưởng nhỏ, đều phải được một người ngoài cuộc kiểm chứng độc lập.',
        ],
      },
      {
        heading: 'Việc cần làm: nhận diện sớm, điểm dừng của gia đình và khi đã lỡ nạp tiền',
        bullets: [
          'Gặp chương trình kiếm tiền trên Facebook, TikTok, Zalo rồi được hướng dẫn chuyển sang Telegram hoặc ứng dụng nhắn tin khác để làm nhiệm vụ nhận thưởng: coi đây là dấu hiệu cần kiểm chứng độc lập, không làm theo hướng dẫn trong chính cuộc trò chuyện đó. Tự tìm thông tin doanh nghiệp, chương trình qua kênh chính thức ngoài đường link, tài khoản đã liên hệ với bạn.',
          'Đã nhận được khoản thưởng nhỏ: không dùng nó làm bằng chứng chương trình thật và không nâng mức nạp vì “đã nhận được tiền một lần”. Dừng ngay khi bị yêu cầu nạp tiền để tiếp tục nhiệm vụ, mở khóa khoản thưởng, nâng cấp tài khoản hoặc tránh mất nhiệm vụ, mất thưởng.',
          'Không rút sổ tiết kiệm, vay mượn hoặc huy động tiền của gia đình để nạp làm nhiệm vụ online. Nếu người thân đề nghị việc này, gia đình cần hỏi rõ ba điều trước khi ra ngân hàng: tiền chuyển cho ai, vì sao phải nạp trước mới nhận thưởng, và có văn bản, hợp đồng hay kênh chính thức nào đứng sau chương trình không. Không trả lời rõ được cả ba điều thì không chuyển.',
          'Tại quầy ngân hàng, nếu nhân viên hỏi mục đích giao dịch hoặc đề nghị tạm dừng để xác minh, hãy trình bày đúng sự việc thay vì nói theo kịch bản đối tượng dặn. Trong vụ việc ở Hà Tĩnh, chính việc ngân hàng tạm dừng và phối hợp công an xã đã giúp gia đình tránh mất 150 triệu đồng.',
          'Nếu đã lỡ nạp tiền: dừng mọi khoản nạp tiếp theo kể cả khi đối tượng hứa nạp thêm sẽ rút được cả gốc lẫn thưởng, lưu giữ toàn bộ tin nhắn, tài khoản, đường link chương trình, thông tin tài khoản nhận tiền và biên lai chuyển khoản, liên hệ ngân hàng ngay để đề nghị hỗ trợ kiểm tra giao dịch, đồng thời trình báo cơ quan công an gần nhất. Không thuê dịch vụ “lấy lại tiền” yêu cầu chuyển thêm phí, mã OTP hay mật khẩu.',
          'Nếu tài khoản Facebook của bạn bị dùng để quảng bá chương trình kiếm tiền, làm nhiệm vụ mà bạn không hề đăng, hoặc bạn bè nhận được lời mời từ tài khoản mang tên bạn: đổi mật khẩu từ ứng dụng chính thức, bật xác thực hai yếu tố, đăng xuất các phiên không nhận ra, cảnh báo người thân và báo cáo bài viết, tài khoản giả mạo trên nền tảng kèm bằng chứng đường link, ảnh chụp.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Thông tin trong bài là vụ việc cụ thể được Công an tỉnh Hà Tĩnh công bố ngày 25/12/2026, với kết quả rõ ràng: giao dịch 150 triệu đồng bị ngăn chặn trước khi tiền chuyển đi. Bài viết không suy rộng thành khẳng định mọi chương trình kiếm tiền trực tuyến đều là lừa đảo, không nêu số tiền thưởng nhỏ ban đầu, danh tính chủ tài khoản nhận tiền hay kết quả truy xét đối tượng vì nguồn công bố không nêu các chi tiết đó. Nếu cơ quan chức năng công bố thêm kết quả xử lý, đó là thông tin mới cần cập nhật riêng.',
          'Một giới hạn nữa cần nói thẳng: ngân hàng và công an chỉ ngăn được khi giao dịch chưa hoàn tất và có dấu hiệu để tạm dừng xác minh. Một khi tiền đã chuyển sang tài khoản do đối tượng kiểm soát và bị rút, chuyển tiếp nhiều lớp, khả năng thu hồi phụ thuộc vào điều tra và không ai được hứa chắc lấy lại được. Nếu tài khoản Facebook, Fanpage của bạn bị chiếm quyền hoặc bị giả mạo để quảng bá chương trình kiếm tiền, làm nhiệm vụ lừa đảo, Crisis Shield kiểm tra miễn phí trước và chỉ xử lý qua kênh báo cáo, kháng nghị chính thức của nền tảng; việc ngăn chặn giao dịch, thu hồi tiền và xử lý đối tượng lừa đảo thuộc về ngân hàng và cơ quan công an. Crisis Shield không yêu cầu bạn đưa mật khẩu hay mã OTP qua tin nhắn.',
        ],
      },
    ],
    related: ['hoi-nhom-san-ma-giam-gia-san-sale-0-dong-lua-dao-chiem-tai-khoan', 'dau-hieu-lua-dao-dich-vu-lay-lai-tai-khoan-facebook', 'facebook-bi-hack-nhan-tin-vay-tien-ban-be'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, bị giả mạo' },
  },

  {
    slug: 'tin-don-nhom-nguoi-nhiem-h-tan-cong-nguoi-di-duong-sai-su-that-cong-an-tphcm',
    kind: 'tin-tuc',
    publishedAt: '2026-12-25T20:05:00+07:00',
    sourceLabel: 'Kenh14 đăng ngày 25/12/2026 lúc 16:54, VietnamNet đăng cùng ngày lúc 16:28 và Techz đăng lúc 17:05, cùng dẫn khẳng định của công an một số phường tại TP.HCM như Phú Mỹ, Vũng Tàu rằng thông tin lan truyền trên mạng xã hội về một nhóm người “nhiễm H” xâm hại, tấn công người đi đường là sai sự thật, và Công an TP.HCM đang truy tìm nguồn phát tán',
    sourceUrl: 'https://kenh14.vn/cong-an-len-tieng-ve-tin-nhom-nguoi-nhiem-h-tan-cong-nguoi-di-duong-215261225162809229.chn',
    title: 'Tin đồn “nhóm người nhiễm H tấn công người đi đường” lan vào nhóm phụ huynh, học sinh: công an TP.HCM khẳng định sai sự thật, đang truy tìm nguồn phát tán',
    description: 'Ngày 25/12/2026, Kenh14, VietnamNet và Techz cùng đăng khẳng định của công an một số phường tại TP.HCM như Phú Mỹ, Vũng Tàu: thông tin lan truyền trên mạng xã hội về một nhóm người “nhiễm H” xâm hại phụ nữ, tấn công người đi đường là sai sự thật, trên địa bàn không xảy ra vụ việc như nội dung lan truyền, và Công an TP.HCM đang truy tìm nguồn phát tán cùng các trường hợp đăng tải, chia sẻ. Bài ghi đúng thông tin đã công bố, tách riêng phân tích Crisis Shield về vì sao tin đồn nhiều “dị bản” vẫn lan nhanh trong nhóm kín, và quản trị viên nhóm, chủ Fanpage cần làm gì khi tin chưa kiểm chứng xuất hiện trong cộng đồng của mình.',
    excerpt: 'Tin đồn không có một phiên bản cố định: lúc 10 người, lúc 20 người, lúc 21 người ở Hóc Môn, lúc lại nói công an đã bắt 3–4 người. Chính sự không thống nhất đó là dấu hiệu đầu tiên cho thấy đây không phải thông báo chính thức.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/tin-don-nhom-nguoi-nhiem-h-tan-cong-nguoi-di-duong-sai-su-that-cong-an-tphcm.svg',
    keywords: ['tin đồn nhóm người nhiễm h tấn công sai sự thật', 'công an tphcm bác bỏ tin đồn mạng xã hội 25/12/2026', 'chia sẻ tin chưa kiểm chứng nhóm phụ huynh học sinh', 'gỡ bài tin sai sự thật facebook', 'quản trị viên nhóm facebook xử lý tin đồn'],
    tags: ['Khủng hoảng truyền thông', 'Bóc phốt', 'Nhóm Facebook'],
    intro: [
      'Chiều 25/12/2026, Kenh14 đăng lúc 16:54, VietnamNet đăng lúc 16:28 và Techz đăng lúc 17:05 cùng một nội dung: công an một số phường tại TP.HCM như Phú Mỹ, Vũng Tàu khẳng định thông tin đang lan truyền trên mạng xã hội về một nhóm người “nhiễm H” xâm hại phụ nữ, tấn công và gây thương tích cho người đi đường là sai sự thật. Theo các nguồn này, qua kiểm tra, rà soát, trên địa bàn các phường không xảy ra vụ việc như nội dung lan truyền, và Công an TP.HCM đang truy tìm nguồn phát tán thông tin sai sự thật cùng những trường hợp đăng tải, chia sẻ để xử lý nghiêm theo quy định.',
      'Bài viết dưới đây ghi lại đúng thông tin đã công bố và khuyến cáo của cơ quan công an, rồi tách riêng phần phân tích của Crisis Shield: vì sao một tin đồn có nhiều “dị bản” mâu thuẫn nhau vẫn lan nhanh, đặc biệt khi nó được chia sẻ vào các nhóm phụ huynh, học sinh; người nhận tin cần kiểm chứng theo thứ tự nào trước khi chia sẻ; và quản trị viên nhóm, chủ Fanpage cần xử lý ra sao khi tin chưa kiểm chứng xuất hiện trong cộng đồng do mình quản lý.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố: nhiều “dị bản”, không có vụ việc như nội dung lan truyền',
        bullets: [
          'Theo Kenh14, VietnamNet và Techz ngày 25/12/2026, những ngày qua mạng xã hội lan truyền thông tin cho rằng xuất hiện một nhóm đối tượng bị “nhiễm H” ở một số địa phương như phường Vũng Tàu, phường Phú Mỹ, có hành vi xâm hại phụ nữ và tấn công, gây thương tích cho người đi đường.',
          'Các thông tin lan truyền không thống nhất với nhau: có “dị bản” nói nhóm đối tượng có 10 người, có bản nói 20 người, có bản nói Công an TP.HCM đã bắt được 3–4 đối tượng, và có bản khác cho rằng nhóm 21 người xuất hiện tại Hóc Môn (cũ).',
          'Những thông tin này được chia sẻ nhiều trên các nền tảng mạng xã hội, gây hoang mang trong người dân, ảnh hưởng đến an ninh trật tự xã hội; đáng chú ý, nội dung bịa đặt, sai sự thật còn được chia sẻ vào các nhóm của phụ huynh, học sinh.',
          'Công an một số địa phương ở TP.HCM như phường Phú Mỹ, phường Vũng Tàu khẳng định các thông tin trên là sai sự thật. Qua công tác kiểm tra, rà soát, đến thời điểm công bố, trên địa bàn phường không xảy ra vụ việc như nội dung thông tin đang lan truyền trên mạng xã hội.',
          'Hiện Công an TP.HCM đang truy tìm nguồn phát tán thông tin sai sự thật cũng như những trường hợp đăng tải, chia sẻ để xử lý nghiêm theo quy định. Các nguồn đăng tải không nêu tên tài khoản, số người đã bị xử lý hay mức xử lý cụ thể, và bài viết không bổ sung các chi tiết đó.',
          'Khuyến cáo của cơ quan công an: người dân cần bình tĩnh, không hoang mang; không đăng tải, bình luận, chia sẻ thông tin chưa được kiểm chứng; chủ động tiếp nhận thông tin từ các kênh chính thống của cơ quan chức năng; khi phát hiện vụ việc có dấu hiệu vi phạm pháp luật, kịp thời thông báo cho cơ quan công an để kiểm tra, xử lý theo quy định.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: tin đồn thắng thế nhờ nỗi sợ và nhóm kín, không nhờ bằng chứng',
        paragraphs: [
          'Crisis Shield phân tích: điểm đáng chú ý nhất trong vụ việc này là tin đồn tự mâu thuẫn ngay trong chính nó. Một thông báo chính thức về một vụ việc cụ thể không thể vừa nói nhóm có 10 người, vừa nói 20 người, vừa nói 21 người ở một địa bàn khác, vừa nói đã bắt 3–4 người mà không có văn bản, hình ảnh hay kênh công bố nào đứng sau. Với tin đồn, sự mâu thuẫn đó lại không làm nó yếu đi, vì mỗi người chia sẻ thường chỉ nhìn thấy một phiên bản duy nhất trong nhóm của mình và tưởng đó là cảnh báo dành riêng cho khu vực của mình. Địa danh cụ thể như tên phường, tên khu vực cũ khiến tin đồn nghe như tin địa phương do người quen gửi, trong khi thực chất không ai trong chuỗi chia sẻ kiểm chứng được nguồn đầu tiên.',
          'Kênh lan truyền thứ hai cần nhìn thẳng là nhóm kín, đặc biệt nhóm phụ huynh, học sinh mà cơ quan công an đã nêu. Trong nhóm kín, tin nhắn đến từ một phụ huynh quen mặt, một giáo viên hay một quản trị viên được tin tưởng sẵn, nên người nhận hạ thấp cảnh giác kiểm chứng: họ tin người gửi thay vì tin nội dung. Nội dung lại đánh đúng nỗi sợ bảo vệ con em, phụ nữ đi đường, nên phản xạ “chia sẻ để cảnh báo nhau” chạy nhanh hơn phản xạ “kiểm tra xem có thật không”. Đây cũng là lý do tin đồn dạng này nguy hiểm hơn một bài đăng công khai: nó lan trong không gian ít bị phản biện, ít bị báo cáo lên nền tảng, và ảnh chụp màn hình từ nhóm này lại trở thành “bằng chứng” khi được chuyển sang nhóm khác.',
          'Một lớp rủi ro nữa ít được nhắc tới: tin đồn gắn nhãn bệnh tật cho một nhóm người vô danh có thể biến thành kỳ thị và vu khống nhắm vào người thật. Khi tin đồn lan đủ rộng, bất kỳ ai bị chụp ảnh, bị chỉ mặt trong khu vực được nhắc tên cũng có thể bị cộng đồng gán cho vai “đối tượng” trong tin đồn, dù không có căn cứ nào. Với chủ Fanpage, quản trị viên nhóm, việc để một bài đăng như vậy tồn tại kèm ảnh, tên hoặc thông tin nhận diện của người thật không chỉ là chuyện lan truyền tin sai; nó có thể trở thành bài bóc phốt, vu khống sai sự thật nhắm vào cá nhân cụ thể, và khi đó người bị hại có quyền yêu cầu gỡ bỏ, cải chính và trình báo cơ quan chức năng. Ngược lại, người chia sẻ với ý tốt “cảnh báo mọi người” vẫn nằm trong nhóm đối tượng mà Công an TP.HCM cho biết đang truy tìm để xử lý theo quy định, vì pháp luật nhìn vào hành vi đăng tải, chia sẻ thông tin sai sự thật chứ không chỉ nhìn vào ý định.',
        ],
      },
      {
        heading: 'Việc cần làm: khi nhận tin, khi quản lý nhóm và khi đã lỡ chia sẻ',
        bullets: [
          'Khi nhận được tin cảnh báo dạng này trong nhóm chat, nhóm phụ huynh hay trên Fanpage: dừng lại trước khi chia sẻ. Kiểm tra ba điểm: tin có nêu nguồn chính thức cụ thể không, các con số và địa danh có thống nhất không, và kênh chính thống của công an địa phương, báo chí chính thống có đăng cùng nội dung không. Tin chỉ có ảnh chụp màn hình, không link gốc, số liệu mỗi nơi một khác là tin chưa đủ điều kiện để chia sẻ.',
          'Không đăng tải, bình luận khẳng định hay chia sẻ tiếp thông tin chưa kiểm chứng, kể cả kèm câu “chưa rõ thật giả nhưng cứ cảnh giác”. Câu đệm đó không biến tin sai thành tin an toàn; nó vẫn đưa nội dung sai sự thật tới thêm nhiều người và vẫn là hành vi chia sẻ mà cơ quan công an đang truy tìm trong vụ việc này.',
          'Nếu bạn là quản trị viên nhóm Facebook, Zalo hoặc chủ Fanpage: gỡ hoặc ẩn bài đăng tin đồn trong nhóm, ghim thông báo đính chính dẫn nguồn chính thức nếu tin đã lan trong cộng đồng của bạn, và nhắc quy tắc nhóm về việc không đăng tin chưa kiểm chứng. Đính chính cần nêu rõ nội dung nào sai, cơ quan nào đã khẳng định, ngày công bố, thay vì chỉ viết “tin giả, đừng tin” chung chung.',
          'Nếu bài đăng kèm ảnh, tên, số điện thoại hoặc thông tin nhận diện của người thật bị gán tội danh trong tin đồn: lưu giữ link gốc, ảnh chụp có tên tài khoản đăng và thời gian, báo cáo bài viết lên nền tảng đúng hạng mục thông tin sai sự thật, quấy rối hoặc vu khống, đồng thời yêu cầu quản trị viên nhóm gỡ bài. Đây là trường hợp gỡ bài có căn cứ rõ, khác với việc yêu cầu gỡ một ý kiến cá nhân không vi phạm chính sách.',
          'Nếu bạn đã lỡ chia sẻ tin đồn: tự gỡ bài, gỡ tin nhắn đã chuyển tiếp ở nơi còn gỡ được, và đăng đính chính ngắn trong cùng nhóm, cùng trang nơi bạn đã chia sẻ, dẫn khẳng định chính thức của cơ quan công an. Tự sửa sai công khai trong cùng kênh đã lan truyền hiệu quả hơn nhiều so với lặng lẽ xóa rồi để ảnh chụp màn hình tiếp tục đi tiếp.',
          'Khi phát hiện vụ việc thật có dấu hiệu vi phạm pháp luật, thay vì đăng lên mạng xã hội trước, hãy thông báo cho cơ quan công an gần nhất để kiểm tra, xử lý theo đúng khuyến cáo đã công bố. Thông tin về an ninh trật tự chỉ đáng tin khi đến từ kênh chính thống của cơ quan chức năng hoặc báo chí chính thống dẫn nguồn rõ ràng.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Khẳng định trong bài là của công an một số phường tại TP.HCM như Phú Mỹ, Vũng Tàu, được Kenh14, VietnamNet và Techz đăng ngày 25/12/2026, với phạm vi rõ ràng: trên địa bàn các phường đó, đến thời điểm công bố, không xảy ra vụ việc như nội dung lan truyền. Bài viết không mở rộng khẳng định này thành kết luận cho mọi địa bàn khác, và không nêu danh tính người phát tán, số trường hợp đã bị xử lý hay mức xử lý vì các nguồn chưa công bố. Nếu cơ quan chức năng công bố thêm kết quả truy tìm, xử lý, đó sẽ là thông tin mới cần cập nhật riêng, không suy đoán trước.',
          'Một giới hạn nữa cần nói thẳng: gỡ bài tin sai sự thật trên nền tảng không tự động xóa được mọi ảnh chụp màn hình đã lan trong các nhóm kín, và không thay thế được đính chính trong chính cộng đồng nơi tin đã lan. Nếu bạn, gia đình hoặc thương hiệu của bạn bị gán vào một tin đồn sai sự thật kèm thông tin nhận diện cụ thể, Crisis Shield kiểm tra miễn phí trước, phân loại đúng cửa xử lý gồm báo cáo nền tảng, yêu cầu quản trị viên gỡ bài và hồ sơ vu khống kèm bằng chứng đối chứng, chỉ đi đường chính thức, không dùng báo cáo spam hay tài khoản ảo. Việc truy tìm, xử lý người phát tán thông tin sai sự thật thuộc về cơ quan công an.',
        ],
      },
    ],
    related: ['go-bai-boc-phot-sai-su-that-facebook', 'go-bai-boc-phot-trong-nhom-facebook-kin-nhom-rieng-tu', 'xu-ly-thong-tin-tieu-cuc-fb'],
    serviceLink: { href: '/dich-vu-go-bai-viet', label: 'Xem dịch vụ gỡ bài viết sai sự thật, vu khống, bóc phốt' },
  },

  {
    slug: 'website-gia-mao-cong-dich-vu-cong-quet-cccd-camera-qr-ngan-hang',
    kind: 'tin-tuc',
    publishedAt: '2026-12-25T15:05:00+07:00',
    sourceLabel: 'VnReview đăng ngày 25/12/2026, dẫn cảnh báo của Công an TP Hà Nội về website giả mạo Cổng Dịch vụ công Quốc gia dụ cấp quyền camera quét CCCD và quét mã QR bằng ứng dụng ngân hàng; Techz và Kenh14 đăng cùng nội dung ngày 24/12/2026. Trang An toàn thông tin đăng cảnh báo tương tự nhưng ghi nguồn Công an TP Hải Phòng, nên bài này không gán cảnh báo cho duy nhất một đơn vị',
    sourceUrl: 'https://vnreview.vn/threads/canh-giac-website-gia-mao-cong-dich-vu-cong-du-quet-cccd-ma-qr-de-chiem-doat-tai-khoan-ngan-hang.95806/',
    title: 'Website giả mạo Cổng Dịch vụ công dụ cấp camera quét CCCD, quét QR ngân hàng: công an cảnh báo chuỗi “xác thực” giả thu thập định danh',
    description: 'VnReview ngày 25/12/2026 dẫn cảnh báo của Công an TP Hà Nội: nhiều website giả mạo Cổng Dịch vụ công Quốc gia, trong đó có congdichvucongtructuyen[.]com, yêu cầu người dân nhập thông tin, cấp quyền camera để quét CCCD trên trình duyệt rồi hiển thị mã QR kèm tên cơ quan nhà nước để quét bằng ứng dụng ngân hàng. Cổng chính thức là dichvucong.gov.vn. Bài ghi đúng thông tin đã công bố, nêu rõ điểm chưa thống nhất về đơn vị cảnh báo giữa các nguồn, và tách riêng phân tích Crisis Shield về vì sao dữ liệu định danh bị thu thập có thể kéo theo giả mạo tài khoản mạng xã hội, Fanpage và chiếm quyền tài khoản.',
    excerpt: 'Trang giả không chỉ xin mật khẩu. Nó dựng một quy trình nhiều bước giống thủ tục thật: đăng nhập, “xác thực danh tính” bằng camera quét CCCD, rồi đưa mã QR để quét bằng ứng dụng ngân hàng.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/website-gia-mao-cong-dich-vu-cong-quet-cccd-camera-qr-ngan-hang.svg',
    keywords: ['website giả mạo cổng dịch vụ công quét cccd', 'congdichvucongtructuyen.com lừa đảo', 'cấp quyền camera quét cccd website lạ', 'quét qr ngân hàng xác thực dịch vụ công giả', 'dichvucong.gov.vn địa chỉ chính thức'],
    tags: ['Lừa đảo', 'Dữ liệu cá nhân', 'Bảo mật tài khoản', 'Bị hack'],
    intro: [
      'Ngày 25/12/2026, VnReview đăng bài cảnh giác website giả mạo Cổng Dịch vụ công, dẫn cảnh báo của Công an TP Hà Nội về nhiều trang web mạo danh Cổng Dịch vụ công Quốc gia, trong đó có địa chỉ congdichvucongtructuyen[.]com. Techz và Kenh14 đã đăng cùng nội dung cảnh báo ngày 24/12/2026. Điểm mới đáng chú ý không nằm ở giao diện sao chép, mà ở quy trình nhiều bước: người dân được yêu cầu nhập thông tin đăng nhập, cấp quyền truy cập camera để quét căn cước công dân (CCCD) ngay trên trình duyệt, sau đó trang hiển thị mã QR kèm tên cơ quan nhà nước và hướng dẫn quét bằng ứng dụng ngân hàng.',
      'Bài viết dưới đây ghi lại đúng thông tin đã công bố và khuyến cáo chính thức, rồi tách riêng phần phân tích của Crisis Shield: vì sao một chuỗi “xác thực” giả lại thuyết phục hơn một trang đăng nhập giả đơn lẻ, cấp quyền camera thật sự trao đi điều gì và không trao điều gì, và dữ liệu định danh bị thu thập có thể được dùng tiếp để giả mạo tài khoản mạng xã hội, Fanpage hoặc chiếm quyền tài khoản như thế nào.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố: ba bước trong chuỗi “xác thực” giả',
        bullets: [
          'Theo cảnh báo được VnReview dẫn lại ngày 25/12/2026, qua công tác theo dõi không gian mạng, lực lượng chức năng phát hiện nhiều website giả mạo Cổng Dịch vụ công Quốc gia, trong đó có congdichvucongtructuyen[.]com. Các trang này dùng giao diện, hình ảnh và nội dung dễ gây nhầm lẫn với cổng thông tin chính thức.',
          'Bước thứ nhất, người dùng có thể được yêu cầu đăng nhập hoặc nhập thông tin cá nhân. Bước thứ hai, trang hiển thị yêu cầu “xác thực danh tính”, đề nghị cấp quyền truy cập camera để quét CCCD ngay trên trình duyệt. Theo cảnh báo, đây là thủ đoạn thu thập dữ liệu định danh và hình ảnh giấy tờ cá nhân.',
          'Bước thứ ba, một số website hiển thị mã QR kèm tên cơ quan nhà nước và hướng dẫn người dân dùng ứng dụng ngân hàng để quét mã. Nếu làm theo, người dùng có nguy cơ bị dẫn dụ tới giao dịch không an toàn, liên kết tài khoản ngân hàng hoặc thực hiện thao tác tạo điều kiện cho đối tượng chiếm đoạt tài sản.',
          'Khuyến cáo chính thức nêu rõ Cổng Dịch vụ công Quốc gia chỉ dùng địa chỉ https://dichvucong.gov.vn. Người dân cần kiểm tra chính xác tên miền trước khi đăng nhập hoặc cung cấp thông tin, không truy cập đường dẫn từ nguồn không xác định chỉ vì giao diện có biểu trưng, tên gọi giống cơ quan nhà nước.',
          'Không tùy tiện cấp quyền camera, tải ảnh CCCD lên website không rõ nguồn gốc; không cung cấp mật khẩu, mã OTP, thông tin tài khoản ngân hàng và không quét mã QR theo yêu cầu của trang chưa được xác minh, nhất là khi mã QR được gắn với lý do xác thực danh tính, liên kết ngân hàng hoặc thanh toán.',
          'Nếu đã truy cập website nghi vấn và cung cấp thông tin cá nhân, khuyến cáo là nhanh chóng liên hệ ngân hàng để kiểm tra, khóa hoặc tạm thời hạn chế giao dịch nếu có nguy cơ mất an toàn tài khoản; đồng thời đổi mật khẩu liên quan, lưu giữ bằng chứng và thông báo cho cơ quan công an để được hướng dẫn xử lý.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: quy trình nhiều bước là lớp ngụy trang chính',
        paragraphs: [
          'Crisis Shield phân tích: một trang đăng nhập giả đơn lẻ thường lộ ở chỗ nó chỉ đòi một thứ duy nhất là mật khẩu. Chuỗi giả mạo trong cảnh báo này khéo hơn vì nó bắt chước nhịp của một thủ tục thật. Người dân vốn quen với việc làm thủ tục trực tuyến phải đăng nhập, xác thực danh tính, quét giấy tờ, rồi xác nhận bằng ứng dụng ngân hàng hoặc mã OTP. Khi các bước xuất hiện đúng thứ tự quen thuộc, mỗi bước riêng lẻ đều nghe hợp lý, và người dùng dễ tự thuyết phục rằng mình đang đi đúng quy trình. Thứ giả duy nhất nhưng quyết định là tên miền: mọi bước “xác thực” diễn ra trên một địa chỉ không phải dichvucong.gov.vn thì không xác thực được điều gì cho cơ quan nhà nước, nó chỉ thu thập dữ liệu cho chủ trang giả.',
          'Cần hiểu đúng về quyền camera để không hoảng loạn sai chỗ và cũng không chủ quan. Cấp quyền camera cho một website không tự nó trao cho trang đó toàn bộ dữ liệu trong điện thoại. Nhưng trong kịch bản này, quyền camera được dùng để khiến người dùng tự đưa CCCD ra trước ống kính theo hướng dẫn. Hình ảnh giấy tờ khi đó có thể bị ghi nhận và truyền về hệ thống do đối tượng kiểm soát. Nói cách khác, nguy hiểm không nằm ở nút “Cho phép” tự thân, mà nằm ở việc bạn trình giấy tờ định danh cho một nguồn không đáng tin cậy ngay sau đó. Thu hồi quyền camera sau khi đã quét không lấy lại được hình ảnh đã gửi đi.',
          'Mã QR cũng cần hiểu đúng mức. Không phải mọi mã QR trong kịch bản này đều tự động chiếm được tài khoản ngân hàng; muốn biết chính xác phải phân tích nội dung mã và các yêu cầu xuất hiện sau khi quét, như VnReview đã lưu ý. Nhưng một mã QR do website giả mạo cơ quan nhà nước đưa ra, kèm yêu cầu mở ứng dụng ngân hàng để quét, đã là dấu hiệu rủi ro nghiêm trọng. Mã QR có thể chứa đường dẫn, thông tin tài khoản nhận tiền hoặc dữ liệu cho một thao tác cụ thể. Điểm dừng cuối cùng nằm trên màn hình ứng dụng ngân hàng: nếu nội dung hiển thị là chuyển tiền, liên kết dịch vụ hoặc xác thực bất thường mà bạn không chủ động khởi tạo từ kênh chính thức, không xác nhận.',
          'Hậu quả không dừng ở tài khoản ngân hàng. Ảnh CCCD chứa họ tên, ngày sinh, số định danh, địa chỉ và ảnh chân dung. Ghép với số điện thoại, email và thông tin công khai trên Facebook, Zalo, TikTok, dữ liệu này đủ để dựng hồ sơ giả mạo danh tính, lập tài khoản mạng xã hội giả, soạn kịch bản gọi điện giả danh cơ quan nhà nước, ngân hàng, hoặc mạo danh chính bạn để nhắn tin cho người thân, khách hàng. Với chủ Fanpage, BM, rủi ro còn đi xa hơn: nếu mật khẩu đã nhập trên trang giả trùng với mật khẩu email hoặc Facebook, hoặc thông tin định danh bị dùng để qua mặt bước kiểm tra khi khôi phục tài khoản, một lần quét CCCD trên trang giả có thể trở thành mắt xích đầu tiên của vụ mất quyền quản trị trang, tài khoản quảng cáo. Đây là phân tích của Crisis Shield về chuỗi rủi ro, không phải khẳng định mọi trường hợp quét CCCD trên trang giả đều dẫn tới mất Fanpage.',
        ],
      },
      {
        heading: 'Việc cần làm: trước khi bấm, khi đang dở và sau khi đã lỡ làm theo',
        bullets: [
          'Kiểm tra tên miền trước mọi thao tác: Cổng Dịch vụ công Quốc gia chính thức là dichvucong.gov.vn. Tự gõ địa chỉ hoặc dùng dấu trang đã lưu từ trước; không vào qua link gửi qua tin nhắn, email, bình luận hoặc quảng cáo, kể cả khi trang đích có logo, màu sắc và tên cơ quan giống thật.',
          'Gặp yêu cầu cấp quyền camera để quét CCCD, tải ảnh giấy tờ, nhập mật khẩu, mã OTP hoặc quét QR bằng ứng dụng ngân hàng trên một trang bạn chưa xác minh được tên miền: dừng ngay tại đó. Thủ tục thật không trở thành giả chỉ vì bạn dừng lại kiểm tra; trang giả mới cần bạn làm tiếp không ngừng.',
          'Nếu đã cấp quyền camera nhưng chưa đưa giấy tờ ra quét: đóng trang và thu hồi quyền camera của trang đó trong cài đặt trình duyệt. Nếu đã quét CCCD, tải ảnh giấy tờ hoặc nhập thông tin cá nhân: coi dữ liệu đó đã bị thu thập, đổi mật khẩu các tài khoản liên quan, bật xác thực hai yếu tố và cảnh giác các cuộc gọi, tin nhắn giả danh dùng đúng thông tin của bạn trong thời gian tới.',
          'Nếu đã nhập mật khẩu, mã OTP, thông tin ngân hàng hoặc đã quét QR và xác nhận giao dịch: liên hệ ngân hàng ngay qua số điện thoại chính thức in trên thẻ hoặc trong ứng dụng để yêu cầu kiểm tra, khóa hoặc hạn chế giao dịch; lưu giữ đường dẫn trang giả, ảnh chụp màn hình các bước, thời gian thao tác và chứng từ giao dịch, rồi trình báo cơ quan công an gần nhất.',
          'Nếu mật khẩu đã nhập trên trang giả trùng với mật khẩu Facebook, email hoặc tài khoản giữ quyền Fanpage, BM: đổi mật khẩu ngay từ ứng dụng chính thức, đăng xuất các phiên không nhận ra, kiểm tra email, số điện thoại khôi phục, danh sách người có quyền quản trị Trang, BM, tài khoản quảng cáo và phương thức thanh toán. Không chờ tới khi thấy bài đăng lạ mới kiểm tra.',
          'Cảnh báo người thân, nhân viên và khách hàng bằng kênh chính thức của bạn nếu tài khoản, Fanpage có dấu hiệu bị mạo danh sau sự cố; đồng thời báo cáo trang, tài khoản giả mạo trên nền tảng kèm bằng chứng đường link và ảnh chụp, để nền tảng gỡ trước khi có thêm người làm theo.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo trong bài là khuyến cáo phòng ngừa, không công bố số nạn nhân, số tiền thiệt hại hay kết luận điều tra về một vụ việc cụ thể, và bài viết không bổ sung các con số đó. Một điểm nguồn chưa thống nhất cũng cần nói rõ: VnReview, Techz và Kenh14 dẫn cảnh báo của Công an TP Hà Nội, trong khi trang An toàn thông tin đăng cảnh báo tương tự với cùng địa chỉ website giả mạo nhưng ghi nguồn Công an TP Hải Phòng. Có thể nhiều đơn vị cùng cảnh báo một thủ đoạn; Crisis Shield ghi đúng cả hai cách ghi nguồn thay vì gán cảnh báo cho duy nhất một đơn vị.',
          'Một giới hạn nữa: không phải cứ website yêu cầu quét giấy tờ đều là giả, và không phải mọi mã QR đều chiếm được tài khoản. Điểm phân biệt nằm ở tên miền và kênh khởi tạo thao tác. Xác thực trên đúng dichvucong.gov.vn do bạn tự truy cập khác hẳn “xác thực” trên một tên miền lạ được gửi tới. Nếu bạn đã lỡ cung cấp CCCD, mật khẩu và sau đó Facebook, Fanpage hoặc BM bị chiếm quyền, bị giả mạo để lừa khách hàng, Crisis Shield kiểm tra miễn phí trước và chỉ xử lý qua kênh báo cáo, kháng nghị chính thức của nền tảng; việc khóa giao dịch ngân hàng và xử lý chiếm đoạt tài sản thuộc về ngân hàng và cơ quan công an. Crisis Shield không yêu cầu bạn đưa mật khẩu hay mã OTP qua tin nhắn.',
        ],
      },
    ],
    related: ['bi-lo-so-dien-thoai-cccd-tren-mang-xa-hoi-phai-lam-gi', 'dang-anh-cccd-ve-may-bay-lich-trinh-facebook-zalo-lo-thong-tin-ca-nhan', 'facebook-bi-hack-doi-email-so-dien-thoai'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, mất quyền truy cập' },
  },

  {
    slug: 'bien-lai-chuyen-khoan-gia-ma-qr-thanh-toan-trao-chiem-tai-khoan-ban-hang-livestream-xuan-mai',
    kind: 'tin-tuc',
    publishedAt: '2026-12-25T10:55:00+07:00',
    sourceLabel: 'CafeBiz đăng ngày 13/12/2026, dẫn khuyến cáo của Công an xã Xuân Mai (Hà Nội) hưởng ứng Ngày Thương mại điện tử quốc gia 12/12 và Tuần lễ Thương mại điện tử Việt Nam (Online Friday 2026) về gian lận mua bán, thanh toán trực tuyến dịp cuối năm',
    sourceUrl: 'https://cafebiz.vn/canh-giac-thu-doan-lua-dao-trong-mua-sam-thanh-toan-truc-tuyen-dip-cuoi-nam-188261213140719921.chn',
    title: 'Biên lai chuyển khoản giả, mã QR thanh toán bị tráo, tin nhắn giả “vi phạm bản quyền”: công an Xuân Mai cảnh báo nhóm thủ đoạn nhắm vào người bán online',
    description: 'CafeBiz ngày 13/12/2026 dẫn khuyến cáo của Công an xã Xuân Mai (Hà Nội): dịp cuối năm, khi doanh nghiệp và hộ kinh doanh đẩy mạnh khuyến mại, livestream bán hàng, các đối tượng dùng thủ đoạn giả mạo thương hiệu, chiếm quyền tài khoản bán hàng, đánh cắp thông tin cá nhân, làm giả chứng từ chuyển khoản và mã QR thanh toán để chiếm đoạt tài sản; đồng thời gửi tin nhắn, email giả mạo thông báo vi phạm bản quyền, khóa tài khoản hoặc yêu cầu nâng cấp tài khoản. Khuyến cáo nhấn mạnh người bán chỉ giao hàng khi tiền đã ghi có vào tài khoản, không căn cứ vào ảnh biên lai khách gửi, và thường xuyên rà soát mã QR tại điểm bán lẫn trên nền tảng trực tuyến. Bài ghi đúng khuyến cáo đã công bố, tách riêng phân tích Crisis Shield về vì sao người bán là mục tiêu bị tấn công ở cả ba lớp tài khoản, thanh toán và uy tín thương hiệu.',
    excerpt: 'Người mua bị lừa mất tiền cọc; người bán bị lừa theo cách khác: ảnh biên lai giả để lấy hàng, mã QR bị tráo để tiền khách chảy sang tài khoản lạ, và tin nhắn “vi phạm bản quyền” để chiếm luôn tài khoản bán hàng.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/bien-lai-chuyen-khoan-gia-ma-qr-thanh-toan-trao-chiem-tai-khoan-ban-hang-livestream-xuan-mai.svg',
    keywords: ['biên lai chuyển khoản giả lừa chủ shop giao hàng', 'mã qr thanh toán bị tráo tại cửa hàng fanpage', 'tin nhắn giả vi phạm bản quyền khóa tài khoản bán hàng', 'chiếm quyền tài khoản bán hàng livestream cuối năm', 'công an xuân mai cảnh báo gian lận thương mại điện tử'],
    tags: ['Giả mạo thương hiệu', 'Bị hack', 'Lừa đảo', 'Fanpage', 'Bảo mật tài khoản'],
    intro: [
      'Ngày 13/12/2026, CafeBiz đăng bài cảnh giác thủ đoạn lừa đảo trong mua sắm, thanh toán trực tuyến dịp cuối năm, dẫn khuyến cáo của Công an xã Xuân Mai (Hà Nội) hưởng ứng Ngày Thương mại điện tử quốc gia 12/12 và Tuần lễ Thương mại điện tử Việt Nam (Online Friday 2026). Khác với nhiều cảnh báo chỉ nói về người mua, khuyến cáo này dành một phần riêng cho doanh nghiệp, hộ kinh doanh: chính người bán, chủ Fanpage và kênh livestream cũng là mục tiêu, với các thủ đoạn giả mạo thương hiệu, chiếm quyền sử dụng tài khoản bán hàng, làm giả chứng từ chuyển khoản và mã QR thanh toán.',
      'Bài viết dưới đây ghi lại đúng nội dung khuyến cáo đã công bố, rồi tách riêng phần phân tích của Crisis Shield: vì sao ba thủ đoạn biên lai giả, QR bị tráo và tin nhắn giả “vi phạm bản quyền, khóa tài khoản” thường đi cùng nhau trong mùa bán hàng cuối năm, và chủ shop cần khóa chặt quy trình nào trước để một ảnh chụp màn hình không lấy được hàng, một mã QR dán ở quầy không dẫn tiền khách sang tài khoản lạ.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố: người bán bị tấn công ở tài khoản, chứng từ và mã QR',
        bullets: [
          'Theo Công an xã Xuân Mai, thời điểm cuối năm nhu cầu mua sắm tăng cao, nhiều doanh nghiệp, hộ kinh doanh đẩy mạnh khuyến mại và livestream bán hàng để kích cầu tiêu dùng. Lợi dụng thời điểm này, các đối tượng sử dụng nhiều thủ đoạn như giả mạo thương hiệu, chiếm quyền sử dụng tài khoản bán hàng, đánh cắp thông tin cá nhân, làm giả chứng từ chuyển khoản, mã QR thanh toán nhằm chiếm đoạt tài sản.',
          'Các đối tượng còn gửi tin nhắn, email giả mạo thông báo vi phạm bản quyền, khóa tài khoản hoặc yêu cầu nâng cấp tài khoản, đe dọa an toàn thông tin và tài sản của các cơ sở kinh doanh trên nền tảng số.',
          'Về bảo mật tài khoản, Công an xã Xuân Mai khuyến cáo doanh nghiệp, hộ kinh doanh tăng cường bảo mật tài khoản bán hàng và kênh livestream bằng mật khẩu mạnh, mật khẩu riêng cho từng nền tảng và kích hoạt xác thực hai lớp.',
          'Về thanh toán không dùng tiền mặt, cơ sở kinh doanh cần kiểm tra giao dịch thực tế trên tài khoản ngân hàng thay vì chỉ căn cứ vào hình ảnh biên lai chuyển khoản do khách hàng cung cấp. Với đơn hàng thanh toán trước, người bán chỉ giao hàng khi xác nhận tiền đã được ghi có vào tài khoản.',
          'Cơ sở kinh doanh cần thường xuyên rà soát mã QR thanh toán tại điểm bán hàng và trên các nền tảng trực tuyến, kịp thời phát hiện dấu hiệu thay thế, chỉnh sửa hoặc giả mạo; đồng thời bảo vệ dữ liệu cá nhân của khách hàng, không tự ý công khai, chia sẻ số điện thoại, địa chỉ, thông tin đơn hàng trái quy định.',
          'Khi phát hiện dấu hiệu lừa đảo, người dân và doanh nghiệp cần dừng ngay giao dịch, lưu giữ tin nhắn, số điện thoại, số tài khoản ngân hàng, đường dẫn và chứng từ chuyển tiền; khẩn trương liên hệ ngân hàng để được hỗ trợ và trình báo cơ quan công an gần nhất.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: ba lớp tấn công vào cùng một cửa hàng',
        paragraphs: [
          'Crisis Shield phân tích: điểm đáng chú ý trong khuyến cáo của Công an xã Xuân Mai là người bán bị tấn công đồng thời ở ba lớp. Lớp thứ nhất là tài khoản: tin nhắn, email giả “vi phạm bản quyền, sắp khóa tài khoản, cần nâng cấp” đánh đúng nỗi sợ của chủ Fanpage, kênh livestream trong mùa cao điểm, khi mất tài khoản vài ngày đồng nghĩa mất doanh thu cả đợt sale. Người bán hoảng loạn bấm vào link “kháng nghị” hoặc “nâng cấp” trong tin nhắn lạ có thể tự trao mật khẩu, mã xác thực, và tài khoản bán hàng bị chiếm quyền ngay giữa mùa bán hàng. Lớp thứ hai là chứng từ: ảnh biên lai chuyển khoản giả khai thác thói quen giao hàng theo ảnh chụp màn hình, đặc biệt khi đơn dồn dập, nhân viên chốt đơn không kịp mở ứng dụng ngân hàng kiểm tra tiền đã ghi có hay chưa. Lớp thứ ba là mã QR: mã QR dán tại quầy, đăng trên Fanpage hoặc ghim trong tin nhắn bị thay bằng mã của tài khoản khác thì tiền khách vẫn chuyển thành công, chỉ là không về tài khoản của cửa hàng, và thiệt hại chỉ lộ ra khi đối soát cuối ngày hoặc cuối tuần.',
          'Ba lớp này nguy hiểm ở chỗ chúng che chắn cho nhau. Tài khoản bán hàng bị chiếm quyền có thể bị dùng để đăng mã QR giả, nhắn khách chuyển cọc vào tài khoản lạ dưới danh nghĩa cửa hàng thật. Ngược lại, một Fanpage giả mạo thương hiệu dùng ảnh, giá và chương trình khuyến mại sao chép từ trang thật khiến khách chuyển tiền cho kẻ giả mạo, còn cửa hàng thật hứng khiếu nại và mất uy tín. Vì vậy, phòng thủ của người bán không thể chỉ là “cẩn thận với khách lạ”: cần quy trình cố định mà nhân viên nào cũng làm giống nhau, gồm chỉ giao hàng khi tiền đã ghi có trong tài khoản ngân hàng của cửa hàng, đối chiếu tên người thụ hưởng hiển thị ngay cạnh mã QR để khách tự kiểm tra trước khi chuyển, rà soát mã QR tại quầy và trên mọi kênh bán theo lịch, và tuyệt đối không xử lý thông báo “vi phạm, khóa tài khoản” qua link trong tin nhắn hay email lạ mà tự mở ứng dụng chính thức kiểm tra trạng thái tài khoản.',
          'Một điểm nữa thường bị bỏ qua: dữ liệu khách hàng. Khuyến cáo nhắc cơ sở kinh doanh không tự ý công khai số điện thoại, địa chỉ, thông tin đơn hàng. Danh sách khách từng mua hàng, số điện thoại và địa chỉ giao hàng là nguyên liệu để kẻ gian giả danh cửa hàng gọi điện, nhắn tin thu thêm phí hoặc gửi link độc hại. Bảo vệ dữ liệu khách vì thế cũng là bảo vệ chính thương hiệu của cửa hàng.',
        ],
      },
      {
        heading: 'Chủ shop, chủ Fanpage cần làm gì ngay trong mùa cao điểm',
        bullets: [
          'Chốt quy tắc giao hàng theo tiền ghi có: đơn thanh toán trước chỉ xuất kho, giao cho đơn vị vận chuyển khi ứng dụng ngân hàng của cửa hàng hiển thị tiền đã vào, đúng số tiền và nội dung. Ảnh biên lai khách gửi chỉ là thông tin tham khảo, không phải căn cứ giao hàng; đào tạo lại nhân viên chốt đơn về điểm này trước mỗi đợt sale, livestream.',
          'Rà soát mã QR ngay hôm nay: quét thử mã QR dán tại quầy, mã đăng trên Fanpage, TikTok, Zalo và mã ghim trong tin nhắn mẫu; kiểm tra tên chủ tài khoản hiển thị có đúng tên cửa hàng hay không. In tên chủ tài khoản ngay cạnh mã QR để khách đối chiếu, và kiểm tra lại định kỳ vì mã dán tại điểm bán có thể bị dán đè.',
          'Khóa chặt tài khoản bán hàng và kênh livestream: mật khẩu riêng cho từng nền tảng, bật xác thực hai lớp, rà soát danh sách người có quyền quản trị Fanpage, BM, tài khoản quảng cáo và gỡ người không còn liên quan. Không dùng chung một mật khẩu cho email, Facebook, TikTok Shop và ngân hàng.',
          'Xử lý tin nhắn, email “vi phạm bản quyền, khóa tài khoản, yêu cầu nâng cấp” theo một nguyên tắc duy nhất: không bấm link, không đăng nhập qua đường dẫn được gửi đến. Tự mở ứng dụng chính thức kiểm tra trạng thái tài khoản, mục chất lượng trang, hộp thư hỗ trợ; nếu ứng dụng không hiển thị cảnh báo nào, tin nhắn kia không có giá trị.',
          'Chuẩn bị sẵn kênh thông báo chính thức cho khách: ghim bài viết hoặc thông tin trên Fanpage nêu rõ tài khoản ngân hàng, mã QR và số điện thoại duy nhất của cửa hàng, để khách có điểm đối chiếu khi nhận yêu cầu chuyển cọc từ tài khoản lạ mạo danh.',
          'Khi phát hiện biên lai giả, QR bị tráo hoặc tài khoản có dấu hiệu bị chiếm quyền: dừng giao dịch liên quan, lưu giữ tin nhắn, số điện thoại, số tài khoản, đường dẫn và chứng từ, liên hệ ngân hàng ngay để được hỗ trợ và trình báo cơ quan công an gần nhất, đúng như khuyến cáo đã công bố. Đồng thời thông báo cho khách hàng qua kênh chính thức còn kiểm soát được để ngăn chuyển tiền vào tài khoản giả mạo.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Khuyến cáo trong bài là của Công an xã Xuân Mai (Hà Nội), được CafeBiz đăng ngày 13/12/2026 trong bối cảnh Ngày Thương mại điện tử quốc gia 12/12 và Online Friday 2026. Đây là khuyến cáo phòng ngừa, không công bố số vụ việc hay số tiền thiệt hại cụ thể tại địa bàn, nên bài viết không bổ sung con số đó. Các thủ đoạn được nêu là nhóm thủ đoạn cơ quan công an cảnh báo người bán và người mua cần nhận diện, không phải kết luận về một vụ án cụ thể.',
          'Một giới hạn nữa cần nói thẳng: kiểm tra tiền ghi có và rà soát mã QR ngăn được phần lớn thiệt hại ở khâu thanh toán, nhưng không tự khôi phục được tài khoản bán hàng, Fanpage hay BM đã bị chiếm quyền, cũng không gỡ được Fanpage giả mạo thương hiệu thay cho nền tảng. Những việc đó phải đi qua kênh báo cáo, kháng nghị chính thức của Meta, TikTok với hồ sơ chứng minh quyền sở hữu thương hiệu và quyền quản trị. Nếu cửa hàng của bạn đang bị giả mạo Fanpage, mất quyền quản trị trang hoặc tài khoản quảng cáo bị thêm người lạ, Crisis Shield kiểm tra miễn phí trước và chỉ xử lý qua kênh chính thức, không hứa lấy lại mọi tài khoản và không yêu cầu bạn đưa mật khẩu hay mã OTP qua tin nhắn.',
        ],
      },
    ],
    related: ['tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'facebook-bi-hack-bat-xac-thuc-hai-yeu-to', 'hoi-nhom-san-ma-giam-gia-san-sale-0-dong-lua-dao-chiem-tai-khoan'],
    serviceLink: { href: '/services/mat-quyen-quan-tri-fanpage', label: 'Xem dịch vụ khôi phục quyền quản trị Fanpage' },
  },

  {
    slug: 'go-bai-boc-phot-trong-nhom-facebook-kin-nhom-rieng-tu',
    kind: 'huong-dan',
    publishedAt: '2026-12-25T09:52:00+07:00',
    title: 'Gỡ bài bóc phốt trong nhóm Facebook kín, nhóm riêng tư: link không mở được thì báo cáo bằng cách nào?',
    description: 'Bài bóc phốt sai sự thật đăng trong nhóm Facebook riêng tư, người ngoài không mở được link: cách giữ bằng chứng từ thành viên nhóm, báo cáo cho quản trị viên và báo cáo lên Meta đúng hạng mục, lỗi làm mất cơ hội và giá dịch vụ công khai.',
    excerpt: 'Nhóm kín không có nghĩa là Meta không xử lý được. Bài trong nhóm riêng tư vẫn chịu cùng tiêu chuẩn cộng đồng; khó khăn thật nằm ở bằng chứng, vì người bị bóc phốt thường không phải thành viên và không mở được link.',
    category: 'Bảo vệ danh tiếng',
    readTime: '7 phút',
    image: '/article-images/go-bai-boc-phot-trong-nhom-facebook-kin-nhom-rieng-tu.svg',
    keywords: ['gỡ bài bóc phốt trong nhóm facebook kín', 'bài đăng trong nhóm riêng tư facebook báo cáo thế nào', 'bị bóc phốt trong nhóm kín không mở được link', 'xóa bài trong group facebook riêng tư', 'quản trị viên nhóm không gỡ bài bóc phốt'],
    tags: ['Gỡ bài', 'Facebook', 'Bóc phốt', 'Nhóm kín'],
    intro: [
      'Bị bóc phốt sai sự thật trong một nhóm Facebook riêng tư là tình huống khó chịu hơn bài đăng công khai ở đúng một điểm: bạn thường không phải thành viên nhóm, bấm vào link chỉ thấy trang yêu cầu tham gia, trong khi hàng nghìn thành viên trong nhóm vẫn đọc, bình luận và chụp màn hình lan ra ngoài. Nhiều người kết luận "nhóm kín thì không gỡ được" rồi bỏ qua, hoặc nhờ người quen vào nhóm đôi co làm bài nóng thêm.',
      'Thực tế, quyền riêng tư của nhóm chỉ giới hạn ai xem được nội dung, không miễn trừ nội dung khỏi tiêu chuẩn cộng đồng của Meta. Bài vu khống, lộ số điện thoại, CCCD, hình ảnh riêng tư, quấy rối trong nhóm riêng tư vẫn báo cáo và gỡ được như bài công khai. Bài này hướng dẫn cách lấy bằng chứng khi không mở được link, hai cửa xử lý song song (quản trị viên nhóm và Meta), và những lỗi khiến hồ sơ bị từ chối.',
    ],
    sections: [
      {
        heading: 'Bước 1: lấy bằng chứng khi bạn không phải thành viên nhóm',
        bullets: [
          'Nhờ một thành viên nhóm đáng tin cậy chụp màn hình và quay màn hình bài đăng: thấy rõ tên nhóm, tên người đăng, thời gian, toàn bộ nội dung và bình luận chính. Quay màn hình từ lúc mở nhóm vào bài viết có giá trị hơn ảnh chụp rời, vì chứng minh bài thật sự nằm trong nhóm đó.',
          'Lưu link bài viết dạng facebook.com/groups/.../posts/... kể cả khi bạn mở ra chỉ thấy trang chặn. Link này là mã định danh để Meta tìm đúng bài; không có link, hồ sơ yếu đi rõ rệt.',
          'Ghi lại tên nhóm, số thành viên, chế độ riêng tư và danh sách quản trị viên, người kiểm duyệt nếu xem được từ trang giới thiệu nhóm. Thông tin này dùng cho cửa quản trị viên ở bước sau.',
          'Lưu các bản chụp màn hình đã lan ra ngoài nhóm: bài đăng lại trên trang cá nhân, TikTok, Zalo. Mỗi bản lan truyền là một đầu mối gỡ riêng, xử lý cùng vụ sẽ nhanh hơn xử lý lẻ từng nơi.',
          'Không tạo tài khoản giả để lẻn vào nhóm lấy bằng chứng nếu nhóm yêu cầu trả lời câu hỏi, cam kết quy tắc: tài khoản giả dễ bị phát hiện, bị chặn, và bằng chứng lấy theo cách mạo danh làm hồ sơ mất uy tín khi đối chất.',
        ],
      },
      {
        heading: 'Bước 2: hai cửa xử lý song song — quản trị viên và Meta',
        bullets: [
          'Cửa quản trị viên: nhắn cho quản trị viên, người kiểm duyệt của nhóm bằng văn bản ngắn, lịch sự, kèm bằng chứng đối chứng chứng minh nội dung sai sự thật hoặc lộ thông tin cá nhân, đề nghị gỡ bài theo quy tắc nhóm. Nhiều nhóm có quy tắc cấm bóc phốt, cấm đăng thông tin cá nhân; dẫn đúng quy tắc đó hiệu quả hơn tranh luận đúng sai.',
          'Quản trị viên không phản hồi, hoặc chính quản trị viên là người đăng: chuyển trọng tâm sang cửa Meta, đồng thời ghi lại việc đã liên hệ mà không được xử lý. Đây là chi tiết có ích khi kháng nghị.',
          'Cửa Meta: thành viên nhóm mở bài, chọn Báo cáo bài viết cho quản trị viên hoặc Báo cáo với Facebook tùy giao diện, chọn đúng hạng mục: thông tin sai lệch, quấy rối, xâm phạm quyền riêng tư nếu có số điện thoại, CCCD, địa chỉ, hình ảnh riêng tư. Người bị hại không phải thành viên vẫn gửi được biểu mẫu quyền riêng tư của Meta kèm link bài và bằng chứng.',
          'Mô tả báo cáo cần cụ thể: câu nào trong bài sai, bằng chứng thật là gì, thông tin cá nhân nào bị lộ. Báo cáo chỉ ghi "bài này bóc phốt tôi" mà không đối chứng thường bị xếp vào tranh chấp cá nhân và bị từ chối.',
          'Meta từ chối vòng đầu: đọc lý do, bổ sung đúng điểm còn thiếu (thường là bằng chứng đối chứng hoặc chứng minh bạn là người bị nêu trong bài) rồi kháng nghị. Không gửi lại nguyên văn hồ sơ cũ nhiều lần.',
        ],
      },
      {
        heading: 'Lỗi làm mất cơ hội gỡ bài trong nhóm kín',
        bullets: [
          'Vào nhóm bằng tài khoản thật rồi bình luận đôi co, đe dọa người đăng: bài được đẩy lên đầu nhóm, thêm người chụp màn hình, và chính bạn có thể bị báo cáo ngược nếu lời lẽ vượt giới hạn.',
          'Huy động bạn bè xin vào nhóm để báo cáo hàng loạt sai hạng mục. Meta xét nội dung theo chính sách; số lượng báo cáo sai không thay được hồ sơ đối chứng đúng, còn làm nhóm siết duyệt thành viên, khó lấy bằng chứng về sau.',
          'Chỉ gỡ bài trong nhóm mà quên bản chụp màn hình đã lan ra ngoài và kết quả tìm kiếm Google. Người tìm tên bạn trên Google thường thấy bản lan truyền công khai, không thấy bài trong nhóm kín.',
          'Đưa mật khẩu, mã xác thực cho dịch vụ hứa "vào nhóm xóa bài trong vài giờ". Không cửa chính thức nào cần mật khẩu của bạn; yêu cầu đó là dấu hiệu rủi ro.',
          'Chờ đợi quá lâu mới xử lý: bài trong nhóm đông thành viên lan bằng chụp màn hình rất nhanh, bằng chứng gốc cũng có thể bị người đăng sửa hoặc xóa, làm mất căn cứ khiếu nại.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Meta chỉ gỡ nội dung vi phạm tiêu chuẩn cộng đồng hoặc pháp luật: vu khống có bằng chứng đối chứng, lộ thông tin cá nhân, hình ảnh không đồng thuận, quấy rối, đe dọa. Bài phản ánh trải nghiệm thật, ý kiến cá nhân không kèm thông tin sai lệch thì không gỡ được bằng đường báo cáo, kể cả khi nó làm bạn khó chịu. Quản trị viên nhóm cũng có quyền giữ bài theo quy tắc nhóm của họ; cửa Meta là cửa quyết định cuối cùng về vi phạm chính sách.',
          'Gỡ bài trong nhóm không tự xóa được các bản chụp màn hình trong máy thành viên, cũng không ngăn tuyệt đối việc đăng lại ở nhóm khác. Cách bền là xử lý đồng thời bài gốc, các bản lan truyền công khai và kết quả tìm kiếm, đồng thời theo dõi tái đăng trong thời gian đầu sau khi gỡ.',
        ],
      },
      {
        heading: 'Giá dịch vụ gỡ bài trong nhóm kín của Crisis Shield',
        paragraphs: [
          'Kiểm tra và phân loại ca: miễn phí. Gửi link bài, ảnh chụp màn hình qua Zalo 0877852153, Crisis Shield xác nhận gỡ được bằng cửa nào, thời gian dự kiến và giá trước khi bạn quyết định. Không cần gửi mật khẩu hay mã xác thực.',
          'Gỡ một bài Facebook thuộc nhóm này: 1.990.000–2.990.000đ tùy căn cứ và độ phức tạp hồ sơ; gỡ kết quả tìm kiếm Google chứa thông tin cá nhân: 1.490.000đ/link. Từ bài thứ hai trong cùng vụ việc giảm 30%. Ca khẩn, căn cứ rõ thường xử lý trong 30 phút đến vài giờ; ca khó cần đối chứng, kháng nghị mất vài ngày.',
          'Điều kiện: cọc 50% khi nhận ca, 50% còn lại chỉ thu khi bài đã gỡ và bạn xác nhận. Không gỡ được trong 30 ngày: hoàn cọc 100%. Crisis Shield chỉ đi đường báo cáo, khiếu nại chính thức, không hack tài khoản quản trị viên, không báo cáo spam hàng loạt.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Tôi không phải thành viên, không mở được link thì Meta có tìm được bài không? Có, nếu bạn cung cấp đúng link bài viết và bằng chứng chụp từ thành viên. Link chứa mã nhóm và mã bài, Meta tra cứu được nội dung kể cả khi nhóm riêng tư.',
          'Quản trị viên là người đăng bài bóc phốt thì sao? Bỏ qua cửa quản trị viên, đi thẳng cửa Meta bằng biểu mẫu quyền riêng tư, thông tin sai lệch kèm hồ sơ đối chứng; đồng thời xử lý các bản lan truyền ngoài nhóm.',
          'Bao lâu thì bài trong nhóm kín được gỡ? Ca khẩn, căn cứ rõ như lộ số điện thoại, CCCD, ảnh riêng tư thường xử lý trong 30 phút đến vài giờ; ca vu khống cần đối chứng và kháng nghị mất vài ngày. Thời gian cuối cùng do Meta quyết định; cam kết của Crisis Shield là hoàn cọc 100% nếu không gỡ được trong 30 ngày.',
        ],
      },
    ],
    related: ['go-bai-boc-phot-sai-su-that-facebook', 'bi-boc-phot-xuyen-tac-giu-bang-chung', 'bi-lo-so-dien-thoai-cccd-tren-mang-xa-hoi-phai-lam-gi', 'lap-vi-bang-noi-dung-boc-phot-facebook'],
    serviceLink: { href: '/dich-vu-go-bai-viet', label: 'Xem dịch vụ gỡ bài viết bóc phốt, kể cả trong nhóm kín' },
  },
  {
    slug: 'go-danh-gia-google-maps-1-sao-ao-khong-phai-khach-that',
    kind: 'huong-dan',
    publishedAt: '2026-12-25T09:56:00+07:00',
    title: 'Gỡ đánh giá Google Maps 1 sao ảo, không phải khách thật: báo cáo đúng chính sách và kháng nghị khi bị từ chối',
    description: 'Quán, cửa hàng, doanh nghiệp bị đánh giá 1 sao ảo trên Google Maps từ tài khoản không phải khách thật, đối thủ hoặc loạt đánh giá bất thường: dấu hiệu nhận biết, cách báo cáo và kháng nghị đúng chính sách Google, lỗi làm hồ sơ bị từ chối và giới hạn thật.',
    excerpt: 'Chủ doanh nghiệp không tự xóa được đánh giá trên Google Maps, kể cả đánh giá của chính mình viết. Nhưng đánh giá ảo, xung đột lợi ích, spam thì báo cáo gỡ được — nếu hồ sơ chứng minh đúng loại vi phạm.',
    category: 'Bảo vệ danh tiếng',
    readTime: '7 phút',
    image: '/article-images/go-danh-gia-google-maps-1-sao-ao-khong-phai-khach-that.svg',
    keywords: ['gỡ đánh giá google maps 1 sao ảo', 'xóa review xấu google maps cho quán', 'đánh giá ảo google không phải khách thật báo cáo', 'kháng nghị google từ chối gỡ đánh giá', 'đối thủ đánh giá 1 sao google maps phải làm gì'],
    tags: ['Gỡ bài', 'Google Maps', 'Đánh giá ảo', 'Doanh nghiệp'],
    intro: [
      'Một loạt đánh giá 1 sao xuất hiện trong vài giờ, tài khoản mới tạo, không có nội dung hoặc nội dung giống hệt nhau, người viết chưa từng đến quán: đó là dạng tấn công uy tín phổ biến với quán ăn, spa, cửa hàng, phòng khám trên Google Maps. Điểm trung bình tụt xuống kéo theo lượng khách tìm đường, gọi điện giảm rõ rệt, trong khi chủ doanh nghiệp không có nút xóa đánh giá.',
      'Google không cho chủ doanh nghiệp tự xóa đánh giá, nhưng chính sách nội dung của Google cấm đánh giá giả, đánh giá xung đột lợi ích (đối thủ, nhân viên cũ trả đũa), spam và nội dung không liên quan. Bài này hướng dẫn nhận biết đánh giá gỡ được, cách báo cáo và kháng nghị khi bị từ chối, cùng giới hạn thật: đánh giá tiêu cực từ khách thật, dù bạn thấy không công bằng, thì không gỡ được.',
    ],
    sections: [
      {
        heading: 'Dấu hiệu đánh giá ảo gỡ được theo chính sách Google',
        bullets: [
          'Tài khoản mới tạo, chỉ đánh giá đúng doanh nghiệp của bạn, hoặc đánh giá hàng loạt doanh nghiệp không liên quan trong thời gian ngắn.',
          'Nội dung trống, chỉ có sao, hoặc sao chép giống hệt nhau giữa nhiều tài khoản; nhắc tới dịch vụ, sản phẩm mà doanh nghiệp của bạn không hề cung cấp.',
          'Đánh giá từ đối thủ cạnh tranh, nhân viên cũ, người có xung đột lợi ích rõ ràng: chính sách Google cấm đánh giá xung đột lợi ích, kể cả đánh giá 5 sao tự viết cho mình.',
          'Loạt đánh giá 1 sao dồn dập trong vài giờ sau một tranh chấp, sự kiện bên ngoài, không tương ứng lượng khách thật.',
          'Nội dung chứa thông tin cá nhân của nhân viên, lời lẽ quấy rối, đe dọa, hoặc quảng cáo, chèn số điện thoại, link bán hàng.',
          'Ngược lại, khách thật phàn nàn về phục vụ, giá, chờ lâu, dù lời lẽ gay gắt, vẫn là đánh giá hợp lệ. Báo cáo gỡ nhóm này gần như chắc chắn bị từ chối và làm yếu hồ sơ cho các đánh giá ảo thật.',
        ],
      },
      {
        heading: 'Cách báo cáo và kháng nghị đúng trình tự',
        bullets: [
          'Giữ bằng chứng trước: chụp màn hình từng đánh giá kèm tên tài khoản, thời gian, nội dung; ghi lại điểm trung bình và tổng số đánh giá trước, sau đợt tấn công. Đánh giá có thể bị sửa hoặc xóa bất cứ lúc nào.',
          'Báo cáo từng đánh giá trong Google Maps hoặc trong trình quản lý Hồ sơ doanh nghiệp: chọn đúng lý do vi phạm (spam, xung đột lợi ích, nội dung không liên quan, quấy rối) thay vì chọn đại một lý do cho mọi đánh giá.',
          'Với loạt đánh giá bất thường, dùng thêm biểu mẫu báo cáo đánh giá giả của Google dành cho doanh nghiệp, mô tả mẫu hình bất thường: khung giờ, số lượng, đặc điểm tài khoản, vì sao những người này không thể là khách thật.',
          'Bị từ chối: kháng nghị một lần bằng hồ sơ bổ sung, tập trung vào bằng chứng mới: lịch sử tài khoản người đánh giá, đối chiếu dịch vụ bị nhắc tới với dịch vụ thật, mốc thời gian doanh nghiệp đóng cửa, nghỉ lễ. Gửi lại nguyên văn nhiều lần không làm thay đổi kết quả.',
          'Song song, phản hồi công khai từng đánh giá ảo bằng giọng điềm tĩnh, ngắn: cảm ơn góp ý, nêu doanh nghiệp không tìm thấy hồ sơ khách hàng tương ứng, mời liên hệ trực tiếp để kiểm tra. Phản hồi này dành cho khách tương lai đọc, không phải để tranh cãi với tài khoản ảo.',
          'Khuyến khích khách thật đánh giá bằng trải nghiệm thật: mã QR tại quầy, lời mời sau khi phục vụ. Không mua đánh giá 5 sao, không tặng quà đổi đánh giá tốt: đó cũng là vi phạm chính sách và có thể khiến toàn bộ đánh giá bị ẩn, hồ sơ doanh nghiệp bị hạn chế.',
        ],
      },
      {
        heading: 'Lỗi làm mất cơ hội gỡ đánh giá ảo',
        bullets: [
          'Báo cáo mọi đánh giá xấu, kể cả của khách thật, trong cùng một đợt: đội duyệt thấy hồ sơ thiếu chọn lọc và từ chối cả loạt.',
          'Thuê dịch vụ hứa xóa mọi đánh giá 1 sao trong vài giờ, hoặc mua đánh giá 5 sao bù điểm: cả hai đều vi phạm chính sách Google, rủi ro hồ sơ doanh nghiệp bị treo, mất luôn kênh khách tìm đến.',
          'Đôi co, mỉa mai trong phản hồi công khai, hoặc đăng thông tin cá nhân của người đánh giá lên trang doanh nghiệp: biến mình thành bên vi phạm.',
          'Không lưu bằng chứng trước khi báo cáo: đánh giá bị sửa nội dung, đổi tên tài khoản là mất căn cứ kháng nghị.',
          'Chỉ chăm chăm gỡ đánh giá mà bỏ qua nguyên nhân thật nếu trong loạt 1 sao có lẫn phàn nàn đúng của khách thật: xử lý vận hành song song mới giữ được điểm lâu dài.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Quyết định gỡ thuộc về Google. Đánh giá ảo có mẫu hình rõ thường được xử lý nhanh; đánh giá đơn lẻ, nội dung giống phàn nàn thật thì khó chứng minh là giả và có thể bị giữ lại dù bạn chắc chắn người viết chưa từng đến. Không đơn vị nào xóa được đánh giá thay Google, và cam kết xóa mọi đánh giá xấu là dấu hiệu không trung thực.',
          'Gỡ được loạt đánh giá ảo cũng không tự khôi phục điểm ngay lập tức trong mọi trường hợp, và đối thủ có thể tấn công lại. Doanh nghiệp cần theo dõi đánh giá mới trong vài tuần đầu, báo cáo sớm từng đợt bất thường khi bằng chứng còn rõ.',
        ],
      },
      {
        heading: 'Giá dịch vụ hỗ trợ gỡ đánh giá ảo của Crisis Shield',
        paragraphs: [
          'Kiểm tra và phân loại ca: miễn phí. Gửi link hồ sơ Google Maps và các đánh giá nghi ảo qua Zalo 0877852153, Crisis Shield phân loại đánh giá nào có căn cứ gỡ, đánh giá nào là khách thật nên giữ và phản hồi, báo giá trước khi bạn quyết định.',
          'Hồ sơ gỡ đánh giá ảo thuộc nhóm gỡ nội dung vi phạm chính sách nền tảng, giá theo bảng giá công khai của dịch vụ gỡ bài viết tùy số lượng đánh giá và độ phức tạp; từ đầu mối thứ hai trong cùng vụ việc giảm 30%. Ca khẩn, mẫu hình ảo rõ thường xử lý trong 30 phút đến vài giờ ở bước hồ sơ; ca khó cần kháng nghị mất vài ngày.',
          'Điều kiện: cọc 50% khi nhận ca, 50% còn lại chỉ thu khi nội dung đã gỡ và bạn xác nhận. Không gỡ được trong 30 ngày: hoàn cọc 100%. Crisis Shield chỉ đi đường báo cáo, kháng nghị chính thức của Google, không mua đánh giá, không báo cáo bẩn.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Đánh giá 1 sao không có nội dung, chỉ có sao, có gỡ được không? Chỉ trống nội dung chưa đủ căn cứ; cần thêm dấu hiệu tài khoản ảo, xung đột lợi ích hoặc mẫu hình hàng loạt. Hồ sơ càng chứng minh rõ người viết không phải khách thật, khả năng gỡ càng cao.',
          'Nhân viên cũ nghỉ việc rồi đánh giá 1 sao trả đũa thì sao? Đây là xung đột lợi ích theo chính sách Google, thuộc diện báo cáo được. Cần bằng chứng quan hệ lao động và mốc thời gian nghỉ việc, đánh giá.',
          'Bao lâu thì đánh giá ảo được gỡ? Ca khẩn, mẫu hình rõ thường xử lý trong 30 phút đến vài giờ ở bước hồ sơ và báo cáo; ca khó phải kháng nghị mất vài ngày. Quyết định cuối cùng do Google; cam kết của Crisis Shield là hoàn cọc 100% nếu không gỡ được trong 30 ngày.',
        ],
      },
    ],
    related: ['go-review-xau-danh-gia-ao', 'go-bai-boc-phot-sai-su-that-facebook', 'khung-hoang-truyen-thong-24-gio-dau', 'bao-ve-uy-tin-ca-nhan'],
    serviceLink: { href: '/dich-vu-go-bai-viet', label: 'Xem dịch vụ gỡ bài viết, gỡ đánh giá ảo vi phạm chính sách' },
  },
  {
    slug: 'facebook-dinh-chi-180-ngay-tai-du-lieu-xuong-xoa-tai-khoan-duoc-khong',
    kind: 'huong-dan',
    publishedAt: '2026-12-25T10:00:00+07:00',
    title: 'Facebook bị đình chỉ 180 ngày có tải dữ liệu xuống, xóa tài khoản được không? Đừng làm mất cơ hội kháng nghị',
    description: 'Tài khoản Facebook bị đình chỉ 180 ngày: có tải ảnh, tin nhắn, dữ liệu xuống được không, có xóa tài khoản để làm lại được không, thứ tự ưu tiên giữa kháng nghị và cứu dữ liệu, và những thao tác khiến mất cơ hội mở khóa.',
    excerpt: 'Khi bị đình chỉ 180 ngày, nhiều người nghĩ tới việc tải hết ảnh, tin nhắn về rồi xóa tài khoản làm lại. Thứ tự đúng ngược lại: kháng nghị trong hạn là việc quyết định, dữ liệu và xóa tài khoản tính sau.',
    category: 'Khôi phục tài khoản',
    readTime: '6 phút',
    image: '/article-images/facebook-dinh-chi-180-ngay-tai-du-lieu-xuong-xoa-tai-khoan-duoc-khong.svg',
    keywords: ['facebook đình chỉ 180 ngày tải dữ liệu xuống được không', 'tài khoản bị đình chỉ có xóa được không', 'tải ảnh tin nhắn khi facebook bị khóa 180 ngày', 'xóa tài khoản facebook đang bị đình chỉ', 'facebook bị vô hiệu hóa lấy lại ảnh dữ liệu'],
    tags: ['Đình chỉ 180 ngày', 'Facebook', 'Dữ liệu cá nhân', 'Kháng nghị'],
    intro: [
      'Thông báo đình chỉ 180 ngày xuất hiện, câu hỏi đầu tiên của nhiều người không phải kháng nghị thế nào, mà là: ảnh kỷ niệm, tin nhắn khách hàng, danh sách bạn bè trong tài khoản có lấy ra được không, hay xóa luôn tài khoản làm lại cho nhanh. Cả hai ý nghĩ đều dễ hiểu, nhưng làm sai thứ tự có thể khiến bạn mất luôn cơ hội mở khóa, trong khi dữ liệu vẫn chưa lấy được.',
      'Bài này phân biệt rõ ba việc: kháng nghị trong thời hạn 180 ngày, tải dữ liệu xuống khi tài khoản bị đình chỉ hoặc vô hiệu hóa, và xóa tài khoản. Điểm cốt lõi: 180 ngày là hạn kháng nghị, không phải thời gian chờ tự mở; hết hạn hoặc kháng nghị bị từ chối, tài khoản có thể bị vô hiệu hóa vĩnh viễn và khi đó khả năng lấy dữ liệu cũng hẹp lại nhiều.',
    ],
    sections: [
      {
        heading: 'Tải dữ liệu xuống khi đang bị đình chỉ: được đến đâu?',
        bullets: [
          'Khi tài khoản còn đăng nhập được và chỉ bị hạn chế một số tính năng, mục Tải thông tin của bạn xuống trong Trung tâm tài khoản thường vẫn dùng được: chọn loại dữ liệu, khoảng thời gian, định dạng rồi chờ Meta chuẩn bị file. Đây là lúc nên sao lưu ảnh, video quan trọng.',
          'Khi đăng nhập chỉ còn thấy thông báo đình chỉ và nút kháng nghị, bạn thường không vào được phần cài đặt để yêu cầu tải dữ liệu. Meta không mở riêng một cửa tải dữ liệu cho tài khoản đang chờ xét kháng nghị.',
          'Tài khoản đã bị vô hiệu hóa vĩnh viễn: khả năng tải dữ liệu gần như không còn qua đường tự phục vụ. Một số trường hợp Meta cho phép yêu cầu thông tin qua biểu mẫu quyền riêng tư, nhưng kết quả và phạm vi dữ liệu không đảm bảo, không thay được sao lưu chủ động.',
          'Dữ liệu trong Messenger, ảnh đã gửi cho người khác, nội dung trên Fanpage, nhóm do tài khoản khác quản trị vẫn còn ở phía người nhận và các quản trị viên khác: nhờ họ gửi lại bản sao là đường cứu dữ liệu thực tế nhất khi tài khoản chính bị khóa.',
          'Không đưa mật khẩu, mã xác thực cho dịch vụ hứa "vào tải dữ liệu hộ" khi tài khoản đang đình chỉ. Không có cửa chính thức nào cho bên thứ ba đăng nhập thay bạn; yêu cầu đó là dấu hiệu lừa đảo.',
        ],
      },
      {
        heading: 'Xóa tài khoản đang bị đình chỉ để làm lại: vì sao không nên',
        bullets: [
          'Tài khoản đang đình chỉ thường không xóa được qua cài đặt thông thường, vì bạn không vào được phần quản lý tài khoản. Yêu cầu xóa qua biểu mẫu cũng không làm hồ sơ vi phạm biến mất khỏi hệ thống của Meta.',
          'Tạo tài khoản mới bằng cùng số điện thoại, email, thiết bị trong lúc tài khoản cũ đang đình chỉ dễ bị Meta liên kết và hạn chế tiếp, đặc biệt nếu tài khoản mới dùng tên, ảnh giống hệt để tiếp tục hoạt động cũ.',
          'Xóa hoặc bỏ tài khoản cũ đồng nghĩa bỏ luôn Fanpage, nhóm, tài khoản quảng cáo, lịch sử khách hàng gắn với nó. Kháng nghị thành công giữ lại toàn bộ; làm lại từ đầu mất cả uy tín trang và dữ liệu bán hàng.',
          'Nếu mục đích chỉ là thoát khỏi thông báo đình chỉ cho đỡ phiền, hãy nhớ mốc 180 ngày vẫn chạy: không kháng nghị trong hạn, tài khoản chuyển sang vô hiệu hóa vĩnh viễn, khi đó muốn cứu cũng khó hơn nhiều.',
        ],
      },
      {
        heading: 'Thứ tự đúng: kháng nghị trước, cứu dữ liệu song song',
        bullets: [
          'Chụp lại nguyên văn thông báo đình chỉ, ngày xuất hiện, hạn kháng nghị còn lại và mọi nút Meta hiển thị. Đây là căn cứ xác định dạng khóa và thời gian xử lý.',
          'Đối chiếu tên, ngày sinh trên tài khoản với giấy tờ tùy thân trước khi gửi kháng nghị. Giấy tờ không khớp mà gửi vội là lỗi làm hẹp cơ hội rõ nhất; cần giải trình nhất quán nếu dùng tên gọi khác.',
          'Trong lúc chờ xét duyệt, cứu dữ liệu qua các đường còn mở: nhờ bạn bè, khách hàng gửi lại ảnh, file quan trọng; kiểm tra bản sao lưu trên điện thoại, Google Photos, máy tính; với Fanpage, nhóm, bổ sung quản trị viên dự phòng bằng tài khoản còn hoạt động nếu còn quyền.',
          'Không đăng nhập dồn dập nhiều thiết bị, nhiều mạng, không gửi kháng nghị trùng lặp liên tục trong lúc chờ. Việc cần làm là theo dõi thông báo trong ứng dụng và email liên kết.',
          'Kháng nghị thành công: việc đầu tiên sau khi mở lại là tải bản sao lưu dữ liệu, cập nhật email, số điện thoại, bật xác thực hai yếu tố và thêm quản trị viên dự phòng cho Fanpage, BM để không lặp lại cảnh bị khóa là mất hết.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Không ai ngoài Meta quyết định mở lại tài khoản hay cấp lại dữ liệu của tài khoản đã vô hiệu hóa vĩnh viễn. Dịch vụ hỗ trợ chỉ giúp phân biệt dạng khóa, chuẩn bị giấy tờ khớp, giải trình đúng và nộp đúng kênh chính thức; cam kết mở khóa chắc chắn hoặc lấy lại toàn bộ dữ liệu là không trung thực.',
          'Dữ liệu đã bị Meta xóa theo chính sách lưu trữ sau khi tài khoản vô hiệu hóa vĩnh viễn thường không khôi phục được. Vì vậy, với tài khoản còn trong hạn 180 ngày, kháng nghị đúng hồ sơ trong hạn là cơ hội thật duy nhất để giữ cả tài khoản lẫn dữ liệu.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Bị đình chỉ 180 ngày, tôi chỉ cần ảnh kỷ niệm, không cần tài khoản nữa thì sao? Vẫn nên kháng nghị trong hạn, vì mở lại được tài khoản là đường lấy ảnh đầy đủ nhất. Song song, nhờ người thân, bạn bè gửi lại những ảnh họ còn giữ.',
          'Hết 180 ngày không kháng nghị, tài khoản tự mở lại không? Không. 180 ngày là hạn kháng nghị; hết hạn mà không kháng nghị hoặc kháng nghị bị từ chối, tài khoản có thể bị vô hiệu hóa vĩnh viễn.',
          'Tạo tài khoản mới bằng số điện thoại khác để bán hàng tiếp có sao không? Tài khoản mới không thay được Fanpage, khách hàng, lịch sử của tài khoản cũ và có thể bị hạn chế nếu Meta liên kết hành vi. Ưu tiên kháng nghị tài khoản chính; tài khoản dự phòng chỉ là phương án tạm, không mạo danh tài khoản cũ.',
          'Crisis Shield có tải dữ liệu hộ khi tài khoản bị khóa không? Không, vì không có cửa chính thức cho bên thứ ba đăng nhập thay bạn và Crisis Shield không bao giờ hỏi mật khẩu, mã xác thực. Crisis Shield hỗ trợ phân biệt dạng khóa, chuẩn bị giấy tờ và kháng nghị qua kênh chính thức; chi phí báo riêng qua tin nhắn sau khi đánh giá trường hợp cụ thể, gửi ảnh chụp thông báo qua Zalo 0877852153 để được phân loại miễn phí bước đầu.',
        ],
      },
    ],
    related: ['facebook-dinh-chi-180-ngay-khang-nghi', 'facebook-dinh-chi-180-ngay-du-lieu-anh-tin-nhan-co-mat-khong', 'facebook-dinh-chi-180-ngay-da-qua-han-con-lam-duoc-gi', 'tao-tai-khoan-facebook-moi-khi-dang-dinh-chi-180-ngay-co-bi-khoa-tiep-khong'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook vô hiệu hóa, đình chỉ 180 ngày' },
  },
  {
    slug: 'tin-nhan-gia-danh-facebook-doa-xoa-trang-ca-nhan-link-xac-minh-chiem-tai-khoan-can-tho',
    kind: 'tin-tuc',
    publishedAt: '2026-12-25T05:05:00+07:00',
    sourceLabel: 'Cổng thông tin điện tử Công an thành phố Cần Thơ đăng khuyến cáo của Công an phường Thới Long về thủ đoạn giả danh nền tảng mạng xã hội; trang nguồn không hiển thị ngày đăng trong bản đọc, Crisis Shield ghi nhận và phân tích ngày 25/12/2026',
    sourceUrl: 'https://congan.cantho.gov.vn/savefile/phong-chong-toi-pham/cong-an-phuong-thoi-long-khuyen-cao-nguoi-dan-canh-giac-voi-cac-thu-doan-gia-danh-nen-tang-mang-xa-hoi-12588.html',
    title: 'Tin nhắn giả danh Facebook dọa xóa trang cá nhân, gửi link “xác minh giữ tài khoản”: công an Cần Thơ cảnh báo bẫy lấy mật khẩu, OTP',
    description: 'Công an phường Thới Long, thành phố Cần Thơ khuyến cáo về thủ đoạn giả danh Facebook và các nền tảng mạng xã hội: tài khoản lạ gửi tin nhắn hoặc email thông báo tài khoản vi phạm, có nguy cơ bị khóa hoặc xóa trang cá nhân, rồi yêu cầu xác minh danh tính, xác nhận quyền sở hữu qua đường link đính kèm. Link đó dẫn tới website giả mạo có giao diện giống nền tảng thật để thu thập tên đăng nhập, mật khẩu, mã OTP và dữ liệu cá nhân; từ đó đối tượng chiếm quyền tài khoản, mạo danh chủ tài khoản nhắn vay tiền, gửi link độc hại cho người thân, bạn bè. Bài ghi đúng khuyến cáo đã công bố, tách riêng phân tích Crisis Shield về cách phân biệt thông báo thật của Meta với tin nhắn dọa xóa, và thứ tự xử lý nếu đã bấm link hoặc đã nhập mật khẩu, OTP.',
    excerpt: 'Thông báo dọa xóa trang cá nhân đến từ một tài khoản lạ, kèm link “xác minh ngay” — đó không phải cách Meta thông báo. Thứ đối tượng cần không phải bạn giữ được tài khoản, mà là mật khẩu và mã OTP bạn tự nhập vào trang giả.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/tin-nhan-gia-danh-facebook-doa-xoa-trang-ca-nhan-link-xac-minh-chiem-tai-khoan-can-tho.svg',
    keywords: ['tin nhắn giả danh facebook dọa xóa trang cá nhân', 'link xác minh giữ tài khoản facebook có lừa đảo không', 'thông báo tài khoản facebook vi phạm bị khóa xóa thật hay giả', 'nhập mật khẩu otp vào link lạ facebook phải làm gì', 'công an cần thơ cảnh báo giả danh nền tảng mạng xã hội'],
    tags: ['Giả mạo thương hiệu', 'Bị hack', 'Lừa đảo', 'Bảo mật tài khoản'],
    intro: [
      'Cổng thông tin điện tử Công an thành phố Cần Thơ đăng khuyến cáo của Công an phường Thới Long về thủ đoạn giả danh nền tảng mạng xã hội, sau khi đơn vị này tiếp nhận yêu cầu hỗ trợ của một người dân trên địa bàn thường xuyên nhận được tin nhắn từ các tài khoản lạ, kèm thông báo tài khoản Facebook có nguy cơ bị xóa trang cá nhân. Người dân này mới tiếp cận Facebook, chưa có nhiều kinh nghiệm phân biệt thông tin chính thống với tin nhắn giả mạo, nên đã chủ động đến công an phường để được hướng dẫn nhận diện dấu hiệu lừa đảo và cách bảo vệ tài khoản. Trang nguồn không hiển thị ngày đăng trong bản đọc; Crisis Shield ghi nhận và phân tích khuyến cáo này ngày 25/12/2026.',
      'Bài viết dưới đây ghi lại đúng nội dung khuyến cáo đã công bố, rồi tách riêng phần phân tích của Crisis Shield: vì sao một tin nhắn dọa xóa tài khoản lại hiệu quả hơn nhiều thủ đoạn khác, dấu hiệu nào cho thấy thông báo “vi phạm, sắp bị khóa” là giả, và nếu đã bấm vào link hoặc đã nhập mật khẩu, mã OTP thì cần cắt quyền truy cập, đổi mật khẩu, cảnh báo người thân theo thứ tự nào.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố: dọa khóa, dọa xóa rồi gửi link “xác minh”',
        bullets: [
          'Theo Công an phường Thới Long, đối tượng lợi dụng tâm lý lo lắng của người dùng trước các cảnh báo về tình trạng tài khoản: chúng gửi tin nhắn hoặc email thông báo tài khoản vi phạm, có nguy cơ bị khóa hoặc xóa, đồng thời yêu cầu người dùng xác minh danh tính, xác nhận quyền sở hữu tài khoản thông qua các đường link đính kèm.',
          'Đường link đó thực chất dẫn đến website giả mạo, được thiết kế với giao diện tương tự các nền tảng mạng xã hội nhằm đánh lừa người dùng đăng nhập và cung cấp thông tin bảo mật.',
          'Khi người dùng làm theo hướng dẫn, các thông tin như tên đăng nhập, mật khẩu, mã OTP và dữ liệu cá nhân có thể bị đối tượng thu thập, đánh cắp.',
          'Từ những thông tin này, đối tượng có thể chiếm quyền kiểm soát tài khoản, mạo danh chủ tài khoản để nhắn tin vay tiền, gửi đường link độc hại hoặc tiếp tục thực hiện hành vi lừa đảo đối với người thân, bạn bè.',
          'Khuyến cáo phòng ngừa của Công an phường Thới Long gồm: không hoang mang, vội vàng làm theo các thông báo yêu cầu xác minh tài khoản, giữ lại trang cá nhân; tuyệt đối không vào đường link lạ gửi qua tin nhắn, email hoặc bình luận, không cung cấp mật khẩu, mã OTP và thông tin cá nhân cho bất kỳ ai; bật xác thực hai yếu tố, thường xuyên kiểm tra lịch sử đăng nhập và bảo mật tài khoản; khi phát hiện tài khoản có dấu hiệu bị chiếm quyền hoặc nhận được thông tin nghi vấn lừa đảo, kịp thời thông báo cho cơ quan công an gần nhất.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: nỗi sợ mất tài khoản là thứ đối tượng bán cho bạn',
        paragraphs: [
          'Crisis Shield phân tích: thủ đoạn này không cần hứa thưởng, không cần hứa lãi. Nó bán cho bạn một nỗi sợ có hạn chót: tài khoản sắp bị xóa, trang cá nhân sắp biến mất, bạn bè, ảnh, khách hàng tích lũy nhiều năm sắp mất trắng nếu không “xác minh ngay”. Khi người dùng đang hoảng, câu hỏi “tin nhắn này đến từ ai” bị thay bằng câu hỏi “làm sao giữ lại tài khoản”, và đường link đính kèm trở thành lối thoát duy nhất được đưa sẵn. Đó là lý do khuyến cáo của công an đặt việc “không hoang mang, vội vàng” lên đầu tiên: chỉ cần dừng lại vài phút, phần lớn dấu hiệu giả sẽ tự lộ ra.',
          'Dấu hiệu phân biệt nằm ở kênh đến, không nằm ở nội dung dọa. Thông báo thật về tình trạng tài khoản của Meta nằm trong chính ứng dụng Facebook, Instagram, trong mục trạng thái tài khoản và Trung tâm tài khoản mà bạn tự mở; nó không đến từ một tài khoản lạ nhắn tin riêng, không nằm trong bình luận dưới bài viết, và không yêu cầu bạn rời ứng dụng để đăng nhập lại qua một đường link lạ. Ngược lại, tin nhắn giả gần như luôn có đủ ba yếu tố: người gửi không phải kênh chính thức, nội dung dọa khóa hoặc xóa kèm áp lực thời gian, và một đường link yêu cầu đăng nhập, nhập mật khẩu hoặc mã OTP để “giữ lại” tài khoản. Thiếu một trong ba yếu tố thì còn phải kiểm tra; đủ cả ba thì gần như chắc chắn là bẫy. Giao diện trang đích giống Facebook đến đâu cũng không có giá trị chứng minh, vì sao chép giao diện là phần dễ nhất của thủ đoạn; thứ không sao chép được là việc bạn tự mở ứng dụng chính thức và thấy trạng thái tài khoản của mình ở đó.',
          'Với người bán hàng, chủ Fanpage và người quản trị BM, một tài khoản cá nhân bị chiếm qua link giả còn kéo theo tài sản phía sau: quyền quản trị Trang, tài khoản quảng cáo, danh sách khách hàng trong Messenger. Đối tượng sau khi chiếm tài khoản thường không đổi mật khẩu ngay để bạn phát hiện, mà âm thầm nhắn vay tiền người thân, gửi link độc hại cho bạn bè, hoặc thêm quyền quản trị lạ vào Fanpage. Vì vậy, khi một người trong đội nhận tin nhắn dọa xóa tài khoản, việc cần làm không chỉ là xóa tin nhắn đó, mà là nhắc cả đội: không ai xác minh tài khoản qua link được gửi đến, mọi kiểm tra trạng thái đều tự mở ứng dụng chính thức.',
        ],
      },
      {
        heading: 'Nhận được tin nhắn dọa xóa tài khoản, hoặc đã nhập mật khẩu, OTP: thứ tự xử lý',
        bullets: [
          'Chưa bấm link: không bấm, không trả lời, chụp màn hình giữ lại nội dung và tài khoản gửi, rồi báo cáo tin nhắn đó là lừa đảo hoặc giả mạo ngay trong ứng dụng và chặn tài khoản gửi. Tự mở ứng dụng Facebook chính thức, vào Trung tâm tài khoản kiểm tra trạng thái tài khoản; nếu ứng dụng không hiển thị cảnh báo nào, tin nhắn kia không có giá trị.',
          'Đã bấm link nhưng chưa nhập gì: đóng trang đó ngay, không tải thêm tệp, không cài ứng dụng nào được trang gợi ý. Mở ứng dụng chính thức kiểm tra lịch sử đăng nhập; nếu không có phiên lạ, đổi mật khẩu để phòng xa và bật xác thực hai yếu tố nếu chưa bật.',
          'Đã nhập mật khẩu hoặc mã OTP: coi như tài khoản đã bị lộ thông tin đăng nhập. Dùng thiết bị đáng tin cậy, mở trực tiếp ứng dụng Facebook chính thức hoặc facebook.com, đổi mật khẩu ngay, vào Trung tâm tài khoản, mục Mật khẩu và bảo mật, kiểm tra Nơi bạn đăng nhập và đăng xuất các phiên không nhận diện được. Kiểm tra thêm email, số điện thoại liên kết xem có bị thêm địa chỉ lạ hay không.',
          'Cảnh báo ngay cho người thân, bạn bè và khách hàng quen: tài khoản có thể bị mạo danh nhắn vay tiền, gửi link lạ. Một tin nhắn cảnh báo sớm qua kênh khác, chẳng hạn gọi điện trực tiếp, thường ngăn được thiệt hại lớn hơn nhiều so với việc chỉ tập trung lấy lại tài khoản.',
          'Chủ Fanpage, BM kiểm tra thêm danh sách người có quyền quản trị Trang, BM, tài khoản quảng cáo và phương thức thanh toán; gỡ ngay người lạ, tạm dừng chiến dịch bất thường và liên hệ ngân hàng nếu thấy giao dịch quảng cáo không phải của mình.',
          'Nếu không còn truy cập được tài khoản, dùng trang khôi phục chính thức facebook.com/hacked và làm theo quy trình của Meta. Không trả tiền cho dịch vụ hứa lấy lại tài khoản chắc chắn, không đưa mật khẩu, mã OTP cho người tự xưng là hỗ trợ Facebook, vì chính yêu cầu đó là dấu hiệu của thủ đoạn vừa nêu.',
          'Khi phát hiện dấu hiệu bị chiếm quyền hoặc nghi vấn lừa đảo, lưu giữ hình ảnh, tin nhắn, đường link và thông báo cho cơ quan công an gần nhất để được hỗ trợ, đúng như khuyến cáo của Công an phường Thới Long.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Khuyến cáo trong bài là của Công an phường Thới Long, thành phố Cần Thơ, đăng trên cổng thông tin điện tử của Công an thành phố; trang nguồn không hiển thị ngày đăng trong bản đọc nên bài viết không gán một ngày đăng cụ thể cho nguồn, chỉ ghi rõ ngày Crisis Shield ghi nhận và phân tích là 25/12/2026. Nguồn cũng không nêu số nạn nhân hay thiệt hại tiền bạc trong vụ việc cụ thể được nhắc tới, nên bài viết không bổ sung con số đó. Người dân trong vụ việc đã chủ động đến công an phường hỏi trước khi làm theo tin nhắn; khuyến cáo không khẳng định tài khoản của bà đã bị chiếm hay đã mất tiền.',
          'Một giới hạn nữa cần nói thẳng: bật xác thực hai yếu tố là cần thiết nhưng không cứu được trường hợp bạn tự nhập mã OTP vào trang giả, vì khi đó bạn đang trao đúng mã mà đối tượng cần. Lớp bảo vệ quyết định trong thủ đoạn này là thói quen không xác minh tài khoản qua đường link được gửi đến, bất kể tin nhắn dọa khóa, dọa xóa hay hứa giữ lại trang cá nhân. Nếu tài khoản của bạn đã bị chiếm, Fanpage bị đổi quyền quản trị hoặc BM bị thêm người lạ, Crisis Shield kiểm tra miễn phí trước và chỉ xử lý qua kênh chính thức của Meta, không hứa lấy lại mọi tài khoản và không yêu cầu bạn đưa mật khẩu hay mã OTP qua tin nhắn.',
        ],
      },
    ],
    related: ['facebook-bi-hack-bat-xac-thuc-hai-yeu-to', 'facebook-bi-hack-nhan-tin-vay-tien-ban-be', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack' },
  },


  {
    slug: 'nam-ung-dung-muse-gia-mao-app-store-chiem-phien-facebook-fanpage-bm',
    kind: 'tin-tuc',
    publishedAt: '2026-12-25T00:05:00+07:00',
    sourceLabel: 'CafeBiz đăng ngày 24/12/2026 lúc 11:38, dẫn Malwarebytes và phát hiện của nhà nghiên cứu bảo mật Hussein Saleh về 5 ứng dụng giả mạo Muse trên App Store dùng chung hạ tầng để thu thập phiên đăng nhập Facebook; báo cáo gốc của Hussein Saleh công bố ngày 17/12/2026',
    sourceUrl: 'https://cafebiz.vn/5-ung-dung-danh-cap-tai-khoan-facebook-nguoi-dung-can-go-bo-ngay-176261224111510656.chn',
    title: '5 ứng dụng Muse giả mạo trên App Store chiếm phiên Facebook dù đã bật 2FA: chủ Fanpage, BM cần kiểm tra gì ngay?',
    description: 'Ngày 24/12/2026, CafeBiz dẫn Malwarebytes cho biết nhà nghiên cứu bảo mật Hussein Saleh phát hiện 5 ứng dụng giả mạo Muse trên App Store, dùng chung một hạ tầng kỹ thuật để thu thập thông tin đăng nhập Facebook, và Apple sau đó đã gỡ bỏ toàn bộ các ứng dụng này. Điểm nguy hiểm không nằm ở mật khẩu bị đoán hay mã xác thực hai yếu tố bị bẻ: ứng dụng hoạt động như công cụ AI bình thường khi Apple kiểm duyệt, sau khi được phê duyệt mới đổi hành vi từ xa, mở trang đăng nhập Facebook thật trong trình duyệt tích hợp của chính nó, rồi chuyển phiên đăng nhập đã hoàn tất xác thực về máy chủ do kẻ tấn công kiểm soát. Bài ghi đúng thông tin đã công bố, tách riêng phân tích Crisis Shield về rủi ro với Fanpage, tài khoản quảng cáo và BM, cùng thứ tự xử lý nếu đã cài hoặc đã đăng nhập qua ứng dụng lạ.',
    excerpt: 'Trang đăng nhập là thật, mật khẩu là thật, mã 2FA cũng là thật. Thứ bị lấy đi là phiên đăng nhập được tạo ra sau khi mọi bước xác thực đã xong — nên xóa ứng dụng và đổi mật khẩu thôi vẫn chưa đủ.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/nam-ung-dung-muse-gia-mao-app-store-chiem-phien-facebook-fanpage-bm.svg',
    keywords: ['ứng dụng muse giả mạo app store chiếm tài khoản facebook', 'đăng nhập facebook qua ứng dụng lạ bị mất phiên đăng nhập', 'bật xác thực hai yếu tố vẫn bị hack facebook', 'ứng dụng giả mạo meta chiếm fanpage tài khoản quảng cáo bm', 'kiểm tra nhà phát hành meta platforms inc app store'],
    tags: ['Giả mạo thương hiệu', 'Bị hack', 'Fanpage', 'BM', 'Bảo mật tài khoản'],
    intro: [
      'Ngày 24/12/2026, CafeBiz đăng tin về 5 ứng dụng giả mạo Muse trên App Store có thể chiếm quyền tài khoản Facebook kể cả khi người dùng đã bật xác thực hai yếu tố, dẫn thông tin từ Malwarebytes và phát hiện của nhà nghiên cứu bảo mật Hussein Saleh. Theo nguồn này, các ứng dụng dùng chung một hạ tầng kỹ thuật để thu thập thông tin đăng nhập, và Apple sau đó đã gỡ bỏ toàn bộ chúng khỏi nền tảng. Báo cáo gốc của Hussein Saleh về đợt ứng dụng này được công bố ngày 17/12/2026.',
      'Bài viết dưới đây ghi lại đúng những gì đã được công bố, rồi tách riêng phần phân tích của Crisis Shield: vì sao một ứng dụng nằm trên kho chính thức, dùng logo quen thuộc và mở đúng trang đăng nhập Facebook thật vẫn có thể lấy mất tài khoản, vì sao chủ Fanpage và BM chịu rủi ro lớn hơn người dùng cá nhân thông thường, và nếu đã cài một ứng dụng tương tự thì cần đăng xuất phiên, đổi mật khẩu, rà soát quyền quản trị theo thứ tự nào.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố: 5 ứng dụng giả mạo, một hạ tầng chung, Apple đã gỡ bỏ',
        bullets: [
          'Theo CafeBiz ngày 24/12/2026 dẫn Malwarebytes, nhà nghiên cứu bảo mật Hussein Saleh phát hiện 5 ứng dụng giả mạo Muse trên App Store, sử dụng chung một hạ tầng kỹ thuật để thu thập thông tin đăng nhập người dùng; Apple sau đó đã gỡ bỏ toàn bộ các ứng dụng này khỏi nền tảng.',
          'Danh sách 5 ứng dụng được nêu tên gồm: Muse Agent - Advertisers, Agen AI - Profit Tracker, Business Manager Pilot AI, Muse: AI Agent - AI Assistant và Muse Ai Prompt Helper: Agent.',
          'Khi tìm kiếm các từ khóa “Muse”, “Facebook” hoặc “ads manager” trên App Store, những ứng dụng này có thể xuất hiện ở vị trí đầu tiên nhờ quảng cáo trả phí. Chúng sử dụng logo và hình ảnh nhận diện tương tự Muse chính thức, dù không được Meta phát hành.',
          'Trong quá trình Apple kiểm duyệt, các ứng dụng hoạt động như công cụ AI thông thường. Sau khi được phê duyệt và đưa lên cửa hàng, nhà phát triển có thể thay đổi hành vi ứng dụng từ xa, bổ sung nút “Log in with Facebook” (Đăng nhập bằng Facebook).',
          'Khi người dùng nhấn nút này, ứng dụng mở một trang đăng nhập Facebook thật bên trong trình duyệt tích hợp của chính ứng dụng. Sau khi người dùng nhập thông tin và hoàn tất xác thực hai yếu tố, phiên đăng nhập được chuyển đến máy chủ do kẻ tấn công kiểm soát, cho phép truy cập tài khoản mà không cần nhập lại mật khẩu hay mã 2FA.',
          'Nhà nghiên cứu giải thích: xác thực hai yếu tố không ngăn được kiểu tấn công này vì quá trình xác thực đã hoàn tất trước khi phiên đăng nhập bị đánh cắp; đây cũng là lý do chỉ thay đổi mật khẩu có thể chưa đủ.',
          'Hậu quả không dừng ở tài khoản cá nhân: kẻ tấn công có thể tiếp cận các Trang Facebook, tài khoản quảng cáo và ngân sách quảng cáo, cùng những tài khoản Instagram, WhatsApp được liên kết thông qua Trung tâm tài khoản Meta.',
          'Muse chính thức được phát hành bởi Meta Platforms, Inc. Việc một ứng dụng xuất hiện trên App Store hoặc sử dụng logo quen thuộc không đồng nghĩa ứng dụng đó được phát hành hay xác nhận bởi thương hiệu tương ứng.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: 2FA không bị bẻ khóa, nó bị đi vòng qua điểm cuối',
        paragraphs: [
          'Crisis Shield phân tích: nhiều người nghe “bật 2FA vẫn mất tài khoản” rồi kết luận xác thực hai yếu tố vô dụng. Kết luận đó sai và nguy hiểm. Trong thủ đoạn này, không ai đoán được mật khẩu của bạn và không ai bẻ được mã xác thực của bạn. Bạn tự đăng nhập thành công trên trang Facebook thật, và thứ bị lấy là phiên đăng nhập — bằng chứng “người này đã xác thực xong” mà trình duyệt giữ lại để bạn không phải đăng nhập lại mỗi lần mở ứng dụng. Ai nắm phiên đó thì hệ thống coi như đã đăng nhập hợp lệ. Vì vậy 2FA vẫn phải bật, nhưng nó chỉ bảo vệ cửa đăng nhập; nó không bảo vệ được phiên đã tạo ra nếu bạn đăng nhập bên trong một ứng dụng do kẻ gian kiểm soát.',
          'Ba lớp tin cậy giả chồng lên nhau khiến thủ đoạn này hiệu quả. Lớp thứ nhất là kho ứng dụng chính thức: người dùng mặc định cho rằng đã lên App Store thì đã được kiểm duyệt an toàn, trong khi ứng dụng đổi hành vi từ xa sau khi được duyệt. Lớp thứ hai là vị trí đầu tiên trong kết quả tìm kiếm nhờ quảng cáo trả phí: vị trí cao nhất không phải bằng chứng chính chủ, nó chỉ là vị trí được mua. Lớp thứ ba là trang đăng nhập thật: người dùng kiểm tra địa chỉ, thấy đúng Facebook, nhập mật khẩu và mã 2FA một cách yên tâm — nhưng cửa sổ trình duyệt đó thuộc về ứng dụng giả, nên phiên tạo ra trong đó cũng nằm trong tay ứng dụng giả. Điểm kiểm tra duy nhất còn đứng vững là tên nhà phát hành: ứng dụng Meta thật do Meta Platforms, Inc. phát hành; logo, tên gọi và vị trí quảng cáo đều sao chép hoặc mua được, dòng nhà phát hành thì không.',
          'Với chủ Fanpage, chủ shop và người quản trị BM, thiệt hại nhân lên theo quyền mà tài khoản cá nhân đang nắm. Một phiên đăng nhập bị chiếm không chỉ đọc được tin nhắn cá nhân: nó có thể đổi quyền quản trị Trang, thêm người lạ vào BM, chạy quảng cáo bằng ngân sách của bạn, đổi thông tin thanh toán, hoặc dùng chính Fanpage uy tín của bạn để đăng nội dung lừa đảo tiếp theo. Đó cũng là lý do các ứng dụng giả trong đợt này mang tên gắn với nhà quảng cáo và quản lý doanh nghiệp: đối tượng nhắm tới không phải tài khoản trống, mà tài khoản đang giữ Trang, tài khoản quảng cáo và ngân sách. Khi rà soát sau sự cố, kiểm tra mỗi tài khoản cá nhân là chưa đủ; phải kiểm tra toàn bộ tài sản mà tài khoản đó chạm tới được.',
        ],
      },
      {
        heading: 'Nếu đã cài ứng dụng lạ hoặc đã đăng nhập Facebook trong ứng dụng: thứ tự xử lý',
        bullets: [
          'Xóa ngay ứng dụng đáng ngờ khỏi thiết bị, không mở lại và không bấm thêm liên kết nào từ ứng dụng đó. Lưu ý: Apple gỡ ứng dụng khỏi App Store không tự xóa bản đã cài trên điện thoại của bạn.',
          'Dùng một thiết bị đáng tin cậy khác, mở trực tiếp ứng dụng Facebook chính thức hoặc facebook.com, vào Trung tâm tài khoản, chọn Mật khẩu và bảo mật, vào mục Nơi bạn đăng nhập và đăng xuất các phiên hoạt động khác, đặc biệt là phiên không nhận diện được thiết bị, vị trí. Đây là bước cắt phiên đã bị lấy; bỏ qua bước này thì đổi mật khẩu vẫn có thể chưa đủ.',
          'Đổi mật khẩu Facebook ngay sau khi đăng xuất các phiên lạ, đồng thời kiểm tra email, số điện thoại liên kết trong Trung tâm tài khoản xem có bị thêm địa chỉ lạ hay không; rà soát cả Instagram, WhatsApp liên kết.',
          'Chủ Fanpage, BM kiểm tra thêm: danh sách người có quyền quản trị Trang và BM, tài khoản quảng cáo, phương thức thanh toán, chiến dịch đang chạy và lịch sử thay đổi gần đây. Gỡ ngay người, tài sản lạ; tạm dừng chiến dịch bất thường và liên hệ ngân hàng, nhà phát hành thẻ nếu thấy giao dịch quảng cáo không phải của mình.',
          'Nếu không còn truy cập được tài khoản, dùng trang khôi phục chính thức facebook.com/hacked và làm theo quy trình của Meta; không trả tiền cho dịch vụ hứa lấy lại tài khoản chắc chắn, không đưa mật khẩu, mã OTP cho người tự xưng hỗ trợ.',
          'Từ nay, trước khi cài bất kỳ ứng dụng mang tên Meta, Facebook, Muse, Ads Manager hay Business Suite: đọc dòng nhà phát hành ngay dưới tên ứng dụng, chỉ cài khi ghi Meta Platforms, Inc.; cảnh giác với kết quả đầu tiên có nhãn quảng cáo; không đăng nhập Facebook bên trong ứng dụng AI, công cụ quảng cáo của bên thứ ba khi chưa xác minh được nhà phát hành.',
          'Giới hạn quyền truy cập ở mức cần thiết khi thiết lập ứng dụng mới, tránh liên kết phương thức thanh toán hoặc ứng dụng ngân hàng với công cụ chưa được xác minh, và gỡ bỏ tác nhân AI có nguồn gốc không rõ ràng hoặc yêu cầu quyền vượt quá chức năng của nó.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Thông tin trong bài dựa trên CafeBiz ngày 24/12/2026 dẫn Malwarebytes và báo cáo của nhà nghiên cứu Hussein Saleh công bố ngày 17/12/2026; đây là phát hiện của nhà nghiên cứu bảo mật độc lập được báo chí dẫn lại, không phải thông cáo chính thức của Meta về đợt ứng dụng này, và các nguồn đã công bố không nêu số nạn nhân hay tổng thiệt hại, nên bài viết không bổ sung con số đó. Việc Apple đã gỡ 5 ứng dụng khỏi App Store cũng không đồng nghĩa phiên đăng nhập đã bị lấy trước đó tự hết hiệu lực, và không bảo đảm thủ đoạn tương tự không quay lại dưới tên ứng dụng khác — chính vì vậy bước đăng xuất các phiên lạ và kiểm tra nhà phát hành vẫn cần làm dù ứng dụng đã bị gỡ.',
          'Nếu tài khoản Facebook của bạn đã bị chiếm, Fanpage bị đổi quyền quản trị, BM hoặc tài khoản quảng cáo bị thêm người lạ, Crisis Shield kiểm tra miễn phí trước và chỉ xử lý qua kênh chính thức của Meta, không hứa lấy lại mọi tài khoản và không yêu cầu bạn đưa mật khẩu hay mã OTP qua tin nhắn. Trường hợp tiền quảng cáo đã bị trừ bất thường, hãy liên hệ ngân hàng, nhà phát hành thẻ song song với việc cắt phiên đăng nhập, vì phần giao dịch thuộc thẩm quyền của ngân hàng chứ không nằm trong tay bất kỳ dịch vụ khôi phục nào.',
        ],
      },
    ],
    related: ['ung-dung-meta-ads-manager-gia-mao-app-store-danh-cap-phien-dang-nhap', 'facebook-bi-hack-bat-xac-thuc-hai-yeu-to', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok'],
    serviceLink: { href: '/services/mat-quyen-bm-tai-khoan-quang-cao', label: 'Xem dịch vụ xử lý mất quyền BM, tài khoản quảng cáo' },
  },


  {
    slug: 'quang-cao-hack-zalo-doc-trom-tin-nhan-chong-thu-thap-anh-rieng-tu-tong-tien-da-nang',
    kind: 'tin-tuc',
    publishedAt: '2026-12-24T19:05:00+07:00',
    sourceLabel: 'VTV.vn đăng ngày 24/12/2026, dẫn khuyến cáo của Phòng An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao Công an thành phố Đà Nẵng về quảng cáo “hack Zalo”, “đọc trộm tin nhắn của chồng từ xa” thu thập thông tin, hình ảnh riêng tư rồi đe dọa phát tán để tống tiền',
    sourceUrl: 'https://vtv.vn/quang-cao-hack-zalo-de-lua-tien-thu-thap-thong-tin-rieng-tu-roi-tong-tien-100261223210703664.htm',
    title: 'Quảng cáo “hack Zalo”, “đọc trộm tin nhắn của chồng từ xa”: công an Đà Nẵng cảnh báo người thuê bị thu thập ảnh riêng tư rồi bị đe dọa phát tán để tống tiền',
    description: 'Ngày 24/12/2026, VTV.vn dẫn khuyến cáo của Phòng An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao Công an thành phố Đà Nẵng về các quảng cáo dịch vụ “hack Zalo”, “đọc trộm tin nhắn của chồng từ xa” trên mạng xã hội. Theo cảnh báo, đối tượng lợi dụng tâm lý nghi ngờ, ghen tuông, yêu cầu người liên hệ chuyển tiền đặt cọc, thanh toán phí dịch vụ, đồng thời dụ cung cấp thông tin cá nhân, hình ảnh riêng tư hoặc dữ liệu nhạy cảm; sau khi thu thập được, chúng đe dọa phát tán lên mạng xã hội hoặc gửi cho người thân, bạn bè để buộc nạn nhân chuyển tiền chuộc lại sự riêng tư. Bài ghi đúng cảnh báo đã công bố, tách riêng phân tích Crisis Shield về vì sao người thuê dịch vụ theo dõi trái phép tự biến mình thành nạn nhân tống tiền, và thứ tự xử lý nếu đã gửi ảnh riêng tư hoặc đang bị đe dọa.',
    excerpt: 'Người thuê tưởng mình đang mua quyền xem tin nhắn của người khác. Thứ đối tượng thật sự thu thập lại là tiền cọc, thông tin cá nhân và ảnh riêng tư của chính người thuê — rồi dùng chính những thứ đó để tống tiền ngược.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/quang-cao-hack-zalo-doc-trom-tin-nhan-chong-thu-thap-anh-rieng-tu-tong-tien-da-nang.svg',
    keywords: ['quảng cáo hack zalo đọc trộm tin nhắn chồng có lừa đảo không', 'thuê hack zalo bị đe dọa phát tán ảnh riêng tư tống tiền', 'bị tống tiền bằng ảnh riêng tư phải làm gì', 'dịch vụ theo dõi tin nhắn zalo trái phép công an đà nẵng cảnh báo', 'gỡ ảnh nhạy cảm bị đăng không đồng ý facebook tiktok'],
    tags: ['Lừa đảo', 'Quyền riêng tư', 'Gỡ bài', 'Bảo mật tài khoản'],
    intro: [
      'Ngày 24/12/2026, VTV.vn đăng cảnh báo về các quảng cáo dịch vụ “hack Zalo”, “đọc trộm tin nhắn của chồng từ xa” xuất hiện trên mạng xã hội, dẫn khuyến cáo của Phòng An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao Công an thành phố Đà Nẵng. Điểm cần chú ý trong cảnh báo này không chỉ là tiền cọc bị chiếm đoạt, mà là bước thứ hai: đối tượng dụ người thuê cung cấp thông tin cá nhân, hình ảnh riêng tư, dữ liệu nhạy cảm, rồi quay lại đe dọa phát tán chính những dữ liệu đó để tống tiền.',
      'Bài viết dưới đây ghi lại đúng nội dung cảnh báo đã công bố, rồi tách riêng phần phân tích của Crisis Shield: vì sao một người đi thuê dịch vụ theo dõi trái phép lại là nạn nhân lý tưởng cho tống tiền, vì sao chuyển tiền “chuộc lại sự riêng tư” thường không kết thúc vụ việc, và nếu đã gửi ảnh riêng tư hoặc đang bị đe dọa thì cần giữ chứng cứ, báo cáo gỡ và trình báo theo thứ tự nào.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố: từ quảng cáo “hack Zalo” đến đe dọa phát tán ảnh riêng tư',
        bullets: [
          'Theo VTV.vn ngày 24/12/2026, thời gian gần đây trên mạng xã hội xuất hiện tình trạng các đối tượng đăng quảng cáo dịch vụ “hack Zalo”, “đọc trộm tin nhắn của chồng từ xa”, lợi dụng tâm lý nghi ngờ, ghen tuông trong đời sống hôn nhân để lừa đảo, chiếm đoạt tài sản và thực hiện hành vi tống tiền.',
          'Thủ đoạn bắt đầu bằng quảng cáo khả năng xâm nhập trái phép tài khoản Zalo, theo dõi tin nhắn và hoạt động cá nhân của người khác. Khi có người liên hệ, đối tượng yêu cầu chuyển tiền đặt cọc, thanh toán phí dịch vụ, đồng thời dụ dỗ cung cấp thông tin cá nhân, hình ảnh riêng tư hoặc dữ liệu nhạy cảm.',
          'Sau khi thu thập được những thông tin này, đối tượng lập tức trở mặt, đe dọa phát tán lên mạng xã hội hoặc gửi cho người thân, bạn bè nhằm uy hiếp tinh thần, buộc nạn nhân chuyển tiền để chuộc lại sự riêng tư.',
          'Phòng An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao Công an thành phố Đà Nẵng khuyến cáo người dân tuyệt đối không tin tưởng, không thuê các dịch vụ bẻ khóa, theo dõi tài khoản trái phép trên mạng xã hội; việc sử dụng các dịch vụ này không chỉ tiềm ẩn nguy cơ bị lừa đảo, chiếm đoạt tài sản mà còn có thể dẫn đến những rủi ro pháp lý.',
          'Khuyến cáo chính thức: tuyệt đối không cung cấp mã OTP, mật khẩu, thông tin cá nhân, hình ảnh riêng tư cho người lạ; không chuyển tiền theo yêu cầu của các đối tượng có hành vi đe dọa, tống tiền; khi phát hiện dấu hiệu bị lừa đảo hoặc đe dọa phát tán thông tin cá nhân, cần bình tĩnh lưu giữ chứng cứ, không tiếp tục chuyển tiền và nhanh chóng trình báo cơ quan Công an để được hướng dẫn, hỗ trợ xử lý.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: người thuê tự trao cho kẻ gian cả tiền lẫn đòn bẩy',
        paragraphs: [
          'Khác với lừa đảo giả mạo ngân hàng hay cơ quan nhà nước, ở thủ đoạn này nạn nhân chủ động tìm đến đối tượng và thường muốn giấu việc mình đã liên hệ. Crisis Shield phân tích: chính sự muốn giấu đó là đòn bẩy tống tiền. Đối tượng không cần chứng minh mình hack được Zalo của ai; chúng chỉ cần nắm được thông tin cá nhân, hình ảnh riêng tư và bằng chứng nạn nhân từng thuê dịch vụ theo dõi trái phép, rồi đe dọa gửi cho người thân, bạn bè. Nỗi sợ bị lộ chuyện thuê người theo dõi bạn đời khiến nạn nhân dễ chuyển tiền hơn cả nỗi sợ mất số tiền cọc ban đầu.',
          'Bước dụ cung cấp “thông tin cá nhân, hình ảnh riêng tư hoặc dữ liệu nhạy cảm” thường được ngụy trang thành bước xác minh, chứng minh danh tính hoặc điều kiện để bắt đầu dịch vụ. Nhưng một dịch vụ xâm nhập trái phép tài khoản người khác không có quy trình xác minh hợp lệ nào để người thuê phải gửi ảnh riêng tư của chính mình. Khi ảnh đã gửi đi, người thuê không còn kiểm soát được bản sao: đối tượng có thể lưu, gửi lại, đăng lên hoặc dùng làm bằng chứng đe dọa nhiều lần. Chuyển tiền một lần không xóa được dữ liệu trong tay đối tượng, và cũng không tạo ra cam kết nào có thể kiểm chứng là chúng sẽ dừng lại.',
          'Một điểm nữa cần nói thẳng: thuê dịch vụ bẻ khóa, theo dõi tài khoản trái phép có thể kéo theo rủi ro pháp lý cho chính người thuê, đúng như khuyến cáo của Công an thành phố Đà Nẵng đã nêu. Điều đó không có nghĩa nạn nhân bị tống tiền phải im lặng chịu đựng. Hành vi đe dọa phát tán thông tin, hình ảnh riêng tư để buộc chuyển tiền là hành vi cần được trình báo, và cơ quan công an là nơi xác định trách nhiệm của từng bên trên chứng cứ thật. Im lặng và chuyển tiền chỉ giữ cho đối tượng còn nguyên dữ liệu để đòi tiếp, đồng thời làm mất dấu vết giao dịch, tài khoản nhận tiền theo thời gian.',
        ],
      },
      {
        heading: 'Nếu đã liên hệ, đã gửi ảnh hoặc đang bị đe dọa: thứ tự việc cần làm',
        bullets: [
          'Dừng chuyển tiền ngay, kể cả khi đối tượng hứa “xóa hết ảnh”, “không gửi cho người thân” sau lần chuyển này. Không có cách kiểm chứng việc xóa, và mỗi lần chuyển tiền đều cho đối tượng biết đe dọa có tác dụng.',
          'Lưu giữ chứng cứ trước khi chặn liên lạc: chụp và quay màn hình quảng cáo, tin nhắn yêu cầu cọc, yêu cầu gửi ảnh, lời đe dọa, tên tài khoản, số điện thoại, đường link, số tài khoản nhận tiền và chứng từ chuyển khoản. Lưu file gốc, không chỉnh sửa, không xóa đoạn hội thoại vì xấu hổ.',
          'Không gửi thêm bất kỳ ảnh, video, giấy tờ hay mã OTP nào để “xác minh” hay “chuộc lại” dữ liệu. Mọi yêu cầu gửi thêm đều làm tăng số bản sao ngoài kiểm soát.',
          'Trình báo cơ quan công an nơi gần nhất kèm toàn bộ chứng cứ đã lưu, đúng khuyến cáo của Công an thành phố Đà Nẵng. Nếu đã chuyển tiền, liên hệ thêm ngân hàng của mình để đề nghị hỗ trợ tra soát giao dịch.',
          'Nếu ảnh, video riêng tư đã bị đăng lên Facebook, TikTok, Instagram hoặc bị gửi cho người khác: báo cáo gỡ theo đúng mục nội dung riêng tư, nhạy cảm không đồng thuận trên từng nền tảng, kèm đường link bài đăng; đồng thời cân nhắc công cụ chặn bản sao lan truyền như StopNCII.org đối với ảnh, video nhạy cảm của người trưởng thành, theo hướng dẫn chi tiết trong bài liên quan của Crisis Shield.',
          'Đổi mật khẩu và bật xác thực hai yếu tố cho Zalo, Facebook, email nếu đã từng cung cấp mật khẩu, mã OTP hoặc bấm link, cài tệp do đối tượng gửi; kiểm tra các phiên đăng nhập lạ và thu hồi quyền truy cập không nhận diện được.',
          'Báo cáo tài khoản, bài quảng cáo “hack Zalo”, “đọc trộm tin nhắn” trên nền tảng theo mục lừa đảo, xâm phạm quyền riêng tư, kèm ảnh chụp quảng cáo và tin nhắn đe dọa, để nền tảng gỡ tài khoản trước khi có thêm người thuê bị thu thập dữ liệu.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo được VTV.vn đăng ngày 24/12/2026 là khuyến cáo phòng ngừa của Phòng An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao Công an thành phố Đà Nẵng; nguồn đã công bố không nêu số nạn nhân, tổng số tiền thiệt hại, danh tính đối tượng hay danh sách tài khoản quảng cáo cụ thể, và bài viết không bổ sung các con số đó. Cảnh báo cũng không khẳng định mọi công cụ quản lý thiết bị hợp lệ đều là lừa đảo; ranh giới nằm ở việc xâm nhập, theo dõi tài khoản của người khác không có sự đồng ý và việc thu thập dữ liệu riêng tư của người thuê để đe dọa.',
          'Nếu ảnh, video riêng tư của bạn đã bị đăng không đồng ý, bị dùng để lập vi bằng bóc phốt, hoặc thương hiệu, cá nhân của bạn bị giả mạo, bôi nhọ trên Facebook, TikTok, YouTube, Google, Crisis Shield kiểm tra miễn phí trước, báo giá công khai theo gói gỡ bài đã công bố và chỉ làm qua kênh báo cáo, kháng nghị chính thức của nền tảng, không hứa gỡ mọi nội dung và không thay cơ quan công an xử lý phần tống tiền, chiếm đoạt tài sản. Trường hợp đang bị đe dọa trực tiếp, việc trình báo công an và giữ chứng cứ vẫn là bước đi trước mọi dịch vụ gỡ bài.',
        ],
      },
    ],
    related: ['bi-dang-anh-nhay-cam-rieng-tu-khong-dong-y-go-khan-cap-facebook-tiktok', 'dich-vu-hack-zalo-facebook-phan-mem-nghe-len-lua-dao-lo-du-lieu', 'dau-hieu-lua-dao-dich-vu-lay-lai-tai-khoan-facebook'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ gỡ bài, xử lý nội dung bôi nhọ, xâm phạm riêng tư' },
  },


  {
    slug: 'doi-tien-moi-tien-le-nguyen-coc-facebook-zalo-tiktok-cong-an-dong-nai-canh-bao',
    kind: 'tin-tuc',
    publishedAt: '2026-12-24T14:05:00+07:00',
    sourceLabel: 'Báo Đầu tư đăng lại cảnh báo của Công an TP. Đồng Nai, từ Công an phường Trảng Bom, về dịch vụ đổi tiền mới, tiền lẻ nguyên cọc, nguyên seri trên Facebook, Zalo, TikTok',
    sourceUrl: 'https://baodautu.vn/dong-nai-canh-bao-moi-chao-dich-vu-doi-tien-moi-tien-le-nguyen-coc-nguyen-seri-de-lua-dao-d763600.html',
    title: '“Đổi tiền mới, tiền lẻ nguyên cọc, nguyên seri” trên Facebook, Zalo, TikTok: công an Đồng Nai cảnh báo cọc 20–50%, tiền giả và link ngân hàng giả xin OTP',
    description: 'Công an TP. Đồng Nai, từ Công an phường Trảng Bom, cảnh báo các tài khoản trên Facebook, Zalo, TikTok quảng cáo đổi tiền mới, tiền lẻ nguyên cọc, nguyên seri với phí rẻ, nói là đổi trực tiếp từ ngân hàng. Theo cảnh báo được Báo Đầu tư đăng lại, người mua thường bị yêu cầu chuyển trước 20% đến 50% tiền đặt cọc hoặc toàn bộ tiền đổi kèm phí vào tài khoản cá nhân để giữ tiền, lên đơn, rồi bị chặn liên lạc; giao dịch trực tiếp hoặc gửi chuyển phát thì bị từ chối kiểm tra, nhận phải tiền giả, tiền âm phủ, giấy vụn hoặc cọc chỉ có vài tờ thật ở hai mặt ngoài; nguy hiểm hơn là đường link giả mạo ngân hàng, đơn vị vận chuyển yêu cầu đăng nhập và cung cấp mã OTP để chiếm tài khoản, rút tiền. Bài ghi đúng cảnh báo đã công bố, tách riêng phân tích Crisis Shield về vì sao nhu cầu tiền lì xì dịp Tết làm người mua tự bỏ qua bước kiểm chứng, và việc cần làm nếu đã chuyển cọc hoặc đã nhập OTP.',
    excerpt: 'Ba cái bẫy trong một quảng cáo: chuyển cọc vào tài khoản cá nhân rồi bị chặn, nhận cọc tiền không được kiểm tra, và link giả ngân hàng xin OTP. Nhu cầu tiền mới dịp Tết không làm giao dịch này thành hợp lệ.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/doi-tien-moi-tien-le-nguyen-coc-facebook-zalo-tiktok-cong-an-dong-nai-canh-bao.svg',
    keywords: ['đổi tiền mới tiền lẻ trên facebook có lừa đảo không', 'đổi tiền nguyên cọc nguyên seri đặt cọc 20 50 phần trăm', 'link ngân hàng giả xin otp đổi tiền tết', 'mua tiền lẻ lì xì trên zalo tiktok bị lừa', 'báo cáo tài khoản giả mạo ngân hàng facebook'],
    tags: ['Lừa đảo', 'Giả mạo thương hiệu', 'Bị hack', 'Bảo mật tài khoản'],
    intro: [
      'Cuối năm, nhu cầu đổi tiền mới, tiền lẻ để mừng tuổi, lì xì tăng cao, và đó là lúc các quảng cáo “đổi tiền mới, tiền lẻ nguyên cọc, nguyên seri” xuất hiện dày trên Facebook, Zalo, TikTok với lời mời phí rẻ, đổi trực tiếp từ ngân hàng. Công an TP. Đồng Nai vừa phát cảnh báo từ Công an phường Trảng Bom về thủ đoạn này, được Báo Đầu tư đăng lại: phía sau quảng cáo không phải một dịch vụ đổi tiền, mà là ba cách chiếm đoạt khác nhau tùy người mua đi theo nhánh nào.',
      'Bài viết dưới đây ghi lại đúng nội dung cảnh báo đã công bố, gồm mức cọc 20% đến 50%, cách giấu tiền giả trong cọc và đường link giả mạo ngân hàng xin mã OTP, rồi tách riêng phần phân tích của Crisis Shield: vì sao một giao dịch ai cũng biết là “không chính thức” vẫn khiến người mua tự chuyển tiền trước, và nếu đã chuyển cọc hoặc đã nhập OTP thì thứ tự xử lý nào còn cứu được phần nào.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố: ba nhánh của cùng một quảng cáo đổi tiền',
        bullets: [
          'Theo cảnh báo của Công an TP. Đồng Nai từ Công an phường Trảng Bom, các đối tượng lợi dụng dịp cuối năm và cận Tết Nguyên đán, khi nhu cầu đổi tiền mới, tiền lẻ tăng cao, để đẩy mạnh quảng cáo dịch vụ “đổi tiền mới, tiền lẻ nguyên cọc, nguyên seri” trên Facebook, Zalo, TikTok với lời mời chào phí rẻ, đổi trực tiếp từ ngân hàng nhằm chiếm đoạt tài sản.',
          'Nhánh thứ nhất là đặt cọc: người mua thường bị yêu cầu chuyển trước 20% đến 50% tiền đặt cọc, hoặc toàn bộ tiền đổi kèm phí dịch vụ, vào tài khoản cá nhân để “giữ tiền”, “lên đơn”, sau đó đối tượng chặn liên lạc và chiếm đoạt số tiền đã chuyển.',
          'Nhánh thứ hai là giao hàng không cho kiểm tra: trong trường hợp giao dịch trực tiếp hoặc gửi chuyển phát, kẻ gian từ chối cho kiểm tra hàng trước, khiến người mua nhận phải tiền giả, tiền âm phủ, giấy vụn, hoặc cọc tiền chỉ có vài tờ tiền thật ở hai mặt ngoài.',
          'Nhánh thứ ba nguy hiểm nhất là chiếm tài khoản: đối tượng gửi đường link giả mạo ngân hàng, đơn vị vận chuyển, yêu cầu nạn nhân đăng nhập và cung cấp mã OTP để đánh cắp thông tin, chiếm quyền kiểm soát tài khoản và rút sạch tiền.',
          'Về pháp lý, cơ quan công an dẫn Điều 12 và Điều 13 Thông tư 25/2013/TT-NHNN ngày 02/12/2013 của Ngân hàng Nhà nước Việt Nam: chỉ Ngân hàng Nhà nước chi nhánh tỉnh, thành phố trực thuộc Trung ương, Sở Giao dịch Ngân hàng Nhà nước, tổ chức tín dụng, chi nhánh ngân hàng nước ngoài và Kho bạc Nhà nước mới được phép thu, đổi tiền không đủ tiêu chuẩn lưu thông; mọi hoạt động đổi tiền có thu phí của tổ chức, cá nhân khác đều trái quy định. Việc đổi tiền không đúng quy định bị phạt tiền từ 20.000.000 đồng đến 40.000.000 đồng đối với cá nhân và gấp hai lần đối với tổ chức, theo cảnh báo; người dân vô tình nhận và đưa tiền giả vào lưu thông cũng có thể đối mặt hậu quả pháp lý nghiêm trọng.',
          'Khuyến cáo chính thức: tuyệt đối không đổi tiền mới, tiền lẻ qua mạng xã hội hoặc các cá nhân, tổ chức không có chức năng kinh doanh tiền tệ; không chuyển tiền đặt cọc cho người lạ; bảo mật tuyệt đối thông tin cá nhân, mật khẩu ngân hàng, mã OTP; khi có nhu cầu đổi tiền mặt nên đến trực tiếp các ngân hàng thương mại, chi nhánh tổ chức tín dụng hợp pháp; khi phát hiện tài khoản, hội nhóm nghi vấn lừa đảo hoặc gặp sự cố, lưu giữ đầy đủ chứng cứ như tin nhắn, số tài khoản, số điện thoại liên hệ và báo ngay cho cơ quan công an nơi gần nhất.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: vì sao người mua tự bỏ bước kiểm chứng',
        paragraphs: [
          'Điểm khác của thủ đoạn này so với lừa đảo giả mạo thông thường là người mua biết trước giao dịch không đi qua ngân hàng. Quảng cáo nói “đổi trực tiếp từ ngân hàng” nhưng tài khoản nhận cọc là tài khoản cá nhân, hàng gửi qua chuyển phát không cho kiểm tra, và người mua vẫn chấp nhận vì nhu cầu rất cụ thể: tiền mới, nguyên cọc, nguyên seri để lì xì, đi lễ, mừng tuổi, đúng mệnh giá mong muốn, trong khi đến ngân hàng thì chưa chắc đổi được đúng loại tiền đó. Crisis Shield phân tích: khi nhu cầu không được kênh chính thức đáp ứng trọn vẹn, người mua tự hạ tiêu chuẩn kiểm chứng xuống, và kẻ gian chỉ cần đáp ứng đúng phần nhu cầu đó trên quảng cáo, không cần chứng minh mình là ai.',
          'Ba nhánh trong cảnh báo tương ứng với ba mức thiệt hại tăng dần, và mức nặng nhất không nằm ở số tiền đổi. Mất cọc 20% đến 50% là thiệt hại nhìn thấy ngay. Nhận cọc tiền giả, tiền âm phủ còn kéo theo rủi ro pháp lý nếu vô tình đưa vào lưu thông, đúng như cảnh báo đã nêu. Nhưng nhánh link giả ngân hàng xin OTP mới là nhánh có thể lấy đi toàn bộ số dư, vì OTP là chìa khóa xác nhận giao dịch: một khi đã nhập OTP vào trang giả, kẻ gian không còn cần biết bạn muốn đổi bao nhiêu tiền nữa. Thứ tự nguy hiểm này ngược với cảm giác của người mua, vì bước “xác nhận qua link ngân hàng, đơn vị vận chuyển” thường được hiểu là bước an toàn, chính quy nhất trong cả giao dịch.',
          'Một điểm nữa cần nói thẳng: vì hoạt động đổi tiền có thu phí ngoài các tổ chức được phép là trái quy định theo cảnh báo của cơ quan công an, người mua bị lừa trong giao dịch này thường ngại trình báo, sợ mình cũng sai. Sự ngại ngần đó chính là khoảng trống kẻ gian dựa vào để chặn liên lạc và tiếp tục quảng cáo với người khác. Trình báo việc bị chiếm đoạt, kèm chứng cứ tin nhắn, số tài khoản nhận tiền, không đồng nghĩa tự nhận mọi hệ quả pháp lý; cơ quan công an là nơi xác định trách nhiệm của từng bên. Im lặng thì chắc chắn mất tiền và tài khoản quảng cáo vẫn còn nguyên để lừa tiếp.',
        ],
      },
      {
        heading: 'Nhận diện và việc cần làm, theo đúng thứ tự thiệt hại',
        bullets: [
          'Dừng ngay nếu quảng cáo đổi tiền yêu cầu chuyển cọc vào tài khoản cá nhân, hứa nguyên cọc nguyên seri với phí rẻ bất thường, hoặc nói đổi trực tiếp từ ngân hàng nhưng không có địa chỉ giao dịch tại ngân hàng nào để kiểm chứng.',
          'Không bấm đường link “ngân hàng”, “đơn vị vận chuyển” được gửi qua tin nhắn để xác nhận đơn, thanh toán phí hay nhận tiền; ngân hàng không yêu cầu nhập mật khẩu và mã OTP qua link gửi từ tài khoản mạng xã hội. Cần kiểm tra giao dịch thì mở ứng dụng ngân hàng chính thức hoặc gọi số tổng đài in trên thẻ.',
          'Nếu đã nhập mật khẩu, mã OTP vào link lạ: gọi ngay tổng đài ngân hàng để khóa giao dịch trực tuyến, đổi mật khẩu từ thiết bị sạch, kiểm tra lịch sử giao dịch và các thiết bị, phiên đăng nhập lạ; việc này tính bằng phút, làm trước mọi việc khác.',
          'Nếu đã chuyển cọc: lưu toàn bộ tin nhắn, đường link quảng cáo, tên tài khoản, số điện thoại, số tài khoản nhận tiền, chứng từ chuyển khoản; liên hệ ngân hàng của mình đề nghị hỗ trợ tra soát, đồng thời trình báo cơ quan công an nơi gần nhất. Không chuyển thêm bất kỳ khoản “phí giải phóng”, “phí xác minh” nào để được hoàn cọc.',
          'Nếu đã nhận cọc tiền nghi giả: không tiêu, không đưa vào lưu thông, không tự xử lý bằng cách đổi lại cho người khác; giữ nguyên hiện trạng, chụp lại bao bì, vận đơn, tin nhắn và mang tới ngân hàng hoặc cơ quan công an để kiểm tra, trình báo.',
          'Báo cáo tài khoản, bài quảng cáo đổi tiền giả mạo ngân hàng trên Facebook, Zalo, TikTok theo đúng mục giả mạo, lừa đảo, kèm ảnh chụp quảng cáo và tin nhắn yêu cầu cọc, OTP; báo cáo sớm giúp nền tảng gỡ tài khoản trước khi có thêm người chuyển tiền dịp giáp Tết.',
          'Có nhu cầu tiền mới, tiền lẻ thật: đến trực tiếp ngân hàng thương mại, chi nhánh tổ chức tín dụng hợp pháp như khuyến cáo của cơ quan công an, chấp nhận mệnh giá và số lượng ngân hàng có thể đáp ứng, thay vì trả phí cho một tài khoản mạng xã hội không kiểm chứng được.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo của Công an TP. Đồng Nai là cảnh báo phòng ngừa về một thủ đoạn đang được đẩy mạnh dịp cuối năm; nguồn đã công bố không nêu số nạn nhân, tổng số tiền thiệt hại, danh tính đối tượng hay danh sách tài khoản, hội nhóm cụ thể, và bài viết không bổ sung các con số đó. Mức phạt 20.000.000 đến 40.000.000 đồng và căn cứ Thông tư 25/2013/TT-NHNN được ghi lại đúng như cảnh báo dẫn; trường hợp cụ thể của từng người, gồm việc đã chuyển cọc, đã nhận tiền nghi giả hay đã nhập OTP, cần cơ quan công an và ngân hàng xác định trên chứng cứ thật, không kết luận thay qua một bài viết.',
          'Nếu tài khoản Facebook, Zalo của bạn bị chiếm quyền sau khi bấm link giả, Fanpage bị dùng để chạy quảng cáo lừa đảo, hoặc thương hiệu, ngân hàng, doanh nghiệp của bạn bị giả mạo để bán hàng, đổi tiền, kêu gọi chuyển khoản, chi phí đánh giá hồ sơ của Crisis Shield được báo riêng qua tin nhắn sau khi xem thông báo của nền tảng, chứng cứ giả mạo và kênh báo cáo chính thức còn dùng được, rõ ràng trước khi bắt đầu. Crisis Shield chỉ làm việc qua kênh báo cáo, kháng nghị chính thức của nền tảng, không hứa gỡ mọi nội dung và không thay cơ quan công an xử lý phần chiếm đoạt tài sản.',
        ],
      },
    ],
    related: ['tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'dau-hieu-lua-dao-dich-vu-lay-lai-tai-khoan-facebook', 'facebook-bi-hack-nhan-tin-vay-tien-ban-be'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, chiếm quyền' },
  },

  {
    slug: 'bi-dang-anh-nhay-cam-rieng-tu-khong-dong-y-go-khan-cap-facebook-tiktok',
    kind: 'huong-dan',
    publishedAt: '2026-12-24T09:52:00+07:00',
    title: 'Bị đăng ảnh nhạy cảm, ảnh riêng tư không đồng ý trên Facebook, TikTok: cách gỡ khẩn cấp và chặn lan truyền',
    description: 'Ảnh, video riêng tư hoặc nhạy cảm bị đăng không đồng ý trên Facebook, TikTok, Instagram: cách báo cáo đúng cửa để gỡ nhanh, chặn bản sao lan truyền miễn phí qua StopNCII.org, giữ bằng chứng khi bị đe dọa tống tiền và giới hạn thật của từng đường.',
    excerpt: 'Đây là ca gỡ được rõ nhất trong mọi loại nội dung: nền tảng cấm đăng ảnh riêng tư, nhạy cảm không đồng thuận. Việc cần làm trong giờ đầu là báo cáo đúng cửa và chặn bản sao, không phải nhắn tin van xin người đăng.',
    category: 'Bảo vệ danh tiếng',
    readTime: '7 phút',
    image: '/article-images/bi-dang-anh-nhay-cam-rieng-tu-khong-dong-y-go-khan-cap-facebook-tiktok.svg',
    keywords: ['bị đăng ảnh nhạy cảm không đồng ý phải làm gì', 'gỡ ảnh riêng tư trên facebook', 'xóa video nhạy cảm tiktok không đồng thuận', 'stopncii chặn ảnh nhạy cảm lan truyền', 'bị đe dọa tung ảnh riêng tư tống tiền'],
    tags: ['Gỡ bài', 'Quyền riêng tư', 'Facebook', 'TikTok'],
    intro: [
      'Bị người khác đăng ảnh, video riêng tư hoặc nhạy cảm mà không có sự đồng ý của bạn là tình huống cần xử lý theo giờ, không theo ngày: mỗi lượt chia sẻ, tải xuống đều làm việc thu hồi khó hơn. Tin tốt là đây thuộc nhóm vi phạm rõ nhất trong chính sách của Meta, TikTok và YouTube, nên hồ sơ báo cáo đúng cửa thường được xử lý nhanh hơn hẳn các ca vu khống, bóc phốt thông thường.',
      'Bài này hướng dẫn ba việc song song: báo cáo gỡ trên từng nền tảng, chặn bản sao lan truyền sang nền tảng khác bằng công cụ miễn phí, và giữ bằng chứng nếu kèm theo đe dọa, tống tiền. Không cần trả tiền cho người đăng, không cần thuê báo cáo hàng loạt.',
    ],
    sections: [
      {
        heading: 'Giờ đầu tiên: giữ bằng chứng nhưng đừng phát tán thêm',
        bullets: [
          'Chụp màn hình và quay màn hình bài đăng kèm tên tài khoản, đường link, thời gian đăng, số lượt chia sẻ. Lưu file gốc, không chỉnh sửa.',
          'Lưu toàn bộ tin nhắn đe dọa, đòi tiền, hẹn gặp kèm điều kiện gỡ bài. Đây là bằng chứng cho cả nền tảng lẫn cơ quan chức năng.',
          'Không gửi ảnh, video đó cho thêm người khác để nhờ xem giúp, kể cả trong nhóm kín: mỗi lần gửi là thêm một bản sao ngoài kiểm soát.',
          'Không chuyển tiền cho người đe dọa tung ảnh. Trả tiền hiếm khi kết thúc vụ việc, thường chỉ mở đầu cho lần đòi tiếp theo, và bạn mất luôn căn cứ xử lý nếu chưa lưu chứng cứ.',
        ],
      },
      {
        heading: 'Báo cáo gỡ trên Facebook, Instagram, TikTok, YouTube',
        bullets: [
          'Facebook, Instagram: mở bài đăng, chọn Báo cáo, chọn mục liên quan ảnh khỏa thân, hoạt động tình dục hoặc quyền riêng tư tùy giao diện hiển thị. Meta cấm chia sẻ ảnh, video thân mật của người khác khi không có đồng thuận và có form riêng cho nội dung riêng tư bị đăng không phép.',
          'TikTok: nhấn giữ video hoặc chọn Chia sẻ rồi Báo cáo, chọn mục an toàn, quấy rối hoặc nội dung nhạy cảm không đồng thuận. Ghi rõ trong mô tả: bạn là người trong video và không đồng ý đăng.',
          'YouTube: báo cáo video theo chính sách quyền riêng tư, kèm thời điểm xuất hiện hình ảnh của bạn trong video để đội duyệt tìm đúng đoạn.',
          'Bài đã bị gỡ nhưng bản sao xuất hiện lại ở tài khoản khác: báo cáo từng link mới, dẫn kèm mã hồ sơ hoặc thông báo gỡ của lần trước để nền tảng thấy đây là nội dung tái đăng.',
        ],
      },
      {
        heading: 'Chặn lan truyền miễn phí qua StopNCII.org',
        paragraphs: [
          'StopNCII.org là công cụ miễn phí do tổ chức SWGfL vận hành cùng các nền tảng lớn như Facebook, Instagram, TikTok. Bạn tạo dấu vân tay số (hash) của ảnh, video ngay trên thiết bị của mình; ảnh gốc không bị tải lên máy chủ. Các nền tảng tham gia dùng dấu vân tay đó để phát hiện và chặn bản sao khi có người cố đăng.',
          'Công cụ này hiệu quả nhất khi dùng sớm, kể cả khi ảnh mới bị đe dọa tung chứ chưa xuất hiện công khai. Giới hạn thật: chỉ chặn được trên các nền tảng tham gia chương trình, không xóa được file đã nằm trong máy người khác, và không thay thế báo cáo gỡ từng bài đang hiển thị.',
        ],
      },
      {
        heading: 'Khi kèm đe dọa, tống tiền hoặc người đăng là người quen',
        bullets: [
          'Đe dọa tung ảnh để đòi tiền, ép quan hệ, ép quay lại: lưu chứng cứ rồi trình báo cơ quan công an nơi cư trú. Đây là hành vi có dấu hiệu cưỡng đoạt tài sản, không còn là tranh chấp riêng tư thông thường.',
          'Người đăng là người yêu cũ, bạn bè, đồng nghiệp: vẫn đi đường báo cáo nền tảng trước. Nhắn tin yêu cầu gỡ chỉ nên làm sau khi đã giữ bằng chứng, bằng văn bản ngắn gọn, không tranh cãi dài.',
          'Ảnh của người dưới 18 tuổi: báo cáo ngay theo mục an toàn trẻ em của nền tảng và trình báo cơ quan chức năng; các nền tảng xử lý nhóm này ở mức ưu tiên cao nhất.',
          'Pháp luật Việt Nam bảo vệ bí mật đời tư, danh dự, nhân phẩm; đăng tải hình ảnh riêng tư của người khác không đồng ý có thể bị xử phạt hành chính, buộc gỡ bỏ, trường hợp nghiêm trọng bị xem xét trách nhiệm hình sự. Vụ việc cụ thể nên có tư vấn pháp lý riêng.',
        ],
      },
      {
        heading: 'Giá dịch vụ hỗ trợ gỡ ảnh riêng tư của Crisis Shield',
        paragraphs: [
          'Kiểm tra và phân loại ca: miễn phí. Gửi link bài qua Zalo 0877852153, Crisis Shield xác nhận đường gỡ, thời gian dự kiến và giá trước khi bạn quyết định. Bạn không phải gửi ảnh nhạy cảm gốc cho Crisis Shield; chỉ cần link bài đăng và thông tin chứng minh bạn là người bị ảnh hưởng khi nền tảng yêu cầu.',
          'Gỡ một bài Facebook hoặc TikTok thuộc nhóm này: 1.990.000đ; video YouTube: 2.490.000–3.490.000đ tùy độ phức tạp; gỡ kết quả tìm kiếm Google dẫn tới nội dung: 1.490.000đ/URL. Từ bài thứ hai cùng vụ giảm 30%.',
          'Điều kiện: cọc 50% khi nhận ca, 50% còn lại chỉ thu khi bài đã gỡ và bạn xác nhận. Không gỡ được trong 30 ngày: hoàn cọc 100%. Hồ sơ nộp trong 24 giờ kể từ khi đủ thông tin, cập nhật mỗi 48 giờ. Crisis Shield chỉ đi đường báo cáo chính thức, không hack tài khoản người đăng, không báo cáo spam.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Ảnh đã bị tải xuống và gửi qua Zalo, Messenger thì sao? Nội dung trong tin nhắn riêng tư vẫn báo cáo được trong ứng dụng; đồng thời dùng StopNCII.org để chặn đăng công khai lại trên các nền tảng tham gia.',
          'Người đăng dùng tài khoản ảo, không biết là ai, có gỡ được không? Được. Báo cáo gỡ xét nội dung vi phạm, không cần biết danh tính người đăng. Danh tính chỉ cần khi bạn muốn xử lý pháp lý tiếp.',
          'Bao lâu thì gỡ xong? Ca ảnh riêng tư không đồng thuận thuộc nhóm khẩn, căn cứ rõ, thường xử lý trong 30 phút đến vài giờ; ca khó, phải kháng nghị mất vài ngày. Thời gian cuối cùng do nền tảng quyết định; Crisis Shield cam kết hồ sơ nộp đúng cửa và hoàn cọc 100% nếu không gỡ được trong 30 ngày.',
        ],
      },
    ],
    related: ['go-bai-boc-phot-sai-su-that-facebook', 'bi-lo-so-dien-thoai-cccd-tren-mang-xa-hoi-phai-lam-gi', 'go-video-tiktok-youtube-dang-hinh-anh-khong-xin-phep', 'bi-boc-phot-xuyen-tac-giu-bang-chung'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ gỡ bài, gỡ ảnh riêng tư đăng không đồng ý' },
  },

  {
    slug: 'xoa-thong-tin-ca-nhan-khoi-ket-qua-tim-kiem-google-so-dien-thoai-cccd',
    kind: 'huong-dan',
    publishedAt: '2026-12-24T09:56:00+07:00',
    title: 'Cách xóa số điện thoại, CCCD, địa chỉ khỏi kết quả tìm kiếm Google',
    description: 'Thông tin cá nhân như số điện thoại, số CCCD, địa chỉ nhà, tài khoản ngân hàng xuất hiện khi tìm tên trên Google: phân biệt gỡ kết quả tìm kiếm với xóa trang gốc, điều kiện Google chấp nhận, cách nộp yêu cầu và giới hạn thật.',
    excerpt: 'Google không phải nơi đăng thông tin của bạn, Google chỉ lập chỉ mục trang của người khác. Muốn sạch hẳn phải xử lý hai lớp: gỡ kết quả tìm kiếm và gỡ nội dung ở trang gốc.',
    category: 'Bảo vệ danh tiếng',
    readTime: '7 phút',
    image: '/article-images/xoa-thong-tin-ca-nhan-khoi-ket-qua-tim-kiem-google-so-dien-thoai-cccd.svg',
    keywords: ['xóa thông tin cá nhân khỏi google', 'gỡ số điện thoại khỏi kết quả tìm kiếm google', 'xóa cccd trên google', 'yêu cầu google gỡ thông tin cá nhân', 'dịch vụ gỡ kết quả google giá'],
    tags: ['Gỡ bài', 'Google', 'Quyền riêng tư'],
    intro: [
      'Tìm tên mình trên Google thấy hiện số điện thoại, số CCCD, địa chỉ nhà, ảnh giấy tờ từ một trang web lạ, một diễn đàn cũ hoặc bài đăng mạng xã hội: đây là tình huống ngày càng phổ biến và là cửa ngõ cho lừa đảo, quấy rối, giả danh vay tiền. Nhiều người gửi yêu cầu cho Google rồi thất vọng vì bị từ chối, hoặc gỡ được kết quả nhưng vài tuần sau thông tin lại hiện ở trang khác.',
      'Nguyên nhân nằm ở chỗ chưa phân biệt hai lớp: kết quả tìm kiếm của Google và trang gốc chứa thông tin. Bài này hướng dẫn xử lý cả hai lớp theo đúng điều kiện Google công bố, nói rõ ca nào Google gỡ, ca nào không.',
    ],
    sections: [
      {
        heading: 'Hiểu đúng: gỡ kết quả tìm kiếm khác xóa trang gốc',
        bullets: [
          'Gỡ kết quả tìm kiếm: Google ngừng hiển thị đường link đó khi tìm theo tên hoặc từ khóa liên quan. Trang gốc vẫn tồn tại, ai có link trực tiếp vẫn mở được.',
          'Xóa trang gốc: chủ trang web, diễn đàn, nền tảng mạng xã hội gỡ nội dung. Khi trang gốc mất, kết quả Google tự biến mất sau khi Google quét lại.',
          'Làm bền vững là làm cả hai: nộp yêu cầu Google để cắt hiển thị nhanh, đồng thời khiếu nại trang gốc để xóa tận nơi chứa thông tin.',
          'Ảnh chụp màn hình kết quả tìm kiếm, đường link trang gốc và vị trí thông tin xuất hiện là bộ hồ sơ cần giữ ngay từ đầu cho cả hai lớp.',
        ],
      },
      {
        heading: 'Thông tin nào Google chấp nhận gỡ',
        bullets: [
          'Nhóm gỡ rõ: số điện thoại, địa chỉ email cá nhân, địa chỉ nhà, số CCCD, hộ chiếu, giấy phép lái xe, tài khoản ngân hàng, thẻ tín dụng, thông tin y tế, chữ ký, ảnh giấy tờ tùy thân.',
          'Ảnh, video riêng tư hoặc nhạy cảm đăng không đồng thuận và nội dung khiêu dâm giả mạo bằng AI (deepfake) cũng có cửa yêu cầu riêng của Google.',
          'Nhóm thường bị từ chối: thông tin bạn tự công khai trên trang của chính mình, thông tin thuộc hồ sơ công khai của cơ quan nhà nước, nội dung báo chí, thông tin doanh nghiệp công khai như số hotline, địa chỉ cửa hàng.',
          'Đánh giá xấu, bài viết tiêu cực nhưng không chứa thông tin cá nhân thuộc nhóm trên: Google không gỡ theo cửa quyền riêng tư. Hướng xử lý là khiếu nại trang gốc hoặc giảm hiển thị bằng nội dung tốt.',
        ],
      },
      {
        heading: 'Các bước nộp yêu cầu cho Google',
        bullets: [
          'Bước 1: lập danh sách từng URL chứa thông tin, ghi rõ thông tin nào xuất hiện ở đâu trong trang. Mỗi yêu cầu nên gắn với URL cụ thể, không gửi chung chung tên của bạn.',
          'Bước 2: vào biểu mẫu yêu cầu gỡ thông tin cá nhân của Google, chọn đúng loại thông tin, dán URL, mô tả vị trí thông tin và xác nhận bạn là người bị ảnh hưởng hoặc đại diện hợp pháp.',
          'Bước 3: theo dõi email phản hồi. Google có thể yêu cầu bổ sung bằng chứng hoặc từ chối kèm lý do; bị từ chối thì đọc kỹ lý do để sửa hồ sơ, thay vì gửi lại y nguyên.',
          'Bước 4: song song gửi yêu cầu gỡ tới trang gốc: biểu mẫu liên hệ, email quản trị, hoặc báo cáo quyền riêng tư nếu là Facebook, TikTok, YouTube. Trang gốc gỡ xong mà kết quả cũ còn hiển thị thì dùng công cụ làm mới nội dung đã lỗi thời của Google.',
        ],
      },
      {
        heading: 'Lỗi khiến yêu cầu bị từ chối hoặc thông tin quay lại',
        bullets: [
          'Chỉ gỡ Google, bỏ qua trang gốc: trang gốc còn đó, kết quả có thể quay lại hoặc lan sang trang sao chép khác.',
          'Gửi yêu cầu cho thông tin không thuộc nhóm Google gỡ, như bài báo, đánh giá tiêu cực: bị từ chối và mất thời gian trong lúc thông tin thật cần gỡ vẫn hiển thị.',
          'Khai không khớp: URL không chứa thông tin như mô tả, hoặc người gửi không chứng minh được liên quan tới thông tin. Hồ sơ phải khớp từng chi tiết.',
          'Đăng lại thông tin của chính mình ở nơi khác trong lúc đang gỡ: số điện thoại, ảnh giấy tờ vẫn công khai trên trang cá nhân thì gỡ ở Google không còn ý nghĩa.',
        ],
      },
      {
        heading: 'Giá dịch vụ gỡ kết quả Google của Crisis Shield',
        paragraphs: [
          'Kiểm tra và phân loại ca: miễn phí. Gửi các URL qua Zalo 0877852153, Crisis Shield kiểm tra từng link thuộc nhóm Google gỡ được hay phải xử lý trang gốc trước, báo thẳng ca nào không có căn cứ để bạn khỏi tốn tiền.',
          'Gỡ một URL khỏi kết quả tìm kiếm Google chứa thông tin cá nhân: 1.490.000đ/URL, từ URL thứ hai cùng vụ giảm 30%. Nếu cần gỡ cả bài gốc trên Facebook, TikTok: 1.990.000–2.990.000đ/bài; video YouTube: 2.490.000–3.490.000đ.',
          'Điều kiện: cọc 50% khi nhận ca, 50% còn lại chỉ thu khi kết quả đã gỡ và bạn kiểm tra xác nhận. Không gỡ được trong 30 ngày: hoàn cọc 100%. Hồ sơ nộp trong 24 giờ kể từ khi đủ thông tin, cập nhật mỗi 48 giờ.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Gỡ xong người khác còn tìm thấy thông tin không? Kết quả bị gỡ sẽ không hiển thị trong tìm kiếm Google theo các truy vấn liên quan. Trang gốc nếu chưa xóa vẫn mở được bằng link trực tiếp, nên luôn xử lý cả trang gốc.',
          'Thông tin nằm trên trang web nước ngoài, không liên lạc được chủ trang? Vẫn nộp yêu cầu Google được vì Google xét loại thông tin, không phụ thuộc chủ trang hợp tác hay không.',
          'Bao lâu Google phản hồi? Thường từ vài ngày tới vài tuần tùy loại thông tin và độ rõ của hồ sơ. Crisis Shield cam kết nộp hồ sơ trong 24 giờ, kháng nghị khi bị từ chối và hoàn cọc 100% nếu không gỡ được trong 30 ngày.',
        ],
      },
    ],
    related: ['bi-lo-so-dien-thoai-cccd-tren-mang-xa-hoi-phai-lam-gi', 'go-bai-boc-phot-sai-su-that-facebook', 'xu-ly-tin-don-google', 'bi-dang-anh-nhay-cam-rieng-tu-khong-dong-y-go-khan-cap-facebook-tiktok'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ gỡ thông tin cá nhân khỏi Google' },
  },

  {
    slug: 'meta-verified-co-mo-khoa-facebook-dinh-chi-180-ngay-duoc-khong',
    kind: 'huong-dan',
    publishedAt: '2026-12-24T10:00:00+07:00',
    title: 'Đăng ký Meta Verified có mở khóa Facebook bị đình chỉ 180 ngày được không?',
    description: 'Nhiều người được khuyên mua Meta Verified để chat với nhân viên Meta mở khóa tài khoản đình chỉ 180 ngày. Sự thật: Meta Verified là gói thuê bao xác minh danh tính và hỗ trợ, không phải vé ưu tiên hủy quyết định đình chỉ. Cách dùng kênh hỗ trợ đúng và lỗi mất tiền oan.',
    excerpt: 'Meta Verified cho bạn kênh chat hỗ trợ thật, nhưng nhân viên hỗ trợ không hủy được quyết định đình chỉ thay cho quy trình kháng nghị. Mua gói với kỳ vọng sai là mất tiền mà tài khoản vẫn khóa.',
    category: 'Khôi phục tài khoản',
    readTime: '6 phút',
    image: '/article-images/meta-verified-co-mo-khoa-facebook-dinh-chi-180-ngay-duoc-khong.svg',
    keywords: ['meta verified mở khóa facebook 180 ngày', 'mua tích xanh có mở khóa tài khoản bị đình chỉ không', 'chat hỗ trợ meta verified khôi phục tài khoản', 'facebook đình chỉ 180 ngày kháng nghị ở đâu', 'dịch vụ mở khóa facebook 180 ngày'],
    tags: ['Đình chỉ 180 ngày', 'Meta Verified', 'Kháng nghị'],
    intro: [
      'Tài khoản Facebook bị đình chỉ 180 ngày, vào các hội nhóm hỏi cách mở, câu trả lời xuất hiện nhiều nhất là: mua Meta Verified rồi chat với nhân viên Meta nhờ mở. Lời khuyên này nửa đúng nửa sai, và phần sai khiến không ít người mất tiền thuê bao nhiều tháng mà tài khoản vẫn nguyên trạng thái đình chỉ.',
      'Bài này tách rõ Meta Verified làm được gì, không làm được gì với ca đình chỉ 180 ngày, khi nào kênh hỗ trợ của gói này thật sự có ích, và đường kháng nghị chính thức vẫn phải đi song song ra sao.',
    ],
    sections: [
      {
        heading: 'Meta Verified là gì, và không phải là gì',
        bullets: [
          'Meta Verified là gói thuê bao trả phí hằng tháng gồm huy hiệu xác minh, bảo vệ chống mạo danh, một số tính năng độc quyền và quyền tiếp cận hỗ trợ của Meta, tùy gói và khu vực.',
          'Gói này không phải bảo hiểm tài khoản: đăng ký Meta Verified không ngăn tài khoản bị đình chỉ khi vi phạm, và không tự động hủy quyết định đình chỉ đã ban hành.',
          'Nhân viên hỗ trợ qua kênh Meta Verified có thể hướng dẫn, kiểm tra trạng thái, chuyển hồ sơ tới bộ phận liên quan trong một số trường hợp, nhưng quyết định đình chỉ thuộc quy trình xét duyệt, kháng nghị của Meta.',
          'Tài khoản đang bị đình chỉ thường không đăng nhập được để đăng ký gói trên chính tài khoản đó. Mua gói trên tài khoản khác rồi nhờ hỗ trợ cho tài khoản bị khóa là cách nhiều người thử, kết quả phụ thuộc từng ca và không có cam kết nào từ Meta.',
        ],
      },
      {
        heading: 'Khi nào kênh hỗ trợ Meta Verified có ích thật',
        bullets: [
          'Tài khoản bị hack, bị chiếm quyền, cần hướng dẫn khôi phục và bảo vệ chống mạo danh sau khi lấy lại: kênh hỗ trợ giúp đi đúng quy trình, tránh link giả mạo.',
          'Fanpage, tài khoản kinh doanh bị mạo danh, cần báo cáo và xác minh chủ sở hữu: huy hiệu xác minh và kênh hỗ trợ rút ngắn thời gian xử lý.',
          'Vấn đề kỹ thuật, thanh toán quảng cáo, tính năng bị lỗi mà biểu mẫu tự động không giải quyết được: chat với người thật hiệu quả hơn gửi form lặp lại.',
          'Ca đình chỉ 180 ngày đã kháng nghị đúng quy trình nhưng trạng thái treo bất thường, thông báo mâu thuẫn nhau: kênh hỗ trợ có thể giúp kiểm tra và ghi nhận vụ việc, dù không thay thế quyết định xét duyệt.',
        ],
      },
      {
        heading: 'Đường chính thức cho ca đình chỉ 180 ngày vẫn là kháng nghị',
        bullets: [
          'Đăng nhập theo hướng dẫn trên màn hình đình chỉ, hoàn thành các bước xác minh Meta yêu cầu như giấy tờ tùy thân, video selfie, xác nhận thông tin tài khoản, trong thời hạn 180 ngày.',
          'Giấy tờ phải khớp tên, ngày sinh trên tài khoản; ảnh giấy tờ rõ bốn góc, không mờ, không cắt; video selfie quay đúng người, đủ sáng. Đây là điểm quyết định phần lớn ca thành hay bại.',
          'Đã gửi kháng nghị thì chờ kết quả trong mục trạng thái tài khoản, không gửi lặp nhiều lần, không đăng nhập lung tung trên thiết bị, mạng lạ làm hồ sơ bị đánh dấu bất thường.',
          'Kháng nghị bị từ chối hoặc quá hạn 180 ngày: đọc kỹ thông báo cuối cùng để biết còn cửa nào không, thay vì mua thêm gói thuê bao với kỳ vọng nhân viên hỗ trợ sẽ lật quyết định.',
        ],
      },
      {
        heading: 'Lỗi mất tiền oan quanh Meta Verified và mở khóa',
        bullets: [
          'Thuê dịch vụ hứa mua Meta Verified hộ rồi mở khóa chắc chắn trong vài giờ: không ai ngoài Meta quyết định được, lời hứa chắc chắn là dấu hiệu lừa đảo.',
          'Đăng nhập tài khoản vào trang web lạ tự xưng cổng hỗ trợ Meta Verified, cổng kháng nghị ưu tiên: đây là cách mất luôn tài khoản và thông tin thanh toán.',
          'Mua gói trên tài khoản phụ, chat hỗ trợ nhiều lần cùng một nội dung sau khi đã có quyết định từ chối cuối cùng: tốn phí thuê bao mà trạng thái không đổi.',
          'Bỏ qua thời hạn kháng nghị 180 ngày vì chờ kênh hỗ trợ trả lời: hết hạn là mất cửa chính thức, không gói thuê bao nào khôi phục lại thời hạn đó.',
        ],
      },
      {
        heading: 'Crisis Shield hỗ trợ ca đình chỉ 180 ngày thế nào',
        paragraphs: [
          'Kiểm tra tình trạng ca: miễn phí qua Zalo 0877852153. Gửi ảnh chụp màn hình thông báo đình chỉ (che thông tin nhạy cảm), Crisis Shield phân loại ca còn kháng nghị được không, giấy tờ của bạn có khớp không, bước nào dễ bị từ chối nhất. Giá dịch vụ báo riêng qua tin nhắn theo từng ca, không thu tiền khi ca đã hết cửa chính thức.',
          'Crisis Shield không yêu cầu mật khẩu, mã xác thực của bạn, không đăng nhập hộ, không hứa mở khóa 100%. Việc làm được là chuẩn bị hồ sơ kháng nghị đúng ngay từ đầu, vì mỗi lần bị từ chối đều làm ca sau khó hơn.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Tôi đã có Meta Verified rồi mới bị đình chỉ, có được ưu tiên xét kháng nghị không? Meta không công bố ưu tiên xét duyệt đình chỉ theo gói thuê bao. Bạn vẫn kháng nghị theo quy trình chung, kênh hỗ trợ chỉ giúp kiểm tra trạng thái và hướng dẫn.',
          'Nhờ người có Meta Verified chat hỗ trợ mở khóa hộ được không? Nhân viên hỗ trợ thường chỉ xử lý vấn đề của chính tài khoản thuê bao. Nhờ hộ dễ bị từ chối và lộ thông tin tài khoản của bạn cho người lạ.',
          'Vậy có nên mua Meta Verified không? Nên nếu bạn cần huy hiệu xác minh, chống mạo danh và kênh hỗ trợ cho công việc, kinh doanh. Không nên mua chỉ với mục đích mở khóa đình chỉ 180 ngày.',
        ],
      },
    ],
    related: ['khoi-phuc-tai-khoan-facebook-bi-khoa', 'facebook-dinh-chi-180-ngay-khang-nghi', 'khang-nghi-facebook-bi-tu-choi-con-duong-nao', 'giay-to-khong-khop-ten-ngay-sinh-khang-nghi-facebook'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị đình chỉ 180 ngày' },
  },

  {
    slug: 'an-do-trieu-tap-meta-giai-trinh-544-trieu-noi-dung-bi-han-che-facebook-instagram',
    kind: 'tin-tuc',
    publishedAt: '2026-12-24T09:05:00+07:00',
    sourceLabel: 'ThePrint ngày 22/12/2026 và The Tribune ngày 23/12/2026, dẫn thông báo của Bộ Điện tử và Công nghệ thông tin Ấn Độ (MeitY) cùng số liệu minh bạch của Meta',
    sourceUrl: 'https://theprint.in/tech/meta-gets-the-message-meity-issues-summons-over-5-44-mn-facebook-instagram-takedowns/3133514/',
    title: 'Ấn Độ triệu tập Meta giải trình 5,44 triệu nội dung bị hạn chế trên Facebook, Instagram: con số tăng hơn 130 lần trong sáu tháng nói lên điều gì?',
    description: 'Ngày 22/12/2026, Bộ Điện tử và Công nghệ thông tin Ấn Độ (MeitY) thông báo đã triệu tập đại diện Meta để giải trình việc gỡ và chặn bài viết trên Facebook, Instagram, theo ThePrint và The Tribune. Số liệu minh bạch của Meta cho thấy khoảng 5,44 triệu mục nội dung bị hạn quyền truy cập tại Ấn Độ trong nửa đầu năm 2026 theo luật Ấn Độ, so với 41.357 mục trong sáu tháng trước đó. Meta dẫn nghĩa vụ theo quy định Công nghệ thông tin sửa đổi, gồm việc chặn cả các bản sao giống hệt của nội dung đã bị gỡ; trong khi đó phần lớn con số không gắn với lệnh của một cơ quan cụ thể nào được nêu tên. Bài ghi đúng thông tin đã công bố, tách riêng phân tích Crisis Shield về bài học cho người dùng Việt Nam khi bài viết, Fanpage bị gỡ hoặc hạn chế hàng loạt bởi hệ thống tự động.',
    excerpt: '5,44 triệu không đồng nghĩa 5,44 triệu bài sai: đó là số mục bị hạn chế theo luật Ấn Độ trong sáu tháng, phần lớn không gắn với lệnh của một cơ quan được nêu tên. Khi hệ thống tự động quét bản sao, một quyết định gỡ có thể nhân lên rất nhanh.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/an-do-trieu-tap-meta-giai-trinh-544-trieu-noi-dung-bi-han-che-facebook-instagram.svg',
    keywords: ['meta gỡ bài facebook hàng loạt kháng nghị', 'facebook gỡ bài viết vi phạm tiêu chuẩn cộng đồng oan', 'instagram bị gỡ bài hạn chế nội dung', 'meta minh bạch gỡ nội dung 5,44 triệu ấn độ', 'fanpage bị gỡ bài hàng loạt phải làm gì'],
    tags: ['Chính sách Meta', 'Gỡ bài', 'Kháng nghị'],
    intro: [
      'Ngày 22/12/2026, Bộ Điện tử và Công nghệ thông tin Ấn Độ (MeitY) thông báo trên mạng xã hội rằng cơ quan này đã ghi nhận việc gỡ và chặn các bài viết của Meta trên Instagram và Facebook, đồng thời triệu tập đại diện Meta tới giải trình về các quyết định gỡ, chặn đó. ThePrint đăng tin cùng ngày 22/12/2026, The Tribune đăng ngày 23/12/2026; cả hai đều dẫn số liệu minh bạch do chính Meta công bố.',
      'Con số khiến vụ việc được chú ý nằm ở tốc độ tăng: khoảng 5,44 triệu mục nội dung bị hạn chế quyền truy cập tại Ấn Độ trong sáu tháng đầu năm 2026, so với 41.357 mục trong sáu tháng liền trước, tức tăng hơn 130 lần. Bài viết dưới đây ghi lại đúng thông tin các nguồn đã công bố, phân biệt rõ đâu là số liệu của Meta, đâu là lập luận của cơ quan quản lý Ấn Độ, rồi tách riêng phần phân tích của Crisis Shield: người dùng và chủ Fanpage tại Việt Nam rút ra được gì khi bài viết bị gỡ, bị hạn chế mà thông báo nhận được rất ngắn.',
    ],
    sections: [
      {
        heading: 'Thông tin đã công bố: triệu tập ngày 22/12/2026, số liệu nửa đầu năm 2026',
        bullets: [
          'MeitY thông báo đã ghi nhận việc gỡ, chặn bài viết trên Instagram và Facebook và triệu tập đại diện Meta để giải trình, theo ThePrint ngày 22/12/2026 và The Tribune ngày 23/12/2026. Các nguồn không nêu cụ thể những bài viết, tài khoản nào là nguyên nhân trực tiếp của lần triệu tập này.',
          'Theo số liệu minh bạch của Meta được hai tờ báo dẫn lại, từ tháng 1 đến tháng 6/2026 Meta đã hạn chế khoảng 5,44 triệu mục nội dung tại Ấn Độ theo luật Ấn Độ, so với 41.357 mục trong sáu tháng trước đó và khoảng 28.000 mục cùng kỳ năm trước. ThePrint cho biết chỉ Indonesia ghi nhận con số cao hơn Ấn Độ trong kỳ này.',
          'Các nhóm nội dung bị hạn chế được The Tribune liệt kê gồm nội dung liên quan trò chơi trực tuyến, nội dung tạo bằng công nghệ tổng hợp mô tả nhân vật nổi bật, nội dung đe dọa chủ quyền và toàn vẹn lãnh thổ Ấn Độ, quấy rối trên cơ sở giới và nội dung kích động thù địch giữa các nhóm.',
          'Meta dẫn nghĩa vụ theo quy định Công nghệ thông tin (IT Rules) sửa đổi của Ấn Độ để giải thích việc tăng mạnh: quy định sửa đổi được ban hành ngày 10/2/2026, có hiệu lực ngày 20/2/2026, rút thời hạn xử lý yêu cầu gỡ nội dung của chính phủ từ 36 giờ xuống 3 giờ, đồng thời yêu cầu nền tảng dùng công cụ tìm và chặn các bản sao của nội dung đã bị gỡ theo quy định.',
          'Phần gắn với một cơ quan cụ thể chỉ chiếm tỷ lệ nhỏ: Meta ghi nhận hơn 7.500 mục theo yêu cầu của MeitY và Bộ Thông tin và Phát thanh theo Điều 69A Luật Công nghệ thông tin, hơn 16.000 mục theo cơ quan thực thi pháp luật và tòa án, theo ThePrint. Một quan chức MeitY từng nói với Hindustan Times ngày 30/10/2026 rằng bộ không gửi các yêu cầu gỡ này và đề nghị hỏi Meta.',
          'Ngày 30/11/2026, MeitY đã yêu cầu các nền tảng thông báo cho người dùng khi nội dung bị gỡ theo chỉ đạo của chính phủ. Trước đó, ngày 10/10/2026, bộ cũng có văn bản yêu cầu Meta rà soát nội dung được đề xuất và không hạn chế thảo luận khi không cần thiết.',
        ],
      },
      {
        heading: 'Vì sao một quyết định gỡ có thể nhân thành hàng loạt',
        paragraphs: [
          'Điểm kỹ thuật quan trọng nhất trong vụ việc không nằm ở con số 5,44 triệu, mà ở cơ chế chặn bản sao. Theo ThePrint, quy định sửa đổi buộc nền tảng hạn chế nội dung mà không cần chờ yêu cầu riêng cho từng mục, bao gồm cả các bản sao giống hệt của nội dung đã bị chặn trước đó; trước tháng 2/2026, nền tảng chỉ phải nỗ lực làm việc này. Khi một nội dung gốc bị xác định phải gỡ, hệ thống tự động quét toàn bộ nền tảng để tìm và chặn mọi bản sao, nên một quyết định ban đầu đúng hay sai đều được nhân lên theo cùng một hướng, với tốc độ máy chứ không phải tốc độ con người xem xét từng bài.',
          'Crisis Shield phân tích: đây cũng là cơ chế người dùng Việt Nam thường gặp dưới dạng khác, dù khung pháp lý không giống Ấn Độ. Một video, hình ảnh hoặc đoạn văn bản bị hệ thống gắn cờ, các bài đăng lại cùng nội dung trên Fanpage khác, nhóm khác, thậm chí bài chia sẻ lại của chính chủ tài khoản đều có thể bị xử lý nối tiếp. Chủ Fanpage thường chỉ nhìn thấy kết quả cuối cùng là nhiều bài biến mất cùng lúc, thông báo ngắn, không rõ bài gốc nào là điểm bắt đầu. Hiểu cơ chế bản sao giúp đặt đúng câu hỏi khi kháng nghị: không chỉ hỏi vì sao bài này bị gỡ, mà hỏi quyết định gốc dựa trên nội dung nào, thuộc nhóm vi phạm nào và các bài còn lại bị xử lý vì giống bài gốc hay vì lỗi riêng.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: ba bài học cho người dùng Việt Nam',
        paragraphs: [
          'Bài học thứ nhất là phân biệt ba loại quyết định thường bị trộn làm một. Nội dung bị gỡ vì vi phạm tiêu chuẩn cộng đồng của Meta, nội dung bị hạn chế theo yêu cầu pháp lý tại một quốc gia và tài khoản bị đình chỉ, vô hiệu hóa là ba việc khác nhau, đi theo ba kênh khiếu nại khác nhau. Vụ việc tại Ấn Độ thuộc nhóm thứ hai ở quy mô lớn, nhưng tranh cãi quanh nó lại cho thấy ngay cả cơ quan quản lý cũng yêu cầu nền tảng giải thích rõ căn cứ, thông báo cho người dùng và có cơ chế khiếu nại. Người dùng Việt Nam khi nhận thông báo gỡ bài cần đọc kỹ thông báo ghi căn cứ nào, phạm vi hạn chế ở đâu, còn nút yêu cầu xem xét lại hay không, thay vì gửi kháng nghị chung chung cho mọi trường hợp.',
          'Bài học thứ hai là hồ sơ chứng cứ quyết định chất lượng kháng nghị. Khi hệ thống tự động xử lý hàng loạt, phía người dùng càng cần giữ lại bản gốc nội dung, thời gian đăng, ngữ cảnh đăng, giấy phép hoặc quyền sử dụng hình ảnh, video, âm thanh nếu có, cùng ảnh chụp thông báo của Meta. ThePrint ghi nhận Meta từng phản đối một đơn kiện tại Ấn Độ với lý do bên kiện chưa dùng cơ chế khiếu nại theo quy định; dù bối cảnh pháp lý khác Việt Nam, nguyên tắc chung vẫn đúng: đi qua kênh khiếu nại chính thức trước, trình bày có chứng cứ, mới tạo được hồ sơ để xét lại. Kháng nghị chỉ ghi bài tôi không vi phạm, không kèm nội dung gốc và ngữ cảnh, gần như không cho người xét duyệt thêm thông tin nào ngoài quyết định của hệ thống.',
          'Bài học thứ ba là không suy diễn từ quy mô. Con số 5,44 triệu cho thấy mức độ tự động hóa và phạm vi áp dụng quy định tại Ấn Độ, không chứng minh mọi mục bị hạn chế đều sai, cũng không chứng minh mọi mục đều đúng. Tương tự, một Fanpage bị gỡ nhiều bài cùng lúc không tự nó chứng minh bị đối thủ chơi xấu hay bị Meta nhắm vào; trước hết cần kiểm tra xem các bài có dùng chung một video, hình ảnh, đường dẫn hay đoạn văn bản đã bị gắn cờ hay không. Loại trừ được nguyên nhân bản sao rồi mới tính tới các nguyên nhân khác, thứ tự này giúp tránh tốn tiền vào những dịch vụ hứa hẹn xử lý mà không hề nhìn vào nội dung gốc.',
        ],
      },
      {
        heading: 'Khi bài viết, Fanpage bị gỡ hoặc hạn chế: việc cần làm',
        bullets: [
          'Chụp và lưu toàn bộ thông báo của Meta: tên bài, thời gian, căn cứ vi phạm được ghi, phạm vi hạn chế và hạn gửi yêu cầu xem xét lại nếu có; lưu cả bản gốc nội dung trước khi chỉnh sửa hay đăng lại.',
          'Kiểm tra các bài bị xử lý có dùng chung video, hình ảnh, âm thanh, đường dẫn hoặc đoạn văn bản nào không; nếu có, xác định bài gốc đăng sớm nhất và tập trung kháng nghị vào quyết định gốc trước.',
          'Gửi yêu cầu xem xét lại qua đúng kênh hiển thị trong thông báo hoặc trong phần trạng thái tài khoản, trạng thái Fanpage; trình bày ngắn gọn ngữ cảnh, quyền sử dụng nội dung và đính kèm chứng cứ khi kênh cho phép.',
          'Không đăng lại nguyên văn nội dung đang tranh chấp lên nhiều Fanpage, nhóm trong lúc chờ xét lại, vì bản sao mới có thể bị hệ thống chặn tiếp và làm hồ sơ tài khoản xấu thêm.',
          'Nếu bị đình chỉ 180 ngày, vô hiệu hóa tài khoản hoặc mất quyền quản trị Fanpage, BM đi kèm, xử lý theo đúng từng nhóm việc thay vì gộp chung một kháng nghị; mỗi nhóm có kênh và giấy tờ riêng.',
          'Cảnh giác với dịch vụ hứa khôi phục bài, mở hạn chế trong vài giờ bằng cách đòi mật khẩu, mã xác thực hai yếu tố hoặc quyền quản trị Fanpage; kênh chính thức của Meta không yêu cầu các thông tin này qua tin nhắn cá nhân.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Vụ việc này diễn ra tại Ấn Độ, theo khung quy định Công nghệ thông tin của Ấn Độ; bài viết không khẳng định quy định tương tự đang áp dụng tại Việt Nam và không dùng con số của Ấn Độ để kết luận về bất kỳ tài khoản, Fanpage cụ thể nào tại Việt Nam. Tính đến các nguồn đã công bố ngày 22 và 23/12/2026, MeitY chưa nêu cụ thể bài viết hay tài khoản nào dẫn tới lần triệu tập, Meta chưa công bố phản hồi chính thức riêng về lần triệu tập này trong các nguồn được dẫn, và kết quả buổi giải trình chưa được công bố. Điều rút ra được một cách chắc chắn chỉ gồm cơ chế: khi nền tảng buộc phải chặn cả bản sao bằng hệ thống tự động, quy mô xử lý tăng rất nhanh và yêu cầu minh bạch, thông báo, khiếu nại trở thành điểm tranh cãi chính.',
          'Nếu bài viết, Fanpage của bạn bị gỡ, bị hạn chế hàng loạt, tài khoản bị đình chỉ 180 ngày hoặc vô hiệu hóa, chi phí đánh giá hồ sơ của Crisis Shield được báo riêng qua tin nhắn sau khi xem thông báo của Meta, nội dung gốc và kênh khiếu nại chính thức còn dùng được, rõ ràng trước khi bắt đầu. Crisis Shield chỉ làm việc qua kênh báo cáo, kháng nghị chính thức, không hứa khôi phục mọi nội dung và không nhận trường hợp nội dung thật sự vi phạm pháp luật hoặc tiêu chuẩn cộng đồng.',
        ],
      },
    ],
    related: ['khang-nghi-facebook-bi-tu-choi-con-duong-nao', 'bao-cao-noi-dung-sai-su-that-tren-facebook', 'khoi-phuc-tai-khoan-facebook-bi-khoa'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ' },
  },

  {
    slug: 'meta-canh-bao-cap-nhat-iphone-ipad-ma-doc-ios-cu-facebook-instagram',
    kind: 'tin-tuc',
    publishedAt: '2026-12-24T04:05:00+07:00',
    sourceLabel: 'Trang trợ giúp chính thức của Meta về lời nhắc cập nhật iPhone, iPad, tháng 12/2026',
    sourceUrl: 'https://www.meta.com/help/policies/2409034689909420/',
    title: 'Meta cảnh báo cập nhật iPhone, iPad chạy phần mềm cũ: mã độc có thể lây qua trang web, cập nhật Facebook hay Instagram không khắc phục được',
    description: 'Tháng 12/2026, Meta đăng trang trợ giúp chính thức cho biết đội ngũ bảo mật của hãng đã phát hiện phần mềm độc hại được dùng để lây nhiễm iPhone, iPad chạy phiên bản phần mềm cũ, và Meta có thể nhắc người dùng cập nhật thiết bị lên phiên bản mới nhất, kể cả yêu cầu cập nhật trước khi đăng nhập lại. Theo Meta, việc lây nhiễm có thể xảy ra chỉ vì truy cập một trang web đã bị cài mã độc, không cần tải ứng dụng hay bấm vào nội dung nào; khi thiết bị bị xâm nhập, kẻ tấn công có thể chiếm quyền bất kỳ ứng dụng nào trên máy. Meta nhấn mạnh đây không phải lỗ hổng của ứng dụng Meta nên cập nhật Facebook hay Instagram không khắc phục được, phải cập nhật hệ điều hành của thiết bị. Bài ghi đúng thông tin chính thức, tách riêng phân tích Crisis Shield về cách phân biệt lời nhắc thật với màn hình giả mạo ăn theo và việc cần rà soát sau khi cập nhật.',
    excerpt: 'Thấy Facebook, Instagram nhắc cập nhật iPhone thì đừng vội kết luận là lừa đảo, cũng đừng bấm theo đường dẫn lạ: đóng ứng dụng, tự mở Cài đặt của máy và cập nhật hệ điều hành tại đó.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/meta-canh-bao-cap-nhat-iphone-ipad-ma-doc-ios-cu-facebook-instagram.svg',
    keywords: ['meta cảnh báo cập nhật iphone facebook instagram thật hay giả', 'facebook nhắc cập nhật ios mã độc iphone cũ', 'cập nhật iphone trước khi đăng nhập lại facebook', 'mã độc lây qua trang web iphone ipad phần mềm cũ', 'bảo mật tài khoản facebook sau khi cập nhật ios'],
    tags: ['Bị hack', 'Chính sách Meta', 'Bảo mật tài khoản'],
    intro: [
      'Tháng 12/2026, Meta đăng trang trợ giúp chính thức giải thích về lời nhắc cập nhật phần mềm iPhone, iPad mà người dùng có thể thấy khi dùng các ứng dụng của hãng. Theo Meta, đội ngũ bảo mật của hãng đã phát hiện phần mềm độc hại đang được dùng để lây nhiễm những iPhone, iPad chạy phiên bản phần mềm cũ, và để bảo vệ người dùng, Meta có thể nhắc cập nhật thiết bị iOS lên phiên bản mới nhất.',
      'Điểm dễ gây hiểu lầm nằm ở chỗ thông báo xuất hiện trong Facebook hay Instagram nhưng nguyên nhân không nằm ở hai ứng dụng đó. Meta nói rõ đây không phải lỗ hổng trên ứng dụng của hãng, vì vậy cập nhật riêng Facebook hoặc Instagram sẽ không khắc phục được rủi ro. Bài viết dưới đây ghi lại đúng thông tin Meta đã công bố, rồi tách riêng phần phân tích của Crisis Shield: cập nhật đúng chỗ nào, nhận diện màn hình giả mạo ăn theo ra sao và sau khi cập nhật cần rà soát thêm gì để tài khoản, Fanpage, BM trên chính chiếc máy đó được an toàn.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Meta đã công bố tháng 12/2026',
        bullets: [
          'Đội ngũ bảo mật của Meta phát hiện phần mềm độc hại được dùng để lây nhiễm iPhone, iPad dễ bị tổn thương đang chạy phiên bản phần mềm cũ; Meta có thể nhắc người dùng cập nhật thiết bị iOS lên phiên bản mới nhất để bảo vệ tài khoản.',
          'Việc lây nhiễm có thể xảy ra chỉ vì truy cập một trang web đã bị cài mã độc, không cần tải ứng dụng và không cần bấm vào bất cứ nội dung nào.',
          'Khi điện thoại bị xâm nhập, kẻ tấn công có thể chiếm quyền kiểm soát bất kỳ ứng dụng nào trên thiết bị đó.',
          'Đây không phải lỗ hổng trên ứng dụng của Meta; cập nhật ứng dụng Facebook hay Instagram không khắc phục được vấn đề, người dùng phải cập nhật phần mềm của thiết bị.',
          'Người dùng có thể bị yêu cầu cập nhật iPhone, iPad để tiếp tục sử dụng ứng dụng Meta, hoặc cập nhật trước khi đăng nhập lại được; sau khi cập nhật, mở lại ứng dụng Meta và thử đăng nhập, nếu được yêu cầu bảo vệ tài khoản thì làm theo các bước hiển thị trên màn hình.',
          'Phần mềm lỗi thời có thể khiến điện thoại, máy tính bảng gặp rủi ro; cập nhật giúp giữ an toàn cho thiết bị, tài khoản Meta và mọi thứ trong đó, vì bản cập nhật phần mềm chứa các bản vá bảo mật quan trọng.',
        ],
      },
      {
        heading: 'Hướng dẫn chính thức của Meta: cập nhật trong Cài đặt của máy',
        bullets: [
          'Trên iPhone hoặc iPad, mở Cài đặt, chạm Cài đặt chung, rồi chạm Cập nhật phần mềm; bản cập nhật mới nhất dành cho thiết bị sẽ hiện ra để cài đặt, làm theo hướng dẫn trên màn hình để tải và cài.',
          'Nếu không đủ dung lượng để cập nhật, vào Cài đặt, chọn Cài đặt chung, rồi chọn Dung lượng iPhone hoặc Dung lượng iPad để xem mục nào đang chiếm chỗ; giải phóng dung lượng xong quay lại Cập nhật phần mềm và thử lại.',
          'Nếu vẫn không đủ dung lượng hoặc không thấy bản cập nhật nào, Meta dẫn người dùng tới trang hỗ trợ cập nhật iPhone, iPad của Apple, gồm cả cách cập nhật bằng máy tính.',
          'Sau khi cập nhật, mở ứng dụng đang dùng và thử đăng nhập lại; nếu được yêu cầu bảo vệ tài khoản, hoàn thành các bước trên màn hình trước khi đăng nhập. Nếu vẫn không đăng nhập được và cho rằng tài khoản đã bị hack, Meta hướng dẫn khôi phục tài khoản Facebook hoặc Instagram theo quy trình của hãng.',
          'Công cụ giữ an toàn tài khoản Meta khuyến nghị: luôn cập nhật phần mềm thiết bị và chỉ tải ứng dụng từ App Store; rà soát nơi đang đăng nhập trên Facebook, Instagram và đăng xuất khỏi mọi phiên không nhận ra; để tăng cường bảo mật, thêm khóa mật khẩu (passkey) hoặc bật xác thực hai yếu tố cho Facebook, Instagram trong Trung tâm tài khoản hoặc Tài khoản Meta.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: lời nhắc thật dẫn vào Cài đặt, màn hình giả đòi thứ khác',
        paragraphs: [
          'Crisis Shield phân tích: giá trị lớn nhất của trang trợ giúp chính thức là nó cho người dùng một điểm tựa để tự kiểm chứng thay vì đoán mò trước một màn hình lạ. Lời nhắc thật theo mô tả của Meta chỉ làm một việc: yêu cầu cập nhật phần mềm thiết bị, và đường đi của nó kết thúc trong mục Cài đặt của chính chiếc máy. Vì vậy cách xử lý an toàn nhất không phụ thuộc vào việc màn hình trước mắt là thật hay giả: đóng ứng dụng, tự mở Cài đặt, vào Cài đặt chung, chọn Cập nhật phần mềm và cài bản mới nhất máy đề xuất. Nếu máy báo đã ở phiên bản mới nhất dành cho thiết bị, người dùng không cần làm thêm gì với lời nhắc đó. Ngược lại, bất kỳ màn hình, tin nhắn hay trang web nào nhân danh cảnh báo này mà đòi nhập mật khẩu Facebook, mã OTP, thông tin thẻ, cài ứng dụng ngoài App Store, cài hồ sơ cấu hình lạ hoặc cho người khác điều khiển máy từ xa đều đi ngược đúng hướng dẫn chính thức: cập nhật hệ điều hành không cần bất kỳ thứ nào trong số đó.',
          'Điểm thứ hai cần hiểu đúng là phạm vi rủi ro. Meta nói khi thiết bị bị xâm nhập, kẻ tấn công có thể chiếm quyền bất kỳ ứng dụng nào trên máy. Với người dùng cá nhân, đó là Facebook, Instagram, email, ứng dụng ngân hàng đang đăng nhập sẵn. Với chủ shop, quản trị viên Fanpage, người giữ BM, một chiếc iPhone cũ chưa cập nhật có thể là điểm vào duy nhất của cả hệ thống bán hàng: phiên đăng nhập còn hiệu lực, mã xác thực hai yếu tố nhận trên cùng máy, email khôi phục cũng mở trên cùng máy. Cập nhật hệ điều hành đóng lỗ hổng của thiết bị, nhưng không tự đăng xuất phiên lạ đã tồn tại và không tự đổi mật khẩu đã lộ. Vì vậy sau khi cập nhật, bước rà soát nơi đang đăng nhập, đăng xuất phiên không nhận ra và bật xác thực hai yếu tố hoặc passkey mà Meta khuyến nghị không phải việc làm thêm cho yên tâm, mà là nửa còn lại của cùng một việc bảo vệ tài khoản.',
          'Cũng cần tránh hai phản ứng cực đoan ngược nhau. Một là coi mọi lời nhắc cập nhật là lừa đảo rồi bỏ qua, để máy cũ tiếp tục chạy phần mềm có lỗ hổng đã bị khai thác theo cảnh báo của Meta. Hai là hoảng sợ làm theo bất kỳ ai tự xưng hỗ trợ kỹ thuật gọi tới đề nghị cập nhật hộ, kiểm tra hộ. Trang chính thức của Meta không nêu kênh hỗ trợ qua cuộc gọi hay tin nhắn yêu cầu điều khiển máy; toàn bộ quy trình nằm trong Cài đặt của thiết bị và các bước bảo vệ tài khoản hiển thị trong ứng dụng. Ai chen vào giữa quy trình đó và đòi mật khẩu, mã xác thực đều cần bị dừng lại, bất kể họ tự xưng là ai.',
        ],
      },
      {
        heading: 'Nhận diện trong 4 điểm dừng',
        bullets: [
          'Lời nhắc hiện trong Facebook, Instagram yêu cầu cập nhật iPhone, iPad và chỉ dẫn vào Cài đặt: không bấm theo đường dẫn lạ, tự mở Cài đặt, chọn Cài đặt chung, chọn Cập nhật phần mềm và cài bản mới nhất dành cho máy.',
          'Màn hình bật lên khi đang lướt trang web lạ, hoặc đường dẫn cập nhật gửi qua Messenger, Zalo, tin nhắn: đóng trang, không bấm nút nào trên đó, tự kiểm tra cập nhật trong Cài đặt; báo cho người gửi vì tài khoản của họ có thể đã bị chiếm quyền.',
          'Yêu cầu nhập mật khẩu Facebook, Instagram, mã OTP, thông tin thẻ hoặc tài khoản ngân hàng với lý do xác minh trước khi cập nhật: dừng ngay, đây không nằm trong hướng dẫn chính thức của Meta.',
          'Yêu cầu cài ứng dụng ngoài App Store, cài hồ sơ cấu hình lạ hoặc cho điều khiển máy từ xa để cập nhật hộ, gỡ mã độc hộ: từ chối; Meta khuyến nghị chỉ tải ứng dụng từ App Store và cập nhật phần mềm thiết bị trong Cài đặt.',
        ],
      },
      {
        heading: 'Việc cần làm ngay, nhất là máy đang giữ Fanpage, BM',
        bullets: [
          'Cập nhật hệ điều hành cho mọi iPhone, iPad đang đăng nhập tài khoản quản trị Fanpage, BM, tài khoản quảng cáo, email khôi phục, kể cả máy phụ ít dùng nhưng vẫn còn phiên đăng nhập.',
          'Sau khi cập nhật, rà soát nơi đang đăng nhập trên Facebook và Instagram, đăng xuất mọi phiên, thiết bị không nhận ra; kiểm tra email, số điện thoại liên kết có bị đổi hay không.',
          'Bật xác thực hai yếu tố bằng ứng dụng xác thực hoặc thêm passkey trong Trung tâm tài khoản như Meta khuyến nghị; lưu mã khôi phục ở nơi an toàn, không chụp màn hình lưu chung trong thư viện ảnh.',
          'Nếu thấy bài đăng lạ, tin nhắn lạ, thay đổi quyền quản trị Fanpage, BM hoặc không đăng nhập lại được sau cập nhật, xử lý theo hướng tài khoản bị xâm nhập ngay: đổi mật khẩu từ thiết bị sạch, thu hồi phiên lạ, kiểm tra danh sách quản trị viên và người có quyền trong BM.',
          'Không đưa mật khẩu, mã OTP cho bất kỳ cá nhân hay dịch vụ nào tự xưng hỗ trợ cập nhật, gỡ mã độc hay lấy lại tài khoản; quy trình chính thức không cần các thông tin này.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Trang trợ giúp của Meta ghi mốc tháng 12/2026 và mô tả cơ chế rủi ro ở mức tổng quát: phần mềm độc hại lây nhiễm thiết bị chạy phần mềm cũ, có thể chỉ qua việc truy cập trang web đã bị cài mã. Meta không công bố trong trang này số thiết bị, số tài khoản bị ảnh hưởng, danh sách phiên bản cụ thể hay tên mã độc, và bài viết này không bổ sung các chi tiết đó từ suy đoán. Điều chắc chắn rút ra được từ nguồn chính thức chỉ gồm ba điểm: lời nhắc cập nhật là thật, phải cập nhật hệ điều hành của thiết bị chứ không phải ứng dụng, và sau cập nhật cần rà soát phiên đăng nhập, bật lớp bảo vệ tài khoản.',
          'Nếu sau khi cập nhật bạn vẫn không đăng nhập được, phát hiện phiên lạ, mất quyền quản trị Fanpage, BM hoặc tài khoản có dấu hiệu bị chiếm quyền, chi phí đánh giá hồ sơ của Crisis Shield được báo riêng qua tin nhắn sau khi xem tình trạng tài khoản, thiết bị và kênh khôi phục chính thức còn dùng được, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['facebook-bi-hack-doi-email-so-dien-thoai', 'facebook-bi-hack-bat-xac-thuc-hai-yeu-to', 'mat-quyen-quan-tri-fanpage-bm'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, chiếm quyền' },
  },

  {
    slug: 'gia-mao-fanpage-zalo-co-so-luu-tru-festival-hoa-da-lat-tet-phu-thuy-canh-bao',
    kind: 'tin-tuc',
    publishedAt: '2026-12-23T23:05:00+07:00',
    sourceLabel: 'Cảnh báo của Công an phường Phú Thủy đăng trên vietnam.vn ngày 23/12/2026',
    sourceUrl: 'https://www.vietnam.vn/canh-giac-thu-doan-gia-mao-trang-mang-xa-hoi-cua-cac-co-so-kinh-doanh-dich-vu-luu-tru-de-lua-dao-chiem-doat-tai-san',
    title: 'Giả mạo Fanpage, Zalo cơ sở lưu trú trước Festival Hoa Đà Lạt và Tết: sao chép logo, ảnh phòng, giảm giá sâu để dụ đặt cọc, xin OTP',
    description: 'Ngày 23/12/2026, Công an phường Phú Thủy cảnh báo thủ đoạn sao chép hình ảnh, thông tin, thương hiệu của nhà hàng, khách sạn, cơ sở lưu trú để lập trang Facebook, tài khoản Zalo giả mạo trước thềm Festival Hoa Đà Lạt lần thứ XI năm 2026, Tết Dương lịch, Tết Nguyên đán Đinh Mùi và lễ hội đầu xuân 2027. Trang giả đăng khuyến mãi, giảm giá sâu, gói du lịch giá rẻ, tạo tâm lý khan hiếm phòng, thúc giục chuyển tiền đặt cọc giữ chỗ; sau khi nhận tiền thì chặn liên lạc, xóa tài khoản, đòi chuyển thêm, hoặc gửi đường dẫn giả mạo yêu cầu thông tin tài khoản ngân hàng, mật khẩu, mã OTP. Bài ghi đúng cảnh báo chính thức, tách riêng phân tích Crisis Shield cho khách đặt phòng và cho chủ cơ sở bị mạo danh thương hiệu.',
    excerpt: 'Ảnh phòng là ảnh thật, logo là logo thật — chỉ có trang nhận tiền đặt cọc là giả. Trước khi chuyển cọc giữ phòng mùa lễ hội, hãy rời khỏi trang đó và kiểm chứng qua kênh chính thức đã biết từ trước.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/gia-mao-fanpage-zalo-co-so-luu-tru-festival-hoa-da-lat-tet-phu-thuy-canh-bao.svg',
    keywords: ['giả mạo fanpage khách sạn cơ sở lưu trú lừa đặt cọc', 'trang facebook zalo giả mạo nhà hàng khách sạn festival hoa đà lạt', 'công an phường phú thủy cảnh báo giả mạo trang mạng xã hội lưu trú', 'đặt phòng tết giảm giá sâu chuyển cọc lừa đảo otp', 'chủ khách sạn bị mạo danh fanpage phải làm gì'],
    tags: ['Lừa đảo', 'Giả mạo thương hiệu', 'Fanpage'],
    intro: [
      'Ngày 23/12/2026, Công an phường Phú Thủy đăng cảnh báo về thủ đoạn giả mạo trang mạng xã hội của các cơ sở kinh doanh dịch vụ lưu trú để lừa đảo chiếm đoạt tài sản. Thời điểm được cơ quan công an nêu rõ: trước thềm Festival Hoa Đà Lạt lần thứ XI năm 2026, Tết Dương lịch, Tết Nguyên đán Đinh Mùi và các lễ hội đầu xuân năm 2027 — giai đoạn nhu cầu đặt phòng lưu trú, ăn uống và dịch vụ du lịch dự kiến tăng.',
      'Điểm khiến thủ đoạn này khó nhận diện không nằm ở kỹ thuật cao siêu, mà ở nguyên liệu thật: đối tượng sao chép hình ảnh, thông tin, thương hiệu của nhà hàng, khách sạn, cơ sở lưu trú đang hoạt động thật để lập trang giả. Khách nhìn thấy đúng tên, đúng logo, đúng ảnh phòng nên dễ tin rằng mình đang nói chuyện với cơ sở thật. Bài viết dưới đây ghi lại đúng cảnh báo chính thức của Công an phường Phú Thủy, rồi tách riêng phần phân tích của Crisis Shield cho hai phía: khách sắp chuyển tiền đặt cọc và chủ cơ sở đang bị mạo danh.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Công an phường Phú Thủy đã công bố',
        bullets: [
          'Đối tượng sử dụng tên gọi, logo, hình ảnh phòng nghỉ, dịch vụ của những cơ sở kinh doanh có uy tín để tạo lập các trang Facebook, tài khoản Zalo giả mạo với hình thức khá giống các kênh thông tin chính thức.',
          'Để thu hút khách, trang giả thường đăng chương trình khuyến mãi, giảm giá sâu, các gói dịch vụ du lịch giá rẻ, đồng thời tạo tâm lý khan hiếm phòng nghỉ, thúc giục khách hàng nhanh chóng chuyển tiền đặt cọc để giữ chỗ.',
          'Sau khi nhận được tiền, đối tượng chặn liên lạc, xóa tài khoản hoặc tiếp tục đưa ra nhiều lý do để yêu cầu nạn nhân chuyển thêm tiền.',
          'Một số trường hợp, đối tượng còn gửi đường dẫn giả mạo, yêu cầu khách hàng cung cấp thông tin tài khoản ngân hàng, mật khẩu, mã xác thực OTP nhằm chiếm đoạt tài sản.',
          'Việc sử dụng hình ảnh, thông tin thật của các cơ sở kinh doanh đang hoạt động trên địa bàn phường Phú Thủy khiến người dân và du khách gặp khó khăn trong việc phân biệt thật, giả; tâm lý muốn nhanh chóng đặt được phòng với giá ưu đãi trong mùa cao điểm khiến khách dễ bỏ qua bước xác minh trước khi giao dịch.',
          'Thủ đoạn này không chỉ gây thiệt hại tài sản cho người dân, du khách mà còn ảnh hưởng đến uy tín và hoạt động kinh doanh của các cơ sở bị mạo danh.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức cho khách đặt phòng và cho cơ sở kinh doanh',
        bullets: [
          'Với người dân và du khách: kiểm tra kỹ thông tin của cơ sở kinh doanh trước khi giao dịch; chủ động liên hệ qua số điện thoại, trang thông tin điện tử hoặc các kênh liên hệ chính thức đã được xác minh.',
          'Không vội vàng chuyển tiền đặt cọc trước những lời mời chào giảm giá bất thường, yêu cầu thanh toán gấp.',
          'Tuyệt đối không cung cấp mật khẩu, mã OTP, thông tin tài khoản ngân hàng hoặc truy cập các đường dẫn không rõ nguồn gốc theo yêu cầu của người lạ.',
          'Với cơ sở kinh doanh dịch vụ lưu trú, nhà hàng, khách sạn: chủ động bảo vệ tài khoản mạng xã hội chính thức, thường xuyên rà soát, phát hiện các trang giả mạo sử dụng tên gọi, hình ảnh, thương hiệu của mình.',
          'Cơ sở cần công khai các kênh liên hệ chính thức, kịp thời cảnh báo và hướng dẫn khách hàng xác minh thông tin trước khi giao dịch.',
          'Khi phát hiện dấu hiệu lừa đảo, người dân và cơ sở kinh doanh cần lưu giữ thông tin tài khoản, hình ảnh, đường dẫn, nội dung trao đổi, chứng từ giao dịch và kịp thời trình báo cơ quan Công an để được hỗ trợ, xử lý theo quy định.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: trang giả đáng tin vì mọi thứ trên đó đều là thật, trừ người nhận tiền',
        paragraphs: [
          'Crisis Shield phân tích: đây là dạng giả mạo thương hiệu mà việc nhìn kỹ ảnh, logo gần như không giúp ích, vì đối tượng không cần dựng nội dung giả — họ sao chép nguyên vẹn nội dung thật của cơ sở đang hoạt động. Ba thứ duy nhất là giả nằm ngoài khung hình khách thường kiểm tra: quyền sở hữu trang, số điện thoại, tài khoản Zalo đang nhắn tin và tài khoản ngân hàng nhận tiền đặt cọc. Vì vậy bước kiểm chứng đúng không phải là soi trang đó kỹ hơn, mà là rời khỏi trang đó: tự tìm số điện thoại, trang thông tin chính thức của cơ sở từ nguồn đã biết trước hoặc kênh đã xác minh, gọi lại để hỏi đúng một câu — trang, số Zalo và tài khoản nhận cọc này có phải của cơ sở không. Nếu câu trả lời chỉ đến từ chính trang đang yêu cầu chuyển tiền, đó chưa phải kiểm chứng.',
          'Cảnh báo của Công an phường Phú Thủy cũng chỉ rõ hai đòn tâm lý đi kèm mùa cao điểm: giảm giá sâu và khan hiếm phòng. Hai yếu tố này cộng lại tạo ra cảm giác chậm một chút là mất phòng giá tốt, khiến khách tự rút ngắn bước xác minh. Với khách, dấu hiệu cần dừng không phải là giá rẻ tự nó, mà là tổ hợp giá rẻ bất thường cộng yêu cầu chuyển cọc gấp cộng kênh liên hệ mới xuất hiện. Và khi câu chuyện chuyển từ đặt cọc sang đường dẫn lạ, mật khẩu, mã OTP thì đó không còn là giao dịch đặt phòng nữa: không cơ sở lưu trú nào cần mật khẩu hay mã OTP ngân hàng của khách để giữ một phòng nghỉ.',
          'Với chủ cơ sở, thiệt hại đến theo hai lớp. Lớp thứ nhất là khách mất tiền rồi quay lại trách cơ sở thật, đánh giá xấu, lan truyền trong cộng đồng du lịch đúng mùa cao điểm. Lớp thứ hai là trang giả tiếp tục chạy quảng cáo, nhắn tin cho khách cũ trong khi cơ sở thật không biết nó tồn tại. Khuyến cáo chính thức về việc thường xuyên rà soát trang giả và công khai kênh liên hệ chính thức vì vậy không phải việc hình thức: danh sách kênh chính thức duy nhất — một Fanpage, một số Zalo, một tài khoản nhận cọc mang tên cơ sở hoặc chủ cơ sở — cần được ghim cố định trên trang thật, trên biển hiệu, hóa đơn và mọi kênh khách thường nhìn thấy, kèm câu cảnh báo ngắn rằng cơ sở không nhận cọc qua tài khoản cá nhân lạ. Khi phát hiện trang giả, bằng chứng cần giữ ngay là đường link, mã trang, ảnh chụp bài đăng, tin nhắn dụ chuyển tiền và thông tin tài khoản nhận cọc, trước khi trang bị xóa hoặc đổi tên; đó là căn cứ để báo cáo mạo danh trên nền tảng và trình báo công an.',
        ],
      },
      {
        heading: 'Nhận diện thủ đoạn trong 4 điểm dừng',
        bullets: [
          'Trang Facebook, tài khoản Zalo mang tên, logo, ảnh phòng của cơ sở thật nhưng mới lập, ít lịch sử, số điện thoại và tài khoản nhận cọc không khớp thông tin chính thức đã công khai: dừng, tự liên hệ cơ sở qua kênh đã xác minh từ trước, không hỏi ngược lại chính trang đó.',
          'Khuyến mãi giảm giá sâu, gói du lịch giá rẻ bất thường kèm thúc giục chuyển cọc ngay để giữ phòng, báo sắp hết phòng trong mùa Festival, Tết: đúng tổ hợp Công an phường Phú Thủy mô tả, không chuyển tiền khi chưa kiểm chứng độc lập.',
          'Sau khi chuyển cọc, bên nhận tiền đưa thêm lý do yêu cầu chuyển thêm, hoặc chặn liên lạc, xóa tài khoản: giữ toàn bộ nội dung trao đổi, chứng từ giao dịch và trình báo cơ quan Công an, đồng thời liên hệ ngân hàng qua kênh chính thức.',
          'Đường dẫn lạ yêu cầu cung cấp thông tin tài khoản ngân hàng, mật khẩu, mã OTP với lý do xác nhận đặt phòng, hoàn cọc hay giữ ưu đãi: dừng ngay, không bấm, không cung cấp; cơ sở lưu trú thật không cần các thông tin này.',
        ],
      },
      {
        heading: 'Việc cần làm ngay cho khách đã chuyển cọc và chủ cơ sở bị mạo danh',
        bullets: [
          'Khách đã chuyển tiền: giữ chứng từ giao dịch, thông tin tài khoản nhận tiền, đường link trang, tài khoản Zalo, nội dung trao đổi; liên hệ ngân hàng qua kênh chính thức để được hướng dẫn tra soát, và trình báo cơ quan Công an nơi gần nhất.',
          'Khách đã cung cấp mật khẩu, mã OTP hoặc bấm đường dẫn lạ: từ thiết bị sạch, đổi mật khẩu ngân hàng, Facebook, email, Zalo; đăng xuất phiên lạ, bật hoặc đặt lại xác thực hai yếu tố, kiểm tra lịch sử đăng nhập và giao dịch bất thường.',
          'Chủ cơ sở phát hiện trang giả: chụp và lưu đường link, mã trang, bài đăng, tin nhắn, tài khoản nhận cọc trước khi báo cáo; báo cáo mạo danh qua kênh chính thức của Facebook, Zalo kèm giấy tờ chứng minh thương hiệu, quyền sở hữu cơ sở.',
          'Chủ cơ sở đăng cảnh báo trên kênh chính thức, ghim danh sách kênh liên hệ và tài khoản nhận cọc duy nhất, thông báo cho khách đã đặt phòng qua kênh thật; rà soát định kỳ tên cơ sở trên Facebook, Zalo trong suốt mùa cao điểm.',
          'Cả hai phía không tự chuyển thêm tiền, không cung cấp thêm thông tin để chuộc lại khoản cọc hay gỡ trang giả theo yêu cầu của đối tượng; việc xử lý đi qua ngân hàng, nền tảng và cơ quan Công an.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo của Công an phường Phú Thủy là khuyến cáo phòng ngừa trước mùa cao điểm: thông tin công bố mô tả phương thức, thủ đoạn và cách nhận diện trên địa bàn phường, không công bố số nạn nhân, số tiền thiệt hại hay một vụ việc cụ thể đã khởi tố. Bài viết này không suy đoán đối tượng đứng sau, cũng không khẳng định mọi trang khuyến mãi đặt phòng mùa Festival, Tết đều là giả; cơ sở thật vẫn có chương trình ưu đãi, nhưng theo đúng khuyến cáo chính thức, giao dịch an toàn đi qua kênh liên hệ chính thức đã xác minh và không bao giờ cần mật khẩu, mã OTP ngân hàng của khách.',
          'Nếu cơ sở của bạn bị lập Fanpage, tài khoản Zalo giả mạo thương hiệu để lừa khách đặt cọc, hoặc tài khoản quản trị bị chiếm quyền, chi phí đánh giá hồ sơ của Crisis Shield được báo riêng qua tin nhắn sau khi xem bằng chứng trang giả, giấy tờ thương hiệu và kênh báo cáo chính thức còn dùng được, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['gia-mao-fanpage-khach-san-resort-5-sao-lua-dat-coc-booking', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'gia-mao-fanpage-dai-ly-ve-may-bay-tau-xe-dip-tet-lua-chuyen-tien-giu-cho'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ xử lý tài khoản giả mạo, bảo vệ thương hiệu' },
  },


  {
    slug: 'go-video-tiktok-youtube-dang-hinh-anh-khong-xin-phep',
    kind: 'huong-dan',
    publishedAt: '2026-12-23T21:50:00+07:00',
    title: 'Cách gỡ video TikTok, YouTube đăng hình ảnh của mình không xin phép',
    description: 'Video TikTok hoặc YouTube đăng hình ảnh, khuôn mặt, giọng nói của bạn khi chưa được đồng ý: phân biệt đường quyền riêng tư và bản quyền, các bước báo cáo chính thức trên từng nền tảng, ca nào gỡ được, ca nào không, và bảng giá công khai của Crisis Shield.',
    excerpt: 'Hình ảnh của mình bị đăng lên TikTok, YouTube không xin phép không có nghĩa là hết cách. Điểm quyết định là chọn đúng đường: quyền riêng tư nếu đó là mặt, giọng, thông tin của bạn; bản quyền nếu video, ảnh gốc là của bạn.',
    category: 'Bảo vệ danh tiếng',
    readTime: '7 phút',
    image: '/article-images/go-video-tiktok-youtube-dang-hinh-anh-khong-xin-phep.svg',
    keywords: ['gỡ video tiktok đăng hình ảnh không xin phép', 'xóa video youtube đăng hình ảnh của mình', 'báo cáo vi phạm quyền riêng tư tiktok youtube', 'gỡ video đăng lại bản quyền tiktok', 'khiếu nại quyền riêng tư youtube'],
    tags: ['Gỡ bài', 'TikTok', 'YouTube', 'Quyền riêng tư'],
    intro: [
      'Bị người khác đăng video có mặt mình lên TikTok, YouTube mà không hề xin phép là tình huống rất nhiều người gặp: video quay lén, ảnh chụp màn hình cuộc gọi, clip cắt từ livestream, hoặc video cũ của chính mình bị tải lại trên kênh lạ để câu view. Phản ứng đầu tiên thường là bấm báo cáo đại một mục, bị nền tảng từ chối, rồi nghĩ rằng không gỡ được nữa.',
      'Thực tế, cả TikTok và YouTube đều có đường chính thức cho việc này, nhưng phải đi đúng cửa. Nếu nội dung lộ khuôn mặt, giọng nói, thông tin liên lạc của bạn, đó là khiếu nại quyền riêng tư. Nếu video, ảnh, nhạc gốc là sản phẩm của bạn bị đăng lại, đó là khiếu nại bản quyền. Chọn sai cửa là lý do phổ biến nhất khiến hồ sơ bị từ chối ngay vòng đầu.',
    ],
    sections: [
      {
        heading: 'Bước 1: Giữ bằng chứng trước khi báo cáo',
        bullets: [
          'Lưu đường link video gốc, tên kênh và mã tài khoản người đăng, thời điểm đăng, số lượt xem tại thời điểm bạn phát hiện.',
          'Quay màn hình hoặc chụp lại đoạn video có hình ảnh của bạn, kèm phần mô tả, bình luận ghim nếu có thông tin cá nhân.',
          'Chuẩn bị giấy tờ chứng minh bạn là người trong video khi nền tảng yêu cầu, và bằng chứng video, ảnh gốc thuộc về bạn nếu đi đường bản quyền (file gốc, link đăng đầu tiên, dữ liệu thời gian).',
          'Không nhắn tin đe dọa người đăng trước khi giữ bằng chứng: họ có thể sửa, ẩn video và bạn mất căn cứ khiếu nại.',
        ],
      },
      {
        heading: 'Bước 2: Chọn đúng đường — quyền riêng tư hay bản quyền',
        bullets: [
          'Quyền riêng tư: video lộ mặt, giọng, số điện thoại, địa chỉ, thông tin tài chính, y tế của bạn, hoặc hình ảnh nhạy cảm đăng không đồng thuận. Người khiếu nại phải là người bị lộ thông tin hoặc đại diện hợp pháp.',
          'Bản quyền: video, ảnh, nhạc do bạn tạo bị đăng lại nguyên vẹn hoặc cắt ghép. Người khiếu nại phải là chủ sở hữu quyền hoặc được ủy quyền; khai gian bản quyền có thể bị phản khiếu nại và video được khôi phục.',
          'Quấy rối, đe dọa, mạo danh kênh, deepfake mặt hoặc giọng: báo cáo theo đúng mục vi phạm tương ứng, kèm bằng chứng bạn là người thật bị mạo danh.',
          'Hình ảnh nhạy cảm không đồng thuận: ngoài báo cáo từng nền tảng, có thể dùng StopNCII.org miễn phí để chặn lan truyền trên nhiều nền tảng cùng lúc.',
        ],
      },
      {
        heading: 'Bước 3: Báo cáo trên TikTok theo đường chính thức',
        bullets: [
          'Trong ứng dụng: mở video, chọn Chia sẻ rồi Báo cáo, chọn đúng mục vi phạm (quyền riêng tư, quấy rối, mạo danh hoặc sở hữu trí tuệ) thay vì chọn mục chung chung.',
          'Với ca lộ thông tin cá nhân hoặc đăng lại nội dung của bạn, gửi thêm form web về quyền riêng tư hoặc sở hữu trí tuệ của TikTok kèm link video và bằng chứng.',
          'Lần duyệt đầu tiên thường là tự động và hay từ chối. Khi bị từ chối, kháng nghị kèm bằng chứng rõ hơn: chỉ rõ giây nào lộ mặt, thông tin nào là của bạn, tài liệu chứng minh.',
          'Lưu lại mã hồ sơ, ảnh chụp thông báo kết quả để theo dõi và làm căn cứ cho vòng kháng nghị tiếp theo.',
        ],
      },
      {
        heading: 'Bước 4: Khiếu nại trên YouTube theo đường chính thức',
        bullets: [
          'Lộ thông tin cá nhân: dùng khiếu nại quyền riêng tư của YouTube, nêu rõ mốc thời gian trong video xuất hiện mặt, giọng hoặc thông tin của bạn.',
          'Video, nhạc, ảnh của bạn bị đăng lại: gửi yêu cầu gỡ bỏ vì vi phạm bản quyền (DMCA) hoặc dùng công cụ quản lý bản quyền nếu kênh của bạn đủ điều kiện.',
          'Lưu ý phản khiếu nại: người đăng có thể gửi counter-notification, và nếu bạn không có căn cứ bản quyền thật, video sẽ được khôi phục. Chỉ khai bản quyền khi nội dung gốc đúng là của bạn.',
          'Mạo danh kênh, quấy rối, đe dọa: báo cáo theo mục tương ứng trong trình đơn của video hoặc kênh.',
        ],
      },
      {
        heading: 'Ca nào gỡ được, ca nào không',
        bullets: [
          'Gỡ được bằng đường chính thức: lộ thông tin cá nhân, hình ảnh nhạy cảm không đồng thuận, mạo danh, deepfake, đăng lại video, ảnh, nhạc của bạn, quấy rối và đe dọa có bằng chứng.',
          'Khó hoặc không gỡ được: video phê bình, bình luận, phản ứng, tin tức sử dụng hình ảnh trong ngữ cảnh hợp lệ, nội dung thuộc diện sử dụng hợp lý (fair use). Nền tảng không gỡ chỉ vì bạn không thích video đó.',
          'Crisis Shield chỉ nhận ca có căn cứ vi phạm chính sách hoặc pháp luật, và nói thẳng ngay từ bước kiểm tra nếu ca của bạn không có đường gỡ chính thức.',
        ],
      },
      {
        heading: 'Giá dịch vụ gỡ video của Crisis Shield',
        paragraphs: [
          'Kiểm tra và phân loại ca: miễn phí. Bạn gửi link video qua Zalo 0877852153, Crisis Shield xem nội dung, phân loại gỡ được hay không, đi đường nào và báo giá cụ thể trước khi nhận.',
          'Gỡ một video TikTok: 1.990.000–2.990.000đ tùy mức độ rõ vi phạm hay cần hồ sơ bằng chứng, kháng nghị. Gỡ một video YouTube: 2.490.000–3.490.000đ. Nếu video còn xuất hiện trên kết quả tìm kiếm Google và cần gỡ kết quả chứa thông tin cá nhân: 1.490.000đ/URL. Bài đăng Facebook cùng vụ việc: 1.990.000–2.990.000đ.',
          'Điều kiện rõ ràng: cọc 50% khi nhận ca, 50% còn lại chỉ thu khi video đã gỡ và bạn xác nhận. Không gỡ được trong 30 ngày: hoàn cọc 100%. Hồ sơ được nộp trong 24 giờ kể từ khi đủ bằng chứng, cập nhật tiến độ mỗi 48 giờ, gồm tối đa 2 vòng kháng nghị trong gói.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Tôi tự báo cáo bị từ chối rồi, còn cách nào không? Còn. Từ chối vòng đầu thường do chọn sai mục hoặc bằng chứng chưa rõ. Kháng nghị đúng đường, kèm mốc thời gian và tài liệu chứng minh, là phần việc chính của dịch vụ.',
          'Video đã bị cắt ghép, chèn chữ xúc phạm thì sao? Vẫn khiếu nại được theo quyền riêng tư, quấy rối hoặc bản quyền tùy nội dung gốc, miễn là bạn chứng minh được mình là người bị ảnh hưởng.',
          'Bao lâu thì video bị gỡ? Ca khẩn, căn cứ rõ như lộ thông tin, mạo danh, bản quyền thường xử lý trong 30 phút đến vài giờ; ca khó cần đối chứng, kháng nghị mất vài ngày. Thời gian cuối cùng do nền tảng quyết định, cam kết của Crisis Shield nằm ở hồ sơ nộp đúng và hoàn cọc 100% nếu không gỡ được trong 30 ngày.',
        ],
      },
    ],
    related: ['go-bai-boc-phot-sai-su-that-facebook', 'bi-lo-so-dien-thoai-cccd-tren-mang-xa-hoi-phai-lam-gi', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'xu-ly-thong-tin-tieu-cuc-fb'],
    serviceLink: { href: '/dich-vu-go-bai-viet', label: 'Xem dịch vụ gỡ bài viết, gỡ video vi phạm quyền riêng tư và bản quyền' },
  },
  {
    slug: 'bi-lo-so-dien-thoai-cccd-tren-mang-xa-hoi-phai-lam-gi',
    kind: 'huong-dan',
    publishedAt: '2026-12-23T21:47:00+07:00',
    title: 'Bị lộ số điện thoại, CCCD trên mạng xã hội phải làm gì',
    description: 'Số điện thoại, ảnh CCCD, địa chỉ nhà bị đăng công khai trên Facebook, TikTok, Zalo hoặc Google: việc cần làm trong giờ đầu, cách báo cáo gỡ bỏ theo đường chính thức từng nền tảng, cách gỡ kết quả tìm kiếm Google và bảng giá công khai của Crisis Shield.',
    excerpt: 'Lộ số điện thoại còn đổi số được, lộ ảnh CCCD thì kẻ xấu có đủ dữ liệu để giả danh vay tiền, mở tài khoản, lừa người thân. Việc cần làm là gỡ bài chứa thông tin càng sớm càng tốt, đồng thời khóa các cửa bị lợi dụng.',
    category: 'Bảo vệ danh tiếng',
    readTime: '7 phút',
    image: '/article-images/bi-lo-so-dien-thoai-cccd-tren-mang-xa-hoi-phai-lam-gi.svg',
    keywords: ['bị lộ số điện thoại trên mạng xã hội phải làm gì', 'lộ cccd trên facebook gỡ bài', 'xóa thông tin cá nhân trên google', 'báo cáo lộ thông tin cá nhân facebook tiktok', 'gỡ bài lộ số điện thoại cccd'],
    tags: ['Gỡ bài', 'Quyền riêng tư', 'Lộ thông tin cá nhân'],
    intro: [
      'Số điện thoại, ảnh căn cước công dân, địa chỉ nhà bị đăng lên Facebook, TikTok, nhóm Zalo hoặc một trang web lạ là loại vi phạm gỡ được rõ ràng nhất bằng đường chính thức, vì mọi nền tảng lớn đều cấm đăng thông tin cá nhân của người khác khi chưa được đồng ý. Vấn đề là nhiều người hoảng loạn, báo cáo sai mục, hoặc chỉ nhắn tin xin người đăng gỡ rồi chờ, trong lúc thông tin tiếp tục bị chụp lại và lan sang nơi khác.',
      'Bài này đi theo thứ tự việc cần làm: khóa rủi ro bị lợi dụng ngay, giữ bằng chứng, báo cáo gỡ bỏ đúng form từng nền tảng, gỡ cả kết quả tìm kiếm Google nếu thông tin đã bị lập chỉ mục, và theo dõi tái đăng.',
    ],
    sections: [
      {
        heading: 'Giờ đầu tiên: khóa các cửa dễ bị lợi dụng',
        bullets: [
          'Bật xác thực hai yếu tố cho Facebook, Zalo, email và ứng dụng ngân hàng; đổi mật khẩu nếu mật khẩu cũ có liên quan tới số điện thoại hoặc ngày sinh trên CCCD.',
          'Cảnh báo người thân, bạn bè rằng số của bạn đang bị lộ, kẻ xấu có thể giả danh bạn vay tiền hoặc nhờ chuyển khoản.',
          'Không nghe, không làm theo cuộc gọi tự xưng công an, ngân hàng, nhà mạng yêu cầu đọc mã OTP hay cài ứng dụng lạ — lộ CCCD là mồi cho đúng kịch bản lừa đảo này.',
          'Nếu đã có dấu hiệu bị giả danh vay tiền, mở tài khoản: liên hệ ngân hàng, công ty tài chính liên quan và trình báo cơ quan công an nơi cư trú, giữ lại mọi tin nhắn, số tài khoản lạ.',
        ],
      },
      {
        heading: 'Giữ bằng chứng trước khi bài bị sửa hoặc xóa',
        bullets: [
          'Chụp màn hình bài đăng thấy rõ số điện thoại, ảnh CCCD, tên và mã tài khoản người đăng, thời gian đăng; lưu đường link gốc của bài, video, trang web.',
          'Ghi lại các nơi thông tin đã lan tới: nhóm Facebook, bình luận, trang rao vặt, kết quả tìm kiếm Google khi gõ số điện thoại hoặc họ tên kèm số CCCD.',
          'Không tự đăng lại ảnh CCCD của mình để chứng minh hay tranh cãi công khai — mỗi lần đăng lại là một lần thông tin lan thêm.',
        ],
      },
      {
        heading: 'Báo cáo gỡ bỏ trên Facebook, Instagram, TikTok, Zalo',
        bullets: [
          'Facebook, Instagram: bấm báo cáo bài viết, chọn mục vi phạm quyền riêng tư, chỉ rõ thông tin bị lộ là số điện thoại, giấy tờ tùy thân hay địa chỉ. Ca rõ ràng nên gửi thêm form quyền riêng tư của Meta kèm link bài và giấy tờ chứng minh bạn là chủ thông tin.',
          'TikTok: báo cáo video theo mục lộ thông tin cá nhân (doxxing), đồng thời gửi form quyền riêng tư trên web nếu video chứa ảnh CCCD hoặc số điện thoại đọc thành tiếng.',
          'Zalo: báo cáo tin nhắn, bài đăng trong ứng dụng theo mục quấy rối, lừa đảo hoặc lộ thông tin; bài trong nhóm kín cần thành viên hoặc quản trị viên nhóm hỗ trợ báo cáo, gỡ bài.',
          'Bị từ chối vòng đầu không có nghĩa là hết đường: kháng nghị kèm ảnh chụp khoanh rõ vị trí thông tin bị lộ và tài liệu chứng minh danh tính thường đảo ngược được kết quả.',
        ],
      },
      {
        heading: 'Gỡ kết quả tìm kiếm Google chứa thông tin cá nhân',
        paragraphs: [
          'Google không xóa trang gốc, chỉ gỡ kết quả tìm kiếm; trang vẫn mở được bằng link trực tiếp. Nhưng gỡ kết quả là việc rất đáng làm, vì đa số người xấu tìm thấy số điện thoại, CCCD của bạn qua ô tìm kiếm chứ không qua link gốc.',
          'Đường chính thức: dùng tính năng Kết quả về bạn (Results about you) cho thông tin liên lạc cá nhân như số điện thoại, địa chỉ nhà, email; dùng form gỡ bỏ của Google cho số giấy tờ tùy thân, tài khoản ngân hàng, chữ ký, hồ sơ y tế, thông tin đăng nhập và hình ảnh nhạy cảm không đồng thuận. Nội dung lỗi thời, trang đã xóa hoặc đã sửa cũng gỡ kết quả được.',
          'Google không gỡ kết quả trỏ tới bài báo chí, trang cơ quan nhà nước, hồ sơ công khai hợp lệ. Với các trường hợp đó, hướng xử lý là làm việc với tòa soạn, cơ quan đăng tải nếu thông tin sai, hoặc SEO nội dung đúng lên trên.',
        ],
      },
      {
        heading: 'Ca nào gỡ được, ca nào không',
        bullets: [
          'Gỡ được: số điện thoại, địa chỉ nhà, ảnh CCCD, tài khoản ngân hàng, thông tin y tế đăng không đồng thuận; hình ảnh riêng tư, nhạy cảm; thông tin kèm đe dọa, quấy rối.',
          'Không gỡ bằng đường này: thông tin bạn tự công khai cho mục đích kinh doanh như số hotline trên Fanpage, thông tin trong bài báo, văn bản cơ quan nhà nước đăng hợp lệ.',
          'Crisis Shield chỉ nhận ca có căn cứ vi phạm chính sách nền tảng hoặc pháp luật, không nhận yêu cầu xóa thông tin đúng sự thật, bài báo chí hay hồ sơ công khai.',
        ],
      },
      {
        heading: 'Giá dịch vụ gỡ bài lộ thông tin của Crisis Shield',
        paragraphs: [
          'Kiểm tra và phân loại ca: miễn phí. Gửi link bài chứa thông tin bị lộ qua Zalo 0877852153, Crisis Shield kiểm tra, nói thẳng gỡ được bằng đường nào, bao lâu, giá bao nhiêu trước khi bạn quyết định.',
          'Gỡ một bài Facebook hoặc TikTok lộ thông tin cá nhân: 1.990.000–2.990.000đ. Gỡ một video YouTube: 2.490.000–3.490.000đ. Gỡ kết quả tìm kiếm Google chứa thông tin cá nhân: 1.490.000đ/URL. Từ bài thứ hai cùng một vụ việc giảm 30%.',
          'Điều kiện: cọc 50% khi nhận ca, 50% còn lại chỉ thu khi bài đã gỡ và bạn xác nhận. Không gỡ được trong 30 ngày: hoàn cọc 100%. Thông tin, giấy tờ của khách được bảo mật, chỉ dùng cho hồ sơ khiếu nại và xóa sau khi xong việc theo thỏa thuận.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Người đăng đã xóa bài nhưng Google vẫn hiện số điện thoại của tôi? Đó là nội dung lỗi thời, gỡ kết quả tìm kiếm được qua form của Google kèm bằng chứng trang gốc đã xóa hoặc đã sửa.',
          'Tôi không biết ai đăng thì có gỡ được không? Được. Khiếu nại quyền riêng tư dựa trên nội dung vi phạm và chứng minh bạn là chủ thông tin, không cần biết danh tính người đăng.',
          'Gỡ xong họ đăng lại thì sao? Mỗi lần tái đăng là một hồ sơ mới, nhưng bằng chứng và mẫu hồ sơ cũ giúp xử lý nhanh hơn. Gói bảo vệ danh tiếng theo tháng của Crisis Shield giám sát tên, số điện thoại và xử lý tối đa 3 link mỗi tháng nếu bạn bị tái đăng nhiều lần.',
        ],
      },
    ],
    related: ['go-bai-boc-phot-sai-su-that-facebook', 'go-video-tiktok-youtube-dang-hinh-anh-khong-xin-phep', 'dang-anh-cccd-ve-may-bay-lich-trinh-facebook-zalo-lo-thong-tin-ca-nhan', 'xu-ly-tin-don-google'],
    serviceLink: { href: '/dich-vu-go-bai-viet', label: 'Xem dịch vụ gỡ bài viết lộ thông tin cá nhân, vu khống sai sự thật' },
  },
  {
    slug: 'go-bai-boc-phot-sai-su-that-facebook',
    kind: 'huong-dan',
    publishedAt: '2026-12-23T21:44:00+07:00',
    title: 'Cách gỡ bài bóc phốt sai sự thật trên Facebook',
    description: 'Bị đăng bài bóc phốt sai sự thật, vu khống trên Facebook: cách giữ bằng chứng, phân loại ca gỡ được bằng báo cáo, form quyền riêng tư, form vu khống của Meta, ca nào không gỡ được và bảng giá công khai của Crisis Shield.',
    excerpt: 'Đừng report bừa. Bài bóc phốt gỡ được hay không phụ thuộc vào bài đó vi phạm điều gì: lộ thông tin cá nhân, quấy rối, mạo danh, hình ảnh không đồng thuận hay vu khống sai sự thật. Mỗi loại đi một cửa khác nhau.',
    category: 'Bảo vệ danh tiếng',
    readTime: '8 phút',
    image: '/article-images/go-bai-boc-phot-sai-su-that-facebook.svg',
    keywords: ['cách gỡ bài bóc phốt sai sự thật trên facebook', 'gỡ bài phốt facebook', 'xóa bài viết tiêu cực facebook', 'báo cáo bài vu khống facebook', 'dịch vụ gỡ bài facebook giá'],
    tags: ['Gỡ bài', 'Bóc phốt', 'Facebook'],
    intro: [
      'Bị đăng bài bóc phốt sai sự thật trên Facebook, phản ứng phổ biến nhất là huy động bạn bè vào báo cáo hàng loạt, hoặc thuê dịch vụ hứa xóa mọi bài trong vài giờ. Cả hai cách đều sai: báo cáo spam bằng tài khoản ảo vi phạm chính sách của Meta và làm hồ sơ thật mất độ tin cậy, còn lời hứa xóa mọi bài là quảng cáo không đúng khả năng, vì người quyết định cuối cùng luôn là nền tảng theo chính sách của họ.',
      'Đường đúng là phân loại bài bóc phốt vi phạm điều gì, rồi nộp hồ sơ đúng cửa kèm bằng chứng. Bài này hướng dẫn từng bước, nói rõ ca nào gỡ được, ca nào không, và công khai giá dịch vụ của Crisis Shield để bạn so sánh trước khi quyết định.',
    ],
    sections: [
      {
        heading: 'Bước 1: Giữ bằng chứng trong giờ đầu',
        bullets: [
          'Chụp và quay màn hình toàn bộ bài đăng, bình luận, lượt chia sẻ; lưu đường link gốc, tên và mã tài khoản người đăng, thời điểm đăng.',
          'Lưu tin nhắn liên quan nếu người đăng từng đe dọa, đòi tiền để gỡ bài — đây là bằng chứng quan trọng cho cả nền tảng và cơ quan chức năng.',
          'Nội dung lan nhanh, gây thiệt hại lớn cho công việc, kinh doanh: cân nhắc lập vi bằng ghi nhận nội dung đang hiển thị, chắc chắn hơn ảnh chụp tự làm khi vụ việc đi xa.',
          'Chưa giữ bằng chứng thì đừng nhắn tin yêu cầu gỡ vội: người đăng sửa hoặc xóa bài là bạn mất căn cứ khiếu nại.',
        ],
      },
      {
        heading: 'Bước 2: Phân loại bài bóc phốt vi phạm điều gì',
        bullets: [
          'Lộ thông tin cá nhân: số điện thoại, địa chỉ nhà, CCCD, tài khoản ngân hàng, thông tin y tế. Đây là ca gỡ rõ nhất, đi cửa quyền riêng tư.',
          'Hình ảnh, video riêng tư hoặc nhạy cảm đăng không đồng thuận: cửa quyền riêng tư, ảnh nhạy cảm còn chặn lan truyền miễn phí qua StopNCII.org.',
          'Quấy rối, đe dọa, thù ghét, bắt nạt: báo cáo theo Tiêu chuẩn cộng đồng của Meta, chọn đúng mục.',
          'Mạo danh bạn hoặc doanh nghiệp của bạn: báo cáo mạo danh kèm giấy tờ chứng minh danh tính thật.',
          'Đăng lại ảnh, video, nhạc của bạn: form bản quyền, người báo cáo phải là chủ quyền hoặc được ủy quyền.',
          'Vu khống sai sự thật thuần túy, không kèm các vi phạm trên: cửa khó nhất, đi form vu khống của Meta kèm bằng chứng chứng minh nội dung sai.',
        ],
      },
      {
        heading: 'Bước 3: Nộp hồ sơ đúng cửa trên Facebook',
        bullets: [
          'Báo cáo trong ứng dụng: mở bài viết, chọn Báo cáo, chọn đúng loại vi phạm đã phân loại ở bước 2, mô tả ngắn gọn điểm vi phạm thay vì viết cảm xúc dài.',
          'Ca lộ thông tin, hình ảnh riêng tư: gửi thêm form quyền riêng tư của Meta kèm link bài, vị trí thông tin bị lộ và giấy tờ chứng minh bạn là người bị ảnh hưởng.',
          'Ca vu khống: form vu khống của Meta phải do người bị hại hoặc luật sư, đại diện hợp pháp gửi, kèm bằng chứng nội dung sai sự thật. Meta thường không tự phân xử đúng sai nếu không có căn cứ rõ hoặc kết luận của cơ quan chức năng, nên hồ sơ bằng chứng quyết định gần như toàn bộ kết quả.',
          'Bị từ chối vòng đầu: kháng nghị kèm bằng chứng bổ sung, chỉ rõ câu chữ, hình ảnh nào vi phạm điều khoản nào. Lưu mã hồ sơ và thông báo kết quả cho từng vòng.',
        ],
      },
      {
        heading: 'Bước 4: Song song yêu cầu người đăng gỡ và cải chính',
        paragraphs: [
          'Một văn bản yêu cầu gỡ bỏ, cải chính gửi tới người đăng, nêu rõ nội dung nào sai sự thật, căn cứ pháp luật và thời hạn khắc phục, giải quyết được nhiều vụ việc mà không phải đi xa hơn. Giữ giọng bình tĩnh, đúng trọng tâm; không đe dọa, không xúc phạm ngược lại, không đưa tiền cho người dọa đăng bài khi chưa lưu chứng cứ.',
          'Pháp luật Việt Nam bảo vệ danh dự, nhân phẩm, uy tín: hành vi cung cấp, chia sẻ thông tin sai sự thật, vu khống trên mạng xã hội có thể bị xử phạt hành chính và buộc gỡ bỏ nội dung, trường hợp nghiêm trọng bị xem xét trách nhiệm hình sự. Khi thiệt hại thật và người đăng không hợp tác, hướng pháp lý là lựa chọn nên có tư vấn riêng cho từng vụ việc.',
        ],
      },
      {
        heading: 'Ca nào gỡ được, ca nào không',
        bullets: [
          'Gỡ được bằng đường chính thức: lộ thông tin cá nhân, hình ảnh không đồng thuận, quấy rối, đe dọa, mạo danh, vi phạm bản quyền, vu khống sai sự thật có bằng chứng chứng minh được.',
          'Chỉ giảm hiển thị được: ý kiến tiêu cực, đánh giá xấu không vi phạm chính sách. Hướng xử lý là phản hồi chính thức, nội dung tốt đẩy xuống, thương lượng người đăng tự gỡ.',
          'Không nhận: bài đúng sự thật, tin báo chí, đánh giá trung thực, nội dung bạn không phải người bị hại và không có ủy quyền hợp pháp. Ai hứa xóa được cả những bài này là hứa điều nền tảng không cho phép.',
        ],
      },
      {
        heading: 'Giá dịch vụ gỡ bài bóc phốt của Crisis Shield',
        paragraphs: [
          'Kiểm tra và phân loại ca: miễn phí. Gửi link bài qua Zalo 0877852153, Crisis Shield phân loại thẳng gỡ được hay không, đi đường nào, mất bao lâu, giá bao nhiêu. Ca không có căn cứ vi phạm sẽ được nói rõ là không nhận, không vẽ vời.',
          'Gỡ một bài Facebook: 1.990.000đ với ca rõ vi phạm như lộ thông tin, mạo danh, bản quyền, hình ảnh nhạy cảm; 2.990.000đ với ca vu khống, quấy rối cần hồ sơ bằng chứng và kháng nghị. Cùng vụ việc trên TikTok: 1.990.000–2.990.000đ; video YouTube: 2.490.000–3.490.000đ; gỡ kết quả tìm kiếm Google chứa thông tin cá nhân: 1.490.000đ/URL. Từ bài thứ hai cùng vụ giảm 30%.',
          'Điều kiện: cọc 50% khi nhận ca, 50% còn lại chỉ thu khi bài đã gỡ và bạn xác nhận. Không gỡ được trong 30 ngày: hoàn cọc 100%. Hồ sơ nộp trong 24 giờ kể từ khi đủ bằng chứng, cập nhật mỗi 48 giờ, tối đa 2 vòng kháng nghị trong gói. Cam kết của Crisis Shield là hoàn tiền khi không gỡ được, không phải hứa gỡ mọi bài.',
        ],
      },
      {
        heading: 'Lỗi làm bài bóc phốt tệ hơn',
        bullets: [
          'Thuê báo cáo hàng loạt bằng tài khoản ảo: vi phạm chính sách Meta, có thể khiến tài khoản của bạn bị khóa và hồ sơ thật bị giảm độ tin cậy.',
          'Đăng bài đáp trả xúc phạm ngược lại: chính bạn thành người vi phạm và vụ việc lan rộng hơn.',
          'Đưa tiền cho người đe dọa đăng bài mà không lưu chứng cứ, không báo cơ quan chức năng khi có dấu hiệu cưỡng đoạt.',
          'Khai gian trong form khiếu nại, bịa bằng chứng: hồ sơ bị bác, và bạn tự đặt mình vào rủi ro pháp lý.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Bao lâu bài bị gỡ? Ca khẩn, căn cứ rõ thường xử lý trong 30 phút đến vài giờ; ca khó cần đối chứng, kháng nghị mất vài ngày. Thời gian cuối cùng do Meta quyết định; Crisis Shield cam kết hồ sơ nộp đúng cửa và hoàn cọc 100% nếu không gỡ được trong 30 ngày.',
          'Bài đăng trong nhóm kín thì sao? Vẫn báo cáo được nếu bạn là thành viên nhóm hoặc có link bài; quản trị viên nhóm cũng có thể gỡ bài và xử lý thành viên vi phạm nội quy.',
          'Tôi là chủ shop bị bóc phốt sai sự thật, cần chuẩn bị gì? Link bài gốc, ảnh chụp có tên người đăng và thời gian, bằng chứng nội dung sai như hóa đơn, lịch sử giao dịch, tin nhắn với khách, và giấy tờ chứng minh bạn là chủ cơ sở nếu form yêu cầu.',
        ],
      },
    ],
    related: ['bi-lo-so-dien-thoai-cccd-tren-mang-xa-hoi-phai-lam-gi', 'go-video-tiktok-youtube-dang-hinh-anh-khong-xin-phep', 'bi-boc-phot-xuyen-tac-giu-bang-chung', 'bao-cao-noi-dung-sai-su-that-tren-facebook'],
    serviceLink: { href: '/dich-vu-go-bai-viet', label: 'Xem dịch vụ gỡ bài viết bóc phốt, vu khống sai sự thật' },
  },

  {
    slug: 'gia-danh-can-bo-bhxh-cap-the-bhyt-an-toan-khu-zalo-facebook-apk-tro-nang-can-tho',
    kind: 'tin-tuc',
    publishedAt: '2026-12-23T18:05:00+07:00',
    sourceLabel: 'Cảnh báo của Công an TP Cần Thơ đăng trên Cổng thông tin điện tử Công an TP Cần Thơ, tháng 12/2026',
    sourceUrl: 'https://congan.cantho.gov.vn/savefile/phong-chong-toi-pham/canh-giac-truoc-thu-doan-lua-dao-khi-khai-bao-thong-tin-ca-nhan-phuc-vu-cap-the-bao-hiem-y-te-tai-cac-xa-phuong-duoc-cong-nhan-an-toan-khu-12711.html',
    title: 'Giả danh cán bộ BHXH cấp thẻ BHYT diện an toàn khu qua Zalo, Facebook: link dịch vụ công giả, tệp APK xin quyền trợ năng để chiếm điện thoại, đọc OTP',
    description: 'Tháng 12/2026, Công an TP Cần Thơ cảnh báo thủ đoạn giả danh cán bộ cơ quan Bảo hiểm xã hội, UBND xã, phường hoặc Cảnh sát khu vực, gọi điện, nhắn tin qua Zalo, Facebook thông báo người dân thuộc diện cấp thẻ bảo hiểm y tế theo chính sách an toàn khu hoặc được hoàn trả tiền đóng BHYT năm 2026. Đối tượng nêu lý do hồ sơ định danh điện tử bị lỗi, chưa kích hoạt mã đối tượng an toàn khu trên VssID, thông tin chưa đồng bộ, tài khoản ngân hàng chưa khớp dữ liệu, rồi yêu cầu số căn cước, ảnh giấy tờ, thông tin ngân hàng; kết bạn Zalo gửi link giả mạo giao diện Cổng Dịch vụ công, cơ quan BHXH, yêu cầu quét mã QR, tải ứng dụng không rõ nguồn gốc dạng APK và cấp quyền trợ năng, quyền điều khiển thiết bị. Khi cài và cấp quyền, đối tượng có thể theo dõi màn hình, thu thập đăng nhập ngân hàng, đọc hoặc can thiệp tin nhắn OTP để chuyển tiền trái phép. Bài ghi đúng cảnh báo chính thức, tách riêng phân tích Crisis Shield về rủi ro kéo theo cho Facebook, Fanpage, BM khi điện thoại bị chiếm quyền.',
    excerpt: 'Điểm dừng rẻ nhất nằm ở quyền trợ năng: cán bộ thật không hướng dẫn cài APK lạ, không xin quyền điều khiển điện thoại, không đòi OTP để cấp thẻ BHYT hay hoàn tiền. Ai thúc giục làm ngay trong ngày kẻo mất quyền lợi, người đó đang dùng chính sách an sinh làm mồi.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/gia-danh-can-bo-bhxh-cap-the-bhyt-an-toan-khu-zalo-facebook-apk-tro-nang-can-tho.svg',
    keywords: ['giả danh cán bộ bhxh cấp thẻ bhyt an toàn khu lừa đảo', 'link dịch vụ công giả khai báo bhyt apk trợ năng', 'công an cần thơ cảnh báo lừa đảo thẻ bảo hiểm y tế', 'cài apk cấp quyền trợ năng chiếm điện thoại đọc otp', 'hoàn trả tiền đóng bhyt 2026 zalo facebook lừa đảo'],
    tags: ['Lừa đảo', 'Bị hack', 'Giả mạo thương hiệu'],
    intro: [
      'Tháng 12/2026, Công an TP Cần Thơ đăng cảnh báo trên Cổng thông tin điện tử của đơn vị về thủ đoạn lợi dụng chính sách hỗ trợ cấp thẻ bảo hiểm y tế cho người dân thường trú tại các xã, phường được công nhận an toàn khu. Theo cơ quan công an, đối tượng giả danh cán bộ cơ quan nhà nước để thu thập thông tin cá nhân, cài mã độc, chiếm quyền kiểm soát điện thoại và tài khoản ngân hàng, từ đó lừa đảo chiếm đoạt tài sản.',
      'Kịch bản không bắt đầu bằng yêu cầu chuyển tiền. Nó bắt đầu bằng một quyền lợi có thật trong đời sống — thẻ BHYT, tiền hoàn trả bảo hiểm — rồi thêm một lỗi thủ tục tưởng như nhỏ: hồ sơ chưa đồng bộ, chưa kích hoạt mã trên VssID, tài khoản ngân hàng chưa khớp dữ liệu. Người dân được dẫn từng bước từ cuộc gọi, tin nhắn Zalo, Facebook sang kết bạn Zalo, bấm link, quét QR, cài ứng dụng và cấp quyền trợ năng. Bài viết dưới đây ghi lại đúng thông tin Công an TP Cần Thơ đã công bố, rồi tách riêng phần phân tích của Crisis Shield: vì sao một chiếc điện thoại bị chiếm quyền lại kéo theo rủi ro cho Facebook, Fanpage, BM đang đăng nhập trên chính chiếc máy đó.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Công an TP Cần Thơ đã công bố',
        bullets: [
          'Đối tượng chủ động gọi điện hoặc nhắn tin qua Zalo, Facebook, tự xưng là cán bộ cơ quan Bảo hiểm xã hội, cán bộ UBND xã, phường hoặc Cảnh sát khu vực, thông báo người dân thuộc diện cấp thẻ BHYT theo chính sách an toàn khu hoặc được hoàn trả số tiền đã đóng BHYT trong năm 2026.',
          'Để tạo lòng tin, đối tượng có thể cung cấp một số thông tin cá nhân của người dân, giới thiệu nắm rõ quy trình, thủ tục, rồi nêu lý do như hồ sơ định danh điện tử bị lỗi, chưa kích hoạt mã đối tượng an toàn khu trên hệ thống VssID, thông tin cá nhân chưa đồng bộ hoặc tài khoản ngân hàng chưa khớp với dữ liệu.',
          'Từ đó, đối tượng yêu cầu cung cấp số căn cước công dân, hình ảnh giấy tờ tùy thân, số điện thoại, thông tin tài khoản ngân hàng hoặc thực hiện các thao tác xác minh trực tuyến.',
          'Sau khi tạo được tin tưởng, đối tượng đề nghị kết bạn Zalo để hướng dẫn hoàn thiện hồ sơ từ xa; gửi đường link giả mạo có giao diện tương tự Cổng Dịch vụ công, cơ quan bảo hiểm xã hội, hoặc yêu cầu quét mã QR, tải và cài đặt ứng dụng không rõ nguồn gốc, thường là tệp đuôi APK.',
          'Người dân được hướng dẫn cấp quyền trợ năng (Accessibility), quyền truy cập và điều khiển thiết bị với lý do hỗ trợ cập nhật, đồng bộ dữ liệu hoặc xác thực thông tin cá nhân. Theo Công an TP Cần Thơ, đây thực chất là thủ đoạn phát tán mã độc nhằm chiếm quyền kiểm soát điện thoại: đối tượng có thể theo dõi thao tác trên màn hình, thu thập thông tin đăng nhập ngân hàng, đọc hoặc can thiệp tin nhắn chứa mã OTP, từ đó thực hiện giao dịch chuyển tiền trái phép.',
          'Một số trường hợp, đối tượng liên tục gọi điện thúc giục, đe dọa hồ sơ sẽ bị hủy, người dân không được hưởng chính sách hoặc mất quyền lợi nếu không thực hiện ngay trong ngày; tâm lý mong hưởng chính sách an sinh, nhất là ở người cao tuổi, người ít tiếp xúc công nghệ, khiến nạn nhân dễ mất cảnh giác.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức: việc thật đi qua kênh nào, việc giả đòi gì',
        bullets: [
          'Việc rà soát đối tượng thụ hưởng, lập danh sách cấp thẻ BHYT diện an toàn khu và tiếp nhận hồ sơ hoàn trả tiền đóng BHYT năm 2026 được triển khai theo quy trình của cơ quan có thẩm quyền, phối hợp giữa UBND cấp xã và cơ quan Bảo hiểm xã hội; thông tin thụ hưởng được thông báo qua chính quyền cơ sở, Ban nhân dân ấp, Trưởng khu vực và các kênh thông tin chính thức.',
          'Lực lượng Công an và cơ quan Bảo hiểm xã hội không yêu cầu người dân cung cấp mật khẩu ngân hàng, mã OTP, thông tin sinh trắc học; không yêu cầu truy cập đường link lạ, cài đặt ứng dụng không rõ nguồn gốc hoặc chuyển tiền để được cấp thẻ, xác minh hồ sơ, cập nhật dữ liệu hay nhận tiền hoàn trả BHYT.',
          'Không cung cấp hình ảnh căn cước, giấy tờ tùy thân, thông tin tài khoản ngân hàng, mật khẩu, mã OTP, dữ liệu sinh trắc học cho người không rõ danh tính; không chuyển tiền theo yêu cầu của người tự xưng là cán bộ để xác minh hoặc hoàn tất thủ tục.',
          'Không truy cập đường link lạ, không quét mã QR không rõ nguồn gốc; không tải, cài đặt ứng dụng hoặc tệp do người lạ gửi qua điện thoại, Zalo, Facebook. Cần dùng VssID hoặc VNeID thì chỉ tải từ kho ứng dụng chính thức; không tùy tiện cấp quyền trợ năng, quyền điều khiển thiết bị hoặc chia sẻ màn hình điện thoại.',
          'Khi có nhu cầu xác minh, liên hệ trực tiếp UBND xã, phường hoặc cơ quan bảo hiểm xã hội cơ sở. Công an TP Cần Thơ cũng nêu tổng đài chăm sóc khách hàng Bảo hiểm xã hội Việt Nam 19009068 và đường dây nóng Bảo hiểm xã hội TP Cần Thơ 02923.891.112 để kiểm tra, tra cứu thông tin.',
          'Đã lỡ cung cấp thông tin, cài ứng dụng lạ hoặc phát hiện giao dịch bất thường: nhanh chóng liên hệ ngân hàng qua kênh chính thức để khóa, bảo vệ tài khoản, đồng thời trình báo cơ quan Công an gần nhất.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: chiếm được điện thoại là chiếm luôn chìa khóa của Fanpage, BM',
        paragraphs: [
          'Crisis Shield phân tích: chi tiết nguy hiểm nhất trong cảnh báo không nằm ở đường link giả hay mã QR, mà ở bước cấp quyền trợ năng và quyền điều khiển thiết bị. Một ứng dụng lạ được cấp các quyền này không còn là một ứng dụng nữa; theo đúng mô tả của Công an TP Cần Thơ, nó có thể theo dõi thao tác trên màn hình, thu thập thông tin đăng nhập và đọc, can thiệp tin nhắn OTP. Với người dân thường, thiệt hại đầu tiên là tài khoản ngân hàng. Với chủ shop, người chạy quảng cáo, quản trị viên Fanpage, chiếc điện thoại đó thường đồng thời là nơi đăng nhập Facebook, Messenger, ứng dụng xác thực hai yếu tố, email giữ quyền BM và cả ứng dụng ngân hàng. Đối tượng không cần đoán mật khẩu Facebook nếu đã nhìn được màn hình và đọc được mã xác thực gửi về cùng một máy: lớp bảo vệ thứ hai sụp đổ vì nó nằm chung nhà với lớp thứ nhất.',
          'Kịch bản BHYT cũng cho thấy một mẫu chung của lừa đảo chiếm tài khoản cuối năm: dùng một chính sách, một quyền lợi, một thủ tục có thật làm vỏ bọc, rồi chèn vào một lỗi đồng bộ dữ liệu và một hạn chót trong ngày. Người nhận không bị hỏi mật khẩu ngay; họ được yêu cầu làm những việc nghe như thủ tục — kết bạn Zalo với cán bộ, mở link dịch vụ công, cài ứng dụng hỗ trợ, bật quyền trợ năng để cán bộ thao tác giúp. Mỗi bước riêng lẻ đều nhỏ, nhưng cộng lại là trao quyền điều khiển điện thoại cho người lạ. Đây cũng là lý do việc đối tượng biết một vài thông tin cá nhân của nạn nhân không chứng minh được gì: thông tin đó có thể đến từ nhiều nguồn rò rỉ, và Công an TP Cần Thơ đã nêu rõ đối tượng dùng chính những thông tin này để tạo lòng tin.',
          'Với chủ Fanpage, BM, bài học thực tế là tách điểm yếu duy nhất. Điện thoại của quản trị viên nên khóa màn hình chắc, không cài ứng dụng ngoài kho chính thức, không cấp quyền trợ năng cho ứng dụng lạ, và mọi yêu cầu cài đặt, chia sẻ màn hình, đọc mã OTP qua điện thoại, Zalo, Facebook đều phải dừng lại bất kể người yêu cầu xưng là cán bộ cơ quan nào. BM, Fanpage nên có ít nhất hai quản trị viên tin cậy trên hai thiết bị khác nhau để một chiếc điện thoại bị chiếm không đồng nghĩa mất toàn bộ tài sản quảng cáo; email giữ quyền quản trị bật xác thực hai yếu tố bằng ứng dụng xác thực, không phụ thuộc duy nhất vào tin nhắn SMS trên cùng một máy. Và khi người thân lớn tuổi trong nhà nhận cuộc gọi về thẻ BHYT, tiền hoàn trả, trợ cấp, việc kiểm chứng rẻ nhất vẫn là gọi lại UBND xã, phường hoặc cơ quan BHXH cơ sở qua số đã biết, đúng như khuyến cáo chính thức.',
        ],
      },
      {
        heading: 'Nhận diện thủ đoạn trong 4 điểm dừng',
        bullets: [
          'Cuộc gọi, tin nhắn Zalo, Facebook tự xưng cán bộ BHXH, UBND, Cảnh sát khu vực báo cấp thẻ BHYT, hoàn tiền BHYT nhưng yêu cầu kết bạn Zalo để hướng dẫn từ xa: dừng, tự liên hệ UBND xã, phường hoặc cơ quan BHXH cơ sở qua kênh chính thức.',
          'Lý do hồ sơ lỗi, chưa kích hoạt mã an toàn khu trên VssID, dữ liệu chưa đồng bộ, tài khoản ngân hàng chưa khớp, kèm thúc giục làm ngay trong ngày kẻo hồ sơ bị hủy, mất quyền lợi: đây đúng là kịch bản Công an TP Cần Thơ mô tả, không phải quy trình thật.',
          'Link có giao diện giống Cổng Dịch vụ công, cơ quan BHXH, mã QR lạ, hoặc yêu cầu tải tệp APK, cài ứng dụng ngoài kho chính thức: không bấm, không quét, không cài; VssID, VNeID chỉ tải từ kho ứng dụng chính thức.',
          'Yêu cầu cấp quyền trợ năng, quyền điều khiển thiết bị, chia sẻ màn hình, đọc mã OTP, cung cấp mật khẩu ngân hàng, sinh trắc học: dừng ngay và ngắt liên lạc; cơ quan Công an và BHXH không yêu cầu những việc này.',
        ],
      },
      {
        heading: 'Việc cần làm ngay nếu đã bấm link, cài APK hoặc cấp quyền trợ năng',
        bullets: [
          'Ngắt kết nối mạng của điện thoại, gỡ ứng dụng lạ vừa cài, thu hồi quyền trợ năng, quyền điều khiển thiết bị đã cấp; nếu không chắc gỡ sạch, cân nhắc sao lưu dữ liệu quan trọng và khôi phục cài đặt gốc sau khi đã giữ bằng chứng.',
          'Từ một thiết bị sạch khác, đổi mật khẩu ngân hàng, Facebook, email, Zalo; đăng xuất các phiên lạ, bật hoặc đặt lại xác thực hai yếu tố, kiểm tra lịch sử đăng nhập.',
          'Liên hệ ngân hàng qua kênh chính thức để khóa, bảo vệ tài khoản và kiểm tra giao dịch bất thường, đúng khuyến cáo của Công an TP Cần Thơ.',
          'Kiểm tra quyền quản trị Fanpage, BM, tài khoản quảng cáo xem có người lạ, thay đổi lạ nào không; thu hồi quyền ứng dụng lạ, cảnh báo bạn bè, khách hàng nếu tài khoản đã bị dùng để nhắn tin lừa đảo.',
          'Giữ bằng chứng: số điện thoại gọi đến, tài khoản Zalo, Facebook, đường link, mã QR, tệp APK, thời gian thao tác, chứng từ giao dịch; trình báo cơ quan Công an gần nhất để được hỗ trợ xác minh.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo của Công an TP Cần Thơ là khuyến cáo phòng ngừa dựa trên phản ánh của quần chúng nhân dân: thông tin công bố mô tả phương thức, thủ đoạn và cách nhận diện, không công bố số nạn nhân, số tiền thiệt hại hay một vụ việc cụ thể tại Cần Thơ. Bài viết này không suy đoán đối tượng đứng sau, cũng không khẳng định mọi cuộc gọi, tin nhắn về thẻ BHYT, hoàn trả BHYT đều là lừa đảo; chính sách cấp thẻ BHYT diện an toàn khu và hoàn trả tiền đóng BHYT là việc thật, nhưng theo đúng cơ quan công an, việc thật đi qua UBND cấp xã, cơ quan BHXH và kênh thông tin chính thức — không đi qua link lạ, tệp APK và quyền trợ năng trên điện thoại của người dân.',
          'Nếu Facebook, Fanpage, BM của bạn bị chiếm quyền sau khi điện thoại bị cài ứng dụng lạ, cấp quyền trợ năng hoặc lộ mã OTP, chi phí đánh giá hồ sơ của Crisis Shield được báo riêng qua tin nhắn sau khi xem bằng chứng, tình trạng quyền quản trị hiện tại và kênh khôi phục chính thức còn dùng được, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['gia-danh-cong-an-huong-dan-vneid-zalo-link-dich-vu-cong-gia-gia-lai-mat-hon-15-ty', 'quang-cao-visa-facebook-file-apk-ma-doc-chiem-dien-thoai-ngan-hang', 'facebook-bi-hack-doi-email-so-dien-thoai'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, chiếm quyền tài khoản' },
  },

  {
    slug: 'thu-moi-giang-sinh-tat-nien-ma-qr-dang-nhap-microsoft-gia-ma-doc-da-nang-canh-bao',
    kind: 'tin-tuc',
    publishedAt: '2026-12-23T13:05:00+07:00',
    sourceLabel: 'Thông tin từ Phòng An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao Công an TP Đà Nẵng ngày 22/12/2026, Báo Công An Đà Nẵng đăng; đối chiếu bản đăng trên Lao Động ngày 23/12/2026',
    sourceUrl: 'https://cadn.com.vn/print/nguoi-dan-canh-giac-thu-doan-phat-tan-ma-doc-bang-chieu-tro-thiep-giang-sinh-qua-tang-cuoi-nam-post362865.html',
    title: 'Thiệp Giáng sinh, thư mời tất niên kèm mã QR đăng nhập Microsoft giả và tệp mã độc: Công an Đà Nẵng cảnh báo 3 thủ đoạn cuối năm',
    description: 'Ngày 22/12/2026, Phòng An ninh mạng Công an TP Đà Nẵng cảnh báo các đối tượng lợi dụng thiệp Giáng sinh, thư mời dự tiệc cuối năm và thông báo quà tặng để phát tán đường dẫn, tệp tin độc hại. Ba thủ đoạn phổ biến gồm: thư mời giả mạo kèm tệp PDF hoặc lời mời lịch Outlook chứa mã QR dẫn tới trang đăng nhập Microsoft giả mạo, có thể dùng logo doanh nghiệp và điền sẵn email công việc để đánh cắp mật khẩu; giả danh siêu thị, thương hiệu bán lẻ tặng thẻ quà, yêu cầu khảo sát và chia sẻ qua Messenger, WhatsApp để phát tán tiếp; và trang tải thiệp chúc mừng giả mạo dụ người dùng Windows tải tệp mã độc, có thể cài phần mềm điều khiển máy tính từ xa. Công an lưu ý các thủ đoạn này có thể biến tướng thành thư mời tất niên, thông báo thưởng Tết, tin nhắn lì xì, vòng quay may mắn bằng tiếng Việt. Bài này ghi lại đúng cảnh báo chính thức, tách riêng phân tích của Crisis Shield về rủi ro với tài khoản công việc, Fanpage và BM khi mật khẩu hoặc máy tính bị chiếm quyền.',
    excerpt: 'Một mã QR trong thư mời dự tiệc có thể dẫn tới trang đăng nhập Microsoft giả mạo đã điền sẵn email công việc; một thiệp chúc mừng tải về có thể cài phần mềm điều khiển máy từ xa. Công an Đà Nẵng chốt điểm dừng: không quét mã QR đăng nhập khi chưa xác thực nguồn gửi, không mở tệp lạ .vhdx, .iso, .img, .js, .vbs, .lnk.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/thu-moi-giang-sinh-tat-nien-ma-qr-dang-nhap-microsoft-gia-ma-doc-da-nang-canh-bao.svg',
    keywords: ['thiệp giáng sinh mã độc công an đà nẵng cảnh báo', 'thư mời tất niên mã qr đăng nhập microsoft giả mạo', 'giả danh siêu thị tặng quà messenger whatsapp lừa đảo', 'tải thiệp chúc mừng chứa mã độc điều khiển máy tính', 'thông báo thưởng tết lì xì vòng quay may mắn lừa đảo'],
    tags: ['Lừa đảo', 'Bị hack', 'Giả mạo thương hiệu'],
    intro: [
      'Ngày 22/12/2026, Phòng An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao Công an TP Đà Nẵng cho biết các đối tượng xấu đang gia tăng phát tán đường dẫn, tệp tin độc hại nhằm đánh cắp mật khẩu, chiếm quyền kiểm soát máy tính của người dùng, lợi dụng nhu cầu gửi thư mời, thiệp chúc mừng và thông báo quà tặng dịp cuối năm. Cảnh báo được Báo Công An Đà Nẵng đăng cùng ngày và Lao Động đăng lại ngày 23/12/2026.',
      'Điểm đáng chú ý là cả ba thủ đoạn đều khoác áo một việc bình thường của mùa lễ: nhận thư mời dự tiệc, nhận quà tri ân của siêu thị, tải thiệp chúc mừng gửi bạn bè. Người nhận không bị yêu cầu chuyển tiền ngay, mà bị dẫn tới một thao tác quen thuộc hơn nhiều — quét mã QR để đăng nhập, chia sẻ thông tin qua Messenger, WhatsApp để nhận thưởng, hoặc tải một tệp thiệp về máy. Bài viết dưới đây ghi lại đúng thông tin Công an TP Đà Nẵng đã công bố, rồi tách riêng phần phân tích của Crisis Shield: vì sao mất mật khẩu tài khoản công việc hoặc mất quyền điều khiển máy tính lại kéo theo rủi ro cho Facebook, Fanpage, BM, và điểm nào là lúc phải dừng lại ngay.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Công an TP Đà Nẵng đã công bố ngày 22/12/2026',
        bullets: [
          'Thủ đoạn thứ nhất — giả mạo thư mời dự tiệc: đối tượng gửi tệp PDF hoặc lời mời lịch Outlook kèm mã QR dẫn đến trang đăng nhập Microsoft giả mạo. Trang web có thể sử dụng logo doanh nghiệp, điền sẵn email công việc của người nhận, từ đó dẫn dụ người dùng cung cấp mật khẩu tài khoản để chiếm quyền.',
          'Thủ đoạn thứ hai — giả danh siêu thị, thương hiệu bán lẻ tặng quà: người dùng được mời tham gia khảo sát, thông báo trúng thẻ quà tặng nhưng phải chia sẻ thông tin qua WhatsApp hoặc Messenger mới được nhận thưởng. Đây là cách dụ người dùng tương tác, tiếp tục phát tán nội dung lừa đảo đến nhiều người khác.',
          'Thủ đoạn thứ ba — trang tải thiệp chúc mừng giả mạo: đối tượng tạo các trang tải thiệp giả, hướng dẫn người dùng Windows tải về tệp chứa mã độc. Khi được mở hoặc thực thi, mã độc có thể cài đặt phần mềm điều khiển máy tính từ xa, tạo điều kiện cho đối tượng kiểm soát thiết bị và khai thác thông tin cá nhân.',
          'Theo cơ quan công an, các thủ đoạn này không chỉ xuất hiện dưới hình thức thiệp Giáng sinh mà còn có thể biến tướng thành thư mời tất niên, thông báo thưởng Tết, tin nhắn lì xì, vòng quay may mắn bằng tiếng Việt để tiếp cận người dùng trong nước.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức của Phòng An ninh mạng Công an TP Đà Nẵng',
        bullets: [
          'Cảnh giác với thư mời, thiệp chúc mừng được gửi từ địa chỉ lạ hoặc có nội dung chung chung; không tùy tiện truy cập đường dẫn, mở tệp đính kèm trong thư chúc mừng, thông báo trúng thưởng từ nguồn không rõ ràng.',
          'Khi còn phân vân, chủ động liên hệ người gửi qua kênh khác để xác minh thông tin trước khi bấm link, quét mã hay mở tệp.',
          'Tuyệt đối không quét mã QR trong email để đăng nhập tài khoản công việc khi chưa xác thực được nguồn gửi.',
          'Không mở các tệp tin không rõ nguồn gốc có đuôi .vhdx, .iso, .img, .js, .vbs, .lnk; không cấp quyền chạy các chương trình, phần mềm không đáng tin cậy.',
          'Chủ động kiểm tra, xác minh trước khi truy cập đường dẫn hoặc tải tệp đính kèm; ý thức tự bảo vệ thông tin cá nhân, tài khoản và thiết bị là giải pháp quan trọng để phòng ngừa mất an toàn thông tin.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: mất một mật khẩu, mất cả chuỗi tài khoản phía sau',
        paragraphs: [
          'Crisis Shield phân tích: thủ đoạn mã QR trong thư mời nguy hiểm ở chỗ nó đổi thiết bị và đổi ngữ cảnh kiểm chứng. Email đến trên máy tính, nhưng mã QR buộc người nhận cầm điện thoại lên quét; trên màn hình điện thoại nhỏ, địa chỉ trang đăng nhập giả mạo khó nhìn kỹ hơn, logo doanh nghiệp và email công việc đã điền sẵn lại tạo cảm giác đây đúng là trang nội bộ của công ty. Người dùng chỉ còn một việc tưởng như thủ tục — nhập mật khẩu để xem thư mời — và mật khẩu đó chính là thứ đối tượng cần. Một tài khoản Microsoft công việc bị chiếm không dừng ở hộp thư: nó thường là chìa khóa đặt lại mật khẩu của nhiều dịch vụ khác, là nơi chứa lịch, tài liệu, danh bạ đồng nghiệp để đối tượng gửi tiếp thư mời giả mạo từ một địa chỉ thật, và với nhiều doanh nghiệp nhỏ, email công việc cũng là email giữ quyền quản trị Fanpage, BM, tài khoản quảng cáo. Chiếm được email, đối tượng có đường đặt lại mật khẩu Facebook, gỡ xác thực hai yếu tố qua các luồng khôi phục, hoặc đơn giản là đọc mã, đọc thông báo bảo mật gửi về hộp thư để đi trước chủ tài khoản một bước.',
          'Thủ đoạn thứ hai và thứ ba tấn công theo hai hướng khác nhưng cùng một logic mùa lễ. Giả danh siêu thị tặng thẻ quà, yêu cầu chia sẻ qua Messenger, WhatsApp biến chính người dùng thành kênh phát tán: nội dung lừa đảo đến với bạn bè từ một tài khoản thật, một người quen thật, nên lớp cảnh giác đầu tiên bị vô hiệu. Còn thiệp chúc mừng chứa mã độc nhắm thẳng vào máy tính — nơi nhiều chủ shop, người chạy quảng cáo đang đăng nhập sẵn Facebook, BM, tài khoản quảng cáo, ngân hàng. Phần mềm điều khiển từ xa cài được lên máy đó có thể khai thác thông tin cá nhân và, theo phân tích của Crisis Shield, đe dọa trực tiếp các phiên đăng nhập đang mở, vì đối tượng không cần mật khẩu nếu đã ngồi được vào đúng chiếc máy đang giữ phiên. Cả ba thủ đoạn đều không cần người dùng ham tiền; chúng chỉ cần người dùng đang bận, đang vui mùa lễ và làm một thao tác quen thuộc mà không xác thực nguồn gửi — đúng điểm Công an Đà Nẵng nhấn mạnh.',
          'Với chủ Fanpage, BM, bài học thực tế là tách quyền quản trị khỏi một điểm yếu duy nhất. Email giữ quyền quản trị nên bật xác thực hai yếu tố và không dùng chung mật khẩu với bất kỳ dịch vụ nào; máy tính dùng để quản trị Fanpage, chạy quảng cáo không nên là máy tải thiệp, mở tệp đính kèm lạ, cài phần mềm không rõ nguồn gốc. BM nên có ít nhất hai quản trị viên tin cậy để một tài khoản bị chiếm không đồng nghĩa mất toàn bộ tài sản quảng cáo, và mọi thư mời, thông báo thưởng, quà tặng yêu cầu đăng nhập, quét mã, chia sẻ để nhận thưởng đều phải được xác minh qua kênh khác — gọi điện, nhắn tin trực tiếp cho người gửi qua kênh đã biết — trước khi thao tác, đúng như khuyến cáo chính thức.',
        ],
      },
      {
        heading: 'Nhận diện 3 thủ đoạn trong 4 điểm dừng',
        bullets: [
          'Thư mời dự tiệc, tất niên kèm mã QR yêu cầu quét để đăng nhập tài khoản công việc: dừng, không quét; liên hệ người gửi qua kênh khác để xác minh, và tự mở trang đăng nhập chính thức nếu thật sự cần đăng nhập.',
          'Trang đăng nhập có logo doanh nghiệp, điền sẵn email của bạn nhưng đến từ mã QR, đường link trong email lạ: logo và email điền sẵn không chứng minh trang thật; đây đúng là dấu hiệu Công an Đà Nẵng mô tả.',
          'Thông báo trúng thẻ quà tặng, quà tri ân của siêu thị, thương hiệu nhưng phải khảo sát, chia sẻ qua Messenger, WhatsApp mới được nhận: không chia sẻ, không nhập thông tin; kiểm tra chương trình trên kênh chính thức của thương hiệu.',
          'Trang tải thiệp chúc mừng yêu cầu tải tệp về máy, nhất là tệp đuôi .vhdx, .iso, .img, .js, .vbs, .lnk hoặc yêu cầu cấp quyền chạy phần mềm: không tải, không mở, không cấp quyền.',
        ],
      },
      {
        heading: 'Việc cần làm ngay nếu đã quét mã, nhập mật khẩu hoặc mở tệp lạ',
        bullets: [
          'Đổi mật khẩu tài khoản công việc và mọi tài khoản dùng chung mật khẩu đó từ một thiết bị sạch; đăng xuất các phiên lạ, bật xác thực hai yếu tố, kiểm tra quy tắc chuyển tiếp thư và thiết bị đã đăng nhập trong hộp thư.',
          'Nếu đã mở tệp thiệp lạ trên máy tính: ngắt mạng máy đó, không đăng nhập thêm tài khoản quan trọng trên máy, quét mã độc bằng phần mềm bảo mật tin cậy và cân nhắc cài lại hệ điều hành nếu có dấu hiệu bị điều khiển từ xa.',
          'Đổi mật khẩu Facebook, email giữ quyền Fanpage, BM từ thiết bị sạch; kiểm tra quản trị viên Fanpage, BM, tài khoản quảng cáo xem có người lạ, thay đổi lạ nào không; thu hồi quyền ứng dụng lạ.',
          'Giữ bằng chứng: email, tệp PDF, lời mời lịch, mã QR, đường link, tệp đã tải, thời gian thao tác; cảnh báo đồng nghiệp, bạn bè trong danh sách đã bị chia sẻ nội dung lừa đảo để họ không bấm tiếp.',
          'Báo bộ phận IT của doanh nghiệp nếu tài khoản công việc bị liên quan, và trình báo cơ quan công an nếu có thiệt hại tài sản hoặc bị chiếm quyền tài khoản, thiết bị.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo của Công an TP Đà Nẵng là khuyến cáo phòng ngừa dịp cuối năm: thông tin công bố mô tả ba thủ đoạn phổ biến và cách nhận diện, không công bố số nạn nhân, số tiền thiệt hại hay một vụ việc cụ thể tại Đà Nẵng. Bài viết này không suy đoán đối tượng đứng sau, cũng không khẳng định mọi thư mời, thiệp chúc mừng, chương trình tặng quà dịp lễ đều là lừa đảo; điều cảnh báo chứng minh là các hình thức quen thuộc của mùa Giáng sinh, tất niên, thưởng Tết đang bị dùng làm vỏ bọc để đánh cắp mật khẩu và cài mã độc, và điểm kiểm chứng rẻ nhất vẫn là xác thực nguồn gửi qua kênh khác trước khi quét mã, bấm link hay mở tệp.',
          'Nếu Facebook, Fanpage, BM của bạn bị chiếm quyền sau khi nhập mật khẩu vào trang giả mạo, chia sẻ link lừa đảo hoặc mở tệp mã độc trên máy quản trị, chi phí đánh giá hồ sơ của Crisis Shield được báo riêng qua tin nhắn sau khi xem bằng chứng, tình trạng quyền quản trị hiện tại và kênh khôi phục chính thức còn dùng được, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['facebook-bi-hack-doi-email-so-dien-thoai', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'link-tra-cuu-thuong-tet-zalo-messenger-gia-mao-nhan-su-chiem-tai-khoan'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, chiếm quyền tài khoản' },
  },

  {
    slug: 'facebook-dinh-chi-180-ngay-dang-chay-quang-cao-chien-dich-co-tiep-tuc-khong',
    kind: 'huong-dan',
    publishedAt: '2026-12-23T09:45:00+07:00',
    title: 'Facebook bị đình chỉ 180 ngày khi đang chạy quảng cáo: chiến dịch còn chạy, có bị trừ tiền tiếp không?',
    description: 'Tài khoản cá nhân bị đình chỉ 180 ngày trong lúc Fanpage, BM và tài khoản quảng cáo đang chạy chiến dịch. Bài này tách rõ quyền của tài khoản cá nhân bị đình chỉ, trạng thái chiến dịch đang chạy, việc trừ tiền thẻ và những việc quản trị viên còn lại cần làm ngay để không mất ngân sách.',
    excerpt: 'Đình chỉ tài khoản cá nhân không tự động tắt mọi chiến dịch của BM. Nếu bạn là quản trị viên duy nhất, quảng cáo có thể vẫn chạy và vẫn trừ tiền trong khi bạn không vào tắt được — đây là rủi ro cần xử lý trong ngày đầu tiên.',
    category: 'Đình chỉ / khóa tài khoản',
    readTime: '7 phút',
    image: '/article-images/facebook-dinh-chi-180-ngay-dang-chay-quang-cao-chien-dich-co-tiep-tuc-khong.svg',
    keywords: ['facebook đình chỉ 180 ngày đang chạy quảng cáo', 'tài khoản bị đình chỉ quảng cáo còn chạy không', 'bm còn chạy quảng cáo khi admin bị đình chỉ', 'tắt quảng cáo khi tài khoản facebook bị đình chỉ'],
    tags: ['Đình chỉ 180 ngày', 'Fanpage / BM', 'Quảng cáo'],
    intro: [
      'Chủ shop, người chạy quảng cáo thuê và quản trị viên Fanpage thường phát hiện tài khoản cá nhân bị đình chỉ 180 ngày đúng lúc chiến dịch đang tiêu ngân sách. Câu hỏi đầu tiên không phải là kháng nghị thế nào, mà là: quảng cáo còn chạy không, thẻ còn bị trừ tiền không, và ai tắt được chiến dịch khi người giữ quyền không đăng nhập được nữa.',
      'Bài này tách ba lớp khác nhau mà nhiều người gộp làm một: tài khoản cá nhân bị đình chỉ, quyền quản trị trên Fanpage/BM, và tài khoản quảng cáo đang chạy. Hiểu đúng ba lớp này giúp bạn quyết định việc nào làm ngay trong vài giờ đầu, việc nào chờ kết quả kháng nghị, và tránh lỗi tốn tiền nhất là để chiến dịch chạy tiếp mà không ai kiểm soát được.',
    ],
    sections: [
      {
        heading: 'Đình chỉ tài khoản cá nhân không đồng nghĩa tắt quảng cáo của BM',
        bullets: [
          'Đình chỉ 180 ngày áp lên tài khoản cá nhân: bạn không đăng nhập, không kháng nghị ngoài luồng được phép và không thao tác được trên các tài sản mà tài khoản đó giữ quyền.',
          'Tài khoản quảng cáo thuộc BM là một tài sản riêng. Nếu BM còn quản trị viên khác đang hoạt động, chiến dịch thường vẫn chạy bình thường cho tới khi có người tắt hoặc ngân sách, lịch chạy kết thúc.',
          'Nếu bạn là quản trị viên duy nhất của BM và Fanpage, chiến dịch đang chạy có thể tiếp tục phân phối và trừ tiền theo cài đặt cũ, trong khi bạn không vào xem, sửa hay tắt được.',
          'Ngược lại, nếu Meta đồng thời hạn chế tài khoản quảng cáo hoặc BM vì lý do chính sách, chiến dịch sẽ dừng vì hạn chế đó, không phải vì đình chỉ cá nhân. Hai thông báo này cần đọc riêng, đừng suy ra từ nhau.',
        ],
      },
      {
        heading: 'Thẻ và số dư quảng cáo có bị trừ tiếp không?',
        paragraphs: [
          'Cơ chế thanh toán quảng cáo chạy theo chi tiêu thực tế của tài khoản quảng cáo. Khi chiến dịch còn phân phối, chi phí vẫn phát sinh và vẫn được ghi vào phương thức thanh toán đã gắn, bất kể tài khoản cá nhân của quản trị viên có đăng nhập được hay không. Đây là lý do nhiều chủ shop bị trừ tiền nhiều ngày sau khi tài khoản bị đình chỉ mà không hiểu vì sao.',
          'Số dư trả trước đã nạp vào tài khoản quảng cáo cũng bị tiêu dần theo chiến dịch đang chạy. Số dư còn lại không tự hoàn về thẻ chỉ vì tài khoản cá nhân bị đình chỉ; việc hoàn, chuyển số dư phải theo chính sách thanh toán của Meta và thường cần quyền truy cập hợp lệ vào tài khoản quảng cáo.',
        ],
      },
      {
        heading: 'Việc cần làm trong ngày đầu tiên',
        bullets: [
          'Xác định ngay BM và Fanpage còn quản trị viên nào khác đăng nhập được không. Nếu còn, nhờ người đó kiểm tra Trình quản lý quảng cáo, tắt hoặc giảm ngân sách các chiến dịch không còn kiểm soát được chất lượng, đồng thời chụp lại số liệu chi tiêu.',
          'Nếu không còn quản trị viên nào, ghi lại thời điểm phát hiện đình chỉ, danh sách chiến dịch đang chạy, ngân sách ngày và phương thức thanh toán đang gắn để đối chiếu hóa đơn sau này.',
          'Liên hệ ngân hàng hỏi về giao dịch quảng cáo phát sinh sau thời điểm mất quyền kiểm soát. Không tự ý báo gian lận cho các khoản chi tiêu thật của chính mình, vì tranh chấp sai có thể khiến tài khoản quảng cáo bị khóa thanh toán và khó khôi phục hơn.',
          'Bắt đầu kháng nghị đình chỉ 180 ngày qua luồng chính thức ngay, vì thời gian chờ xét duyệt là thời gian chiến dịch vẫn có thể chạy mà bạn không kiểm soát được.',
        ],
      },
      {
        heading: 'Lỗi làm mất tiền và mất cơ hội thường gặp',
        bullets: [
          'Chờ kháng nghị xong mới nghĩ tới quảng cáo, trong khi chiến dịch ngân sách lớn vẫn chạy nhiều ngày không ai tối ưu, tắt bài kém hiệu quả.',
          'Nhờ người lạ đăng nhập bằng tài khoản của mình để tắt quảng cáo, đưa mật khẩu hoặc mã xác thực cho dịch vụ không rõ ràng — vừa mất tài khoản, vừa không chứng minh được quyền sở hữu BM.',
          'Tạo tài khoản cá nhân mới rồi xin cấp quyền BM ngay khi tài khoản cũ đang đình chỉ, khiến hệ thống liên kết và hạn chế lan sang tài khoản mới.',
          'Báo ngân hàng hủy mọi giao dịch Meta mà không phân biệt chi tiêu thật, dẫn tới nợ thanh toán và tài khoản quảng cáo bị vô hiệu hóa vì thanh toán.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết',
        paragraphs: [
          'Không ai ngoài Meta quyết định được thời gian xét duyệt kháng nghị đình chỉ 180 ngày, và không có cách hợp lệ nào để đăng nhập thay tài khoản đang đình chỉ nhằm tắt quảng cáo. Nếu bạn là quản trị viên duy nhất, khả năng can thiệp vào chiến dịch trong lúc chờ kháng nghị rất hạn chế; vì vậy việc phân quyền dự phòng cho BM, Fanpage phải làm trước khi sự cố xảy ra, không phải sau.',
          'Crisis Shield không yêu cầu mật khẩu hay mã xác thực của khách. Mọi xử lý đều đi qua kênh chính thức của Meta và giấy tờ, bằng chứng quyền sở hữu mà chủ tài sản cung cấp được.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Quảng cáo còn chạy thì có nghĩa tài khoản sắp được mở lại không? Không. Chiến dịch chạy là trạng thái của tài khoản quảng cáo, không phải tín hiệu về kết quả kháng nghị cá nhân.',
          'Tôi tắt thẻ ngân hàng thì sao? Việc khóa thẻ có thể dừng trừ tiền nhưng để lại khoản nợ chi tiêu đã phát sinh và nguy cơ tài khoản quảng cáo bị hạn chế thanh toán. Hãy cân nhắc với ngân hàng và ghi lại toàn bộ chi tiêu trước khi quyết định.',
          'Sau khi kháng nghị thành công, chiến dịch có tự chạy lại không? Tùy trạng thái lúc đó: chiến dịch hết lịch, hết ngân sách hoặc đã bị tắt sẽ không tự khôi phục nguyên trạng. Cần kiểm tra lại từng chiến dịch khi lấy lại quyền.',
        ],
      },
    ],
    related: ['quan-tri-vien-duy-nhat-fanpage-bi-dinh-chi-180-ngay', 'tai-khoan-quang-cao-bi-han-che-bm-bi-khoa', 'facebook-dinh-chi-180-ngay-khang-nghi'],
    serviceLink: { href: '/services/mat-quyen-bm-tai-khoan-quang-cao', label: 'Xem dịch vụ xử lý mất quyền BM, tài khoản quảng cáo bị hạn chế' },
  },
  {
    slug: 'khang-nghi-facebook-180-ngay-cccd-het-han-dang-lam-lai',
    kind: 'huong-dan',
    publishedAt: '2026-12-23T09:50:00+07:00',
    title: 'Kháng nghị Facebook đình chỉ 180 ngày khi CCCD hết hạn hoặc đang làm lại: chờ thẻ mới hay nộp giấy tờ khác?',
    description: 'CCCD hết hạn, đang chờ cấp lại hoặc chưa nhận thẻ mới đúng lúc Facebook đình chỉ 180 ngày và yêu cầu giấy tờ. Bài này giải thích rủi ro nộp giấy tờ hết hạn, giấy tờ thay thế có thể dùng, cách tính hạn 180 ngày để không chờ quá lâu và lỗi khiến hồ sơ bị từ chối.',
    excerpt: 'Chờ CCCD mới quá lâu có thể ăn hết hạn kháng nghị 180 ngày, nhưng nộp giấy tờ hết hạn, mờ hoặc không khớp cũng dễ bị từ chối. Cần cân hai rủi ro này theo thời gian còn lại, không chờ vô định.',
    category: 'Đình chỉ / khóa tài khoản',
    readTime: '6 phút',
    image: '/article-images/khang-nghi-facebook-180-ngay-cccd-het-han-dang-lam-lai.svg',
    keywords: ['kháng nghị facebook cccd hết hạn', 'facebook đình chỉ 180 ngày đang làm lại cccd', 'nộp giấy tờ hết hạn kháng nghị facebook', 'chưa có cccd mới kháng nghị tài khoản facebook'],
    tags: ['Đình chỉ 180 ngày', 'Giấy tờ / xác minh', 'Kháng nghị'],
    intro: [
      'Không ít người bị Facebook đình chỉ 180 ngày đúng lúc căn cước công dân đã hết hạn, đang chờ cấp đổi hoặc đã nộp hồ sơ làm lại nhưng chưa nhận thẻ. Họ đứng giữa hai lựa chọn đều có rủi ro: nộp ngay giấy tờ hết hạn có thể bị hệ thống từ chối, còn chờ thẻ mới thì hạn kháng nghị 180 ngày vẫn trôi mỗi ngày.',
      'Bài này giúp bạn quyết định theo thời gian còn lại và giấy tờ thay thế đang có trong tay, thay vì chờ vô định hoặc nộp bừa một ảnh giấy tờ không đạt. Nguyên tắc xuyên suốt vẫn là giấy tờ thật, thuộc về chính chủ tài khoản, khớp tên và ngày sinh trên hồ sơ.',
    ],
    sections: [
      {
        heading: 'Vì sao giấy tờ hết hạn dễ bị từ chối',
        bullets: [
          'Hệ thống xác minh của Meta đọc tên, ngày sinh, ảnh chân dung và tính còn hiệu lực của giấy tờ. Giấy tờ đã hết hạn có thể bị đánh giá là không còn giá trị xác minh, dù thông tin trên đó vẫn đúng là của bạn.',
          'Ảnh chụp giấy tờ hết hạn thường đi kèm thẻ cũ đã mòn, mờ, mất góc hoặc số bị che, làm tăng khả năng bị từ chối vì chất lượng ảnh chứ không chỉ vì hạn.',
          'Mỗi lần nộp hồ sơ không đạt đều tốn thời gian chờ xét duyệt. Nộp nhiều lần giấy tờ yếu có thể làm bạn mất dần cơ hội trong hạn 180 ngày.',
        ],
      },
      {
        heading: 'Giấy tờ thay thế có thể cân nhắc',
        bullets: [
          'Hộ chiếu còn hạn mang tên và ngày sinh khớp hồ sơ Facebook thường là lựa chọn thay thế mạnh nhất khi CCCD đang làm lại.',
          'Giấy phép lái xe còn hạn, rõ ảnh và thông tin, có thể được hệ thống chấp nhận trong một số luồng xác minh danh tính.',
          'Giấy hẹn trả kết quả cấp CCCD, xác nhận của cơ quan công an về việc đang làm lại thẻ không phải giấy tờ tùy thân có ảnh theo chuẩn xác minh của Meta; đừng kỳ vọng hệ thống tự hiểu và chấp nhận các giấy này thay thẻ.',
          'Tuyệt đối không dùng giấy tờ của người thân, không sửa ảnh giấy tờ, không mua giấy tờ giả. Một hồ sơ gian dối có thể khiến tài khoản mất cơ hội kháng nghị vĩnh viễn.',
        ],
      },
      {
        heading: 'Tính thời gian: chờ thẻ mới bao lâu là quá lâu?',
        paragraphs: [
          'Hạn kháng nghị đình chỉ 180 ngày tính từ thời điểm Meta thông báo, không dừng lại vì bạn đang chờ giấy tờ. Nếu thẻ mới dự kiến nhận trong vài ngày và hạn còn dài, chờ thẻ còn hạn, chụp rõ nét thường cho hồ sơ sạch hơn. Nếu thời gian chờ không chắc chắn, đã trôi qua phần lớn hạn, hoặc cơ quan cấp thẻ hẹn kéo dài, bạn cần nộp bằng giấy tờ thay thế còn hạn tốt nhất đang có thay vì để hạn trôi hết.',
          'Hãy ghi lại ngày bắt đầu đình chỉ, ngày hết hạn kháng nghị hiển thị trong thông báo và ngày hẹn nhận thẻ. Ba mốc này quyết định lựa chọn, không phải cảm giác chờ thêm vài hôm nữa cũng không sao.',
        ],
      },
      {
        heading: 'Cách nộp để tăng cơ hội được chấp nhận',
        bullets: [
          'Chụp giấy tờ trên nền phẳng, đủ sáng, không lóa, thấy trọn bốn góc, không che số, không dùng ảnh chụp màn hình hay ảnh đã qua chỉnh sửa.',
          'Tên và ngày sinh trên giấy tờ phải khớp hồ sơ tài khoản. Nếu tài khoản dùng biệt danh hoặc khai sai ngày sinh, xử lý vấn đề khớp thông tin trước, đừng chỉ đổi giấy tờ.',
          'Video selfie, nếu được yêu cầu, quay bằng chính khuôn mặt chủ tài khoản, đủ sáng, làm đúng động tác hệ thống hướng dẫn.',
          'Giữ lại ảnh giấy tờ đã nộp, thời gian nộp và thông báo phản hồi để đối chiếu nếu cần bổ sung.',
        ],
      },
      {
        heading: 'Giới hạn thật',
        paragraphs: [
          'Meta không công bố danh sách giấy tờ Việt Nam được chấp nhận cho từng luồng kháng nghị, và kết quả có thể khác nhau theo loại đình chỉ, lịch sử tài khoản và chất lượng hồ sơ. Không ai cam kết được giấy tờ thay thế chắc chắn qua, cũng như không ai rút ngắn được thời gian cấp CCCD hay thời gian Meta xét duyệt.',
          'Crisis Shield không yêu cầu mật khẩu, mã xác thực và không nhận làm giấy tờ giả dưới bất kỳ hình thức nào. Giá dịch vụ, nếu cần hỗ trợ, báo riêng qua tin nhắn sau khi xem tình trạng thật của tài khoản.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'CCCD hết hạn nhưng tên, ngày sinh vẫn đúng thì nộp có sao không? Vẫn có rủi ro bị từ chối vì giấy tờ không còn hiệu lực. Nếu có hộ chiếu hoặc giấy phép lái xe còn hạn khớp thông tin, ưu tiên giấy còn hạn.',
          'Đang làm lại CCCD, chỉ có giấy hẹn thì làm gì? Kiểm tra hạn kháng nghị còn bao lâu. Còn dài và sắp nhận thẻ thì chờ thẻ thật; hạn sắp hết thì nộp giấy tờ thay thế còn hạn tốt nhất đang có, đừng để quá hạn.',
          'Nộp một lần bị từ chối rồi còn nộp lại được không? Tùy luồng và số lần hệ thống cho phép. Vì vậy lần nộp đầu nên dùng giấy tờ tốt nhất, tránh nộp thử bằng giấy tờ yếu.',
        ],
      },
    ],
    related: ['khang-nghi-facebook-180-ngay-bang-ho-chieu-gplx-thay-cccd', 'giay-to-khong-khop-ten-ngay-sinh-khang-nghi-facebook', 'anh-giay-to-mo-cat-goc-selfie-khong-duoc-chap-nhan-facebook'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },
  {
    slug: 'facebook-dinh-chi-180-ngay-messenger-con-dung-duoc-khong',
    kind: 'huong-dan',
    publishedAt: '2026-12-23T09:55:00+07:00',
    title: 'Facebook bị đình chỉ 180 ngày, Messenger còn dùng được không? Bạn bè còn thấy trang cá nhân không?',
    description: 'Khi Facebook bị đình chỉ 180 ngày, Messenger, trang cá nhân, bài viết và tin nhắn cũ hiển thị thế nào với bạn bè và khách hàng. Bài này giải thích trạng thái hiển thị thường gặp, việc không nên tạo tài khoản mới để nhắn thay và cách giữ liên lạc với khách trong lúc chờ kháng nghị.',
    excerpt: 'Đình chỉ 180 ngày thường khóa cả quyền dùng Messenger bằng tài khoản đó và làm trang cá nhân biến mất khỏi tìm kiếm của người khác. Hiểu đúng trạng thái này giúp bạn không hoảng loạn tạo tài khoản mới làm hỏng kháng nghị.',
    category: 'Đình chỉ / khóa tài khoản',
    readTime: '6 phút',
    image: '/article-images/facebook-dinh-chi-180-ngay-messenger-con-dung-duoc-khong.svg',
    keywords: ['facebook đình chỉ 180 ngày messenger còn dùng được không', 'tài khoản facebook bị đình chỉ bạn bè còn thấy không', 'messenger bị đình chỉ 180 ngày', 'trang cá nhân biến mất khi facebook đình chỉ'],
    tags: ['Đình chỉ 180 ngày', 'Messenger', 'Kháng nghị'],
    intro: [
      'Người bán hàng, chủ Fanpage và người làm việc qua Messenger thường hỏi ngay khi nhận thông báo đình chỉ 180 ngày: Messenger còn nhắn được không, khách còn thấy trang cá nhân và tin nhắn cũ không, có nên tạo tài khoản mới để liên lạc tạm không. Đây là những câu hỏi thực tế vì chậm liên lạc vài ngày có thể mất đơn hàng và mất khách.',
      'Bài này mô tả trạng thái hiển thị thường gặp khi tài khoản bị đình chỉ, phân biệt điều bạn nhìn thấy khi cố đăng nhập với điều bạn bè, khách hàng nhìn thấy từ bên ngoài, và cách giữ liên lạc an toàn trong lúc chờ kháng nghị mà không tự làm hại hồ sơ.',
    ],
    sections: [
      {
        heading: 'Messenger bằng tài khoản bị đình chỉ',
        bullets: [
          'Messenger gắn với tài khoản Facebook bị đình chỉ thường không đăng nhập, không gửi và không nhận tin nhắn mới được trong thời gian đình chỉ.',
          'Ứng dụng Messenger có thể vẫn hiện danh sách hội thoại cũ trên máy một thời gian do dữ liệu đã tải, nhưng đó không phải quyền sử dụng thật; gửi tin sẽ lỗi hoặc yêu cầu đăng nhập lại.',
          'Đừng cố đăng nhập lặp lại trên nhiều thiết bị, đổi mạng liên tục để tìm cách vào Messenger. Việc này không mở lại tài khoản và có thể làm hồ sơ bảo mật xấu thêm.',
        ],
      },
      {
        heading: 'Bạn bè và khách hàng nhìn thấy gì?',
        bullets: [
          'Trang cá nhân của tài khoản bị đình chỉ thường không còn xuất hiện trong tìm kiếm, bạn bè bấm vào tên có thể thấy trang không khả dụng hoặc nội dung không hiển thị.',
          'Hội thoại cũ phía người đối diện thường vẫn còn trong hộp thư của họ, nhưng tên và ảnh đại diện có thể hiển thị dạng người dùng Facebook, không bấm vào trang cá nhân được.',
          'Bài viết, bình luận, lượt thích gắn với tài khoản bị đình chỉ có thể bị ẩn khỏi hiển thị công khai trong thời gian đình chỉ. Khi tài khoản được khôi phục, phần lớn nội dung thường hiển thị lại, nhưng không ai cam kết khôi phục nguyên vẹn mọi thứ.',
          'Fanpage mà tài khoản này quản trị không biến mất theo tài khoản cá nhân, miễn là Fanpage còn quản trị viên khác hoặc vẫn đang hoạt động bình thường.',
        ],
      },
      {
        heading: 'Giữ liên lạc với khách trong lúc chờ kháng nghị',
        bullets: [
          'Dùng kênh chính thức khác của chính bạn hoặc doanh nghiệp: số điện thoại, Zalo, email, Fanpage còn quản trị viên, website. Thông báo ngắn gọn tài khoản đang bị đình chỉ, đang kháng nghị qua kênh chính thức và kênh liên lạc tạm thời.',
          'Không tạo tài khoản Facebook mới trùng tên để nhắn cho khách rồi xin lại quyền Fanpage, BM trong lúc tài khoản cũ đang đình chỉ. Tài khoản mới có thể bị liên kết, hạn chế và làm phức tạp hồ sơ kháng nghị.',
          'Không nhờ người lạ, dịch vụ không rõ ràng đăng nhập hộ để đọc tin nhắn khách. Crisis Shield và bất kỳ đơn vị uy tín nào cũng không cần mật khẩu, mã xác thực của bạn.',
          'Lưu lại danh sách khách, đơn hàng đang chờ từ nguồn ngoài Facebook nếu có, để chủ động liên lạc thay vì phụ thuộc hộp thư bị khóa.',
        ],
      },
      {
        heading: 'Lỗi thường gặp làm mất cơ hội',
        bullets: [
          'Tạo nhiều tài khoản mới liên tiếp để nhắn tin thay, khiến hệ thống đánh dấu hành vi né tránh đình chỉ.',
          'Tin lời hứa mở Messenger riêng trong vài giờ bằng cách đưa mật khẩu, mã xác thực, rồi mất luôn quyền kiểm soát tài khoản và Fanpage.',
          'Bỏ quên hạn kháng nghị 180 ngày vì mải xử lý liên lạc tạm thời. Liên lạc tạm chỉ là giải pháp ngắn hạn, kháng nghị đúng hạn mới quyết định tài khoản có trở lại hay không.',
        ],
      },
      {
        heading: 'Giới hạn thật',
        paragraphs: [
          'Trạng thái hiển thị có thể khác nhau theo loại đình chỉ, độ tuổi tài khoản và chính sách Meta tại thời điểm đó. Không có cách hợp lệ nào để dùng Messenger của tài khoản đang đình chỉ trước khi Meta xét duyệt xong, và không ai cam kết được ngày tài khoản trở lại.',
          'Nếu tài khoản chứa đơn hàng, dữ liệu khách hàng quan trọng, hãy chuẩn bị phương án liên lạc dự phòng ngay và bắt đầu kháng nghị sớm thay vì chờ tới gần hết hạn.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Khách nhắn vào Messenger cũ thì tin có tới khi tài khoản mở lại không? Tin nhắn gửi trong thời gian đình chỉ có thể không được giao hoặc không hiển thị đầy đủ sau khôi phục. Đừng hứa với khách rằng mọi tin sẽ còn nguyên.',
          'Bạn bè không thấy trang cá nhân có phải tài khoản đã bị xóa vĩnh viễn không? Không nhất thiết. Đình chỉ 180 ngày cũng làm trang cá nhân biến mất khỏi hiển thị, khác với xóa vĩnh viễn. Cần đọc đúng thông báo và hạn kháng nghị.',
          'Dùng Instagram cùng Trung tâm tài khoản để nhắn thay được không? Nếu Instagram cũng bị đình chỉ theo liên kết, bạn cũng không dùng được. Kiểm tra trạng thái từng tài khoản trước khi thông báo kênh liên lạc tạm cho khách.',
        ],
      },
    ],
    related: ['instagram-bi-dinh-chi-theo-facebook-180-ngay-accounts-center', 'tao-tai-khoan-facebook-moi-khi-dang-dinh-chi-180-ngay-co-bi-khoa-tiep-khong', 'facebook-dinh-chi-180-ngay-du-lieu-anh-tin-nhan-co-mat-khong'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },
  {
    slug: 'gia-danh-cong-an-huong-dan-vneid-zalo-link-dich-vu-cong-gia-gia-lai-mat-hon-15-ty',
    kind: 'tin-tuc',
    publishedAt: '2026-12-23T08:05:00+07:00',
    sourceLabel: 'Thông tin từ Công an tỉnh Gia Lai, CafeF đăng ngày 22/12/2026; đối chiếu bản đăng cùng nội dung trên Kenh14 ngày 22/12/2026',
    sourceUrl: 'https://cafef.vn/dang-tich-hop-giay-to-vao-vneid-phat-hien-tai-khoan-tu-dong-chuyen-khoan-303-trieu-dong-nguoi-phu-nu-o-gia-lai-bao-cong-an-188261222163436085.chn',
    title: 'Giả danh công an hướng dẫn tích hợp giấy tờ VNeID, kết bạn Zalo gửi link dịch vụ công giả: hai vụ ở Gia Lai mất hơn 1,5 tỷ đồng',
    description: 'Công an tỉnh Gia Lai cảnh báo thủ đoạn giả danh cán bộ công an gọi điện hướng dẫn làm thủ tục hành chính, tích hợp giấy tờ trên VNeID rồi dẫn dụ truy cập đường link giả mạo để chiếm đoạt tài sản. Ngày 12/12/2026, một phụ nữ ở xã Hòa Hội bị hướng dẫn tích hợp giấy tờ cho con, vào link giả để kiểm tra nợ xấu, bị chiếm đoạt tiền trong tài khoản và thực hiện các khoản vay trái phép, tổng 303 triệu đồng. Ngày 15/12/2026, một phụ nữ ở xã Vạn Đức bị hướng dẫn lấy mã hồ sơ điện tử cho con, kết bạn Zalo, vào link giả mạo dịch vụ công, rồi bị yêu cầu tất toán sổ tiết kiệm, chuyển tiền vào tài khoản tạm gửi của Kho bạc Nhà nước, mất 1,286 tỷ đồng. Bài này ghi lại đúng thông tin công an đã công bố, tách riêng phân tích của Crisis Shield về chuỗi dấu hiệu từ cuộc gọi, Zalo đến link giả và yêu cầu chuyển tiền.',
    excerpt: 'Hai vụ việc trong ba ngày ở Gia Lai cùng bắt đầu bằng cuộc gọi giả danh công an hướng dẫn thủ tục cho con trên VNeID, rồi chuyển sang Zalo, link dịch vụ công giả và yêu cầu chuyển tiền; tổng số tiền bị chiếm đoạt hơn 1,5 tỷ đồng.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/gia-danh-cong-an-huong-dan-vneid-zalo-link-dich-vu-cong-gia-gia-lai-mat-hon-15-ty.svg',
    keywords: ['giả danh công an hướng dẫn vneid lừa đảo gia lai', 'link dịch vụ công giả mạo zalo chiếm tài khoản', 'tích hợp giấy tờ vneid bị mất tiền 303 triệu', 'công an không yêu cầu chuyển tiền làm hồ sơ điện tử', 'bị lừa qua zalo link giả mạo xử lý thế nào'],
    tags: ['Lừa đảo', 'Bị hack', 'Giả mạo thương hiệu'],
    intro: [
      'Công an tỉnh Gia Lai vừa phát cảnh báo về thủ đoạn giả danh cán bộ công an gọi điện hướng dẫn người dân làm thủ tục hành chính, tích hợp giấy tờ trên ứng dụng VNeID, sau đó dẫn dụ truy cập đường link giả mạo để chiếm đoạt tài sản. Theo công an, thủ đoạn này đã được cảnh báo nhiều lần nhưng vẫn có người mất cảnh giác, làm theo hướng dẫn của đối tượng và chịu thiệt hại nặng.',
      'Hai vụ việc điển hình được công bố đều xảy ra trong tháng 12/2026 và đều bắt đầu từ một nhu cầu thật của phụ huynh: làm giấy tờ, hồ sơ cho con. Một vụ mất 303 triệu đồng sau khi vào link giả để kiểm tra nợ xấu; vụ còn lại mất 1,286 tỷ đồng sau khi kết bạn Zalo, vào link giả mạo dịch vụ công và bị yêu cầu tất toán sổ tiết kiệm, chuyển tiền vào tài khoản được giới thiệu là tài khoản tạm gửi của Kho bạc Nhà nước. Bài viết dưới đây ghi lại đúng thông tin Công an tỉnh Gia Lai đã công bố, rồi tách riêng phần phân tích của Crisis Shield: vì sao chuỗi cuộc gọi — Zalo — link giả — chuyển tiền lại nguy hiểm hơn từng dấu hiệu riêng lẻ, và điểm nào trong chuỗi đó là lúc phải dừng lại ngay.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Công an tỉnh Gia Lai đã công bố',
        bullets: [
          'Ngày 12/12/2026, chị K.B, trú xã Hòa Hội, tỉnh Gia Lai, bị đối tượng giả danh cán bộ công an hướng dẫn tích hợp giấy tờ cho con trên VNeID và truy cập đường link giả mạo để kiểm tra nợ xấu; qua đó đối tượng chiếm đoạt tiền trong tài khoản và thực hiện các khoản vay trái phép, tổng số tiền bị chiếm đoạt là 303 triệu đồng.',
          'Ngày 15/12/2026, chị M.L, trú xã Vạn Đức, tỉnh Gia Lai, bị đối tượng giả danh cán bộ công an hướng dẫn lấy mã hồ sơ điện tử cho con, kết bạn Zalo, truy cập đường link giả mạo dịch vụ công, sau đó bị yêu cầu tất toán sổ tiết kiệm và chuyển tiền với lý do gửi vào tài khoản tạm gửi của Kho bạc Nhà nước; chị M.L bị chiếm đoạt 1,286 tỷ đồng.',
          'Chỉ trong hai vụ việc, tổng số tiền bị chiếm đoạt và liên quan lên đến hơn 1,5 tỷ đồng, theo Công an tỉnh Gia Lai.',
          'Công an tỉnh Gia Lai nhấn mạnh: cơ quan công an không yêu cầu người dân chuyển tiền để làm hồ sơ điện tử, xác minh thông tin hay thực hiện thủ tục hành chính.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức của Phòng Cảnh sát hình sự Công an tỉnh Gia Lai',
        bullets: [
          'Không tin các cuộc gọi tự xưng cán bộ công an yêu cầu cung cấp thông tin cá nhân, tài khoản ngân hàng hoặc hướng dẫn truy cập đường link lạ.',
          'Không cài đặt ứng dụng không rõ nguồn gốc, không cung cấp mã OTP, mật khẩu ngân hàng, không xác thực khuôn mặt hoặc cấp quyền điều khiển điện thoại cho người lạ.',
          'Tuyệt đối không chuyển tiền, tất toán sổ tiết kiệm theo yêu cầu của bất kỳ cá nhân nào với lý do xác minh, chứng minh tài sản hoặc hoàn thiện hồ sơ điện tử.',
          'Khi cần thực hiện thủ tục hành chính, trực tiếp liên hệ công an xã, phường hoặc cơ quan chức năng để được hướng dẫn qua kênh chính thống.',
          'Khi phát hiện dấu hiệu bị lừa đảo, nhanh chóng liên hệ ngân hàng để khóa tài khoản, ngăn chặn giao dịch và trình báo cơ quan công an gần nhất.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: nguy hiểm nằm ở chuỗi, không nằm ở một dấu hiệu',
        paragraphs: [
          'Crisis Shield phân tích: hai vụ việc ở Gia Lai cho thấy thủ đoạn này không dựa vào một trang web giả thật giống hay một cuộc gọi thật khéo, mà dựa vào một chuỗi bước nhỏ, mỗi bước đều nghe hợp lý nếu tách riêng. Bước một là một cuộc gọi đúng lúc người dân đang có nhu cầu thật: tích hợp giấy tờ cho con, lấy mã hồ sơ điện tử cho con — việc phụ huynh nào cũng có thể đang phải làm, nên cuộc gọi không bị coi là lạ ngay từ đầu. Bước hai là chuyển kênh sang Zalo kết bạn: từ một số điện thoại lạ, đối tượng trở thành một liên hệ có tên, có ảnh đại diện, nhắn tin được, gửi link được, và quan trọng hơn là tạo cảm giác đây là cán bộ đang trực tiếp hỗ trợ mình. Bước ba là đường link giả mạo dịch vụ công hoặc kiểm tra nợ xấu: khi người dân đã tin hai bước đầu, link chỉ còn là bước kỹ thuật để hoàn thành thủ tục, và mọi thông tin nhập vào đó — thông tin cá nhân, tài khoản, mã xác thực — đều đi thẳng tới đối tượng. Bước bốn mới là tiền: hoặc tiền bị chiếm đoạt và khoản vay trái phép được thực hiện bằng thông tin đã lấy, như vụ 303 triệu đồng, hoặc nạn nhân bị dẫn tới yêu cầu tất toán sổ tiết kiệm, chuyển vào tài khoản tạm gửi nghe rất hành chính, như vụ 1,286 tỷ đồng.',
          'Điểm cần nhìn rõ là ở bước bốn, yêu cầu chuyển tiền được bọc trong ngôn ngữ thủ tục: tạm gửi Kho bạc Nhà nước, xác minh, chứng minh tài sản, hoàn thiện hồ sơ. Chính Công an tỉnh Gia Lai đã chốt nguyên tắc kiểm chứng đơn giản nhất cho điểm này: cơ quan công an không yêu cầu người dân chuyển tiền để làm hồ sơ điện tử, xác minh thông tin hay thực hiện thủ tục hành chính. Nghĩa là bất kể các bước trước nghe thuyết phục đến đâu, chỉ cần xuất hiện yêu cầu chuyển tiền, tất toán tiết kiệm, cung cấp OTP, mật khẩu ngân hàng, xác thực khuôn mặt theo hướng dẫn của người lạ qua điện thoại, Zalo, thì đó là điểm dừng tuyệt đối, không cần kiểm chứng thêm người gọi có phải công an thật hay không. Tương tự, một thủ tục hành chính thật không bao giờ cần người dân cài ứng dụng lạ, cấp quyền điều khiển điện thoại hay đăng nhập qua link gửi trong tin nhắn Zalo; kênh chính thống là trực tiếp tại công an xã, phường, cơ quan chức năng hoặc ứng dụng, cổng dịch vụ công người dân tự mở từ nguồn chính thức.',
          'Với chủ Fanpage, doanh nghiệp, bài học không chỉ nằm ở tài khoản ngân hàng cá nhân. Cùng một chuỗi giả danh — chuyển kênh nhắn tin — link giả — yêu cầu thao tác trên tài khoản đang được dùng để chiếm Facebook, Fanpage, BM: giả danh nhân viên hỗ trợ, gửi link xác minh, yêu cầu đăng nhập, nhập mã xác thực, rồi chiếm phiên đăng nhập và quyền quản trị. Người giữ quyền quản trị Fanpage, tài khoản quảng cáo mà quen làm theo hướng dẫn qua tin nhắn, bấm link xác minh gửi kèm, thì rủi ro không dừng ở một tài khoản cá nhân mà lan sang ngân sách quảng cáo, dữ liệu khách hàng và uy tín thương hiệu. Nguyên tắc phòng thủ vì vậy giống hệt khuyến cáo của công an trong vụ này: không đăng nhập qua link người khác gửi, không đưa mã xác thực cho bất kỳ ai, và mọi yêu cầu thao tác gấp trên tài khoản đều phải kiểm chứng qua kênh chính thức tự mở, không qua kênh người liên hệ đưa sẵn.',
        ],
      },
      {
        heading: 'Nhận diện chuỗi lừa đảo giả danh cơ quan chức năng trong 4 điểm dừng',
        bullets: [
          'Cuộc gọi tự xưng công an, cơ quan chức năng hướng dẫn thủ tục cho con, cho gia đình và yêu cầu làm ngay qua điện thoại: dừng, ghi lại số gọi đến, tự liên hệ công an xã, phường qua số đã biết để hỏi lại.',
          'Đối tượng đề nghị kết bạn Zalo, nhắn tin riêng để gửi link, gửi file hướng dẫn: đây là bước chuyển kênh để tránh bị kiểm chứng; cơ quan chức năng hướng dẫn thủ tục qua kênh chính thống, không qua tài khoản Zalo cá nhân của người lạ.',
          'Link dịch vụ công, kiểm tra nợ xấu, xác minh hồ sơ được gửi trong tin nhắn: không bấm, không đăng nhập, không nhập thông tin cá nhân, tài khoản, mã OTP; tự mở ứng dụng, cổng dịch vụ công chính thức nếu thật sự cần tra cứu.',
          'Yêu cầu chuyển tiền, tất toán sổ tiết kiệm, gửi tiền tạm gửi, chứng minh tài sản, cung cấp OTP, mật khẩu, xác thực khuôn mặt, cài ứng dụng lạ, cấp quyền điều khiển điện thoại: dừng tuyệt đối, đây là dấu hiệu lừa đảo chiếm đoạt tài sản, chiếm tài khoản theo đúng cảnh báo của Công an tỉnh Gia Lai.',
        ],
      },
      {
        heading: 'Việc cần làm ngay nếu đã bấm link, cung cấp thông tin hoặc chuyển tiền',
        bullets: [
          'Liên hệ ngay ngân hàng để khóa tài khoản, thẻ, ngăn chặn giao dịch và kiểm tra các khoản vay, giao dịch trái phép có thể đã phát sinh bằng thông tin của mình, như nguy cơ trong vụ mất 303 triệu đồng.',
          'Đổi mật khẩu ngân hàng, email, Facebook, Zalo từ một thiết bị sạch; đăng xuất các phiên lạ, bật xác thực hai yếu tố và thu hồi quyền ứng dụng lạ đã cài, quyền điều khiển điện thoại đã cấp nếu có.',
          'Giữ toàn bộ bằng chứng: số điện thoại gọi đến, tài khoản Zalo, đường link giả mạo, tin nhắn, biên lai chuyển tiền, thời gian từng bước; không xóa cuộc trò chuyện dù đối tượng đã chặn liên lạc.',
          'Trình báo cơ quan công an gần nhất kèm bộ bằng chứng; tốc độ trình báo và yêu cầu ngân hàng ngăn chặn giao dịch ảnh hưởng trực tiếp tới khả năng giữ lại tiền.',
          'Cảnh báo ngay người thân, đồng nghiệp, nhân viên giữ quyền quản trị Fanpage, BM về đúng chuỗi thủ đoạn vừa gặp, vì đối tượng thường gọi tiếp người trong cùng khu vực, cùng nhóm phụ huynh, cùng doanh nghiệp.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Thông tin công bố hiện chỉ gồm hai vụ việc điển hình ngày 12/12/2026 và 15/12/2026 tại Gia Lai, số tiền bị chiếm đoạt và khuyến cáo của Phòng Cảnh sát hình sự Công an tỉnh; chưa công bố danh tính đối tượng, số nạn nhân khác, khả năng thu hồi tiền hay kết quả điều tra cuối cùng. Bài viết này không suy đoán người đứng sau hai vụ việc, cũng không khẳng định mọi cuộc gọi hướng dẫn thủ tục đều là lừa đảo; điều hai vụ việc chứng minh là một chuỗi giả danh công an, kết bạn Zalo, link giả mạo dịch vụ công và yêu cầu chuyển tiền đã lấy đi hơn 1,5 tỷ đồng chỉ trong ba ngày, dù thủ đoạn từng được cảnh báo nhiều lần.',
          'Nếu tài khoản Facebook, Fanpage, BM của bạn bị chiếm quyền sau khi bấm link giả mạo, cung cấp mã xác thực hoặc làm theo hướng dẫn của người giả danh hỗ trợ, chi phí đánh giá hồ sơ của Crisis Shield được báo riêng qua tin nhắn sau khi xem bằng chứng, tình trạng quyền quản trị hiện tại và kênh khôi phục chính thức còn dùng được, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['facebook-bi-hack-doi-email-so-dien-thoai', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'dau-hieu-lua-dao-dich-vu-lay-lai-tai-khoan-facebook'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, chiếm quyền tài khoản' },
  },
  {
    slug: 'van-ban-gia-mao-thuong-tet-da-nang-con-dau-chu-ky-lan-truyen-mang-xa-hoi',
    kind: 'tin-tuc',
    publishedAt: '2026-12-23T03:05:00+07:00',
    sourceLabel: 'Sở Tài chính TP Đà Nẵng khẳng định văn bản giả mạo, báo Thanh Niên đăng ngày 22/12/2026; đối chiếu Chuyên đề Công an TP Đà Nẵng và Tuổi Trẻ Online cùng ngày',
    sourceUrl: 'https://thanhnien.vn/da-nang-dieu-tra-nguoi-phat-tan-van-ban-gia-mao-tien-thuong-tet-25-trieu-dong-nguoi-185261222153835952.htm',
    title: 'Văn bản giả mạo thưởng Tết ở Đà Nẵng có đủ dấu đỏ, chữ ký lan truyền trên mạng xã hội: Sở Tài chính khẳng định không ban hành, công an điều tra người phát tán',
    description: 'Sáng 22/12/2026, trên một số trang mạng xã hội xuất hiện văn bản mang số 18937/STC-NS, đề ngày 22/12/2026, được cho là của Sở Tài chính TP Đà Nẵng về mức chi thưởng Tết năm 2026 cho cán bộ, công chức, viên chức, với mức tối thiểu 12,5 triệu đồng/người và cao nhất hơn 25,3 triệu đồng/người. Văn bản trình bày đúng thể thức công văn hành chính, có chữ ký, con dấu và tên người ký. Chiều 22/12/2026, Giám đốc Sở Tài chính TP Đà Nẵng khẳng định đây là văn bản giả mạo, sở không tham mưu hay ban hành văn bản nào có nội dung nêu trên, đã đăng cảnh báo trên Cổng thông tin điện tử thành phố và đề nghị công an kiểm tra, xử lý người làm, phát tán văn bản giả. Bài này ghi lại đúng thông tin đã công bố, tách riêng phân tích của Crisis Shield về vì sao dấu đỏ, chữ ký trong ảnh chụp văn bản không chứng minh được văn bản thật.',
    excerpt: 'Một văn bản thưởng Tết trình bày như công văn thật, đủ nơi nhận, chữ ký, dấu đỏ và bảng quy đổi chi tiết đã lan truyền trên mạng xã hội sáng 22/12/2026, trước khi Sở Tài chính TP Đà Nẵng khẳng định đó là văn bản giả mạo và đề nghị công an điều tra người phát tán.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/van-ban-gia-mao-thuong-tet-da-nang-con-dau-chu-ky-lan-truyen-mang-xa-hoi.svg',
    keywords: ['văn bản giả mạo thưởng tết đà nẵng', 'sở tài chính đà nẵng văn bản giả 18937/stc-ns', 'công văn giả có dấu đỏ chữ ký mạng xã hội', 'kiểm chứng văn bản giả mạo cơ quan nhà nước', 'giả mạo văn bản thương hiệu tổ chức xử lý thế nào'],
    tags: ['Giả mạo thương hiệu', 'Khủng hoảng truyền thông', 'Lừa đảo'],
    intro: [
      'Sáng 22/12/2026, một văn bản về mức chi thưởng Tết năm 2026 cho cán bộ, công chức, viên chức TP Đà Nẵng bắt đầu lan truyền trên một số trang mạng xã hội. Điều khiến nhiều người tin đây là văn bản thật không nằm ở nội dung thưởng Tết, mà ở hình thức: văn bản mang số hiệu, đề ngày cùng ngày, ghi nơi nhận là các sở, ban, ngành thuộc thành phố, trình bày đúng thể thức công văn hành chính, có chữ ký, con dấu đỏ và tên người ký.',
      'Chiều cùng ngày 22/12/2026, bà Trần Thị Thanh Tâm, Giám đốc Sở Tài chính TP Đà Nẵng, khẳng định với báo chí đây là văn bản giả mạo: sở không tham mưu hay ban hành bất kỳ văn bản nào có nội dung nêu trên. Sở đã đăng thông tin cảnh báo trên Cổng thông tin điện tử TP Đà Nẵng, đồng thời phối hợp, đề nghị cơ quan công an kiểm tra, làm rõ và xử lý người làm, phát tán văn bản giả. Bài viết dưới đây ghi lại đúng diễn biến đã công bố ngày 22/12/2026, rồi tách riêng phần phân tích của Crisis Shield: vì sao nhìn thấy dấu đỏ, chữ ký trong một ảnh chụp văn bản vẫn chưa đủ để tin, và một tổ chức, doanh nghiệp bị giả mạo văn bản, thương hiệu cần làm gì trong những giờ đầu.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức đã công bố ngày 22/12/2026',
        bullets: [
          'Sáng 22/12/2026, trên một số trang mạng xã hội đăng tải văn bản số 18937/STC-NS, đề ngày 22/12/2026, được cho là của Sở Tài chính TP Đà Nẵng, về mức chi tiền thưởng Tết năm 2026 đối với cán bộ, công chức, viên chức trên địa bàn thành phố; nơi nhận ghi là các sở, ban, ngành thuộc TP Đà Nẵng.',
          'Nội dung văn bản giả mạo nêu mức thưởng Tết tối thiểu 12,5 triệu đồng/người đối với cán bộ, công chức, viên chức có hệ số lương từ 2,34 trở xuống; hệ số lương cao hơn 2,34 thì tính tương ứng theo hệ số, hơn 5,34 triệu đồng cho mỗi hệ số lương; bảng quy đổi kèm theo nêu mức cao nhất hơn 25,3 triệu đồng/người đối với chuyên viên cao cấp.',
          'Văn bản được trình bày theo thể thức công văn hành chính, thể hiện chữ ký, con dấu và tên người ký là Phó Giám đốc Sở Tài chính TP Đà Nẵng Nguyễn Thị Thanh Hương, khiến người tiếp nhận dễ nhầm tưởng đây là văn bản chính thức của cơ quan chức năng.',
          'Chiều 22/12/2026, Giám đốc Sở Tài chính TP Đà Nẵng Trần Thị Thanh Tâm khẳng định đây là văn bản giả mạo; sở không tham mưu hay ban hành bất kỳ văn bản nào có nội dung nêu trên, và bác thông tin sở có văn bản gửi các sở, ban, ngành về chi tiền thưởng Tết năm 2026.',
          'Sở Tài chính TP Đà Nẵng đã đăng tải thông tin cảnh báo trên Cổng thông tin điện tử thành phố để người dân, cán bộ, công chức, viên chức biết, tránh chia sẻ, lan truyền thông tin sai lệch; đồng thời phối hợp với cơ quan công an điều tra, làm rõ người phát tán, đề nghị Công an TP kiểm tra và xử lý nghiêm minh, kịp thời các trường hợp làm văn bản giả mạo, đăng tải thông tin thất thiệt.',
          'Theo Tuổi Trẻ Online ngày 22/12/2026, trước đó Sở Tài chính Đà Nẵng cũng nhiều lần lên tiếng cảnh báo bị làm giả các văn bản liên quan đến đăng ký doanh nghiệp, thủ tục hành chính, thậm chí có tình trạng mạo danh cơ quan đăng ký kinh doanh để lừa đảo doanh nghiệp.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức của Sở Tài chính TP Đà Nẵng',
        bullets: [
          'Không lan truyền văn bản giả mạo nêu trên; người dân, cán bộ, công chức không nên chia sẻ thông tin chưa được kiểm chứng trên mạng xã hội.',
          'Đối chiếu thông tin với cảnh báo chính thức đã đăng trên Cổng thông tin điện tử TP Đà Nẵng thay vì tin vào ảnh chụp văn bản đang lan truyền.',
          'Việc làm, phát tán văn bản giả mạo và đăng tải thông tin thất thiệt đã được sở chuyển, đề nghị cơ quan công an kiểm tra, xử lý theo quy định.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: dấu đỏ, chữ ký trong ảnh không chứng minh văn bản thật',
        paragraphs: [
          'Crisis Shield phân tích: vụ việc này cho thấy điểm yếu lớn nhất khi kiểm chứng thông tin trên mạng xã hội là người đọc thường kiểm chứng hình thức thay vì kiểm chứng nguồn. Một ảnh chụp văn bản có đủ quốc hiệu, số hiệu, nơi nhận, trích yếu, chữ ký, dấu đỏ và bảng số liệu chi tiết chỉ chứng minh người làm ra nó biết mẫu công văn hành chính trông như thế nào; tất cả những yếu tố đó đều sao chép được từ bất kỳ văn bản thật nào từng công khai. Thứ không sao chép được là dấu vết phát hành: văn bản thật của một cơ quan, doanh nghiệp luôn để lại vết ở kênh chính thức của chính cơ quan đó — cổng thông tin điện tử, Fanpage chính thức, hệ thống văn bản đến của đơn vị nhận — trong khi văn bản giả mạo trong vụ này xuất hiện đầu tiên trên mạng xã hội và bị chính cơ quan mang tên trên văn bản phủ nhận ngay trong ngày.',
          'Điểm thứ hai là nội dung được chọn để giả mạo thường là nội dung người nhận rất muốn tin và muốn chia sẻ ngay: thưởng Tết, hỗ trợ tiền, học bổng, hoàn tiền, trúng thưởng. Mức thưởng trong văn bản giả không quá cao đến mức vô lý, lại có bảng quy đổi theo hệ số lương nghe rất kỹ thuật, nên người đọc có cảm giác đây là thông tin nội bộ vừa rò ra và cần chuyển cho đồng nghiệp trước khi bị gỡ. Chính cảm giác “tin nội bộ, chia sẻ nhanh” đó làm bước kiểm chứng bị bỏ qua, và mỗi lượt chia sẻ của một người thật, trong một nhóm thật, lại làm văn bản giả trông đáng tin hơn với người nhận tiếp theo. Đây cũng là lý do cùng một thủ đoạn giả mạo văn bản, giả mạo thương hiệu có thể chuyển từ gây hoang mang sang lừa đảo tiền thật: Tuổi Trẻ Online ghi nhận Sở Tài chính Đà Nẵng trước đó đã nhiều lần cảnh báo bị làm giả văn bản đăng ký doanh nghiệp, thủ tục hành chính và mạo danh cơ quan đăng ký kinh doanh để lừa đảo doanh nghiệp — khi người nhận đã quen tin vào văn bản có dấu, bước tiếp theo của kẻ gian chỉ là kèm theo một đường link, một số tài khoản hoặc một yêu cầu nộp phí, cung cấp giấy tờ.',
          'Điểm thứ ba nằm ở phía tổ chức bị giả mạo. Trong vụ này, Sở Tài chính TP Đà Nẵng phản ứng trong cùng ngày: khẳng định rõ văn bản giả, đăng cảnh báo trên cổng thông tin chính thức của thành phố và chuyển cơ quan công an xử lý. Tốc độ đó quan trọng vì văn bản giả lan truyền theo giờ; một lời phủ nhận đăng muộn vài ngày, hoặc chỉ đăng ở nơi ít người thấy, sẽ không đuổi kịp các bản chụp màn hình đã nằm trong nhóm chat, nhóm Facebook. Với doanh nghiệp, Fanpage, thương hiệu cũng vậy: khi bị giả mạo văn bản, thông báo, chương trình khuyến mãi hay tài khoản, việc cần làm không chỉ là báo cáo gỡ bài, mà là công bố phủ nhận ở đúng kênh chính thức khách hàng vẫn theo dõi, ghi rõ văn bản, chương trình, tài khoản nào là giả, kênh nào mới là thật, đồng thời giữ bằng chứng để báo cáo nền tảng và trình báo cơ quan chức năng khi có dấu hiệu lừa đảo.',
        ],
      },
      {
        heading: 'Kiểm chứng một văn bản, thông báo lan truyền trên mạng xã hội trong 3 bước',
        bullets: [
          'Tìm văn bản ở kênh chính thức của cơ quan, doanh nghiệp mang tên trên văn bản: cổng thông tin điện tử, website, Fanpage chính thức đã xác minh; văn bản thật về chế độ, tiền thưởng, thủ tục luôn có vết phát hành ở đó, văn bản chỉ tồn tại dưới dạng ảnh chụp trong nhóm chat thì chưa đủ căn cứ để tin.',
          'Kiểm tra số hiệu, ngày tháng và người ký bằng cách đối chiếu với thông báo phủ nhận, cảnh báo của chính cơ quan đó; trong vụ này, chỉ cần đối chiếu Cổng thông tin điện tử TP Đà Nẵng ngày 22/12/2026 là thấy cảnh báo văn bản 18937/STC-NS là giả mạo.',
          'Hỏi trực tiếp đơn vị liên quan qua số điện thoại, kênh liên hệ chính thức đã biết từ trước, không gọi số điện thoại, không bấm đường link in ngay trên văn bản đang lan truyền, vì kẻ giả mạo có thể in kèm số, link của chính chúng.',
          'Không chia sẻ tiếp khi chưa kiểm chứng, kể cả chia sẻ kèm câu “chưa rõ thật giả”; mỗi lượt chia sẻ đều giúp văn bản giả đến thêm người và làm nó trông đáng tin hơn.',
          'Nếu văn bản kèm yêu cầu chuyển tiền, nộp phí, cung cấp căn cước, mã OTP hoặc cài ứng dụng, dừng lại ngay: đó là dấu hiệu chuyển từ tin giả sang lừa đảo chiếm tài sản, chiếm tài khoản, cần lưu bằng chứng và trình báo cơ quan công an.',
        ],
      },
      {
        heading: 'Việc cần làm ngay nếu tổ chức, thương hiệu của bạn bị giả mạo văn bản, thông báo',
        bullets: [
          'Giữ bằng chứng trước khi bài bị xóa: ảnh chụp toàn bộ bài đăng, đường link, tên tài khoản, Fanpage đăng tải, thời gian đăng, số lượt chia sẻ, bình luận và các nhóm đã lan truyền; bằng chứng này dùng cho cả báo cáo nền tảng lẫn trình báo cơ quan chức năng.',
          'Đăng phủ nhận ngay trên kênh chính thức khách hàng vẫn theo dõi, nêu rõ văn bản, chương trình, tài khoản giả mạo cụ thể, khẳng định tổ chức không ban hành, không tổ chức nội dung đó, và chỉ rõ kênh chính thức duy nhất để khách kiểm chứng.',
          'Báo cáo bài đăng, tài khoản, Fanpage giả mạo trên đúng hạng mục giả mạo, lừa đảo, thông tin sai sự thật của nền tảng, kèm bằng chứng sở hữu thương hiệu, văn bản thật và thông báo phủ nhận đã đăng.',
          'Cảnh báo trực tiếp tới khách hàng, đối tác dễ bị ảnh hưởng nhất qua kênh liên hệ quen thuộc, đặc biệt nếu văn bản giả kèm yêu cầu chuyển tiền, cung cấp giấy tờ hoặc mã xác thực.',
          'Khi có dấu hiệu lừa đảo chiếm đoạt tài sản hoặc gây thiệt hại uy tín nghiêm trọng, trình báo cơ quan công an kèm bộ bằng chứng đã giữ, như cách Sở Tài chính TP Đà Nẵng đã đề nghị công an kiểm tra, xử lý trong vụ này.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Tính đến thông tin công bố ngày 22/12/2026, cơ quan chức năng mới xác định văn bản 18937/STC-NS là giả mạo và đang điều tra, làm rõ người làm, phát tán; chưa công bố danh tính người phát tán, động cơ, số lượt chia sẻ hay thiệt hại cụ thể, và chưa có kết luận xử lý cuối cùng. Bài viết này không suy đoán người đứng sau vụ việc, cũng không khẳng định mọi văn bản thưởng Tết, thông báo chế độ lan truyền trên mạng xã hội đều là giả; điều vụ việc chứng minh là một văn bản giả đủ dấu đỏ, chữ ký, bảng số liệu chi tiết vẫn lan truyền được trong một buổi sáng trước khi cơ quan mang tên trên văn bản kịp phủ nhận.',
          'Nếu doanh nghiệp, Fanpage, thương hiệu của bạn đang bị giả mạo văn bản, thông báo, tài khoản hoặc bị lan truyền thông tin sai sự thật, chi phí đánh giá hồ sơ của Crisis Shield được báo riêng qua tin nhắn sau khi xem bằng chứng lan truyền, kênh chính thức hiện có và mức độ ảnh hưởng tới khách hàng, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'bao-cao-noi-dung-sai-su-that-tren-facebook', 'khung-hoang-truyen-thong-24-gio-dau'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ xử lý bôi nhọ, thông tin sai sự thật và giả mạo thương hiệu' },
  },
  {
    slug: 'lua-ban-bm-facebook-260-trieu-khoi-to-hung-yen-mua-tai-khoan-quang-cao',
    kind: 'tin-tuc',
    publishedAt: '2026-12-22T22:05:00+07:00',
    sourceLabel: 'Thông tin từ Công an tỉnh Hưng Yên, báo Thanh Niên đăng ngày 22/12/2026',
    sourceUrl: 'https://thanhnien.vn/nam-thanh-nien-lua-ban-tai-khoan-quang-cao-facebook-chiem-doat-hang-tram-trieu-dong-185261222180109162.htm',
    title: 'Lừa bán BM Facebook giá 260 triệu đồng: khởi tố vụ mua tài khoản quảng cáo qua Telegram, nhận mật khẩu vẫn không đăng nhập được',
    description: 'Ngày 22/12/2026, Cơ quan Cảnh sát điều tra Công an tỉnh Hưng Yên khởi tố vụ án, khởi tố bị can và bắt tạm giam một thanh niên 25 tuổi về tội lừa đảo chiếm đoạt tài sản, liên quan vụ rao bán tài khoản Business Manager (BM) chạy quảng cáo Facebook giá 260 triệu đồng qua Telegram. Người mua đã chuyển 30 triệu đồng qua ngân hàng và 8.860 USDT, nhận tên đăng nhập, mật khẩu nhưng không đăng nhập được, còn người bán xóa toàn bộ nội dung trò chuyện và cắt liên lạc. Bài này ghi lại đúng thông tin cơ quan điều tra công bố, tách riêng phân tích của Crisis Shield về vì sao nhận mật khẩu không đồng nghĩa sở hữu BM.',
    excerpt: 'Người mua BM chuyển 30 triệu đồng và 8.860 USDT, nhận tên đăng nhập kèm mật khẩu nhưng không vào được tài khoản, còn đoạn chat Telegram bị xóa sạch. Công an Hưng Yên khuyến cáo không chuyển tiền khi chưa kiểm chứng đầy đủ, nhất là giao dịch tài khoản quảng cáo giá trị lớn.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/lua-ban-bm-facebook-260-trieu-khoi-to-hung-yen-mua-tai-khoan-quang-cao.svg',
    keywords: ['lừa bán bm facebook 260 triệu', 'mua tài khoản quảng cáo facebook bị lừa', 'công an hưng yên khởi tố lừa bán business manager', 'mua bm qua telegram mất tiền', 'kiểm chứng bm trước khi chuyển tiền'],
    tags: ['Lừa đảo', 'BM', 'Fanpage'],
    intro: [
      'Mua bán tài khoản Business Manager (BM) để chạy quảng cáo Facebook là giao dịch diễn ra hằng ngày trong giới bán hàng, agency và chạy quảng cáo thuê, nhưng vụ việc Công an tỉnh Hưng Yên công bố ngày 22/12/2026 cho thấy rủi ro nằm ngay ở bước tưởng như an toàn nhất: người mua đã nhận được tên đăng nhập và mật khẩu, vậy mà vẫn không đăng nhập được, còn toàn bộ nội dung trò chuyện trên Telegram bị xóa sạch.',
      'Theo thông tin từ Công an tỉnh Hưng Yên do báo Thanh Niên đăng ngày 22/12/2026, Cơ quan Cảnh sát điều tra đã ra quyết định khởi tố vụ án hình sự, khởi tố bị can và áp dụng biện pháp bắt bị can để tạm giam đối với Dương Hùng Phương (25 tuổi) về tội “lừa đảo chiếm đoạt tài sản”. Đây là quyết định khởi tố trong quá trình điều tra, chưa phải bản án của tòa án. Bài viết dưới đây ghi lại đúng diễn biến cơ quan điều tra công bố, rồi tách riêng phần phân tích của Crisis Shield để doanh nghiệp, agency hiểu vì sao “nhận mật khẩu” không chứng minh được quyền sở hữu BM và cần kiểm chứng điều gì trước khi chuyển tiền.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức từ Công an tỉnh Hưng Yên',
        bullets: [
          'Ngày 12/11/2026, anh V.Đ.C dùng tài khoản Telegram liên hệ tài khoản “@donalnneta”, tên hiển thị “Donal 2026”, để trao đổi mua tài khoản Business Manager (BM) phục vụ chạy quảng cáo Facebook.',
          'Người sử dụng tài khoản “Donal 2026” đưa ra mức giá 260 triệu đồng. Tin tưởng tài khoản BM có thể sử dụng được, anh V.Đ.C đồng ý mua và thực hiện 3 lần chuyển tiền: 1 lần chuyển 30 triệu đồng vào tài khoản ngân hàng và 2 lần chuyển tiền điện tử với tổng số 8.860 USDT (báo Thanh Niên ghi chú 1 USDT tương đương hơn 26.000 đồng).',
          'Sau khi nhận đủ tiền, đối tượng gửi thông tin tài khoản quảng cáo BM Facebook gồm tên đăng nhập và mật khẩu, nhưng anh V.Đ.C không thể đăng nhập để sử dụng tài khoản.',
          'Người bán đồng thời xóa toàn bộ nội dung trò chuyện trên Telegram và cắt đứt liên lạc.',
          'Ngày 17/12/2026, anh V.Đ.C đến Công an xã Đông Hưng trình báo. Qua điều tra, Công an xã Đông Hưng xác định người sử dụng tài khoản Telegram “Donal 2026” là Dương Hùng Phương (25 tuổi, trú tại phường Bách Quang, tỉnh Thái Nguyên).',
          'Tại cơ quan công an, Phương khai do cần tiền tiêu xài cá nhân nên đã lập tài khoản Facebook có tên “BM2k5 real” — tài khoản không có thật — đưa ra thông tin gian dối về việc bán tài khoản BM có thể sử dụng để chạy quảng cáo nhằm chiếm đoạt tiền của anh V.Đ.C.',
          'Ngày 22/12/2026, Cơ quan Cảnh sát điều tra Công an tỉnh Hưng Yên khởi tố vụ án, khởi tố bị can và bắt tạm giam Dương Hùng Phương về tội “lừa đảo chiếm đoạt tài sản”.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức của Công an xã Đông Hưng',
        bullets: [
          'Nâng cao cảnh giác khi thực hiện các giao dịch mua bán trên không gian mạng, đặc biệt là mua bán tài khoản mạng xã hội, tài khoản quảng cáo.',
          'Tìm hiểu kỹ thông tin người bán, xác minh tính xác thực của tài khoản và tuyệt đối thận trọng trước những giao dịch có giá trị lớn.',
          'Không chuyển tiền khi chưa kiểm chứng đầy đủ thông tin, tránh để các đối tượng lợi dụng lòng tin để lừa đảo, chiếm đoạt tài sản.',
          'Khi phát hiện dấu hiệu nghi vấn, kịp thời trình báo cơ quan công an để được tiếp nhận, xử lý theo quy định.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: nhận mật khẩu không đồng nghĩa sở hữu BM',
        paragraphs: [
          'Crisis Shield phân tích: điểm đáng chú ý nhất của vụ việc là người mua không mất tiền vì quên kiểm tra hàng, mà vì thứ được bàn giao — tên đăng nhập và mật khẩu — vốn không chứng minh được điều gì về quyền sở hữu BM. Trong vụ này, theo lời khai cơ quan điều tra công bố, tài khoản Facebook mang tên “BM2k5 real” là tài khoản không có thật, tức là ngay từ đầu đã không tồn tại tài sản quảng cáo nào để bàn giao. Nhưng kể cả trong các giao dịch mà BM có thật, mật khẩu đăng nhập của một tài khoản cá nhân cũng không cho người mua biết BM đó thuộc doanh nghiệp nào, ai đang giữ quyền quản trị cao nhất trong Business Settings, BM có đang bị hạn chế quảng cáo hay nợ thanh toán hay không, và người bán có còn giữ quyền gỡ người mua ra bất kỳ lúc nào hay không. Quyền lực thật trong BM nằm ở danh sách quản trị viên và quyền sở hữu doanh nghiệp trong cài đặt doanh nghiệp, không nằm ở mật khẩu của một tài khoản đăng nhập.',
          'Điểm thứ hai là cách thanh toán làm tăng thiệt hại khi sự cố xảy ra. Trong vụ việc này, phần lớn số tiền — 8.860 USDT trong tổng giá 260 triệu đồng — được chuyển bằng tiền điện tử, chỉ 30 triệu đồng qua tài khoản ngân hàng. Chuyển khoản ngân hàng còn để lại thông tin chủ tài khoản nhận tiền để cơ quan chức năng xác minh; tiền điện tử chuyển cho một tài khoản Telegram không rõ danh tính thì việc truy vết, phong tỏa và thu hồi khó khăn hơn nhiều, nhất là khi người bán xóa sạch nội dung trò chuyện và cắt liên lạc ngay sau khi nhận đủ tiền. Việc xóa chat cũng là dấu hiệu cần nhớ: bên bán thật của một tài sản giá trị lớn không có lý do gì để xóa toàn bộ thỏa thuận, trong khi bên lừa đảo cần xóa bằng chứng về mức giá, cam kết và thông tin tài khoản đã gửi.',
          'Điểm thứ ba là nhu cầu mua BM thường xuất phát từ việc BM của chính doanh nghiệp bị hạn chế quảng cáo, bị khóa hoặc chưa xác minh được doanh nghiệp, nên người mua đang vội và sẵn sàng trả giá cao cho một BM “chạy được ngay”. Chính sự vội đó làm bước kiểm chứng bị bỏ qua. Crisis Shield lưu ý hướng an toàn hơn là tự tạo BM thuộc doanh nghiệp của mình, xác minh doanh nghiệp bằng giấy tờ thật, và khi làm việc với agency thì cấp quyền đối tác, quyền nhân viên theo đúng vai trò thay vì mua đứt tài khoản của người khác; BM tự tạo có thể chậm hơn lúc đầu nhưng quyền sở hữu, lịch sử thanh toán và quyền quản trị nằm trong tay doanh nghiệp, không phụ thuộc vào một người bán ẩn danh trên Telegram.',
        ],
      },
      {
        heading: 'Kiểm chứng gì trước khi chuyển tiền mua BM, tài khoản quảng cáo',
        bullets: [
          'Yêu cầu người bán cho xem trực tiếp trong Business Settings: ID của BM, tên doanh nghiệp sở hữu, danh sách quản trị viên đang giữ quyền cao nhất, tình trạng hạn chế quảng cáo, phương thức thanh toán và lịch sử hóa đơn; ảnh chụp màn hình gửi qua chat không thay thế được việc xem trực tiếp.',
          'Bàn giao đúng cách là thêm tài khoản thật của bạn làm quản trị viên BM và gỡ quyền của người bán trước mặt hai bên, không phải gửi tên đăng nhập, mật khẩu của một tài khoản lạ; nếu người bán chỉ chịu gửi mật khẩu, hãy coi như chưa bàn giao gì cả.',
          'Xác minh danh tính người bán bằng thông tin kiểm chứng được ngoài Telegram, Zalo: họ tên, doanh nghiệp, địa chỉ, tài khoản ngân hàng nhận tiền đứng tên ai; lệch giữa người rao bán và chủ tài khoản nhận tiền là dấu hiệu dừng giao dịch.',
          'Không thanh toán phần lớn giá trị bằng tiền điện tử cho người bán chưa xác minh danh tính; nếu buộc phải đặt cọc, chỉ đặt phần nhỏ, ghi rõ điều kiện hoàn cọc và giữ toàn bộ thỏa thuận, đoạn chat, biên lai ở nơi người bán không xóa được.',
          'Tự hỏi vì sao BM này bán được với giá đó: BM đã xác minh doanh nghiệp, có lịch sử chi tiêu lớn mà bán rẻ bất thường, hoặc người bán thúc giục chuyển nhanh vì “có người khác sắp lấy”, đều là dấu hiệu cần chậm lại kiểm chứng.',
          'Ưu tiên phương án tự tạo BM của doanh nghiệp và xử lý nguyên nhân BM cũ bị hạn chế, thay vì mua BM của người khác để chạy tiếp; BM mua về vẫn có thể bị chủ cũ lấy lại quyền hoặc bị Meta hạn chế theo lịch sử của chính BM đó.',
        ],
      },
      {
        heading: 'Việc cần làm ngay nếu đã chuyển tiền mua BM mà không dùng được',
        bullets: [
          'Lưu giữ toàn bộ bằng chứng trước khi bị xóa: ảnh chụp đoạn chat, tên tài khoản Telegram, Zalo của người bán, thông tin tài khoản BM đã nhận, biên lai chuyển khoản ngân hàng, mã giao dịch tiền điện tử, thời gian và số tiền từng lần chuyển.',
          'Liên hệ ngân hàng của bạn báo giao dịch nghi ngờ lừa đảo, đề nghị hỗ trợ tra soát đối với khoản chuyển qua ngân hàng; với tiền điện tử, ghi lại địa chỉ ví nhận và mã giao dịch để cung cấp cho cơ quan công an.',
          'Trình báo cơ quan Công an nơi gần nhất kèm bằng chứng đã lưu, đúng khuyến cáo của Công an xã Đông Hưng; trong vụ việc trên, người mua trình báo ngày 17/12/2026 và vụ án được khởi tố ngày 22/12/2026.',
          'Nếu đã đăng nhập thử bằng tài khoản người bán gửi, đổi mật khẩu các tài khoản liên quan, kiểm tra thiết bị đăng nhập lạ và bật xác thực hai yếu tố cho Facebook, email của bạn, phòng trường hợp thông tin đăng nhập đó là bẫy chiếm tài khoản ngược.',
          'Không trả thêm tiền cho bất kỳ dịch vụ nào hứa “lấy lại tiền mua BM”, “mở khóa BM đã mua” bằng cách yêu cầu mật khẩu, mã xác thực của bạn; Crisis Shield không bao giờ hỏi mật khẩu hay mã xác thực.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Thông tin cơ quan điều tra công bố mới ở giai đoạn khởi tố vụ án, khởi tố bị can và bắt tạm giam để điều tra; Dương Hùng Phương chưa bị tòa án kết án, và bài viết này không kết luận thay cơ quan điều tra về toàn bộ vụ việc. Công an tỉnh Hưng Yên cũng chưa công bố có thêm người mua nào khác bị lừa theo cùng thủ đoạn hay không, số tiền có thu hồi được hay không, nên không thể suy ra mọi giao dịch mua bán BM đều là lừa đảo; điều vụ việc chứng minh là một tài khoản BM không có thật vẫn bán được với giá 260 triệu đồng khi người mua chuyển tiền trước lúc kiểm chứng quyền sở hữu thật.',
          'Nếu BM, tài khoản quảng cáo của doanh nghiệp bạn đang bị hạn chế, bị khóa hoặc mất quyền quản trị khiến phải nghĩ tới việc mua BM của người khác, chi phí đánh giá hồ sơ của Crisis Shield được báo riêng qua tin nhắn sau khi xem tình trạng BM, thông báo hạn chế của Meta và quyền quản trị hiện còn giữ được, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['tai-khoan-quang-cao-bi-han-che-bm-bi-khoa', 'mat-quyen-quan-tri-fanpage-bm', 'xac-minh-doanh-nghiep-bm-that-bai'],
    serviceLink: { href: '/services/mat-quyen-bm-tai-khoan-quang-cao', label: 'Xem dịch vụ xử lý mất quyền BM, tài khoản quảng cáo bị hạn chế' },
  },
  {
    slug: 'fanpage-tu-thien-gia-mao-dip-tet-cong-an-quang-ninh-canh-bao-quyen-gop',
    kind: 'tin-tuc',
    publishedAt: '2026-12-22T17:05:00+07:00',
    sourceLabel: 'Cảnh báo của Phòng Cảnh sát hình sự, Công an TP Quảng Ninh, đăng trên Cổng thông tin điện tử Công an TP Quảng Ninh; Gia đình & Xã hội (Sức khỏe & Đời sống) đăng lại ngày 22/12/2026',
    sourceUrl: 'https://giadinh.suckhoedoisong.vn/canh-bao-thu-doan-loi-dung-hoat-dong-quyen-gop-tu-thien-dip-giap-tet-de-lua-dao-172261222154937146.htm',
    title: 'Fanpage từ thiện giả mạo dịp giáp Tết: công an Quảng Ninh cảnh báo chiêu quyên góp quà Tết, tặng tiền, học bổng để lấy OTP',
    description: 'Phòng Cảnh sát hình sự, Công an TP Quảng Ninh cảnh báo thủ đoạn lập tài khoản Facebook, Zalo, TikTok hoặc Fanpage giả mạo tổ chức thiện nguyện, cơ quan, cá nhân có uy tín để kêu gọi quyên góp tiền, quà Tết cho người nghèo, trẻ em khó khăn, dùng hình ảnh người bệnh, trẻ mồ côi, gia đình gặp nạn để đánh vào lòng trắc ẩn. Một biến thể khác là chương trình tặng quà, hỗ trợ tiền mặt, trao học bổng dịp Tết nhằm lấy thông tin cá nhân, số tài khoản, mã OTP hoặc dẫn vào link giả mạo. Bài này ghi lại đúng cảnh báo chính thức, tách riêng phân tích của Crisis Shield và cách kiểm chứng trước khi chuyển tiền.',
    excerpt: 'Ảnh người bệnh, trẻ mồ côi và lời kêu gọi quà Tết chưa chứng minh được Fanpage đó là thật. Công an Quảng Ninh khuyến cáo chỉ chuyển qua kênh chính thức, xác minh rõ chủ tài khoản, và tuyệt đối không đưa mã OTP cho bất kỳ chương trình tặng quà, học bổng nào.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/fanpage-tu-thien-gia-mao-dip-tet-cong-an-quang-ninh-canh-bao-quyen-gop.svg',
    keywords: ['fanpage từ thiện giả mạo dịp tết', 'công an quảng ninh cảnh báo quyên góp từ thiện', 'lừa đảo quyên góp quà tết facebook zalo tiktok', 'chương trình tặng quà học bổng tết lấy otp', 'kiểm chứng fanpage thiện nguyện trước khi chuyển tiền'],
    tags: ['Lừa đảo', 'Giả mạo thương hiệu', 'Fanpage'],
    intro: [
      'Dịp giáp Tết Nguyên đán là thời điểm các lời kêu gọi quyên góp tiền, quà Tết cho người nghèo, trẻ em có hoàn cảnh khó khăn xuất hiện dày trên Facebook, Zalo, TikTok. Theo cảnh báo của Phòng Cảnh sát hình sự, Công an TP Quảng Ninh, đăng trên Cổng thông tin điện tử Công an TP Quảng Ninh và được Gia đình & Xã hội đăng lại ngày 22/12/2026, các đối tượng xấu lợi dụng tinh thần tương thân tương ái, sự tin tưởng và lòng hảo tâm của người dân để núp bóng hoạt động quyên góp, từ thiện nhằm lừa đảo chiếm đoạt tài sản.',
      'Cảnh báo nêu hai hướng thủ đoạn cần phân biệt rõ: một là Fanpage, tài khoản giả mạo kêu gọi chuyển tiền ủng hộ; hai là chương trình tặng quà, hỗ trợ tiền mặt, trao học bổng, hỗ trợ người nghèo dịp Tết để yêu cầu người tham gia cung cấp thông tin cá nhân, số tài khoản ngân hàng, mã OTP hoặc truy cập đường link giả mạo. Bài viết dưới đây ghi lại đúng nội dung cảnh báo chính thức, rồi tách riêng phần phân tích của Crisis Shield để bạn biết cách kiểm chứng một lời kêu gọi trước khi chuyển tiền và việc cần làm nếu đã lỡ chuyển hoặc đã đưa mã OTP.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức trong cảnh báo của công an Quảng Ninh',
        bullets: [
          'Các đối tượng lập tài khoản Facebook, Zalo, TikTok hoặc Fanpage giả mạo các tổ chức thiện nguyện, cơ quan, đơn vị, cá nhân có uy tín để kêu gọi quyên góp tiền, quà Tết cho người nghèo, trẻ em có hoàn cảnh khó khăn.',
          'Chúng sử dụng hình ảnh, video của những người bệnh hiểm nghèo, trẻ em mồ côi, gia đình gặp tai nạn hoặc thiên tai để đăng tải thông tin sai sự thật, đánh vào lòng trắc ẩn của cộng đồng nhằm kêu gọi chuyển tiền.',
          'Sau khi nhận được tiền ủng hộ, các đối tượng lập tức xóa bài viết, khóa tài khoản, chặn liên lạc hoặc đưa ra nhiều lý do để tiếp tục yêu cầu người dân chuyển thêm tiền.',
          'Ngoài ra, các đối tượng còn đăng tải thông tin về các chương trình tặng quà, hỗ trợ tiền mặt, trao học bổng, hỗ trợ người nghèo dịp Tết để yêu cầu người tham gia cung cấp thông tin cá nhân, số tài khoản ngân hàng, mã OTP hoặc truy cập đường link giả mạo nhằm chiếm đoạt tài sản.',
          'Cảnh báo không công bố số vụ, số nạn nhân hay số tiền thiệt hại cụ thể; đây là khuyến cáo phòng ngừa dịp giáp Tết, không phải thông báo kết quả điều tra một vụ án, và không khẳng định mọi lời kêu gọi quyên góp trên mạng xã hội đều là giả mạo.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức của Phòng Cảnh sát hình sự, Công an TP Quảng Ninh',
        bullets: [
          'Tìm hiểu, xác minh rõ danh tính cá nhân, tổ chức đứng ra kêu gọi quyên góp; kiểm tra tính xác thực của hoàn cảnh cần giúp đỡ trước khi ủng hộ.',
          'Chỉ chuyển tiền thông qua các kênh chính thức, tài khoản được công khai và xác minh rõ chủ tài khoản.',
          'Không tin tưởng tuyệt đối vào hình ảnh, video hoặc những câu chuyện kêu gọi từ thiện được chia sẻ trên mạng xã hội.',
          'Tuyệt đối không cung cấp mật khẩu ngân hàng, mã OTP, thông tin thẻ, căn cước công dân cho người lạ; không truy cập đường link không rõ nguồn gốc.',
          'Khi phát hiện dấu hiệu nghi vấn lừa đảo, lưu giữ hình ảnh, tin nhắn, thông tin tài khoản nhận tiền và kịp thời trình báo cơ quan Công an nơi gần nhất; chủ động kiểm chứng thông tin trước khi quyên góp.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: vì sao ảnh thật vẫn có thể là lời kêu gọi giả',
        paragraphs: [
          'Crisis Shield phân tích: điểm nguy hiểm nhất của thủ đoạn này là hình ảnh, video trong bài kêu gọi có thể hoàn toàn thật — người bệnh thật, trẻ mồ côi thật, gia đình gặp nạn thật — nhưng tài khoản nhận tiền thì không liên quan gì tới họ. Ảnh thật chỉ chứng minh hoàn cảnh đó từng tồn tại ở đâu đó, không chứng minh Fanpage đang đăng lại ảnh là đơn vị được ủy quyền quyên góp, càng không chứng minh số tài khoản trong bài thuộc về người cần giúp. Vì vậy, bước kiểm chứng quyết định không nằm ở cảm xúc khi xem ảnh, mà ở ba câu hỏi khô khan: tổ chức đứng ra kêu gọi là ai, kênh chính thức của họ có đăng cùng lời kêu gọi và cùng số tài khoản hay không, và tên chủ tài khoản nhận tiền có khớp với tổ chức, cá nhân được công bố hay không. Cảnh báo của công an Quảng Ninh cũng đặt trọng tâm đúng vào việc xác minh danh tính, hoàn cảnh và chủ tài khoản, thay vì khuyên người dân ngừng làm từ thiện.',
          'Điểm thứ hai là biến thể “nhận quà, nhận học bổng” nguy hiểm hơn biến thể quyên góp ở chỗ nó đổi chiều dòng tiền trong đầu nạn nhân: bạn tưởng mình sắp nhận hỗ trợ nên sẵn sàng cung cấp thông tin cá nhân, số tài khoản, thậm chí mã OTP để “xác nhận nhận tiền”, trong khi không một chương trình tặng quà, hỗ trợ tiền mặt hay trao học bổng hợp lệ nào cần mã OTP ngân hàng của người nhận. Mã OTP là chìa khóa phê duyệt giao dịch từ tài khoản của bạn, không phải mã xác nhận bạn được nhận tiền. Bất kỳ chương trình nào yêu cầu OTP, mật khẩu ngân hàng, thông tin thẻ hay ảnh căn cước để trao quà Tết đều phải dừng ngay, dù Fanpage trông giống cơ quan, tổ chức có uy tín đến đâu.',
          'Điểm thứ ba liên quan trực tiếp tới chủ Fanpage, tổ chức thiện nguyện và doanh nghiệp làm chương trình Tết thật. Khi Fanpage giả mạo dùng đúng tên, logo, hình ảnh của bạn để kêu gọi quyên góp, thiệt hại không chỉ là tiền của người ủng hộ bị chiếm đoạt mà còn là uy tín của chính tổ chức bị giả mạo, nhất là khi đối tượng xóa bài, khóa tài khoản, chặn liên lạc ngay sau khi nhận tiền khiến người dân quay lại chất vấn kênh chính thức. Vì vậy, đơn vị tổ chức quyên góp thật cần công bố duy nhất một kênh, một số tài khoản nhận tiền trên kênh chính thức đã xác minh, ghim bài cảnh báo tài khoản giả mạo trong suốt đợt kêu gọi, và rà soát, báo cáo các Fanpage, tài khoản trùng tên, trùng logo mỗi ngày trong dịp giáp Tết.',
        ],
      },
      {
        heading: 'Cách kiểm chứng một lời kêu gọi quyên góp trước khi chuyển tiền',
        bullets: [
          'Tìm kênh chính thức của tổ chức, cá nhân kêu gọi bằng cách tự gõ tên, tự vào trang đã biết từ trước, không bấm vào link trong bài kêu gọi, tin nhắn hay bình luận được chia sẻ lại.',
          'Đối chiếu ba điểm trên kênh chính thức: có đúng đợt kêu gọi này không, số tài khoản nhận tiền có trùng khớp không, tên chủ tài khoản có khớp với tổ chức, cá nhân được công bố không. Lệch một điểm là dừng và hỏi lại qua kênh chính thức.',
          'Cảnh giác tài khoản, Fanpage mới lập, ít bài đăng cũ, đổi tên gần đây, tắt bình luận, chỉ nhận tiền vào tài khoản cá nhân không rõ chủ, thúc giục chuyển gấp hoặc hứa tặng quà, học bổng kèm điều kiện cung cấp thông tin.',
          'Không cung cấp mật khẩu ngân hàng, mã OTP, thông tin thẻ, ảnh căn cước cho bất kỳ chương trình tặng quà, hỗ trợ tiền mặt, học bổng nào; không truy cập link đăng ký nhận hỗ trợ không rõ nguồn gốc.',
          'Nếu muốn ủng hộ nhưng chưa kiểm chứng được, chuyển qua kênh chính thức của cơ quan, tổ chức thiện nguyện đã biết hoặc liên hệ trực tiếp đơn vị, địa phương nơi hoàn cảnh được nêu, thay vì chuyển theo số tài khoản trong bài chia sẻ.',
          'Chụp lại bài kêu gọi, tên Fanpage, đường link, số tài khoản nhận tiền trước khi chuyển; đây là bằng chứng cần thiết nếu sau đó phát hiện giả mạo, vì đối tượng thường xóa bài, khóa tài khoản rất nhanh.',
        ],
      },
      {
        heading: 'Việc cần làm ngay nếu đã chuyển tiền hoặc đã đưa mã OTP',
        bullets: [
          'Liên hệ ngay ngân hàng của bạn, báo giao dịch nghi ngờ lừa đảo, đề nghị hỗ trợ tra soát, phong tỏa hoặc thu hồi nếu còn kịp; đồng thời đổi mật khẩu ngân hàng, kiểm tra thiết bị đăng nhập và các giao dịch lạ nếu đã cung cấp mã OTP, thông tin thẻ.',
          'Lưu giữ toàn bộ bằng chứng: ảnh chụp bài kêu gọi, tin nhắn, đường link Fanpage, tài khoản, số tài khoản nhận tiền, biên lai chuyển khoản, thời gian giao dịch; không xóa đoạn chat dù đối tượng đã chặn liên lạc.',
          'Trình báo cơ quan Công an nơi gần nhất kèm bằng chứng đã lưu, đúng khuyến cáo của Phòng Cảnh sát hình sự, Công an TP Quảng Ninh.',
          'Báo cáo Fanpage, tài khoản giả mạo trên Facebook, Zalo, TikTok và thông báo cho tổ chức, cá nhân bị giả mạo qua kênh chính thức để họ cảnh báo cộng đồng, tránh thêm người chuyển tiền.',
          'Cảnh báo người thân, bạn bè đã chia sẻ bài kêu gọi đó, vì một lượt chia sẻ từ người quen là cách lời kêu gọi giả mạo vượt qua được sự cảnh giác ban đầu.',
          'Không trả tiền cho bất kỳ dịch vụ nào hứa lấy lại tiền quyên góp, xóa Fanpage giả mạo hay “can thiệp ngân hàng” bằng cách yêu cầu mật khẩu, mã OTP của bạn; Crisis Shield không bao giờ hỏi mật khẩu hay mã xác thực.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo của công an Quảng Ninh là khuyến cáo phòng ngừa dịp giáp Tết Nguyên đán; cảnh báo không công bố số vụ, số tiền thiệt hại, không nêu tên một Fanpage, tổ chức cụ thể nào bị giả mạo và không khẳng định mọi hoạt động quyên góp, tặng quà, trao học bổng trên mạng xã hội đều là lừa đảo. Nhiều chương trình thiện nguyện dịp Tết là thật và cần sự ủng hộ của cộng đồng; điều cảnh báo yêu cầu là kiểm chứng danh tính, hoàn cảnh và chủ tài khoản trước khi chuyển tiền, thay vì tin tuyệt đối vào hình ảnh, câu chuyện được chia sẻ.',
          'Nếu tổ chức, doanh nghiệp hoặc Fanpage của bạn đang bị giả mạo để kêu gọi quyên góp, nhận quà Tết hoặc chiếm đoạt tiền của khách hàng, người ủng hộ, chi phí đánh giá hồ sơ của Crisis Shield được báo riêng qua tin nhắn sau khi xem bằng chứng, tình trạng Fanpage giả mạo và thiệt hại cụ thể, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'gia-mao-fanpage-dai-ly-ve-may-bay-tau-xe-dip-tet-lua-chuyen-tien-giu-cho', 'facebook-bi-hack-nhan-tin-vay-tien-ban-be'],
    serviceLink: { href: '/services/mat-quyen-quan-tri-fanpage', label: 'Xem dịch vụ xử lý Fanpage bị giả mạo, mất quyền quản trị' },
  },
  {
    slug: 'trao-luu-dang-anh-can-cuoc-tiktok-cong-an-gia-lai-canh-bao-lo-du-lieu-ca-nhan',
    kind: 'tin-tuc',
    publishedAt: '2026-12-22T12:05:00+07:00',
    sourceLabel: 'Cảnh báo của Công an phường Hoài Nhơn Nam, tỉnh Gia Lai, đăng trên Cổng thông tin điện tử Công an tỉnh Gia Lai; Người Đưa Tin đăng lại ngày 21/12/2026',
    sourceUrl: 'https://www.nguoiduatin.vn/canh-bao-nguy-co-lo-lot-du-lieu-ca-nhan-tu-trao-luu-cong-khai-hinh-anh-can-cuoc-204261220150743863.htm',
    title: 'Trào lưu đăng ảnh căn cước trên TikTok: công an Gia Lai cảnh báo che một phần số vẫn lộ dữ liệu để giả mạo danh tính',
    description: 'Công an phường Hoài Nhơn Nam, tỉnh Gia Lai cảnh báo trào lưu đăng video khoe ảnh căn cước, so sánh ảnh giấy tờ qua các năm trên TikTok. Ngay cả khi che một phần số định danh, ảnh chân dung, họ tên, ngày sinh, quê quán và nơi cư trú còn lại vẫn đủ để kẻ xấu dựng hồ sơ giả mạo, lập tài khoản mạng xã hội giả và soạn kịch bản lừa đảo. Bài này ghi lại đúng cảnh báo chính thức, tách riêng phân tích của Crisis Shield và việc cần làm nếu bạn đã lỡ đăng.',
    excerpt: 'Che vài số trên căn cước chưa đủ an toàn. Phần còn lại của tấm thẻ, ghép với thông tin công khai trên Facebook, TikTok, Zalo, vẫn dựng được một hồ sơ giả mạo khá đầy đủ về bạn.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/trao-luu-dang-anh-can-cuoc-tiktok-cong-an-gia-lai-canh-bao-lo-du-lieu-ca-nhan.svg',
    keywords: ['trào lưu đăng ảnh căn cước tiktok', 'công an gia lai cảnh báo ảnh căn cước', 'đăng ảnh cccd lên mạng xã hội lộ dữ liệu', 'che số căn cước vẫn bị giả mạo danh tính', 'hình ảnh căn cước dữ liệu cá nhân nhạy cảm'],
    tags: ['Dữ liệu cá nhân', 'Bị hack', 'Lừa đảo'],
    intro: [
      'Trên TikTok đang xuất hiện nhiều video khoe ảnh căn cước, so sánh hình ảnh trên giấy tờ tùy thân qua các năm hoặc dùng ảnh căn cước để tham gia các trào lưu dựng bằng mẫu có sẵn trên CapCut, kèm âm nhạc và hiệu ứng. Theo cảnh báo của Công an phường Hoài Nhơn Nam, tỉnh Gia Lai, đăng trên Cổng thông tin điện tử Công an tỉnh Gia Lai và được Người Đưa Tin đăng lại ngày 21/12/2026, nhiều video hiển thị họ tên, ngày sinh, quê quán, nơi cư trú, thậm chí một phần số định danh cá nhân, và một số nội dung thu hút hàng trăm nghìn lượt yêu thích, bình luận, chia sẻ.',
      'Điểm đáng chú ý của cảnh báo này là cơ quan công an không nói chung chung “đừng đăng giấy tờ”, mà chỉ rõ cơ chế rủi ro: che một phần số căn cước vẫn chưa đủ, ảnh căn cước đơn lẻ cũng không tự động mở được tài khoản ngân hàng hay vay được tiền, và tự đăng ảnh căn cước của mình không mặc nhiên là vi phạm pháp luật. Bài viết dưới đây ghi lại đúng nội dung cảnh báo chính thức, rồi tách riêng phần phân tích của Crisis Shield để bạn biết mình cần gỡ, khóa và kiểm tra những gì.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức trong cảnh báo của công an Gia Lai',
        bullets: [
          'Người tham gia trào lưu có thể vô tình công khai dữ liệu định danh cá nhân, tạo điều kiện cho đối tượng xấu thu thập, tổng hợp và khai thác thông tin.',
          'Ngay cả khi đã che một phần số căn cước, ảnh chân dung, họ tên, ngày sinh và những dữ liệu còn lại vẫn có thể bị dùng để giả mạo danh tính, lập tài khoản mạng xã hội giả, mạo danh người quen hoặc dựng kịch bản lừa đảo.',
          'Thông tin căn cước kết hợp với dữ liệu công khai trên Facebook, TikTok, Zalo có thể giúp đối tượng xây dựng hồ sơ chi tiết về một cá nhân, từ đó giả danh nhân viên ngân hàng, cơ quan nhà nước, đăng ký dịch vụ trực tuyến trái phép, lừa đảo, hoặc đe dọa, bôi nhọ bằng hình ảnh chỉnh sửa, cắt ghép. Xóa video sau khi đăng không bảo đảm các bản sao người khác đã lưu được xóa bỏ.',
          'Cảnh báo cũng nêu giới hạn thật: ảnh căn cước đơn lẻ không đồng nghĩa đối tượng có thể tự động mở tài khoản ngân hàng, vay tiền hoặc chiếm quyền tài khoản định danh điện tử, vì nhiều dịch vụ còn có bước xác thực bổ sung; dữ liệu bị lộ làm tăng nguy cơ khi kết hợp với thông tin và thủ đoạn gian lận khác. Không thể chỉ căn cứ ảnh chụp màn hình để khẳng định mọi thông tin trong các video đều là dữ liệu thật, vì một số nội dung có thể dùng giấy tờ mô phỏng hoặc hình ảnh chỉnh sửa.',
        ],
      },
      {
        heading: 'Khung pháp lý được cảnh báo dẫn chiếu',
        bullets: [
          'Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15, có hiệu lực từ ngày 01/01/2026, bảo vệ dữ liệu cá nhân và nghiêm cấm hành vi xử lý trái phép, mua bán, chiếm đoạt hoặc cố ý làm lộ dữ liệu cá nhân.',
          'Nghị định 356/2025/NĐ-CP, có hiệu lực từ ngày 01/01/2026, xác định hình ảnh thẻ căn cước, căn cước công dân và chứng minh nhân dân thuộc danh mục dữ liệu cá nhân nhạy cảm.',
          'Tùy tính chất, mức độ và hậu quả, hành vi thu thập, sử dụng hoặc mua bán trái phép dữ liệu của người khác có thể bị xử lý hành chính hoặc hình sự.',
          'Cần phân biệt: tự đăng tải hình ảnh căn cước của mình không mặc nhiên là hành vi vi phạm pháp luật, nhưng tiềm ẩn nguy cơ mất an toàn dữ liệu; việc người khác thu thập, khai thác hoặc sử dụng thông tin đó vào mục đích trái pháp luật mới có thể phát sinh trách nhiệm pháp lý.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức của Công an phường Hoài Nhơn Nam',
        bullets: [
          'Không công khai hình ảnh đầy đủ của căn cước, hộ chiếu và các giấy tờ chứa thông tin định danh lên mạng xã hội; không tham gia trào lưu yêu cầu cung cấp số định danh, ảnh giấy tờ hoặc mã QR cá nhân.',
          'Khi cần chia sẻ giấy tờ cho mục đích hợp pháp, chỉ cung cấp qua kênh đáng tin cậy, giới hạn thông tin ở mức cần thiết và che những dữ liệu không liên quan.',
          'Tuyệt đối không gửi ảnh hai mặt căn cước cho tài khoản lạ, không cung cấp mật khẩu, mã OTP hoặc thực hiện xác thực khuôn mặt theo yêu cầu của người không rõ danh tính.',
          'Nếu đã đăng tải ảnh căn cước thật, gỡ bỏ nội dung để hạn chế tiếp tục phát tán, đồng thời kiểm tra các bài đăng liên quan và chế độ riêng tư của tài khoản.',
          'Khi phát hiện hình ảnh, thông tin căn cước bị sử dụng trái phép, lưu giữ bằng chứng, báo cáo tài khoản vi phạm và trình báo cơ quan công an; nếu có giao dịch tài chính đáng ngờ hoặc dấu hiệu giả mạo danh tính, nhanh chóng liên hệ ngân hàng, tổ chức liên quan để kiểm tra và bảo vệ.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: vì sao “che vài số” vẫn là tự lộ hồ sơ',
        paragraphs: [
          'Crisis Shield phân tích: sai lầm phổ biến nhất là nghĩ dữ liệu chỉ nguy hiểm khi lộ đủ 12 số định danh. Thực tế, kẻ giả mạo hiếm khi cần một dữ liệu hoàn hảo; họ cần đủ mảnh ghép để câu chuyện nghe đáng tin. Họ tên, ngày sinh, quê quán, nơi cư trú và ảnh chân dung trên căn cước, ghép với số điện thoại, nơi làm việc, ảnh gia đình, lịch trình đã công khai trên Facebook, TikTok, Zalo, đủ để dựng tài khoản giả mạo giống bạn, nhắn tin cho người quen bằng đúng tên gọi và chi tiết đời sống, hoặc đóng vai nhân viên ngân hàng, cơ quan nhà nước đọc đúng thông tin của bạn để tạo niềm tin trước khi yêu cầu mã OTP, chuyển tiền hay xác thực khuôn mặt. Cảnh báo của công an Gia Lai cũng nhấn mạnh đúng điểm kết hợp dữ liệu này, và đó là lý do che một phần số mà vẫn để nguyên phần còn lại của tấm thẻ thì rủi ro giảm rất ít.',
          'Điểm thứ hai là tính không thu hồi được. Một video trào lưu có thể bị người khác tải xuống, chụp màn hình trong vài giây đầu, trước khi bạn kịp xóa; mẫu dựng sẵn trên CapCut còn khiến ảnh giấy tờ xuất hiện rõ, thẳng, đủ sáng — đúng định dạng dễ trích xuất thông tin nhất. Vì vậy, việc gỡ bài chỉ là bước hạn chế phát tán tiếp, không phải nút hoàn tác. Sau khi gỡ, bạn vẫn cần coi phần dữ liệu đã lộ là đã nằm ngoài tầm kiểm soát và chuyển sang thế phòng thủ: khóa riêng tư, bật xác thực hai lớp, cảnh giác các cuộc gọi, tin nhắn đọc đúng họ tên, ngày sinh của mình — vì từ nay, việc người lạ biết đúng thông tin cá nhân không còn chứng minh họ là cơ quan thật nữa.',
          'Điểm thứ ba liên quan trực tiếp tới tài khoản mạng xã hội và Fanpage. Ảnh chân dung rõ nét kèm họ tên, ngày sinh là nguyên liệu để lập tài khoản giả mạo bạn hoặc nhân viên của bạn, rồi nhắn cho khách hàng, bạn bè xin chuyển khoản, gửi link độc hoặc yêu cầu quyền quản trị. Nếu bạn là chủ Fanpage, quản trị viên BM, hãy coi việc nhân sự đăng ảnh giấy tờ theo trào lưu là một rủi ro vận hành thật, không phải chuyện cá nhân vô hại, và nhắc cả đội không tham gia các trào lưu yêu cầu ảnh giấy tờ, số định danh hay mã QR cá nhân.',
        ],
      },
      {
        heading: 'Việc nên làm ngay nếu bạn hoặc người thân đã đăng',
        bullets: [
          'Gỡ video, bài đăng chứa ảnh căn cước thật trên mọi nền tảng, kiểm tra cả mục lưu trữ, bản nháp, video đã tải lại trên tài khoản khác và yêu cầu gỡ nếu phát hiện bản sao.',
          'Rà soát chế độ riêng tư của Facebook, TikTok, Zalo: giới hạn người xem ngày sinh, số điện thoại, danh sách bạn bè, nơi ở và các bài đăng cũ chứa giấy tờ, vé, lịch trình.',
          'Bật xác thực hai lớp cho email, Facebook, TikTok, Zalo, ngân hàng; đổi mật khẩu nếu từng dùng ngày sinh, số định danh hoặc thông tin trên căn cước làm mật khẩu.',
          'Cảnh báo người thân, khách hàng về khả năng xuất hiện tài khoản giả mạo dùng đúng họ tên, ảnh chân dung của bạn; thống nhất cách xác minh khi có tin nhắn vay tiền, chuyển khoản, gửi mã.',
          'Lưu bằng chứng và báo cáo tài khoản giả mạo, nội dung dùng trái phép hình ảnh căn cước của bạn trên nền tảng; trình báo cơ quan công an và liên hệ ngân hàng ngay khi có giao dịch đáng ngờ.',
          'Không gửi ảnh hai mặt căn cước, mật khẩu hay mã OTP cho bất kỳ dịch vụ nào hứa “xóa dữ liệu đã lộ”, “gỡ video khỏi mọi nơi” hay “khôi phục danh tính” bằng cách đăng nhập hộ; Crisis Shield không bao giờ hỏi mật khẩu hay mã xác thực của bạn.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo của công an Gia Lai là khuyến cáo phòng ngừa trước một trào lưu đang diễn ra; cảnh báo không công bố số người đã bị thiệt hại từ trào lưu này, không khẳng định mọi video đều chứa giấy tờ thật và cũng nói rõ ảnh căn cước đơn lẻ không tự động mở được tài khoản ngân hàng, vay tiền hay chiếm quyền tài khoản định danh điện tử. Vì vậy, không nên hoảng loạn, nhưng cũng không nên coi việc đã che vài số là đã an toàn.',
          'Nếu hình ảnh, thông tin căn cước của bạn đã bị dùng để lập tài khoản giả mạo, chiếm quyền Facebook, Fanpage hoặc lừa người quen chuyển tiền, chi phí đánh giá hồ sơ của Crisis Shield được báo riêng qua tin nhắn sau khi xem bằng chứng, tình trạng tài khoản giả mạo và thiệt hại cụ thể, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['dang-anh-cccd-ve-may-bay-lich-trinh-facebook-zalo-lo-thong-tin-ca-nhan', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'deepfake-goi-video-gia-mao-nguoi-than-facebook-zalo-chiem-tai-khoan'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, giả mạo danh tính' },
  },
  {
    slug: 'facebook-dinh-chi-180-ngay-tien-kiem-tien-thanh-toan-bi-giu',
    kind: 'huong-dan',
    publishedAt: '2026-12-22T09:45:00+07:00',
    title: 'Facebook bị đình chỉ 180 ngày, tiền kiếm tiền và khoản thanh toán đang chờ có bị mất không?',
    description: 'Tài khoản Facebook bị đình chỉ 180 ngày trong lúc đang có tiền từ sao, quảng cáo trong luồng, tiền thưởng hoặc khoản thanh toán của khách hàng chờ xử lý. Bài này tách rõ tiền của Meta trả cho người sáng tạo, tiền khách trả qua kênh bán hàng và số dư quảng cáo, điều gì bị giữ, điều gì vẫn về tài khoản ngân hàng và việc cần làm trong hạn kháng nghị.',
    excerpt: 'Ba loại tiền bị ảnh hưởng khác nhau khi tài khoản đình chỉ: tiền Meta trả bạn, tiền khách trả bạn và tiền bạn nạp quảng cáo. Nhầm lẫn ba loại này là lý do nhiều người hoảng loạn sai chỗ và bỏ quên hạn kháng nghị.',
    category: 'Đình chỉ / khóa tài khoản',
    readTime: '7 phút',
    image: '/article-images/facebook-dinh-chi-180-ngay-tien-kiem-tien-thanh-toan-bi-giu.svg',
    keywords: ['facebook bị đình chỉ 180 ngày tiền kiếm tiền', 'tài khoản bị đình chỉ tiền sao facebook có mất không', 'thanh toán facebook bị giữ khi tài khoản đình chỉ', 'kiếm tiền facebook bị đình chỉ 180 ngày'],
    tags: ['Đình chỉ 180 ngày', 'Kiếm tiền / thanh toán', 'Fanpage / BM'],
    intro: [
      'Người sáng tạo nội dung, chủ Fanpage bán hàng, người chạy quảng cáo thường hỏi cùng một câu khi tài khoản cá nhân bị đình chỉ 180 ngày: tiền đang chờ thanh toán có mất không. Câu trả lời phụ thuộc vào việc đó là tiền gì, vì Meta xử lý ba dòng tiền theo ba cơ chế khác nhau, và đình chỉ tài khoản cá nhân không đồng nghĩa mọi dòng tiền đều bị xóa.',
      'Bài này tách rõ ba trường hợp: tiền Meta trả cho bạn qua chương trình kiếm tiền, tiền khách hàng trả cho bạn qua kênh bán hàng, và số dư quảng cáo bạn đã nạp. Với mỗi trường hợp, bài viết nêu điều gì thường xảy ra, bạn kiểm tra được ở đâu bằng kênh chính thức, và việc nào phải làm ngay trong hạn kháng nghị 180 ngày để không tự làm mất tiền của mình.',
    ],
    sections: [
      {
        heading: 'Tiền Meta trả cho người sáng tạo: sao, quảng cáo trong luồng, tiền thưởng',
        bullets: [
          'Thu nhập từ sao, quảng cáo trong luồng, đăng ký trả phí hay chương trình tiền thưởng được Meta ghi nhận vào tài khoản thanh toán của Fanpage hoặc hồ sơ chuyên nghiệp, chi trả theo chu kỳ khi đạt ngưỡng tối thiểu và thông tin thuế, ngân hàng hợp lệ. Tài khoản cá nhân quản trị bị đình chỉ không tự động xóa khoản thu nhập đã ghi nhận của trang, nhưng bạn mất đường vào để xem bảng điều khiển, sửa thông tin thanh toán và nhận thông báo nếu có vấn đề.',
          'Rủi ro thật nằm ở chỗ khác: nếu chính Fanpage hoặc hồ sơ kiếm tiền bị hạn chế kiếm tiền vì vi phạm chính sách kiếm tiền, Meta có thể giữ khoản thanh toán liên quan tới nội dung vi phạm và yêu cầu khắc phục trước khi trả. Đây là quyết định riêng về kiếm tiền, tách khỏi quyết định đình chỉ tài khoản cá nhân, và có đường yêu cầu xem xét riêng trong mục chất lượng trang, trạng thái kiếm tiền.',
          'Nếu bạn là quản trị viên duy nhất và không còn ai vào được trang, khoản thanh toán vẫn có thể về ngân hàng theo lịch nếu thông tin thanh toán đã hoàn chỉnh từ trước, nhưng bất kỳ lỗi nào như sai thông tin thuế, tài khoản ngân hàng đóng, ngưỡng chưa đạt đều không có người xử lý. Đó là lý do bổ sung quản trị viên dự phòng cho trang kiếm tiền quan trọng không kém kháng nghị.',
          'Lưu lại bằng chứng thu nhập theo thời gian nếu còn truy cập được qua quản trị viên khác: ảnh chụp bảng điều khiển thu nhập, lịch sử thanh toán, email thông báo thanh toán của Meta. Hồ sơ này giúp đối chiếu khi tài khoản được khôi phục và là căn cứ nếu phải khiếu nại khoản thanh toán cụ thể.',
        ],
      },
      {
        heading: 'Tiền khách hàng trả bạn và số dư quảng cáo đã nạp',
        bullets: [
          'Tiền khách chuyển khoản, đặt cọc qua ngân hàng, ví điện tử của chính bạn không nằm trong tay Meta nên không bị đình chỉ tài khoản làm mất. Vấn đề là vận hành: khách không nhắn được vào trang, không thấy bài đăng mới, đơn đang giao dở không có kênh xác nhận. Hãy thông báo kênh liên lạc chính thức tạm thời qua Zalo, website, số điện thoại đã công bố trước đó, và cảnh báo khách về tài khoản giả mạo nhân lúc trang của bạn gián đoạn để nhận cọc.',
          'Số dư quảng cáo trả trước trong tài khoản quảng cáo thuộc về tài khoản quảng cáo đó, không chuyển sang tài khoản khác được theo quy định của Meta. Nếu tài khoản cá nhân bị đình chỉ nhưng tài khoản quảng cáo và BM còn quản trị viên khác, số dư vẫn dùng tiếp được. Nếu không còn ai vào được BM, số dư nằm yên trong đó; khôi phục tài khoản quản trị là đường lấy lại quyền sử dụng, không có biểu mẫu rút số dư về ngân hàng cho trường hợp này.',
          'Thẻ thanh toán gắn với tài khoản quảng cáo cần được kiểm tra: nếu quảng cáo vẫn đang chạy mà bạn không còn quyền dừng, hãy nhờ quản trị viên còn lại tắt chiến dịch, hoặc liên hệ ngân hàng để cân nhắc khóa giao dịch quảng cáo trong thời gian mất quyền kiểm soát, tránh chi tiêu ngoài ý muốn. Ghi lại mốc thời gian và lý do để đối chiếu hóa đơn sau này.',
          'Đơn hàng, tin nhắn khách, lịch sử giao dịch nên được sao lưu ra ngoài Facebook từ trước; nếu chưa, hãy khôi phục từ email thông báo, ứng dụng vận chuyển, sổ bán hàng và tin nhắn Zalo để tiếp tục phục vụ khách trong lúc kháng nghị.',
        ],
      },
      {
        heading: 'Việc cần làm ngay trong hạn 180 ngày',
        bullets: [
          'Kháng nghị tài khoản cá nhân bị đình chỉ qua đúng nút yêu cầu xem xét trên màn hình đăng nhập, trong hạn ghi trên thông báo, thường là 180 ngày. Đây là đường gốc để lấy lại quyền quản trị trang, BM và tài khoản thanh toán; mọi việc khác chỉ là giữ vận hành tạm thời.',
          'Nhờ quản trị viên còn lại kiểm tra ba nơi: trạng thái kiếm tiền và thông tin thanh toán của trang, số dư và chiến dịch đang chạy trong tài khoản quảng cáo, và hộp thư hỗ trợ của BM xem có thông báo giữ thanh toán, hạn chế nào khác không. Chụp màn hình từng nơi kèm ngày giờ.',
          'Không đổi thông tin thanh toán, không chuyển quyền sở hữu trang, BM trong lúc hồ sơ đang rối nếu không thật cần thiết; thay đổi dồn dập quanh thời điểm đình chỉ dễ kích hoạt thêm kiểm tra bảo mật và làm chậm mọi xem xét.',
          'Không đưa mật khẩu, mã xác thực cho bất kỳ ai hứa rút tiền, gỡ đình chỉ nhanh lấy phí phần trăm. Crisis Shield không bao giờ hỏi mật khẩu hay mã xác thực; chi phí hỗ trợ đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem thông báo đình chỉ, trạng thái trang và hạn kháng nghị.',
        ],
      },
      {
        heading: 'Giới hạn thật và câu hỏi thường gặp',
        paragraphs: [
          'Quyết định đình chỉ tài khoản, hạn chế kiếm tiền và giữ thanh toán đều thuộc về Meta theo từng chính sách riêng; khôi phục được tài khoản cá nhân không tự động gỡ hạn chế kiếm tiền của trang nếu trang có vi phạm riêng, và ngược lại. Điều bạn kiểm soát được là kháng nghị đúng hạn, giữ bằng chứng thu nhập, giữ kênh liên lạc với khách và không để trang, BM phụ thuộc một tài khoản duy nhất nữa.',
          'Hỏi: tài khoản bị đình chỉ vĩnh viễn, không kháng nghị được nữa thì tiền kiếm tiền sao? Khi đó đường còn lại là kiểm tra xem trang còn quản trị viên hợp lệ nào khác không và khoản thanh toán đã ghi nhận có đủ điều kiện chi trả theo thông tin thanh toán hiện có hay không; không có kênh chính thức nào cho phép người ngoài rút thay khoản tiền này.',
          'Hỏi: lập Fanpage mới, tài khoản mới để kiếm tiền tiếp có sao không? Tài khoản mới của cùng một người trong lúc tài khoản cũ đang đình chỉ dễ bị khóa xác minh, bị coi là né quyết định, và thu nhập của trang mới không gộp được với trang cũ. Ưu tiên vẫn là kháng nghị tài khoản chính trong hạn.',
        ],
      },
    ],
    related: ['facebook-dinh-chi-180-ngay-khang-nghi', 'quan-tri-vien-duy-nhat-fanpage-bi-dinh-chi-180-ngay', 'tai-khoan-ban-hang-facebook-bi-dinh-chi-180-ngay-giu-don-hang-khach-hang'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },
  {
    slug: 'khang-nghi-facebook-180-ngay-ten-biet-danh-khong-khop-cccd',
    kind: 'huong-dan',
    publishedAt: '2026-12-22T09:50:00+07:00',
    title: 'Tên Facebook là biệt danh, tên cửa hàng, không khớp CCCD: kháng nghị đình chỉ 180 ngày thế nào?',
    description: 'Nhiều tài khoản Facebook dùng biệt danh, tên rút gọn, tên cửa hàng từ nhiều năm, đến khi bị đình chỉ 180 ngày mới lo giấy tờ không khớp tên trên tài khoản. Bài này giải thích Meta đối chiếu điều gì trên giấy tờ, cách giải trình biệt danh cho nhất quán, giấy tờ bổ sung nào giúp ích và lỗi sửa tên, mượn giấy tờ người khác làm hồ sơ bị từ chối.',
    excerpt: 'Biệt danh không tự động làm hồ sơ kháng nghị thất bại. Điều làm hồ sơ yếu là giấy tờ, ngày sinh và lời giải trình không kể cùng một câu chuyện về cùng một con người.',
    category: 'Đình chỉ / khóa tài khoản',
    readTime: '7 phút',
    image: '/article-images/khang-nghi-facebook-180-ngay-ten-biet-danh-khong-khop-cccd.svg',
    keywords: ['tên facebook biệt danh kháng nghị 180 ngày', 'facebook đình chỉ tên không khớp cccd', 'kháng nghị facebook giấy tờ không khớp tên', 'đổi tên facebook biệt danh bị đình chỉ'],
    tags: ['Đình chỉ 180 ngày', 'Giấy tờ không khớp', 'Kháng nghị bị từ chối'],
    intro: [
      'Rất nhiều tài khoản Facebook ở Việt Nam dùng biệt danh, tên gọi ở nhà, tên rút gọn bỏ dấu, hoặc tên cửa hàng, tên thương hiệu cá nhân từ thời mới lập tài khoản. Khi tài khoản bị đình chỉ 180 ngày và Meta yêu cầu giấy tờ tùy thân, nỗi lo đầu tiên là tên trên CCCD không giống tên hiển thị trên Facebook thì kháng nghị có bị từ chối ngay không.',
      'Câu trả lời ngắn là không tự động. Meta xét giấy tờ để xác nhận bạn là một người thật, đủ tuổi, và là chủ của tài khoản theo tổng thể thông tin; tên hiển thị là một yếu tố trong tổng thể đó, không phải điều kiện duy nhất. Bài này nói rõ cách chuẩn bị hồ sơ khi tên Facebook là biệt danh, để lời giải trình và giấy tờ khớp nhau thành một câu chuyện nhất quán.',
    ],
    sections: [
      {
        heading: 'Meta đối chiếu điều gì trên giấy tờ của bạn',
        bullets: [
          'Chính sách tên của Meta yêu cầu tên trên Facebook là tên bạn dùng trong đời sống hằng ngày, có thể là biệt danh nếu đó là cách mọi người gọi bạn, nhưng không được là từ ngữ chung chung, tên tổ chức hay tên của người khác. Vì vậy biệt danh thật, dùng lâu năm, bạn bè khách hàng đều biết, khác hẳn tên cửa hàng hay tên vay mượn.',
          'Khi xét giấy tờ, những điểm được đối chiếu gồm họ tên, ngày sinh, ảnh chân dung trên giấy tờ so với ảnh hồ sơ, và tính nhất quán với thông tin tài khoản như ngày sinh đã khai, email, số điện thoại lâu năm. Ngày sinh khớp giấy tờ là điểm tựa quan trọng; nhiều hồ sơ biệt danh vẫn qua được nhờ ngày sinh đúng và ảnh rõ.',
          'Nếu cả tên lẫn ngày sinh trên tài khoản đều khác giấy tờ, hồ sơ yếu đi rõ rệt vì người xét duyệt không còn điểm neo nào để tin đây là cùng một người. Khi đó giải trình cần nói thẳng lý do khai sai từ đầu, kèm bằng chứng phụ về quá trình sử dụng tài khoản.',
          'Meta có thể yêu cầu đổi tên hiển thị về tên thật sau khi khôi phục, hoặc từ chối tên không tuân thủ chính sách tên. Được khôi phục tài khoản nhưng phải đổi tên là kết quả bình thường, không phải thất bại; bạn có thể thêm biệt danh vào mục tên khác trên hồ sơ nếu giao diện cho phép.',
        ],
      },
      {
        heading: 'Cách chuẩn bị hồ sơ khi tên là biệt danh',
        bullets: [
          'Chụp giấy tờ của chính bạn, rõ nét, đủ bốn góc, không che, không phản sáng: CCCD gắn chip là lựa chọn phổ biến nhất; hộ chiếu, giấy phép lái xe cũng được Meta chấp nhận trong nhiều trường hợp xác minh. Không chỉnh sửa ảnh giấy tờ, không dùng ảnh chụp màn hình mờ.',
          'Viết giải trình ngắn, đúng sự thật, theo thứ tự: tên thật trên giấy tờ là gì, tên hiển thị trên Facebook là biệt danh nào, dùng từ khi nào, vì sao dùng, ngày sinh trên tài khoản có khớp giấy tờ không. Nếu là tên cửa hàng, nói rõ đó là tên kinh doanh bạn dùng cho tài khoản cá nhân và bạn sẵn sàng đổi về tên thật.',
          'Bổ sung bằng chứng phụ nếu biểu mẫu cho phép đính kèm hoặc nếu được yêu cầu thêm: ảnh chụp màn hình tin nhắn, bài đăng cũ cho thấy bạn bè, khách hàng gọi bạn bằng biệt danh đó; giấy phép kinh doanh, hóa đơn, thẻ ngân hàng mang tên thật gắn với hoạt động của tài khoản. Bằng chứng phụ chỉ có giá trị khi nó nối được biệt danh với con người trên giấy tờ.',
          'Gửi qua đúng nút yêu cầu xem xét trên màn hình đăng nhập của tài khoản bị đình chỉ, trong hạn ghi trên thông báo. Mỗi lần gửi lại sau khi bị từ chối cần sửa đúng điểm yếu của lần trước, không gửi y nguyên một bộ hồ sơ nhiều lần.',
        ],
      },
      {
        heading: 'Lỗi làm hồ sơ biệt danh bị từ chối',
        bullets: [
          'Mượn giấy tờ của người thân, bạn bè vì nghĩ tên của họ gần với biệt danh hơn. Giấy tờ không phải của chủ tài khoản là gian dối danh tính; khi bị phát hiện, tài khoản có thể bị vô hiệu hóa vĩnh viễn và mất luôn cơ hội kháng nghị bằng giấy tờ thật.',
          'Thuê dịch vụ làm giấy tờ giả, chỉnh sửa ảnh CCCD cho khớp tên Facebook. Đây là hành vi giả mạo giấy tờ, rủi ro pháp lý thật, và Meta có hệ thống kiểm tra tính xác thực của giấy tờ; hồ sơ giả bị từ chối còn để lại dấu vết xấu cho mọi lần xét sau.',
          'Giải trình vòng vo, mỗi lần một lý do khác nhau, hoặc đổ lỗi cho người khác lập tài khoản hộ mà không có bằng chứng. Người xét duyệt cần một câu chuyện đơn giản, nhất quán, kiểm chứng được.',
          'Đưa mật khẩu, mã xác thực cho dịch vụ hứa đổi tên, gỡ đình chỉ không cần giấy tờ. Crisis Shield không bao giờ hỏi mật khẩu hay mã xác thực; chi phí hỗ trợ đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem thông báo đình chỉ, mức độ lệch tên và ngày sinh, và hạn kháng nghị.',
        ],
      },
      {
        heading: 'Giới hạn thật và câu hỏi thường gặp',
        paragraphs: [
          'Quyết định khôi phục thuộc về Meta; hồ sơ biệt danh được chuẩn bị tốt vẫn có thể bị yêu cầu bổ sung hoặc bị từ chối nếu tổng thể thông tin không đủ thuyết phục, và không ai ngoài Meta hứa chắc kết quả được. Điều bạn kiểm soát được là giấy tờ thật của chính mình, giải trình nhất quán và gửi trong hạn 180 ngày.',
          'Hỏi: tên Facebook là tên cửa hàng, Fanpage cũng cùng tên đó thì sao? Tài khoản cá nhân nên mang tên người thật; trang kinh doanh nên là Fanpage. Trong giải trình, hãy tách rõ hai thứ này và cam kết đổi tên tài khoản cá nhân về tên thật, đồng thời bổ sung quản trị viên dự phòng cho Fanpage để không phụ thuộc một tài khoản.',
          'Hỏi: đã bị từ chối một lần vì giấy tờ không khớp, còn gửi lại được không? Nếu màn hình đăng nhập vẫn còn nút yêu cầu xem xét và còn trong hạn, bạn gửi lại được với hồ sơ đã sửa: ảnh giấy tờ rõ hơn, giải trình nối biệt danh với tên thật, bằng chứng phụ. Nếu nút đã biến mất hoặc quá hạn, đường kháng nghị chính thức coi như đóng và cần đánh giá lại toàn bộ tình trạng tài khoản trước khi quyết định bước tiếp theo.',
        ],
      },
    ],
    related: ['giay-to-khong-khop-ten-ngay-sinh-khang-nghi-facebook', 'khang-nghi-facebook-bi-tu-choi-con-duong-nao', 'facebook-dinh-chi-180-ngay-khang-nghi'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },
  {
    slug: 'facebook-dinh-chi-180-ngay-khong-nhan-duoc-email-thong-bao',
    kind: 'huong-dan',
    publishedAt: '2026-12-22T09:55:00+07:00',
    title: 'Facebook bị đình chỉ 180 ngày nhưng không nhận được email thông báo: kiểm tra ở đâu, hạn kháng nghị tính thế nào?',
    description: 'Đăng nhập Facebook thấy thông báo đình chỉ 180 ngày nhưng hộp thư không có email nào của Meta. Bài này hướng dẫn kiểm tra thư rác, email cũ gắn với tài khoản, thông báo trong ứng dụng, cách xác định hạn kháng nghị khi không có email và lỗi chờ email rồi để quá hạn.',
    excerpt: 'Không thấy email không có nghĩa là chưa bị đình chỉ, và hạn kháng nghị vẫn chạy từ thông báo trên màn hình đăng nhập. Chờ email là cách nhiều người tự để quá hạn 180 ngày.',
    category: 'Đình chỉ / khóa tài khoản',
    readTime: '6 phút',
    image: '/article-images/facebook-dinh-chi-180-ngay-khong-nhan-duoc-email-thong-bao.svg',
    keywords: ['facebook đình chỉ 180 ngày không nhận được email', 'không thấy email thông báo đình chỉ facebook', 'hạn kháng nghị facebook 180 ngày tính từ khi nào', 'email meta đình chỉ tài khoản thư rác'],
    tags: ['Đình chỉ 180 ngày', 'Kháng nghị bị từ chối', 'Mất email / số điện thoại'],
    intro: [
      'Một tình huống rất phổ biến: đăng nhập Facebook, màn hình báo tài khoản bị đình chỉ, bạn có 180 ngày để kháng nghị, nhưng kiểm tra hộp thư thì không thấy email nào của Meta. Nhiều người nghĩ chưa có email chính thức thì chưa tính hạn, cứ chờ thêm, hoặc nghĩ thông báo trên màn hình là lỗi và vài hôm nữa tự hết.',
      'Thực tế, thông báo trên màn hình đăng nhập mới là căn cứ chính: đó là nơi Meta nêu lý do, hạn kháng nghị và đặt nút yêu cầu xem xét. Email chỉ là kênh thông báo phụ, có thể bị lọc vào thư rác, gửi về địa chỉ cũ bạn không còn dùng, hoặc không gửi trong một số trường hợp. Bài này hướng dẫn kiểm tra đầy đủ các nơi email có thể nằm, và quan trọng hơn là cách xử lý hạn kháng nghị khi không có email.',
    ],
    sections: [
      {
        heading: 'Email thông báo của Meta có thể đang nằm ở đâu',
        bullets: [
          'Kiểm tra thư rác, thư quảng cáo, mục cập nhật và toàn bộ hộp thư bằng từ khóa tìm kiếm như Facebook, Meta, đình chỉ, vô hiệu hóa, kháng nghị, kể cả bằng tiếng Anh như suspended, disabled, appeal. Email của Meta thường đến từ các địa chỉ thuộc facebookmail.com hoặc meta.com; hãy cảnh giác email giả mạo yêu cầu nhập mật khẩu, mã xác thực qua đường link lạ.',
          'Nhớ lại email nào gắn với tài khoản: nhiều tài khoản lập từ nhiều năm trước bằng email công ty cũ, email trường học, hộp thư Yahoo, Hotmail đã lâu không mở. Nếu còn đăng nhập được vào các hộp thư đó, kiểm tra cả thư rác của chúng; nếu không, ghi lại địa chỉ đó vì nó có thể được hỏi khi xác minh danh tính.',
          'Kiểm tra thông báo trong ứng dụng và hộp thư hỗ trợ: với tài khoản còn vào được một phần, mục thông báo, trạng thái tài khoản, hộp thư hỗ trợ trong cài đặt thường lưu quyết định và yêu cầu bổ sung của Meta. Với tài khoản bị đình chỉ hẳn, màn hình đăng nhập là nơi duy nhất hiển thị quyết định.',
          'Kiểm tra cả Instagram, Threads liên kết trong cùng Accounts Center và email gắn với chúng, vì thông báo về tài khoản liên kết đôi khi đến qua kênh của tài khoản còn lại.',
        ],
      },
      {
        heading: 'Hạn kháng nghị tính từ đâu khi không có email',
        bullets: [
          'Hạn kháng nghị là hạn ghi trên thông báo khi đăng nhập, thường là 180 ngày kể từ quyết định đình chỉ, có trường hợp ngắn hơn tùy loại vi phạm. Không nhận được email không làm hạn này dừng lại hay tính lại từ đầu.',
          'Chụp màn hình thông báo đình chỉ ngay lần đầu nhìn thấy, kèm ngày giờ trên điện thoại, tên tài khoản, lý do Meta nêu và hạn kháng nghị. Đây là mốc bằng chứng của bạn nếu sau này cần đối chiếu.',
          'Nếu màn hình chỉ báo đình chỉ mà không ghi rõ số ngày còn lại, hãy coi như hạn đang chạy và gửi kháng nghị sớm nhất có thể qua nút yêu cầu xem xét trên chính màn hình đó, thay vì chờ email xác nhận rồi mới chuẩn bị giấy tờ.',
          'Chuẩn bị sẵn giấy tờ tùy thân của chính bạn, ảnh chụp rõ nét, và giải trình trả lời đúng lý do Meta nêu. Gửi hồ sơ trong hạn quan trọng hơn gửi hồ sơ hoàn hảo nhưng muộn.',
        ],
      },
      {
        heading: 'Lỗi làm mất cơ hội khi không thấy email',
        bullets: [
          'Chờ email chính thức rồi mới kháng nghị, trong lúc hạn 180 ngày âm thầm chạy. Khi email không bao giờ đến hoặc đến hộp thư cũ không mở được, bạn đã mất phần lớn thời gian chuẩn bị.',
          'Bấm vào đường link trong email lạ tự xưng là Meta yêu cầu xác minh gấp, nhập mật khẩu và mã xác thực. Đây là chiêu chiếm tài khoản kinh điển đúng lúc người dùng đang hoảng; Meta không yêu cầu mật khẩu qua email, và Crisis Shield cũng không bao giờ hỏi mật khẩu hay mã xác thực của bạn.',
          'Đăng nhập thử liên tục trên nhiều thiết bị, nhiều địa chỉ mạng lạ để xem có vào được không. Việc này không gỡ được đình chỉ mà còn kích hoạt thêm kiểm tra bảo mật, làm hồ sơ kháng nghị thêm rối.',
          'Lập tài khoản mới dùng tiếp và bỏ mặc tài khoản cũ tới khi quá hạn. Tài khoản mới của cùng một người trong lúc tài khoản cũ đang đình chỉ dễ bị khóa xác minh; còn tài khoản cũ quá hạn kháng nghị có thể bị vô hiệu hóa vĩnh viễn và xóa dữ liệu.',
        ],
      },
      {
        heading: 'Giới hạn thật và câu hỏi thường gặp',
        paragraphs: [
          'Việc Meta gửi email thông báo hay không, và quyết định khôi phục sau kháng nghị, đều thuộc về Meta; không có kênh chính thức nào để yêu cầu gửi lại email đình chỉ theo yêu cầu. Điều bạn kiểm soát được là nhận diện đúng thông báo trên màn hình đăng nhập, giữ bằng chứng mốc thời gian và gửi kháng nghị trong hạn bằng giấy tờ thật.',
          'Hỏi: không có email, không nhớ email gắn với tài khoản thì kháng nghị được không? Được, nếu màn hình đăng nhập còn nút yêu cầu xem xét: bạn đăng nhập bằng thông tin vẫn nhớ, gửi giấy tờ và giải trình qua chính luồng đó. Mất cả mật khẩu lẫn email, số điện thoại là tình huống khó hơn và cần đánh giá riêng trước khi hứa hẹn bất cứ điều gì.',
          'Hỏi: đã quá 180 ngày mới phát hiện vì không thấy email thì sao? Khi quá hạn, nút kháng nghị thường biến mất và tài khoản có thể bị vô hiệu hóa vĩnh viễn; vẫn nên kiểm tra màn hình đăng nhập và hộp thư hỗ trợ xem còn đường xem xét nào không, đồng thời tải dữ liệu của bạn xuống nếu Meta còn cho phép, trước khi kết luận là hết cách.',
        ],
      },
    ],
    related: ['facebook-dinh-chi-180-ngay-khang-nghi', 'dem-nguoc-180-ngay-facebook-tinh-tu-khi-nao', 'facebook-dinh-chi-180-ngay-da-qua-han-con-lam-duoc-gi'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },
  {
    slug: 'meta-khong-gan-nhan-ai-mat-de-xuat-facebook-instagram-fanpage',
    kind: 'tin-tuc',
    publishedAt: '2026-12-22T07:05:00+07:00',
    sourceLabel: 'Cập nhật chính thức của Meta ngày 02/12/2026 trên Meta Newsroom về gắn nhãn nội dung do AI tạo; chi tiết về ảnh như thật, nhãn “Trang do AI tạo” được Gadgets 360 đăng ngày 03/12/2026',
    sourceUrl: 'https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/',
    title: 'Meta siết gắn nhãn AI từ 02/12/2026: ảnh, video như thật không gắn nhãn sẽ mất đề xuất trên Facebook, Instagram, Fanpage đăng người AI phải đổi nhãn',
    description: 'Ngày 02/12/2026, Meta cập nhật chính thức: nội dung AI như thật không gắn nhãn, và trong một số trường hợp cả hồ sơ đăng nội dung đó, sẽ không còn đủ điều kiện xuất hiện trong phần đề xuất trên Instagram và Facebook. Bài này ghi lại đúng thông báo của Meta, tách riêng phân tích của Crisis Shield về rủi ro cho Fanpage bán hàng dùng ảnh, video, người mẫu do AI tạo và cách rà soát trước khi mất đề xuất.',
    excerpt: 'Không xóa bài, không khóa tài khoản: Meta đánh vào đề xuất. Ảnh AI trông như ảnh chụp thật mà không gắn nhãn thì người chưa theo dõi sẽ không còn thấy bài của bạn.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/meta-khong-gan-nhan-ai-mat-de-xuat-facebook-instagram-fanpage.svg',
    keywords: ['meta gắn nhãn ai facebook instagram 02/12/2026', 'không gắn nhãn ai mất đề xuất fanpage', 'nhãn trang do ai tạo facebook', 'ảnh ai như thật phải gắn nhãn meta', 'fanpage mất đề xuất do nội dung ai'],
    tags: ['Fanpage', 'Giả mạo thương hiệu'],
    intro: [
      'Ngày 02/12/2026, Meta cập nhật bài viết chính thức trên Meta Newsroom về cách gắn nhãn nội dung do AI tạo, với thay đổi có hiệu lực ngay từ hôm đó: nội dung AI như thật không gắn nhãn, và trong một số trường hợp cả hồ sơ đăng nội dung đó, sẽ bắt đầu bị loại khỏi phần đề xuất trên Instagram và Facebook. Khi Meta phát hiện nội dung AI chưa khai báo mà thuộc diện phải gắn nhãn, người đăng sẽ được thông báo rằng phạm vi tiếp cận của nội dung đang bị giới hạn.',
      'Đây không phải thông báo khóa tài khoản hay xóa bài. Bài viết vẫn còn đó, người đã theo dõi vẫn có thể thấy, nhưng cánh cửa đưa bài tới người lạ — phần đề xuất trên Reels, Bảng feed, Khám phá — bị đóng lại cho tới khi người đăng tự khai báo nội dung do AI tạo hoặc yêu cầu xem xét lại nếu cho rằng Meta nhận diện nhầm. Bài viết dưới đây ghi lại đúng nội dung Meta công bố, rồi tách riêng phần phân tích của Crisis Shield cho chủ Fanpage, người bán hàng đang dùng ảnh, video AI.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Meta công bố ngày 02/12/2026',
        bullets: [
          'Meta cho biết mục tiêu là giúp người dùng nhận diện nội dung gốc trên Instagram và Facebook do AI tạo, gồm ảnh và video trông như thật cùng âm thanh nghe như thật, và khuyến khích người đăng tự khai báo khi dùng AI.',
          'Từ ngày 02/12/2026, Meta bắt đầu khiến nội dung AI như thật không gắn nhãn — và trong một số trường hợp, hồ sơ đăng nội dung đó — không còn đủ điều kiện xuất hiện trong phần đề xuất trên Instagram và Facebook.',
          'Khi Meta phát hiện nội dung AI chưa khai báo thuộc diện phải gắn nhãn, người đăng được thông báo phạm vi tiếp cận đang bị giới hạn; để đủ điều kiện đề xuất trở lại, người đăng tự khai báo nội dung do AI tạo hoặc yêu cầu xem xét lại nếu tin rằng Meta đã nhầm.',
          'Meta cũng nói thẳng giới hạn của chính mình: không thể gắn nhãn mọi ảnh, video hay âm thanh do AI tạo, và hệ thống sẽ tiếp tục được cải thiện khi công cụ AI thay đổi. Thông báo không nêu con số bài viết hay tài khoản bị ảnh hưởng.',
        ],
      },
      {
        heading: 'Chi tiết áp dụng được báo chí ghi nhận từ thông báo của Meta',
        bullets: [
          'Ảnh AI trông như ảnh chụp thật nay thuộc diện phải khai báo, bên cạnh video như thật và âm thanh nghe như thật đã có từ trước; tiêu chí được nêu là nội dung có thể khiến người xem nhầm với ảnh, video hoặc bản ghi âm thật.',
          'Nội dung chỉnh sửa nhẹ bằng AI hoặc có phong cách rõ ràng không giống thật, như hoạt hình, tranh vẽ, không bắt buộc gắn nhãn theo thông tin được ghi nhận.',
          'Nhãn AI tự nó mang tính thông tin và không làm giảm phân phối; phần bị giới hạn là nội dung thuộc diện phải gắn nhãn mà không gắn. Người đăng lặp lại việc không gắn nhãn có thể khiến cả hồ sơ hoặc Trang mất điều kiện đề xuất.',
          'Trên Facebook, nhãn cũ dành cho Trang đăng nội dung có người do AI tạo được đổi thành nhãn “Trang do AI tạo” (AI-generated Page); Trang tự gắn nhãn này không bị thay đổi phạm vi tiếp cận, Trang bị phát hiện mà không gắn có thể bị giới hạn đề xuất. Nhãn này chỉ áp dụng cho Trang, không áp dụng cho hồ sơ cá nhân kể cả khi bật Chế độ chuyên nghiệp.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: vì sao chủ Fanpage bán hàng cần rà soát ngay',
        paragraphs: [
          'Rủi ro lớn nhất không nằm ở một bài bị giới hạn, mà ở chỗ nhiều Fanpage không biết mình đang vi phạm. Ảnh sản phẩm dựng bằng AI trông như ảnh chụp thật, video người mẫu ảo giới thiệu hàng, giọng đọc AI nghe như người thật — đây là những định dạng bán hàng phổ biến nhất hiện nay và cũng đúng nhóm nội dung Meta đưa vào diện phải khai báo. Crisis Shield phân tích: nếu đội nội dung cứ đăng theo thói quen cũ, không bật nhãn AI, Fanpage có thể mất đề xuất dần dần mà không có một thông báo khóa nào để giật mình; biểu hiện chỉ là bài đăng không còn tới được người lạ, lượng khách mới giảm, trong khi người đã theo dõi vẫn thấy bài bình thường nên rất dễ kết luận nhầm là do thuật toán hay do mùa vụ.',
          'Điểm thứ hai là ranh giới “chỉnh sửa nhẹ” và “như thật” do Meta đánh giá, không phải do người đăng tự quyết. Làm mờ nền, chỉnh màu, lọc da cho ảnh chụp thật khác hẳn việc tạo ra một người, một bối cảnh hay một sản phẩm không hề tồn tại nhưng trông như thật. Khi phân vân, gắn nhãn là lựa chọn rẻ hơn: theo thông tin Meta công bố, nhãn không làm giảm phân phối, còn không gắn mà bị phát hiện thì mất đề xuất và phải chờ khai báo bổ sung hoặc xem xét lại. Ngược lại, nếu Meta gắn nhầm cho ảnh chụp thật, kênh đúng là yêu cầu xem xét lại trong thông báo của Meta, không phải xóa bài rồi đăng lại hay nhờ dịch vụ lạ “gỡ nhãn”, “mở đề xuất” — những lời rao đó rất dễ biến thành bẫy chiếm quyền quản trị Fanpage.',
          'Điểm thứ ba liên quan trực tiếp tới giả mạo thương hiệu. Khi nội dung AI như thật buộc phải có nhãn, người mua có thêm một dấu hiệu để phân biệt Fanpage chính hãng với trang giả mạo dùng ảnh, video AI dựng cảnh cửa hàng, người mẫu, khách hàng không có thật. Nhưng nhãn chỉ là một lớp tín hiệu, không thay thế việc kiểm tra tên Trang, lịch sử đăng bài, thông tin liên hệ và kênh chính thức mà thương hiệu công bố.',
        ],
      },
      {
        heading: 'Việc nên làm ngay trên Fanpage, tài khoản Instagram của bạn',
        bullets: [
          'Rà soát các bài gần đây có ảnh, video, giọng đọc do AI tạo trông hoặc nghe như thật; bài nào chưa gắn nhãn AI thì bổ sung khai báo theo hướng dẫn trong ứng dụng trước khi bị giới hạn đề xuất.',
          'Thống nhất quy trình đăng bài: người đăng phải trả lời câu hỏi “nội dung này có thể bị nhầm là ảnh, video, âm thanh thật không” trước khi bấm đăng; nếu có, bật nhãn AI ngay từ đầu.',
          'Fanpage thường xuyên đăng nội dung có người do AI tạo: kiểm tra và xác nhận nhãn “Trang do AI tạo” nếu thuộc diện áp dụng, thay vì chờ Meta phát hiện.',
          'Kiểm tra trạng thái đề xuất của Trang, hồ sơ trong phần cài đặt/trạng thái tài khoản khi có thông báo giới hạn; ghi lại bài bị gắn cờ, thời điểm và kết quả khai báo bổ sung hoặc yêu cầu xem xét lại.',
          'Không giao quyền quản trị Fanpage, BM cho bất kỳ dịch vụ nào hứa “mở đề xuất”, “gỡ nhãn AI” hay “khôi phục tương tác” bằng cách đăng nhập hộ; mọi thao tác khai báo và xem xét lại đều làm được trong tài khoản chính chủ.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Thông báo ngày 02/12/2026 nói về điều kiện xuất hiện trong phần đề xuất của nội dung gốc trên Instagram và Facebook; Meta không công bố trong thông báo này ngưỡng số lần vi phạm cụ thể, thời gian giới hạn cho từng trường hợp hay số liệu tài khoản đã bị áp dụng. Vì vậy, không nên tin các bảng giá, cam kết “mở lại đề xuất trong 24 giờ” hay khẳng định chắc chắn về thuật toán từ bên thứ ba.',
          'Crisis Shield không yêu cầu mật khẩu hay mã xác thực của bạn. Nếu Fanpage của bạn bị mất đề xuất kèm dấu hiệu bị chiếm quyền, bị đổi tên, bị giả mạo thương hiệu hoặc quản trị viên bị đình chỉ, chi phí đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem tình trạng hiện tại, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['deepfake-goi-video-gia-mao-nguoi-than-facebook-zalo-chiem-tai-khoan', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'bao-cao-noi-dung-sai-su-that-tren-facebook'],
    serviceLink: { href: '/services/mat-quyen-quan-tri-fanpage', label: 'Xem dịch vụ xử lý mất quyền quản trị Fanpage' },
  },

  {
    slug: 'lo-lot-150-tai-khoan-he-thong-trong-yeu-luu-mat-khau-trinh-duyet-ma-doc',
    kind: 'tin-tuc',
    publishedAt: '2026-12-22T02:05:00+07:00',
    sourceLabel: 'Cảnh báo của Cục An ninh mạng, Bộ Công an ngày 10/12/2026 về vụ lộ lọt 150 tài khoản hệ thống trọng yếu tại TP.HCM, Báo Thanh Niên đăng ngày 10/12/2026',
    sourceUrl: 'https://thanhnien.vn/cuc-an-ninh-mang-khuyen-cao-sau-vu-lo-lot-150-tai-khoan-tai-tphcm-185261210115034303.htm',
    title: 'Lộ lọt 150 tài khoản hệ thống trọng yếu ở TP.HCM: Cục An ninh mạng cảnh báo lưu mật khẩu trên trình duyệt, cài phần mềm không rõ nguồn gốc',
    description: 'Ngày 10/12/2026, Cục An ninh mạng, Bộ Công an cảnh báo 150 tài khoản truy cập hệ thống trọng yếu của TP.HCM cùng 12 tài khoản VPN bị rò rỉ dữ liệu do mã độc trên máy tính người dùng; nguyên nhân ban đầu gồm cài phần mềm không rõ nguồn gốc, mật khẩu đơn giản và lưu mật khẩu trực tiếp trên trình duyệt. Bài này ghi lại đúng cảnh báo chính thức, tách riêng phân tích của Crisis Shield về vì sao cùng thói quen đó khiến quản trị viên Fanpage, BM mất tài khoản mà không cần bấm link lạ.',
    excerpt: 'Không cần link giả mạo, không cần ai hỏi mã OTP: mã độc trên máy tự lấy mật khẩu đã lưu trong trình duyệt. Đó là cách 150 tài khoản hệ thống trọng yếu bị lộ.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/lo-lot-150-tai-khoan-he-thong-trong-yeu-luu-mat-khau-trinh-duyet-ma-doc.svg',
    keywords: ['lộ lọt 150 tài khoản hệ thống trọng yếu tphcm', 'cục an ninh mạng cảnh báo lưu mật khẩu trình duyệt', 'mã độc đánh cắp mật khẩu đã lưu chrome', 'phần mềm bẻ khóa chứa mã độc mất facebook', 'quản trị viên fanpage bm bảo mật máy tính'],
    tags: ['Bị hack', 'Rò rỉ dữ liệu', 'Fanpage', 'BM'],
    intro: [
      'Ngày 10/12/2026, Cục An ninh mạng, Bộ Công an đưa ra cảnh báo sau khi cơ quan chức năng phát hiện 150 tài khoản truy cập vào các hệ thống trọng yếu của TP.HCM, cùng 12 tài khoản mạng riêng ảo (VPN) kết nối mạng nội bộ, bị rò rỉ dữ liệu do mã độc xâm nhập trên máy tính người dùng. Báo Thanh Niên đăng cảnh báo này cùng ngày 10/12/2026.',
      'Điểm đáng chú ý nhất của vụ việc không nằm ở con số 150, mà ở nguyên nhân ban đầu được nêu: thói quen tải, cài phần mềm không rõ nguồn gốc, đặt mật khẩu đơn giản, dễ đoán và lưu trực tiếp mật khẩu đăng nhập trên trình duyệt web. Đây cũng là thói quen phổ biến ở máy tính của quản trị viên Fanpage, chủ BM và người bán hàng online. Bài viết dưới đây ghi lại đúng nội dung cảnh báo chính thức, rồi tách riêng phần phân tích của Crisis Shield.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Cục An ninh mạng công bố ngày 10/12/2026',
        bullets: [
          'Cơ quan chức năng phát hiện 150 tài khoản truy cập vào các hệ thống trọng yếu của TP.HCM cùng 12 tài khoản VPN kết nối mạng nội bộ bị rò rỉ dữ liệu do mã độc xâm nhập trên máy tính người dùng tại TP.HCM.',
          'Về cơ cấu, 116 tài khoản thuộc hệ thống cơ sở dữ liệu cán bộ, công chức, viên chức và 34 tài khoản thuộc các hệ thống dùng chung quan trọng như quản lý văn bản, thư điện tử công vụ và văn phòng điện tử.',
          'Đánh giá bước đầu, nguyên nhân chủ yếu xuất phát từ sự lơ là trong bảo đảm an toàn thông tin của một bộ phận người sử dụng, điển hình là thói quen tải và cài đặt phần mềm không rõ nguồn gốc, đặt mật khẩu đơn giản, dễ đoán hoặc lưu trực tiếp mật khẩu đăng nhập trên trình duyệt web, tạo điều kiện cho mã độc đánh cắp dữ liệu.',
          'UBND TP.HCM yêu cầu các cơ quan, đơn vị khẩn trương tổng rà soát, kiểm tra và bóc gỡ triệt để mã độc trên toàn bộ máy tính, thiết bị đầu cuối; đồng thời bắt buộc triển khai xác thực đa yếu tố (MFA) và siết chặt quy trình kiểm soát thiết bị truy cập vào mạng công vụ. Người đứng đầu cơ quan, đơn vị chịu trách nhiệm trực tiếp nếu để xảy ra lộ lọt dữ liệu, mất an toàn thông tin do nguyên nhân chủ quan.',
          'Cảnh báo không công bố danh sách tài khoản bị lộ, tên mã độc hay thiệt hại cụ thể đã xảy ra; đây là thông tin về một sự cố đã được phát hiện kèm khuyến cáo phòng ngừa, không phải kết luận điều tra đầy đủ.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức trong cảnh báo ngày 10/12/2026',
        bullets: [
          'Tuyệt đối không lưu trữ mật khẩu quan trọng trên trình duyệt web.',
          'Không cài đặt phần mềm bẻ khóa hoặc phần mềm không rõ nguồn gốc.',
          'Sử dụng mật khẩu mạnh, kết hợp thay đổi định kỳ.',
          'Luôn kích hoạt xác thực hai lớp (2FA/MFA) cho tất cả tài khoản phục vụ công việc lẫn cá nhân.',
          'Khuyến cáo được Cục An ninh mạng gửi tới cả cán bộ, công chức và người dùng cá nhân, không chỉ riêng cơ quan nhà nước.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: vì sao quản trị viên Fanpage, BM cần đọc vụ việc này',
        paragraphs: [
          'Phần lớn cảnh báo chiếm tài khoản trên mạng xã hội xoay quanh link giả mạo và mã OTP, tức là nạn nhân phải tự tay nhập thông tin vào trang của kẻ xấu. Vụ lộ lọt 150 tài khoản cho thấy một đường khác lặng lẽ hơn: mã độc nằm sẵn trên máy, đọc kho mật khẩu trình duyệt đã lưu và gửi đi, chủ máy không bấm link lạ, không nhận cuộc gọi nào và cũng không thấy dấu hiệu bất thường cho tới khi tài khoản bị dùng ở nơi khác. Crisis Shield phân tích: với quản trị viên Fanpage, BM, máy tính làm việc thường chứa đúng những mật khẩu giá trị nhất — Facebook giữ quyền quản trị, email khôi phục, tài khoản quảng cáo, ngân hàng, sàn thương mại điện tử — nên một lần cài phần mềm bẻ khóa, bản crack phần mềm thiết kế, kế toán hay công cụ hỗ trợ bán hàng không rõ nguồn gốc có thể mở toàn bộ chuỗi tài khoản đó cùng lúc.',
          'Điểm thứ hai là thứ tự thiệt hại. Khi mật khẩu email cũng nằm trong trình duyệt bị mã độc đọc, kẻ tấn công không chỉ vào được Facebook mà còn nhận được thư đặt lại mật khẩu, qua mặt được nhiều bước khôi phục của chủ tài khoản. Đó là lý do nhiều hồ sơ bị hack mà Crisis Shield tiếp nhận có chung một mẫu: chủ tài khoản đổi mật khẩu Facebook xong vẫn bị vào lại, vì email hoặc chính máy tính dùng để đổi mật khẩu vẫn còn trong tay đối tượng. Đổi mật khẩu trên máy đã nhiễm mã độc giống như thay khóa trong lúc kẻ trộm vẫn đứng trong nhà.',
          'Điểm thứ ba là xác thực hai yếu tố không phải tấm khiên tuyệt đối nhưng vẫn là lớp chặn quyết định trong kịch bản này. Mật khẩu bị đánh cắp từ trình duyệt chỉ là một yếu tố; nếu tài khoản Facebook, email đã bật 2FA bằng ứng dụng xác thực hoặc khóa bảo mật, kẻ tấn công có mật khẩu vẫn thiếu mã thứ hai. Ngược lại, tài khoản chưa bật 2FA và dùng chung một mật khẩu đơn giản cho nhiều nơi thì một lần lộ là lộ tất cả — đúng tổ hợp thói quen mà Cục An ninh mạng đã nêu trong cảnh báo.',
        ],
      },
      {
        heading: 'Việc nên làm ngay trên máy tính đang giữ quyền Fanpage, BM',
        bullets: [
          'Xóa mật khẩu quan trọng đã lưu trong trình duyệt (Facebook, email, ngân hàng, tài khoản quảng cáo) và chuyển sang trình quản lý mật khẩu chuyên dụng có mật khẩu chủ mạnh, bật xác thực hai yếu tố cho chính trình quản lý đó.',
          'Gỡ phần mềm bẻ khóa, phần mềm không rõ nguồn gốc; chỉ cài từ trang chính thức của nhà phát hành hoặc kho ứng dụng chính thống, và quét toàn bộ máy bằng phần mềm diệt mã độc cập nhật mới nhất.',
          'Bật xác thực hai yếu tố bằng ứng dụng xác thực hoặc khóa bảo mật cho email trước, rồi tới Facebook, tài khoản quảng cáo và ngân hàng; lưu mã khôi phục ở nơi không nằm trên cùng một máy tính.',
          'Không dùng chung một mật khẩu cho email, Facebook và các dịch vụ khác; mật khẩu email phải là mật khẩu mạnh nhất vì nó là chìa khóa đặt lại mọi tài khoản còn lại.',
          'Rà soát phiên đăng nhập đang hoạt động trên Facebook và email, đăng xuất mọi thiết bị lạ; kiểm tra lại danh sách quản trị viên Fanpage, người trong BM và gỡ quyền của tài khoản không còn làm việc.',
          'Nếu máy tính từng cài phần mềm lạ và tài khoản đã có dấu hiệu bị vào trái phép, đổi mật khẩu từ một thiết bị sạch khác, không đổi ngay trên máy nghi nhiễm, và xử lý máy đó trước khi đăng nhập lại các tài khoản quan trọng.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo ngày 10/12/2026 là đánh giá bước đầu về nguyên nhân, chưa phải kết luận cuối cùng về toàn bộ sự cố, và cơ quan chức năng không công bố danh sách tài khoản bị lộ để người dân tự kiểm tra. Vì vậy không nên tin bất kỳ trang web, tin nhắn hay dịch vụ nào tự xưng kiểm tra giúp bạn có nằm trong 150 tài khoản bị lộ hay không rồi yêu cầu nhập mật khẩu, mã OTP — đó là cách biến một cảnh báo thật thành mồi lừa đảo mới.',
          'Crisis Shield không yêu cầu mật khẩu hay mã xác thực của bạn. Nếu Fanpage, BM hoặc tài khoản Facebook của bạn đã bị chiếm quyền, chi phí đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem tình trạng hiện tại, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['facebook-bi-hack-doi-email-so-dien-thoai', 'dich-vu-hack-zalo-facebook-phan-mem-nghe-len-lua-dao-lo-du-lieu', 'facebook-bi-hack-bat-xac-thuc-hai-yeu-to'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, bị chiếm quyền' },
  },

  {
    slug: 'deepfake-goi-video-gia-mao-nguoi-than-facebook-zalo-chiem-tai-khoan',
    kind: 'tin-tuc',
    publishedAt: '2026-12-21T21:05:00+07:00',
    sourceLabel: 'Cảnh báo chính thức của Công an xã Đại Phước, tỉnh Đồng Nai, đăng ngày 08/12/2026 về thủ đoạn dùng AI, deepfake giả mạo người thân qua cuộc gọi video',
    sourceUrl: 'https://daiphuoc.dongnai.gov.vn/vi/news/an-ninh-quoc-phong/cong-an-xa-dai-phuoc-canh-bao-thu-doan-lua-dao-gia-mao-nguoi-than-qua-cuoc-goi-video-1947.html',
    title: 'Deepfake gọi video giả mạo người thân trên Facebook, Zalo: công an cảnh báo thấy mặt, nghe đúng giọng vẫn chưa đủ để chuyển tiền',
    description: 'Công an xã Đại Phước, tỉnh Đồng Nai cảnh báo ngày 08/12/2026: sau khi chiếm quyền tài khoản Facebook, Zalo, đối tượng khai thác ảnh, video, giọng nói công khai của chủ tài khoản, dùng AI và deepfake dựng hình ảnh, âm thanh giống người thật rồi gọi video cho người thân, bạn bè, dựng tình huống khẩn cấp để yêu cầu chuyển tiền. Bài này ghi lại đúng cảnh báo chính thức, tách riêng phân tích của Crisis Shield về vì sao gọi video không còn là bước xác minh cuối cùng, và quy trình dừng lại, ngắt cuộc gọi, xác minh qua kênh khác trước khi quyết định.',
    excerpt: 'Cuộc gọi video hiện đúng khuôn mặt, đúng giọng người thân — nhưng cả hai đều có thể là deepfake dựng từ chính tài khoản đã bị chiếm quyền.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/deepfake-goi-video-gia-mao-nguoi-than-facebook-zalo-chiem-tai-khoan.svg',
    keywords: ['deepfake gọi video giả mạo người thân', 'giả giọng người thân vay tiền zalo facebook', 'công an cảnh báo deepfake video call 08/12/2026', 'chiếm tài khoản facebook dựng video giả', 'xác minh người thân gọi video chuyển tiền'],
    tags: ['Lừa đảo', 'Bị hack', 'Deepfake'],
    intro: [
      'Ngày 08/12/2026, Công an xã Đại Phước, tỉnh Đồng Nai đăng cảnh báo về thủ đoạn lừa đảo dùng trí tuệ nhân tạo (AI) và deepfake để giả mạo hình ảnh, giọng nói của người thân, bạn bè qua cuộc gọi video nhằm chiếm đoạt tài sản. Đây là cảnh báo phòng ngừa của cơ quan công an địa phương, không công bố số vụ việc hay số tiền thiệt hại cụ thể.',
      'Điểm khác với kiểu nhắn tin vay tiền quen thuộc nằm ở bước xác minh mà nhiều gia đình vẫn tin nhất: gọi video để nhìn mặt, nghe giọng. Theo cảnh báo, chính khuôn mặt và giọng nói trong cuộc gọi cũng có thể được làm giả bằng công nghệ, nên thấy mặt quen, nghe giọng quen không còn đủ để kết luận người đang gọi là người thân thật. Bài viết dưới đây ghi lại đúng nội dung cảnh báo chính thức, rồi tách riêng phần phân tích của Crisis Shield.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Công an xã Đại Phước công bố ngày 08/12/2026',
        bullets: [
          'Sau khi chiếm quyền sử dụng tài khoản Facebook, Zalo hoặc nền tảng mạng xã hội khác, đối tượng khai thác hình ảnh, video, giọng nói được công khai trên Internet hoặc lấy từ chính tài khoản bị chiếm đoạt, kết hợp công nghệ AI, deepfake và các công cụ giả mạo để tạo dựng hình ảnh, âm thanh giống người thật.',
          'Tiếp đó, đối tượng dùng tài khoản bị chiếm quyền hoặc tài khoản giả mạo gọi video cho người thân, bạn bè của chủ tài khoản, tạo tình huống khẩn cấp như bị tai nạn, cần tiền cấp cứu, gặp sự cố khi đi công tác, ở sân bay hoặc cần tiền thanh toán công việc gấp. Hình ảnh, giọng nói có vẻ quen thuộc cộng với tâm lý lo lắng khiến nạn nhân dễ mất cảnh giác và nhanh chóng chuyển tiền theo yêu cầu.',
          'Dấu hiệu cần cảnh giác gồm: khuôn mặt biểu hiện thiếu tự nhiên, chuyển động bất thường hoặc khẩu hình không khớp với âm thanh; cuộc gọi thường ngắn, người gọi viện lý do mạng yếu, hết pin hoặc né tránh việc xác minh; liên tục tạo áp lực yêu cầu chuyển tiền ngay; yêu cầu giữ bí mật, không gọi cho người khác; thông tin tài khoản nhận tiền không phù hợp với người đang liên hệ; né tránh câu hỏi xác minh về thông tin cá nhân, kỷ niệm chung.',
          'Cảnh báo nhấn mạnh các dấu hiệu hình ảnh, âm thanh không phải căn cứ duy nhất để xác định một cuộc gọi có dùng deepfake hay không, vì vậy cần chủ động kiểm chứng danh tính người liên hệ bằng phương thức độc lập thay vì chỉ dựa vào cảm nhận khi quan sát cuộc gọi.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức trong cảnh báo ngày 08/12/2026',
        bullets: [
          'Bình tĩnh, không chuyển tiền ngay: khi nhận cuộc gọi video từ người thân, bạn bè yêu cầu chuyển tiền khẩn cấp, dừng lại để kiểm tra, tuyệt đối không vội làm theo khi chưa xác minh rõ danh tính.',
          'Chủ động liên hệ qua kênh khác: ngắt cuộc gọi và gọi trực tiếp vào số điện thoại đã lưu từ trước hoặc dùng một phương thức liên lạc khác để xác nhận; không chỉ gọi lại qua chính tài khoản đang có dấu hiệu bị chiếm quyền kiểm soát.',
          'Đặt câu hỏi xác minh bằng thông tin cá nhân, sự việc hoặc kỷ niệm riêng mà chỉ người thân thật mới biết; không dùng thông tin đã công khai trên mạng xã hội làm căn cứ duy nhất.',
          'Kiểm tra kỹ tên người thụ hưởng, số tài khoản, ngân hàng và nội dung chuyển tiền; tài khoản mang tên người thân cũng chưa đủ chứng minh người đang yêu cầu chuyển tiền là chính chủ.',
          'Bảo vệ tài khoản cá nhân: hạn chế công khai hình ảnh, video và thông tin cá nhân không cần thiết; không cung cấp mật khẩu, mã OTP, mã xác thực cho người khác; bật xác thực hai yếu tố cho tài khoản mạng xã hội.',
          'Nếu phát hiện tài khoản người thân có dấu hiệu bị chiếm quyền, báo ngay cho chủ tài khoản bằng phương thức liên lạc khác. Nếu đã chuyển tiền, nhanh chóng liên hệ ngân hàng đề nghị hỗ trợ xử lý giao dịch, đồng thời lưu giữ tin nhắn, hình ảnh cuộc gọi, số điện thoại, tài khoản nhận tiền và các chứng cứ liên quan để trình báo cơ quan công an nơi gần nhất.',
          'Nguyên tắc Công an xã Đại Phước nhấn mạnh: DỪNG LẠI – NGẮT CUỘC GỌI – XÁC MINH QUA KÊNH KHÁC – SAU ĐÓ MỚI QUYẾT ĐỊNH.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: cuộc gọi video không còn là bước xác minh cuối cùng',
        paragraphs: [
          'Chuỗi lừa đảo này có hai tầng, và tầng đầu tiên mới là gốc. Deepfake cần nguyên liệu: ảnh, video, giọng nói của nạn nhân. Cảnh báo chỉ rõ nguyên liệu đó lấy từ nội dung công khai trên Internet hoặc từ chính tài khoản đã bị chiếm quyền. Nghĩa là một tài khoản Facebook, Zalo bị hack không chỉ mất quyền đăng bài hay nhắn tin vay tiền như trước; nó còn cung cấp kho tư liệu để dựng một bản sao nghe được, nhìn được của chủ tài khoản, rồi dùng bản sao đó gọi cho đúng danh sách người thân, bạn bè trong tài khoản. Vì vậy, bảo vệ tài khoản khỏi bị chiếm quyền — mật khẩu riêng, xác thực hai yếu tố, cảnh giác link đăng nhập giả — cũng chính là bảo vệ khuôn mặt và giọng nói của bạn khỏi bị dùng ngược lại với gia đình mình.',
          'Tầng thứ hai là thói quen xác minh đã cũ. Nhiều gia đình thống nhất: ai nhắn vay tiền thì gọi video kiểm tra. Cách đó từng hiệu quả với tin nhắn mạo danh, nhưng cảnh báo ngày 08/12/2026 cho thấy nó không còn đủ với deepfake, nhất là khi cuộc gọi cố tình ngắn, hình mờ, viện cớ mạng yếu để không lộ lỗi khẩu hình. Crisis Shield phân tích: điểm xác minh đáng tin không nằm trong cuộc gọi đó nữa, mà nằm ở kênh độc lập ngoài cuộc gọi — số điện thoại đã lưu từ trước, một người thân thứ hai cùng biết chuyện, hoặc câu hỏi kỷ niệm riêng chưa từng đăng công khai. Người thân thật trong tình huống khẩn cấp thật sẽ chờ được vài phút cho bước xác minh này; chỉ kẻ lừa đảo mới cần bạn chuyển tiền trước khi kịp kiểm tra.',
          'Một chi tiết trong cảnh báo đáng đọc kỹ: tài khoản nhận tiền mang tên người thân cũng chưa đủ chứng minh chính chủ. Tên hiển thị của tài khoản ngân hàng có thể trùng tên, còn số tài khoản thì người nhận ít khi đối chiếu. Trước bất kỳ khoản chuyển khẩn cấp nào, hãy đối chiếu cả số tài khoản với số đã từng giao dịch trước đây, không chỉ đọc tên người thụ hưởng trên màn hình xác nhận.',
        ],
      },
      {
        heading: 'Gia đình nên thống nhất trước điều gì, và xử lý thế nào khi tài khoản đã bị chiếm',
        bullets: [
          'Thống nhất một câu hỏi hoặc mật khẩu gia đình không đăng lên mạng xã hội, dùng riêng cho tình huống vay tiền khẩn cấp qua tin nhắn hay cuộc gọi video; người không trả lời được thì dừng giao dịch, bất kể khuôn mặt trên màn hình giống đến đâu.',
          'Dặn người cao tuổi trong nhà nguyên tắc bốn bước của công an: dừng lại, ngắt cuộc gọi, gọi lại số đã lưu, rồi mới quyết định. Nhóm này là đối tượng cảnh báo nhắc riêng cần được tuyên truyền, chia sẻ thông tin.',
          'Rà soát lại ảnh, video công khai trên Facebook, Zalo: hạn chế đăng video nói rõ giọng, ảnh giấy tờ, lịch trình; bật xác thực hai yếu tố và kiểm tra các phiên đăng nhập đang hoạt động, gỡ thiết bị lạ.',
          'Nếu tài khoản của bạn hoặc người thân đã bị chiếm quyền và đang bị dùng để gọi video, nhắn tin vay tiền: báo ngay cho người thân bằng kênh khác để chặn các cuộc gọi tiếp theo, đồng thời khôi phục tài khoản qua kênh chính thức của nền tảng, đổi mật khẩu từ thiết bị sạch và đăng xuất khỏi mọi thiết bị lạ.',
          'Nếu đã chuyển tiền: liên hệ ngân hàng ngay để đề nghị hỗ trợ xử lý giao dịch, lưu giữ toàn bộ tin nhắn, hình ảnh cuộc gọi, số điện thoại và tài khoản nhận tiền, rồi trình báo cơ quan công an nơi gần nhất; đừng xóa cuộc trò chuyện vì xấu hổ, đó là chứng cứ.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo của Công an xã Đại Phước là khuyến cáo phòng ngừa về một thủ đoạn, không công bố số vụ, số nạn nhân hay khẳng định mọi cuộc gọi video ngắn, hình mờ đều là deepfake; mạng yếu thật cũng gây hình ảnh chập chờn. Điều cảnh báo khẳng định là khuôn mặt và giọng nói có thể bị làm giả, nên không được mặc nhiên tin chỉ vì thấy mặt, nghe đúng giọng.',
          'Crisis Shield không yêu cầu mật khẩu hay mã xác thực của bạn và không nhận dựng, chỉnh sửa video giả mạo người khác. Nếu tài khoản Facebook của bạn đã bị chiếm quyền và đang bị dùng để lừa người thân, chi phí đánh giá hồ sơ khôi phục được báo riêng qua tin nhắn sau khi xem tình trạng hiện tại, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['zalo-gia-mao-ban-than-dung-kich-ban-goi-facebook-mat-100-trieu-nghe-an', 'facebook-bi-hack-doi-email-so-dien-thoai', 'dang-anh-cccd-ve-may-bay-lich-trinh-facebook-zalo-lo-thong-tin-ca-nhan'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, bị chiếm quyền' },
  },

  {
    slug: 'meta-siet-tai-khoan-thanh-thieu-nien-facebook-instagram-xac-dinh-do-tuoi',
    kind: 'tin-tuc',
    publishedAt: '2026-12-21T16:05:00+07:00',
    sourceLabel: 'Thông cáo chính thức của Meta trên Meta Newsroom ngày 16/12/2026 về tiêu chuẩn bảo vệ thanh thiếu niên trên Instagram và Facebook tại Mỹ',
    sourceUrl: 'https://about.fb.com/news/2026/12/introducing-strongest-standard-teens-instagram-and-facebook/',
    title: 'Chính sách Meta siết tài khoản thanh thiếu niên Facebook, Instagram: nhắc nghỉ 15 phút, giới hạn 2 giờ và tăng xác định độ tuổi',
    description: 'Meta thông báo ngày 16/12/2026 bắt đầu triển khai tại Mỹ các biện pháp bảo vệ thanh thiếu niên trên Instagram và Facebook: nhắc nghỉ sau 15 phút dùng liên tục, phụ huynh khóa bảng tin theo trình tự thời gian, từ tháng 2/2027 thêm giới hạn mặc định 2 giờ mỗi ngày, chế độ đêm, chế độ giờ học, cảnh báo tài khoản phụ và tăng biện pháp xác định độ tuổi. Bài này ghi đúng phạm vi chính thức tại Mỹ, tách riêng phân tích của Crisis Shield về điều phụ huynh và chủ tài khoản khai sai tuổi ở Việt Nam cần hiểu để không bị bất ngờ.',
    excerpt: 'Meta không chỉ nhắc nghỉ: giới hạn thời gian tính gộp cả Facebook lẫn Instagram, kể cả khi phát hiện nhiều tài khoản, và biện pháp xác định độ tuổi sẽ được tăng thêm.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/meta-siet-tai-khoan-thanh-thieu-nien-facebook-instagram-xac-dinh-do-tuoi.svg',
    keywords: ['meta tài khoản thanh thiếu niên facebook instagram', 'meta nhắc nghỉ 15 phút giới hạn 2 giờ', 'meta xác định độ tuổi tài khoản khai sai tuổi', 'chính sách meta thanh thiếu niên 16/12/2026', 'facebook chưa đủ tuổi bị đình chỉ'],
    tags: ['Chính sách Meta', 'Chưa đủ tuổi', 'Đình chỉ 180 ngày'],
    intro: [
      'Ngày 16/12/2026, Meta đăng thông cáo trên Meta Newsroom cho biết bắt đầu triển khai các biện pháp bảo vệ mạnh nhất từ trước đến nay cho thanh thiếu niên và phụ huynh trên Instagram và Facebook. Đây là giai đoạn đầu của thỏa thuận tháng 8/2026 giữa Meta với nhóm 52 tổng chưởng lý các bang của Mỹ, và phạm vi công bố lần này là thanh thiếu niên tại Mỹ, chưa phải thông báo áp dụng tại Việt Nam.',
      'Điểm đáng chú ý không nằm ở một lời nhắc nghỉ giải lao, mà ở hướng đi chung: thời gian sử dụng bị giới hạn mặc định, bảng tin thuật toán có thể bị phụ huynh khóa lại, tài khoản phụ bị cảnh báo cho phụ huynh và biện pháp xác định độ tuổi được tăng thêm. Bài viết dưới đây ghi lại đúng nội dung Meta công bố, rồi tách riêng phần phân tích của Crisis Shield cho phụ huynh, người bán hàng và chủ tài khoản đang khai sai năm sinh.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Meta công bố ngày 16/12/2026',
        bullets: [
          'Từ ngày công bố, thanh thiếu niên tại Mỹ bắt đầu nhận nhắc nghỉ lướt nội dung sau mỗi 15 phút sử dụng liên tục Instagram hoặc Facebook, kèm lời nhắc bổ sung khi tổng thời gian dùng trong ngày đạt 60 phút và 90 phút. Lời nhắc yêu cầu dừng lại và quyết định có tiếp tục hay không.',
          'Phụ huynh dùng công cụ giám sát có thể yêu cầu tài khoản của con chỉ hiển thị bài viết theo trình tự thời gian từ bạn bè và tài khoản đang theo dõi, thay vì nội dung do thuật toán gợi ý, mỗi lần mở ứng dụng. Thanh thiếu niên cũng có thể tự chọn chế độ này làm mặc định.',
          'Các tính năng trên đang triển khai dần và dự kiến áp dụng đầy đủ cho thanh thiếu niên cùng phụ huynh giám sát tại các bang Mỹ tham gia thỏa thuận vào cuối tháng 12/2026.',
          'Từ tháng 2/2027, Meta dự kiến thêm giới hạn chặn mặc định 2 giờ mỗi ngày, tính gộp thời gian dùng cả Facebook và Instagram, kể cả khi hệ thống phát hiện một người có nhiều tài khoản; thanh thiếu niên chỉ tắt được giới hạn này khi có sự cho phép của phụ huynh.',
          'Cùng đợt tháng 2/2027 còn có chế độ đêm chặn mặc định từ 0 giờ đến 6 giờ sáng và tắt thông báo từ 22 giờ đến 7 giờ, chế độ giờ học tắt thông báo đẩy từ 8 giờ đến 15 giờ trong năm học trừ tin nhắn trực tiếp và cảnh báo bảo mật, ẩn mặc định số lượt thích và lượt bày tỏ cảm xúc, mở rộng hạn chế bộ lọc mô phỏng phẫu thuật thẩm mỹ hoặc trang điểm quá mức, và bổ sung biện pháp xác định độ tuổi. Một kiểm toán viên độc lập sẽ kiểm tra và báo cáo việc Meta tuân thủ thỏa thuận cho các bang.',
          'Meta cũng cho biết phụ huynh sẽ nhận cảnh báo khi hệ thống xác định thanh thiếu niên cố lập thêm tài khoản, thêm thông tin về thời gian sử dụng và thông báo về tương tác với tài khoản có dấu hiệu đáng ngờ. Tin nhắn trực tiếp được loại trừ khỏi giới hạn thời gian, chế độ đêm và chế độ giờ học để thanh thiếu niên vẫn liên lạc được với bạn bè, gia đình, trừ khi phụ huynh chọn chặn toàn bộ ứng dụng trên Instagram.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: ba điểm người dùng Việt Nam cần đọc đúng',
        paragraphs: [
          'Điểm thứ nhất là phạm vi. Thông cáo ngày 16/12/2026 nói rõ về thanh thiếu niên tại Mỹ và các bang tham gia thỏa thuận; Meta không công bố trong thông cáo này ngày áp dụng tại Việt Nam. Vì vậy, nếu tài khoản của con bạn ở Việt Nam chưa thấy nhắc nghỉ 15 phút hay giới hạn 2 giờ, điều đó không mâu thuẫn với thông cáo, và ngược lại cũng không nên tin bất kỳ dịch vụ nào rao bán cách tắt giới hạn thanh thiếu niên của Meta khi tính năng còn chưa được công bố cho thị trường Việt Nam.',
          'Điểm thứ hai là độ tuổi khai báo trở thành dữ kiện vận hành, không còn là ô điền cho xong. Khi giới hạn thời gian, chế độ đêm và quyền giám sát của phụ huynh đều bám vào việc tài khoản có phải của thanh thiếu niên hay không, Meta có lý do vận hành rõ ràng để tăng biện pháp xác định độ tuổi, đúng như thông cáo đã ghi. Crisis Shield phân tích: tài khoản khai năm sinh lớn hơn tuổi thật để né giới hạn, hoặc tài khoản người lớn nhưng giấy tờ, ảnh đại diện, hành vi cho thấy người dùng chưa đủ tuổi, đều là nhóm dễ bị hệ thống yêu cầu xác minh lại nhất khi các biện pháp này mở rộng. Đây là phân tích về hướng rủi ro, không phải khẳng định Meta đã áp dụng biện pháp xác định độ tuổi mới tại Việt Nam.',
          'Điểm thứ ba là tài khoản phụ không còn là đường vòng lặng lẽ. Giới hạn 2 giờ được tính gộp kể cả khi phát hiện nhiều tài khoản, và phụ huynh được cảnh báo khi thanh thiếu niên cố lập thêm tài khoản. Với người bán hàng, bài học tương tự đã quen thuộc ở các đợt đình chỉ 180 ngày: lập tài khoản mới để né một giới hạn của tài khoản cũ thường làm hồ sơ yếu đi, vì hệ thống xét theo chủ tài khoản và mối liên kết, không xét từng tài khoản rời rạc.',
        ],
      },
      {
        heading: 'Phụ huynh và chủ tài khoản nên làm gì từ bây giờ',
        bullets: [
          'Kiểm tra lại ngày sinh đang khai trên Facebook và Instagram của con: khai đúng tuổi thật giúp tài khoản nhận đúng lớp bảo vệ thanh thiếu niên và tránh bị yêu cầu xác minh tuổi bất ngờ; khai sai năm sinh là nguyên nhân đã gặp trong nhiều hồ sơ đình chỉ vì chưa đủ tuổi.',
          'Bật công cụ giám sát của Meta nếu gia đình đang dùng, và thống nhất trước với con về giới hạn thời gian, giờ học và giờ ngủ thay vì chờ ứng dụng tự chặn; tính năng chỉ hỗ trợ, không thay được thỏa thuận trong nhà.',
          'Không mua, thuê hay mượn tài khoản người lớn cho trẻ vị thành niên dùng để né giới hạn: tài khoản đó mang danh tính và giấy tờ của người khác, khi bị khóa hoặc yêu cầu xác minh thì gia đình gần như không có hồ sơ hợp lệ để kháng nghị.',
          'Nếu tài khoản đã bị đình chỉ vì nghi chưa đủ tuổi hoặc khai sai năm sinh, chuẩn bị giấy tờ chứng minh tuổi thật và kháng nghị qua kênh chính thức trong ứng dụng; không gửi giấy tờ, mật khẩu hay mã xác thực cho người lạ hứa mở khóa nhanh.',
          'Chủ Fanpage, nhóm bán hàng có quản trị viên trẻ tuổi nên rà soát lại quyền quản trị: đừng để tài khoản duy nhất giữ Fanpage là tài khoản khai sai tuổi hoặc tài khoản phụ không rõ chủ, vì khi tài khoản đó bị giới hạn hay đình chỉ, cả kênh bán hàng mất người điều hành.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Thông cáo của Meta là cam kết triển khai tại Mỹ theo thỏa thuận với các bang; mốc tháng 2/2027 là kế hoạch Meta công bố, chưa phải tính năng đã có mặt trên mọi tài khoản, và thông cáo không nêu lịch áp dụng cho Việt Nam. Hiệu quả thật của nhắc nghỉ, giới hạn 2 giờ và xác định độ tuổi còn chờ kiểm toán độc lập và số liệu sau triển khai, nên không nên kết luận trước rằng các biện pháp này đã giải quyết được vấn đề nghiện mạng xã hội ở thanh thiếu niên.',
          'Crisis Shield không bán tài khoản người lớn, không nhận khai gian tuổi và không yêu cầu mật khẩu hay mã xác thực của bạn. Nếu tài khoản của bạn hoặc của con bạn đã bị đình chỉ vì chưa đủ tuổi, khai sai năm sinh, chi phí đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem tình trạng hiện tại, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['facebook-dinh-chi-chua-du-tuoi-khai-sai-nam-sinh', 'meta-xoa-vinh-vien-ho-so-phu-facebook-chuyen-quyen-nhom-fanpage', 'meta-cam-ket-khang-nghi-15-ngay-canada-tai-khoan-bi-hack-vo-hieu-hoa'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ' },
  },


  {
    slug: 'hoi-nhom-san-ma-giam-gia-san-sale-0-dong-lua-dao-chiem-tai-khoan',
    kind: 'tin-tuc',
    publishedAt: '2026-12-21T11:20:00+07:00',
    sourceLabel: 'Cảnh báo của Công an tỉnh Hưng Yên về lừa đảo trong các hội nhóm săn mã giảm giá, Báo Dân trí đăng ngày 11/12/2026; VTV đăng cảnh báo tương tự về hội nhóm “săn sale 0 đồng”',
    sourceUrl: 'https://dantri.com.vn/phap-luat/cong-an-canh-bao-loat-kich-ban-lua-dao-trong-nhung-hoi-nhom-san-ma-giam-gia-20261211111123956.htm',
    title: 'Hội nhóm “săn mã giảm giá”, “săn sale 0 đồng”: Công an Hưng Yên cảnh báo link giả, tool săn sale chứa mã độc và bẫy nhiệm vụ nhận voucher',
    description: 'Công an tỉnh Hưng Yên cảnh báo các hội nhóm săn mã giảm giá, săn sale 0 đồng, gom đơn giá sỉ trên Facebook, Zalo, Telegram đang bị lợi dụng để phát tán link giả mạo sàn thương mại điện tử, dụ cài ứng dụng “tool săn sale” chứa mã độc, bán mã giảm giá giá trị cao rồi chặn liên lạc, và dẫn dụ làm nhiệm vụ nhận voucher với khoản nạp ngày càng lớn. Bài này ghi lại đúng cảnh báo chính thức, tách riêng phân tích của Crisis Shield về vì sao một hội nhóm đông thành viên không chứng minh được điều gì, và cách săn ưu đãi mà không trao mật khẩu, mã OTP cho người lạ.',
    excerpt: 'Voucher giảm 50–80%, mã độc quyền, gom đơn giá gốc — nhưng đường link nhận ưu đãi lại đòi đăng nhập và mã OTP. Ưu đãi thật không cần mật khẩu của bạn.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/hoi-nhom-san-ma-giam-gia-san-sale-0-dong-lua-dao-chiem-tai-khoan.svg',
    keywords: ['hội nhóm săn mã giảm giá lừa đảo', 'săn sale 0 đồng tiktok shop lừa đảo', 'tool săn sale chứa mã độc', 'link giả mạo shopee nhận voucher otp', 'công an hưng yên cảnh báo săn mã giảm giá'],
    tags: ['Lừa đảo', 'Giả mạo thương hiệu', 'Bị hack'],
    intro: [
      'Báo Dân trí ngày 11/12/2026 đăng cảnh báo của Công an tỉnh Hưng Yên về các hội nhóm chia sẻ mã giảm giá, săn ưu đãi trên mạng xã hội. Theo cơ quan công an, trên Facebook, Zalo, Telegram xuất hiện nhiều hội nhóm mang tên “săn mã giảm giá Shopee”, “săn sale 0 đồng TikTok Shop”, “gom đơn giá sỉ”, thu hút từ hàng trăm đến hàng chục nghìn thành viên, với lời mời gọi như chia sẻ voucher giảm giá 50–80%, mã ưu đãi độc quyền hoặc mua hàng giá rẻ bất thường.',
      'Đằng sau những lời mời gọi đó, theo cảnh báo, có thể là các kịch bản lừa đảo chuẩn bị từ trước: link giả mạo, ứng dụng chứa mã độc, bán mã giảm giá rồi biến mất, và nhiệm vụ nhận thưởng với khoản nạp tăng dần. Bài viết dưới đây ghi lại đúng nội dung cảnh báo chính thức, rồi tách riêng phần phân tích của Crisis Shield: vì sao số thành viên của một hội nhóm không phải bằng chứng an toàn, và điểm dừng nằm ở đâu trước khi tài khoản, tiền trong ngân hàng bị lấy mất.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Công an tỉnh Hưng Yên công bố, Dân trí đăng ngày 11/12/2026',
        bullets: [
          'Thủ đoạn thứ nhất là phát tán đường link giả mạo: đối tượng tạo website có giao diện tương tự sàn thương mại điện tử hoặc trang thanh toán ngân hàng, yêu cầu người dùng đăng nhập, cung cấp thông tin tài khoản và mã OTP để nhận ưu đãi. Làm theo thì thông tin có thể bị đánh cắp, dẫn đến mất tiền hoặc bị chiếm quyền kiểm soát tài khoản.',
          'Thủ đoạn thứ hai là dụ tải ứng dụng “hỗ trợ săn mã tự động”, “tool săn sale” qua đường link ngoài kho ứng dụng chính thống. Những tệp cài đặt này có thể chứa mã độc, cho phép theo dõi thao tác trên thiết bị, đọc tin nhắn chứa mã OTP hoặc chiếm quyền điều khiển điện thoại từ xa.',
          'Thủ đoạn thứ ba là giả danh người bán uy tín, rao bán mã giảm giá giá trị cao hoặc kêu gọi chuyển tiền đặt cọc để gom đơn hàng giá sỉ. Sau khi nhận được tiền, đối tượng lập tức chặn liên lạc, xóa tài khoản để chiếm đoạt tài sản.',
          'Thủ đoạn thứ tư là dẫn dụ thực hiện nhiệm vụ nhận thưởng: ban đầu nạn nhân được mời tương tác, tăng đơn hàng hoặc làm nhiệm vụ nhận voucher và nhận khoản tiền nhỏ để tạo lòng tin, sau đó bị yêu cầu chuyển tiền hoặc nạp số tiền ngày càng lớn với lý do hoàn thành nhiệm vụ rồi bị chiếm đoạt.',
          'Cảnh báo không công bố số nạn nhân, số tiền thiệt hại hay tên hội nhóm cụ thể; đây là khuyến cáo phòng ngừa về một nhóm thủ đoạn, không phải thông báo kết quả điều tra một vụ án.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức trong cảnh báo',
        bullets: [
          'Chỉ tìm kiếm, sử dụng mã giảm giá trên ứng dụng hoặc website chính thức của các sàn thương mại điện tử, nhãn hàng uy tín; không truy cập đường link không rõ nguồn gốc được chia sẻ trong các hội nhóm.',
          'Không tải, cài đặt ứng dụng từ các tệp tin hoặc đường dẫn không xác thực; tuyệt đối không cung cấp mật khẩu, mã OTP, thông tin thẻ ngân hàng hay hình ảnh căn cước công dân cho người lạ dưới danh nghĩa xác minh nhận ưu đãi.',
          'Cẩn trọng trước yêu cầu chuyển tiền đặt cọc, đặc biệt với tài khoản chưa được xác minh danh tính hoặc có dấu hiệu bất thường.',
          'Khi phát hiện dấu hiệu lừa đảo hoặc đã trở thành nạn nhân: lưu giữ tin nhắn, đường link, thông tin tài khoản nhận tiền và lịch sử giao dịch, đồng thời nhanh chóng trình báo cơ quan công an gần nhất.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: hội nhóm đông không chứng minh được điều gì',
        paragraphs: [
          'Điểm yếu tâm lý mà cả bốn thủ đoạn cùng khai thác là niềm tin mượn từ đám đông. Một hội nhóm có hàng chục nghìn thành viên, bài đăng có nhiều lượt thích và bình luận “đã nhận được mã” trông giống một kênh đã được cộng đồng kiểm chứng. Nhưng số thành viên chỉ đo sức hút của lời hứa giảm giá, không đo danh tính người quản trị, và bình luận khen thưởng có thể do chính nhóm đối tượng tạo ra. Crisis Shield phân tích: trong các hội nhóm săn ưu đãi, thứ cần kiểm tra không phải độ đông, mà là đường đi của tiền và thông tin — ưu đãi thật kết thúc trong ứng dụng chính thức của sàn, còn cả bốn kịch bản trên đều kéo bạn ra ngoài: ra link lạ, ra file cài đặt lạ, ra chuyển khoản cho cá nhân, hoặc ra nhóm kín làm nhiệm vụ.',
          'Dấu hiệu phân biệt rõ nhất nằm ở yêu cầu đi kèm ưu đãi. Một mã giảm giá thật là một chuỗi ký tự bạn tự nhập trong ứng dụng của sàn; nó không cần mật khẩu của bạn, không cần mã OTP, không cần ảnh căn cước, không cần bạn cài thêm ứng dụng và không cần bạn chuyển tiền trước để “kích hoạt”. Bất kỳ bước nào trong số đó xuất hiện, thứ đang được săn không còn là mã giảm giá mà là tài khoản và tiền của bạn. Riêng với “tool săn sale”, rủi ro nặng hơn một lần nhập sai mật khẩu: mã độc đọc được tin nhắn OTP và điều khiển thiết bị từ xa thì đổi mật khẩu trên chính điện thoại đó cũng không còn an toàn, phải xử lý từ thiết bị sạch.',
        ],
      },
      {
        heading: 'Nếu đã bấm link, cài tool hoặc chuyển tiền đặt cọc',
        bullets: [
          'Đã nhập mật khẩu hoặc mã OTP trên trang lạ: đổi mật khẩu ngay từ thiết bị sạch, đăng xuất mọi phiên đăng nhập lạ, bật xác thực hai yếu tố cho tài khoản sàn thương mại điện tử, Facebook, Zalo và email; kiểm tra lịch sử đơn hàng, địa chỉ nhận hàng và phương thức thanh toán đã lưu có bị thay đổi không.',
          'Đã cài ứng dụng săn mã từ link ngoài kho chính thống: ngắt kết nối mạng của điện thoại, không đăng nhập ngân hàng trên thiết bị đó, liên hệ ngân hàng để khóa hoặc giới hạn giao dịch nếu đã lộ thông tin tài chính, và nhờ kỹ thuật viên kiểm tra, gỡ ứng dụng, khôi phục thiết bị trước khi dùng lại cho giao dịch tiền.',
          'Đã chuyển tiền đặt cọc gom đơn hoặc nạp tiền làm nhiệm vụ: lưu toàn bộ tin nhắn, đường link hội nhóm, thông tin tài khoản nhận tiền, biên lai chuyển khoản và trình báo cơ quan công an gần nhất càng sớm càng tốt; đồng thời cảnh báo trong hội nhóm bằng tài khoản thật của bạn để người khác không đi tiếp vào cùng kịch bản.',
          'Người bán hàng, chủ Fanpage cũng cần chú ý chiều ngược lại: thương hiệu của bạn có thể bị lấy tên, logo để lập hội nhóm “săn mã” giả, bán voucher không tồn tại và thu tiền đặt cọc của khách. Khi phát hiện, lưu đường dẫn, ảnh chụp màn hình, thời gian hoạt động, đăng cảnh báo trên kênh chính thức và báo cáo giả mạo trên nền tảng tương ứng.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo của Công an tỉnh Hưng Yên là khuyến cáo phòng ngừa về các thủ đoạn trong hội nhóm săn ưu đãi; nguồn tin không khẳng định mọi hội nhóm săn mã giảm giá đều là lừa đảo, và nhiều cộng đồng chia sẻ ưu đãi thật vẫn hoạt động bình thường. Điểm phân biệt nằm ở tổ hợp dấu hiệu: link ngoài tên miền chính thức của sàn, yêu cầu đăng nhập kèm mã OTP, file cài đặt ngoài kho ứng dụng, chuyển tiền đặt cọc cho tài khoản cá nhân chưa xác minh, hoặc nhiệm vụ nhận thưởng đòi nạp tiền tăng dần.',
          'Crisis Shield không bán mã giảm giá, không yêu cầu mật khẩu hay mã xác thực của bạn. Nếu tài khoản của bạn đã bị chiếm quyền sau khi bấm link nhận voucher, hoặc thương hiệu của bạn bị giả mạo để lập hội nhóm săn mã lừa khách hàng, chi phí đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem tình trạng hiện tại, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['quang-cao-visa-facebook-file-apk-ma-doc-chiem-dien-thoai-ngan-hang', 'canh-bao-link-de-thi-mien-phi-gia-mao-chiem-tai-khoan-facebook', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục tài khoản Facebook bị hack, chiếm quyền' },
  },

  {
    slug: 'instagram-bi-dinh-chi-theo-facebook-180-ngay-accounts-center',
    kind: 'huong-dan',
    publishedAt: '2026-12-21T09:45:00+07:00',
    title: 'Instagram bị đình chỉ theo Facebook 180 ngày vì liên kết Accounts Center: kháng nghị tài khoản nào trước?',
    description: 'Facebook bị đình chỉ 180 ngày, Instagram liên kết trong cùng Accounts Center cũng bị khóa theo dù không đăng gì vi phạm. Bài này giải thích vì sao Meta xử lý theo chủ tài khoản, cách xác định tài khoản gốc gây ra quyết định, thứ tự kháng nghị đúng và lỗi gỡ liên kết, lập tài khoản mới làm mất cơ hội.',
    excerpt: 'Hai tài khoản cùng sập một lúc thường không phải hai lỗi riêng: một tài khoản là gốc, tài khoản còn lại bị kéo theo vì cùng chủ. Kháng nghị sai thứ tự là tự làm hồ sơ yếu đi.',
    category: 'Đình chỉ / khóa tài khoản',
    readTime: '7 phút',
    image: '/article-images/instagram-bi-dinh-chi-theo-facebook-180-ngay-accounts-center.svg',
    keywords: ['instagram bị đình chỉ theo facebook', 'facebook bị đình chỉ 180 ngày instagram bị khóa', 'accounts center bị đình chỉ kháng nghị', 'instagram bị vô hiệu hóa vì tài khoản liên kết'],
    tags: ['Đình chỉ 180 ngày', 'Instagram liên kết', 'Kháng nghị bị từ chối'],
    intro: [
      'Sáng mở điện thoại, Facebook báo đình chỉ 180 ngày, chuyển sang Instagram cũng thấy thông báo tài khoản bị đình chỉ hoặc vô hiệu hóa vì liên quan đến một tài khoản khác không tuân thủ quy định. Nhiều người hoảng vì Instagram của họ chỉ đăng ảnh bán hàng, ảnh cá nhân bình thường, không nhận cảnh báo nào trước đó, rồi vội gỡ liên kết Accounts Center hoặc lập Instagram mới để bán tiếp.',
      'Meta không chỉ xét từng tài khoản riêng lẻ: chính sách toàn vẹn tài khoản của Meta cho phép hạn chế hoặc vô hiệu hóa các tài khoản thuộc cùng một người, cùng một doanh nghiệp với tài khoản đã bị vô hiệu hóa. Vì vậy việc quyết định là xác định tài khoản nào là gốc của quyết định, kháng nghị tài khoản đó trước bằng đúng lý do Meta nêu, rồi mới xử lý tài khoản bị kéo theo bằng cùng một bộ sự thật nhất quán.',
    ],
    sections: [
      {
        heading: 'Vì sao Instagram không vi phạm vẫn bị đình chỉ theo',
        bullets: [
          'Liên kết rõ nhất là Accounts Center: Facebook, Instagram và Threads của cùng một người thường nằm chung một trung tâm tài khoản, đôi khi do chính bạn thêm vào, đôi khi do Meta gợi ý thêm tài khoản đang đăng nhập trên cùng thiết bị. Cùng email, cùng số điện thoại, cùng thiết bị đăng nhập, cùng tài sản doanh nghiệp cũng là những mối liên hệ Meta có thể nhận diện, dù Meta không công bố chi tiết cách xác định cùng chủ.',
          'Thông báo trên tài khoản bị kéo theo thường chỉ nói chung chung là liên quan đến tài khoản khác vi phạm, không nêu nội dung cụ thể. Lý do cụ thể nằm ở thông báo của tài khoản gốc: bài đăng, bình luận, hành vi hoặc vấn đề danh tính khiến Meta ra quyết định đầu tiên.',
          'Threads đi cùng Instagram nên cũng cần kiểm tra: nếu hồ sơ Threads bị vô hiệu hóa, thông báo và nút yêu cầu xem xét nằm trong ứng dụng Threads, tách khỏi kháng nghị Facebook và Instagram.',
          'Chụp màn hình toàn bộ trước khi bấm bất cứ nút nào: thông báo trên từng tài khoản kèm tên tài khoản được nêu, hạn kháng nghị, danh sách tài khoản trong Accounts Center nếu còn mở được, email thông báo của Meta kể cả trong thư rác. Đây là bằng chứng để xác định tài khoản gốc và giữ hồ sơ nhất quán.',
        ],
      },
      {
        heading: 'Xác định tài khoản gốc và thứ tự kháng nghị',
        bullets: [
          'Liệt kê mọi tài khoản Facebook, Instagram, Threads bạn từng đăng nhập trong thời gian gần đây, kể cả tài khoản phụ cũ, tài khoản của cửa hàng đã đóng, tài khoản khách hàng còn lưu trên máy. Tài khoản bị xử lý đầu tiên và có lý do cụ thể trong thông báo thường là tài khoản gốc.',
          'Kháng nghị tài khoản gốc trước, trả lời đúng lý do Meta nêu cho tài khoản đó: nếu là nhầm lẫn danh tính thì giấy tờ khớp tên, ngày sinh; nếu là nội dung thì giải trình đúng nội dung đó; nếu tài khoản bị chiếm quyền trước khi vi phạm thì nói rõ mốc thời gian mất quyền và việc bạn đã đổi mật khẩu, bật xác thực hai yếu tố.',
          'Sau đó kháng nghị tài khoản bị kéo theo qua đúng nút yêu cầu xem xét trên màn hình đăng nhập của chính tài khoản đó, nêu ngắn gọn mối liên kết, tài khoản gốc là tài khoản nào, đã kháng nghị ngày nào. Nếu tài khoản gốc được khôi phục, lý do đình chỉ tài khoản liên kết không còn đứng vững và bạn có căn cứ cụ thể để yêu cầu xem xét lại.',
          'Mọi hồ sơ phải kể cùng một câu chuyện: cùng mốc thời gian, cùng quan hệ sở hữu, cùng giấy tờ. Hai hồ sơ mâu thuẫn nhau là lý do để người xét duyệt nghi ngờ cả hai.',
          'Đi theo hạn ghi trên thông báo của từng tài khoản, thường là 180 ngày nhưng có trường hợp ngắn hơn. Đừng chờ tài khoản gốc có kết quả mới bắt đầu hồ sơ tài khoản còn lại nếu hạn của nó đang chạy.',
        ],
      },
      {
        heading: 'Ba tình huống đặc biệt cần xử lý khác nhau',
        bullets: [
          'Tài khoản gốc là của người thân dùng chung thiết bị hoặc từng đăng nhập trên máy bạn: người đó phải tự kháng nghị tài khoản của họ bằng đăng nhập của họ. Hồ sơ của bạn cần nói rõ hai người là hai cá nhân khác nhau, kèm bằng chứng về quan hệ sở hữu nếu Meta yêu cầu.',
          'Tài khoản gốc lạ hoắc, bạn chưa từng thấy: đây có thể là dấu hiệu tài khoản của bạn từng bị chiếm quyền và kẻ gian liên kết tài khoản của chúng vào Accounts Center. Hãy bảo mật lại email, đổi mật khẩu, bật xác thực hai yếu tố, rồi trong hồ sơ kháng nghị nêu rõ tên tài khoản lạ, thời điểm liên kết ước tính và việc bạn không sở hữu, không sử dụng tài khoản đó.',
          'Bạn quản lý tài khoản cho khách hàng, agency và tài khoản gốc thuộc về khách: chuẩn bị bằng chứng quan hệ công việc như hợp đồng, tin nhắn bàn giao, thời gian bạn ngừng quản lý, và đề nghị Meta xem xét tài khoản của bạn trên hồ sơ riêng của nó.',
        ],
      },
      {
        heading: 'Lỗi làm mất cơ hội',
        bullets: [
          'Gỡ liên kết Accounts Center ngay khi thấy thông báo với hy vọng tách ra là thoát. Việc tách liên kết sau khi bị đình chỉ không tự khôi phục tài khoản nào, mà còn làm mất bằng chứng sở hữu và có thể mất luôn đường đăng nhập còn lại để vào kháng nghị tài khoản kia.',
          'Lập Instagram, Facebook mới để dùng tiếp trong lúc chờ. Tài khoản mới của cùng một người trong lúc tài khoản cũ đang bị đình chỉ dễ bị khóa xác minh và bị coi là né quyết định, đồng thời làm hồ sơ kháng nghị tài khoản chính thêm rối.',
          'Kháng nghị tài khoản bị kéo theo bằng giải trình chung chung kiểu tôi không vi phạm gì, trong khi không hề xử lý lý do cụ thể ở tài khoản gốc. Người xét duyệt nhìn thấy quyết định gốc vẫn còn nguyên.',
          'Đưa mật khẩu, mã xác thực cho dịch vụ hứa gỡ đình chỉ cả cụm trong vài giờ. Crisis Shield không bao giờ hỏi mật khẩu hay mã xác thực; chi phí hỗ trợ đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem thông báo, hạn kháng nghị và quan hệ giữa các tài khoản.',
        ],
      },
      {
        heading: 'Giới hạn thật và câu hỏi thường gặp',
        paragraphs: [
          'Quyết định khôi phục từng tài khoản thuộc về Meta; khôi phục được tài khoản gốc làm tăng cơ hội cho tài khoản liên kết nhưng không bảo đảm tự động mở cả cụm, mỗi tài khoản vẫn có thể phải qua xem xét riêng. Điều bạn kiểm soát được là xác định đúng tài khoản gốc, gửi hồ sơ nhất quán trong hạn và không tự phá bằng chứng liên kết.',
          'Hỏi: chỉ cần lấy lại Instagram để bán hàng, bỏ Facebook được không? Nếu Facebook là tài khoản gốc, bỏ qua nó thì lý do đình chỉ Instagram vẫn còn. Thứ tự đúng vẫn là xử lý tài khoản gốc trước, song song giữ hạn kháng nghị của Instagram.',
          'Hỏi: màn hình Instagram chỉ còn nút đăng xuất và tải thông tin xuống thì sao? Khi đó đường kháng nghị trên màn hình có thể đã đóng; hãy tải dữ liệu của bạn xuống để giữ ảnh và thông tin, đồng thời kiểm tra email thông báo và tài khoản gốc xem còn đường yêu cầu xem xét nào khác không, trước khi kết luận là hết cách.',
        ],
      },
    ],
    related: ['facebook-dinh-chi-180-ngay-khang-nghi', 'tao-tai-khoan-facebook-moi-khi-dang-dinh-chi-180-ngay-co-bi-khoa-tiep-khong', 'khang-nghi-facebook-bi-tu-choi-con-duong-nao'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },
  {
    slug: 'nhom-facebook-mat-quan-tri-vien-bi-dinh-chi-180-ngay',
    kind: 'huong-dan',
    publishedAt: '2026-12-21T09:50:00+07:00',
    title: 'Nhóm Facebook mất quản trị viên duy nhất bị đình chỉ 180 ngày: nhóm bị tạm dừng, ai lấy lại quyền được?',
    description: 'Quản trị viên duy nhất của nhóm bán hàng, cộng đồng bị đình chỉ 180 ngày thì nhóm ra sao, thành viên còn đăng bài được không, người kiểm duyệt có tự lên quản trị viên được không và đường nào để giữ nhóm trong lúc kháng nghị tài khoản chính.',
    excerpt: 'Nhóm không có quản trị viên đang hoạt động sẽ bị tạm dừng và không ai bổ nhiệm thay từ bên ngoài được. Đường cứu nhóm nằm ở kháng nghị tài khoản quản trị viên và ở người đồng quản trị bạn đã chuẩn bị từ trước.',
    category: 'Đình chỉ / khóa tài khoản',
    readTime: '7 phút',
    image: '/article-images/nhom-facebook-mat-quan-tri-vien-bi-dinh-chi-180-ngay.svg',
    keywords: ['nhóm facebook mất quản trị viên', 'quản trị viên nhóm bị đình chỉ 180 ngày', 'nhóm facebook bị tạm dừng không có quản trị viên', 'lấy lại quyền quản trị nhóm facebook'],
    tags: ['Đình chỉ 180 ngày', 'Nhóm Facebook', 'Fanpage / BM'],
    intro: [
      'Nhiều nhóm bán hàng, nhóm cư dân, nhóm lớp học, cộng đồng nghề nghiệp chỉ có một quản trị viên duy nhất là tài khoản cá nhân của người sáng lập. Ngày tài khoản đó bị đình chỉ 180 ngày, cả nhóm đứng hình: không ai duyệt thành viên, duyệt bài, xử lý bài vi phạm, đổi cài đặt, và thành viên bắt đầu hỏi nhóm còn hoạt động không, có phải nhóm đã bị xóa.',
      'Bài này phân biệt rõ ba trạng thái dễ nhầm là nhóm bị tạm dừng vì không còn quản trị viên, nhóm bị Meta vô hiệu hóa vì vi phạm tiêu chuẩn cộng đồng và nhóm bị xóa; đồng thời nói thẳng ai có thể làm gì trong từng trường hợp, để bạn không mất tiền cho những lời hứa bổ nhiệm quản trị viên từ bên ngoài.',
    ],
    sections: [
      {
        heading: 'Nhóm không còn quản trị viên đang hoạt động sẽ ra sao',
        bullets: [
          'Theo trang trợ giúp của Meta, khi quản trị viên duy nhất rời nhóm, hủy kích hoạt hoặc xóa tài khoản, Meta nhắc họ mời quản trị viên mới; nếu không chọn ai hoặc không ai chấp nhận trong bảy ngày, nhóm tự động bị tạm dừng. Quy định tương tự áp dụng khi Fanpage là quản trị viên duy nhất của nhóm.',
          'Meta không mô tả riêng trường hợp quản trị viên duy nhất bị đình chỉ, vô hiệu hóa, nhưng hệ quả thực tế tương tự: tài khoản không dùng được thì nhóm không còn quản trị viên đang hoạt động, và trong các trường hợp được ghi nhận, nhóm bị tạm dừng rồi hoạt động lại khi tài khoản quản trị viên được khôi phục và tự mở lại nhóm.',
          'Nhóm bị tạm dừng vẫn còn đó, nội dung cũ vẫn xem được, nhưng thành viên không đăng bài, bình luận hay tham gia mới được cho tới khi quản trị viên mở lại. Tạm dừng khác hẳn bị xóa: xóa nhóm là vĩnh viễn, còn tạm dừng thì khôi phục được.',
          'Khác với tạm dừng, nếu chính nhóm bị Meta vô hiệu hóa vì vi phạm tiêu chuẩn cộng đồng, quản trị viên có đường yêu cầu xem xét theo thông báo trong nhóm, thường trong thời hạn Meta nêu kèm quyết định. Hai tình huống này cần hai cách xử lý khác nhau, đừng gộp làm một.',
        ],
      },
      {
        heading: 'Ai lấy lại được quyền quản trị, ai không',
        bullets: [
          'Chỉ quản trị viên hiện tại mới bổ nhiệm được quản trị viên, người kiểm duyệt mới, gỡ quản trị viên khác và đổi cài đặt nhóm. Người kiểm duyệt duyệt bài, gỡ bài, gỡ thành viên được, nhưng không tự nâng mình lên quản trị viên và không bổ nhiệm thay được theo phân quyền Meta công bố.',
          'Nếu nhóm còn một quản trị viên khác, dù ít hoạt động, đó là đường nhanh nhất: nhờ họ đăng thông báo giữ nhóm, bổ sung thêm quản trị viên đáng tin cậy, xử lý bài chờ duyệt và báo cáo nội dung vi phạm trong lúc tài khoản chính kháng nghị.',
          'Nếu không còn quản trị viên nào, Facebook không có biểu mẫu công khai để thành viên xin cấp quyền quản trị nhóm, và Meta cũng không bán quyền quản trị. Mọi trang, dịch vụ hứa bổ nhiệm quản trị viên cho nhóm không còn quản trị viên lấy phí đều đáng ngờ; nếu giao diện nhóm hiển thị gợi ý trở thành quản trị viên cho một thành viên, đó là gợi ý của chính Meta trong nhóm, không phải dịch vụ bên ngoài.',
          'Đường chính còn lại là kháng nghị tài khoản quản trị viên bị đình chỉ trong hạn 180 ngày qua kênh chính thức. Tài khoản được khôi phục thì quyền quản trị quay lại cùng tài khoản, và việc đầu tiên cần làm là mở lại nhóm nếu đang tạm dừng, bổ sung ngay quản trị viên dự phòng.',
        ],
      },
      {
        heading: 'Giữ cộng đồng trong lúc chờ kháng nghị',
        bullets: [
          'Thông báo qua mọi kênh bạn còn kiểm soát hợp lệ như Fanpage còn quản trị được, Zalo, website, email thành viên: nhóm đang tạm gián đoạn do tài khoản quản trị viên bị đình chỉ và đang kháng nghị, kênh liên lạc chính thức tạm thời là gì, và cảnh báo thành viên về nhóm, tài khoản giả mạo mạo danh ban quản trị để thu phí, nhận cọc.',
          'Không lập nhóm mới trùng tên rồi kéo thành viên sang như thể đó là nhóm cũ, trừ khi bạn nói rõ đó là kênh tạm thời của chính bạn. Nhóm giả mạo cùng tên là chiêu lừa đảo phổ biến đúng lúc nhóm thật đứng hình; sự minh bạch về kênh chính thức bảo vệ cả thành viên lẫn uy tín của bạn.',
          'Lưu bằng chứng về nhóm theo thời gian: đường link nhóm, ảnh chụp số thành viên, vai trò quản trị, các bài ghim, quy tắc nhóm. Nếu sau này cần chứng minh quyền quản lý cộng đồng, hồ sơ nhất quán theo thời gian có giá trị hơn lời giải thích viết vội.',
          'Rà soát các tài sản khác cùng phụ thuộc một tài khoản: Fanpage, BM, tài khoản quảng cáo, Instagram liên kết. Sự cố một tài khoản cho thấy toàn bộ điểm yếu của hệ thống; bổ sung người dự phòng ở mọi tài sản còn quyền ngay hôm nay.',
        ],
      },
      {
        heading: 'Lỗi làm mất cơ hội và phòng ngừa từ hôm nay',
        bullets: [
          'Để nhóm chỉ có một quản trị viên trong nhiều năm. Chuẩn tối thiểu là hai quản trị viên là hai người thật khác nhau, đã chấp nhận vai trò, bật xác thực hai yếu tố, và ít nhất một người kiểm duyệt hoạt động thường xuyên.',
          'Bổ nhiệm quản trị viên dự phòng bằng tài khoản phụ của chính mình rồi để đó không đăng nhập: khi tài khoản chính bị đình chỉ, tài khoản phụ của cùng một người cũng dễ bị khóa theo, và việc dùng tài khoản phụ né quyết định đình chỉ có thể làm hồ sơ kháng nghị xấu đi.',
          'Chờ đợi mà không kháng nghị tài khoản quản trị viên, hy vọng nhóm tự có quản trị viên mới. Thời gian nhóm tạm dừng càng lâu, thành viên càng rời đi và kẻ giả mạo càng có đất hoạt động.',
          'Đưa mật khẩu, mã xác thực cho người hứa lấy lại nhóm. Crisis Shield không bao giờ hỏi mật khẩu hay mã xác thực; chi phí hỗ trợ đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem tình trạng tài khoản quản trị viên, hạn kháng nghị và cấu trúc quản trị hiện tại của nhóm.',
        ],
      },
      {
        heading: 'Giới hạn thật và câu hỏi thường gặp',
        paragraphs: [
          'Không ai ngoài Meta khôi phục được tài khoản quản trị viên bị đình chỉ, và không có đường chính thức nào bổ nhiệm quản trị viên mới cho nhóm đã mất hết quản trị viên. Điều bạn kiểm soát được là kháng nghị đúng hạn, giữ liên lạc minh bạch với thành viên và không để cộng đồng bị giả mạo chiếm mất trong lúc chờ.',
          'Hỏi: người kiểm duyệt của nhóm có mở lại nhóm bị tạm dừng được không? Mở lại nhóm là việc của quản trị viên. Người kiểm duyệt giữ được trật tự trong phạm vi quyền của mình, nhưng không thay được quản trị viên trong việc bổ nhiệm vai trò hay mở lại nhóm.',
          'Hỏi: tài khoản quản trị viên kháng nghị thất bại thì nhóm mất hẳn không? Nhóm bị tạm dừng vẫn còn tồn tại, nhưng không có quản trị viên đang hoạt động thì không vận hành được. Đó là lý do hồ sơ kháng nghị tài khoản quản trị viên cần được chuẩn bị kỹ ngay từ lần gửi đầu, và cấu trúc hai quản trị viên cần có trước khi sự cố xảy ra.',
        ],
      },
    ],
    related: ['quan-tri-vien-duy-nhat-fanpage-bi-dinh-chi-180-ngay', 'facebook-dinh-chi-180-ngay-khang-nghi', 'mat-quyen-quan-tri-fanpage-bm'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },
  {
    slug: 'facebook-dinh-chi-180-ngay-doi-dien-thoai-dang-nhap-thiet-bi-khac',
    kind: 'huong-dan',
    publishedAt: '2026-12-21T09:55:00+07:00',
    title: 'Facebook bị đình chỉ 180 ngày, đổi điện thoại hay đăng nhập thiết bị khác để kháng nghị có sao không?',
    description: 'Điện thoại cũ hỏng, mất máy hoặc phải mượn máy người thân để kháng nghị Facebook đình chỉ 180 ngày: đăng nhập thiết bị khác có làm hồ sơ bị từ chối không, nên dùng trình duyệt hay ứng dụng, và những việc tuyệt đối tránh như VPN, máy lạ nhiều tài khoản, nhờ người khác đăng nhập hộ.',
    excerpt: 'Đổi thiết bị không tự làm mất cơ hội kháng nghị. Điều làm hồ sơ yếu đi là đăng nhập hộ qua máy lạ, đổi mạng liên tục và để nhiều người cùng gửi hồ sơ mâu thuẫn.',
    category: 'Đình chỉ / khóa tài khoản',
    readTime: '6 phút',
    image: '/article-images/facebook-dinh-chi-180-ngay-doi-dien-thoai-dang-nhap-thiet-bi-khac.svg',
    keywords: ['facebook đình chỉ 180 ngày đổi điện thoại', 'kháng nghị facebook trên thiết bị khác', 'đăng nhập facebook bị đình chỉ máy khác', 'kháng nghị facebook bằng điện thoại người khác'],
    tags: ['Đình chỉ 180 ngày', 'Video selfie', 'Giấy tờ khớp'],
    intro: [
      'Bị đình chỉ 180 ngày đã lo, điện thoại cũ lại hỏng màn hình, mất máy hoặc camera mờ không quay được video selfie, nhiều người chần chừ không dám đăng nhập tài khoản trên điện thoại mới hay máy tính của người thân vì sợ Meta thấy thiết bị lạ sẽ từ chối kháng nghị, thậm chí khóa vĩnh viễn.',
      'Nỗi sợ này có phần cơ sở nhưng thường bị thổi phồng bởi các hội nhóm. Bài này tách rõ việc nào là bình thường và cần làm, việc nào thật sự làm hồ sơ yếu đi, để bạn không để hạn 180 ngày trôi qua chỉ vì chờ sửa xong chiếc điện thoại cũ.',
    ],
    sections: [
      {
        heading: 'Đổi thiết bị: điều bình thường Meta vẫn xử lý mỗi ngày',
        bullets: [
          'Người dùng đổi điện thoại, đăng nhập lại tài khoản là việc diễn ra hằng ngày; Meta có cơ chế nhận diện đăng nhập mới và có thể yêu cầu xác nhận thêm, nhưng một lần đăng nhập trên thiết bị mới của chính bạn không phải lý do tự động từ chối kháng nghị đình chỉ.',
          'Ưu tiên thiết bị và mạng bạn sẽ dùng lâu dài: điện thoại mới của bạn, máy tính cá nhân, mạng nhà hoặc mạng di động quen thuộc. Đăng nhập, vào đúng màn hình thông báo đình chỉ và đi theo nút kháng nghị, yêu cầu xem xét Meta hiển thị cho tài khoản.',
          'Nếu Meta yêu cầu video selfie hoặc ảnh giấy tờ, thiết bị có camera rõ nét quan trọng hơn việc đó có phải máy cũ hay không. Video selfie quay trên máy mới, đủ sáng, đúng hướng dẫn trên màn hình tốt hơn nhiều so với video mờ, ngược sáng trên máy cũ sắp hỏng.',
          'Giữ một thiết bị chính cho toàn bộ quá trình: gửi hồ sơ, nhận thông báo, bổ sung giấy tờ nếu Meta yêu cầu đều trên cùng thiết bị, cùng trình duyệt hoặc ứng dụng, để dòng thời gian hồ sơ liền mạch.',
        ],
      },
      {
        heading: 'Những việc thật sự làm hồ sơ yếu đi',
        bullets: [
          'Nhờ người khác đăng nhập hộ tài khoản của bạn trên máy của họ, nhất là máy từng đăng nhập nhiều tài khoản bị khóa, máy của dịch vụ mở khóa. Bạn vừa giao mật khẩu cho người lạ, vừa tạo dấu vết đăng nhập khó giải trình, trong khi người gửi hồ sơ không phải chủ tài khoản.',
          'Đổi mạng liên tục, bật VPN, proxy đổi quốc gia với hy vọng hồ sơ được xét dễ hơn. Kháng nghị xét trên giấy tờ, danh tính và lịch sử tài khoản, không xét theo địa chỉ mạng; mạng bất thường chỉ thêm tín hiệu rủi ro không cần thiết.',
          'Đăng nhập thử trên nhiều máy, nhiều trình duyệt trong thời gian ngắn, mỗi nơi gửi một biểu mẫu khác nhau với nội dung giải trình khác nhau. Hồ sơ mâu thuẫn làm yếu cơ hội hơn bất kỳ việc đổi thiết bị nào.',
          'Dùng điện thoại mượn của người thân để lập thêm tài khoản mới, nhắn tin cho bạn bè cũ trong lúc tài khoản chính bị đình chỉ. Thiết bị đó sau này đăng nhập tài khoản thật của người thân cũng bị liên đới tín hiệu.',
        ],
      },
      {
        heading: 'Cách chuyển thiết bị an toàn trong lúc kháng nghị',
        bullets: [
          'Trước khi bỏ máy cũ, ghi lại thông tin cần thiết: email, số điện thoại gắn với tài khoản, hạn kháng nghị ghi trên thông báo, nguyên văn lý do đình chỉ, các lần đã gửi hồ sơ và trả lời của Meta. Chụp màn hình các thông tin này lưu ở nơi bạn kiểm soát.',
          'Trên thiết bị mới, đăng nhập bằng đúng email hoặc số điện thoại của tài khoản, đi theo hướng dẫn xác nhận Meta hiển thị. Không bỏ qua bước xác thực hai yếu tố bằng cách nhờ người lạ nhận mã hộ; mã xác thực chỉ nhập trên màn hình chính thức của Meta.',
          'Chuẩn bị giấy tờ tùy thân khớp tên, ngày sinh và nơi đủ sáng để quay video selfie nếu được yêu cầu, trước khi bắt đầu gửi hồ sơ, tránh gửi dở dang rồi để hồ sơ treo nhiều ngày.',
          'Sau khi gửi, ghi lại ngày giờ gửi, thiết bị đã dùng, nội dung giải trình nguyên văn. Nếu Meta trả lời từ chối, đây là căn cứ để lần gửi sau sửa đúng điểm yếu thay vì gửi lại y nguyên trên một máy khác với hy vọng may mắn.',
        ],
      },
      {
        heading: 'Giới hạn thật và câu hỏi thường gặp',
        paragraphs: [
          'Không thiết bị nào bảo đảm hồ sơ được chấp nhận; quyết định thuộc về Meta dựa trên lý do đình chỉ, giấy tờ và lịch sử tài khoản. Đổi sang thiết bị mới của chính bạn là việc bình thường, còn đăng nhập hộ, mạng giả lập vị trí và hồ sơ mâu thuẫn mới là những thứ tự làm hẹp cơ hội. Chi phí hỗ trợ đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem tình trạng cụ thể; Crisis Shield không bao giờ hỏi mật khẩu hay mã xác thực.',
          'Hỏi: máy cũ mất hẳn, không còn phiên đăng nhập nào thì kháng nghị từ máy mới có được không? Được, đi theo màn hình đăng nhập và thông báo đình chỉ trên thiết bị mới, chuẩn bị giấy tờ khớp thông tin tài khoản. Mất máy cũ là mất tiện lợi, không phải mất quyền kháng nghị trong hạn.',
          'Hỏi: dùng máy tính ở quán, máy công ty để gửi hồ sơ có sao không? Máy dùng chung nhiều người đăng nhập nhiều tài khoản là lựa chọn kém nhất: rủi ro lộ mật khẩu, phiên đăng nhập và tín hiệu thiết bị dùng chung. Nếu buộc phải dùng, hãy dùng cửa sổ trình duyệt riêng tư, đăng xuất hoàn toàn sau khi xong và đổi mật khẩu ngay khi về thiết bị của mình.',
        ],
      },
    ],
    related: ['facebook-dinh-chi-180-ngay-khang-nghi', 'video-selfie-khang-nghi-facebook-bi-tu-choi-lan-hai', 'mat-so-dien-thoai-email-khi-facebook-dinh-chi-180-ngay'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },

  {
    slug: 'link-tra-cuu-thuong-tet-zalo-messenger-gia-mao-nhan-su-chiem-tai-khoan',
    kind: 'tin-tuc',
    publishedAt: '2026-12-21T05:55:00+07:00',
    sourceLabel: 'Cảnh báo của Công an xã Bình Hiệp, tỉnh Gia Lai ngày 04/12/2026, đăng trên Cổng thông tin điện tử Công an tỉnh Gia Lai; CafeBiz đăng lại ngày 05/12/2026 và VietBao ngày 06/12/2026',
    sourceUrl: 'https://cafebiz.vn/cong-an-phat-thong-bao-dac-biet-quan-trong-den-nhung-ai-nhan-duoc-tin-nhan-zalo-messenger-co-noi-dung-nay-17626120515355338.chn',
    title: 'Link “tra cứu thưởng Tết” qua Zalo, Messenger giả mạo nhân sự, kế toán: công an Gia Lai cảnh báo bẫy chiếm tài khoản',
    description: 'Ngày 04/12/2026, Công an xã Bình Hiệp, tỉnh Gia Lai cảnh báo chiêu lừa đảo “tra cứu thưởng Tết” trên không gian mạng: đối tượng thu thập thông tin công khai của doanh nghiệp, dựng tài khoản, website, nhóm giả mạo phòng nhân sự, kế toán hoặc công đoàn, gửi link yêu cầu kiểm tra mức thưởng, đăng ký quà, cập nhật thông tin nhận tiền, rồi đòi mật khẩu, mã OTP, cài ứng dụng lạ, chia sẻ màn hình hoặc chuyển trước phí kích hoạt nhận thưởng. Bài này ghi lại đúng cảnh báo chính thức, tách riêng phân tích của Crisis Shield về vì sao tin nhắn nội bộ giả mạo nguy hiểm hơn tin nhắn người lạ, và cách doanh nghiệp chặn đường lan truyền trong nhóm nhân viên.',
    excerpt: 'Tin nhắn đúng tên công ty, đúng tên cán bộ nhân sự, đúng mùa thưởng Tết — nhưng đường link không thuộc doanh nghiệp của bạn. Kiểm tra kênh gửi trước khi kiểm tra mức thưởng.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/link-tra-cuu-thuong-tet-zalo-messenger-gia-mao-nhan-su-chiem-tai-khoan.svg',
    keywords: ['tra cứu thưởng tết lừa đảo zalo messenger', 'link giả mạo nhân sự kế toán thưởng tết', 'giả mạo công đoàn doanh nghiệp chiếm tài khoản', 'phí kích hoạt nhận thưởng tết lừa đảo', 'công an gia lai cảnh báo thưởng tết'],
    tags: ['Lừa đảo', 'Giả mạo thương hiệu', 'Bị hack'],
    intro: [
      'Ngày 04/12/2026, Công an xã Bình Hiệp, tỉnh Gia Lai phát cảnh báo về chiêu trò lừa đảo “tra cứu thưởng Tết” trên không gian mạng, được đăng trên Cổng thông tin điện tử Công an tỉnh Gia Lai và báo chí đăng lại ngày 05 và 06/12/2026. Điểm đáng chú ý theo cơ quan công an: đối tượng không yêu cầu chuyển tiền ngay từ đầu, mà tạo ra thông tin có vẻ hợp lý, gắn với quyền lợi thiết thực của người lao động — một đường link gửi đến đúng thời điểm cuối năm, kèm nội dung “đã có danh sách thưởng”, “kiểm tra khoản tiền được nhận” hay “xác nhận thông tin nhận quà Tết”.',
      'Cuối năm là lúc nhiều cơ quan, doanh nghiệp tổng kết, công bố lương, thưởng Tết và chính sách chăm lo người lao động, nên một thông báo thưởng đến qua Zalo hay Messenger rất dễ được tin là thật. Bài viết dưới đây ghi lại đúng nội dung cảnh báo chính thức, rồi tách riêng phần phân tích của Crisis Shield: vì sao thông tin công khai của doanh nghiệp đủ để dựng một kênh nội bộ giả mạo thuyết phục, và doanh nghiệp cần làm gì trước khi nhân viên của mình trở thành mắt xích phát tán tiếp theo.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Công an xã Bình Hiệp, tỉnh Gia Lai công bố ngày 04/12/2026',
        bullets: [
          'Đối tượng chủ động tìm kiếm thông tin về doanh nghiệp, cơ quan, đơn vị trên mạng xã hội và các nguồn công khai để nắm tên gọi, hình ảnh nhận diện, thông tin liên hệ, thậm chí tên một số cán bộ phụ trách nhân sự, kế toán.',
          'Từ những dữ liệu đó, đối tượng xây dựng tài khoản, website hoặc nhóm trao đổi giả mạo, khiến người nhận lầm tưởng đây là kênh thông tin chính thức của nơi mình đang làm việc.',
          'Chúng phát tán thông báo giả dưới danh nghĩa phòng nhân sự, phòng kế toán hoặc công đoàn, yêu cầu người lao động truy cập đường link để kiểm tra mức thưởng, đăng ký quà tặng, cập nhật thông tin nhận tiền.',
          'Khi truy cập, người lao động có thể bị dẫn đến trang web giả mạo có giao diện tương tự hệ thống nội bộ, yêu cầu nhập số điện thoại, mật khẩu email, tài khoản mạng xã hội, số căn cước công dân hoặc thông tin ngân hàng.',
          'Sau khi có thông tin ban đầu, đối tượng tiếp tục đưa ra nhiều lý do để yêu cầu cung cấp mã OTP, mã xác thực, cài đặt ứng dụng lạ hoặc bật chức năng chia sẻ màn hình điện thoại. Một số trường hợp còn bị yêu cầu chuyển trước tiền với lý do thanh toán phí xác nhận hồ sơ, phí kích hoạt tài khoản nhận thưởng — thực chất là chiếm quyền kiểm soát thiết bị, tài khoản hoặc chiếm đoạt tiền trong tài khoản ngân hàng.',
          'Sau khi chiếm được tài khoản Zalo, Facebook hoặc email, đối tượng dùng danh tính người bị hại nhắn tin cho đồng nghiệp, người thân, gửi đường link độc hại hoặc đưa ra thông báo giả khác, khiến lừa đảo lan rộng, đặc biệt trong các nhóm công nhân, người lao động đông thành viên. Cảnh báo là khuyến cáo phòng ngừa, không công bố số nạn nhân hay thiệt hại cụ thể.',
        ],
      },
      {
        heading: 'Dấu hiệu đáng nghi và khuyến cáo chính thức',
        bullets: [
          'Thông báo được gửi từ tài khoản cá nhân không rõ danh tính; đường link không thuộc tên miền chính thức của cơ quan, doanh nghiệp.',
          'Yêu cầu xác nhận ngay trong thời gian ngắn, đe dọa không thực hiện sẽ mất quyền lợi; yêu cầu cung cấp mật khẩu, mã OTP hoặc chuyển tiền trước để được nhận thưởng.',
          'Chỉ tiếp nhận thông tin lương, thưởng, phúc lợi từ lãnh đạo, bộ phận nhân sự, kế toán, tổ chức công đoàn hoặc các kênh thông tin chính thức của cơ quan, doanh nghiệp nơi mình làm việc.',
          'Không tùy tiện nhấn đường link gửi qua tin nhắn, mạng xã hội hoặc email khi chưa xác định được nguồn gửi; không đăng nhập tài khoản cá nhân trên website không rõ nguồn gốc.',
          'Tuyệt đối không cung cấp mật khẩu, mã OTP, mã xác thực ngân hàng cho bất kỳ cá nhân nào; không cài ứng dụng lạ, không cho phép người khác điều khiển hoặc truy cập từ xa vào điện thoại.',
          'Không chuyển tiền dưới bất kỳ hình thức nào để được nhận thưởng, nhận quà hoặc xác nhận quyền lợi khi chưa kiểm tra, xác minh với đơn vị phụ trách. Khi phát hiện tài khoản, trang web, thông báo giả mạo, cảnh báo cho người thân, đồng nghiệp và thông tin đến cơ quan công an.',
          'Nếu đã truy cập đường link giả mạo hoặc cung cấp thông tin cá nhân: nhanh chóng thay đổi mật khẩu, kiểm tra và đăng xuất các phiên đăng nhập bất thường, liên hệ ngân hàng để áp dụng biện pháp bảo vệ tài khoản; nếu bị chiếm đoạt tài sản, lưu giữ thông tin, chứng cứ và trình báo ngay cơ quan công an gần nhất.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: tin nhắn “nội bộ” giả mạo nguy hiểm ở chỗ nào',
        bullets: [
          'Niềm tin được mượn từ chính doanh nghiệp của bạn. Một tin nhắn trúng thưởng từ người lạ khiến người nhận đề phòng, nhưng thông báo mang logo công ty, đúng tên cán bộ nhân sự, đúng thời điểm xét thưởng thì đi qua lớp đề phòng đó. Cảnh báo của Công an tỉnh Gia Lai cho thấy nguyên liệu dựng kênh giả đều là thông tin công khai — tên gọi, hình ảnh nhận diện, thông tin liên hệ, tên cán bộ phụ trách — nên việc tin nhắn “biết đúng” thông tin công ty không chứng minh được nó do công ty gửi.',
          'Mục tiêu đầu tiên không phải tiền mà là tài khoản. Chuỗi yêu cầu đi từ nhẹ đến nặng: nhập thông tin để tra cứu, rồi mã OTP để xác thực, rồi cài ứng dụng hoặc chia sẻ màn hình, cuối cùng mới là phí kích hoạt. Mỗi bước trông nhỏ và hợp lý trong bối cảnh nhận thưởng, nhưng cộng lại là quyền kiểm soát thiết bị, email, Zalo, Facebook và ngân hàng. Người lao động thường chỉ nhận ra khi tài khoản của mình đã bị dùng để nhắn cho đồng nghiệp.',
          'Một nạn nhân trở thành kênh phát tán đáng tin nhất. Khi tài khoản của một nhân viên bị chiếm, thông báo giả tiếp theo đến từ đúng đồng nghiệp thật, trong đúng nhóm làm việc thật. Đây là lý do cảnh báo nhấn mạnh nguy cơ lan rộng trong nhóm đông thành viên: tốc độ lan truyền không còn phụ thuộc vào kẻ gian, mà vào niềm tin nội bộ. Chặn được mắt xích đầu tiên — một người dừng lại xác minh với nhân sự qua kênh quen thuộc — là chặn cả chuỗi.',
          'Phép kiểm tra quyết định nằm ở kênh, không nằm ở nội dung. Logo, tên cán bộ, mức thưởng nghe hợp lý đều sao chép được; thứ khó giả mạo là kênh chính thức bạn đã dùng từ trước: số điện thoại nhân sự đã lưu, nhóm nội bộ cũ, bảng thông báo tại nơi làm việc, tên miền doanh nghiệp. Nhận được link thưởng Tết, hãy tự liên hệ nhân sự hoặc kế toán qua kênh cũ để hỏi một câu duy nhất: công ty có gửi thông báo này không. Đừng trả lời, đừng bấm link trong chính tin nhắn đáng nghi để “xác minh”, vì đầu bên kia vẫn là đối tượng.',
        ],
      },
      {
        heading: 'Doanh nghiệp và người lao động nên làm gì ngay trong mùa thưởng Tết',
        bullets: [
          'Doanh nghiệp công bố trước một kênh duy nhất cho thông tin lương, thưởng, quà Tết và cam kết rõ: không gửi link tra cứu qua tài khoản cá nhân, không yêu cầu nhân viên nhập mật khẩu, mã OTP, không thu phí kích hoạt hay phí xác nhận nhận thưởng. Thông báo này cần đến trước khi tin nhắn giả đến, vì sau khi nhân viên đã bấm link, cảnh báo chỉ còn là xử lý hậu quả.',
          'Rà soát thông tin công khai của doanh nghiệp và cán bộ nhân sự, kế toán trên mạng xã hội: ảnh, chức danh, số điện thoại cá nhân, lịch trình là nguyên liệu dựng kênh giả. Không cần giấu toàn bộ thông tin doanh nghiệp, nhưng cần biết đối tượng có thể biết gì để cảnh báo nhân viên đúng điểm đó.',
          'Khi phát hiện tài khoản, nhóm hoặc website giả mạo danh nghĩa doanh nghiệp: lưu đường dẫn, ảnh chụp màn hình thông báo, thời gian gửi, danh sách người đã nhận; đăng cảnh báo trên kênh chính thức và trong các nhóm nội bộ thật; báo cáo giả mạo trên nền tảng tương ứng. Nếu một nhân viên đã nhập thông tin hoặc mất tài khoản, ưu tiên đổi mật khẩu từ thiết bị sạch, đăng xuất mọi phiên lạ, bật xác thực hai yếu tố, liên hệ ngân hàng nếu đã lộ thông tin tài chính, và thông báo ngay cho đồng nghiệp rằng tin nhắn từ tài khoản đó không còn đáng tin.',
          'Người lao động giữ một nguyên tắc dễ nhớ cho cả mùa cuối năm: thưởng thật do doanh nghiệp chi trả theo quy trình đã công bố, không cần bạn đóng phí để được nhận, không cần mã OTP của bạn để xác nhận. Bất kỳ yêu cầu nào ngược lại đều phải dừng và xác minh qua kênh chính thức trước khi làm theo.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo ngày 04/12/2026 của Công an xã Bình Hiệp, tỉnh Gia Lai là khuyến cáo phòng ngừa về một thủ đoạn có thể xảy ra trong mùa thưởng Tết; nguồn tin không công bố vụ việc cụ thể, số nạn nhân hay số tiền thiệt hại, và không khẳng định mọi thông báo thưởng Tết qua Zalo, Messenger đều là giả mạo. Nhiều doanh nghiệp thật sự thông báo phúc lợi qua nhóm nội bộ. Điểm phân biệt nằm ở tổ hợp dấu hiệu: tài khoản gửi không rõ danh tính, đường link ngoài tên miền chính thức, thúc ép xác nhận gấp, đe dọa mất quyền lợi, đòi mật khẩu, mã OTP, cài ứng dụng lạ, chia sẻ màn hình hoặc chuyển tiền trước.',
          'Crisis Shield không gửi link tra cứu thưởng, không yêu cầu mật khẩu hay mã xác thực của bạn. Nếu doanh nghiệp, thương hiệu của bạn bị giả mạo để gửi thông báo nội bộ giả, lừa nhân viên và khách hàng, chi phí đánh giá hồ sơ khiếu nại giả mạo được báo riêng qua tin nhắn sau khi xem tình trạng hiện tại, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['facebook-bi-hack-doi-email-so-dien-thoai', 'dang-anh-cccd-ve-may-bay-lich-trinh-facebook-zalo-lo-thong-tin-ca-nhan', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục tài khoản Facebook bị hack, chiếm quyền' },
  },

  {
    slug: 'livestream-khui-ngoc-trai-facebook-trung-25-ty-dong-300-trieu-quang-ninh',
    kind: 'tin-tuc',
    publishedAt: '2026-12-21T00:55:00+07:00',
    sourceLabel: 'Tuổi Trẻ Online ngày 15/12/2026 và Lao Động ngày 15/12/2026, dẫn thông tin Phòng Cảnh sát hình sự Công an Quảng Ninh tiếp nhận trình báo về livestream khui ngọc trai trên Facebook',
    sourceUrl: 'https://tuoitre.vn/print/quang-ninh-boc-tran-thu-doan-livestream-khui-ngoc-trai-du-khach-nop-300-trieu-dong-de-nhan-tien-ti-100261215200919709.htm',
    title: 'Livestream khui ngọc trai trên Facebook báo trúng 2,5 tỉ đồng rồi đòi đóng trước 300 triệu: công an Quảng Ninh cảnh báo',
    description: 'Ngày 15/12/2026, Phòng Cảnh sát hình sự Công an Quảng Ninh cho biết đã tiếp nhận trình báo của một phụ nữ mua combo khui trai 399.000 đồng trên livestream Facebook, được thông báo trúng 4 viên ngọc trai trị giá 2,5 tỉ đồng, rồi bị yêu cầu chuyển trước 300 triệu đồng làm phí xác minh và bảo đảm giao dịch. Chị không chuyển tiền, đến trình báo và trang bán hàng cắt liên lạc. Bài này ghi lại đúng diễn biến theo nguồn báo chí dẫn cơ quan công an, tách riêng phân tích của Crisis Shield về vì sao livestream tạo niềm tin mạnh hơn một tin nhắn trúng thưởng, và nguyên tắc phí thật thì trừ vào tiền nhận.',
    excerpt: 'Người bán tự khui, tự định giá 2,5 tỉ đồng, tự hứa thu mua, rồi đòi bạn đóng trước 300 triệu. Bốn vai trong một tay là dấu hiệu phải dừng lại.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/livestream-khui-ngoc-trai-facebook-trung-25-ty-dong-300-trieu-quang-ninh.svg',
    keywords: ['livestream khui ngọc trai lừa đảo facebook', 'khui trai trúng ngọc 2,5 tỉ đóng 300 triệu', 'lừa đảo livestream bán hàng trúng thưởng', 'phí xác minh bảo đảm giao dịch lừa đảo', 'công an quảng ninh cảnh báo ngọc trai livestream'],
    tags: ['Lừa đảo', 'Giả mạo thương hiệu', 'Fanpage'],
    intro: [
      'Ngày 15/12/2026, Tuổi Trẻ Online và Lao Động cùng đưa tin Phòng Cảnh sát hình sự Công an Quảng Ninh đã tiếp nhận đơn trình báo của một phụ nữ, được gọi là chị T., về thủ đoạn lừa đảo qua phiên livestream khui ngọc trai trên Facebook. Chị mua một combo giá 399.000 đồng, được thông báo khui trúng 4 viên ngọc trai trị giá tới 2,5 tỉ đồng, nhưng để bán lại số ngọc đó, chị bị yêu cầu chuyển trước 300 triệu đồng vào tài khoản công ty làm phí xác minh và bảo đảm khoản tiền giao dịch, với cam kết khoản phí sẽ được hoàn trả sau khi hoàn tất thủ tục.',
      'Chị T. không chuyển số tiền 300 triệu đồng. Thấy nhân viên liên tục gọi điện thúc giục với nhiều biểu hiện bất thường, chị đến cơ quan công an trình báo; sau khi được cán bộ công an phân tích, chị liên hệ lại thì trang bán hàng cắt đứt liên lạc, không nghe máy. Bài viết dưới đây ghi lại đúng thông tin được công bố, rồi tách riêng phần phân tích của Crisis Shield: vì sao một phiên livestream có thể thuyết phục hơn nhiều so với một tin nhắn báo trúng thưởng, và phép kiểm tra đơn giản nhất để nhận diện khoản phí không có thật.',
    ],
    sections: [
      {
        heading: 'Thông tin cơ quan công an công bố qua báo chí ngày 15/12/2026',
        bullets: [
          'Trang bán hàng trong trình báo mang tên Ngọc Trai Hoàng Gia, livestream bán combo khui trai trực tiếp với giá 399.000 đồng hoặc 699.000 đồng; mỗi combo gồm 3 con trai được nhân viên lựa chọn ngẫu nhiên và khui ngay trên livestream.',
          'Người bán giới thiệu nếu khui được ngọc trai kích thước lớn, giá trị cao, đơn vị sẽ hỗ trợ thu mua lại với giá lên tới hàng tỉ đồng. Để tạo lòng tin, phiên livestream liên tục giới thiệu những trường hợp được cho là đã trúng ngọc trị giá 1 đến 2 tỉ đồng, kèm hình ảnh chuyển khoản thành công và bình luận chúc mừng.',
          'Chị T. mua combo 399.000 đồng. Sau khi khui trên livestream, nhân viên thông báo chị tìm được 4 viên ngọc trai, tổng giá trị được định giá lên tới 2,5 tỉ đồng.',
          'Khi chị có ý định bán lại, một người tự xưng nhân viên trang bán hàng yêu cầu chị chuyển trước 300 triệu đồng vào tài khoản công ty để làm phí xác minh và bảo đảm khoản tiền giao dịch, cam kết hoàn trả khoản phí và chi đủ 2,5 tỉ đồng sau khi hoàn tất thủ tục.',
          'Chị T. nghi ngờ vì bị gọi điện thúc giục chuyển tiền liên tục nên đến Phòng Cảnh sát hình sự trình báo, qua đó tránh được nguy cơ bị chiếm đoạt 300 triệu đồng. Khi liên hệ lại, các đối tượng không nghe máy, cắt đứt liên lạc.',
          'Theo Lao Động dẫn cơ quan công an, qua công tác nắm tình hình, thủ đoạn tương tự đã khiến không ít người dân trên cả nước sập bẫy, bị chiếm đoạt số tiền lên tới hàng tỉ đồng. Nguồn tin không công bố số nạn nhân cụ thể, danh tính đối tượng hay kết quả điều tra vụ việc này.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức từ vụ việc',
        bullets: [
          'Tuyệt đối không tin các lời mời gọi khui trai, cắt đá trúng thưởng rồi cam kết thu mua với giá cao bất thường trên mạng xã hội.',
          'Không chuyển tiền trước để nhận thưởng, xác minh tài sản, bảo đảm giao dịch hoặc nộp các khoản phí bất thường cho cá nhân, tổ chức chưa được kiểm chứng.',
          'Không cung cấp thông tin tài khoản ngân hàng, mật khẩu, mã OTP cho người lạ trong quá trình mua bán, nhận thưởng trên mạng xã hội.',
          'Khi phát hiện dấu hiệu nghi vấn, lưu giữ hình ảnh, tin nhắn, đường dẫn livestream và thông tin tài khoản giao dịch, đồng thời trình báo cơ quan công an gần nhất để được hỗ trợ xử lý.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: vì sao livestream thuyết phục hơn tin nhắn trúng thưởng',
        bullets: [
          'Bốn vai nằm trong một tay. Trong một giao dịch mua bán tài sản giá trị lớn thật, người bán, người định giá, người giám định và người thu mua là các bên khác nhau, và giá trị được kiểm chứng độc lập. Trong kịch bản này, cùng một trang bán hàng khui trai, tuyên bố giá trị 2,5 tỉ đồng, hứa thu mua lại và thu phí. Không có khâu nào nằm ngoài tầm kiểm soát của họ, nên con số 2,5 tỉ đồng chỉ là một câu nói trên livestream, không phải giá trị đã được thị trường hay đơn vị giám định nào xác nhận. Nguồn tin cũng không cho biết số ngọc có được giao tận tay hay được giám định độc lập hay không.',
          'Bằng chứng xã hội trong livestream tự tạo được. Bình luận chúc mừng, ảnh chuyển khoản, những người được giới thiệu là đã trúng 1 đến 2 tỉ đồng đều xuất hiện trong không gian do chính trang bán hàng điều hành: họ chọn bình luận nào được ghim, hình ảnh nào được chiếu, ai được lên tiếng. Khán giả nhìn thấy một đám đông đồng thuận nhưng không kiểm chứng được bất kỳ trường hợp nào trong đó. Đây là điểm khác căn bản so với đánh giá trên một nền tảng độc lập mà người bán không xóa được.',
          'Khoản nhỏ mở đường cho khoản lớn. Combo 399.000 đồng đủ rẻ để thử một lần cho vui, nhưng sau khi đã mua, đã được gọi tên là người trúng 2,5 tỉ đồng trước hàng loạt khán giả, việc rút lui trở nên khó hơn về tâm lý: bỏ cuộc lúc đó đồng nghĩa tự tay buông khoản tiền tỉ vừa được tuyên bố là của mình. Khoản 300 triệu đồng vì thế không được cảm nhận theo giá trị tuyệt đối, mà theo tỉ lệ so với 2,5 tỉ đồng — khoảng 12 phần trăm — nghe như một khoản phí hợp lý. Kẻ gian định giá giải thưởng càng cao, khoản phí đòi trước càng trông nhỏ.',
          'Phép kiểm tra quyết định: phí thật thì trừ vào tiền nhận. Nếu một đơn vị thật sự sắp chi cho bạn 2,5 tỉ đồng, mọi khoản phí xác minh, bảo đảm, thủ tục đều có thể khấu trừ trực tiếp vào số tiền chi trả, kèm biên bản rõ ràng. Yêu cầu bạn chuyển tiền từ tài khoản của mình sang tài khoản của họ trước, rồi hứa hoàn trả, không có lý do vận hành nào ngoài việc đưa tiền vào tay họ trước khi bạn kịp kiểm chứng. Chỉ cần một yêu cầu đóng tiền trước để nhận một khoản tiền lớn hơn, bạn có thể dừng giao dịch ngay tại đó, bất kể phiên livestream trông chuyên nghiệp đến đâu.',
        ],
      },
      {
        heading: 'Nếu bạn đang xem một livestream tương tự, hoặc thương hiệu của bạn bị mạo danh livestream',
        bullets: [
          'Dừng ở khoản mua nhỏ, không chuyển thêm bất kỳ khoản phí nào. Lưu lại đường dẫn livestream, tên trang, ảnh chụp màn hình phần định giá và cam kết thu mua, tin nhắn yêu cầu chuyển tiền, số tài khoản nhận tiền và số điện thoại liên hệ, rồi trình báo cơ quan công an gần nhất. Nếu đã chuyển tiền, liên hệ ngay ngân hàng qua kênh chính thức để đề nghị tra soát, hỗ trợ phong tỏa, vì khả năng thu hồi phụ thuộc vào tốc độ báo tin và tình trạng dòng tiền.',
          'Kiểm chứng độc lập trước khi tin giá trị được tuyên bố: một viên ngọc, viên đá hay vật phẩm được định giá hàng tỉ đồng trên livestream cần giấy giám định của đơn vị không liên quan tới người bán, và người mua thật sẽ không yêu cầu bạn đóng phí để được bán tài sản của chính mình.',
          'Với doanh nghiệp, cửa hàng có Fanpage bán hàng thật: ghim sẵn trên trang chính thức cam kết không thu phí nhận thưởng, không yêu cầu khách chuyển tiền vào tài khoản cá nhân, và chỉ công bố một số tài khoản nhận tiền duy nhất nếu có. Khi phát hiện trang giả mạo dùng tên, logo, video livestream của bạn để bán hàng, lưu toàn bộ bằng chứng gồm đường dẫn, thời gian phát, nội dung cam kết với khách, đồng thời đăng cảnh báo trên kênh chính thức và báo cáo giả mạo trên nền tảng, vì khách bị lừa thường tìm đến thương hiệu thật đầu tiên.',
          'Cảnh báo người thân, đặc biệt người ít kinh nghiệm mua hàng livestream, bằng đúng một câu dễ nhớ: trúng thưởng mà phải đóng tiền trước để nhận thì không phải trúng thưởng. Câu này áp dụng được cho cả khui ngọc trai, cắt đá, quay thưởng và thông báo trúng điện thoại.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Thông tin trên là một trình báo cụ thể được Phòng Cảnh sát hình sự Công an Quảng Ninh tiếp nhận và công bố để cảnh báo ngày 15/12/2026; tên trang bán hàng được nêu theo đơn trình báo, và nguồn tin không công bố kết quả điều tra hay kết luận cuối cùng về đối tượng. Không nên suy ra mọi phiên livestream bán ngọc trai, đá quý đều là lừa đảo. Điểm phân biệt nằm ở tổ hợp dấu hiệu: giá trị trúng thưởng bất thường do chính người bán tuyên bố, cam kết thu mua lại giá cao, bằng chứng trúng thưởng không kiểm chứng được, yêu cầu đóng một khoản tiền lớn trước và thúc giục liên tục.',
          'Crisis Shield không tổ chức quay thưởng, không thu phí nhận thưởng và không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Nếu Fanpage, thương hiệu của bạn bị giả mạo để livestream bán hàng, lừa khách chuyển tiền, chi phí đánh giá hồ sơ khiếu nại giả mạo được báo riêng qua tin nhắn sau khi xem tình trạng hiện tại, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['lua-trung-thuong-iphone-18-pro-max-nop-8979000-tien-thue-facebook-zalo', 'gia-mao-fanpage-khach-san-resort-5-sao-lua-dat-coc-booking', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ xử lý tài khoản giả mạo, nội dung bôi nhọ sai sự thật' },
  },


  {
    slug: 'zalo-gia-mao-ban-than-dung-kich-ban-goi-facebook-mat-100-trieu-nghe-an',
    kind: 'tin-tuc',
    publishedAt: '2026-12-20T19:55:00+07:00',
    sourceLabel: 'Trang Thông tin điện tử Công an tỉnh Nghệ An, bài cảnh báo của Phòng Cảnh sát hình sự về vụ mất 100 triệu đồng sau cuộc gọi với bạn thân, được báo chí đăng lại ngày 17/12/2026',
    sourceUrl: 'https://congan.nghean.gov.vn/thong-tin-chuyen-de/202612/nguoi-that-giong-that-van-sap-bay-canh-bao-thu-oan-lua-ao-ao-dien-cuoc-goi-d16686f/',
    title: 'Zalo giả mạo bạn thân dựng kịch bản gọi Facebook thật, mất 100 triệu đồng: công an Nghệ An cảnh báo lừa đảo không cần hack, không giả giọng',
    description: 'Phòng Cảnh sát hình sự Công an tỉnh Nghệ An tiếp nhận trình báo một phụ nữ mất 100 triệu đồng sau khi tài khoản Zalo giả mạo bạn thân dựng sẵn kịch bản: nhờ chị gọi Messenger cho chính người bạn thật để vay tiền gấp, tiền chuyển vào tài khoản chính chủ của chị rồi bị yêu cầu chuyển tiếp sang tài khoản khác. Không tài khoản nào bị hack, không giọng nói nào bị giả. Bài này ghi lại đúng diễn biến và khuyến cáo chính thức, tách riêng phân tích của Crisis Shield về ba câu hỏi phải kiểm chứng trước mọi khoản chuyển tiền qua trung gian.',
    excerpt: 'Gọi đúng người quen, nghe đúng giọng thật vẫn chưa đủ an toàn. Phải kiểm chứng cả mục đích giao dịch và nơi tiền cuối cùng đi đến.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/zalo-gia-mao-ban-than-dung-kich-ban-goi-facebook-mat-100-trieu-nghe-an.svg',
    keywords: ['zalo giả mạo bạn thân vay tiền lừa đảo', 'người thật giọng thật mất 100 triệu nghệ an', 'giả mạo tài khoản zalo nhắn tin vay tiền', 'chuyển tiền qua tài khoản trung gian lừa đảo', 'xác minh mục đích giao dịch vay tiền mạng xã hội'],
    tags: ['Lừa đảo', 'Giả mạo thương hiệu', 'Rò rỉ dữ liệu'],
    intro: [
      'Phòng Cảnh sát hình sự Công an tỉnh Nghệ An cho biết đã tiếp nhận trình báo của một phụ nữ về việc bị lừa 100 triệu đồng sau khi nhận tin nhắn từ một tài khoản Zalo mới lập, sử dụng tên và hình ảnh của người bạn thân lâu năm. Bài cảnh báo của cơ quan công an được báo chí đăng lại ngày 17/12/2026 với điểm nhấn xuyên suốt: trong vụ việc này, cả ba người liên quan đều là người thật, cuộc gọi diễn ra giữa hai tài khoản Facebook thật, và khoản tiền đầu tiên được chuyển vào tài khoản ngân hàng chính chủ.',
      'Đây là điểm khác căn bản so với thủ đoạn giả danh người thân nhắn tin vay tiền quen thuộc. Kẻ gian không chiếm quyền tài khoản của ai, không giả giọng, không dùng deepfake; chúng đứng ở giữa, dựng một câu chuyện khiến hai người quen tự liên lạc với nhau nhưng mỗi người hiểu cuộc trò chuyện theo một cách khác nhau. Bài viết dưới đây ghi lại đúng thông tin cơ quan công an công bố, rồi tách riêng phần phân tích của Crisis Shield: vì sao “gọi xác minh chính chủ” có thể vẫn thất bại, và ba câu hỏi cần trả lời trước khi chuyển bất kỳ khoản tiền nào qua một người trung gian.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức cơ quan công an công bố',
        bullets: [
          'Bước một — tài khoản giả tạo niềm tin: kẻ gian lập tài khoản Zalo dùng tên và hình ảnh của người bạn thân, gửi lời mời kết bạn và nhắn tin cho nạn nhân. Khi thấy tài khoản hiển thị “người lạ” và bị hỏi lại, chúng giải thích điện thoại của người bạn đang do chồng giữ, có việc riêng không muốn chồng biết nên phải dùng tài khoản khác, đồng thời dặn tuyệt đối không nhắn vào tài khoản Zalo cũ.',
          'Bước hai — nạn nhân bị đưa vào kịch bản: tài khoản giả nhờ nạn nhân gọi cho chính người bạn thật qua Facebook, giả vờ nói mình đang có việc gấp cần vay 100 triệu đồng, hứa sáng hôm sau trả đủ. Kẻ gian hướng dẫn cả nội dung cần nói, dặn phải “diễn thật sâu” và đề nghị người bạn bật loa ngoài để chồng cùng nghe, nhằm khiến việc chuyển tiền trông hợp lý, tránh bị người thân nghi ngờ.',
          'Bước ba — cuộc gọi thật, tiền thật: nạn nhân gọi Messenger cho tài khoản Facebook thật của bạn. Ở đầu dây bên kia, người bạn nghe đúng giọng nói quen thuộc, nhận cuộc gọi từ tài khoản thật nên tin bạn mình đang cần tiền và chuyển 100 triệu đồng vào tài khoản ngân hàng của nạn nhân.',
          'Bước cuối — tiền đi vòng sang kẻ gian: ngay khi nạn nhân báo đã nhận được tiền, tài khoản Zalo giả gửi một số tài khoản ngân hàng khác và yêu cầu chuyển toàn bộ số tiền vừa nhận vào đó. Nghĩ đây là tài khoản bí mật của bạn, nạn nhân chuyển đủ 100 triệu đồng; giao dịch xong, tài khoản giả chặn liên lạc.',
          'Kịch bản còn có phương án dự phòng: theo trình bày của nạn nhân, nếu người bạn nói không đủ 100 triệu đồng, nạn nhân được hướng dẫn trả lời theo hướng “còn bao nhiêu thì mượn tạm bấy nhiêu”, để cuộc gọi diễn ra tự nhiên và hạn chế khả năng phát hiện bất thường.',
        ],
      },
      {
        heading: 'Nhận định của cơ quan công an: vì sao gọi xác minh vẫn không đủ',
        bullets: [
          'Kẻ gian nghiên cứu thông tin trên Facebook, các mối quan hệ bạn bè, người thân; từ số điện thoại từng được đăng tải trên mạng, chúng tìm tài khoản Zalo rồi tiếp cận người quen của mục tiêu. Chúng không cần trực tiếp đóng giả người bạn trong các cuộc liên lạc quan trọng.',
          'Giọng nói là giọng thật, tài khoản Facebook là tài khoản thật, người nhận tiền ban đầu dùng tài khoản ngân hàng chính chủ. Vì vậy cách kiểm tra thông thường “gọi điện trực tiếp cho người quen để xác minh” có thể không đủ nếu chỉ xác minh danh tính mà không kiểm tra lại mục đích của giao dịch.',
          'Hai người trong cuộc gọi hiểu hai câu chuyện khác nhau: nạn nhân nghĩ mình đang giúp bạn vay tiền mà không để chồng biết; người bạn nghĩ nạn nhân đang thực sự gặp việc gấp và cần vay tiền. Kẻ gian “đạo diễn” để hai người tự liên lạc, tự tin nhau và tự đưa tiền vào tay chúng.',
          'Khác với giả danh người thân thông thường, thủ đoạn này không nhất thiết phải chiếm quyền tài khoản, giả giọng hay trực tiếp yêu cầu nạn nhân chuyển tiền ngay từ đầu. Chúng khai thác mối quan hệ quen biết, dựng câu chuyện giả rồi điều khiển dòng tiền qua một tài khoản trung gian — mà tài khoản nhận tiền đầu tiên lại chính là của người bị lợi dụng, khiến giao dịch ban đầu trông hoàn toàn hợp lệ.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức từ vụ việc',
        bullets: [
          'Khi nhận tin nhắn nhờ vay tiền, chuyển tiền hoặc đề nghị giao dịch bất thường, cần xác minh đồng thời người liên hệ và mục đích giao dịch. Gọi trực tiếp cho người quen là cần thiết, nhưng chỉ nghe giọng nói hoặc thực hiện một cuộc gọi vẫn chưa đủ để khẳng định giao dịch an toàn.',
          'Cảnh giác với các câu chuyện có yếu tố “giữ bí mật với chồng/vợ”, “không muốn người thân biết”, “đang có việc gấp”, “vay vòng qua tài khoản khác”, hoặc yêu cầu đóng vai, nói nội dung không đúng sự thật để người thứ ba tin tưởng.',
          'Khi xuất hiện các dấu hiệu trên: chậm lại, không chuyển tiền ngay, xác minh qua một kênh độc lập khác hoặc trực tiếp gặp người liên quan nếu có thể. Không mặc định rằng “đã gọi được cho chính chủ thì chắc chắn không lừa đảo”.',
          'Trước mọi giao dịch tài chính bất thường, giữ bình tĩnh, không để sự thân thiết hay tâm lý “giúp bạn lúc khó khăn” thúc đẩy quyết định quá nhanh.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: ba câu hỏi trước khi chuyển tiền qua trung gian',
        bullets: [
          'Câu hỏi một — yêu cầu gốc đến từ đâu? Trong vụ việc này, mọi chỉ đạo đều xuất phát từ một tài khoản Zalo mới hiển thị “người lạ”, còn cuộc gọi Facebook thật chỉ là một mắt xích được dựng sẵn. Nguyên tắc rút ra: kênh nào đưa ra yêu cầu tiền thì phải kiểm chứng chính kênh đó qua đường độc lập — nhắn vào tài khoản cũ, gọi số điện thoại đã lưu từ trước — chứ không kiểm chứng bằng một cuộc gọi do chính tài khoản lạ sắp xếp. Lời dặn “đừng nhắn vào tài khoản cũ” tự nó là dấu hiệu phải dừng lại, vì nó cắt đúng kênh kiểm chứng độc lập nhất.',
          'Câu hỏi hai — tiền cuối cùng đi đến đâu? Khoản chuyển đầu tiên vào tài khoản chính chủ khiến cả hai người đều yên tâm, nhưng thiệt hại chỉ xảy ra ở khoản chuyển tiếp sang tài khoản lạ. Quy tắc an toàn là không bao giờ chuyển tiếp tiền vừa nhận hộ người khác sang một tài khoản thứ ba theo chỉ đạo qua tin nhắn, dù lý do là “tài khoản bí mật”, “trả nợ giúp” hay “hoàn tiền sai cú pháp”. Nếu người quen thật sự cần tiền, tiền phải đi thẳng đến tài khoản mang tên chính người đó và dừng ở đó.',
          'Câu hỏi ba — vì sao phải bí mật và đóng vai? Yêu cầu giữ bí mật với vợ/chồng, nói một câu chuyện không đúng sự thật trong cuộc gọi, bật loa ngoài để tạo vỏ bọc hợp lý — cả ba đều là công cụ cách ly nạn nhân khỏi người có thể phản biện. Một giao dịch vay mượn bình thường không cần bạn phải diễn. Chỉ cần một trong ba yếu tố này xuất hiện cùng yêu cầu tiền, hãy coi đó là điều kiện dừng giao dịch để kiểm chứng, bất kể giọng nói trong cuộc gọi quen thuộc đến đâu.',
          'Với doanh nghiệp, Fanpage và đội ngũ bán hàng, kịch bản tương tự có thể đổi vai: tài khoản giả mạo sếp, kế toán hoặc đối tác nhắn nhân viên gọi xác nhận với một người thật khác, rồi đổi tài khoản nhận tiền ở bước cuối. Cách phòng thủ là quy trình cố định ngoài luồng chat: mọi thay đổi tài khoản nhận tiền, khoản chi bất thường phải được xác nhận qua số điện thoại hoặc kênh nội bộ đã biết từ trước, và người thực hiện chuyển tiền không đồng thời là người duy nhất phê duyệt. Đồng thời, hạn chế công khai số điện thoại cá nhân và sơ đồ quan hệ trên Facebook, vì đó chính là nguyên liệu cơ quan công an nêu trong vụ việc này để kẻ gian chọn mục tiêu và dựng câu chuyện.',
        ],
      },
      {
        heading: 'Nếu bạn đang ở trong một kịch bản tương tự hoặc đã chuyển tiền',
        bullets: [
          'Dừng mọi khoản chuyển tiếp, kể cả khi tài khoản lạ thúc giục việc gấp hay nói khoản trước chưa đủ, sai nội dung. Liên hệ ngay người quen qua tài khoản, số điện thoại cũ để đối chiếu toàn bộ câu chuyện — ai thực sự yêu cầu, tiền đang ở đâu, tài khoản đích thuộc về ai.',
          'Nếu đã chuyển tiền: liên hệ ngân hàng ngay qua kênh chính thức để đề nghị tra soát, hỗ trợ phong tỏa khoản đã chuyển, đồng thời lưu giữ ảnh chụp tin nhắn, thông tin tài khoản Zalo giả, số tài khoản nhận tiền, biên lai giao dịch và trình báo cơ quan công an gần nhất. Việc thu hồi phụ thuộc vào tốc độ báo tin và tình trạng dòng tiền, không có cam kết chắc chắn lấy lại được.',
          'Báo cáo tài khoản giả mạo trên nền tảng đúng hạng mục giả mạo người khác, đồng thời cảnh báo người thân, bạn bè chung qua kênh quen thuộc rằng tên và hình ảnh của bạn đang bị dùng để dựng kịch bản vay tiền — vì mục tiêu tiếp theo thường nằm trong chính vòng quan hệ đó.',
          'Rà soát lại thông tin công khai trên Facebook, Zalo: số điện thoại, danh sách bạn bè, ảnh gia đình và các mối quan hệ dễ bị ghép thành kịch bản. Thu hẹp đối tượng xem các thông tin này không loại bỏ hoàn toàn rủi ro, nhưng làm kẻ gian khó dựng câu chuyện khớp với đời sống thật của bạn hơn.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Thông tin trên là một vụ việc cụ thể do Phòng Cảnh sát hình sự Công an tỉnh Nghệ An tiếp nhận trình báo và công bố để cảnh báo; bài viết của cơ quan công an không công bố kết quả điều tra, danh tính đối tượng hay việc thu hồi 100 triệu đồng. Không nên suy ra mọi tài khoản mới lập mang tên người quen đều là lừa đảo — điểm phân biệt nằm ở tổ hợp dấu hiệu: cấm liên lạc kênh cũ, yêu cầu giữ bí mật, đóng vai trong cuộc gọi và chuyển tiền vòng qua tài khoản thứ ba.',
          'Crisis Shield không cho vay tiền, không nhận chuyển tiền hộ và không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Nếu tên, hình ảnh cá nhân hoặc thương hiệu của bạn bị giả mạo trên Facebook, Zalo, TikTok để lừa người quen, khách hàng, chi phí đánh giá hồ sơ khiếu nại giả mạo được báo riêng qua tin nhắn sau khi xem tình trạng hiện tại, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['facebook-bi-hack-nhan-tin-vay-tien-ban-be', 'dang-anh-cccd-ve-may-bay-lich-trinh-facebook-zalo-lo-thong-tin-ca-nhan', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ xử lý tài khoản giả mạo, nội dung bôi nhọ sai sự thật' },
  },


  {
    slug: 'lua-trung-thuong-iphone-18-pro-max-nop-8979000-tien-thue-facebook-zalo',
    kind: 'tin-tuc',
    publishedAt: '2026-12-20T14:55:00+07:00',
    sourceLabel: 'Báo Dân trí dẫn cảnh báo của Công an TP Hà Nội ngày 18/12/2026 về thủ đoạn mạo danh chương trình trúng thưởng iPhone 18 Pro Max',
    sourceUrl: 'https://dantri.com.vn/phap-luat/chieu-lua-yeu-cau-dong-gan-9-trieu-dong-tien-thue-de-nhan-iphone-18-pro-max-20261218134047240.htm',
    title: 'Tin nhắn trúng thưởng iPhone 18 Pro Max, nộp 8.979.000 đồng tiền thuế: Công an Hà Nội cảnh báo bẫy qua Facebook, Zalo',
    description: 'Ngày 18/12/2026, Công an TP Hà Nội cảnh báo thủ đoạn mạo danh chương trình trúng thưởng: gửi tin nhắn qua điện thoại, Facebook, Zalo thông báo trúng iPhone 18 Pro Max 256G trị giá 45.500.000 đồng, yêu cầu thanh toán 8.979.000 đồng tiền thuế để nhận máy sớm, hoặc bấm đường link chuyển một khoản phí nhỏ làm thủ tục nhận quà. Bài này ghi lại đúng cảnh báo chính thức và nguyên tắc “4 không”, tách riêng phân tích của Crisis Shield về cách kiểm chứng một chương trình trúng thưởng thật và việc doanh nghiệp cần làm khi thương hiệu bị mạo danh tặng quà.',
    excerpt: 'Đơn vị tổ chức thật không bao giờ đòi mã OTP, mật khẩu hay tiền chuyển trước để trao thưởng. Khoản “thuế” phải nộp ngay hôm nay chính là dấu hiệu phải dừng lại.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/lua-trung-thuong-iphone-18-pro-max-nop-8979000-tien-thue-facebook-zalo.svg',
    keywords: ['lừa trúng thưởng iphone 18 pro max facebook zalo', 'nộp tiền thuế nhận thưởng lừa đảo', 'tin nhắn trúng thưởng yêu cầu chuyển tiền', 'mạo danh chương trình trúng thưởng công an hà nội', 'phí nhận thưởng lừa đảo'],
    tags: ['Lừa đảo', 'Giả mạo thương hiệu', 'Bị hack'],
    intro: [
      'Ngày 18/12/2026, Công an TP Hà Nội cảnh báo thủ đoạn lừa đảo mạo danh chương trình trúng thưởng nhằm chiếm đoạt tài sản, xuất hiện trên địa bàn thời gian gần đây. Kênh tiếp cận được nêu cụ thể: tin nhắn, thông báo qua điện thoại, Facebook và Zalo — tức là nạn nhân không cần bấm vào quảng cáo nào, thông báo “trúng thưởng” tự tìm đến hộp thư của họ.',
      'Cảnh báo không công bố số nạn nhân, số tiền thiệt hại hay tên chương trình, thương hiệu cụ thể bị mạo danh; đây là khuyến cáo phòng ngừa dựa trên phương thức thủ đoạn đã ghi nhận. Bài viết dưới đây ghi lại đúng nội dung cảnh báo, rồi tách riêng phần phân tích của Crisis Shield: vì sao con số “tiền thuế” được tính lẻ đến từng nghìn đồng, cách kiểm chứng độc lập một giải thưởng, và doanh nghiệp tổ chức khuyến mãi thật cần chuẩn bị gì khi tên mình bị dùng làm mồi tặng quà giả.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức trong cảnh báo ngày 18/12/2026',
        bullets: [
          'Kịch bản thứ nhất — nộp thuế nhận máy: tin nhắn có nội dung “Chúc mừng bạn đã trúng thưởng 1 chiếc iPhone 18 Pro Max 256G Xanh Băng Thanh trị giá 45.500.000 đồng. Xin vui lòng thanh toán 8.979.000 đồng tiền thuế để nhận được máy sớm trong ngày mai!”',
          'Kịch bản thứ hai — phí nhỏ qua đường link: sau khi thông báo trúng thưởng iPhone 18 Pro Max, các đối tượng yêu cầu người dân bấm vào đường link và chuyển một khoản phí nhỏ để làm thủ tục nhận quà.',
          'Mục đích thật theo cơ quan công an: dụ dỗ người dân cung cấp thông tin cá nhân, tài khoản ngân hàng, mã OTP hoặc chuyển tiền dưới danh nghĩa “phí nhận thưởng”, “phí vận chuyển”, “thuế”. Sau khi nạn nhân làm theo hướng dẫn, các đối tượng chiếm đoạt tiền trong tài khoản hoặc tiếp tục yêu cầu chuyển thêm nhiều khoản khác.',
          'Điểm chốt của cảnh báo: khi người dân thực sự trúng thưởng, đơn vị tổ chức sự kiện không bao giờ yêu cầu người trúng thưởng cung cấp mã OTP, mật khẩu hay chuyển tiền trước.',
        ],
      },
      {
        heading: 'Nguyên tắc “4 không” Công an Hà Nội khuyến cáo',
        bullets: [
          'Không tin ngay các thông báo trúng thưởng từ nguồn không rõ ràng.',
          'Không bấm vào đường link lạ được gửi qua tin nhắn, Facebook, Zalo.',
          'Không cung cấp căn cước công dân, thông tin tài khoản ngân hàng, tên đăng nhập, mật khẩu, mã OTP cho bất kỳ ai.',
          'Không chuyển tiền với bất kỳ lý do gì để nhận thưởng khi chưa xác minh rõ chương trình, đơn vị tổ chức và tính hợp pháp của yêu cầu.',
          'Khi phát hiện dấu hiệu nghi vấn: lưu giữ số điện thoại, tài khoản mạng xã hội, nội dung tin nhắn, đường link và hình ảnh giao dịch liên quan để phục vụ xác minh, xử lý. Nếu nghi ngờ bị lừa đảo hoặc đã lỡ chuyển tiền: nhanh chóng liên hệ ngân hàng để được hỗ trợ khóa, phong tỏa giao dịch, đồng thời trình báo cơ quan công an gần nhất.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: vì sao con số 8.979.000 đồng lại đáng tin trong mắt nạn nhân',
        bullets: [
          'Số tiền lẻ đến từng nghìn là một thủ thuật tạo cảm giác “đã được tính toán theo quy định”: 8.979.000 đồng nghe như kết quả của một phép tính thuế trên giá trị 45.500.000 đồng, trong khi một con số tròn như 9.000.000 đồng dễ bị nhận ra là bịa. Kèm theo đó là hạn chót mềm “nhận được máy sớm trong ngày mai” — đủ gấp để nạn nhân không kịp hỏi lại người thân hay kiểm chứng với đơn vị tổ chức, nhưng không gấp đến mức phi lý.',
          'Kịch bản “phí nhỏ qua đường link” nguy hiểm theo cách khác: khoản phí đầu tiên nhỏ khiến nạn nhân ít cảnh giác, nhưng đường link mới là phần chính — trang đích có thể yêu cầu đăng nhập Facebook, Zalo hoặc thông tin ngân hàng, mã OTP. Khi đó thiệt hại không dừng ở khoản phí nhỏ mà mở sang chiếm quyền tài khoản và rút tiền, đúng như cảnh báo mô tả việc tiếp tục yêu cầu chuyển thêm nhiều khoản khác.',
          'Cách kiểm chứng độc lập chỉ cần một bước: tự tìm kênh chính thức của đơn vị được cho là tổ chức chương trình — website, Fanpage có dấu xác minh, số điện thoại công bố công khai — rồi hỏi trực tiếp chương trình có tồn tại không, danh sách trúng thưởng công bố ở đâu. Không dùng số điện thoại, đường link trong chính tin nhắn trúng thưởng để kiểm chứng, vì đó là kênh của người gửi. Một chương trình thật luôn công bố thể lệ, thời gian quay thưởng và danh sách người trúng trên kênh chính thức của họ.',
          'Với doanh nghiệp hay tổ chức khuyến mãi, tặng quà thật: mùa cuối năm là lúc tên thương hiệu dễ bị mạo danh nhất, vì khách hàng quen với việc nhận thông báo trúng thưởng. Doanh nghiệp nên ghim sẵn thông báo trên Fanpage và website chính thức nêu rõ: chương trình đang chạy, kênh công bố kết quả duy nhất, và cam kết không bao giờ yêu cầu khách chuyển tiền, cung cấp mã OTP để nhận thưởng. Khi xuất hiện tin nhắn, Fanpage mạo danh, bộ chứng cứ gồm ảnh chụp tin nhắn, đường link, số điện thoại, tài khoản nhận tiền và giấy tờ quyền đối với tên, logo thương hiệu giúp hồ sơ báo cáo giả mạo trên nền tảng đi đúng hạng mục.',
        ],
      },
      {
        heading: 'Nếu bạn đã bấm link, cung cấp thông tin hoặc chuyển tiền',
        bullets: [
          'Dừng mọi khoản chuyển thêm, kể cả khi đối tượng nói khoản trước sai cú pháp, cần đóng thêm phí để hoàn tiền hay kích hoạt nhận thưởng.',
          'Liên hệ ngân hàng ngay qua kênh chính thức để đề nghị khóa, phong tỏa giao dịch và tra soát khoản đã chuyển; đồng thời đổi mật khẩu ngân hàng điện tử nếu đã cung cấp thông tin đăng nhập hay mã OTP.',
          'Nếu đã nhập mật khẩu Facebook, Zalo vào trang lạ: đăng nhập lại qua ứng dụng chính thức, đổi mật khẩu, bật xác thực hai yếu tố, đăng xuất khỏi thiết bị lạ và cảnh báo người thân về khả năng tài khoản bị dùng để nhắn tin vay tiền.',
          'Lưu giữ số điện thoại, tài khoản mạng xã hội, nội dung tin nhắn, đường link, hình ảnh giao dịch và trình báo cơ quan công an gần nhất; báo cáo tài khoản, Fanpage mạo danh trên nền tảng đúng hạng mục giả mạo, lừa đảo.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo ngày 18/12/2026 là khuyến cáo phòng ngừa của Công an TP Hà Nội, không công bố số nạn nhân và không khẳng định mọi chương trình trúng thưởng trên Facebook, Zalo đều là lừa đảo. Nhiều doanh nghiệp tổ chức khuyến mãi hợp lệ; điểm phân biệt nằm ở yêu cầu chuyển tiền, cung cấp mã OTP, mật khẩu trước khi nhận thưởng — điều cảnh báo khẳng định đơn vị tổ chức thật không bao giờ làm — và ở khả năng kiểm chứng chương trình qua kênh chính thức do bạn tự tìm.',
          'Crisis Shield không tổ chức trúng thưởng, không giữ giải thưởng và không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Nếu doanh nghiệp của bạn bị mạo danh chương trình tặng quà, trúng thưởng trên mạng xã hội, chi phí đánh giá hồ sơ khiếu nại giả mạo thương hiệu được báo riêng qua tin nhắn sau khi xem tình trạng hiện tại, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['gia-mao-fanpage-dai-ly-ve-may-bay-tau-xe-dip-tet-lua-chuyen-tien-giu-cho', 'gia-mao-fanpage-khach-san-resort-5-sao-lua-dat-coc-booking', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ xử lý tài khoản giả mạo, nội dung bôi nhọ sai sự thật' },
  },


  {
    slug: 'gia-mao-fanpage-dai-ly-ve-may-bay-tau-xe-dip-tet-lua-chuyen-tien-giu-cho',
    kind: 'tin-tuc',
    publishedAt: '2026-12-20T09:55:00+07:00',
    sourceLabel: 'Báo Công An Đà Nẵng, cảnh báo thủ đoạn giả mạo đại lý bán vé máy bay, vé tàu, vé xe khách dịp Tết, đăng ngày 17/12/2026',
    sourceUrl: 'https://cadn.com.vn/print/canh-bao-thu-doan-gia-mao-dai-ly-ban-ve-may-bay-ve-tau-ve-xe-khach-dip-tet-de-lua-dao-chiem-doat-tai-san-post362551.html',
    title: 'Giả mạo Fanpage đại lý vé máy bay, tàu, xe dịp Tết: báo công an cảnh báo bẫy chuyển tiền giữ chỗ, mã đặt chỗ giả',
    description: 'Ngày 17/12/2026, Báo Công An Đà Nẵng đăng cảnh báo về thủ đoạn giả mạo đại lý, nhân viên bán vé máy bay, vé tàu, vé xe khách dịp Tết Nguyên đán: lập Fanpage, hội nhóm, website giống hãng và nhà xe uy tín, báo còn chỗ giá ưu đãi, yêu cầu chuyển tiền đặt cọc hoặc thanh toán toàn bộ, rồi gửi ảnh vé, mã đặt chỗ giả để kéo dài thời gian trước khi chặn liên lạc. Bài này ghi lại đúng cảnh báo chính thức, tách riêng phân tích của Crisis Shield cho người mua vé và cho doanh nghiệp vận tải, đại lý bị giả mạo thương hiệu.',
    excerpt: 'Ảnh vé và mã đặt chỗ người bán gửi cho bạn không chứng minh vé có thật. Chỉ khi hãng bay, đường sắt hoặc nhà xe xác nhận trực tiếp mã đó, vé mới đáng để chuyển tiền.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/gia-mao-fanpage-dai-ly-ve-may-bay-tau-xe-dip-tet-lua-chuyen-tien-giu-cho.svg',
    keywords: ['giả mạo fanpage đại lý vé máy bay tết', 'lừa đảo bán vé tàu xe dịp tết facebook', 'mã đặt chỗ giả chuyển tiền giữ chỗ', 'fanpage bán vé giả mạo hãng hàng không', 'mua vé tết bị lừa facebook'],
    tags: ['Lừa đảo', 'Giả mạo thương hiệu', 'Fanpage'],
    intro: [
      'Ngày 17/12/2026, Báo Công An Đà Nẵng đăng bài cảnh báo thủ đoạn giả mạo đại lý bán vé máy bay, vé tàu, vé xe khách dịp Tết để lừa đảo chiếm đoạt tài sản. Bối cảnh được nêu rõ: dịp Tết Nguyên đán, nhu cầu đi lại, về quê và du lịch tăng cao, nhiều người tìm mua vé trên không gian mạng, và các đối tượng lợi dụng tâm lý muốn nhanh chóng có vé, nhất là khi phương tiện vận tải khan hiếm chỗ.',
      'Cảnh báo này không công bố số vụ việc, số nạn nhân hay số tiền thiệt hại cụ thể; đây là khuyến cáo phòng ngừa dựa trên phương thức thủ đoạn đã ghi nhận, không phải thông báo kết quả điều tra một vụ án. Bài viết dưới đây ghi lại đúng nội dung cảnh báo, rồi tách riêng phần phân tích của Crisis Shield: cách tự kiểm chứng trước khi chuyển tiền, và việc doanh nghiệp vận tải, đại lý thật cần làm khi thương hiệu của mình bị lập Fanpage giả mạo đúng mùa cao điểm.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức trong cảnh báo ngày 17/12/2026',
        bullets: [
          'Lập kênh giả giống thật: các đối tượng tạo tài khoản mạng xã hội, Fanpage, hội nhóm hoặc website giả mạo đại lý, nhà xe, hãng hàng không, đơn vị vận tải có uy tín; dùng tên gọi, hình ảnh, logo và thông tin quảng cáo tương tự đơn vị chính thống để tạo lòng tin. Một số còn đăng ảnh vé, lịch trình, bảng giá, thông tin chuyến đi và phản hồi khách hàng giả để tăng độ tin cậy.',
          'Báo còn chỗ, giá ưu đãi, thúc chuyển tiền: khi có người hỏi mua, đối tượng tư vấn nhiệt tình, thông báo còn nhiều chỗ, có thể giữ chỗ hoặc xuất vé nhanh với giá ưu đãi, rồi yêu cầu chuyển tiền đặt cọc, thanh toán toàn bộ tiền vé hoặc chuyển thêm các khoản phí với lý do xác nhận thông tin, hoàn tất thủ tục xuất vé.',
          'Gửi vé giả để câu giờ: sau khi nhận tiền, đối tượng có thể gửi hình ảnh vé, mã đặt chỗ giả hoặc thông báo giao dịch đang được xử lý nhằm kéo dài thời gian và tiếp tục yêu cầu chuyển thêm tiền. Khi bị yêu cầu cung cấp vé hợp lệ hoặc xác nhận với đơn vị vận tải, chúng chặn liên lạc, xóa tài khoản, gỡ Fanpage, website hoặc thay đổi phương thức liên hệ.',
          'Thiệt hại kép: người dân không chỉ mất tiền mà còn có nguy cơ lỡ chuyến, ảnh hưởng kế hoạch về quê, sum họp gia đình dịp Tết — tức là thiệt hại phát hiện muộn, đúng lúc vé thay thế gần như không còn hoặc giá rất cao.',
        ],
      },
      {
        heading: 'Dấu hiệu nghi vấn cảnh báo nêu tên cụ thể',
        bullets: [
          'Fanpage, tài khoản hoặc website bán vé có tên gọi, hình ảnh giống đơn vị vận tải chính thức nhưng không có thông tin xác thực rõ ràng; mới thành lập, ít hoạt động hoặc có dấu hiệu thay đổi tên, địa chỉ liên hệ.',
          'Quảng cáo vé giá rẻ bất thường, cam kết chắc chắn có vé vào thời điểm cao điểm, thúc giục chuyển tiền nhanh để giữ chỗ.',
          'Yêu cầu chuyển tiền vào tài khoản cá nhân không trùng khớp với thông tin của đơn vị bán vé.',
          'Cung cấp mã đặt chỗ, hình ảnh vé nhưng không thể xác nhận trực tiếp với hãng hoặc nhà xe.',
          'Sau khi nhận tiền, viện nhiều lý do yêu cầu chuyển thêm phí hoặc né tránh cung cấp thông tin xác nhận vé.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức của cơ quan chức năng',
        bullets: [
          'Chỉ đặt vé qua website, ứng dụng, phòng vé chính thức của hãng hàng không, đường sắt, nhà xe hoặc các đại lý được xác nhận, có uy tín; không đặt mua qua tài khoản, Fanpage, hội nhóm không rõ nguồn gốc.',
          'Kiểm tra kỹ thông tin người bán, địa chỉ, số điện thoại, lịch sử hoạt động và thông tin tài khoản nhận tiền; không chuyển tiền chỉ dựa trên hình ảnh quảng cáo, lời cam kết hoặc mã đặt chỗ do người bán cung cấp.',
          'Chủ động liên hệ trực tiếp với hãng hàng không, đơn vị đường sắt hoặc nhà xe để kiểm tra tình trạng vé, mã đặt chỗ trước khi thanh toán; ưu tiên phương thức thanh toán có chứng từ, thông tin giao dịch rõ ràng.',
          'Không cung cấp mã OTP, mật khẩu ngân hàng, thông tin thẻ hoặc truy cập đường link lạ theo hướng dẫn của người bán.',
          'Khi phát hiện dấu hiệu bị lừa đảo: nhanh chóng liên hệ ngân hàng đề nghị hỗ trợ xử lý giao dịch, lưu giữ tin nhắn, đường link, thông tin tài khoản nhận tiền, chứng từ chuyển khoản và trình báo cơ quan công an nơi gần nhất.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: mã đặt chỗ chỉ có giá trị khi hãng xác nhận được',
        bullets: [
          'Điểm yếu tâm lý của thủ đoạn này nằm ở thứ tự kiểm chứng bị đảo ngược: người mua thường chuyển tiền trước, nhận ảnh vé và mã đặt chỗ sau, rồi yên tâm vì đã có “bằng chứng”. Nhưng ảnh vé và mã do chính người bán gửi thì người bán giả nào cũng tạo được. Thứ tự đúng là ngược lại: lấy mã đặt chỗ, tự liên hệ hãng hoặc nhà xe qua số điện thoại, website chính thức do bạn tự tìm — không dùng số người bán đưa — xác nhận mã đó có thật, đúng tên hành khách, đúng chuyến, rồi mới thanh toán phần còn lại.',
          'Tên chủ tài khoản nhận tiền là một phép thử rẻ và nhanh: đại lý, nhà xe thật thu tiền qua tài khoản doanh nghiệp hoặc cổng thanh toán mang tên đơn vị. Yêu cầu chuyển vào tài khoản cá nhân không trùng tên đơn vị bán vé, kèm thúc giục giữ chỗ trong vài phút, là tổ hợp dấu hiệu cảnh báo ngày 17/12/2026 đã nêu — gặp tổ hợp này thì dừng, dù giá rẻ đến đâu.',
          'Với doanh nghiệp vận tải, đại lý vé thật: mùa Tết là mùa thương hiệu của bạn bị giả mạo nhiều nhất, vì nhu cầu tìm vé tăng vọt và khách ít thời gian kiểm chứng. Việc cần làm trước cao điểm gồm ghim bài thông báo kênh bán vé chính thức duy nhất kèm số điện thoại, số tài khoản nhận tiền của công ty; rà soát Fanpage, hội nhóm trùng tên, trùng logo; và chuẩn bị sẵn hồ sơ khiếu nại giả mạo thương hiệu gồm giấy phép, bằng chứng quyền sở hữu nhãn hiệu, đường link trang giả, ảnh chụp quảng cáo và thông tin tài khoản nhận tiền của đối tượng, để gửi báo cáo đúng hạng mục giả mạo thay vì một báo cáo ngắn không chứng cứ.',
          'Khách bị lừa bởi Fanpage giả mạo thường quay lại trách thương hiệu thật, và ảnh chụp tin nhắn chuyển tiền lan truyền trên mạng xã hội có thể thành khủng hoảng uy tín đúng mùa bán hàng quan trọng nhất. Doanh nghiệp vì vậy nên có sẵn mẫu thông báo cảnh báo và đầu mối tiếp nhận phản ánh, vừa giúp khách trình báo, vừa giữ bằng chứng cho hồ sơ khiếu nại nền tảng.',
        ],
      },
      {
        heading: 'Nếu bạn đã chuyển tiền cho Fanpage bán vé nghi giả mạo',
        bullets: [
          'Dừng mọi khoản chuyển thêm theo lý do xác nhận thông tin, hoàn tất xuất vé hay giữ chỗ; gọi trực tiếp hãng, nhà xe qua kênh chính thức để kiểm tra mã đặt chỗ bạn đã nhận.',
          'Liên hệ ngân hàng ngay để đề nghị hỗ trợ xử lý, tra soát giao dịch; đồng thời lưu toàn bộ tin nhắn, đường link Fanpage, số điện thoại, thông tin tài khoản nhận tiền và chứng từ chuyển khoản.',
          'Trình báo cơ quan công an nơi gần nhất kèm bộ chứng cứ trên, và báo cáo Fanpage, tài khoản giả mạo trên nền tảng đúng hạng mục giả mạo, lừa đảo.',
          'Chủ động đặt lại vé qua kênh chính thức sớm nhất có thể, vì thiệt hại thứ hai — lỡ chuyến về quê — thường không chờ được kết quả xử lý vụ việc.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo ngày 17/12/2026 là khuyến cáo phòng ngừa: không công bố số vụ, số nạn nhân, và không khẳng định mọi Fanpage bán vé trên mạng xã hội đều là giả mạo. Nhiều đại lý thật bán vé qua Fanpage hợp lệ; điểm phân biệt nằm ở khả năng xác nhận độc lập — kênh chính thức của hãng xác nhận được mã đặt chỗ, tài khoản nhận tiền trùng tên đơn vị, thông tin người bán kiểm chứng được.',
          'Crisis Shield không bán vé, không giữ chỗ và không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Nếu doanh nghiệp của bạn bị giả mạo Fanpage bán vé, bán hàng mùa cao điểm, chi phí đánh giá hồ sơ khiếu nại giả mạo thương hiệu được báo riêng qua tin nhắn sau khi xem tình trạng hiện tại, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['gia-mao-fanpage-khach-san-resort-5-sao-lua-dat-coc-booking', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'eu-ket-luan-so-bo-meta-chua-ngan-du-quang-cao-lua-dao-facebook-instagram'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ xử lý tài khoản giả mạo, nội dung bôi nhọ sai sự thật' },
  },


  {
    slug: 'tai-khoan-ban-hang-facebook-bi-dinh-chi-180-ngay-giu-don-hang-khach-hang',
    kind: 'huong-dan',
    publishedAt: '2026-12-20T09:45:00+07:00',
    title: 'Tài khoản bán hàng trên Facebook bị đình chỉ 180 ngày: giữ đơn hàng và khách hàng trong lúc kháng nghị thế nào?',
    description: 'Người bán hàng bằng trang cá nhân, nhóm hoặc livestream bị đình chỉ 180 ngày sẽ mất kênh chốt đơn, tin nhắn khách và lịch sử giao dịch cùng lúc. Bài này hướng dẫn thứ tự việc cần làm trong 24 giờ đầu: rà soát đơn đang chờ, thông báo kênh liên lạc chính thức, chống giả mạo nhận cọc, sao lưu dữ liệu khách và kháng nghị đúng kênh.',
    excerpt: 'Mất tài khoản bán hàng không chỉ là mất một tài khoản: đó là mất hộp thư đơn hàng, danh sách khách và uy tín tích lũy. Việc cần làm ngay là giữ khách bằng kênh thật, không phải lập nick mới bán tiếp.',
    category: 'Đình chỉ / khóa tài khoản',
    readTime: '7 phút',
    image: '/article-images/tai-khoan-ban-hang-facebook-bi-dinh-chi-180-ngay-giu-don-hang-khach-hang.svg',
    keywords: ['tài khoản bán hàng facebook bị đình chỉ 180 ngày', 'bán hàng facebook bị khóa mất đơn hàng', 'facebook bị đình chỉ khách không liên lạc được', 'giữ khách hàng khi facebook bị khóa'],
    tags: ['Đình chỉ 180 ngày', 'Bán hàng online', 'Fanpage / BM'],
    intro: [
      'Với người bán hàng bằng trang cá nhân, nhóm mua bán hoặc livestream, thông báo đình chỉ 180 ngày không chỉ khóa một tài khoản: nó cắt luôn kênh chốt đơn, hộp thư chứa địa chỉ giao hàng, lịch sử chuyển khoản, danh sách khách quen và cả những bài đăng, bình luận đã xây uy tín nhiều năm. Nhiều người vì hoảng mà lập ngay tài khoản mới, đăng bán tiếp và nhắn tin cho khách cũ — rồi tài khoản mới bị khóa xác minh, khách thì không biết đâu là người bán thật, đâu là kẻ giả mạo.',
      'Bài này sắp xếp lại thứ tự xử lý đúng: rà soát và cứu các đơn hàng đang dở bằng kênh liên lạc bạn đã có, thông báo rõ kênh chính thức tạm thời để khách không bị lừa chuyển cọc, sao lưu dữ liệu kinh doanh ra ngoài Facebook, và song song kháng nghị tài khoản chính trong hạn 180 ngày qua kênh chính thức của Meta.',
    ],
    sections: [
      {
        heading: '24 giờ đầu: rà soát đơn hàng và nghĩa vụ đang dở',
        bullets: [
          'Liệt kê mọi đơn đang chờ: khách đã chuyển khoản chưa nhận hàng, đơn COD đang giao, khách đã đặt cọc, lịch livestream hoặc hẹn giao đã hứa. Ưu tiên những đơn có tiền của khách đang nằm ở phía bạn, vì đó là nơi uy tín và tranh chấp phát sinh nhanh nhất.',
          'Tìm lại thông tin khách từ các nguồn bạn còn giữ hợp lệ: sổ đơn hàng, ứng dụng giao hàng, sao kê ngân hàng, tin nhắn Zalo, email, ảnh chụp màn hình chốt đơn. Đừng chờ lấy lại Facebook mới xử lý đơn, vì thời gian kháng nghị không ai cam kết được.',
          'Chủ động liên lạc với từng khách có đơn dở qua số điện thoại hoặc Zalo bạn đã có từ giao dịch thật: nói rõ tài khoản Facebook đang bị đình chỉ và đang kháng nghị, đơn của khách ở trạng thái nào, bạn sẽ giao tiếp, hoàn tiền hay chờ theo lựa chọn của khách. Một tin nhắn chủ động giữ được khách; sự im lặng khiến khách nghĩ bạn đã biến mất.',
          'Tạm dừng nhận đơn mới qua kênh không kiểm soát được và ghi lại toàn bộ dòng thời gian: ngày bị đình chỉ, hạn kháng nghị, số đơn bị ảnh hưởng. Đây vừa là căn cứ vận hành, vừa là bằng chứng thiệt hại nếu sau này cần giải trình.',
        ],
      },
      {
        heading: 'Thông báo kênh chính thức tạm thời và chặn giả mạo nhận cọc',
        bullets: [
          'Đăng thông báo trên mọi kênh bạn còn kiểm soát hợp lệ — Zalo, website, Fanpage còn quản trị được, biển hiệu tại cửa hàng: tài khoản Facebook chính đang tạm gián đoạn, kênh liên lạc và số tài khoản nhận tiền chính thức duy nhất là gì. Ghi rõ bạn không yêu cầu khách chuyển tiền vào bất kỳ tài khoản nào khác.',
          'Khoảng trống khi người bán biến mất là lúc kẻ gian lập tài khoản, Fanpage giả mạo giống hệt bạn để nhắn tin khách cũ, nhận cọc rồi chặn. Hãy cảnh báo khách kiểm tra đúng số điện thoại, đúng tên chủ tài khoản ngân hàng trước khi chuyển tiền, và giữ bằng chứng đường link, ảnh chụp tài khoản giả mạo kèm thời gian để báo cáo.',
          'Không nhờ người lạ, tài khoản mua sẵn đứng tên bán hàng thay, không mượn tài khoản của người thân để né quyết định đình chỉ rồi tiếp tục đúng hành vi bị xử lý. Nếu buộc phải duy trì liên lạc, dùng kênh thật của chính bạn như điện thoại, Zalo, website — đó là kênh kinh doanh hợp lệ, khác với việc tạo danh tính Facebook mới để lách quyết định của Meta.',
          'Giữ nguyên giá, chính sách đổi trả, bảo hành như đã cam kết với khách cũ. Sự cố tài khoản không phải lý do để thay đổi điều kiện giao dịch đã thỏa thuận; giữ đúng cam kết là cách rẻ nhất để giữ khách khi tài khoản được khôi phục.',
        ],
      },
      {
        heading: 'Sao lưu dữ liệu kinh doanh ra ngoài Facebook ngay từ hôm nay',
        bullets: [
          'Đưa danh sách khách hàng, số điện thoại, lịch sử đơn, nhà cung cấp, ảnh sản phẩm, nội dung bài bán hàng ra một nơi bạn kiểm soát: bảng tính, phần mềm bán hàng, ổ lưu trữ của chính bạn. Bài học đắt nhất của các ca đình chỉ là toàn bộ dữ liệu kinh doanh nằm trong một tài khoản duy nhất.',
          'Nếu bạn bán qua Fanpage hoặc BM, kiểm tra ngay còn quản trị viên dự phòng nào không, bổ sung người đáng tin cậy nếu còn quyền, bật xác thực hai yếu tố cho mọi tài khoản quản trị và tách tài khoản cá nhân dùng để bán hàng khỏi tài khoản giữ quyền quản trị tài sản quan trọng.',
          'Lưu bằng chứng vận hành: hóa đơn quảng cáo, sao kê, ảnh chụp Fanpage, nhóm bán hàng theo thời gian. Khi cần chứng minh quyền sở hữu tài sản với Meta, hồ sơ nhất quán theo thời gian có giá trị hơn mọi lời giải thích viết vội.',
        ],
      },
      {
        heading: 'Kháng nghị tài khoản chính: việc quyết định còn lại',
        bullets: [
          'Kháng nghị trong hạn 180 ngày qua đúng nút, biểu mẫu Meta hiển thị cho tài khoản bị đình chỉ, một hồ sơ nhất quán: giấy tờ tùy thân khớp tên, ngày sinh, ảnh rõ nét, giải trình ngắn gọn đúng sự thật về cách bạn dùng tài khoản để bán hàng.',
          'Không gửi nhiều hồ sơ mâu thuẫn qua nhiều biểu mẫu, không dùng giấy tờ của người khác, không chỉnh sửa ảnh giấy tờ. Mỗi lần gửi sai đều có thể làm hẹp cơ hội của lần gửi đúng.',
          'Không đưa mật khẩu, mã xác thực cho bất kỳ dịch vụ nào hứa mở khóa bán hàng trong vài giờ, bao về chắc chắn. Crisis Shield không bao giờ hỏi mật khẩu hay mã xác thực; chi phí hỗ trợ đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem tình trạng, hạn kháng nghị và giấy tờ cụ thể.',
        ],
      },
      {
        heading: 'Giới hạn thật và câu hỏi thường gặp',
        paragraphs: [
          'Quyết định khôi phục tài khoản thuộc về Meta; không ai cam kết được thời gian hay kết quả thay Meta. Điều bạn kiểm soát được là đơn hàng không bị bỏ rơi, khách không bị giả mạo lừa cọc, dữ liệu kinh doanh không mất theo tài khoản và hồ sơ kháng nghị được gửi đúng ngay từ đầu.',
          'Hỏi: lập tài khoản mới bán tiếp trong lúc chờ có sao không? Tài khoản mới dễ bị khóa xác minh, và dùng nó để né quyết định đình chỉ, tiếp tục đúng hành vi bị xử lý có thể khiến cả tài khoản mới bị khóa, đồng thời làm khách nhầm lẫn với tài khoản giả mạo. Kênh an toàn là điện thoại, Zalo, website của chính bạn.',
          'Hỏi: khách đã chuyển khoản mà tôi không vào được tin nhắn thì làm gì? Đối chiếu sao kê ngân hàng với sổ đơn và thông tin giao hàng bạn còn giữ, chủ động gọi cho khách theo số điện thoại trong giao dịch thật. Nếu không xác định được đơn, thông báo công khai kênh liên lạc chính thức để khách tự đối chiếu, và hoàn tiền cho những trường hợp không giao được hàng.',
        ],
      },
    ],
    related: ['facebook-dinh-chi-180-ngay-khang-nghi', 'quan-tri-vien-duy-nhat-fanpage-bi-dinh-chi-180-ngay', 'tao-tai-khoan-facebook-moi-khi-dang-dinh-chi-180-ngay-co-bi-khoa-tiep-khong'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },
  {
    slug: 'khang-nghi-facebook-180-ngay-bang-ho-chieu-gplx-thay-cccd',
    kind: 'huong-dan',
    publishedAt: '2026-12-20T09:50:00+07:00',
    title: 'Kháng nghị Facebook đình chỉ 180 ngày bằng hộ chiếu hoặc giấy phép lái xe thay CCCD: khi nào được, chọn giấy tờ nào?',
    description: 'Mất CCCD, CCCD hết hạn hoặc đang chờ cấp lại, nhiều người hỏi có kháng nghị Facebook 180 ngày bằng hộ chiếu hay giấy phép lái xe được không. Bài này giải thích nguyên tắc chọn một giấy tờ tùy thân do cơ quan nhà nước cấp mà biểu mẫu của Meta chấp nhận, cách đối chiếu tên không dấu, ngày sinh, hiệu lực giấy tờ và lỗi khiến hồ sơ bị từ chối.',
    excerpt: 'Không có CCCD không đồng nghĩa hết đường kháng nghị. Điều quyết định là biểu mẫu Meta mở cho tài khoản của bạn chấp nhận giấy tờ nào, và giấy tờ đó có khớp tên, ngày sinh hay không.',
    category: 'Đình chỉ / khóa tài khoản',
    readTime: '6 phút',
    image: '/article-images/khang-nghi-facebook-180-ngay-bang-ho-chieu-gplx-thay-cccd.svg',
    keywords: ['kháng nghị facebook bằng hộ chiếu', 'không có cccd kháng nghị facebook 180 ngày', 'kháng nghị facebook bằng giấy phép lái xe', 'giấy tờ thay cccd xác minh facebook'],
    tags: ['Đình chỉ 180 ngày', 'Giấy tờ khớp', 'Kháng nghị bị từ chối'],
    intro: [
      'Không ít người bị đình chỉ 180 ngày đúng lúc CCCD bị mất, hết hạn, đang chờ cấp lại hoặc để ở quê. Câu hỏi đầu tiên thường là: dùng hộ chiếu hay giấy phép lái xe thay CCCD có được không, hay phải chờ có CCCD mới kháng nghị, trong khi đồng hồ 180 ngày vẫn đang chạy?',
      'Nguyên tắc chung là Meta xét giấy tờ tùy thân do cơ quan nhà nước cấp có ảnh, tên và ngày sinh, theo đúng danh sách mà biểu mẫu trên tài khoản của bạn hiển thị. Bài này hướng dẫn cách chọn một giấy tờ duy nhất cho hồ sơ, đối chiếu các điểm dễ lệch như tên không dấu trên hộ chiếu, ngày sinh, hiệu lực giấy tờ, và những trường hợp nên chờ hoặc bổ sung giấy tờ khác thay vì gửi vội một hồ sơ yếu.',
    ],
    sections: [
      {
        heading: 'Nguyên tắc chọn giấy tờ: biểu mẫu của Meta quyết định',
        bullets: [
          'Danh sách giấy tờ được chấp nhận không giống nhau ở mọi biểu mẫu và có thể thay đổi theo khu vực, loại khóa. Căn cứ cuối cùng là màn hình kháng nghị, xác minh danh tính mà Meta hiển thị cho chính tài khoản của bạn: biểu mẫu liệt kê loại giấy tờ nào thì chỉ gửi đúng loại đó.',
          'Hộ chiếu và giấy phép lái xe là giấy tờ tùy thân do cơ quan nhà nước cấp, có ảnh, họ tên và ngày sinh, nên thường nằm trong nhóm giấy tờ Meta chấp nhận cho xác minh danh tính. Nếu biểu mẫu của bạn có liệt kê chúng, bạn không cần chờ CCCD mới kháng nghị.',
          'Chỉ chọn một giấy tờ chính cho một hồ sơ và dùng nhất quán trong mọi lần bổ sung. Gửi CCCD một lần, hộ chiếu một lần, giấy phép lái xe một lần với thông tin trình bày khác nhau khiến hồ sơ trông mâu thuẫn dù tất cả đều là giấy tờ thật của bạn.',
          'Không dùng giấy tờ của người thân, không mượn giấy tờ người trùng tên, không chỉnh sửa ảnh giấy tờ. Giấy tờ không phải của chủ tài khoản là lỗi có thể khiến tài khoản mất vĩnh viễn, nặng hơn nhiều so với việc chờ thêm vài ngày để có giấy tờ đúng.',
        ],
      },
      {
        heading: 'Đối chiếu ba điểm dễ lệch trước khi gửi',
        bullets: [
          'Tên: hộ chiếu Việt Nam ghi họ tên không dấu, thứ tự họ trước tên sau. Đối chiếu với tên hiển thị trên Facebook: nếu tài khoản dùng tên gọi khác, tên rút gọn hoặc tên sau kết hôn khác giấy tờ, cần giải trình ngắn gọn mối liên hệ thay vì im lặng để hệ thống tự đoán.',
          'Ngày sinh: kiểm tra ngày, tháng, năm trên giấy tờ với ngày sinh khai trên tài khoản. Lệch do nhập sai ngày tháng, khai năm sinh khác để đủ tuổi đăng ký là tình huống phải nói rõ trong giải trình; tự sửa ảnh giấy tờ cho khớp là hành vi gian lận.',
          'Hiệu lực và tình trạng giấy tờ: giấy tờ hết hạn, rách, mờ số, ảnh trên giấy tờ quá cũ khác hẳn khuôn mặt hiện tại đều làm hồ sơ yếu đi. Nếu giấy tờ sắp hết hạn nhưng còn hiệu lực và thông tin khớp, gửi trong hạn kháng nghị vẫn tốt hơn chờ giấy tờ mới mà để quá hạn 180 ngày.',
          'Ảnh chụp giấy tờ: chụp rõ nét, đủ bốn góc, không lóa, không cắt mất thông tin, không che tay lên ảnh và số giấy tờ. Chỉ tải ảnh giấy tờ lên biểu mẫu chính thức của Meta, không gửi qua tin nhắn cho người lạ hay trang giả giao diện Meta.',
        ],
      },
      {
        heading: 'Trường hợp nào nên chờ, trường hợp nào nên gửi ngay',
        bullets: [
          'Gửi ngay khi bạn có một giấy tờ còn hiệu lực, khớp tên và ngày sinh, và biểu mẫu chấp nhận loại giấy tờ đó — kể cả đó là hộ chiếu hay giấy phép lái xe thay vì CCCD. Hạn 180 ngày là tài nguyên không lấy lại được.',
          'Cân nhắc chờ ngắn hạn khi giấy tờ duy nhất bạn có đã hết hạn hoặc thông tin lệch nặng, đồng thời CCCD mới sắp được cấp và hạn kháng nghị còn dài. Quyết định này cần cân giữa chất lượng hồ sơ và thời gian còn lại, không có một đáp án chung cho mọi tài khoản.',
          'Nếu đã gửi bằng hộ chiếu và bị từ chối, đọc kỹ nguyên văn lý do Meta trả lời trước khi gửi lại: từ chối vì ảnh mờ khác hẳn từ chối vì thông tin không khớp. Gửi lại y nguyên một hồ sơ đã bị từ chối thường chỉ nhận cùng một kết quả.',
          'Ghi lại dòng thời gian: ngày bị đình chỉ, hạn kháng nghị, loại giấy tờ đã gửi, nguyên văn trả lời của Meta. Đây là căn cứ để đánh giá lần gửi tiếp theo nên đổi giấy tờ, bổ sung giải trình hay dừng lại.',
        ],
      },
      {
        heading: 'Lỗi làm mất cơ hội',
        bullets: [
          'Chờ CCCD trong khi hộ chiếu còn hiệu lực và khớp thông tin, để hạn 180 ngày trôi qua. Quá hạn, cơ hội khôi phục hẹp đi rõ rệt bất kể giấy tờ sau đó đẹp đến đâu.',
          'Gửi luân phiên nhiều loại giấy tờ, nhiều biểu mẫu với nội dung giải trình khác nhau, khiến hồ sơ thiếu nhất quán.',
          'Gửi ảnh giấy tờ cho dịch vụ lạ qua tin nhắn để nhờ kiểm tra hộ. Ảnh giấy tờ tùy thân là dữ liệu định danh khó thu hồi; Crisis Shield không bao giờ hỏi mật khẩu, mã xác thực và chỉ cần bạn mô tả tình trạng giấy tờ, không cần gửi ảnh giấy tờ qua tin nhắn.',
          'Tin lời hứa có cổng nội bộ bỏ qua giấy tờ, mở khóa không cần xác minh danh tính. Kháng nghị chính thức luôn xoay quanh việc chứng minh bạn là chủ tài khoản.',
        ],
      },
      {
        heading: 'Giới hạn thật và câu hỏi thường gặp',
        paragraphs: [
          'Việc chấp nhận giấy tờ nào và quyết định khôi phục thuộc về Meta theo biểu mẫu, chính sách tại thời điểm xét. Bài này không cam kết hộ chiếu hay giấy phép lái xe chắc chắn được chấp nhận cho mọi tài khoản; nó giúp bạn chọn giấy tờ đúng nguyên tắc và tránh gửi một hồ sơ tự làm yếu cơ hội của mình. Chi phí hỗ trợ đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem tình trạng cụ thể.',
          'Hỏi: hộ chiếu ghi tên không dấu còn Facebook có dấu thì có sao không? Tên không dấu trên hộ chiếu là cách ghi chuẩn, hệ thống của Meta quen với việc này. Điểm cần giải trình là khi tên gọi trên Facebook khác hẳn tên trên giấy tờ, không phải chuyện có dấu hay không dấu.',
          'Hỏi: giấy phép lái xe cũ, ảnh chụp từ nhiều năm trước thì sao? Nếu giấy tờ còn hiệu lực, thông tin khớp và ảnh chụp rõ, vẫn có thể dùng khi biểu mẫu chấp nhận. Nếu khuôn mặt đã thay đổi nhiều, chuẩn bị sẵn bước xác minh bổ sung như video selfie khi Meta yêu cầu, quay đủ sáng và làm đúng chuyển động trên màn hình.',
        ],
      },
    ],
    related: ['giay-to-khong-khop-ten-ngay-sinh-khang-nghi-facebook', 'anh-giay-to-mo-cat-goc-selfie-khong-duoc-chap-nhan-facebook', 'facebook-dinh-chi-180-ngay-khang-nghi'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },
  {
    slug: 'facebook-dinh-chi-180-ngay-du-lieu-anh-tin-nhan-co-mat-khong',
    kind: 'huong-dan',
    publishedAt: '2026-12-20T09:55:00+07:00',
    title: 'Facebook đình chỉ 180 ngày: ảnh, tin nhắn và dữ liệu có mất không, cần sao lưu gì trước khi quá hạn?',
    description: 'Bị đình chỉ 180 ngày, nhiều người lo nhất không phải tài khoản mà là ảnh gia đình, tin nhắn, danh sách bạn bè và dữ liệu nhiều năm trong đó. Bài này phân biệt dữ liệu trong thời gian đình chỉ, khi kháng nghị thành công, khi quá hạn hoặc bị vô hiệu hóa vĩnh viễn, và những việc sao lưu còn làm được qua kênh hợp lệ.',
    excerpt: 'Đình chỉ 180 ngày chưa phải xóa tài khoản, nhưng cũng không phải kho lưu trữ an toàn vô hạn. Hiểu đúng trạng thái dữ liệu giúp bạn ưu tiên kháng nghị và sao lưu những gì còn cứu được.',
    category: 'Đình chỉ / khóa tài khoản',
    readTime: '6 phút',
    image: '/article-images/facebook-dinh-chi-180-ngay-du-lieu-anh-tin-nhan-co-mat-khong.svg',
    keywords: ['facebook đình chỉ 180 ngày có mất dữ liệu không', 'tài khoản bị đình chỉ ảnh tin nhắn có mất không', 'quá hạn 180 ngày facebook dữ liệu bị xóa', 'sao lưu dữ liệu facebook bị khóa'],
    tags: ['Đình chỉ 180 ngày', 'Vô hiệu hóa', 'Dữ liệu cá nhân'],
    intro: [
      'Với nhiều người, tài khoản Facebook là nơi giữ ảnh gia đình mười mấy năm, tin nhắn với người thân đã mất, danh sách bạn bè, nhóm lớp, Fanpage và cả lịch sử bán hàng. Khi thông báo đình chỉ 180 ngày xuất hiện, câu hỏi đầu tiên thường không phải mở khóa thế nào mà là: dữ liệu trong đó có mất không, còn lấy lại được không?',
      'Câu trả lời cần tách ba trạng thái khác nhau: trong thời gian đình chỉ còn hạn kháng nghị, khi kháng nghị thành công, và khi quá hạn hoặc Meta giữ nguyên quyết định vô hiệu hóa. Bài này giải thích từng trạng thái theo đúng giới hạn thật, cùng những việc sao lưu, bảo vệ tài sản liên quan bạn còn làm được ngay bằng kênh hợp lệ.',
    ],
    sections: [
      {
        heading: 'Trong thời gian đình chỉ: dữ liệu chưa bị xóa nhưng bạn không truy cập được',
        bullets: [
          'Đình chỉ 180 ngày là trạng thái Meta tạm khóa quyền truy cập và cho bạn thời hạn kháng nghị, không phải lệnh xóa tài khoản ngay lập tức. Ảnh, bài viết, tin nhắn về nguyên tắc vẫn nằm trong hệ thống của Meta trong giai đoạn này, nhưng bạn không đăng nhập để xem, tải xuống hay chỉnh sửa được như bình thường.',
          'Trang cá nhân thường không hiển thị công khai như trước, bạn bè có thể không tìm thấy bạn, tin nhắn cũ phía người đối thoại vẫn còn trong hộp thư của họ. Điều này có nghĩa một phần dữ liệu quan trọng — ảnh, thông tin bạn từng gửi cho người thân, khách hàng — có thể xin lại từ chính người nhận qua kênh liên lạc khác.',
          'Tính năng tải xuống thông tin của bạn trên Facebook cần đăng nhập vào tài khoản, nên khi đang bị đình chỉ, đa số trường hợp bạn không tự tải được bản sao lưu đầy đủ. Đừng tin dịch vụ nào hứa trích xuất toàn bộ dữ liệu từ tài khoản đang bị đình chỉ mà không cần kháng nghị; đó là dấu hiệu lừa đảo hoặc truy cập trái phép.',
          'Fanpage, nhóm, BM mà tài khoản của bạn giữ quyền quản trị không tự biến mất khi tài khoản bị đình chỉ, nhưng bạn mất đường điều hành chúng. Kiểm tra ngay còn quản trị viên dự phòng nào truy cập hợp lệ được không để sao lưu nội dung, danh sách khách và bổ sung quyền dự phòng.',
        ],
      },
      {
        heading: 'Khi kháng nghị thành công và khi quá hạn: hai kết cục rất khác nhau',
        bullets: [
          'Kháng nghị thành công, tài khoản được khôi phục thì quyền truy cập dữ liệu quay lại theo trạng thái Meta khôi phục. Việc đầu tiên sau khi lấy lại tài khoản nên là tải xuống bản sao thông tin của bạn, kiểm tra email, số điện thoại, xác thực hai yếu tố và bổ sung quản trị dự phòng cho Fanpage, BM.',
          'Quá hạn 180 ngày mà không kháng nghị, hoặc kháng nghị bị từ chối và Meta giữ nguyên quyết định, tài khoản có thể bị vô hiệu hóa vĩnh viễn. Khi đó bạn mất đường truy cập chính thức vào ảnh, tin nhắn, danh sách bạn bè trong tài khoản; Meta không cam kết một mốc thời gian xóa dữ liệu cụ thể cho từng trường hợp và cũng không có kênh chính thức để xin lại dữ liệu của tài khoản đã bị vô hiệu hóa vĩnh viễn.',
          'Chính vì vậy, 180 ngày không phải thời gian chờ an toàn để dữ liệu nằm yên: đó là hạn chót để giữ lại cả tài khoản lẫn dữ liệu trong đó. Mỗi tuần trì hoãn kháng nghị là một tuần rút ngắn cơ hội cứu cả hai.',
          'Dữ liệu bạn đã chia sẻ ra ngoài tài khoản — ảnh gửi cho người thân, file trong email, nội dung trên website, Fanpage còn quản trị khác — không phụ thuộc vào kết quả kháng nghị. Rà soát và gom những phần này về nơi bạn kiểm soát ngay trong lúc chờ.',
        ],
      },
      {
        heading: 'Việc sao lưu và bảo vệ còn làm được ngay',
        bullets: [
          'Liệt kê dữ liệu quan trọng nhất theo thứ tự không thể thay thế: ảnh gia đình chưa có bản gốc, tin nhắn công việc, thông tin khách hàng, tài liệu trong nhóm kín. Với mỗi mục, ghi rõ còn nguồn nào khác không: điện thoại, máy tính, email, người đối thoại, quản trị viên dự phòng.',
          'Nhờ người thân, bạn bè, khách hàng gửi lại ảnh, thông tin quan trọng họ còn giữ trong hộp thư của họ, qua kênh liên lạc hợp lệ như điện thoại, Zalo, email. Đây là cách cứu dữ liệu thật, không cần chờ kết quả kháng nghị.',
          'Với Fanpage, BM, nhóm còn quản trị khác: sao lưu danh sách khách, nội dung, hình ảnh sản phẩm ra ngoài Facebook, bổ sung quản trị dự phòng đáng tin cậy và rà soát vai trò của nhân viên cũ, agency.',
          'Chuẩn bị hồ sơ kháng nghị như việc cứu dữ liệu: giấy tờ khớp tên, ngày sinh, một hồ sơ nhất quán gửi qua đúng nút, biểu mẫu Meta hiển thị, trong hạn 180 ngày. Không gửi trùng nhiều hồ sơ mâu thuẫn, không dùng giấy tờ người khác, không đưa mật khẩu, mã xác thực cho bất kỳ ai.',
        ],
      },
      {
        heading: 'Lỗi làm mất cả tài khoản lẫn dữ liệu',
        bullets: [
          'Nghĩ rằng hết 180 ngày tài khoản tự mở lại nên không kháng nghị. Đình chỉ không tự hết; quá hạn là mất cơ hội chính thức để giữ tài khoản và dữ liệu.',
          'Dồn toàn bộ thời gian lập tài khoản mới, bỏ quên hạn kháng nghị của tài khoản gốc nơi dữ liệu thật đang nằm.',
          'Trả tiền cho dịch vụ hứa lấy lại ảnh, tin nhắn từ tài khoản đang bị đình chỉ mà không qua kháng nghị chính thức, hoặc yêu cầu mật khẩu, mã xác thực. Crisis Shield không bao giờ hỏi mật khẩu hay mã xác thực của bạn.',
          'Không sao lưu gì trong lúc chờ vì tin chắc kháng nghị sẽ thành công. Không ai cam kết được kết quả thay Meta; sao lưu phần cứu được là việc không bao giờ thừa.',
        ],
      },
      {
        heading: 'Giới hạn thật và câu hỏi thường gặp',
        paragraphs: [
          'Meta quyết định trạng thái tài khoản và dữ liệu trong đó; bài này không cam kết dữ liệu được giữ bao lâu sau vô hiệu hóa vĩnh viễn hay có khôi phục được hay không. Điều chắc chắn làm được là kháng nghị đúng trong hạn, sao lưu mọi phần dữ liệu còn truy cập hợp lệ và bảo vệ Fanpage, BM, nhóm liên quan. Chi phí hỗ trợ đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem tình trạng cụ thể.',
          'Hỏi: bạn bè còn thấy tin nhắn cũ với tôi không? Tin nhắn đã gửi vẫn nằm trong hộp thư của người đối thoại theo trạng thái cuộc trò chuyện của họ, nên bạn có thể nhờ họ gửi lại nội dung quan trọng qua kênh khác. Ngược lại, bạn không tự vào lại hộp thư của mình khi đang bị đình chỉ.',
          'Hỏi: lấy lại được tài khoản rồi thì làm gì trước? Tải xuống bản sao thông tin của bạn, đổi mật khẩu nếu có nghi ngờ bảo mật, bật xác thực hai yếu tố, kiểm tra email, số điện thoại gắn với tài khoản và bổ sung quản trị dự phòng cho mọi Fanpage, BM, nhóm quan trọng.',
        ],
      },
    ],
    related: ['facebook-dinh-chi-180-ngay-da-qua-han-con-lam-duoc-gi', 'dem-nguoc-180-ngay-facebook-tinh-tu-khi-nao', 'facebook-dinh-chi-180-ngay-khang-nghi'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },

  {
    slug: 'eu-ket-luan-so-bo-meta-chua-ngan-du-quang-cao-lua-dao-facebook-instagram',
    kind: 'tin-tuc',
    publishedAt: '2026-12-20T04:55:00+07:00',
    sourceLabel: 'Ủy ban châu Âu, thông cáo báo chí IP/26/2670 ngày 03/12/2026; phản hồi của Meta qua Channel News Asia cùng ngày',
    sourceUrl: 'https://europa.eu/newsroom/ecpc-failover/pdf/ip-26-2670_en.pdf',
    title: 'EU kết luận sơ bộ Meta chưa ngăn đủ quảng cáo lừa đảo trên Facebook, Instagram: người dùng Việt Nam cần hiểu đúng điều gì?',
    description: 'Ngày 03/12/2026, Ủy ban châu Âu công bố kết luận sơ bộ rằng Meta vi phạm Đạo luật Dịch vụ số (DSA) vì chưa bảo vệ đủ người dùng Facebook, Instagram trước quảng cáo lừa đảo — hàng triệu quảng cáo gian dối tạo hàng tỷ lượt hiển thị tại EU, trong đó có nội dung AI giả mạo người nổi tiếng hứa hẹn lợi nhuận đầu tư. Đây chưa phải quyết định cuối cùng và chưa có khoản phạt nào; Meta bác bỏ kết luận. Bài này tách rõ thông tin chính thức, phản hồi của Meta và phân tích của Crisis Shield cho người dùng, doanh nghiệp tại Việt Nam.',
    excerpt: 'Một quảng cáo xuất hiện trên Facebook hay Instagram không đồng nghĩa nhà quảng cáo đã được xác minh. Đó là điểm cốt lõi trong kết luận sơ bộ của EU — và cũng là lý do quảng cáo giả mạo thương hiệu, người nổi tiếng vẫn lừa được người mua tại Việt Nam.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/eu-ket-luan-so-bo-meta-chua-ngan-du-quang-cao-lua-dao-facebook-instagram.svg',
    keywords: ['eu meta quảng cáo lừa đảo facebook instagram', 'ủy ban châu âu meta dsa quảng cáo lừa đảo', 'quảng cáo giả mạo người nổi tiếng đầu tư facebook', 'xác minh nhà quảng cáo meta', 'deepfake quảng cáo lừa đảo meta'],
    tags: ['Chính sách Meta', 'Lừa đảo', 'Giả mạo thương hiệu'],
    intro: [
      'Ngày 03/12/2026 tại Brussels, Ủy ban châu Âu (European Commission) công bố kết luận sơ bộ (preliminary findings) rằng Meta vi phạm Đạo luật Dịch vụ số của Liên minh châu Âu (Digital Services Act — DSA) vì không bảo vệ đủ người dùng trước quảng cáo lừa đảo trên Facebook và Instagram. Theo Ủy ban, cuộc điều tra cho thấy hàng triệu quảng cáo gian dối đã tạo ra hàng tỷ lượt hiển thị tại EU, khiến người dùng đối mặt nguy cơ thiệt hại tài chính nghiêm trọng.',
      'Cần nói rõ ngay từ đầu: đây là kết luận sơ bộ trong một thủ tục chính thức mở từ tháng 4/2024, chưa phải quyết định cuối cùng và chưa kèm khoản phạt nào. Meta có quyền tiếp cận hồ sơ điều tra, trả lời bằng văn bản để bảo vệ quan điểm của mình, và người phát ngôn của Meta đã bác bỏ mạnh mẽ các kết luận này. Bài viết dưới đây ghi lại đúng nội dung thông cáo chính thức của Ủy ban châu Âu, phản hồi của Meta được báo chí ghi nhận cùng ngày, rồi tách riêng phần phân tích của Crisis Shield.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Ủy ban châu Âu công bố ngày 03/12/2026',
        bullets: [
          'Đánh giá rủi ro chưa đủ: Ủy ban kết luận sơ bộ rằng Meta chưa phân tích, đánh giá đầy đủ nguy cơ lan truyền quảng cáo lừa đảo trên Instagram và Facebook, cũng chưa đánh giá đúng mức độ nghiêm trọng và khả năng xảy ra của rủi ro này trên nền tảng của mình.',
          'Thủ đoạn được nêu tên cụ thể: quảng cáo dùng nội dung do AI tạo ra hoặc đã chỉnh sửa để giả mạo nhân vật công chúng, kèm thông điệp sai sự thật rằng những người này đã kiếm lời từ các cơ hội đầu tư. Khi người dùng bấm vào quảng cáo lừa đảo, họ thường bị chuyển tới một trang web giả mạo, nơi họ có thể bị dụ nhập thông tin thanh toán.',
          'Biện pháp giảm thiểu yếu: theo Ủy ban, Meta chưa triển khai các biện pháp tương xứng, hợp lý và hiệu quả; bằng chứng cho thấy Meta chưa rút kinh nghiệm từ các lần trước dù rủi ro này đã được xác định và gần như không thay đổi qua bốn báo cáo đánh giá rủi ro thường niên đầu tiên của Instagram và Facebook.',
          'Ví dụ cụ thể Ủy ban đưa ra: Meta chưa đưa ra hoặc điều chỉnh biện pháp phát hiện tài khoản giả lập ra để đăng số lượng lớn quảng cáo lừa đảo, thường theo cách tự động; và ngay cả khi người dùng nhận diện được các quảng cáo đó, Meta cũng chưa cung cấp công cụ đủ tốt để báo cáo chúng.',
          'Hướng khắc phục Ủy ban gợi ý: quy trình hiệu quả để biết ai đứng sau quảng cáo hiển thị cho người dùng Facebook, Instagram, chẳng hạn xác minh nhà quảng cáo; cho phép người dùng dễ dàng báo cáo số lượng lớn quảng cáo nghi lừa đảo; đưa bằng chứng và thông tin khoa học tốt nhất về thủ đoạn của kẻ lừa đảo vào đánh giá rủi ro; trao đổi tín hiệu chủ động về nội dung nghi lừa đảo với bên thứ ba đáng tin cậy, bao gồm ngành ngân hàng; đào tạo và cấp đủ nguồn lực cho người kiểm duyệt để nhận diện, xử lý quảng cáo lừa đảo; triển khai biện pháp chủ động và phản ứng hiệu quả để phát hiện, xử lý quảng cáo lừa đảo.',
          'Bước tiếp theo: Meta được thực hiện quyền bào chữa, xem tài liệu trong hồ sơ điều tra và trả lời bằng văn bản; song song, Ban Dịch vụ số châu Âu sẽ được tham vấn. Nếu quan điểm của Ủy ban cuối cùng được xác nhận, Ủy ban có thể ra quyết định không tuân thủ, với mức phạt tương xứng và tối đa 6% tổng doanh thu toàn cầu hằng năm của nhà cung cấp. Con số 6% là trần phạt theo luật nếu vi phạm được xác nhận, không phải khoản phạt đã áp dụng.',
        ],
      },
      {
        heading: 'Phản hồi của Meta được ghi nhận cùng ngày 03/12/2026',
        paragraphs: [
          'Người phát ngôn của Meta bác bỏ mạnh mẽ các kết luận sơ bộ của EU. Theo Channel News Asia đăng ngày 03/12/2026, Meta cho biết từ năm ngoái tới nay đã gỡ 16 triệu tài khoản liên quan các trung tâm lừa đảo, và chỉ riêng trong năm qua đã gỡ hơn 159 triệu quảng cáo lừa đảo, trong đó 92% bị gỡ trước khi có người báo cáo; Meta nói sẽ tiếp tục làm việc với Ủy ban châu Âu. Đây là số liệu do Meta tự công bố qua người phát ngôn, Crisis Shield không có điều kiện kiểm chứng độc lập các con số này.',
          'Cũng theo Channel News Asia, một quan chức cấp cao của EU cho rằng Meta có triển khai một số biện pháp nhưng chúng dễ bị qua mặt và chưa xác lập đầy đủ danh tính nhà quảng cáo lừa đảo; quan chức này cảnh báo AI khiến quảng cáo gian dối nhanh hơn, rẻ hơn và thuyết phục hơn, với ví dụ deepfake người nổi tiếng. Hai phía vì vậy đang tranh luận đúng vào một điểm: gỡ bỏ số lượng lớn sau khi quảng cáo đã chạy có đủ thay cho việc xác minh ai đứng sau quảng cáo ngay từ đầu hay không.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: vì sao kết luận ở EU vẫn liên quan trực tiếp tới Việt Nam',
        bullets: [
          'DSA là luật của EU và kết luận này áp dụng cho dịch vụ tại EU; nó không tự động thay đổi quyền của người dùng Việt Nam, không tạo thêm kênh kháng nghị mới cho tài khoản tại Việt Nam và không bảo đảm Meta sẽ áp dụng mọi biện pháp khắc phục ra toàn cầu. Ai hứa hẹn điều ngược lại đều đang nói quá căn cứ.',
          'Nhưng cơ chế lừa đảo thì không có biên giới. Quảng cáo giả mạo người nổi tiếng hứa lãi đầu tư, Fanpage giả mạo thương hiệu bán hàng giảm giá sâu, quảng cáo dịch vụ dẫn tới trang giả yêu cầu nhập thông tin thanh toán hoặc mã OTP — đây là đúng các thủ đoạn cơ quan công an tại Việt Nam liên tục cảnh báo trong tháng 12/2026, và là cùng họ hàng với quảng cáo lừa đảo mà Ủy ban châu Âu mô tả.',
          'Bài học thực tế nhất nằm ở câu hỏi Ủy ban đặt ra: ai đứng sau quảng cáo? Một quảng cáo chạy trên Facebook, một Fanpage có nhiều lượt theo dõi, hình ảnh chuyên nghiệp hay thậm chí dấu tích xác minh đều không tự chứng minh người bán là thật. Trước khi chuyển tiền, hãy tự xác minh qua kênh chính thức của thương hiệu mà bạn tự tìm, đối chiếu tên chủ tài khoản nhận tiền, và coi mọi yêu cầu nhập mật khẩu, mã OTP hay thông tin thẻ trên trang đích của quảng cáo là dấu hiệu dừng lại ngay.',
          'Với doanh nghiệp bị giả mạo: kết luận của EU cho thấy ngay cả cơ quan quản lý lớn cũng coi việc báo cáo quảng cáo lừa đảo hiện nay là chưa đủ dễ. Doanh nghiệp vì vậy không nên chỉ chờ nền tảng tự quét; cần chủ động giám sát Fanpage, tài khoản giả mạo thương hiệu của mình, lưu bằng chứng đường link, ảnh chụp, thông tin tài khoản nhận tiền và gửi khiếu nại đúng kênh, đồng thời ghim thông báo kênh chính thức duy nhất để khách hàng tự đối chiếu.',
          'Với người chạy quảng cáo hợp lệ: hướng khắc phục Ủy ban gợi ý — xác minh nhà quảng cáo, biết ai đứng sau quảng cáo — nếu được Meta mở rộng, sẽ khiến tài khoản quảng cáo, BM dùng thông tin thật, giấy tờ khớp và lịch sử thanh toán sạch trở thành lợi thế, còn tài khoản mua, thuê, dùng thông tin không khớp sẽ ngày càng dễ bị hạn chế. Đây là phân tích xu hướng của Crisis Shield, không phải thông báo chính sách mới của Meta tại Việt Nam.',
        ],
      },
      {
        heading: 'Nếu bạn đã bấm vào quảng cáo nghi lừa đảo',
        bullets: [
          'Đã nhập thông tin thanh toán, mật khẩu hoặc mã OTP trên trang đích của quảng cáo: liên hệ ngân hàng ngay để khóa, tra soát giao dịch; đổi mật khẩu email và Facebook từ thiết bị quen thuộc, bật xác thực hai yếu tố, đăng xuất khỏi các phiên lạ.',
          'Đã chuyển tiền đặt cọc cho Fanpage nghi giả mạo: dừng mọi khoản chuyển thêm theo lý do sai cú pháp, xác minh hay hoàn tiền; lưu đường link Fanpage, tin nhắn, số tài khoản nhận tiền, biên lai và trình báo cơ quan công an gần nhất.',
          'Báo cáo quảng cáo, Fanpage giả mạo ngay trên nền tảng bằng nút báo cáo cạnh nội dung, đồng thời thông báo cho bạn bè, khách hàng qua kênh chính thức của bạn để họ không tiếp tục bị dụ.',
          'Nếu thương hiệu của bạn bị giả mạo chạy quảng cáo lừa khách, hãy lập hồ sơ khiếu nại gồm bằng chứng quyền sở hữu thương hiệu, đường link trang giả, nội dung quảng cáo và thiệt hại ghi nhận được, thay vì chỉ gửi một báo cáo ngắn không kèm chứng cứ.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Tại thời điểm bài này đăng, kết luận của Ủy ban châu Âu vẫn là kết luận sơ bộ: Meta chưa bị phạt, chưa có quyết định không tuân thủ, và kết quả cuối cùng phụ thuộc quá trình bào chữa của Meta cùng tham vấn Ban Dịch vụ số châu Âu. Các con số hàng triệu quảng cáo, hàng tỷ lượt hiển thị là của Ủy ban trong phạm vi EU; các con số 16 triệu tài khoản và 159 triệu quảng cáo bị gỡ là của Meta tự công bố. Crisis Shield ghi rõ nguồn của từng con số và không gộp chúng thành một kết luận chung.',
          'Kết luận này cũng không có nghĩa mọi quảng cáo trên Facebook, Instagram đều là lừa đảo, và không thay thế việc tự kiểm chứng từng giao dịch cụ thể. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn; chi phí đánh giá hồ sơ giả mạo thương hiệu, mất quyền Fanpage, BM được báo riêng qua tin nhắn sau khi xem tình trạng hiện tại, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'gia-mao-fanpage-khach-san-resort-5-sao-lua-dat-coc-booking', 'bao-cao-noi-dung-sai-su-that-tren-facebook'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ xử lý tài khoản giả mạo, nội dung bôi nhọ sai sự thật' },
  },

  {
    slug: 'meta-xoa-vinh-vien-ho-so-phu-facebook-chuyen-quyen-nhom-fanpage',
    kind: 'tin-tuc',
    publishedAt: '2026-12-19T23:55:00+07:00',
    sourceLabel: 'Meta Newsroom cập nhật ngày 12/11/2026; Trung tâm trợ giúp Facebook về hồ sơ phụ',
    sourceUrl: 'https://about.fb.com/news/2023/09/you-can-now-have-multiple-personal-profiles-on-facebook/amp/',
    title: 'Meta xóa vĩnh viễn hồ sơ phụ Facebook: hồ sơ chính và Fanpage không bị ảnh hưởng, nhưng quyền quản trị nhóm phải chuyển ngay',
    description: 'Meta thông báo loại bỏ các hồ sơ phụ Facebook — những hồ sơ cá nhân thứ hai, thứ ba tạo thêm bên cạnh hồ sơ chính trong cùng một tài khoản. Cập nhật trên Meta Newsroom ngày 12/11/2026 nêu hồ sơ phụ sẽ bị xóa vĩnh viễn sau ngày 14/12/2026, hồ sơ chính và Fanpage không bị ảnh hưởng; trong khi một số trang Trung tâm trợ giúp được báo chí ghi nhận lại nêu mốc sau ngày 15/01/2027. Bài này tách rõ hai mốc, việc cần làm với nhóm, Fanpage, BM và giới hạn thật của thay đổi.',
    excerpt: 'Hồ sơ phụ biến mất không đồng nghĩa Fanpage bị xóa. Rủi ro thật nằm ở những nơi hồ sơ phụ đang là quản trị viên duy nhất của nhóm, hoặc là cầu nối duy nhất tới khách hàng, cộng đồng của bạn.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/meta-xoa-vinh-vien-ho-so-phu-facebook-chuyen-quyen-nhom-fanpage.svg',
    keywords: ['meta xóa hồ sơ phụ facebook', 'hồ sơ phụ facebook bị xóa vĩnh viễn', 'additional profiles facebook deleted', 'chuyển quyền quản trị nhóm facebook', 'hồ sơ phụ facebook 15/01/2027', 'fanpage có bị xóa theo hồ sơ phụ không'],
    tags: ['Chính sách Meta', 'Fanpage', 'BM'],
    intro: [
      'Ngày 12/11/2026, Meta cập nhật bài viết trên Meta Newsroom về tính năng nhiều hồ sơ cá nhân trên Facebook, thông báo loại bỏ các hồ sơ phụ — tức những hồ sơ cá nhân bổ sung mà người dùng từng được tạo thêm bên cạnh hồ sơ chính trong cùng một tài khoản, tối đa bốn hồ sơ phụ khi tính năng ra mắt tháng 9/2023. Meta cho biết đã thông báo cho người có hồ sơ phụ qua email và, khi áp dụng được, qua thông báo trong ứng dụng và trên Bảng feed.',
      'Điểm dễ gây nhầm lẫn nhất là mốc thời gian: bản cập nhật Newsroom ngày 12/11/2026 ghi hồ sơ phụ sẽ bị xóa vĩnh viễn sau ngày 14/12/2026, trong khi một số trang Trung tâm trợ giúp của Facebook được các nguồn báo chí và phân tích ghi nhận trong tháng 12/2026 lại nêu mốc sau ngày 15/01/2027, kèm khả năng xuất thông tin của hồ sơ phụ tới mốc đó. Bài này ghi rõ cả hai mốc theo đúng nguồn của từng mốc, tách phần thông tin chính thức khỏi phân tích của Crisis Shield, và không khẳng định mốc nào sẽ áp dụng cho từng tài khoản cụ thể.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Meta công bố ngày 12/11/2026',
        bullets: [
          'Meta loại bỏ hồ sơ phụ Facebook để đơn giản hóa cách hồ sơ hoạt động, quay về một hồ sơ duy nhất. Theo Meta, hồ sơ phụ vốn để người dùng tách các phần đời sống như sở thích, cộng đồng, mối quan tâm, nhưng trên thực tế gây thêm phức tạp và khó mang lại trải nghiệm nhất quán.',
          'Hồ sơ phụ sẽ bị xóa vĩnh viễn sau ngày 14/12/2026 theo bản cập nhật Newsroom ngày 12/11/2026. Đây là mốc đã qua tại thời điểm bài này đăng, nên hồ sơ phụ còn hiển thị hôm nay không có nghĩa là nó sẽ được giữ lại.',
          'Hồ sơ chính — hồ sơ đầu tiên tạo khi đăng ký tài khoản — và các Fanpage (Trang) không bị ảnh hưởng bởi thay đổi này, theo đúng tuyên bố của Meta.',
          'Meta cho biết đã đăng bài Trung tâm trợ giúp hướng dẫn từng bước chuyển đổi và sẽ cập nhật bài đó trong suốt quá trình chuyển đổi. Một số trang Trung tâm trợ giúp được ghi nhận trong tháng 12/2026 nêu mốc xóa sau ngày 15/01/2027 và việc xuất thông tin hồ sơ phụ tới mốc đó; Meta chưa có thông báo Newsroom riêng giải thích sự chênh lệch giữa hai mốc tại thời điểm bài này đăng.',
          'Theo hướng dẫn được trích dẫn từ Trung tâm trợ giúp: thông tin của hồ sơ phụ có thể xuất ra; nếu hồ sơ phụ đang quản trị một nhóm, cần chuyển quyền quản trị nhóm sang hồ sơ chính; người dùng cũng có thể kết nối lại trên hồ sơ chính bằng cách thêm bạn bè, tham gia lại nhóm hoặc theo dõi lại các Trang.',
        ],
      },
      {
        heading: 'Hồ sơ phụ khác gì tài khoản thứ hai và khác gì Fanpage',
        paragraphs: [
          'Hồ sơ phụ là hồ sơ cá nhân bổ sung nằm trong cùng một tài khoản đăng nhập với hồ sơ chính, có tên, tên người dùng, danh sách bạn bè và Bảng feed riêng, chuyển đổi qua lại không cần đăng nhập lại. Nó không phải một tài khoản Facebook độc lập thứ hai, và cũng không phải Fanpage: Fanpage là Trang dành cho doanh nghiệp, thương hiệu, tổ chức hoặc nhân vật công chúng, được quản trị từ tài khoản cá nhân và theo tuyên bố của Meta thì không nằm trong diện bị xóa lần này.',
          'Phân biệt này quyết định cách xử lý. Nếu hoạt động kinh doanh của bạn nằm trên Fanpage và BM được cấp quyền cho hồ sơ chính cùng các nhân sự thật, thay đổi hồ sơ phụ gần như không chạm tới bạn. Ngược lại, nếu bạn từng dùng hồ sơ phụ để tham gia nhóm ngành, giữ liên lạc khách hàng, hoặc hồ sơ phụ đang là quản trị viên duy nhất của một nhóm cộng đồng, phần bị mất khi hồ sơ phụ bị xóa là chính các kết nối và quyền quản trị đó — và chúng không tự động chuyển sang hồ sơ chính.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: bốn việc cần rà soát ngay, theo thứ tự rủi ro',
        bullets: [
          'Nhóm mà hồ sơ phụ là quản trị viên duy nhất: đây là rủi ro cao nhất. Theo hướng dẫn được trích từ Trung tâm trợ giúp, nhóm không còn quản trị viên có thể bị tạm dừng cho tới khi có quản trị viên mới. Hãy thêm hồ sơ chính — và tốt hơn là thêm một người thật thứ hai đáng tin cậy — làm quản trị viên nhóm ngay khi còn truy cập được hồ sơ phụ.',
          'Kết nối chỉ tồn tại trên hồ sơ phụ: bạn bè, nhóm đã tham gia, Trang đang theo dõi bằng hồ sơ phụ sẽ không tự sang hồ sơ chính. Nếu còn vào được hồ sơ phụ, hãy xuất thông tin của nó theo hướng dẫn Trung tâm trợ giúp (chuyển sang hồ sơ phụ, vào Cài đặt và quyền riêng tư, chọn Cài đặt, mục Thông tin và quyền của bạn, chọn Xuất thông tin của bạn), đồng thời thông báo cho khách hàng, cộng đồng chuyển sang theo dõi Fanpage hoặc kết nối với hồ sơ chính.',
          'Quyền truy cập Fanpage, BM, tài khoản quảng cáo: rà soát danh sách người có quyền trên từng Fanpage và BM, bảo đảm hồ sơ chính của chủ sở hữu thật và ít nhất một nhân sự dự phòng còn quyền quản trị đầy đủ, thay vì phụ thuộc vào một hồ sơ phụ hoặc một cá nhân duy nhất. Đây là cùng bài học với các vụ quản trị viên duy nhất bị đình chỉ 180 ngày khiến cả Fanpage tê liệt.',
          'Email, thông báo giả mạo ăn theo thay đổi: Meta cho biết thông báo qua email, trong ứng dụng và trên Bảng feed. Phân tích của Crisis Shield là các đợt thay đổi chính sách lớn thường bị kẻ lừa đảo lợi dụng bằng email, tin nhắn giả danh Meta dọa xóa tài khoản, dụ bấm link đăng nhập lại hoặc cung cấp mật khẩu, mã OTP. Meta không cần mật khẩu hay mã OTP của bạn để xóa hồ sơ phụ; mọi yêu cầu như vậy đều phải coi là dấu hiệu lừa đảo và chỉ đăng nhập qua ứng dụng chính thức hoặc địa chỉ facebook.com bạn tự gõ.',
        ],
      },
      {
        heading: 'Nếu hồ sơ phụ của bạn đã biến mất',
        bullets: [
          'Kiểm tra thông báo trong ứng dụng và email Meta đã gửi để xác nhận đó là việc loại bỏ hồ sơ phụ theo chính sách, phân biệt với trường hợp tài khoản bị đình chỉ, vô hiệu hóa vì vi phạm — hai việc này có nguyên nhân và cách xử lý hoàn toàn khác nhau.',
          'Nếu nhóm bị tạm dừng vì mất quản trị viên, hãy làm theo hướng dẫn hiện hành trong Trung tâm trợ giúp để bổ sung quản trị viên từ hồ sơ chính; thời gian và kết quả phụ thuộc vào quy trình của Meta, không có đường tắt bảo đảm.',
          'Dựng lại kết nối trên hồ sơ chính và Fanpage: tham gia lại nhóm bằng hồ sơ chính, mời khách hàng, thành viên cũ theo dõi Fanpage chính thức, ghim thông báo về kênh liên lạc chính thức duy nhất để tránh bị giả mạo trong giai đoạn chuyển đổi.',
          'Không mua, thuê tài khoản, hồ sơ của người khác để thay thế hồ sơ phụ đã bị xóa, và không tạo tài khoản mới nhằm lách chính sách một tài khoản cho mỗi người; các tài khoản như vậy có nguy cơ bị hạn chế, vô hiệu hóa và kéo theo rủi ro cho Fanpage, BM liên kết.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Hai mốc 14/12/2026 trên Newsroom và 15/01/2027 trên một số trang Trung tâm trợ giúp đang cùng tồn tại trong các nguồn công khai tại thời điểm bài này đăng; Crisis Shield không có căn cứ để khẳng định mốc nào áp dụng cho tài khoản của bạn, và cách an toàn là coi mốc sớm hơn đã qua là mốc hành động, đồng thời đọc đúng thông báo Meta gửi cho chính tài khoản của bạn. Việc hồ sơ phụ còn hiển thị sau ngày 14/12/2026 không phải bằng chứng nó được giữ lại lâu dài.',
          'Thay đổi này không xóa hồ sơ chính và không xóa Fanpage theo tuyên bố của Meta, nhưng cũng không bảo đảm khôi phục được thông tin, bạn bè, quyền quản trị nhóm đã gắn với hồ sơ phụ sau khi nó bị xóa vĩnh viễn; khả năng xuất thông tin phụ thuộc vào việc hồ sơ phụ còn truy cập được và mốc áp dụng cho tài khoản. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn; chi phí đánh giá hồ sơ rà soát quyền quản trị Fanpage, BM được báo riêng qua tin nhắn sau khi xem tình trạng hiện tại, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['mat-quyen-quan-tri-fanpage-bm', 'quan-tri-vien-duy-nhat-fanpage-bi-dinh-chi-180-ngay', 'nhan-vien-cu-agency-giu-quyen-fanpage-khong-ban-giao'],
    serviceLink: { href: '/services/mat-quyen-quan-tri-fanpage', label: 'Xem dịch vụ xử lý mất quyền quản trị Fanpage' },
  },

  {
    slug: 'dich-vu-hack-zalo-facebook-phan-mem-nghe-len-lua-dao-lo-du-lieu',
    kind: 'tin-tuc',
    publishedAt: '2026-12-19T18:55:00+07:00',
    sourceLabel: 'Công an TP Hà Nội thông tin ngày 19/11/2026, VTV.vn đăng cùng ngày',
    sourceUrl: 'https://vtv.vn/the-thao/mat-tien-lo-du-lieu-vi-mua-phan-mem-nghe-len-theo-doi-nguoi-khac-100261118204528271.htm',
    title: 'Dịch vụ “hack Zalo, Facebook”, phần mềm nghe lén rao trên mạng xã hội: công an cảnh báo người mua mất tiền, lộ dữ liệu, thêm rủi ro pháp lý',
    description: 'Ngày 19/11/2026, Công an TP Hà Nội cảnh báo nhiều tài khoản, hội nhóm công khai quảng cáo dịch vụ “hack Zalo”, “đọc trộm tin nhắn Facebook”, theo dõi người khác từ xa. Theo cơ quan công an, đây là chiêu trò lừa đảo, phát tán mã độc: người mua bị vòi tiền nhiều lần, có thể bị đánh cắp mật khẩu, mã OTP, dữ liệu ngân hàng, đồng thời hành vi truy cập, theo dõi trái phép thông tin riêng tư của người khác là vi phạm pháp luật.',
    excerpt: 'Người muốn xem trộm tin nhắn của người khác lại là người phải chuyển tiền trước, cài file lạ và cấp quyền sâu vào chính điện thoại của mình — đó là điểm đảo ngược nguy hiểm nhất của chiêu trò này.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/dich-vu-hack-zalo-facebook-phan-mem-nghe-len-lua-dao-lo-du-lieu.svg',
    keywords: ['dịch vụ hack zalo facebook lừa đảo', 'phần mềm nghe lén theo dõi người khác', 'đọc trộm tin nhắn zalo facebook', 'công an hà nội cảnh báo hack tài khoản mạng xã hội', 'mua phần mềm gián điệp lộ dữ liệu'],
    tags: ['Lừa đảo', 'Bị hack', 'Rò rỉ dữ liệu'],
    intro: [
      'Chiều 19/11/2026, Công an TP Hà Nội thông tin về tình trạng nhiều tài khoản, hội nhóm trên mạng xã hội công khai quảng cáo dịch vụ “hack Zalo”, “đọc trộm tin nhắn Facebook”, “theo dõi người khác từ xa”, trong đó Công an xã Bình Minh đã chủ động phát hiện, nắm tình hình và khuyến cáo người dân nâng cao cảnh giác. VTV.vn đăng cảnh báo này cùng ngày 19/11/2026.',
      'Bài này ghi lại đúng nội dung cảnh báo chính thức, tách riêng phần phân tích của Crisis Shield. Cảnh báo không công bố số nạn nhân hay số tiền thiệt hại của một vụ việc cụ thể; đây là khuyến cáo phòng ngừa, không phải thông báo kết quả điều tra một vụ án.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Công an TP Hà Nội công bố ngày 19/11/2026',
        bullets: [
          'Lợi dụng tâm lý tò mò và nhu cầu theo dõi thông tin cá nhân của người khác, các đối tượng lập tài khoản, hội nhóm trên mạng xã hội để rao bán phần mềm đọc trộm tin nhắn Zalo, Facebook, nghe lén cuộc gọi, định vị từ xa, quảng cáo khả năng theo dõi bí mật, dễ cài đặt, không bị phát hiện.',
          'Để tạo lòng tin, chúng đăng hình ảnh, video minh họa, dùng tài khoản dùng thử giả, cam kết bảo mật tuyệt đối, thực hiện nhanh chóng. Khi có người liên hệ, đối tượng yêu cầu cung cấp thông tin tài khoản hoặc chuyển tiền trước để mua phần mềm, phí kích hoạt, phí bảo mật, rồi tiếp tục đưa ra lý do thu thêm tiền trước khi chặn liên lạc.',
          'Nguy hiểm hơn, đường link hoặc tệp cài đặt không rõ nguồn gốc có thể chứa mã độc, dụ người mua cấp quyền truy cập sâu vào điện thoại; qua đó đối tượng đánh cắp dữ liệu, mật khẩu, mã OTP, chiếm quyền điều khiển thiết bị và có thể rút tiền trong tài khoản ngân hàng.',
          'Cơ quan công an nhấn mạnh hành vi tự ý truy cập, thu thập, theo dõi trái phép thông tin riêng tư và dữ liệu cá nhân của người khác là vi phạm pháp luật. Cảnh báo dẫn điểm đ khoản 2 Điều 8 Nghị định 363/2026/NĐ-CP, có hiệu lực từ ngày 11/11/2026, về mức phạt tiền 40–60 triệu đồng đối với cá nhân trong trường hợp thu thập dữ liệu trái phép dẫn đến làm rò rỉ thông tin nhạy cảm của người khác; mức xử lý cụ thể do cơ quan có thẩm quyền xác định theo hành vi và hậu quả, không phải mọi người từng liên hệ mua đều tự động bị phạt ở mức này.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức trong cảnh báo ngày 19/11/2026',
        bullets: [
          'Tuyệt đối không tìm mua, cài đặt phần mềm gián điệp, không sử dụng dịch vụ xâm nhập tài khoản trái phép; không chuyển tiền cho các dịch vụ không rõ nguồn gốc.',
          'Không bấm đường link lạ, không tải ứng dụng ngoài kho chính thức, không cung cấp mật khẩu, mã OTP và thông tin ngân hàng cho người khác.',
          'Sử dụng mật khẩu mạnh, bật xác thực hai lớp và thường xuyên kiểm tra lịch sử đăng nhập, thiết bị đang đăng nhập vào các tài khoản cá nhân.',
          'Nếu đã cài tệp lạ hoặc nghi ngờ điện thoại, tài khoản bị xâm nhập: ngắt kết nối mạng, thay đổi mật khẩu bằng thiết bị an toàn, liên hệ ngân hàng để khóa tài khoản khi có nguy cơ mất tiền, lưu giữ bằng chứng và trình báo cơ quan công an gần nhất.',
          'Chủ động nhận diện, cảnh báo người thân và kịp thời thông tin về các tài khoản, hội nhóm có dấu hiệu cung cấp dịch vụ xâm nhập trái phép.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: ba lớp thiệt hại chồng lên nhau',
        paragraphs: [
          'Lớp thứ nhất là tiền phí không có điểm dừng. Vì người mua đang tìm một việc không thể kiểm chứng công khai, bên bán luôn có lý do thu thêm: phí kích hoạt, phí bảo mật, phí mở khóa kết quả. Không có hợp đồng, không có kênh khiếu nại chính thức, và khi người mua chần chừ, đe dọa công khai việc họ từng tìm cách theo dõi người khác là đòn ép rất hiệu quả khiến nhiều người im lặng chuyển tiếp hoặc không dám trình báo.',
          'Lớp thứ hai là chính thiết bị của người mua. Để “xem được” tin nhắn của người khác, người mua thường phải cài tệp lạ, cấp quyền trợ năng, quyền đọc thông báo hoặc đăng nhập tài khoản của mình vào một trang giả. Từ thời điểm đó, người bị theo dõi thật sự là người mua: mật khẩu, mã OTP, tin nhắn ngân hàng và cả danh bạ, hình ảnh trong máy đều có thể bị thu thập. Đây là cùng một cơ chế với các vụ chiếm tài khoản Facebook, Zalo rồi nhắn tin vay tiền bạn bè, chỉ khác mồi nhử ban đầu.',
          'Lớp thứ ba là rủi ro pháp lý và quan hệ. Kể cả khi phần mềm không hoạt động như quảng cáo, việc chủ động tìm cách truy cập trái phép thông tin riêng tư của người khác vẫn để lại dấu vết giao dịch, tin nhắn và tệp đã cài. Nếu dữ liệu của người khác thật sự bị thu thập, chia sẻ hoặc làm rò rỉ, hậu quả không còn dừng ở việc mất tiền cho kẻ lừa đảo. Crisis Shield không hỗ trợ bất kỳ yêu cầu xâm nhập, nghe lén hay theo dõi tài khoản của người khác; phần việc hợp lệ duy nhất ở đây là bảo vệ tài khoản của chính bạn và xử lý hậu quả khi thiết bị của bạn đã bị xâm nhập.',
        ],
      },
      {
        heading: 'Nếu bạn hoặc người thân đã lỡ liên hệ, chuyển tiền hoặc cài tệp lạ',
        bullets: [
          'Dừng chuyển thêm tiền ngay, kể cả khi bị dọa công khai; lưu giữ toàn bộ tin nhắn, số tài khoản nhận tiền, biên lai, đường link và tệp đã cài, không xóa bằng chứng vì xấu hổ.',
          'Ngắt kết nối mạng của thiết bị nghi bị xâm nhập, sau đó dùng một thiết bị sạch khác để đổi mật khẩu email trước, rồi tới Facebook, Zalo và các tài khoản quan trọng, bật xác thực hai yếu tố và đăng xuất khỏi mọi phiên lạ.',
          'Liên hệ ngân hàng ngay nếu đã cung cấp thông tin đăng nhập, mã OTP hoặc thấy giao dịch bất thường; đồng thời kiểm tra các ứng dụng lạ, quyền trợ năng và quyền quản trị thiết bị vừa được cấp.',
          'Thông báo cho bạn bè, người thân rằng tài khoản của bạn có thể bị mạo danh nhắn tin vay tiền, và trình báo cơ quan công an gần nhất kèm bằng chứng đã lưu.',
          'Nếu mục đích ban đầu là lo cho an toàn của con nhỏ hoặc người thân trong gia đình, hãy dùng các tính năng giám sát chính thức của nền tảng và thiết bị với sự minh bạch trong gia đình, thay vì dịch vụ xâm nhập bí mật rao trên hội nhóm.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo ngày 19/11/2026 là khuyến cáo phòng ngừa của Công an TP Hà Nội, không công bố số nạn nhân và không khẳng định mọi quảng cáo phần mềm giám sát đều là lừa đảo; các công cụ quản lý thiết bị hợp lệ cho doanh nghiệp hoặc gia đình vẫn tồn tại trên kho ứng dụng chính thức với điều kiện minh bạch, có sự đồng ý của người được quản lý. Điểm phân biệt nằm ở lời hứa xâm nhập bí mật vào tài khoản người khác, yêu cầu chuyển tiền trước và cài tệp ngoài kho chính thức.',
          'Khi tiền đã chuyển cho đối tượng lừa đảo hoặc thiết bị đã bị cài mã độc, khả năng thu hồi tiền phụ thuộc vào tốc độ báo ngân hàng, trình báo cơ quan công an và quá trình điều tra; không ai có thể bảo đảm lấy lại được, cũng không ai có thể bảo đảm dữ liệu đã bị thu thập sẽ không bị sử dụng tiếp. Việc gỡ tài khoản, hội nhóm quảng cáo dịch vụ xâm nhập phụ thuộc vào quyết định của nền tảng theo chính sách của họ. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn; chi phí đánh giá hồ sơ khôi phục tài khoản bị chiếm quyền được báo riêng qua tin nhắn sau khi xem tình trạng hiện tại, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['dau-hieu-lua-dao-dich-vu-lay-lai-tai-khoan-facebook', 'facebook-bi-hack-doi-email-so-dien-thoai', 'facebook-bi-hack-nhan-tin-vay-tien-ban-be'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, bị chiếm quyền' },
  },

  {
    slug: 'gia-mao-fanpage-khach-san-resort-5-sao-lua-dat-coc-booking',
    kind: 'tin-tuc',
    publishedAt: '2026-12-19T13:55:00+07:00',
    sourceLabel: 'Công an xã Đại Phước, tỉnh Đồng Nai, cảnh báo đăng ngày 07/12/2026',
    sourceUrl: 'http://daiphuoc.dongnai.gov.vn/vi/news/an-ninh-quoc-phong/cong-an-xa-dai-phuoc-canh-bao-thu-doan-gia-mao-fanpage-khach-san-resort-5-sao-de-lua-dao-chiem-doat-tai-san-1931.html',
    title: 'Giả mạo Fanpage khách sạn, resort 5 sao bán combo giá rẻ: công an cảnh báo bẫy đặt cọc rồi “sai cú pháp” chuyển thêm tiền',
    description: 'Ngày 07/12/2026, Công an xã Đại Phước (Đồng Nai) cảnh báo thủ đoạn lập Fanpage giả mạo khách sạn, resort có thương hiệu, sao chép hình ảnh, logo, bán phòng và combo nghỉ dưỡng giá thấp bất thường, nhận tiền đặt cọc rồi dựng lỗi chuyển khoản sai nội dung, sai cú pháp để yêu cầu chuyển thêm tiền, thậm chí gửi link giả mạo đòi mã OTP, mật khẩu ngân hàng.',
    excerpt: 'Fanpage nhiều lượt theo dõi, có dấu tích xác minh cũng chưa bảo chứng cho giao dịch: điểm quyết định là bạn có xác minh qua website, hotline chính thức và đúng tài khoản nhận tiền của khách sạn hay không.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/gia-mao-fanpage-khach-san-resort-5-sao-lua-dat-coc-booking.svg',
    keywords: ['giả mạo fanpage khách sạn resort', 'lừa đảo đặt cọc booking khách sạn', 'fanpage resort 5 sao giả mạo', 'chuyển khoản sai cú pháp lừa đảo', 'công an đại phước cảnh báo giả mạo fanpage'],
    tags: ['Giả mạo thương hiệu', 'Lừa đảo', 'Fanpage'],
    intro: [
      'Ngày 07/12/2026, Công an xã Đại Phước, tỉnh Đồng Nai đăng cảnh báo về thủ đoạn giả mạo Fanpage khách sạn, resort 5 sao để lừa đảo chiếm đoạt tài sản, lợi dụng nhu cầu du lịch, nghỉ dưỡng tăng cao. Đây là cảnh báo phòng ngừa trên trang thông tin điện tử của địa phương, không công bố số nạn nhân hay số tiền thiệt hại của một vụ việc cụ thể.',
      'Bài này ghi lại đúng nội dung cảnh báo chính thức, tách riêng phần phân tích của Crisis Shield cho cả hai phía bị hại: khách đặt phòng bị dụ chuyển cọc, và khách sạn, resort thật bị sao chép thương hiệu để lừa khách của chính mình.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Công an xã Đại Phước công bố ngày 07/12/2026',
        bullets: [
          'Các đối tượng tạo lập Fanpage giả mạo, sao chép hình ảnh, video, logo và thông tin của các khách sạn, resort có thương hiệu, rồi quảng cáo phòng nghỉ cao cấp, combo du lịch, nghỉ dưỡng với mức giá thấp hơn đáng kể so với giá niêm yết.',
          'Để tạo lòng tin, chúng dùng tài khoản mạng xã hội có hình thức chuyên nghiệp, đăng nhiều hình ảnh, phản hồi tích cực, hoặc dùng tài khoản ngân hàng có tên doanh nghiệp, tên đơn vị gần giống tên khách sạn, resort thật để nhận tiền đặt cọc.',
          'Sau khi khách chuyển tiền, đối tượng thông báo phát sinh sự cố như chuyển khoản sai nội dung, sai cú pháp, hệ thống chưa ghi nhận giao dịch hoặc chưa xuất được mã xác nhận đặt phòng, rồi yêu cầu chuyển thêm tiền với lý do hoàn tất thủ tục, xác minh giao dịch hoặc kích hoạt hoàn tiền.',
          'Trong một số trường hợp, đối tượng còn gửi đường link giả mạo, yêu cầu nạn nhân cung cấp mã OTP, mật khẩu ngân hàng hoặc thông tin cá nhân để chiếm quyền kiểm soát tài khoản, tiếp tục chiếm đoạt tài sản.',
          'Cảnh báo nhấn mạnh: Fanpage có nhiều lượt theo dõi, tương tác hoặc dấu tích xác minh không đồng nghĩa mọi thông tin giao dịch trên trang đều an toàn; cần kiểm tra, xác thực qua nhiều nguồn trước khi chuyển tiền.',
        ],
      },
      {
        heading: 'Dấu hiệu nhận biết và khuyến cáo chính thức',
        bullets: [
          'Giá phòng, combo nghỉ dưỡng thấp bất thường so với giá công bố trên các kênh chính thức; liên tục thúc giục đặt cọc ngay để giữ ưu đãi, tạo tâm lý sợ bỏ lỡ.',
          'Fanpage có lịch sử đổi tên nhiều lần, thông tin liên hệ không thống nhất, hình ảnh và nội dung có dấu hiệu sao chép từ trang chính thức. Hãy kiểm tra mục “Tính minh bạch của Trang”, lịch sử đổi tên, thông tin liên hệ và nội dung đăng tải.',
          'Chủ động tìm website chính thức, gọi số hotline được công bố trên website của khách sạn, resort để xác minh chương trình khuyến mãi và thông tin đặt phòng, thay vì chỉ liên hệ qua Fanpage đang quảng cáo.',
          'Đối chiếu tên chủ tài khoản nhận tiền với thông tin đơn vị cung cấp dịch vụ; thận trọng khi bị yêu cầu chuyển vào tài khoản cá nhân hoặc tài khoản không trùng khớp với thông tin đã xác minh.',
          'Tuyệt đối không cung cấp mã OTP, mật khẩu, thông tin đăng nhập ngân hàng; không truy cập link không rõ nguồn gốc và không chuyển thêm tiền theo yêu cầu xác minh, mở khóa hoặc hoàn tiền.',
          'Khi đã chuyển tiền hoặc nghi ngờ bị lừa: dừng mọi giao dịch, liên hệ ngay ngân hàng đề nghị hỗ trợ tra soát, lưu giữ hình ảnh Fanpage, đường link, tin nhắn, số điện thoại, số tài khoản nhận tiền, biên lai giao dịch và trình báo cơ quan Công an gần nhất.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: vì sao bẫy “sai cú pháp” nguy hiểm hơn khoản cọc đầu tiên',
        paragraphs: [
          'Khoản đặt cọc đầu tiên thường được tính toán vừa đủ nhỏ để khách dám chuyển nhanh vì sợ mất ưu đãi. Thiệt hại lớn nằm ở bước thứ hai: thông báo “sai nội dung, sai cú pháp, hệ thống chưa ghi nhận” biến lỗi thành của chính khách, khiến khách muốn sửa sai bằng cách chuyển lại một khoản nữa để “kích hoạt hoàn tiền” khoản đầu. Mỗi lần chuyển thêm đều được hứa là lần cuối, trong khi tiền đã chuyển trước không hề được giữ ở một hệ thống đặt phòng thật nào cả.',
          'Tên tài khoản ngân hàng gần giống tên khách sạn là chi tiết cần đọc kỹ từng chữ. Tên hiển thị gần giống không phải tên pháp nhân của khách sạn; cách kiểm chứng còn giá trị là gọi hotline trên website chính thức — tự bạn tìm, không lấy số từ Fanpage đang bán combo — và hỏi thẳng ba điều: chương trình giá này có thật không, tài khoản nhận cọc chính thức tên là gì, và mã đặt phòng được gửi qua kênh nào.',
          'Dấu tích xác minh và lượt theo dõi cũng không thay được bước xác minh đó. Một Fanpage có thể được đổi tên, đổi nội dung sau khi đã tích lũy tương tác, hoặc sao chép nguyên hình ảnh của trang thật. Lịch sử đổi tên trong mục Tính minh bạch của Trang và sự không thống nhất của số điện thoại, địa chỉ, website giữa các bài đăng là dấu hiệu kiểm tra được trong vài phút trước khi chuyển tiền.',
        ],
      },
      {
        heading: 'Phía khách sạn, resort thật bị giả mạo: làm gì để khách không mất tiền vào trang giả',
        bullets: [
          'Ghim cố định trên Fanpage, website chính thức thông tin duy nhất để đặt phòng: hotline, website, tên tài khoản nhận cọc chính thức, và cảnh báo rõ khách sạn không yêu cầu chuyển thêm tiền vì “sai cú pháp”, không đòi mã OTP, mật khẩu ngân hàng.',
          'Giữ bằng chứng trang giả trước khi báo cáo: đường link Fanpage, ảnh chụp bài quảng cáo kèm thời gian hiển thị, số điện thoại, tài khoản nhận tiền mà trang giả đưa cho khách, nội dung tin nhắn khách chuyển lại. Bằng chứng này phục vụ cả hồ sơ khiếu nại giả mạo thương hiệu với nền tảng và trình báo cơ quan Công an.',
          'Báo cáo Fanpage giả mạo đúng hạng mục giả mạo thương hiệu, kèm tài liệu chứng minh quyền đối với tên, logo và kênh chính thức; đồng thời thông báo công khai để khách đang tìm combo giá rẻ biết kênh thật.',
          'Hướng dẫn khách đã chuyển tiền cho trang giả dừng giao dịch, liên hệ ngân hàng tra soát và trình báo Công an, thay vì hứa hẹn khách sạn sẽ hoàn lại khoản tiền khách chưa từng chuyển cho khách sạn.',
          'Rà soát định kỳ các Fanpage, tài khoản dùng tên gần giống thương hiệu, nhất là trước mùa cao điểm du lịch, lễ tết — thời điểm nhu cầu đặt phòng và tâm lý săn giá rẻ cùng tăng.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo ngày 07/12/2026 là khuyến cáo phòng ngừa của Công an xã Đại Phước, không khẳng định mọi combo nghỉ dưỡng giá rẻ trên Facebook đều là lừa đảo và không công bố số nạn nhân. Khuyến mãi thật vẫn tồn tại; điểm phân biệt là chương trình có xác minh được qua website, hotline chính thức và tài khoản nhận tiền có khớp pháp nhân của khách sạn hay không.',
          'Khi tiền đã chuyển vào tài khoản của đối tượng lừa đảo, khả năng thu hồi phụ thuộc vào tốc độ báo ngân hàng, trình báo cơ quan Công an và quá trình điều tra, truy vết dòng tiền; không ai có thể bảo đảm lấy lại được. Việc gỡ Fanpage giả mạo phụ thuộc vào quyết định của nền tảng theo chính sách của họ và chất lượng bằng chứng hồ sơ. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn; chi phí đánh giá hồ sơ xử lý giả mạo thương hiệu được báo riêng qua tin nhắn sau khi xem tình trạng hiện tại, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'fanpage-bi-doi-ten-khi-bi-chiem-quyen', 'dau-hieu-lua-dao-dich-vu-lay-lai-tai-khoan-facebook'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ xử lý tài khoản giả mạo, nội dung bôi nhọ sai sự thật' },
  },

  {
    slug: 'tao-tai-khoan-facebook-moi-khi-dang-dinh-chi-180-ngay-co-bi-khoa-tiep-khong',
    kind: 'huong-dan',
    publishedAt: '2026-12-19T09:55:00+07:00',
    title: 'Đang bị đình chỉ 180 ngày mà tạo tài khoản Facebook mới: có bị khóa tiếp không, nên làm gì thay thế?',
    description: 'Tài khoản chính bị đình chỉ 180 ngày, nhiều người lập ngay tài khoản mới để liên lạc và bán hàng. Bài này phân tích rủi ro tài khoản mới bị hạn chế, khóa xác minh hoặc liên đới, vì sao không nên dùng tài khoản mới để né quyết định của Meta, và cách giữ liên lạc, Fanpage, khách hàng trong lúc kháng nghị tài khoản chính.',
    excerpt: 'Tài khoản mới không xóa được quyết định đình chỉ của tài khoản chính, và nếu lập để né tránh, nó có thể trở thành tài khoản thứ hai bị khóa.',
    category: 'Đình chỉ / khóa tài khoản',
    readTime: '6 phút',
    image: '/article-images/tao-tai-khoan-facebook-moi-khi-dang-dinh-chi-180-ngay-co-bi-khoa-tiep-khong.svg',
    keywords: ['tạo tài khoản mới khi bị đình chỉ 180 ngày', 'facebook đình chỉ lập nick mới có bị khóa không', 'tài khoản mới bị khóa xác minh danh tính', 'né đình chỉ facebook'],
    tags: ['Đình chỉ 180 ngày', 'Vô hiệu hóa', 'Khóa 282/956'],
    intro: [
      'Khi tài khoản chính hiện thông báo đình chỉ 180 ngày, phản xạ thường gặp nhất là lập ngay một tài khoản mới bằng số điện thoại khác để tiếp tục nhắn tin, đăng bán hàng hoặc giữ Fanpage. Nhu cầu đó có thật, nhưng cách làm này mang hai rủi ro riêng: tài khoản mới dễ bị Meta yêu cầu xác minh, hạn chế tính năng vì chưa có lịch sử tin cậy; và nếu tài khoản mới được dùng để né quyết định đình chỉ, tiếp tục đúng hành vi bị xử lý, nó có thể bị khóa tiếp.',
      'Bài này tách rõ ba việc khác nhau: kháng nghị tài khoản chính trong hạn 180 ngày, duy trì liên lạc hợp lệ trong lúc chờ, và những việc tuyệt đối không nên làm với tài khoản mới vì có thể làm hẹp cơ hội của cả hai tài khoản.',
    ],
    sections: [
      {
        heading: 'Vì sao tài khoản mới lập thường bị kiểm tra gắt hơn',
        bullets: [
          'Tài khoản mới chưa có lịch sử hoạt động, bạn bè, thiết bị và hành vi đăng nhập ổn định; các hành động dồn dập như kết bạn hàng loạt, gửi tin nhắn cho người lạ, đăng bài bán hàng liên tục, tham gia nhiều nhóm trong thời gian ngắn dễ bị hệ thống tự động xếp vào nhóm đáng ngờ.',
          'Dùng lại đúng ảnh đại diện, tên, số điện thoại, email hoặc thiết bị, mạng của tài khoản đang bị đình chỉ khiến hai tài khoản trông giống một người đang né tránh, thay vì một tài khoản độc lập hợp lệ.',
          'Tài khoản mới có thể bị yêu cầu xác minh danh tính dạng khóa kiểm tra (thường được gọi là khóa 282, 956) hoặc bị hạn chế tính năng tạm thời; đây là kiểm tra bảo mật, khác với quyết định đình chỉ 180 ngày của tài khoản chính.',
          'Meta không công bố một quy tắc đơn giản kiểu “cứ lập tài khoản mới là khóa”. Kết quả phụ thuộc vào lý do đình chỉ ban đầu, hành vi trên tài khoản mới và mức độ giống nhau giữa hai tài khoản.',
        ],
      },
      {
        heading: 'Việc không nên làm với tài khoản mới',
        bullets: [
          'Không dùng tài khoản mới để tiếp tục đúng nội dung, hành vi đã khiến tài khoản chính bị đình chỉ: đăng lại nội dung vi phạm, nhắn tin hàng loạt, chạy quảng cáo cho cùng sản phẩm, dịch vụ đang bị xử lý.',
          'Không dùng giấy tờ của người khác, tên giả, ngày sinh giả để lập tài khoản dự phòng; khi bị yêu cầu xác minh, giấy tờ không khớp là điểm khiến tài khoản mới mất luôn.',
          'Không mua tài khoản có sẵn, tài khoản “nuôi” từ dịch vụ lạ: nguồn gốc tài khoản không rõ, có thể bị thu hồi, bị khóa liên đới và kéo theo Fanpage, tài khoản quảng cáo gắn vào nó.',
          'Không dùng tài khoản mới để “kháng nghị hộ”, gửi biểu mẫu thay cho tài khoản chính hoặc mạo danh chính mình ở một danh tính khác; kháng nghị phải đi qua kênh Meta mở cho đúng tài khoản bị đình chỉ.',
          'Không đưa mật khẩu, mã xác thực của bất kỳ tài khoản nào cho dịch vụ hứa “lập nick né khóa, bao không khóa lại”. Crisis Shield không bao giờ hỏi mật khẩu hay mã xác thực.',
        ],
      },
      {
        heading: 'Cách giữ liên lạc và công việc trong lúc chờ kháng nghị',
        bullets: [
          'Ưu tiên số một vẫn là kháng nghị tài khoản chính trong hạn 180 ngày bằng một hồ sơ nhất quán: giấy tờ khớp tên, ngày sinh, ảnh rõ nét, gửi qua đúng nút hoặc biểu mẫu Meta hiển thị.',
          'Thông báo cho khách hàng, đối tác qua kênh bạn đã có sẵn và hợp lệ: Zalo, số điện thoại, email, website, Fanpage còn quản trị được; ghi rõ tài khoản chính đang chờ xem xét và kênh liên lạc tạm thời, tránh để khách bị kẻ giả mạo lợi dụng khoảng trống này.',
          'Nếu Fanpage, BM còn tài khoản quản trị khác truy cập được, kiểm tra và bổ sung người quản trị dự phòng đáng tin cậy ngay, sao lưu danh sách khách hàng, nội dung quan trọng ngoài Facebook.',
          'Nếu buộc phải dùng một tài khoản cá nhân khác của chính bạn cho liên lạc thông thường, hãy dùng thông tin thật, hoạt động chậm và bình thường như một người dùng thật, không sao chép nguyên trạng tài khoản cũ và không dùng nó để né quyết định xử lý.',
          'Ghi lại dòng thời gian: ngày bị đình chỉ, hạn kháng nghị, lần gửi hồ sơ, nguyên văn trả lời của Meta; đây là căn cứ để đánh giá cơ hội thật thay vì gửi trùng nhiều hồ sơ mâu thuẫn.',
        ],
      },
      {
        heading: 'Lỗi làm mất cơ hội của cả hai tài khoản',
        bullets: [
          'Bỏ quên hạn 180 ngày của tài khoản chính vì mải dựng tài khoản mới; hết hạn kháng nghị, cơ hội khôi phục tài khoản gốc hẹp đi rõ rệt.',
          'Đăng nhập, gửi kháng nghị dồn dập từ nhiều thiết bị, nhiều mạng, nhiều biểu mẫu với nội dung khác nhau khiến hồ sơ thiếu nhất quán.',
          'Gắn tài khoản mới vào Fanpage, BM, tài khoản quảng cáo đang có vấn đề mà chưa kiểm tra quyền sở hữu, lịch sử vi phạm của các tài sản đó.',
          'Tin lời hứa “có cổng nội bộ mở cả hai tài khoản trong vài giờ” và trả cọc trước khi được đánh giá tình trạng, hạn kháng nghị, giấy tờ.',
        ],
      },
      {
        heading: 'Giới hạn thật và câu hỏi thường gặp',
        paragraphs: [
          'Không ai ngoài Meta quyết định tài khoản chính có được khôi phục hay tài khoản mới có bị hạn chế hay không. Bài này không hướng dẫn cách né tránh quyết định của nền tảng; hướng bền vững là kháng nghị đúng kênh cho tài khoản chính và duy trì liên lạc bằng kênh hợp lệ trong lúc chờ. Chi phí hỗ trợ đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem tình trạng cụ thể, không báo một giá chung.',
          'Hỏi: tài khoản mới bị yêu cầu xác minh danh tính thì có ảnh hưởng kháng nghị tài khoản chính không? Hai quá trình là hai hồ sơ riêng, nhưng thông tin mâu thuẫn, giấy tờ giả hoặc hành vi né tránh ở tài khoản mới đều không giúp ích cho hồ sơ chính. Hãy xử lý mỗi tài khoản bằng thông tin thật, nhất quán.',
          'Hỏi: có nên xóa tài khoản mới vừa lập không? Nếu tài khoản mới dùng thông tin giả, mua từ người lạ hoặc đã gắn vào Fanpage, BM quan trọng, đừng tự ý xóa trước khi kiểm tra quyền quản trị còn lại; xóa sai có thể làm mất đường truy cập tài sản. Cần đánh giá thứ tự xử lý theo tình trạng cụ thể.',
        ],
      },
    ],
    related: ['facebook-dinh-chi-180-ngay-khang-nghi', 'khoa-facebook-282-956-la-gi', 'dau-hieu-lua-dao-dich-vu-lay-lai-tai-khoan-facebook'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },
  {
    slug: 'quan-tri-vien-duy-nhat-fanpage-bi-dinh-chi-180-ngay',
    kind: 'huong-dan',
    publishedAt: '2026-12-19T09:50:00+07:00',
    title: 'Quản trị viên duy nhất của Fanpage bị đình chỉ 180 ngày: giữ Fanpage, BM và khách hàng thế nào?',
    description: 'Fanpage bán hàng chỉ có một tài khoản quản trị và tài khoản đó bị đình chỉ 180 ngày là tình huống nguy hiểm nhất: không đăng bài, không trả lời khách, không thêm được người quản trị. Bài này hướng dẫn thứ tự kiểm tra quyền còn lại ở BM, tài khoản quảng cáo, kháng nghị tài khoản chính và phòng ngừa mất quyền vĩnh viễn.',
    excerpt: 'Mất tài khoản quản trị duy nhất không đồng nghĩa mất Fanpage ngay, nhưng mỗi ngày chậm kiểm tra quyền còn lại là một ngày rủi ro tăng.',
    category: 'Fanpage / BM',
    readTime: '7 phút',
    image: '/article-images/quan-tri-vien-duy-nhat-fanpage-bi-dinh-chi-180-ngay.svg',
    keywords: ['admin duy nhất fanpage bị đình chỉ 180 ngày', 'mất quản trị fanpage do tài khoản bị khóa', 'fanpage không còn quản trị viên', 'giữ quyền fanpage bm khi bị đình chỉ'],
    tags: ['Đình chỉ 180 ngày', 'Fanpage / BM', 'Mất quyền quản trị'],
    intro: [
      'Nhiều Fanpage bán hàng, Fanpage doanh nghiệp nhỏ chỉ gắn một tài khoản cá nhân làm quản trị viên duy nhất. Khi tài khoản đó bị đình chỉ 180 ngày, chủ Fanpage lập tức không đăng được bài, không trả lời tin nhắn khách, không chạy quảng cáo và cũng không thêm được người quản trị dự phòng theo cách thông thường.',
      'Tình huống này cần xử lý theo thứ tự: kiểm tra xem còn đường truy cập hợp lệ nào khác không, kháng nghị tài khoản chính trong hạn, bảo vệ khách hàng khỏi tài khoản giả mạo nhân lúc Fanpage im lặng, và chuẩn bị hồ sơ chứng minh quyền sở hữu nếu phải gửi yêu cầu qua kênh hỗ trợ doanh nghiệp của Meta.',
    ],
    sections: [
      {
        heading: 'Kiểm tra ngay trong ngày đầu: còn quyền ở đâu?',
        bullets: [
          'Liệt kê mọi tài khoản từng có vai trò trên Fanpage: quản trị viên, biên tập viên, nhân viên cũ, agency, người chạy quảng cáo. Chỉ cần một tài khoản còn quyền quản trị, việc bổ sung quản trị dự phòng và duy trì Fanpage đơn giản hơn rất nhiều.',
          'Kiểm tra Business Manager (BM) sở hữu Fanpage: ai là quản trị viên BM, Fanpage thuộc BM hay chỉ được cấp quyền truy cập, tài khoản quảng cáo và phương thức thanh toán gắn với ai.',
          'Kiểm tra các kênh còn đăng nhập được: ứng dụng quản lý trang trên điện thoại của nhân viên, máy tính cửa hàng, email doanh nghiệp nhận thông báo của Meta. Không dùng phiên đăng nhập của người khác trái phép; chỉ dùng quyền truy cập hợp lệ của chính doanh nghiệp.',
          'Chụp lại bằng chứng hiện trạng: trang Fanpage, vai trò hiển thị, thông báo đình chỉ của tài khoản quản trị, ngày bắt đầu sự cố, tin nhắn khách chưa trả lời. Bằng chứng theo thời gian giúp hồ sơ sau này nhất quán.',
          'Kiểm tra tài khoản quảng cáo: có chiến dịch nào đang chạy, có nợ thanh toán, có giao dịch lạ không; tạm dừng chi tiêu qua kênh còn quyền nếu cần để tránh mất tiền trong lúc không kiểm soát được.',
        ],
      },
      {
        heading: 'Hai đường xử lý chạy song song, không chờ nhau',
        bullets: [
          'Đường một: kháng nghị tài khoản quản trị bị đình chỉ 180 ngày qua đúng nút, biểu mẫu Meta hiển thị, giấy tờ khớp tên, ngày sinh, một hồ sơ nhất quán. Đây thường là đường ngắn nhất để lấy lại quyền Fanpage.',
          'Đường hai: nếu còn quản trị viên BM hoặc quản trị viên Fanpage khác, bổ sung ngay ít nhất một quản trị dự phòng đáng tin cậy, rà soát vai trò của nhân viên cũ, agency và bật xác thực hai yếu tố cho mọi tài khoản quản trị.',
          'Nếu không còn bất kỳ quản trị viên nào truy cập được, chuẩn bị hồ sơ chứng minh mối liên hệ doanh nghiệp với Fanpage: giấy đăng ký kinh doanh, giấy tờ của người đại diện, hóa đơn quảng cáo, email tên miền doanh nghiệp, bằng chứng vận hành Fanpage theo thời gian; gửi qua kênh hỗ trợ doanh nghiệp chính thức của Meta khi kênh đó mở cho trường hợp của bạn.',
          'Không mua tài khoản quản trị, không thuê người lạ “cấp quyền admin” vào Fanpage, không đưa mật khẩu, mã xác thực cho dịch vụ hứa lấy lại quyền trong vài giờ; quyền cấp sai người có thể biến sự cố tạm thời thành mất Fanpage thật.',
        ],
      },
      {
        heading: 'Giữ khách hàng trong lúc Fanpage không trả lời được',
        bullets: [
          'Thông báo trên các kênh còn kiểm soát được — website, Zalo, số điện thoại, email, điểm bán — rằng Fanpage đang tạm gián đoạn quản trị và kênh liên lạc chính thức tạm thời là đâu; ghi rõ doanh nghiệp không yêu cầu khách chuyển tiền vào tài khoản lạ.',
          'Theo dõi tài khoản, Fanpage giả mạo lập ra nhân lúc Fanpage chính im lặng để nhắn tin khách, nhận cọc; giữ bằng chứng đường link, ảnh chụp kèm thời gian trước khi báo cáo giả mạo.',
          'Sao lưu dữ liệu ngoài Facebook: danh sách khách hàng, đơn hàng, nội dung bài viết, hình ảnh sản phẩm; đừng để toàn bộ dữ liệu kinh doanh nằm trong một Fanpage không truy cập được.',
          'Trả lời khách theo thứ tự ưu tiên khi lấy lại quyền: đơn hàng đang chờ, khiếu nại, tin nhắn chứa thông tin thanh toán; đồng thời kiểm tra hộp thư xem có tin nhắn lạ, thay đổi vai trò, thay đổi thông tin Fanpage trong thời gian mất quyền không.',
        ],
      },
      {
        heading: 'Lỗi làm mất cơ hội',
        bullets: [
          'Chỉ tập trung kháng nghị tài khoản cá nhân mà không kiểm tra BM, tài khoản quảng cáo, vai trò của người khác; nhiều trường hợp quyền dự phòng vẫn còn nhưng bị bỏ quên tới khi nhân viên cũ nghỉ việc hẳn.',
          'Để quá hạn kháng nghị 180 ngày của tài khoản quản trị duy nhất; khi tài khoản gốc mất vĩnh viễn, hồ sơ lấy lại Fanpage khó hơn nhiều.',
          'Cấp quyền quản trị cho tài khoản mới lập, tài khoản mua sẵn hoặc người lạ hứa hỗ trợ, khiến Fanpage có thêm một quản trị viên không kiểm soát được.',
          'Không sao lưu bằng chứng sở hữu và lịch sử vận hành; khi Meta yêu cầu chứng minh, doanh nghiệp không còn tài liệu nhất quán để gửi.',
        ],
      },
      {
        heading: 'Giới hạn thật và câu hỏi thường gặp',
        paragraphs: [
          'Quyết định khôi phục tài khoản quản trị và cấp lại quyền Fanpage thuộc về Meta; không đơn vị nào cam kết chắc chắn thay Meta. Cơ hội phụ thuộc vào việc còn quản trị viên dự phòng hay không, Fanpage có thuộc BM của doanh nghiệp không, hạn kháng nghị còn không và hồ sơ chứng minh sở hữu có nhất quán không. Chi phí hỗ trợ được báo riêng qua tin nhắn sau khi đánh giá tình trạng cụ thể.',
          'Hỏi: Fanpage vẫn hiển thị công khai thì có bị xóa không? Fanpage thường vẫn tồn tại khi tài khoản quản trị bị đình chỉ, nhưng bạn không điều hành được và rủi ro giả mạo, mất khách tăng theo thời gian; vẫn hiển thị không có nghĩa là an toàn.',
          'Hỏi: sau khi lấy lại quyền, cần làm gì để không lặp lại? Tối thiểu hai quản trị viên đáng tin cậy, BM thuộc doanh nghiệp, xác thực hai yếu tố cho mọi quản trị viên, email doanh nghiệp nhận thông báo và quy trình bàn giao quyền khi nhân viên nghỉ.',
        ],
      },
    ],
    related: ['mat-quyen-quan-tri-fanpage-bm', 'facebook-dinh-chi-180-ngay-khang-nghi', 'nhan-vien-cu-agency-giu-quyen-fanpage-khong-ban-giao'],
    serviceLink: { href: '/services/mat-quyen-quan-tri-fanpage', label: 'Xem dịch vụ mất quyền quản trị Fanpage' },
  },
  {
    slug: 'video-selfie-khang-nghi-facebook-bi-tu-choi-lan-hai',
    kind: 'huong-dan',
    publishedAt: '2026-12-19T09:45:00+07:00',
    title: 'Video selfie kháng nghị Facebook bị từ chối lần hai: kiểm tra gì trước khi quay lại lần nữa?',
    description: 'Quay video selfie đúng hướng dẫn mà vẫn bị từ chối, nhất là từ lần hai trở đi, thường không nằm ở một lỗi quay đơn lẻ mà ở sự không khớp giữa khuôn mặt, ảnh đại diện, giấy tờ và lịch sử tài khoản. Bài này giúp phân loại nguyên nhân, chuẩn bị lại hồ sơ nhất quán và tránh gửi lặp làm hẹp cơ hội kháng nghị 180 ngày.',
    excerpt: 'Bị từ chối video selfie lần hai là tín hiệu phải dừng quay lặp và kiểm tra toàn bộ hồ sơ, không phải quay thêm thật nhiều lần.',
    category: 'Đình chỉ / khóa tài khoản',
    readTime: '6 phút',
    image: '/article-images/video-selfie-khang-nghi-facebook-bi-tu-choi-lan-hai.svg',
    keywords: ['video selfie facebook bị từ chối lần 2', 'quay video selfie kháng nghị không được chấp nhận', 'xác minh khuôn mặt facebook thất bại', 'đình chỉ 180 ngày video selfie'],
    tags: ['Đình chỉ 180 ngày', 'Video selfie', 'Giấy tờ khớp'],
    intro: [
      'Trong kháng nghị đình chỉ 180 ngày và khóa xác minh danh tính, video selfie là bước Meta dùng để đối chiếu người đang kháng nghị với ảnh, giấy tờ và lịch sử tài khoản. Quay một lần chưa đạt vì thiếu sáng, mờ, sai chuyển động là chuyện thường; nhưng bị từ chối tới lần hai, lần ba thì nguyên nhân thường nằm sâu hơn: khuôn mặt không khớp ảnh đại diện, tài khoản ít ảnh mặt thật, giấy tờ lệch tên, ngày sinh, hoặc hồ sơ các lần gửi mâu thuẫn nhau.',
      'Bài này giúp bạn dừng đúng lúc, phân loại nguyên nhân trước khi quay lại, và chuẩn bị một lần gửi nhất quán thay vì quay lặp theo cảm tính cho tới khi hết hạn kháng nghị.',
    ],
    sections: [
      {
        heading: 'Bốn nhóm nguyên nhân thường gặp khi bị từ chối từ lần hai',
        bullets: [
          'Nhóm kỹ thuật quay: thiếu sáng, ngược sáng, mặt bị che một phần bởi tóc, kính, khẩu trang, mũ; camera mờ, rung; quay quá nhanh, không làm đúng chuyển động Meta yêu cầu trên màn hình; mạng yếu khiến video tải lên bị nén, gián đoạn.',
          'Nhóm không khớp hình ảnh tài khoản: ảnh đại diện là ảnh người khác, ảnh phong cảnh, logo, ảnh đã chỉnh sửa nhiều, hoặc tài khoản gần như không có ảnh mặt thật nào để đối chiếu.',
          'Nhóm không khớp giấy tờ: tên, ngày sinh trên tài khoản lệch giấy tờ tùy thân, dùng giấy tờ của người thân, ảnh giấy tờ mờ, cắt góc; video selfie đúng người nhưng bộ hồ sơ vẫn không nhất quán.',
          'Nhóm lịch sử tài khoản: tài khoản mới lập, ít hoạt động, từng bị hạn chế, từng kháng nghị với thông tin khác nhau; mỗi lần gửi một kiểu khiến hệ thống và người xét duyệt khó xác nhận đây là cùng một chủ tài khoản.',
        ],
      },
      {
        heading: 'Kiểm tra trước khi quay lại: một lượt rà soát đầy đủ',
        bullets: [
          'Đọc nguyên văn thông báo từ chối và yêu cầu hiện tại của Meta: Meta đang yêu cầu quay lại video, bổ sung giấy tờ, hay đã chuyển sang quyết định khác? Chỉ làm đúng bước Meta đang mở, không gửi biểu mẫu lạ bên ngoài.',
          'Đối chiếu ba điểm trên cùng một trang giấy: tên, ngày sinh trên tài khoản; tên, ngày sinh trên giấy tờ; khuôn mặt trong ảnh đại diện, ảnh đăng công khai và người sẽ quay video. Điểm nào lệch, chuẩn bị giải trình đúng sự thật cho điểm đó.',
          'Kiểm tra giấy tờ sẽ gửi kèm: rõ nét, đủ bốn góc, không lóa, không chỉnh sửa; chỉ tải lên biểu mẫu chính thức của Meta, không gửi ảnh giấy tờ qua tin nhắn cho người lạ.',
          'Chuẩn bị điều kiện quay: nơi đủ sáng đều, nền đơn giản, camera ngang tầm mắt, tháo kính râm, khẩu trang, mũ che mặt; làm chậm đúng chuyển động trên màn hình và giữ kết nối mạng ổn định tới khi tải xong.',
          'Ghi lại các lần đã gửi: ngày giờ, nội dung, giấy tờ đã dùng, nguyên văn trả lời; lần gửi tiếp theo phải nhất quán với lịch sử này, không đổi tên, đổi ngày sinh, đổi giấy tờ tùy tiện.',
        ],
      },
      {
        heading: 'Khi nào nên dừng quay lặp và đánh giá lại toàn bộ hồ sơ',
        bullets: [
          'Khi Meta thông báo quyết định là cuối cùng, không còn nút quay lại hay biểu mẫu bổ sung; quay thêm qua đường không chính thức không tạo thêm cơ hội.',
          'Khi nguyên nhân nằm ở giấy tờ không khớp, tài khoản dùng thông tin của người khác hoặc chưa đủ tuổi; quay video rõ hơn không giải quyết được gốc rễ này.',
          'Khi hạn kháng nghị 180 ngày sắp hết; lúc này một hồ sơ đầy đủ, nhất quán quan trọng hơn nhiều lần quay vội, và cần tính cả phương án bảo vệ Fanpage, BM, dữ liệu liên quan.',
          'Khi có dịch vụ đề nghị quay hộ, dùng khuôn mặt, giấy tờ người khác hoặc chỉnh sửa video, ảnh giấy tờ: đây là hành vi gian lận xác minh, có thể khiến tài khoản bị khóa vĩnh viễn. Crisis Shield không bao giờ hỏi mật khẩu hay mã xác thực và không thực hiện các việc này.',
        ],
      },
      {
        heading: 'Lỗi làm mất cơ hội',
        bullets: [
          'Quay lặp liên tục trong thời gian ngắn với cùng điều kiện sai, không thay đổi gì giữa các lần.',
          'Đổi giấy tờ, đổi thông tin giải trình mỗi lần gửi khiến hồ sơ tự mâu thuẫn.',
          'Nhờ người khác quay hộ vì nghĩ khuôn mặt giống nhau là đủ; đối chiếu còn dựa trên giấy tờ và lịch sử tài khoản.',
          'Gửi video, ảnh giấy tờ qua trang giả giao diện Meta hoặc cho dịch vụ lạ qua tin nhắn, vừa mất dữ liệu định danh vừa không vào đúng hồ sơ kháng nghị.',
          'Để hết hạn 180 ngày trong lúc chờ, quay lại mà không theo dõi hạn và kênh trả lời của Meta.',
        ],
      },
      {
        heading: 'Giới hạn thật và câu hỏi thường gặp',
        paragraphs: [
          'Meta không công bố tiêu chí chấm điểm video selfie chi tiết và quyết định cuối cùng thuộc về Meta; không ai cam kết quay đúng một mẹo nào đó là chắc chắn được chấp nhận. Việc làm được là loại bỏ lỗi kỹ thuật, làm hồ sơ nhất quán và gửi qua đúng kênh chính thức trong hạn. Chi phí hỗ trợ đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem tình trạng cụ thể.',
          'Hỏi: tài khoản không có ảnh mặt thật thì video selfie có cơ hội không? Cơ hội phụ thuộc vào giấy tờ và các tín hiệu còn lại của tài khoản; càng ít dấu vết mặt thật, hồ sơ càng cần nhất quán ở giấy tờ và giải trình, và càng không nên gửi lặp nhiều phiên bản khác nhau.',
          'Hỏi: bị từ chối video selfie có nghĩa là bị vô hiệu hóa vĩnh viễn không? Không tự nó kết luận như vậy; cần đọc đúng thông báo hiện tại: còn bước bổ sung, còn hạn kháng nghị hay Meta đã kết luận cuối cùng. Ba tình trạng này có hướng xử lý hoàn toàn khác nhau.',
        ],
      },
    ],
    related: ['anh-giay-to-mo-cat-goc-selfie-khong-duoc-chap-nhan-facebook', 'giay-to-khong-khop-ten-ngay-sinh-khang-nghi-facebook', 'khang-nghi-facebook-bi-tu-choi-con-duong-nao'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },
  {
    slug: 'quang-cao-visa-facebook-file-apk-ma-doc-chiem-dien-thoai-ngan-hang',
    kind: 'tin-tuc',
    publishedAt: '2026-12-19T08:55:00+07:00',
    sourceLabel: 'Phòng An ninh mạng, Công an thành phố Hải Phòng, cảnh báo đăng ngày 18/12/2026',
    sourceUrl: 'https://congan.haiphong.gov.vn/Tin-hoat-dong-cua-CATP/Cai-cach-hanh-chinh/Canh-bao-thu-doan-lua-dao-chiem-doat-tai-san-qua-hinh-thuc-lam-visa-truc-tuyen-198222.html',
    title: 'Quảng cáo làm visa trên Facebook dẫn cài file “thuc thi visa.apk”: công an cảnh báo bị chiếm điện thoại, rút tiền ngân hàng thế nào?',
    description: 'Ngày 18/12/2026, Phòng An ninh mạng Công an TP Hải Phòng cảnh báo thủ đoạn dùng tài khoản Facebook chạy quảng cáo dịch vụ làm visa, chuyển nạn nhân sang Zalo rồi dụ cài file “thuc thi visa.apk” chứa mã độc, thu thập ảnh CCCD, hộ chiếu, sinh trắc khuôn mặt và từ xa chuyển tiền trong tài khoản ngân hàng.',
    excerpt: 'Chuỗi lừa đảo bắt đầu bằng một quảng cáo visa trông bình thường trên Facebook, nhưng điểm quyết định nằm ở bước rời nền tảng: sang Zalo, tải file .apk ngoài kho ứng dụng và gọi video để “xác minh” khuôn mặt.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/quang-cao-visa-facebook-file-apk-ma-doc-chiem-dien-thoai-ngan-hang.svg',
    keywords: ['quảng cáo visa facebook lừa đảo', 'file thuc thi visa apk mã độc', 'lừa đảo làm visa trực tuyến', 'cài apk bị chiếm điện thoại ngân hàng', 'công an hải phòng cảnh báo visa'],
    tags: ['Lừa đảo', 'Giả mạo thương hiệu', 'Rò rỉ dữ liệu', 'Bị hack'],
    intro: [
      'Ngày 18/12/2026, Phòng An ninh mạng, Công an thành phố Hải Phòng đăng cảnh báo về thủ đoạn lợi dụng nhu cầu làm visa du lịch, xuất khẩu lao động để dụ người dân cài đặt ứng dụng chứa mã độc, chiếm quyền điều khiển điện thoại và chiếm đoạt tiền trong tài khoản ngân hàng.',
      'Bài này ghi lại đúng nội dung cảnh báo chính thức, tách riêng phần phân tích của Crisis Shield về từng mắt xích trong chuỗi Facebook – Zalo – file APK – cuộc gọi video, để bạn nhận diện điểm phải dừng lại trước khi thiệt hại xảy ra.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Công an TP Hải Phòng công bố ngày 18/12/2026',
        bullets: [
          'Các đối tượng thường sử dụng tài khoản Facebook chạy quảng cáo dịch vụ làm visa với nhiều ưu đãi hấp dẫn, nhắm vào người có nhu cầu làm visa đi du lịch, xuất khẩu lao động.',
          'Khi người dân liên hệ, đối tượng chuyển sang trao đổi qua Zalo và hướng dẫn nạn nhân dùng điện thoại Android truy cập đường link lạ để tải file có tên “thuc thi visa.apk”, giới thiệu là ứng dụng khai hồ sơ trực tuyến.',
          'Sau khi nạn nhân cài đặt ứng dụng chứa mã độc, đối tượng yêu cầu gửi ảnh căn cước công dân, hộ chiếu, ảnh chân dung, đồng thời hướng dẫn mở tài khoản ngân hàng và nạp tiền vào đó với lý do “chứng minh tài chính”.',
          'Lợi dụng lúc gọi video trực tiếp để thu thập dữ liệu sinh trắc học khuôn mặt, các đối tượng từ xa thao tác chuyển toàn bộ số tiền trong tài khoản của bị hại để chiếm đoạt.',
          'Cảnh báo không công bố số nạn nhân, số tiền thiệt hại hay số tài khoản quảng cáo liên quan; đây là khuyến cáo phòng ngừa, không phải thông báo kết quả điều tra một vụ án cụ thể.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức trong cảnh báo ngày 18/12/2026',
        bullets: [
          'Cảnh giác khi giao dịch với các tài khoản lạ trên mạng xã hội; lưu ý các cảnh báo về tài khoản nghi vấn lừa đảo trên ứng dụng Zalo. Khi có nhu cầu làm visa, liên hệ trực tiếp các cơ quan chức năng hoặc đơn vị dịch vụ uy tín, hợp pháp.',
          'Tuyệt đối không truy cập đường link lạ, không tải và cài đặt ứng dụng không rõ nguồn gốc, đặc biệt là các file có định dạng .apk.',
          'Không cung cấp thông tin cá nhân, hình ảnh căn cước công dân, hộ chiếu hay mã OTP cho người lạ.',
          'Khi phát hiện điện thoại có dấu hiệu bị chiếm quyền điều khiển, lập tức tắt nguồn, ngắt kết nối Wi-Fi và tháo SIM để cắt đứt đường truyền với đối tượng lừa đảo, sau đó trình báo ngay cho cơ quan Công an gần nhất.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: bốn mắt xích, chỉ cần cắt một mắt xích là chuỗi gãy',
        paragraphs: [
          'Mắt xích đầu tiên là quảng cáo trên Facebook. Việc một dịch vụ xuất hiện dưới dạng quảng cáo, có Fanpage, có hình ảnh hồ sơ, vé máy bay hay lời hứa đậu visa không tự nó chứng minh đơn vị đó hợp pháp: tài khoản chạy quảng cáo có thể là tài khoản mới lập hoặc giả mạo thương hiệu du lịch, tư vấn du học, xuất khẩu lao động có thật. Uy tín phải kiểm tra ở ngoài quảng cáo — tên pháp nhân, địa chỉ, kênh liên hệ chính thức — chứ không nằm ở số lượt thích hay bình luận dưới bài quảng cáo.',
          'Mắt xích thứ hai là bước chuyển sang Zalo và gửi link tải file. Đây là dấu hiệu phân biệt rõ nhất trong cảnh báo của Công an TP Hải Phòng: một quy trình khai hồ sơ visa hợp lệ không cần bạn cài một file .apk gửi qua tin nhắn. File cài đặt ngoài kho ứng dụng chính thức là nơi mã độc đi vào điện thoại, và từ thời điểm cài đặt, mọi bước “xác minh” sau đó đều diễn ra trên một thiết bị có thể đã bị theo dõi, điều khiển từ xa.',
          'Mắt xích thứ ba là bộ hồ sơ giấy tờ kèm yêu cầu nạp tiền “chứng minh tài chính”. Ảnh CCCD, hộ chiếu, ảnh chân dung là dữ liệu định danh khó thu hồi một khi đã gửi đi; còn việc mở tài khoản mới và nạp tiền theo hướng dẫn của người lạ biến một tài khoản sạch thành nơi tập trung tiền để đối tượng thao tác. Yêu cầu nạp tiền vào tài khoản do chính bên “dịch vụ” hướng dẫn mở, thay vì nộp phí qua kênh thanh toán rõ ràng của đơn vị có pháp nhân, là điểm phải dừng lại.',
          'Mắt xích cuối là cuộc gọi video thu thập sinh trắc học khuôn mặt. Nhiều người nghĩ gọi video thấy mặt thật là đã kiểm chứng được đối phương, nhưng trong thủ đoạn này cuộc gọi video chính là công cụ thu thập dữ liệu khuôn mặt của nạn nhân để phục vụ thao tác chuyển tiền. Thấy mặt người tư vấn không bảo chứng cho file bạn đã cài hay tài khoản bạn đã nạp tiền.',
        ],
      },
      {
        heading: 'Đã bấm link, đã cài file hoặc đã gửi giấy tờ: thứ tự xử lý ngay',
        bullets: [
          'Nếu điện thoại có dấu hiệu bị chiếm quyền — tự thao tác, không tắt được ứng dụng lạ, ngân hàng báo giao dịch không phải của bạn: làm đúng khuyến cáo chính thức, tắt nguồn, ngắt Wi-Fi, tháo SIM, rồi trình báo cơ quan Công an gần nhất. Đừng cố “gỡ ứng dụng” trong lúc đối tượng còn đang kết nối điều khiển máy.',
          'Từ một thiết bị khác an toàn, liên hệ ngay ngân hàng qua số chính thức để khóa tài khoản, thẻ và dịch vụ ngân hàng điện tử liên quan; giữ lại sao kê, thông báo giao dịch làm bằng chứng.',
          'Đổi mật khẩu các tài khoản quan trọng — email trước, rồi Facebook, Zalo, ngân hàng — từ thiết bị sạch, bật xác thực hai yếu tố và đăng xuất khỏi mọi phiên đăng nhập lạ. Điện thoại đã cài mã độc không nên tiếp tục dùng cho ngân hàng cho tới khi được kiểm tra, cài đặt lại đúng cách.',
          'Lưu lại bằng chứng trước khi chặn: đường link quảng cáo, tên tài khoản Facebook, số Zalo, file .apk đã nhận, lịch sử trò chuyện, biên lai chuyển tiền. Đây là dữ liệu cơ quan chức năng và nền tảng cần để truy vết, gỡ tài khoản giả mạo.',
          'Báo cáo tài khoản, Fanpage quảng cáo visa giả mạo trên Facebook đúng hạng mục giả mạo, lừa đảo, đồng thời cảnh báo người thân không liên hệ tiếp với số Zalo đó. Nếu thương hiệu của doanh nghiệp bạn bị dùng để chạy quảng cáo kiểu này, giữ bằng chứng quảng cáo kèm thời gian hiển thị trước khi báo cáo để hồ sơ khiếu nại bảo vệ thương hiệu có căn cứ.',
          'Không đưa thêm tiền, mã OTP hay giấy tờ cho bất kỳ ai hứa “thu hồi tiền bị lừa” qua tin nhắn: sau một vụ chiếm đoạt, nạn nhân thường bị nhắm tiếp bởi lớp lừa đảo dịch vụ lấy lại tiền, lấy lại tài khoản.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo ngày 18/12/2026 là khuyến cáo phòng ngừa của Phòng An ninh mạng, Công an TP Hải Phòng, không công bố số nạn nhân và không khẳng định mọi quảng cáo dịch vụ visa trên Facebook đều là lừa đảo. Dịch vụ visa hợp pháp vẫn tồn tại; điểm cần kiểm tra là pháp nhân của đơn vị, kênh nộp hồ sơ, thanh toán chính thức và việc có bị yêu cầu cài file .apk hay nạp tiền “chứng minh tài chính” theo hướng dẫn qua Zalo hay không.',
          'Khi tiền đã bị chuyển khỏi tài khoản, khả năng thu hồi phụ thuộc vào tốc độ báo ngân hàng, trình báo cơ quan Công an và quá trình điều tra, truy vết dòng tiền; không ai có thể bảo đảm lấy lại được. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn; chi phí đánh giá hồ sơ xử lý tài khoản giả mạo được báo riêng qua tin nhắn sau khi xem tình trạng hiện tại, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'facebook-bi-hack-nhan-tin-vay-tien-ban-be', 'dau-hieu-lua-dao-dich-vu-lay-lai-tai-khoan-facebook'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ xử lý tài khoản giả mạo, nội dung bôi nhọ sai sự thật' },
  },
  {
    slug: 'dang-anh-cccd-ve-may-bay-lich-trinh-facebook-zalo-lo-thong-tin-ca-nhan',
    kind: 'tin-tuc',
    publishedAt: '2026-12-19T03:55:00+07:00',
    sourceLabel: 'Công an tỉnh Vĩnh Long, cảnh báo “Đừng tự biến mình thành mục tiêu của tội phạm mạng” (báo chí đăng lại ngày 18/12/2026)',
    sourceUrl: 'https://congan.vinhlong.gov.vn/canh-bao-phuong-thuc-thu-doan-cua-toi-pham/dung-tu-bien-minh-thanh-muc-tieu-cua-toi-pham-mang-8607.html',
    title: 'Đăng ảnh CCCD, vé máy bay, lịch trình lên Facebook, Zalo: công an cảnh báo bị ghép thành hồ sơ lừa đảo thế nào?',
    description: 'Công an tỉnh Vĩnh Long cảnh báo không chỉ mật khẩu, mã OTP mới làm lộ thông tin cá nhân: ảnh căn cước công dân, số điện thoại, địa chỉ, hình ảnh gia đình và lịch trình vắng nhà đăng công khai trên Facebook, Zalo có thể bị thu thập để giả danh vay tiền, tạo cuộc gọi AI giả mạo hoặc lập tài khoản giả.',
    excerpt: 'Người gọi lừa đảo biết đúng tên, ngày sinh, địa chỉ của bạn chưa chắc là cán bộ thật — những mảnh thông tin đó có thể lấy ngay từ chính trang Facebook, Zalo để chế độ công khai của bạn.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/dang-anh-cccd-ve-may-bay-lich-trinh-facebook-zalo-lo-thong-tin-ca-nhan.svg',
    keywords: ['đăng ảnh cccd lên facebook', 'lộ thông tin cá nhân facebook zalo', 'công an vĩnh long cảnh báo tội phạm mạng', 'giả danh vay tiền bằng thông tin cá nhân', 'cuộc gọi ai giả mạo giọng nói'],
    tags: ['Rò rỉ dữ liệu', 'Lừa đảo', 'Giả mạo thương hiệu'],
    intro: [
      'Công an tỉnh Vĩnh Long vừa đăng cảnh báo với tiêu đề “Đừng tự biến mình thành mục tiêu của tội phạm mạng”, được báo chí đăng lại ngày 18/12/2026. Điểm chính của cảnh báo: đừng nghĩ chỉ khi cung cấp mật khẩu hoặc mã OTP thì thông tin cá nhân mới bị lộ — ngay cả những gì vô tình chia sẻ trên mạng xã hội cũng có thể bị khai thác.',
      'Bài này ghi lại đúng nội dung cảnh báo chính thức, tách riêng phần phân tích của Crisis Shield về cách các mảnh thông tin công khai bị ghép lại thành kịch bản giả danh, và việc cần rà soát ngay trên tài khoản Facebook, Zalo của bạn.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Công an tỉnh Vĩnh Long công bố',
        bullets: [
          'Ảnh căn cước công dân, giấy phép lái xe, hộ chiếu không nên tùy tiện công khai: có thể bị thu thập, sử dụng trái phép để giả mạo danh tính hoặc phục vụ hành vi gian lận.',
          'Số điện thoại, địa chỉ nhà, nơi làm việc giúp đối tượng có thêm thông tin để gọi điện giả danh, gửi tin nhắn lừa đảo hoặc tiếp cận người thân.',
          'Thông tin tài khoản ngân hàng, mã OTP, mật khẩu là dữ liệu đặc biệt quan trọng, tuyệt đối không cung cấp cho người khác dưới bất kỳ hình thức nào.',
          'Hình ảnh con cái, gia đình, người thân có thể bị sao chép, sử dụng trái phép hoặc khai thác để dựng lên những câu chuyện giả mạo nhằm lừa đảo.',
          'Lịch trình đi lại, thời gian vắng nhà: đăng công khai kế hoạch đi xa, địa điểm đang có mặt có thể vô tình tiết lộ thói quen sinh hoạt và tình trạng vắng nhà.',
          'Cảnh báo không công bố số vụ việc hay số nạn nhân cụ thể; đây là khuyến cáo phòng ngừa, không phải thông báo về một vụ án đã khởi tố.',
        ],
      },
      {
        heading: 'Kẻ xấu dùng thông tin công khai đó để làm gì, theo cảnh báo?',
        bullets: [
          'Thu thập thông tin trên Facebook, Zalo để giả danh người thân, bạn bè nhắn tin vay tiền.',
          'Sử dụng hình ảnh, giọng nói để tạo cuộc gọi giả mạo bằng công nghệ AI.',
          'Giả danh nhân viên ngân hàng, cơ quan Công an hoặc cơ quan chức năng, đưa ra những thông tin cá nhân chính xác để tạo lòng tin rồi yêu cầu cung cấp mã OTP, mật khẩu hoặc chuyển tiền.',
          'Sử dụng hình ảnh, thông tin cá nhân của người khác để lập tài khoản mạng xã hội giả mạo, thực hiện hành vi lừa đảo.',
          'Cảnh báo nhấn mạnh: khi đối tượng nắm được một số thông tin chính xác, cuộc gọi hay tin nhắn lừa đảo có thể trở nên rất đáng tin — đừng vội tin chỉ vì người gọi biết tên, ngày sinh, địa chỉ hoặc một số thông tin riêng tư của mình.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức để tự bảo vệ',
        bullets: [
          'Hạn chế đăng tải hình ảnh giấy tờ tùy thân, thông tin tài khoản và dữ liệu cá nhân lên mạng xã hội.',
          'Cài đặt quyền riêng tư đối với tài khoản Facebook, Zalo; chỉ cho phép người quen xem những thông tin cần thiết.',
          'Không công khai số điện thoại, địa chỉ nhà, lịch trình cá nhân nếu không thực sự cần thiết.',
          'Sử dụng mật khẩu mạnh, khác nhau cho từng tài khoản quan trọng và bật xác thực hai yếu tố.',
          'Không nhấp vào đường link lạ, không cài đặt ứng dụng không rõ nguồn gốc; tuyệt đối không cung cấp mật khẩu, mã OTP, mã xác thực cho bất kỳ ai qua điện thoại, tin nhắn hoặc mạng xã hội.',
          'Thường xuyên kiểm tra tài khoản, thay đổi mật khẩu khi có dấu hiệu bất thường; thông báo ngay cho ngân hàng và cơ quan chức năng khi phát hiện bị chiếm đoạt thông tin hoặc tài sản.',
          'Kiểm tra lại tài khoản đã công khai những gì: ảnh giấy tờ tùy thân; số điện thoại, địa chỉ nhà, nơi làm việc; thông tin tài khoản ngân hàng; hình ảnh con cái, người thân kèm thông tin riêng tư; lịch trình đi xa; danh sách bạn bè và thông tin cá nhân đang để chế độ công khai.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: vì sao từng mảnh nhỏ lại nguy hiểm khi ghép lại?',
        paragraphs: [
          'Một bức ảnh CCCD riêng lẻ, một tấm vé máy bay riêng lẻ hay một bài đăng “cả nhà đi du lịch” riêng lẻ trông đều vô hại. Rủi ro nằm ở phép ghép: họ tên và ngày sinh từ giấy tờ, số điện thoại từ trang cá nhân, nơi làm việc từ phần giới thiệu, lịch vắng nhà từ bài đăng du lịch, gương mặt và giọng nói từ video công khai. Ghép đủ mảnh, kẻ lừa đảo có sẵn kịch bản giả danh người thân vay tiền, cuộc gọi AI giả giọng, hoặc cuộc gọi giả danh cơ quan chức năng đọc đúng thông tin của bạn để tạo lòng tin — đúng các kịch bản cảnh báo của Công an tỉnh Vĩnh Long liệt kê.',
          'Điểm cần đổi trong thói quen kiểm chứng: “người gọi biết đúng thông tin của tôi” không còn là bằng chứng họ là người thật của cơ quan đó. Thông tin đúng có thể đến từ chính những gì bạn đã công khai. Cách kiểm chứng còn giá trị là kênh liên lạc: tự gọi lại số chính thức của ngân hàng, cơ quan qua số công bố công khai, hoặc hỏi người thân qua một kênh khác ngoài cuộc gọi, tin nhắn đang yêu cầu chuyển tiền.',
          'Xóa bài đăng cũ vẫn nên làm ngay, nhưng cần hiểu giới hạn mà cảnh báo đã nêu: thông tin cá nhân một khi đã phát tán trên không gian mạng thì rất khó kiểm soát việc sao chép, lưu trữ và sử dụng trái phép. Vì vậy thứ tự đúng là khóa quyền riêng tư và gỡ nội dung nhạy cảm trước, đồng thời coi phần thông tin đã từng công khai là “đã có thể bị người lạ biết” khi đánh giá mọi cuộc gọi, tin nhắn lạ sau này.',
          'Với chủ Fanpage, doanh nghiệp nhỏ, rủi ro còn thêm một lớp: thông tin cá nhân công khai của quản trị viên — số điện thoại, nơi làm việc, lịch đi lại — là nguyên liệu để giả danh chính chủ shop, nhân viên hoặc đối tác, rồi dẫn tới yêu cầu chuyển tiền, gửi mã xác thực hay bấm link “xác minh Fanpage”. Rà soát quyền riêng tư tài khoản cá nhân của quản trị viên là một phần của bảo mật Fanpage, không phải việc riêng tư tách rời.',
        ],
      },
      {
        heading: 'Rà soát 15 phút trên Facebook, Zalo sau khi đọc cảnh báo này',
        bullets: [
          'Tìm lại các bài đăng, ảnh bìa, ảnh đại diện cũ có ảnh CCCD, giấy phép lái xe, hộ chiếu, vé máy bay, thẻ lên máy bay, hóa đơn có địa chỉ: xóa hoặc chuyển về chế độ chỉ mình tôi, không chỉ che một phần rồi đăng lại.',
          'Kiểm tra phần giới thiệu trang cá nhân: số điện thoại, địa chỉ nhà, nơi làm việc, ngày sinh đầy đủ, danh sách bạn bè — thu hẹp về bạn bè hoặc chỉ mình tôi nếu không có lý do công khai.',
          'Xem lại bài đăng lịch trình du lịch, check-in thời gian thực: cân nhắc đăng sau khi đã về, và không công khai thời gian nhà vắng người.',
          'Bật xác thực hai yếu tố, đổi mật khẩu nếu đang dùng chung một mật khẩu cho nhiều tài khoản quan trọng, và kiểm tra lịch sử đăng nhập, thiết bị đang dùng tài khoản.',
          'Thống nhất trước với gia đình một cách kiểm chứng khi có tin nhắn, cuộc gọi vay tiền gấp: gọi lại qua số đã lưu hoặc hỏi một chi tiết chỉ người trong nhà biết, trước khi chuyển bất kỳ khoản nào.',
          'Nếu phát hiện tài khoản giả mạo dùng ảnh, thông tin của mình: giữ ảnh chụp màn hình kèm đường link tài khoản giả, báo cáo đúng hạng mục giả mạo của nền tảng và trình báo cơ quan Công an khi có dấu hiệu bị thu thập, sử dụng thông tin trái phép hoặc nguy cơ bị lừa đảo, như khuyến cáo trong cảnh báo.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo của Công an tỉnh Vĩnh Long là khuyến cáo phòng ngừa, không công bố số nạn nhân và không khẳng định mọi thông tin công khai đều sẽ bị khai thác. Mục đích của việc rà soát là giảm nguyên liệu cho kịch bản giả danh, không phải đảm bảo tuyệt đối không bị nhắm tới.',
          'Nếu tài khoản giả mạo đã xuất hiện hoặc nội dung bôi nhọ đã lan truyền, việc gỡ bỏ phụ thuộc vào quyết định của nền tảng theo chính sách của họ và bằng chứng hồ sơ khiếu nại. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn; chi phí đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem tình trạng hiện tại, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'facebook-bi-hack-nhan-tin-vay-tien-ban-be', 'dau-hieu-lua-dao-dich-vu-lay-lai-tai-khoan-facebook'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ xử lý tài khoản giả mạo, nội dung bôi nhọ sai sự thật' },
  },
  {
    slug: 'canh-bao-link-de-thi-mien-phi-gia-mao-chiem-tai-khoan-facebook',
    kind: 'tin-tuc',
    publishedAt: '2026-12-18T22:55:00+07:00',
    sourceLabel: 'Công an tỉnh An Giang, cảnh báo ngày 14/12/2026',
    sourceUrl: 'https://congan.angiang.gov.vn/canh-giac-thu-doan-lua-dao-qua-duong-link-tai-lieu-hoc-tap-de-thi-mien-phi',
    title: 'Link “đề thi miễn phí” giả mạo chiếm tài khoản Facebook: công an cảnh báo học sinh, phụ huynh điều gì?',
    description: 'Ngày 14/12/2026, Công an tỉnh An Giang cảnh báo thủ đoạn phát tán link “tải trọn bộ đề thi miễn phí” trong nhóm học tập trên Facebook, Zalo, dẫn tới trang giả mạo giao diện Facebook để lấy tên đăng nhập, mật khẩu và mã OTP. Cách nhận diện và xử lý nếu đã lỡ nhập thông tin.',
    excerpt: 'Mồi nhử không phải tin nhắn lạ từ người không quen: đó là bài đăng tài liệu học tập trong chính nhóm học tập quen thuộc. Trang đích trông giống Facebook nhưng yêu cầu cả mật khẩu lẫn mã OTP — hai thứ không trang tài liệu nào có lý do để hỏi.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/canh-bao-link-de-thi-mien-phi-gia-mao-chiem-tai-khoan-facebook.svg',
    keywords: ['link đề thi miễn phí giả mạo', 'lừa đảo chiếm tài khoản facebook học sinh', 'trang facebook giả mạo lấy otp', 'tài liệu học tập miễn phí lừa đảo', 'khôi phục facebook bị hack'],
    tags: ['Bị hack', 'Lừa đảo', 'Giả mạo thương hiệu'],
    intro: [
      'Ngày 14/12/2026, Công an tỉnh An Giang đăng cảnh báo về thủ đoạn lừa đảo qua đường link tài liệu học tập, đề thi miễn phí. Theo cơ quan này, các đối tượng lợi dụng nhu cầu tìm tài liệu ôn luyện của học sinh, phát tán đường link giả mạo trên mạng xã hội để đánh cắp thông tin đăng nhập và chiếm đoạt tài khoản cá nhân.',
      'Bài này ghi lại đúng nội dung cảnh báo chính thức của Công an tỉnh An Giang, tách riêng phần phân tích của Crisis Shield về dấu hiệu nhận diện và thứ tự xử lý khi đã lỡ nhập mật khẩu hay mã OTP vào trang giả mạo.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức Công an tỉnh An Giang công bố ngày 14/12/2026',
        bullets: [
          'Mồi nhử thường mang nội dung hấp dẫn như “Tải trọn bộ đề thi miễn phí”, “Đề cương ôn tập mới nhất” hay “Tài liệu học tập miễn phí”, được đăng hoặc chia sẻ tại các hội, nhóm học tập trên Facebook, Zalo và các nền tảng mạng xã hội khác.',
          'Khi người dùng nhấp vào đường link, hệ thống chuyển hướng tới một trang web giả mạo có giao diện tương tự Facebook, yêu cầu nhập tên đăng nhập, mật khẩu và mã xác thực OTP.',
          'Sau khi thu thập được các thông tin này, đối tượng nhanh chóng chiếm quyền kiểm soát tài khoản, dùng tài khoản bị chiếm để nhắn tin mạo danh chủ tài khoản lừa vay tiền người thân, bạn bè.',
          'Ngoài ra, theo cảnh báo, chúng còn có thể khai thác tin nhắn, hình ảnh và thông tin riêng tư trong tài khoản để đe dọa, tống tiền hoặc thực hiện hành vi vi phạm pháp luật khác.',
          'Cảnh báo không công bố số vụ việc hay số nạn nhân cụ thể; đây là khuyến cáo phòng ngừa, không phải thông báo về một vụ án đã khởi tố.',
        ],
      },
      {
        heading: 'Khuyến cáo chính thức trong cảnh báo ngày 14/12/2026',
        bullets: [
          'Không truy cập đường link lạ, link rút gọn hoặc đường link không rõ nguồn gốc, kể cả khi được chia sẻ trong các hội nhóm học tập.',
          'Không cung cấp tên đăng nhập, mật khẩu, mã OTP hoặc mã xác thực cho bất kỳ cá nhân, tổ chức hay trang web không đáng tin cậy nào.',
          'Chỉ đăng nhập Facebook qua ứng dụng chính thức hoặc truy cập trực tiếp địa chỉ www.facebook.com.',
          'Kích hoạt xác thực hai yếu tố, thường xuyên kiểm tra lịch sử đăng nhập và các thiết bị đang sử dụng tài khoản.',
          'Không chuyển tiền hoặc làm theo yêu cầu của đối tượng khi bị đe dọa phát tán hình ảnh, thông tin cá nhân.',
          'Nếu đã truy cập link giả mạo hoặc bị chiếm quyền: bình tĩnh, không làm theo yêu cầu của đối tượng, không chuyển thêm tiền; nhanh chóng khôi phục tài khoản, đổi mật khẩu, đăng xuất khỏi thiết bị lạ; lưu giữ tin nhắn, hình ảnh, đường link liên quan; thông báo cho gia đình, thầy cô và trình báo cơ quan Công an gần nhất.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: vì sao mồi “tài liệu miễn phí” dễ trúng?',
        paragraphs: [
          'Thủ đoạn này không cần tài khoản của bạn có giá trị đặc biệt. Giá trị nằm ở danh sách bạn bè và uy tín sẵn có: một tin nhắn vay tiền gửi từ đúng tài khoản thật của học sinh tới bạn bè, người thân đáng tin hơn nhiều so với tài khoản lạ. Đó là lý do cảnh báo của Công an tỉnh An Giang nhấn mạnh kịch bản mạo danh vay tiền ngay sau khi chiếm được tài khoản.',
          'Điểm yếu thứ hai là ngữ cảnh nhóm học tập. Link được chia sẻ trong nhóm quen thuộc dễ được hiểu là “bạn trong nhóm đã kiểm tra rồi”, trong khi thực tế tài khoản đăng link có thể là tài khoản giả mạo hoặc chính một nạn nhân trước đó bị chiếm quyền. Nguồn gốc quen thuộc của nơi đăng không bảo chứng cho trang đích.',
          'Dấu hiệu phân biệt rõ nhất nằm ở yêu cầu đăng nhập. Tải một tệp tài liệu không bao giờ cần mật khẩu Facebook, và càng không cần mã OTP: mã OTP chỉ dùng để xác nhận chính bạn đang đăng nhập vào tài khoản của bạn trên kênh chính thức. Bất kỳ trang nào ngoài ứng dụng Facebook chính thức hoặc www.facebook.com hỏi hai thứ này đều phải dừng lại ngay, dù giao diện giống đến đâu.',
          'Xác thực hai yếu tố vẫn cần bật, nhưng cần hiểu đúng giới hạn: nếu bạn tự nhập cả mật khẩu lẫn mã OTP vào trang giả mạo, kẻ lừa đảo có thể dùng ngay bộ thông tin đó trong thời gian mã còn hiệu lực. Lớp bảo vệ quyết định ở đây là không nhập thông tin vào trang lạ, chứ không chỉ là bật thêm một tính năng.',
        ],
      },
      {
        heading: 'Đã lỡ nhập mật khẩu hoặc mã OTP: thứ tự xử lý trong giờ đầu',
        bullets: [
          'Mở ứng dụng Facebook chính thức hoặc www.facebook.com trên thiết bị quen thuộc, đổi mật khẩu ngay và chọn đăng xuất khỏi mọi thiết bị khác nếu Meta hiển thị tùy chọn này. Không đổi mật khẩu qua chính đường link vừa bấm.',
          'Kiểm tra email và số điện thoại liên kết với tài khoản: nếu đã bị đổi, ưu tiên đường khôi phục tài khoản bị hack của Meta từ thiết bị và mạng quen thuộc, đồng thời bảo vệ hộp thư email liên kết trước.',
          'Bật hoặc kiểm tra lại xác thực hai yếu tố bằng ứng dụng xác thực; rà soát lịch sử đăng nhập và gỡ mọi phiên, thiết bị không nhận ra.',
          'Báo ngay cho bạn bè, người thân qua kênh khác rằng tài khoản có thể bị mạo danh vay tiền, để không ai chuyển khoản theo tin nhắn từ tài khoản đó trong lúc chờ xử lý.',
          'Lưu lại đường link giả mạo, ảnh chụp bài đăng, tin nhắn đe dọa (nếu có) và trình báo cơ quan Công an gần nhất như khuyến cáo ngày 14/12/2026; nếu bị đe dọa phát tán hình ảnh, không chuyển tiền theo yêu cầu.',
          'Không đưa mật khẩu, mã OTP hay ảnh giấy tờ cho người lạ hứa lấy lại tài khoản nhanh qua tin nhắn: đó là lớp lừa đảo thứ hai thường xuất hiện ngay sau khi nạn nhân đăng bài cầu cứu.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Cảnh báo ngày 14/12/2026 là khuyến cáo phòng ngừa của Công an tỉnh An Giang, không công bố số nạn nhân và không khẳng định mọi link tài liệu học tập đều là lừa đảo. Tài liệu thật vẫn được chia sẻ hợp lệ trong nhiều nhóm học tập; điểm cần kiểm tra là trang đích có đòi đăng nhập Facebook hay mã OTP hay không.',
          'Khả năng khôi phục tài khoản đã bị chiếm phụ thuộc vào việc email, số điện thoại liên kết còn kiểm soát được hay không và quyết định của Meta theo quy trình chính thức. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn; chi phí đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem tình trạng hiện tại của tài khoản, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['facebook-bi-hack-doi-email-so-dien-thoai', 'facebook-bi-hack-nhan-tin-vay-tien-ban-be', 'facebook-bi-hack-mat-ca-email-so-dien-thoai'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack, chiếm quyền' },
  },
  {
    slug: 'meta-cam-ket-khang-nghi-15-ngay-canada-tai-khoan-bi-hack-vo-hieu-hoa',
    kind: 'tin-tuc',
    publishedAt: '2026-12-18T17:55:00+07:00',
    sourceLabel: 'Văn phòng Ủy viên Quyền riêng tư Canada (OPC), thông cáo ngày 03/12/2026',
    sourceUrl: 'https://www.priv.gc.ca/en/opc-news/news-and-announcements/2026/nr-c_261203/',
    title: 'Meta cam kết trả lời phần lớn kháng nghị trong 15 ngày tại Canada: người dùng Việt Nam hiểu đúng điều gì?',
    description: 'Ngày 03/12/2026, cơ quan bảo vệ quyền riêng tư Canada công bố cam kết của Meta: dễ tìm đường kháng nghị hơn, giải thích rõ lý do đình chỉ, cho kiểm tra trạng thái hồ sơ và trả lời phần lớn trường hợp trong 15 ngày sau khi đủ thông tin. Cam kết này áp dụng tại Canada, không phải bảo đảm khôi phục cho mọi tài khoản.',
    excerpt: 'Điểm đáng chú ý không chỉ là mốc 15 ngày: Meta còn cam kết cho người dùng kiểm tra trạng thái kháng nghị và biết rõ hơn vì sao tài khoản bị đình chỉ. Nhưng phạm vi là Canada và đồng hồ chỉ chạy khi hồ sơ đã đủ thông tin Meta yêu cầu.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/meta-cam-ket-khang-nghi-15-ngay-canada-tai-khoan-bi-hack-vo-hieu-hoa.svg',
    keywords: ['meta kháng nghị 15 ngày', 'kháng nghị facebook bao lâu có kết quả', 'kiểm tra trạng thái kháng nghị facebook', 'tài khoản facebook bị vô hiệu hóa', 'chính sách meta khôi phục tài khoản'],
    tags: ['Chính sách Meta', 'Đình chỉ 180 ngày', 'Vô hiệu hóa', 'Bị hack'],
    intro: [
      'Ngày 03/12/2026, Văn phòng Ủy viên Quyền riêng tư Canada (OPC) thông báo Meta đã ký thư cam kết tuân thủ, hứa cải thiện cách xử lý người dùng tìm cách khôi phục tài khoản bị vô hiệu hóa hoặc bị hack. Đây là thông tin chính thức từ cơ quan quản lý Canada, không phải thông báo áp dụng toàn cầu của Meta.',
      'Bài này tách rõ điều OPC đã công bố với phần phân tích của Crisis Shield, để bạn không hiểu nhầm mốc 15 ngày thành lời hứa mở khóa cho tài khoản tại Việt Nam — đồng thời rút ra cách chuẩn bị hồ sơ kháng nghị sao cho không tự làm chậm quá trình xét duyệt.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức OPC công bố ngày 03/12/2026',
        bullets: [
          'OPC bắt đầu làm việc với Meta từ năm 2025 sau khi nhận hơn 60 khiếu nại của người dùng cho biết họ không liên hệ được hoặc không nhận được phản hồi rõ ràng khi khôi phục tài khoản bị vô hiệu hóa hay bị hack.',
          'Trong quá trình đó, Meta đã mở cổng yêu cầu quyền riêng tư và một trung tâm khôi phục tài khoản tập trung, gồm cả đường khôi phục cho tài khoản Facebook và Instagram bị hack.',
          'Tuy vậy, OPC vẫn tiếp tục nhận số lượng lớn khiếu nại — hơn 300 khiếu nại — nên đã mở điều tra theo PIPEDA, luật quyền riêng tư khu vực tư nhân cấp liên bang của Canada, vào mùa xuân năm 2026.',
          'Meta tự nguyện ký thư cam kết tuân thủ với năm nhóm biện pháp bổ sung: làm cho quy trình kháng nghị tài khoản bị vô hiệu hóa và đường khôi phục tài khoản bị hack tại Canada dễ tìm thấy hơn; xét kháng nghị và thông báo quyết định kịp thời, với phần lớn trường hợp trong 15 ngày kể từ khi người dùng đã cung cấp đầy đủ thông tin cần thiết; cung cấp thêm thông tin về lý do tài khoản bị đình chỉ; triển khai cơ chế để người dùng kiểm tra trạng thái kháng nghị; và báo cáo thường xuyên cho OPC về tiến độ thực hiện.',
          'Cuộc điều tra vẫn mở cho tới khi Ủy viên Quyền riêng tư Canada hài lòng rằng Meta đã thực hiện đầy đủ các cam kết. Thư cam kết vì vậy không phải văn bản kết luận Meta đã vi phạm, và cũng không phải quyết định khôi phục cho bất kỳ tài khoản cụ thể nào.',
        ],
      },
      {
        heading: 'Ba giới hạn phải hiểu đúng trước khi kỳ vọng',
        paragraphs: [
          'Thứ nhất, phạm vi là Canada. OPC nói rõ cam kết nhằm bảo vệ quyền riêng tư của người dùng Canada và đường kháng nghị, khôi phục được cải thiện tại Canada. Thông cáo không nói mốc 15 ngày hay cơ chế kiểm tra trạng thái sẽ áp dụng cho Việt Nam, và Crisis Shield không có căn cứ để khẳng định điều đó.',
          'Thứ hai, mốc 15 ngày không chạy từ ngày tài khoản bị khóa. OPC ghi rõ: phần lớn trường hợp được thông báo quyết định trong 15 ngày sau khi người dùng đã cung cấp đầy đủ thông tin cần thiết. Hồ sơ thiếu giấy tờ, thông tin không khớp hoặc gửi sai kênh có thể khiến quá trình kéo dài hơn, và phần lớn không có nghĩa là mọi trường hợp.',
          'Thứ ba, được trả lời nhanh hơn không đồng nghĩa được mở khóa. Quyết định sau kháng nghị vẫn có thể là giữ nguyên đình chỉ nếu Meta kết luận tài khoản vi phạm điều khoản. Giá trị của cam kết nằm ở tính minh bạch: biết lý do, biết hồ sơ đang ở trạng thái nào và không phải chờ trong im lặng.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: vì sao tin này vẫn quan trọng với người dùng Việt Nam?',
        paragraphs: [
          'Vụ việc cho thấy áp lực minh bạch đang tăng lên với quy trình kháng nghị của Meta: cơ quan quản lý một nước đã yêu cầu Meta giải thích rõ hơn lý do đình chỉ và cho người dùng theo dõi trạng thái hồ sơ, thay vì chỉ hiển thị thông báo chung chung. Đây là tín hiệu đáng theo dõi, nhưng chỉ nên coi là tín hiệu — chưa phải thay đổi chính sách cho Việt Nam.',
          'Bài học thực tế áp dụng được ngay nằm ở điều kiện đủ thông tin. Rất nhiều hồ sơ kháng nghị tại Việt Nam chậm hoặc bị từ chối vì giấy tờ mờ, cắt góc, tên và ngày sinh không khớp tài khoản, hoặc gửi nhiều biểu mẫu mâu thuẫn nhau. Chuẩn bị một bộ hồ sơ nhất quán ngay từ lần đầu là cách duy nhất người dùng kiểm soát được để không tự cộng thêm thời gian chờ.',
          'Cũng cần cảnh giác với người bán dịch vụ mượn tin này để quảng cáo kiểu Meta đã cam kết mở khóa trong 15 ngày. Đó là cách nói sai phạm vi và sai bản chất: cam kết tại Canada nói về thời gian thông báo quyết định cho phần lớn trường hợp đủ hồ sơ, không bảo đảm kết quả và không tạo đường tắt qua trung gian.',
        ],
      },
      {
        heading: 'Việc nên làm ngay nếu tài khoản của bạn đang bị đình chỉ hoặc bị hack',
        bullets: [
          'Đọc nguyên văn thông báo hiện tại khi đăng nhập trên thiết bị quen: còn bao nhiêu ngày trong hạn kháng nghị 180 ngày, Meta yêu cầu giấy tờ, video selfie hay thông tin nào. Hạn 180 ngày là hạn của bạn để kháng nghị, không phải thời gian chờ tài khoản tự mở lại.',
          'Chuẩn bị hồ sơ đủ ngay từ đầu: giấy tờ thật của chính bạn, ảnh rõ bốn góc, họ tên và ngày sinh đối chiếu được với tài khoản; nếu lệch thông tin, trình bày ngắn gọn và đúng sự thật trong ô giải trình nếu Meta mở.',
          'Chỉ gửi qua kênh chính thức Meta hiển thị cho tài khoản của bạn và lưu lại thời gian gửi, ảnh chụp thông báo cùng mọi thư trả lời của Meta để đối chiếu trạng thái về sau.',
          'Nếu tài khoản bị hack và đã bị đổi email, số điện thoại, ưu tiên đường khôi phục tài khoản bị hack của Meta từ thiết bị và mạng quen thuộc; đồng thời bảo vệ email liên kết, đổi mật khẩu email và bật xác thực hai lớp cho email trước.',
          'Không đưa mật khẩu, mã xác thực hay ảnh giấy tờ qua tin nhắn cho người lạ hứa xử lý nhanh theo mốc 15 ngày. Meta không ủy quyền cho cá nhân nào nhận hồ sơ thay qua tin nhắn cá nhân.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Quyết định cuối cùng về tài khoản vẫn thuộc về Meta theo điều khoản và tiêu chuẩn cộng đồng của hãng. Cam kết tại Canada không kéo dài hạn kháng nghị 180 ngày, không bảo đảm khôi phục và chưa được công bố áp dụng cho người dùng Việt Nam. Nếu Meta triển khai cơ chế kiểm tra trạng thái kháng nghị rộng hơn, Crisis Shield sẽ cập nhật khi có thông báo chính thức.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Nếu tài khoản của bạn đang bị đình chỉ 180 ngày, bị vô hiệu hóa hoặc bị hack đổi thông tin liên kết, chi phí đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem thông báo hiện tại và lịch sử kháng nghị, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['facebook-dinh-chi-180-ngay-khang-nghi', 'khang-nghi-facebook-dang-cho-xet-duyet-bao-lau', 'facebook-bi-hack-doi-email-so-dien-thoai'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },
  {
    slug: 'ung-dung-meta-ads-manager-gia-mao-app-store-danh-cap-phien-dang-nhap',
    kind: 'tin-tuc',
    publishedAt: '2026-12-18T12:55:00+07:00',
    sourceLabel: 'Fox News ngày 14/12/2026 (Apple và Meta phản hồi) và nghiên cứu của Hussein Saleh công bố 01/12/2026, cập nhật 15–17/12/2026',
    sourceUrl: 'https://foxnews.com/tech/apple-removes-19-fake-apps-targeting-facebook-accounts',
    title: 'Apple gỡ 19 ứng dụng Meta Ads Manager giả mạo: vì sao bật xác thực hai yếu tố vẫn có thể mất tài khoản quảng cáo?',
    description: 'Apple xác nhận đã gỡ 19 ứng dụng giả mạo Meta Ads Manager trên App Store, trong đó 9 ứng dụng đổi hành vi sau khi được duyệt. Cách kiểm tra nhà phát hành thật và xử lý nếu đã đăng nhập Facebook qua ứng dụng lạ.',
    excerpt: 'Điểm nguy hiểm không nằm ở trang đăng nhập giả: theo nghiên cứu, ứng dụng giả mở trang đăng nhập Facebook thật trong trình duyệt của chính nó rồi giữ lại phiên đã đăng nhập. Xóa ứng dụng thôi chưa đủ nếu bạn đã đăng nhập qua đó.',
    category: 'Tin tức bảo mật',
    readTime: '7 phút',
    image: '/article-images/ung-dung-meta-ads-manager-gia-mao-app-store-danh-cap-phien-dang-nhap.svg',
    keywords: ['ứng dụng meta ads manager giả mạo', 'app store giả mạo facebook', 'đánh cắp phiên đăng nhập facebook', 'bảo mật tài khoản quảng cáo', 'mất quyền bm fanpage'],
    tags: ['Giả mạo thương hiệu', 'Fanpage', 'BM', 'Bị hack', 'Lừa đảo'],
    intro: [
      'Ngày 14/12/2026, Apple xác nhận với Fox News rằng hãng đã gỡ toàn bộ 19 ứng dụng bị nêu trong một cuộc điều tra bảo mật về thủ đoạn nhắm vào tài khoản Facebook. Apple cho biết 9 trong số đó chứa tính năng ẩn cho phép đổi cách vận hành sau khi đã qua vòng duyệt, và các nhà phát triển liên quan đã bị loại hoặc đang bị loại khỏi chương trình nhà phát triển của Apple.',
      'Bài này tách rõ ba lớp thông tin: điều Apple và Meta đã xác nhận, điều nhà nghiên cứu Hussein Saleh công bố trong điều tra ngày 01/12/2026 cùng cập nhật 15–17/12/2026, và phần phân tích của Crisis Shield dành cho chủ Fanpage, BM và tài khoản quảng cáo tại Việt Nam.',
    ],
    sections: [
      {
        heading: 'Thông tin đã được Apple và Meta xác nhận (14/12/2026)',
        bullets: [
          'Apple xác nhận đã gỡ cả 19 ứng dụng được nêu trong điều tra; 9 ứng dụng có tính năng cho phép thay đổi hành vi sau khi được phê duyệt.',
          'Hai ứng dụng giả từng xuất hiện dưới dạng quảng cáo trả phí ở vị trí trên ứng dụng chính thức của Meta trong kết quả tìm kiếm App Store. Vị trí đầu tiên và nhãn quảng cáo không phải bằng chứng ứng dụng thuộc về Meta.',
          'Apple dẫn quy định 4.1 trong hướng dẫn duyệt App Store, quy định cấm ứng dụng mạo danh ứng dụng hoặc dịch vụ có sẵn.',
          'Người phát ngôn của Meta khuyến nghị chỉ tải Meta Ads Manager từ trang niêm yết chính thức của Meta trên App Store; nếu lo ngại về bảo mật tài khoản, hãy đổi mật khẩu trực tiếp trong Facebook, đăng xuất các phiên không nhận ra và bật xác thực hai yếu tố.',
          'Apple khuyến nghị báo cáo nghi ngờ lừa đảo trên App Store qua reportaproblem.apple.com. Việc ứng dụng bị gỡ khỏi cửa hàng không tự xóa ứng dụng đã cài trên điện thoại của bạn.',
        ],
      },
      {
        heading: 'Điều nhà nghiên cứu công bố: đăng nhập thật, phiên bị giữ lại',
        paragraphs: [
          'Theo điều tra của Hussein Saleh công bố ngày 01/12/2026, 19 ứng dụng xuất hiện trên App Store từ ngày 18 đến 30/11/2026, mỗi ứng dụng dưới một tài khoản nhà phát triển khác nhau và mang dáng dấp của Meta Ads Manager. Ông phân tích kỹ thuật 3 ứng dụng và cho biết mã trong đó phù hợp với hành vi thu thập thông tin phiên đăng nhập Facebook.',
          'Cơ chế được mô tả khác với trang lừa đảo thông thường: ứng dụng mở trang đăng nhập Facebook thật bên trong trình duyệt do chính ứng dụng kiểm soát. Người dùng nhập mật khẩu thật và mã xác thực hai yếu tố thật, Facebook tạo một phiên đăng nhập hợp lệ, rồi ứng dụng có cơ hội đọc cookie phiên — chiếc thẻ cho phép trình duyệt được nhận diện là đã đăng nhập. Vì phiên bị lấy sau khi đăng nhập thành công, xác thực hai yếu tố có thể không ngăn được việc chiếm quyền. Đây là lý do bật xác thực hai yếu tố vẫn cần thiết nhưng chưa đủ trong tình huống này.',
          'Trong bản cập nhật ngày 15/12/2026, nhà nghiên cứu cho biết thêm một ứng dụng cùng thủ đoạn mang tên Ads Manager Metrics đã qua vòng duyệt ngày 09/12/2026 và bị Apple gỡ ngày 15/12/2026; một ứng dụng khác mang tên Campaign Ads Manager AI xuất hiện ngày 12/12/2026. Trang theo dõi của ông, cập nhật tới ngày 17/12/2026, vẫn liệt kê một số ứng dụng cùng phương thức đang còn trên App Store. Phần này là ghi nhận của nhà nghiên cứu, chưa phải xác nhận của Apple, nên Crisis Shield không nêu tên các nhà bán lẻ cá nhân trong danh sách đó.',
          'Giới hạn của điều tra cũng cần nói rõ: chưa xác định được có bao nhiêu người đã tải loạt ứng dụng này và bao nhiêu tài khoản đã bị xâm nhập. Không nên suy diễn mọi tài khoản quảng cáo bị khóa trong tháng 12 đều liên quan tới vụ việc này.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: vì sao chủ Fanpage và BM là mục tiêu đáng giá?',
        paragraphs: [
          'Một tài khoản cá nhân giữ quyền quản trị Fanpage, BM và tài khoản quảng cáo là chìa khóa của cả hệ thống bán hàng: quyền đăng bài, quyền thêm người, phương thức thanh toán quảng cáo và dữ liệu khách hàng đều gắn với phiên đăng nhập đó. Kẻ gian không cần mật khẩu nếu giữ được phiên đã qua xác thực hai yếu tố.',
          'Hệ quả thực tế có thể đến theo nhiều hướng cùng lúc: quảng cáo lạ chạy bằng thẻ đã lưu, người lạ được thêm vào BM, Fanpage đăng nội dung vi phạm khiến trang bị hạn chế, hoặc tài khoản bị dùng để nhắn tin lừa đảo khách hàng. Khi đó thiệt hại không chỉ là mất quyền đăng nhập mà còn là chi phí quảng cáo, uy tín thương hiệu và nguy cơ bị Meta xử lý vì nội dung phát sinh từ chính tài khoản của bạn.',
          'Bài học quan trọng nhất là kiểm tra nhà phát hành, không kiểm tra biểu tượng. Biểu tượng, tên ứng dụng và vị trí đầu kết quả tìm kiếm đều sao chép hoặc mua được; dòng tên nhà phát hành mới là điểm đối chiếu quyết định trước khi đăng nhập.',
        ],
      },
      {
        heading: 'Kiểm tra ngay: ứng dụng Ads Manager trên máy bạn có phải của Meta không?',
        bullets: [
          'Mở trang ứng dụng trên App Store và đọc dòng nhà phát hành: Meta Ads Manager và Meta Business Suite chính thức do Meta Platforms, Inc. phát hành. Tên nhà phát hành là cá nhân hoặc công ty lạ thì dừng lại, không đăng nhập.',
          'Cảnh giác khi ứng dụng giống thương hiệu lớn nhưng ít hoặc không có đánh giá, mô tả không khớp công dụng quảng cáo, hoặc vừa cài đã yêu cầu đăng nhập Facebook theo cách khác thường.',
          'Khi cần tải lại, đi từ trang web chính thức của Meta rồi bấm liên kết tới App Store, thay vì chọn kết quả đầu tiên trong tìm kiếm — nhất là kết quả có nhãn quảng cáo.',
          'Kiểm tra danh sách ứng dụng đã cài trong phần dung lượng iPhone hoặc iPad; ứng dụng đã bị gỡ khỏi App Store vẫn có thể còn trên máy và cần xóa thủ công.',
        ],
      },
      {
        heading: 'Nếu đã đăng nhập Facebook qua ứng dụng lạ: xử lý theo thứ tự này',
        bullets: [
          'Xóa ứng dụng nghi ngờ khỏi điện thoại và báo cáo cho Apple qua reportaproblem.apple.com. Xóa ứng dụng ngăn việc tiếp tục thu thập, nhưng không thu hồi phiên có thể đã bị lấy.',
          'Trên thiết bị tin cậy, mở ứng dụng Facebook chính thức hoặc trình duyệt quen thuộc, đổi mật khẩu ngay trong Facebook. Nếu mật khẩu đó dùng lại ở nơi khác, đổi cả những nơi đó.',
          'Đăng xuất khỏi các phiên đăng nhập khác trong phần mật khẩu và bảo mật, kể cả phiên trông quen thuộc, vì phiên bị đánh cắp có thể mang dấu vết của lần đăng nhập thật của chính bạn.',
          'Kiểm tra email và số điện thoại liên kết với tài khoản còn thuộc về bạn không; bật lại xác thực hai yếu tố bằng ứng dụng xác thực hoặc khóa bảo mật và lưu mã khôi phục an toàn.',
          'Vào Meta Business Suite và BM rà soát toàn bộ người có quyền truy cập Fanpage, tài khoản quảng cáo và phương thức thanh toán; gỡ người lạ, kiểm tra chiến dịch quảng cáo và bài đăng phát sinh bất thường, tạm dừng chi tiêu nếu chưa rõ quyền kiểm soát.',
          'Nếu đã phát sinh quảng cáo lạ, bài đăng vi phạm hoặc mất quyền quản trị, chụp lại toàn bộ dấu vết kèm thời gian trước khi thay đổi thêm, để dùng khi khiếu nại qua kênh chính thức của Meta.',
        ],
      },
      {
        heading: 'Giới hạn cần hiểu đúng',
        paragraphs: [
          'Apple gỡ ứng dụng khỏi App Store không đồng nghĩa phiên đăng nhập đã bị lấy sẽ tự hết hiệu lực, và cũng không bảo đảm thủ đoạn tương tự không quay lại dưới tên khác — cập nhật của nhà nghiên cứu ngày 15–17/12/2026 cho thấy ứng dụng mới vẫn có thể xuất hiện sau đợt gỡ. Ngược lại, chưa có số liệu chính thức về số nạn nhân, nên không nên hoảng loạn hay tin lời hứa kiểm tra, khôi phục chắc chắn từ người lạ.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Nếu Fanpage, BM hoặc tài khoản quảng cáo của bạn đã mất quyền kiểm soát sau khi đăng nhập qua ứng dụng lạ, chi phí đánh giá hồ sơ được báo riêng qua tin nhắn sau khi xem xét tình trạng thực tế, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['mat-quyen-quan-tri-fanpage-bm', 'tai-khoan-quang-cao-bi-han-che-bm-bi-khoa', 'facebook-bi-hack-bat-xac-thuc-hai-yeu-to'],
    serviceLink: { href: '/services/mat-quyen-bm-tai-khoan-quang-cao', label: 'Xem dịch vụ xử lý mất quyền BM và tài khoản quảng cáo' },
  },
  {
    slug: 'facebook-dinh-chi-180-ngay-da-qua-han-con-lam-duoc-gi',
    publishedAt: '2026-12-18T09:55:00+07:00',
    title: 'Facebook đình chỉ 180 ngày đã quá hạn: còn làm được gì, khi nào nên dừng?',
    description: 'Hết hạn đếm ngược 180 ngày không tự mở khóa. Cách kiểm tra Meta còn mở đường xem xét nào không, bảo vệ Fanpage/BM còn lại và nhận biết lời hứa khôi phục chắc chắn là lừa đảo.',
    excerpt: 'Quá hạn 180 ngày, cơ hội hẹp đi rõ rệt nhưng việc đầu tiên vẫn là đọc đúng thông báo hiện tại: còn nút xem xét, còn biểu mẫu, hay Meta đã kết luận cuối cùng.',
    category: 'Khôi phục tài khoản',
    readTime: '7 phút',
    image: '/article-images/facebook-dinh-chi-180-ngay-da-qua-han-con-lam-duoc-gi.svg',
    keywords: ['facebook đình chỉ 180 ngày quá hạn', 'hết hạn kháng nghị facebook', 'facebook vô hiệu hóa vĩnh viễn'],
    tags: ['Đình chỉ 180 ngày', 'Quá hạn kháng nghị', 'Vô hiệu hóa'],
    intro: [
      'Trả lời ngay: 180 ngày là thời hạn Meta cho bạn kháng nghị, không phải thời gian chờ để tài khoản tự mở lại. Khi đếm ngược đã hết, Meta có thể vô hiệu hóa tài khoản vĩnh viễn và không còn nhận yêu cầu xem xét nữa. Tuy nhiên, đừng kết luận chỉ từ lời kể hay ảnh chụp cũ: thông báo hiện tại khi bạn đăng nhập mới là căn cứ quyết định còn đường chính thức nào hay không.',
      'Bài này giúp bạn phân biệt ba trạng thái sau khi quá hạn, việc cần làm để bảo vệ Fanpage, BM và dữ liệu còn lại, và dấu hiệu cho thấy nên dừng chi tiền thay vì tin lời hứa khôi phục chắc chắn.',
    ],
    sections: [
      {
        heading: 'Bước 1: Kiểm tra trạng thái thật trên thiết bị quen',
        bullets: [
          'Đăng nhập bằng điện thoại hoặc máy tính từng dùng tài khoản, mạng quen thuộc, tắt VPN nếu đang bật.',
          'Chụp nguyên văn thông báo hiện tại: còn số ngày đếm ngược, còn nút kháng nghị hoặc yêu cầu xem xét lại, còn biểu mẫu xác minh danh tính, hay đã ghi quyết định là cuối cùng.',
          'Kiểm tra email liên kết, kể cả thư rác, để tìm thư Meta gửi về kết quả kháng nghị hoặc yêu cầu bổ sung mà bạn có thể đã bỏ lỡ.',
          'Ghi lại dòng thời gian: ngày bắt đầu đình chỉ, ngày bạn đã gửi kháng nghị nếu có, nguyên văn trả lời của Meta và ngày hết hạn hiển thị trên màn hình.',
        ],
      },
      {
        heading: 'Ba trạng thái sau khi quá hạn và hướng xử lý tương ứng',
        paragraphs: [
          'Nếu màn hình vẫn còn nút kháng nghị hoặc biểu mẫu xác minh, hãy đi đúng đường đó một lần với hồ sơ nhất quán: giấy tờ thật khớp tên, ngày sinh, ảnh rõ bốn góc, video selfie đúng hướng dẫn nếu Meta yêu cầu. Đừng gửi trùng nhiều biểu mẫu với nội dung mâu thuẫn.',
          'Nếu không còn nút nào nhưng email của Meta vẫn mở một liên kết xem xét hoặc yêu cầu bổ sung, chỉ dùng liên kết trong thư chính thức đó sau khi kiểm tra kỹ người gửi. Không đăng nhập qua liên kết lạ gửi qua tin nhắn.',
          'Nếu Meta đã ghi rõ quyết định là cuối cùng hoặc tài khoản bị vô hiệu hóa vĩnh viễn, cơ hội khôi phục qua kênh chính thức là rất hẹp hoặc không còn. Khi đó ưu tiên chuyển sang bảo vệ tài sản còn lại và xây dựng lại kênh liên lạc với khách hàng, thay vì trả tiền cho lời hứa có cổng nội bộ.',
        ],
      },
      {
        heading: 'Bảo vệ Fanpage, BM và khách hàng ngay trong lúc chờ kết luận',
        bullets: [
          'Nếu Fanpage hoặc BM còn quản trị viên khác, thêm ngay quản trị viên dự phòng tin cậy và gỡ quyền của người không còn liên quan.',
          'Kiểm tra tài khoản quảng cáo, phương thức thanh toán và các chiến dịch đang chạy; tạm dừng chi tiêu bất thường nếu quyền kiểm soát chưa rõ.',
          'Thông báo cho khách hàng qua kênh chính thức còn lại nếu tài khoản cũ bị dùng để nhắn tin lạ; cảnh báo không chuyển tiền theo tin nhắn từ tài khoản đó.',
          'Lưu lại ảnh chụp thông báo, email của Meta và danh sách tài sản liên quan để đối chiếu khi cần khiếu nại sở hữu Fanpage hoặc BM.',
        ],
      },
      {
        heading: 'Lỗi làm mất thêm tiền sau khi đã quá hạn',
        bullets: [
          'Tin cam kết bao về 100 phần trăm, hẹn mở trong vài giờ hoặc nói có người nội bộ Meta xử lý riêng.',
          'Đưa mật khẩu, mã xác thực hoặc ảnh giấy tờ qua tin nhắn cá nhân cho người lạ.',
          'Dùng giấy tờ của người khác, chỉnh sửa ảnh giấy tờ hoặc tạo tài khoản mạo danh để kháng nghị hộ.',
          'Gửi hàng loạt hồ sơ mâu thuẫn qua nhiều biểu mẫu không dành cho tình trạng tài khoản của bạn.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        paragraphs: [
          'Hỏi: Hết 180 ngày tài khoản có tự mở lại không? Đáp: Không. Đó là hạn kháng nghị; hết hạn mà không kháng nghị thành công, tài khoản có thể bị vô hiệu hóa vĩnh viễn.',
          'Hỏi: Tôi chưa từng kháng nghị vì không biết, giờ còn gửi được không? Đáp: Chỉ khi thông báo hiện tại hoặc thư chính thức của Meta còn mở đường xem xét. Nếu không còn, không có biểu mẫu bí mật nào thay thế được.',
          'Hỏi: Có nên tạo tài khoản mới không? Đáp: Có thể cần cho công việc, nhưng không mạo danh tài khoản cũ, không dùng để lách quyết định của Meta và cần thông báo rõ kênh mới cho khách hàng.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Quyết định cuối cùng thuộc về Meta. Không đơn vị nào kéo dài hạn 180 ngày hay cam kết khôi phục chắc chắn sau khi Meta đã kết luận cuối cùng. Việc làm được là kiểm tra đúng trạng thái, dùng nốt đường chính thức nếu còn mở và bảo vệ tài sản liên quan.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí đánh giá hồ sơ, nếu bạn cần, được báo riêng qua tin nhắn sau khi xem thông báo hiện tại và lịch sử kháng nghị, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['khoi-phuc-tai-khoan-facebook-bi-khoa', 'facebook-dinh-chi-180-ngay-khang-nghi', 'dem-nguoc-180-ngay-facebook-tinh-tu-khi-nao', 'khang-nghi-facebook-bi-tu-choi-con-duong-nao'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },
  {
    slug: 'facebook-dinh-chi-chua-du-tuoi-khai-sai-nam-sinh',
    publishedAt: '2026-12-18T09:50:00+07:00',
    title: 'Facebook bị đình chỉ vì chưa đủ tuổi hoặc khai sai năm sinh: giấy tờ nào chứng minh được?',
    description: 'Tài khoản bị đình chỉ vì nghi chưa đủ tuổi thường do ngày sinh khai sai hoặc giấy tờ không khớp. Cách đối chiếu tuổi thật, chuẩn bị giấy tờ và kháng nghị qua kênh chính thức.',
    excerpt: 'Nếu tuổi thật của bạn đã đủ nhưng năm sinh trên tài khoản khai sai, hồ sơ kháng nghị phải chứng minh được một điều duy nhất: người dùng thật đã đủ tuổi và giấy tờ thuộc về chính bạn.',
    category: 'Khôi phục tài khoản',
    readTime: '7 phút',
    image: '/article-images/facebook-dinh-chi-chua-du-tuoi-khai-sai-nam-sinh.svg',
    keywords: ['facebook bị đình chỉ chưa đủ tuổi', 'facebook khai sai năm sinh', 'kháng nghị facebook chưa đủ tuổi'],
    tags: ['Đình chỉ 180 ngày', 'Chưa đủ tuổi', 'Giấy tờ khớp'],
    intro: [
      'Trả lời ngay: Facebook yêu cầu người dùng đáp ứng độ tuổi tối thiểu theo điều khoản và quy định tại nơi sinh sống. Tài khoản bị đình chỉ vì chưa đủ tuổi thường rơi vào hai nhóm: người dùng thật sự chưa đủ tuổi, hoặc đã đủ tuổi nhưng khai sai năm sinh, dùng tên khác, khiến giấy tờ gửi lên không khớp thông tin tài khoản.',
      'Hai nhóm này xử lý khác nhau. Nhóm đã đủ tuổi cần chứng minh tuổi thật bằng giấy tờ của chính mình qua đúng kênh Meta mở. Nhóm thật sự chưa đủ tuổi không nên mượn giấy tờ người khác hay sửa ảnh giấy tờ, vì việc đó có thể khiến tài khoản bị khóa vĩnh viễn.',
    ],
    sections: [
      {
        heading: 'Bước 1: Đối chiếu ba mốc thông tin trước khi gửi bất cứ thứ gì',
        bullets: [
          'Ngày sinh đang khai trên tài khoản Facebook, nếu bạn còn nhớ hoặc còn thấy trong thông báo, email cũ.',
          'Ngày sinh trên giấy tờ tùy thân của chính bạn: căn cước công dân, hộ chiếu hoặc giấy tờ do cơ quan nhà nước cấp mà Meta chấp nhận trong biểu mẫu.',
          'Tên hiển thị trên tài khoản so với họ tên trên giấy tờ; lệch tên gọi thường ngày cần được giải trình nhất quán, không tự sửa ảnh giấy tờ.',
          'Nguyên văn thông báo đình chỉ: còn hạn kháng nghị bao nhiêu ngày, Meta yêu cầu giấy tờ, video selfie hay cả hai.',
        ],
      },
      {
        heading: 'Bước 2: Chuẩn bị giấy tờ chứng minh tuổi thật',
        bullets: [
          'Chụp giấy tờ rõ nét, đủ bốn góc, trên nền phẳng, không lóa, không che ngày sinh và họ tên mà Meta cần đối chiếu.',
          'Chỉ tải giấy tờ lên biểu mẫu chính thức của Meta hiển thị cho tài khoản của bạn; không gửi ảnh giấy tờ qua tin nhắn cho người lạ.',
          'Nếu Meta yêu cầu video selfie, quay đủ sáng, thấy rõ toàn bộ khuôn mặt và làm đúng chuyển động trên màn hình; không đeo khẩu trang hay kính râm.',
          'Nếu có ô trình bày, viết ngắn và đúng sự thật: năm sinh khai sai do nhập nhầm, tuổi thật của bạn là bao nhiêu và bạn đề nghị Meta cập nhật, xem xét lại.',
        ],
      },
      {
        heading: 'Trường hợp thật sự chưa đủ tuổi: giới hạn phải nói thẳng',
        paragraphs: [
          'Nếu người dùng thật sự chưa đủ tuổi tối thiểu, kháng nghị bằng giấy tờ của cha mẹ, anh chị hoặc người khác không biến tài khoản thành hợp lệ. Cách an toàn là dừng sử dụng tài khoản đó, chờ đủ tuổi rồi tạo tài khoản đúng thông tin thật, đồng thời bảo vệ dữ liệu và thông báo cho bạn bè, khách hàng qua kênh phù hợp.',
          'Với tài khoản của con do cha mẹ quản lý giúp, vẫn cần tuân theo điều khoản độ tuổi của Meta và quy định tại Việt Nam. Đừng khai tăng tuổi để lách kiểm tra, vì khi Meta rà soát lại, toàn bộ lịch sử, Fanpage và quyền quản trị gắn với tài khoản đều có thể mất.',
        ],
      },
      {
        heading: 'Lỗi làm mất cơ hội',
        bullets: [
          'Mượn giấy tờ của người khác hoặc chỉnh sửa ngày sinh trên ảnh giấy tờ.',
          'Gửi ảnh mờ, cắt góc, che mất ngày sinh, hoặc gửi nhiều lần với thông tin mâu thuẫn.',
          'Để hết hạn đếm ngược trên thông báo mới bắt đầu chuẩn bị giấy tờ.',
          'Đưa mật khẩu, mã xác thực cho dịch vụ hứa sửa tuổi, mở khóa nhanh.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        paragraphs: [
          'Hỏi: Tôi đã đủ tuổi nhưng khai năm sinh trẻ hơn thì có kháng nghị được không? Đáp: Có cơ hội nếu còn hạn và giấy tờ của chính bạn chứng minh được tuổi thật, tên và ngày sinh giải trình nhất quán.',
          'Hỏi: Giấy tờ học sinh, thẻ thư viện có thay được không? Đáp: Chỉ dùng loại giấy tờ biểu mẫu của Meta liệt kê. Nếu biểu mẫu yêu cầu giấy tờ do cơ quan nhà nước cấp, giấy tờ khác thường không đủ căn cứ.',
          'Hỏi: Kháng nghị bị từ chối rồi có gửi lại được không? Đáp: Chỉ khi Meta còn mở đường xem xét mới. Gửi lại hồ sơ cũ qua biểu mẫu không liên quan thường không tạo thêm cơ hội.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Quyết định cuối cùng thuộc về Meta và phụ thuộc vào tuổi thật, giấy tờ khớp và hạn kháng nghị còn lại. Không ai sửa được ngày sinh trong hệ thống của Meta thay bạn bằng một cam kết miệng.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí rà soát hồ sơ, nếu bạn cần, được báo riêng qua tin nhắn sau khi đánh giá thông báo và mức độ khớp giấy tờ.',
        ],
      },
    ],
    related: ['giay-to-khong-khop-ten-ngay-sinh-khang-nghi-facebook', 'anh-giay-to-mo-cat-goc-selfie-khong-duoc-chap-nhan-facebook', 'facebook-dinh-chi-180-ngay-khang-nghi'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },
  {
    slug: 'facebook-dinh-chi-180-ngay-khong-thay-nut-khang-nghi',
    publishedAt: '2026-12-18T09:45:00+07:00',
    title: 'Facebook đình chỉ 180 ngày nhưng không thấy nút kháng nghị: kiểm tra gì trước khi gửi biểu mẫu lạ?',
    description: 'Không thấy nút kháng nghị khi Facebook đình chỉ 180 ngày có thể do sai thiết bị, sai tài khoản, thông báo đã chuyển trạng thái hoặc Meta đã kết luận. Cách kiểm tra đúng thứ tự.',
    excerpt: 'Không thấy nút kháng nghị chưa chắc đã hết đường, nhưng gửi bừa biểu mẫu tìm trên mạng là cách nhanh nhất làm rối hồ sơ. Kiểm tra đúng tài khoản, đúng thiết bị và đúng thông báo trước.',
    category: 'Khôi phục tài khoản',
    readTime: '7 phút',
    image: '/article-images/facebook-dinh-chi-180-ngay-khong-thay-nut-khang-nghi.svg',
    keywords: ['facebook đình chỉ 180 ngày không thấy nút kháng nghị', 'không có nút kháng nghị facebook', 'facebook vô hiệu hóa không kháng nghị được'],
    tags: ['Đình chỉ 180 ngày', 'Kháng nghị', 'Vô hiệu hóa'],
    intro: [
      'Trả lời ngay: nút kháng nghị, nếu còn, thường nằm ngay trong thông báo khi bạn đăng nhập đúng tài khoản bị đình chỉ, trên thiết bị và mạng quen thuộc. Không thấy nút có thể vì bạn đang đăng nhập nhầm tài khoản, dùng trình duyệt lạ, thông báo đã chuyển sang trạng thái khác, hoặc Meta đã kết luận và đóng đường xem xét.',
      'Việc cần tránh nhất là tìm biểu mẫu kháng nghị trôi nổi trên mạng rồi gửi giấy tờ vào đó. Bài này đi theo thứ tự kiểm tra an toàn: đúng tài khoản, đúng thiết bị, đọc nguyên văn thông báo, kiểm tra email, rồi mới quyết định còn kênh chính thức nào.',
    ],
    sections: [
      {
        heading: 'Bước 1: Xác nhận bạn đang ở đúng tài khoản bị đình chỉ',
        bullets: [
          'Kiểm tra email, số điện thoại bạn vừa đăng nhập có đúng thông tin gắn với tài khoản bị khóa hay là một tài khoản phụ khác.',
          'Đăng xuất các tài khoản không liên quan trên cùng trình duyệt, tránh trường hợp thông báo bạn thấy thuộc về tài khoản khác.',
          'Nếu có đường dẫn trang cá nhân hoặc mã số tài khoản, đối chiếu với thông báo và email Meta đã gửi để chắc chắn cùng một tài khoản.',
        ],
      },
      {
        heading: 'Bước 2: Đổi về thiết bị và mạng quen thuộc, rồi đọc lại thông báo',
        bullets: [
          'Dùng điện thoại hoặc máy tính từng đăng nhập tài khoản trước đây, mạng thường dùng, tắt VPN nếu đang bật.',
          'Thử cả ứng dụng Facebook chính thức đã cập nhật và trình duyệt trên máy tính; giao diện thông báo có thể khác nhau giữa hai nơi.',
          'Chụp toàn bộ thông báo, gồm lý do, số ngày còn lại nếu có và mọi nút hoặc liên kết Meta hiển thị; đừng chỉ chụp một dòng chữ.',
          'Kiểm tra hộp thư hỗ trợ nếu còn vào được và email liên kết, kể cả thư rác, để tìm yêu cầu bổ sung hoặc liên kết xem xét của Meta.',
        ],
      },
      {
        heading: 'Bước 3: Đọc trạng thái để biết còn đường nào',
        paragraphs: [
          'Nếu thông báo còn đếm ngược và có nút yêu cầu xem xét lại, kháng nghị hoặc phản đối quyết định, đó là kênh chính thức duy nhất cần dùng: chuẩn bị giấy tờ khớp tên, ngày sinh rồi hoàn tất một mạch.',
          'Nếu thông báo chỉ yêu cầu xác minh danh tính bằng giấy tờ hoặc video selfie, hãy hoàn thành đúng bước đó; đây có thể là khóa kiểm tra danh tính dạng 282, 956 chứ chưa phải kết luận vô hiệu hóa.',
          'Nếu thông báo ghi quyết định là cuối cùng, tài khoản bị vô hiệu hóa vĩnh viễn hoặc đã hết hạn kháng nghị và không còn nút nào, cơ hội qua kênh chính thức rất hẹp hoặc không còn. Khi đó cần đánh giá lại toàn bộ lịch sử trước khi chi thêm tiền.',
        ],
      },
      {
        heading: 'Lỗi làm mất cơ hội khi không thấy nút',
        bullets: [
          'Gửi giấy tờ vào biểu mẫu lạ, trang giả giao diện Meta hoặc liên kết nhận qua tin nhắn.',
          'Đăng nhập dồn dập trên nhiều thiết bị, nhiều mạng, bật VPN khiến hệ thống nghi ngờ thêm.',
          'Nhờ người lạ đăng nhập hộ và đưa mật khẩu, mã xác thực cho họ.',
          'Tạo tài khoản mới mạo danh tài khoản cũ để kháng nghị hộ, hoặc gửi nhiều hồ sơ mâu thuẫn cùng lúc.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        paragraphs: [
          'Hỏi: Không thấy nút kháng nghị có nghĩa là hết cơ hội không? Đáp: Chưa kết luận được cho tới khi kiểm tra đúng tài khoản, thiết bị quen và nguyên văn thông báo hiện tại. Nếu Meta đã ghi quyết định cuối cùng thì cơ hội rất hẹp.',
          'Hỏi: Có biểu mẫu kháng nghị chung cho mọi tài khoản không? Đáp: Đường chính thức phụ thuộc vào trạng thái Meta mở cho chính tài khoản của bạn. Biểu mẫu tìm thấy trên mạng không bảo đảm đúng kênh và có thể là trang giả mạo.',
          'Hỏi: Tôi còn giữ email gốc nhưng không vào được tài khoản thì làm gì? Đáp: Giữ nguyên mọi thư của Meta, kiểm tra liên kết xem xét trong thư chính thức và chuẩn bị giấy tờ khớp để dùng khi Meta mở bước xác minh.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Không có nút kháng nghị bí mật mà dịch vụ bên ngoài bấm thay bạn được. Quyết định mở đường xem xét và quyết định cuối cùng đều thuộc về Meta.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Nếu cần giúp phân loại trạng thái từ ảnh chụp thông báo, chi phí được báo riêng qua tin nhắn sau khi đánh giá, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['khoi-phuc-tai-khoan-facebook-bi-khoa', 'facebook-dinh-chi-180-ngay-khang-nghi', 'khoa-facebook-282-956-la-gi', 'khang-nghi-facebook-bi-tu-choi-con-duong-nao'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },
  {
    slug: 'meta-go-245000-tai-khoan-lua-dao-trung-tam-myanmar',
    kind: 'tin-tuc',
    publishedAt: '2026-12-18T07:55:00+07:00',
    sourceLabel: 'Meta Newsroom, công bố ngày 16/12/2026',
    sourceUrl: 'https://about.fb.com/news/2026/12/disrupting-the-connectivity-behind-myanmar-based-scam-center/',
    title: 'Meta gỡ hơn 245.000 tài khoản lừa đảo từ các trung tâm ở Myanmar, Việt Nam nằm trong nhóm bị nhắm tới',
    description: 'Ngày 16/12/2026, Meta công bố gỡ hơn 245.000 tài khoản Facebook, Instagram gắn với các trung tâm lừa đảo ở Myanmar và cắt kết nối hơn 18.000 địa chỉ IP. Việt Nam nằm trong nhóm quốc gia bị các mạng lưới này nhắm tới.',
    excerpt: 'Meta công bố ngày 16/12/2026: hơn 245.000 tài khoản lừa đảo bị gỡ, hơn 18.000 địa chỉ IP bị cắt kết nối, 50 người bị bắt. Phần dưới tách rõ thông tin chính thức của Meta và phân tích của Crisis Shield cho người dùng, Fanpage và BM tại Việt Nam.',
    category: 'Tin tức bảo mật',
    readTime: '6 phút',
    image: '/article-images/meta-go-245000-tai-khoan-lua-dao-trung-tam-myanmar.svg',
    keywords: ['meta gỡ tài khoản lừa đảo', 'trung tâm lừa đảo myanmar', 'lừa đảo facebook instagram 2026', 'bảo mật tài khoản facebook'],
    tags: ['Bị hack', 'Lừa đảo', 'Bảo mật tài khoản'],
    intro: [
      'Ngày 16/12/2026, Meta công bố kết quả đợt phối hợp quốc tế lần thứ năm mang tên Joint Disruption Week, diễn ra tại Bangkok từ ngày 2 đến 4/12/2026, nhắm vào các mạng lưới lừa đảo hoạt động chủ yếu từ Myanmar. Theo Meta, phần lớn các mạng lưới bị phá vỡ lần này nhắm tới người dùng ở nhiều nước, trong đó có Việt Nam.',
      'Bài này gồm hai phần rõ ràng: thông tin chính thức do Meta công bố, và phần phân tích của Crisis Shield về ý nghĩa thực tế với tài khoản cá nhân, Fanpage và BM tại Việt Nam. Số liệu dưới đây đều lấy từ thông cáo của Meta, không phải ước tính của Crisis Shield.',
    ],
    sections: [
      {
        heading: 'Thông tin chính thức từ Meta (công bố 16/12/2026)',
        bullets: [
          'Meta đã gỡ hơn 245.000 tài khoản trên Facebook và Instagram gắn với các mạng lưới lừa đảo tội phạm.',
          'Chiến dịch cắt quyền truy cập internet trái phép tới hơn 18.000 địa chỉ IP, làm gián đoạn liên lạc dọc biên giới Thái Lan – Myanmar; phía Cảnh sát Hoàng gia Thái Lan nêu con số cụ thể hơn 18.286 địa chỉ IP.',
          '422 ví tiền số gắn với các tổ chức lừa đảo bị xác định, khoảng 231 triệu baht (tương đương 6,8 triệu USD) tài sản số bị đóng băng.',
          'Thông tin về 40 trung tâm lừa đảo được chia sẻ cho cơ quan thực thi pháp luật; 50 người bị bắt liên quan 36 vụ lừa đảo trực tuyến, điều tra vẫn tiếp diễn.',
          'Đợt phối hợp do Trung tâm Chống lừa đảo trực tuyến (ACSC) của Cảnh sát Hoàng gia Thái Lan chủ trì cùng Meta và FBI, với sự tham gia của nhà mạng Thái Lan, các công ty công nghệ và cơ quan thực thi pháp luật nhiều nước.',
          'Tính từ năm ngoái tới nay, Meta cho biết đã gỡ hơn 17,7 triệu tài khoản Facebook, Instagram gắn với các trung tâm lừa đảo tội phạm.',
        ],
        paragraphs: [
          'Meta cũng nêu rõ cách các trung tâm này vận hành: dùng trang web để lừa nạn nhân, dùng tài khoản mạng xã hội để tiếp cận người mới và quản lý hoạt động. Vì vậy chiến dịch lần này không chỉ gỡ tài khoản mà còn cắt hạ tầng kết nối để các mạng lưới khó dựng lại.',
        ],
      },
      {
        heading: 'Phân tích của Crisis Shield: điều này có ý nghĩa gì với người dùng tại Việt Nam?',
        paragraphs: [
          'Thứ nhất, Việt Nam được Meta nêu đích danh trong nhóm quốc gia bị nhắm tới. Điều đó khớp với những gì nhiều người dùng và chủ shop tại Việt Nam vẫn gặp: tài khoản lạ nhắn tin dụ đầu tư, giả danh nhân viên hỗ trợ, gửi liên kết giả mạo trang đăng nhập hoặc chiếm tài khoản rồi nhắn tin vay tiền bạn bè. Việc một đợt gỡ lớn diễn ra không có nghĩa các thủ đoạn này biến mất; Meta cũng chỉ nói mục tiêu là làm cho các mạng lưới khó tiếp cận nạn nhân mới và khó tái lập hơn.',
          'Thứ hai, quy mô hơn 245.000 tài khoản bị gỡ trong một đợt cho thấy tài khoản dùng để lừa đảo thường được tạo và vận hành theo mạng lưới, không phải vài tài khoản lẻ. Với chủ Fanpage và BM, hệ quả thực tế là: một tài khoản quản trị bị chiếm có thể bị dùng làm mắt xích phát tán lừa đảo, kéo theo Fanpage bị hạn chế, tài khoản quảng cáo bị khóa hoặc thương hiệu bị khách hàng hiểu nhầm là bên lừa đảo.',
          'Thứ ba, chi tiết cắt hơn 18.000 địa chỉ IP và đóng băng ví tiền số cho thấy hướng xử lý của Meta và cơ quan chức năng đang đi vào hạ tầng vận hành, không chỉ nội dung từng bài đăng. Nhưng ở phía người dùng, hàng rào quyết định vẫn nằm ở tài khoản của chính bạn: mật khẩu riêng, xác thực hai yếu tố và quyền quản trị được rà soát thường xuyên.',
        ],
      },
      {
        heading: 'Việc nên làm ngay để giảm rủi ro bị chiếm tài khoản',
        bullets: [
          'Bật xác thực hai yếu tố bằng ứng dụng xác thực hoặc khóa bảo mật, lưu mã khôi phục ở nơi an toàn; không đưa mã xác thực cho bất kỳ ai, kể cả người tự xưng là nhân viên hỗ trợ.',
          'Không đăng nhập qua liên kết gửi trong tin nhắn, bình luận hay email lạ; tự gõ địa chỉ facebook.com hoặc mở ứng dụng chính thức.',
          'Rà soát danh sách thiết bị đang đăng nhập, email và số điện thoại liên kết; gỡ thiết bị lạ và đổi mật khẩu nếu thấy dấu hiệu bất thường.',
          'Với Fanpage và BM: giữ ít nhất hai quản trị viên tin cậy, gỡ quyền của nhân viên cũ và agency không còn hợp tác, kiểm tra ai đang giữ quyền cao nhất.',
          'Khi thấy tài khoản, Fanpage giả mạo thương hiệu hoặc nhắn tin lừa đảo: chụp màn hình, lưu liên kết và báo cáo qua kênh chính thức trên nền tảng; đồng thời cảnh báo khách hàng trên kênh chính thức của bạn.',
          'Nếu tài khoản đã bị chiếm và bị dùng nhắn tin vay tiền: cảnh báo ngay cho bạn bè, khách hàng bằng kênh khác, rồi xử lý khôi phục theo quy trình tài khoản bị xâm nhập của Meta.',
        ],
      },
      {
        heading: 'Giới hạn cần hiểu đúng',
        paragraphs: [
          'Các con số trên là kết quả Meta công bố cho một đợt phối hợp cụ thể; chúng không đồng nghĩa mọi tài khoản lừa đảo nhắm vào Việt Nam đã bị gỡ, và cũng không bảo đảm tài khoản của bạn an toàn nếu mật khẩu đã lộ hoặc bạn đã đưa mã xác thực cho kẻ gian. Nếu tài khoản, Fanpage hoặc BM của bạn đã bị chiếm quyền, việc khôi phục vẫn phải đi qua quy trình xác minh của Meta và quyết định cuối cùng thuộc về Meta.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Nếu cần hỗ trợ đánh giá tình trạng tài khoản, Fanpage hoặc BM, chi phí được báo riêng qua tin nhắn sau khi xem xét hồ sơ, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['facebook-bi-hack-nhan-tin-vay-tien-ban-be', 'dau-hieu-lua-dao-dich-vu-lay-lai-tai-khoan-facebook', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack' },
  },
  {
    slug: 'facebook-dinh-chi-180-ngay-khang-nghi',
    publishedAt: '2026-12-18T02:06:00+07:00',
    title: 'Facebook bị đình chỉ 180 ngày: còn kịp kháng nghị không, giấy tờ cần khớp gì?',
    description: 'Facebook bị đình chỉ 180 ngày vẫn còn cửa kháng nghị nếu chưa quá hạn trên màn hình. Cách chuẩn bị giấy tờ khớp tên, ngày sinh và gửi đúng một lần qua kênh chính thức.',
    excerpt: 'Còn trong hạn đếm ngược trên màn hình là còn cửa kháng nghị. Điều quyết định là giấy tờ khớp thông tin tài khoản và gửi đúng quy trình ngay từ lần đầu.',
    category: 'Khôi phục tài khoản',
    readTime: '7 phút',
    image: '/article-images/facebook-dinh-chi-180-ngay-khang-nghi.svg',
    keywords: ['facebook bị đình chỉ 180 ngày', 'kháng nghị facebook 180 ngày', 'facebook bị vô hiệu hóa'],
    tags: ['Đình chỉ 180 ngày', 'Vô hiệu hóa', 'Giấy tờ khớp'],
    intro: [
      'Trả lời ngay: nếu màn hình đăng nhập còn hiện thông báo đình chỉ kèm số ngày còn lại để kháng nghị, bạn vẫn còn cơ hội. Meta cho chủ tài khoản một khoảng thời gian để yêu cầu xem xét lại; quá hạn đó hoặc kháng nghị bị từ chối sau khi rà soát, tài khoản có thể bị vô hiệu hóa vĩnh viễn và không yêu cầu xem xét lại được nữa.',
      'Vì vậy việc cần làm không phải là thử nhiều cách cùng lúc, mà là chuẩn bị đúng một lần: thiết bị quen, giấy tờ thật khớp thông tin tài khoản, rồi bấm kháng nghị ngay trên màn hình thông báo.',
    ],
    sections: [
      {
        heading: 'Bước 1: Đọc kỹ màn hình thông báo và chụp lại',
        paragraphs: ['Đăng nhập trên điện thoại hoặc máy tính bạn vẫn dùng Facebook trước đây, dùng mạng quen thuộc. Chụp màn hình toàn bộ thông báo: lý do đình chỉ, số ngày còn lại và các nút lựa chọn. Đây là căn cứ để biết bạn đang ở trạng thái nào và còn bao nhiêu thời gian.'],
      },
      {
        heading: 'Bước 2: Chuẩn bị giấy tờ khớp thông tin tài khoản',
        bullets: [
          'Một giấy tờ tùy thân do cơ quan nhà nước cấp, ví dụ căn cước công dân, hộ chiếu hoặc bằng lái xe, còn hiệu lực và chụp rõ bốn góc trên nền phẳng.',
          'Họ tên trên giấy tờ phải khớp tên hiển thị trên tài khoản; ngày sinh trên tài khoản nên khớp giấy tờ. Lệch tên hoặc lệch ngày sinh là lý do rớt kiểm tra rất thường gặp.',
          'Nếu được yêu cầu quay video selfie: để khuôn mặt rõ trong khung hình, đủ sáng, không đeo khẩu trang hay kính râm, xoay đầu theo hướng dẫn trên màn hình.',
          'Không dùng ảnh chụp lại màn hình, ảnh đã chỉnh sửa hay giấy tờ của người khác. Gửi giấy tờ không thật có thể làm mất cơ hội kháng nghị.',
        ],
      },
      {
        heading: 'Bước 3: Bấm kháng nghị ngay trên màn hình và hoàn tất một mạch',
        paragraphs: [
          'Đường chính thức là nút kháng nghị/phản đối quyết định hiện ngay khi đăng nhập. Hoàn tất mọi bước kiểm tra bảo mật, video selfie hoặc tải giấy tờ trong một lần ngồi, không bỏ dở giữa chừng. Nếu có ô trình bày, viết ngắn gọn, đúng sự thật: tài khoản là của bạn, hoạt động nào bạn cho là bị hiểu nhầm và bạn đề nghị xem xét lại.',
          'Gửi xong, chụp lại màn hình xác nhận và theo dõi email liên kết, kể cả mục thư rác. Đừng gửi thêm nhiều hồ sơ trùng lặp trong lúc chờ, vì mỗi lần gửi lại có thể làm quy trình rối thêm.',
        ],
      },
      {
        heading: 'Lỗi thường gặp làm mất cơ hội',
        bullets: [
          'Để hết hạn đếm ngược mới bắt đầu xử lý.',
          'Đăng nhập từ thiết bị lạ, mạng lạ hoặc bật VPN khiến hệ thống nghi ngờ thêm.',
          'Giấy tờ lệch tên, lệch ngày sinh so với tài khoản, hoặc ảnh mờ, cắt mất góc.',
          'Nhờ người lạ đăng nhập hộ và đưa mật khẩu, mã xác thực cho họ.',
          'Gửi kháng nghị nhiều lần với thông tin mâu thuẫn nhau.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Quyết định cuối cùng thuộc về Meta. Không đơn vị nào cam kết chắc chắn khôi phục được, cũng không ai kéo dài được hạn 180 ngày thay bạn. Việc làm được là chuẩn bị hồ sơ đúng, đủ, khớp thông tin và nộp đúng kênh chính thức ngay từ lần đầu để không tự làm mất cơ hội.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí hỗ trợ, nếu bạn cần đội ngũ rà soát hồ sơ trước khi gửi, được báo riêng qua tin nhắn sau khi đánh giá tình trạng tài khoản, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['khoi-phuc-tai-khoan-facebook-bi-khoa', 'dem-nguoc-180-ngay-facebook-tinh-tu-khi-nao', 'khang-nghi-facebook-dang-cho-xet-duyet-bao-lau', 'khoa-facebook-282-956-la-gi'],
  },
  {
    slug: 'facebook-bi-hack-doi-email-so-dien-thoai',
    publishedAt: '2026-12-18T02:06:00+07:00',
    title: 'Facebook bị hack đổi email, số điện thoại: làm ngay trong giờ đầu tiên',
    description: 'Facebook bị hack và bị đổi email, số điện thoại vẫn có đường lấy lại qua email cũ và facebook.com/hacked. Các bước làm ngay trong giờ đầu và cách khóa chặt tài khoản sau khi lấy lại.',
    excerpt: 'Kẻ gian đổi email, số điện thoại chưa phải là hết đường. Email cũ của bạn thường nhận được thư hoàn tác, và trang khôi phục chính thức của Meta xử lý đúng tình huống này.',
    category: 'Khôi phục tài khoản',
    readTime: '7 phút',
    image: '/article-images/facebook-bi-hack-doi-email-so-dien-thoai.svg',
    keywords: ['facebook bị hack', 'facebook bị hack đổi email', 'lấy lại facebook bị hack'],
    tags: ['Bị hack'],
    intro: [
      'Trả lời ngay: bị hack đổi cả email và số điện thoại vẫn còn đường lấy lại. Khi email của tài khoản bị đổi, Facebook gửi một thư tới địa chỉ email cũ kèm liên kết đặc biệt để hoàn tác việc đổi email và bảo vệ tài khoản. Ngoài ra, trang khôi phục chính thức facebook.com/hacked được Meta làm ra đúng cho tình huống này.',
      'Giờ đầu tiên quan trọng vì kẻ gian có thể tiếp tục đổi thông tin, nhắn tin lừa bạn bè hoặc chiếm Fanpage. Làm theo thứ tự dưới đây, bình tĩnh và chỉ qua kênh chính thức.',
    ],
    sections: [
      {
        heading: 'Bước 1: Mở email cũ, tìm thư hoàn tác của Facebook',
        paragraphs: ['Kiểm tra hộp thư của địa chỉ email từng gắn với tài khoản, kể cả mục thư rác và quảng cáo. Tìm thư thông báo email đã bị thay đổi và bấm liên kết hoàn tác trong thư đó. Trước khi bấm, kiểm tra người gửi thuộc tên miền của Facebook hoặc Meta; nếu không chắc thư là thật, bỏ qua và đi thẳng tới facebook.com/hacked.'],
      },
      {
        heading: 'Bước 2: Vào facebook.com/hacked trên thiết bị quen',
        paragraphs: [
          'Dùng điện thoại hoặc máy tính bạn từng đăng nhập Facebook trước đây, mạng quen thuộc, tắt VPN nếu đang bật. Facebook nhận diện thiết bị quen tốt hơn và quy trình sẽ dẫn bạn đổi mật khẩu, rà soát các lần đăng nhập gần đây.',
          'Nếu còn nhận được mã qua email hoặc tin nhắn, đặt lại mật khẩu bằng mã đó. Nếu không còn dùng được email và số điện thoại nào trên tài khoản, vào facebook.com/login/identify, tìm tài khoản rồi chọn mục cho biết bạn không dùng được các cách trên; hệ thống có thể yêu cầu email mới do bạn kiểm soát và xác nhận danh tính bằng video selfie hoặc giấy tờ tùy thân.',
        ],
      },
      {
        heading: 'Bước 3: Lấy lại xong phải khóa chặt ngay',
        bullets: [
          'Đổi mật khẩu mới, không dùng lại mật khẩu của nơi khác.',
          'Đăng xuất mọi thiết bị lạ trong mục nơi bạn đã đăng nhập.',
          'Bật xác thực hai yếu tố và lưu mã khôi phục ở nơi an toàn.',
          'Kiểm tra email, số điện thoại liên kết và gỡ thông tin của kẻ gian.',
          'Rà soát Fanpage, tài khoản quảng cáo và quyền quản trị; gỡ người lạ khỏi mọi tài sản.',
          'Báo cho bạn bè, khách hàng biết tài khoản từng bị chiếm để họ cảnh giác với tin nhắn vay tiền, gửi liên kết lạ.',
        ],
      },
      {
        heading: 'Lỗi thường gặp làm mất cơ hội',
        bullets: [
          'Đưa mã xác thực cho người tự xưng là hỗ trợ Facebook hoặc dịch vụ lấy lại tài khoản. Meta không bao giờ hỏi mã của bạn qua tin nhắn.',
          'Bấm liên kết trong thư giả mạo rồi nhập mật khẩu.',
          'Chờ nhiều ngày mới xử lý, để kẻ gian đổi hết thông tin và bật xác thực hai yếu tố của họ.',
          'Chỉ đổi mật khẩu mà không đăng xuất thiết bị lạ và không rà soát quyền Fanpage.',
          'Tạo tài khoản mới rồi bỏ mặc tài khoản bị hack tiếp tục nhắn tin lừa người quen.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Khôi phục thành công phụ thuộc vào việc bạn còn giữ được email cũ, thiết bị quen hay giấy tờ khớp tài khoản hay không, và quyết định cuối cùng thuộc về Meta. Không ai ngoài Meta mở được tài khoản của bạn bằng một nút bấm riêng; ai cam kết chắc chắn lấy lại trong vài phút đều đáng ngờ.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Nếu cần đội ngũ đồng hành rà soát từng bước, chi phí được báo riêng qua tin nhắn sau khi đánh giá tình trạng tài khoản.',
        ],
      },
    ],
    related: ['facebook-bi-hack-bat-xac-thuc-hai-yeu-to', 'facebook-bi-hack-nhan-tin-vay-tien-ban-be', 'mat-quyen-quan-tri-fanpage-bm'],
  },
  {
    slug: 'mat-quyen-quan-tri-fanpage-bm',
    publishedAt: '2026-12-18T02:06:00+07:00',
    title: 'Mất quyền quản trị Fanpage, BM bị chuyển: phân biệt mất quyền, bị hack, bị Meta hạn chế',
    description: 'Mất quyền quản trị Fanpage hoặc Business Manager có ba nguyên nhân khác nhau và ba đường xử lý khác nhau. Cách kiểm tra hiện trạng, chuẩn bị hồ sơ sở hữu và gửi tranh chấp quyền qua kênh chính thức của Meta.',
    excerpt: 'Mất quyền Fanpage, bị hack chiếm BM và bị Meta hạn chế tài sản trông giống nhau nhưng xử lý hoàn toàn khác nhau. Xác định đúng loại sự cố trước khi gửi bất kỳ yêu cầu nào.',
    category: 'Fanpage & BM',
    readTime: '8 phút',
    image: '/article-images/mat-quyen-quan-tri-fanpage-bm.svg',
    keywords: ['mất quyền quản trị fanpage', 'lấy lại fanpage', 'mất quyền bm facebook'],
    tags: ['Fanpage', 'BM'],
    intro: [
      'Trả lời ngay: trước khi gửi yêu cầu hỗ trợ, hãy xác định bạn mất quyền ở cấp nào. Chỉ mất quyền trên một Fanpage, mất toàn quyền trong Business Manager (nay gọi là danh mục doanh nghiệp), tài khoản cá nhân bị hack kéo theo, hay tài sản bị Meta hạn chế vì vi phạm chính sách. Bốn tình huống này đi bốn đường khác nhau; gửi sai đường chỉ làm mất thời gian.',
      'Cách nhanh nhất vẫn là nội bộ: nếu trong công ty còn người giữ toàn quyền, người đó cấp lại quyền cho bạn trong vài phút. Chỉ khi không còn ai giữ toàn quyền mới cần tới quy trình tranh chấp quyền của Meta.',
    ],
    sections: [
      {
        heading: 'Bước 1: Kiểm tra hiện trạng trước khi làm gì tiếp',
        bullets: [
          'Trang còn hoạt động, bị khóa hay đã biến mất khỏi tìm kiếm?',
          'Bạn còn giữ quyền nào trên Trang, kể cả quyền một phần hay quyền theo tác vụ?',
          'Trong công ty còn ai có quyền truy cập qua tài khoản cá nhân hoặc Meta Business Suite không?',
          'Tài khoản cá nhân của bạn có dấu hiệu bị hack không: email, mật khẩu bị đổi, đăng nhập lạ?',
          'Có thông báo hạn chế, vô hiệu hóa tài sản từ Meta không?',
        ],
        paragraphs: ['Nếu nghi tài khoản cá nhân bị hack, xử lý tài khoản cá nhân trước qua trang khôi phục chính thức, rồi mới quay lại Fanpage và BM. Nếu tài sản bị Meta hạn chế, đường đi là kháng nghị theo thông báo của Meta, không phải tranh chấp quyền.'],
      },
      {
        heading: 'Bước 2: Nhờ người còn toàn quyền cấp lại, nếu còn',
        paragraphs: ['Chỉ người giữ toàn quyền mới thêm, sửa hoặc gỡ được quyền của người khác trên Trang. Hãy liên hệ đồng nghiệp, nhân viên cũ hoặc agency từng quản lý và yêu cầu bàn giao bằng văn bản. Nhiều vụ mất quyền kết thúc ngay ở bước này nếu quan hệ còn tốt và yêu cầu rõ ràng.'],
      },
      {
        heading: 'Bước 3: Không còn ai giữ toàn quyền thì gửi tranh chấp quyền qua Meta',
        paragraphs: [
          'Meta có quy trình riêng cho tranh chấp quyền quản trị Trang và tranh chấp quyền quản trị danh mục doanh nghiệp, gửi qua Trung tâm hỗ trợ doanh nghiệp. Quy trình này áp dụng cho các trường hợp cụ thể như người giữ quyền là nhân viên hoặc nhà thầu cũ không còn quyền sở hữu, không còn ai giữ toàn quyền, hoặc tranh chấp sở hữu có quyết định của tòa án.',
          'Hồ sơ thường gồm ba phần: giấy tờ tùy thân của người yêu cầu, tài liệu chứng minh doanh nghiệp sở hữu thương hiệu hoặc Trang, và thư xác nhận có chữ ký của người đại diện. Tên người ký thư phải khớp giấy tờ tùy thân, tài liệu nộp ở dạng không chỉnh sửa được như PDF hoặc ảnh chụp rõ nét.',
        ],
      },
      {
        heading: 'Bằng chứng nên chuẩn bị sẵn',
        bullets: [
          'Giấy đăng ký doanh nghiệp, giấy chứng nhận nhãn hiệu nếu có.',
          'Hóa đơn, hợp đồng quảng cáo, tài liệu cho thấy doanh nghiệp vận hành Trang và BM.',
          'Ảnh chụp màn hình quyền quản trị trước đây, email bàn giao, tin nhắn làm việc với agency hoặc nhân viên cũ.',
          'Đường dẫn Trang, mã danh mục doanh nghiệp và danh sách tài sản liên quan.',
        ],
      },
      {
        heading: 'Lỗi thường gặp làm mất cơ hội',
        bullets: [
          'Gửi tranh chấp quyền khi sự cố thật ra là tài khoản bị hack hoặc tài sản bị Meta hạn chế.',
          'Hồ sơ thiếu thư xác nhận, tên người ký không khớp giấy tờ, tài liệu mờ hoặc bị chỉnh sửa.',
          'Đưa mật khẩu, mã xác thực cho dịch vụ hứa lấy lại Fanpage nhanh.',
          'Sau khi lấy lại quyền mà không gỡ người cũ, không rà soát lại toàn bộ quyền truy cập.',
          'Để một tài khoản cá nhân duy nhất giữ toàn quyền mọi tài sản, không có người dự phòng.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Meta không công bố thời gian xử lý tranh chấp quyền và không có kênh trả phí để xử lý nhanh. Kết quả phụ thuộc vào hồ sơ chứng minh sở hữu và quyết định cuối cùng thuộc về Meta; không đơn vị nào cam kết chắc chắn lấy lại được.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí hỗ trợ rà soát hiện trạng và chuẩn bị hồ sơ được báo riêng qua tin nhắn sau khi đánh giá từng trường hợp.',
        ],
      },
    ],
    related: ['fanpage-bi-doi-ten-khi-bi-chiem-quyen', 'xac-minh-doanh-nghiep-bm-that-bai', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok'],
  },
  {
    slug: 'bi-boc-phot-xuyen-tac-giu-bang-chung',
    publishedAt: '2026-12-18T02:06:00+07:00',
    title: 'Bị bóc phốt, xuyên tạc trên Facebook: giữ bằng chứng, lập vi bằng và khiếu nại thế nào?',
    description: 'Bị bóc phốt, xuyên tạc trên Facebook cần giữ bằng chứng trước khi phản ứng, báo cáo nền tảng, gửi yêu cầu gỡ bỏ và cân nhắc hướng pháp lý. Quy trình từng bước và lỗi cần tránh.',
    excerpt: 'Việc đầu tiên khi bị bóc phốt không phải là đăng bài đáp trả, mà là giữ bằng chứng. Bài đăng có thể bị xóa bất cứ lúc nào, và mọi con đường xử lý đều cần chứng cứ.',
    category: 'Bảo vệ danh tiếng',
    readTime: '8 phút',
    image: '/article-images/bi-boc-phot-xuyen-tac-giu-bang-chung.svg',
    keywords: ['bị bóc phốt', 'gỡ bài bóc phốt', 'bị xuyên tạc trên facebook', 'bị bôi nhọ trên mạng xã hội'],
    tags: ['Bóc phốt'],
    intro: [
      'Trả lời ngay: giữ bằng chứng trước, phản ứng sau. Chụp và quay lại toàn bộ bài đăng, bình luận, lượt chia sẻ kèm đường dẫn, tên và mã tài khoản người đăng, thời điểm đăng. Với nội dung quan trọng, lập vi bằng để ghi nhận nội dung đang hiển thị tại thời điểm lập; đây là nguồn chứng cứ chắc chắn hơn ảnh chụp tự làm khi vụ việc đi xa hơn.',
      'Sau khi đã cố định chứng cứ, bạn có ba con đường chạy song song được: báo cáo nền tảng, yêu cầu người đăng gỡ bỏ và cải chính bằng văn bản, và hướng pháp lý khi nội dung sai sự thật gây thiệt hại thật.',
    ],
    sections: [
      {
        heading: 'Bước 1: Cố định bằng chứng trong giờ đầu',
        bullets: [
          'Chụp màn hình toàn bộ bài đăng, bình luận, phần chia sẻ; ghi lại đường dẫn, tên và mã tài khoản, thời điểm đăng.',
          'Quay video màn hình khi cuộn qua trang để thấy rõ ngữ cảnh.',
          'Lưu lại tin nhắn, email liên quan nếu người đăng từng liên hệ đe dọa hoặc đòi tiền.',
          'Nội dung lan nhanh hoặc gây thiệt hại lớn: cân nhắc lập vi bằng ngay khi bài còn hiển thị.',
        ],
      },
      {
        heading: 'Bước 2: Báo cáo vi phạm với nền tảng',
        paragraphs: ['Facebook, TikTok, YouTube và Zalo đều có chức năng báo cáo nội dung vu khống, quấy rối, lộ thông tin cá nhân hoặc giả mạo. Báo cáo đúng loại vi phạm, kèm đường dẫn cụ thể và mô tả ngắn gọn điểm sai sự thật. Lưu lại mã số báo cáo để theo dõi và làm căn cứ khi cần leo thang.'],
      },
      {
        heading: 'Bước 3: Gửi yêu cầu gỡ bỏ bằng văn bản',
        paragraphs: ['Một văn bản yêu cầu gỡ bỏ, cải chính gửi tới người đăng, nêu rõ nội dung nào sai sự thật, căn cứ pháp luật và thời hạn khắc phục, thường giải quyết được nhiều vụ việc mà không phải đi xa hơn. Giữ giọng điệu bình tĩnh, đúng trọng tâm; tránh đe dọa quá mức hoặc xúc phạm ngược lại.'],
      },
      {
        heading: 'Bước 4: Cân nhắc hướng pháp lý khi thiệt hại thật',
        paragraphs: [
          'Pháp luật Việt Nam bảo vệ danh dự, nhân phẩm và uy tín: người bị xâm phạm có quyền yêu cầu gỡ bỏ thông tin sai, cải chính, xin lỗi công khai và bồi thường thiệt hại. Hành vi cung cấp, chia sẻ thông tin sai sự thật, vu khống, xúc phạm danh dự trên mạng xã hội có thể bị xử phạt hành chính và buộc gỡ bỏ; trường hợp nghiêm trọng có thể bị xem xét trách nhiệm hình sự về tội làm nhục người khác hoặc vu khống.',
          'Hướng nào phù hợp phụ thuộc mục tiêu của bạn: gỡ bài nhanh, được xin lỗi và bồi thường, hay xử lý người vi phạm. Đây là quyết định nên có tư vấn pháp lý riêng cho từng vụ việc cụ thể.',
        ],
      },
      {
        heading: 'Lỗi thường gặp làm vụ việc tệ hơn',
        bullets: [
          'Đăng bài đáp trả bằng lời lẽ xúc phạm, khiến chính bạn bị xử lý về hành vi tương tự và làm vụ việc lan rộng.',
          'Chưa giữ bằng chứng đã nhắn tin yêu cầu gỡ, để người đăng xóa bài và mất chứng cứ.',
          'Chỉ chụp một phần bài đăng, không có đường dẫn và thời điểm.',
          'Thuê người báo cáo hàng loạt, đánh giá ảo trả đũa hoặc tấn công ngược tài khoản người đăng.',
          'Đưa tiền cho người đe dọa đăng bài mà không lưu chứng cứ và không báo cơ quan chức năng khi có dấu hiệu cưỡng đoạt.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Nền tảng quyết định gỡ hay không theo chính sách của họ; cơ quan chức năng và tòa án quyết định theo chứng cứ và pháp luật. Không ai cam kết chắc chắn gỡ được mọi bài đăng hay xử lý trong một mốc thời gian cố định. Việc làm được là cố định chứng cứ chắc, khiếu nại đúng kênh và chọn hướng xử lý khớp mục tiêu.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí hỗ trợ đánh giá vụ việc và chuẩn bị hồ sơ khiếu nại được báo riêng qua tin nhắn sau khi xem nội dung cụ thể.',
        ],
      },
    ],
    related: ['khung-hoang-truyen-thong-24-gio-dau', 'go-review-xau-danh-gia-ao'],
  },
  {
    slug: 'khoa-facebook-282-956-la-gi',
    publishedAt: '2026-12-18T02:06:00+07:00',
    title: 'Khóa Facebook 282, 956 là gì? Khác vô hiệu hóa vĩnh viễn thế nào?',
    description: 'Khóa 956 là khóa bảo mật tạm thời, 282 là đình chỉ 180 ngày chờ kháng nghị, vô hiệu hóa vĩnh viễn là trạng thái cuối. Cách nhận biết từng dạng và hướng xử lý đúng kênh chính thức.',
    excerpt: '282 và 956 là cách cộng đồng gọi tắt theo số đuôi đường dẫn kiểm tra của Meta. Nhận biết đúng dạng khóa giúp bạn không đi nhầm hướng xử lý.',
    category: 'Khôi phục tài khoản',
    readTime: '6 phút',
    image: '/article-images/khoa-facebook-282-956-la-gi.svg',
    keywords: ['khóa facebook 282', 'khóa facebook 956', 'checkpoint 282', 'két sắt tím 956'],
    tags: ['Khóa 282', 'Khóa 956', 'Đình chỉ 180 ngày', 'Vô hiệu hóa'],
    intro: [
      'Trả lời ngay: 956 thường là khóa bảo mật tạm thời khi hệ thống phát hiện đăng nhập bất thường; 282 thường gắn với màn hình đình chỉ 180 ngày chờ kháng nghị xác minh danh tính; vô hiệu hóa vĩnh viễn là trạng thái cuối khi quá hạn kháng nghị, kháng nghị bị từ chối hoặc vi phạm nghiêm trọng. Ba trạng thái này khác nhau về cơ hội và cách xử lý.',
      'Lưu ý: 282 và 956 không phải tên chính thức của Meta, mà là cách cộng đồng gọi tắt theo ba số cuối của đường dẫn màn hình kiểm tra. Điều quan trọng là đọc đúng thông báo trên màn hình của bạn, không chỉ dựa vào con số người khác gọi.',
    ],
    sections: [
      {
        heading: 'Khóa 956: khóa bảo mật tạm thời',
        paragraphs: ['Màn hình thường hiện biểu tượng ổ khóa và thông báo tài khoản đã bị khóa để bảo vệ an toàn. Nguyên nhân phổ biến là đăng nhập từ thiết bị hoặc địa chỉ mạng lạ, đổi mật khẩu và thông tin liên hệ dồn dập, hoặc dùng công cụ tự động. Hướng xử lý là xác minh qua email, số điện thoại chính chủ hoặc thông tin tài khoản theo đúng hướng dẫn trên màn hình, trên thiết bị quen thuộc.'],
      },
      {
        heading: 'Khóa 282: đình chỉ 180 ngày chờ kháng nghị',
        paragraphs: ['Màn hình thông báo tài khoản bị đình chỉ và đếm ngược thời gian để gửi kháng nghị, thường kèm yêu cầu xác minh danh tính bằng video selfie hoặc giấy tờ tùy thân. Nguyên nhân có thể là hệ thống nghi ngờ danh tính không thật, hành vi spam hoặc liên đới từ tài sản quảng cáo vi phạm. Đây là trạng thái có hạn: quá hạn kháng nghị hoặc kháng nghị bị từ chối, tài khoản có thể bị vô hiệu hóa vĩnh viễn.'],
      },
      {
        heading: 'Vô hiệu hóa vĩnh viễn: trạng thái cuối',
        paragraphs: ['Khi tài khoản đã bị vô hiệu hóa vĩnh viễn, màn hình thường không còn nút kháng nghị hoặc thông báo rõ không thể yêu cầu xem xét lại. Trường hợp vi phạm nghiêm trọng, Meta có thể vô hiệu hóa ngay mà không đình chỉ trước. Ở trạng thái này, cần tập trung bảo vệ các tài sản còn lại như Fanpage, BM và dữ liệu khách hàng, thay vì tiếp tục gửi hồ sơ vào kênh không còn mở.'],
      },
      {
        heading: 'Cách xử lý đúng cho từng dạng',
        bullets: [
          '956: xác minh bảo mật trên thiết bị quen, mạng quen; sau khi mở được, đổi mật khẩu và bật xác thực hai yếu tố.',
          '282: chuẩn bị giấy tờ thật khớp tên và ngày sinh trên tài khoản, quay video selfie rõ mặt, bấm kháng nghị ngay trên màn hình và hoàn tất một mạch.',
          'Vô hiệu hóa vĩnh viễn: đọc kỹ thông báo còn lựa chọn xem xét lại hay không; nếu còn, gửi đúng một lần với hồ sơ đầy đủ; nếu không còn, chuyển sang bảo vệ tài sản và xây lại kênh chính thức.',
          'Mọi dạng khóa: không dùng giấy tờ giả, không nhờ người lạ đăng nhập hộ, không đưa mã xác thực cho bất kỳ ai.',
        ],
      },
      {
        heading: 'Lỗi thường gặp',
        bullets: [
          'Nghe người khác gọi tên dạng khóa rồi làm theo hướng dẫn cũ, trong khi màn hình của mình là trạng thái khác.',
          'Dùng liên kết biểu mẫu cũ đã đóng thay vì nút kháng nghị trên màn hình và Trung tâm hỗ trợ chính thức.',
          'Nộp giấy tờ lệch thông tin tài khoản hoặc ảnh chụp lại màn hình.',
          'Để một tài khoản duy nhất giữ toàn quyền Fanpage và BM, khóa một tài khoản là khóa cả hệ thống.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Quyết định mở khóa thuộc về Meta theo kết quả xác minh và mức độ vi phạm. Không ai cam kết chắc chắn mở được mọi dạng khóa, đặc biệt là vô hiệu hóa vĩnh viễn. Việc làm được là nhận diện đúng trạng thái, chuẩn bị hồ sơ khớp thông tin và đi đúng kênh chính thức ngay từ lần đầu.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí hỗ trợ đánh giá dạng khóa và rà soát hồ sơ được báo riêng qua tin nhắn sau khi xem màn hình thông báo của bạn.',
        ],
      },
    ],
    related: ['facebook-dinh-chi-180-ngay-khang-nghi', 'mat-quyen-quan-tri-fanpage-bm'],
  },
  {
    slug: 'go-review-xau-danh-gia-ao',
    publishedAt: '2026-12-18T02:06:00+07:00',
    title: 'Gỡ review xấu, đánh giá ảo cho doanh nghiệp: báo cáo đúng chính sách Google và Facebook',
    description: 'Doanh nghiệp không tự xóa được review xấu, nhưng có thể yêu cầu Google và Facebook gỡ đánh giá vi phạm chính sách như spam, giả mạo, xung đột lợi ích. Cách lưu bằng chứng, báo cáo và phản hồi giữ uy tín.',
    excerpt: 'Review 1 sao thật vì dịch vụ chưa tốt thì phải khắc phục và phản hồi. Review ảo, spam, đối thủ phá hoại thì báo cáo gỡ theo chính sách nền tảng, kèm bằng chứng.',
    category: 'Bảo vệ danh tiếng',
    readTime: '7 phút',
    image: '/article-images/go-review-xau-danh-gia-ao.svg',
    keywords: ['gỡ review xấu', 'đánh giá ảo google maps', 'review 1 sao ảo', 'gỡ đánh giá xấu facebook'],
    tags: ['Review xấu'],
    intro: [
      'Trả lời ngay: chủ doanh nghiệp không tự xóa được bất kỳ đánh giá nào, kể cả đánh giá xấu. Google và Facebook chỉ gỡ những đánh giá vi phạm chính sách của họ, như spam và nội dung giả mạo, xung đột lợi ích, nội dung không phù hợp hoặc thông tin sai sự thật có căn cứ chứng minh. Đánh giá tiêu cực thật từ khách hàng thật thì không gỡ được bằng báo cáo; cách xử lý là phản hồi chuyên nghiệp và khắc phục.',
      'Vì vậy bước đầu tiên luôn là phân loại: đâu là khách thật đang phàn nàn, đâu là đánh giá ảo cần báo cáo. Trộn hai loại này vào một hồ sơ sẽ làm yêu cầu gỡ mất sức thuyết phục.',
    ],
    sections: [
      {
        heading: 'Bước 1: Phân loại và lưu bằng chứng',
        bullets: [
          'Chụp màn hình từng đánh giá kèm tên tài khoản, thời điểm, nội dung và đường dẫn.',
          'Ghi nhận dấu hiệu bất thường: tài khoản mới, không ảnh đại diện, đánh giá hàng loạt cùng khung giờ, nội dung sao chép, nhắc tới dịch vụ doanh nghiệp không cung cấp.',
          'Đối chiếu với dữ liệu vận hành: lịch hẹn, hóa đơn, camera, nhật ký phục vụ để chứng minh không có giao dịch tương ứng, nếu có.',
          'Lưu lại tin nhắn đòi tiền để gỡ đánh giá, nếu có; đây là bằng chứng quan trọng và có dấu hiệu cưỡng đoạt.',
        ],
      },
      {
        heading: 'Bước 2: Phản hồi công khai bình tĩnh trước',
        paragraphs: ['Khách hàng mới đọc cả đánh giá lẫn cách doanh nghiệp trả lời. Phản hồi ngắn gọn, lịch sự, không tranh cãi, mời liên hệ qua kênh chính thức để kiểm tra. Với đánh giá nghi ảo, vẫn trả lời trung tính và nêu rõ doanh nghiệp không tìm thấy thông tin giao dịch tương ứng, đề nghị người đánh giá cung cấp thêm thông tin qua hotline.'],
      },
      {
        heading: 'Bước 3: Báo cáo đúng lý do trên từng nền tảng',
        paragraphs: [
          'Trên Google, đăng nhập tài khoản quản lý hồ sơ doanh nghiệp, mở mục đánh giá, chọn báo cáo bài đánh giá và chọn lý do khớp nhất: spam hoặc giả mạo với tài khoản ảo, xung đột lợi ích khi có bằng chứng liên quan đối thủ hoặc nhân sự cũ. Nếu báo cáo đầu tiên bị từ chối, dùng công cụ quản lý bài đánh giá trong Trung tâm trợ giúp để gửi kháng nghị kèm bảng tổng hợp bằng chứng.',
          'Trên Facebook, báo cáo đánh giá, bình luận vi phạm qua chức năng báo cáo của Trang và lưu mã số báo cáo. Trường hợp bão đánh giá hàng loạt trong thời gian ngắn, đóng gói bằng chứng theo dòng thời gian và leo thang qua kênh hỗ trợ doanh nghiệp chính thức thay vì báo cáo rời rạc từng bài.',
        ],
      },
      {
        heading: 'Lỗi thường gặp làm yêu cầu gỡ bị từ chối',
        bullets: [
          'Báo cáo mọi đánh giá 1 sao, kể cả đánh giá thật, với cùng một lý do.',
          'Không có bằng chứng đối chiếu, chỉ khẳng định đó là review ảo.',
          'Trả lời đánh giá bằng lời lẽ gay gắt, đổ lỗi hoặc tiết lộ thông tin khách hàng.',
          'Mua đánh giá 5 sao ảo để cân bằng điểm; đây cũng là vi phạm chính sách và có thể bị xử lý nặng hơn.',
          'Trả tiền cho người đòi tiền gỡ review mà không lưu chứng cứ.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Quyết định gỡ thuộc về Google hoặc Meta theo chính sách nội dung của họ và bằng chứng bạn cung cấp. Không ai cam kết chắc chắn gỡ được mọi đánh giá xấu, và đánh giá thật phản ánh trải nghiệm thật thì con đường đúng là cải thiện dịch vụ, phản hồi cầu thị và mời khách hàng thật để lại đánh giá thật.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí hỗ trợ rà soát, phân loại và chuẩn bị hồ sơ báo cáo được báo riêng qua tin nhắn sau khi đánh giá tình trạng cụ thể.',
        ],
      },
    ],
    related: ['bi-boc-phot-xuyen-tac-giu-bang-chung', 'khung-hoang-truyen-thong-24-gio-dau'],
  },
  {
    slug: 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok',
    publishedAt: '2026-12-18T02:06:00+07:00',
    title: 'Tài khoản giả mạo thương hiệu trên Facebook, TikTok: hồ sơ khiếu nại cần gì?',
    description: 'Tài khoản giả mạo thương hiệu trên Facebook, TikTok cần báo cáo mạo danh kèm bằng chứng sở hữu. Cách thu thập chứng cứ, chọn đúng loại khiếu nại và giấy tờ doanh nghiệp cần chuẩn bị.',
    excerpt: 'Báo cáo mạo danh xử lý tài khoản giả; khiếu nại nhãn hiệu và bản quyền xử lý logo, nội dung bị sao chép. Nhiều trường hợp cần gửi cả hai, kèm bằng chứng đã cố định trước.',
    category: 'Bảo vệ thương hiệu',
    readTime: '7 phút',
    image: '/article-images/tai-khoan-gia-mao-thuong-hieu-facebook-tiktok.svg',
    keywords: ['tài khoản giả mạo thương hiệu', 'giả mạo fanpage', 'khiếu nại mạo danh tiktok', 'báo cáo tài khoản giả mạo facebook'],
    tags: ['Giả mạo thương hiệu'],
    intro: [
      'Trả lời ngay: thu thập bằng chứng trước khi báo cáo, vì tài khoản giả thường xóa bài, đổi tên hoặc khóa trang ngay khi bị phát hiện. Sau đó báo cáo mạo danh đối với chính tài khoản giả, và gửi thêm khiếu nại nhãn hiệu hoặc bản quyền nếu họ dùng logo, tên thương hiệu đã đăng ký hoặc sao chép nội dung của bạn.',
      'Không cần có giấy chứng nhận nhãn hiệu mới báo cáo mạo danh được. Nhưng nếu có đăng ký nhãn hiệu, khiếu nại sở hữu trí tuệ sẽ có thêm căn cứ mạnh, nhất là khi tài khoản giả bán hàng, thu tiền của khách.',
    ],
    sections: [
      {
        heading: 'Bước 1: Cố định bằng chứng',
        bullets: [
          'Đường dẫn đầy đủ của tài khoản giả, không chỉ tên hiển thị vì tên có thể đổi.',
          'Ảnh chụp hồ sơ, ảnh đại diện, phần giới thiệu, bài đăng, quảng cáo và tin nhắn chào bán, kèm thời điểm chụp.',
          'Đường dẫn tài khoản chính thức và website chính thức của thương hiệu.',
          'Tin nhắn khách hàng bị lừa, biên lai chuyển tiền nếu có và được khách đồng ý cung cấp.',
          'Giấy đăng ký doanh nghiệp, giấy chứng nhận nhãn hiệu, tài liệu chứng minh quyền đại diện thương hiệu.',
        ],
      },
      {
        heading: 'Bước 2: Báo cáo mạo danh trên từng nền tảng',
        paragraphs: [
          'Trên Facebook, vào trang hoặc hồ sơ giả, chọn mục báo cáo và lý do giả mạo doanh nghiệp bạn đại diện. Nếu không có tài khoản Facebook, dùng biểu mẫu báo cáo mạo danh trong Trung tâm trợ giúp.',
          'Trên TikTok, vào hồ sơ giả, chọn chia sẻ hoặc menu, chọn báo cáo tài khoản với lý do mạo danh. TikTok cũng có biểu mẫu trực tuyến cho thương hiệu và người không có tài khoản TikTok, có thể yêu cầu giấy tờ chứng minh quyền đại diện.',
        ],
      },
      {
        heading: 'Bước 3: Gửi thêm khiếu nại sở hữu trí tuệ khi cần',
        paragraphs: ['Nếu tài khoản giả dùng logo, tên nhãn hiệu đã đăng ký, sao chép video, ảnh sản phẩm hoặc bán hàng giả, gửi thêm khiếu nại nhãn hiệu, bản quyền qua biểu mẫu sở hữu trí tuệ của Meta hoặc TikTok. Hai loại khiếu nại được xét theo chính sách khác nhau; một loại bị từ chối không có nghĩa loại còn lại cũng vậy. Doanh nghiệp có nhãn hiệu đã đăng ký có thể cân nhắc chương trình bảo vệ quyền thương hiệu của Meta để tìm và báo cáo vi phạm ở quy mô lớn hơn.'],
      },
      {
        heading: 'Bước 4: Cảnh báo khách hàng trên kênh chính thức',
        paragraphs: ['Đăng thông báo ngắn trên Fanpage, TikTok và website chính thức: kênh chính thức duy nhất, số điện thoại và tài khoản nhận tiền chính thức, cảnh báo không chuyển tiền cho tài khoản lạ. Ghim bài cảnh báo trong thời gian tài khoản giả còn hoạt động và hướng dẫn khách hàng kiểm tra đường dẫn trước khi mua.'],
      },
      {
        heading: 'Lỗi thường gặp',
        bullets: [
          'Báo cáo ngay khi chưa lưu đường dẫn và ảnh chụp, tài khoản giả đổi tên là mất dấu vết.',
          'Chỉ báo cáo mạo danh trong ứng dụng một lần rồi bỏ mặc khi bị từ chối, không bổ sung bằng chứng sở hữu.',
          'Nhắn tin đe dọa tài khoản giả khiến họ xóa chứng cứ và chuyển sang tài khoản khác.',
          'Đưa mật khẩu, mã xác thực cho dịch vụ hứa xóa tài khoản giả nhanh.',
          'Không cảnh báo khách hàng, để khách tiếp tục chuyển tiền cho tài khoản giả.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Quyết định xử lý thuộc về Meta hoặc TikTok theo chính sách mạo danh và sở hữu trí tuệ của họ. Tài khoản giả có thể xuất hiện lại dưới tên khác, nên bảo vệ thương hiệu là việc theo dõi định kỳ, không phải một lần báo cáo là xong vĩnh viễn. Không ai cam kết chắc chắn xóa được mọi tài khoản giả trong một mốc cố định.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí hỗ trợ rà soát bằng chứng và chuẩn bị hồ sơ khiếu nại được báo riêng qua tin nhắn sau khi đánh giá từng trường hợp.',
        ],
      },
    ],
    related: ['mat-quyen-quan-tri-fanpage-bm', 'bi-boc-phot-xuyen-tac-giu-bang-chung'],
  },
  {
    slug: 'khung-hoang-truyen-thong-24-gio-dau',
    publishedAt: '2026-12-18T02:06:00+07:00',
    title: 'Khủng hoảng truyền thông doanh nghiệp: 24 giờ đầu làm gì, không làm gì?',
    description: '24 giờ đầu khủng hoảng truyền thông quyết định sự việc lắng xuống hay lan rộng. Quy trình xác minh sự thật, lập nhóm xử lý, thống nhất thông điệp, phản hồi đúng kênh và những điều tuyệt đối tránh.',
    excerpt: 'Im lặng quá lâu, phát ngôn khi chưa xác minh và mỗi người nói một kiểu là ba lỗi làm khủng hoảng lan rộng. Quy trình 24 giờ đầu gói trong năm việc không được bỏ.',
    category: 'Khủng hoảng truyền thông',
    readTime: '8 phút',
    image: '/article-images/khung-hoang-truyen-thong-24-gio-dau.svg',
    keywords: ['khủng hoảng truyền thông', 'xử lý khủng hoảng truyền thông', 'khủng hoảng truyền thông doanh nghiệp'],
    tags: ['Khủng hoảng truyền thông'],
    intro: [
      'Trả lời ngay: trong 24 giờ đầu, doanh nghiệp cần xác minh sự thật, lập nhóm xử lý với một người phát ngôn duy nhất, thống nhất thông điệp, phản hồi trên chính kênh phát sinh sự việc và cập nhật đúng hẹn đã hứa. Chưa có kết luận cuối cùng vẫn phải có thông báo ghi nhận sự việc; im lặng thường bị hiểu là thừa nhận hoặc thiếu tôn trọng khách hàng.',
      'Ngược lại, phát ngôn vội khi chưa xác minh, đổ lỗi, xóa bình luận hàng loạt hoặc để nhiều người phát ngôn mâu thuẫn nhau là cách nhanh nhất biến một sự cố thành khủng hoảng niềm tin.',
    ],
    sections: [
      {
        heading: 'Giờ đầu tiên: xác minh sự thật, cố định bằng chứng',
        paragraphs: ['Thu thập bài đăng gốc, đường dẫn, thời điểm, hóa đơn, camera, nhật ký hệ thống và phản ánh của khách hàng liên quan. Phân biệt rõ ba nhóm: điều đã biết chắc, điều chưa rõ và tin đồn. Bảo vệ con người trước: nếu sản phẩm hoặc dịch vụ có nguy cơ gây hại, tạm dừng phần liên quan và hỗ trợ người bị ảnh hưởng trước khi nghĩ tới hình ảnh.'],
      },
      {
        heading: 'Lập nhóm xử lý và một đầu mối phát ngôn',
        paragraphs: ['Nhóm gồm người có quyền quyết định, bộ phận liên quan trực tiếp, truyền thông và pháp lý nếu cần. Chỉ định một người phát ngôn duy nhất, thống nhất kênh chính thức để cập nhật. Nhân viên được hướng dẫn chuyển mọi câu hỏi của khách hàng và báo chí về đầu mối này, không tự bình luận trên tài khoản cá nhân.'],
      },
      {
        heading: 'Thống nhất thông điệp ba ý',
        bullets: [
          'Chuyện gì đã xảy ra, theo thông tin đã xác minh.',
          'Doanh nghiệp chịu trách nhiệm đến đâu và đang làm gì để khắc phục.',
          'Khi nào cập nhật tiếp theo và khách hàng liên hệ qua kênh nào.',
        ],
        paragraphs: ['Thông báo ban đầu có thể ngắn: ghi nhận sự việc, nêu hành động đang làm và hẹn thời điểm cập nhật. Không hứa điều chưa chắc làm được, không kết luận nguyên nhân khi chưa kiểm tra xong.'],
      },
      {
        heading: 'Phản hồi đúng kênh, cập nhật đúng hẹn',
        paragraphs: ['Sự việc phát sinh ở đâu, trả lời ở đó trước, đồng thời đăng thông tin chính thức trên website và kênh của doanh nghiệp. Theo dõi diễn biến, trả lời câu hỏi chính đáng và cập nhật đúng thời điểm đã hứa kể cả khi chưa có tin mới. Nếu nội dung lan truyền là sai sự thật, song song báo cáo nền tảng và chuẩn bị hồ sơ khiếu nại theo chứng cứ đã cố định.'],
      },
      {
        heading: 'Những điều tuyệt đối không làm',
        bullets: [
          'Im lặng quá lâu hoặc chỉ xóa bài, xóa bình luận, chặn người phàn nàn.',
          'Phát ngôn khi chưa xác minh, suy đoán nguyên nhân, đổ lỗi cho khách hàng.',
          'Nhiều người phát ngôn mâu thuẫn, nhân viên tự đăng bài giải thích trái chiều.',
          'Thuê đánh giá ảo, bình luận ảo để át tiếng nói tiêu cực.',
          'Đe dọa pháp lý công khai với khách hàng đang phản ánh thật.',
          'Hứa bồi thường, cam kết kết quả khi chưa có quyết định của người có thẩm quyền.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Không ai kiểm soát được toàn bộ dư luận và không có cách làm khủng hoảng biến mất trong một đêm. Điều doanh nghiệp kiểm soát được là tốc độ xác minh, sự nhất quán của thông điệp, hành động khắc phục thật và việc cập nhật minh bạch. Nền tảng, báo chí và cơ quan chức năng quyết định phần của họ theo chứng cứ và quy định liên quan.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí hỗ trợ đánh giá mức độ khủng hoảng và đồng hành xử lý được báo riêng qua tin nhắn sau khi nắm tình hình cụ thể.',
        ],
      },
    ],
    related: ['bi-boc-phot-xuyen-tac-giu-bang-chung', 'go-review-xau-danh-gia-ao'],
  },
  {
    slug: 'giay-to-khong-khop-ten-ngay-sinh-khang-nghi-facebook',
    publishedAt: '2026-12-18T02:43:00+07:00',
    title: 'Giấy tờ không khớp tên, ngày sinh khi kháng nghị Facebook bị vô hiệu hóa: xử lý thế nào?',
    description: 'Giấy tờ lệch tên hoặc ngày sinh so với tài khoản Facebook bị vô hiệu hóa vẫn có cách chuẩn bị hồ sơ kháng nghị đúng kênh chính thức, và những việc tuyệt đối không làm để tránh mất cơ hội.',
    excerpt: 'Lệch dấu, lệch thứ tự tên khác hẳn tài khoản mang tên người khác hoặc ngày sinh khai sai. Phân biệt đúng mức lệch trước khi gửi kháng nghị quyết định cơ hội còn lại.',
    category: 'Khôi phục tài khoản',
    readTime: '7 phút',
    image: '/article-images/giay-to-khong-khop-ten-ngay-sinh-khang-nghi-facebook.svg',
    keywords: ['giấy tờ không khớp facebook', 'kháng nghị facebook lệch ngày sinh', 'facebook bị vô hiệu hóa giấy tờ không khớp tên'],
    tags: ['Giấy tờ khớp', 'Vô hiệu hóa', 'Đình chỉ 180 ngày'],
    intro: [
      'Trả lời ngay: giấy tờ không khớp không tự động nghĩa là hết cơ hội, nhưng mức độ lệch quyết định rất nhiều. Lệch dấu tiếng Việt, lệch thứ tự họ tên hoặc tên thường gọi gần với tên thật thường dễ giải trình hơn nhiều so với tài khoản mang tên hoàn toàn khác, biệt danh không liên quan, hoặc ngày sinh khai sai hẳn so với giấy tờ.',
      'Điều không được làm là sửa ảnh giấy tờ, mượn giấy tờ của người khác hay tạo giấy tờ giả để cho khớp. Việc đó biến một hồ sơ yếu thành hồ sơ không trung thực và có thể làm mất luôn cơ hội xem xét lại. Cách đúng là nộp giấy tờ thật của chính chủ tài khoản, kèm giải trình ngắn gọn nếu màn hình kháng nghị có ô trình bày.',
    ],
    sections: [
      {
        heading: 'Bước 1: Đối chiếu chính xác điểm lệch trước khi gửi',
        bullets: [
          'Tên hiển thị trên tài khoản so với họ tên trên giấy tờ: lệch dấu, lệch thứ tự, thiếu tên đệm hay khác hẳn?',
          'Ngày sinh trên tài khoản so với giấy tờ: lệch ngày tháng, lệch năm hay sai hoàn toàn?',
          'Tài khoản từng đổi tên hợp pháp, đổi tên sau kết hôn hoặc dùng tên thường gọi trong thời gian dài không?',
          'Màn hình kháng nghị đang yêu cầu gì: video selfie, tải giấy tờ, hay cả hai, và còn bao nhiêu thời gian để gửi?',
        ],
        paragraphs: ['Chụp lại màn hình thông báo đình chỉ hoặc vô hiệu hóa, gồm lý do và hạn kháng nghị nếu có. Đây là căn cứ để chọn đúng cách chuẩn bị thay vì gửi thử nhiều lần.'],
      },
      {
        heading: 'Bước 2: Chuẩn bị giấy tờ thật khớp nhất có thể',
        bullets: [
          'Một giấy tờ tùy thân do cơ quan nhà nước cấp của chính chủ tài khoản, còn hiệu lực, chụp rõ bốn góc trên nền phẳng, đủ sáng, không lóa, không cắt mất thông tin.',
          'Nếu đã đổi tên hợp pháp, chuẩn bị thêm giấy tờ thể hiện việc đổi tên để chứng minh tên cũ và tên mới là cùng một người, phòng khi được yêu cầu bổ sung.',
          'Nếu được yêu cầu quay video selfie, để khuôn mặt rõ trong khung hình, không đeo khẩu trang hay kính râm, làm đúng hướng dẫn xoay đầu trên màn hình.',
          'Không nộp ảnh chụp lại màn hình, ảnh đã qua chỉnh sửa hay giấy tờ của người thân. Giấy tờ chỉ nộp trực tiếp trong quy trình của Meta, không gửi cho người lạ qua tin nhắn.',
        ],
      },
      {
        heading: 'Bước 3: Gửi kháng nghị qua kênh chính thức, giải trình ngắn và thật',
        paragraphs: [
          'Đường chính thức là nút kháng nghị hiện ngay trên màn hình đăng nhập hoặc mục chất lượng tài khoản nếu bạn còn vào được. Dùng thiết bị và mạng quen thuộc, hoàn tất mọi bước xác minh trong một lần ngồi, không bỏ dở giữa chừng.',
          'Nếu có ô trình bày, viết ngắn gọn đúng sự thật: tài khoản thuộc về bạn, điểm lệch nằm ở đâu và vì sao, ví dụ tên trên tài khoản là tên thường gọi hoặc ngày sinh từng nhập sai, đồng thời đề nghị xem xét lại. Không viết dài dòng, không kể câu chuyện mâu thuẫn với giấy tờ đã nộp. Gửi xong chụp lại màn hình xác nhận và theo dõi email liên kết, kể cả mục thư rác.',
          'Nếu hồ sơ lệch thông tin khiến bạn không chắc nên gửi thế nào cho đúng ngay lần đầu, trang dịch vụ mở khóa Facebook bị vô hiệu hóa của Crisis Shield trình bày phạm vi hỗ trợ rà soát hồ sơ trước khi gửi và giới hạn thật của việc này.',
        ],
      },
      {
        heading: 'Lỗi thường gặp làm mất cơ hội',
        bullets: [
          'Chỉnh sửa ảnh giấy tờ hoặc dùng giấy tờ của người khác để cho khớp tên, ngày sinh.',
          'Gửi nhiều hồ sơ với thông tin giải trình mâu thuẫn nhau trong lúc hồ sơ trước chưa có kết quả.',
          'Đăng nhập từ thiết bị lạ, mạng lạ hoặc bật VPN khi gửi kháng nghị.',
          'Ảnh giấy tờ mờ, lóa, cắt mất góc khiến hệ thống không đọc được thông tin.',
          'Nhờ người lạ đăng nhập hộ và đưa mật khẩu, mã xác thực cho họ.',
          'Chờ tới sát hạn kháng nghị mới bắt đầu chuẩn bị giấy tờ.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Quyết định cuối cùng thuộc về Meta. Tài khoản mang tên khác hẳn giấy tờ hoặc ngày sinh sai hoàn toàn có cơ hội thấp hơn rõ rệt, và không đơn vị nào cam kết chắc chắn mở được, cũng không ai sửa được thông tin trên hệ thống của Meta thay bạn. Việc làm được là nộp hồ sơ thật, khớp nhất có thể, giải trình trung thực và đúng kênh chính thức ngay từ lần đầu.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí hỗ trợ rà soát hồ sơ, nếu bạn cần, được báo riêng qua tin nhắn sau khi đánh giá mức lệch thông tin và trạng thái tài khoản.',
        ],
      },
    ],
    related: ['facebook-dinh-chi-180-ngay-khang-nghi', 'khoa-facebook-282-956-la-gi'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa' },
  },
  {
    slug: 'khang-nghi-facebook-bi-tu-choi-con-duong-nao',
    publishedAt: '2026-12-18T02:43:00+07:00',
    title: 'Kháng nghị Facebook bị từ chối: còn đường nào không, khi nào nên dừng?',
    description: 'Kháng nghị Facebook bị từ chối chưa chắc đã hết đường nếu màn hình còn lựa chọn xem xét lại. Cách đọc đúng thông báo, tránh biểu mẫu cũ và biết khi nào nên dừng để bảo vệ tài sản còn lại.',
    excerpt: 'Điểm quyết định không nằm ở lời hứa của dịch vụ nào, mà ở thông báo trên màn hình của bạn: còn nút xem xét lại hay đã là quyết định cuối cùng của Meta.',
    category: 'Khôi phục tài khoản',
    readTime: '7 phút',
    image: '/article-images/khang-nghi-facebook-bi-tu-choi-con-duong-nao.svg',
    keywords: ['kháng nghị facebook bị từ chối', 'facebook vô hiệu hóa vĩnh viễn còn kháng nghị được không', 'kháng nghị facebook không thành công'],
    tags: ['Kháng nghị bị từ chối', 'Đình chỉ 180 ngày', 'Vô hiệu hóa'],
    intro: [
      'Trả lời ngay: còn đường hay không phụ thuộc vào thông báo Meta gửi cho chính tài khoản của bạn. Nếu màn hình đăng nhập hoặc mục chất lượng tài khoản còn hiện lựa chọn yêu cầu xem xét lại, bổ sung thông tin hay kháng nghị thêm, bạn vẫn còn một lượt chính thức và cần chuẩn bị kỹ hơn lần trước. Nếu thông báo ghi rõ tài khoản đã bị vô hiệu hóa vĩnh viễn và không thể yêu cầu xem xét lại, thì không còn kênh chính thức nào để gửi tiếp.',
      'Phân biệt hai trạng thái này trước khi làm bất cứ việc gì khác. Rất nhiều người mất tiền cho những lời hứa mở khóa sau quyết định cuối, trong khi việc cần làm lúc đó là bảo vệ Fanpage, BM và dữ liệu khách hàng còn lại.',
    ],
    sections: [
      {
        heading: 'Bước 1: Đọc kỹ thông báo từ chối và chụp lại toàn bộ',
        bullets: [
          'Đăng nhập trên thiết bị quen, mạng quen và chụp toàn bộ màn hình thông báo, gồm lý do và các nút lựa chọn còn hiển thị.',
          'Kiểm tra email liên kết, kể cả mục thư rác, để xem Meta có gửi thư giải thích lý do hoặc hướng dẫn bổ sung không.',
          'Nếu còn vào được phần nào của tài khoản, kiểm tra mục chất lượng tài khoản để xem trạng thái và lựa chọn xem xét lại còn mở không.',
          'Ghi lại bạn đã gửi gì ở lần kháng nghị trước: giấy tờ nào, thông tin có khớp tài khoản không, video selfie có hoàn tất không.',
        ],
      },
      {
        heading: 'Bước 2: Nếu còn lượt xem xét lại, sửa đúng điểm yếu của lần trước',
        paragraphs: [
          'Lượt xem xét lại còn mở là cơ hội chính thức cuối cùng cần dùng cẩn thận. Rà soát lại nguyên nhân có thể khiến lần trước bị từ chối: giấy tờ lệch tên hoặc ngày sinh, ảnh mờ cắt góc, video selfie không rõ mặt, giải trình mâu thuẫn, hoặc gửi từ thiết bị và mạng lạ.',
          'Chuẩn bị lại giấy tờ thật của chính chủ tài khoản, chụp rõ bốn góc; quay video selfie đủ sáng, rõ mặt theo đúng hướng dẫn; nếu có ô trình bày, viết ngắn gọn, đúng sự thật và nhất quán với giấy tờ. Gửi một lần qua đúng nút trên màn hình hoặc mục chất lượng tài khoản, rồi chờ kết quả thay vì gửi chồng nhiều hồ sơ.',
          'Trang dịch vụ mở khóa Facebook bị vô hiệu hóa của Crisis Shield trình bày cách đội ngũ rà soát hồ sơ trước khi gửi và những giới hạn thật cần biết trước khi quyết định.',
        ],
      },
      {
        heading: 'Bước 3: Nếu đã là quyết định cuối, chuyển sang bảo vệ tài sản còn lại',
        bullets: [
          'Kiểm tra Fanpage, BM và tài khoản quảng cáo: còn người quản trị hợp lệ nào khác giữ toàn quyền không, nếu có hãy rà soát và củng cố quyền ngay.',
          'Sao lưu dữ liệu khách hàng, nội dung và tài liệu vận hành còn truy cập được qua các kênh hợp lệ khác.',
          'Thông báo cho khách hàng, đối tác về kênh liên hệ chính thức còn hoạt động để tránh kẻ gian mạo danh tài khoản đã mất.',
          'Không tạo tài khoản giả danh tính hoặc dùng danh tính người khác để né quyết định của Meta; việc này có thể khiến tài sản liên quan bị xử lý tiếp.',
        ],
      },
      {
        heading: 'Lỗi thường gặp làm mất cơ hội hoặc mất thêm tiền',
        bullets: [
          'Tin lời hứa mở được tài khoản đã bị vô hiệu hóa vĩnh viễn nhờ quan hệ nội bộ hoặc công cụ riêng.',
          'Gửi hồ sơ vào các liên kết biểu mẫu cũ đã đóng, hoặc trang giả mạo thu thập giấy tờ và mật khẩu.',
          'Đưa mật khẩu, mã xác thực hoặc ảnh giấy tờ tùy thân cho người lạ qua tin nhắn.',
          'Gửi lại y nguyên hồ sơ đã bị từ chối mà không sửa điểm yếu nào.',
          'Bỏ mặc Fanpage và BM không còn người giữ toàn quyền trong lúc mải tìm cách mở tài khoản cá nhân.',
        ],
      },
      {
        heading: 'Giới hạn thật và khi nào nên dừng',
        paragraphs: [
          'Quyết định cuối cùng thuộc về Meta. Khi thông báo đã ghi rõ không thể yêu cầu xem xét lại và không còn nút kháng nghị nào trên màn hình, đó là lúc nên dừng việc gửi hồ sơ và dừng trả tiền cho bất kỳ lời hứa mở khóa nào. Không đơn vị nào cam kết chắc chắn đảo ngược được quyết định cuối của nền tảng.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Nếu bạn chưa chắc tài khoản của mình còn lượt xem xét lại hay không, chi phí hỗ trợ đánh giá trạng thái và rà soát hồ sơ được báo riêng qua tin nhắn sau khi xem màn hình thông báo của bạn.',
        ],
      },
    ],
    related: ['facebook-dinh-chi-180-ngay-khang-nghi', 'khoa-facebook-282-956-la-gi'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa' },
  },
  {
    slug: 'facebook-bi-hack-mat-ca-email-so-dien-thoai',
    publishedAt: '2026-12-18T02:43:00+07:00',
    title: 'Facebook bị hack mất cả email lẫn số điện thoại: còn lấy lại được không?',
    description: 'Facebook bị hack và bị đổi cả email lẫn số điện thoại vẫn còn đường khôi phục qua thư hoàn tác ở email cũ, trang facebook.com/hacked và xác minh danh tính. Các bước làm đúng thứ tự.',
    excerpt: 'Mất cả email lẫn số điện thoại trên tài khoản chưa phải dấu chấm hết. Email cũ, thiết bị quen và giấy tờ khớp tài khoản là ba chìa khóa còn lại.',
    category: 'Khôi phục tài khoản',
    readTime: '7 phút',
    image: '/article-images/facebook-bi-hack-mat-ca-email-so-dien-thoai.svg',
    keywords: ['facebook bị hack mất email số điện thoại', 'lấy lại facebook không còn email', 'facebook bị hack đổi hết thông tin'],
    tags: ['Bị hack'],
    intro: [
      'Trả lời ngay: vẫn còn khả năng lấy lại, kể cả khi kẻ gian đã đổi cả email và số điện thoại trên tài khoản. Ba thứ còn giúp được bạn là hộp thư của email cũ từng gắn với tài khoản, thiết bị bạn vẫn dùng để đăng nhập trước đây, và giấy tờ tùy thân khớp thông tin tài khoản để xác minh danh tính khi hệ thống yêu cầu.',
      'Khả năng thành công giảm dần theo thời gian kẻ gian kiểm soát tài khoản, nên hãy xử lý ngay và chỉ qua kênh chính thức của Meta, theo đúng thứ tự dưới đây.',
    ],
    sections: [
      {
        heading: 'Bước 1: Kiểm tra email cũ để tìm thư hoàn tác',
        paragraphs: ['Khi email của tài khoản bị thay đổi, Facebook gửi thư thông báo tới địa chỉ email cũ kèm liên kết để hoàn tác việc đổi email và bảo vệ tài khoản. Mở hộp thư của email cũ, kiểm tra cả mục thư rác và quảng cáo. Trước khi bấm bất kỳ liên kết nào, kiểm tra kỹ người gửi thuộc tên miền của Facebook hoặc Meta; nếu không chắc thư là thật, đừng bấm và chuyển thẳng sang bước tiếp theo.'],
      },
      {
        heading: 'Bước 2: Vào facebook.com/hacked trên thiết bị quen',
        paragraphs: [
          'Dùng điện thoại hoặc máy tính bạn từng đăng nhập Facebook trước đây, mạng quen thuộc, tắt VPN nếu đang bật. Thiết bị quen giúp hệ thống nhận diện bạn tốt hơn trong quy trình khôi phục.',
          'Nếu không còn nhận được mã qua email hay tin nhắn nào trên tài khoản, vào facebook.com/login/identify để tìm tài khoản, rồi chọn lựa chọn cho biết bạn không dùng được các cách xác minh đang hiển thị. Hệ thống có thể yêu cầu một email mới do chính bạn kiểm soát để liên lạc, kèm xác minh danh tính bằng video selfie hoặc giấy tờ tùy thân khớp thông tin tài khoản.',
        ],
      },
      {
        heading: 'Bước 3: Chuẩn bị bằng chứng và giấy tờ khớp tài khoản',
        bullets: [
          'Giấy tờ tùy thân do cơ quan nhà nước cấp của chính chủ tài khoản, chụp rõ bốn góc, tên và ngày sinh khớp thông tin trên tài khoản càng tốt.',
          'Email mới do bạn kiểm soát hoàn toàn, chưa từng gắn với tài khoản lạ, để nhận liên lạc trong quá trình xác minh.',
          'Ảnh chụp màn hình thông báo đổi email, đổi mật khẩu hoặc đăng nhập lạ nếu bạn còn lưu.',
          'Danh sách Fanpage, BM và tài khoản quảng cáo liên quan để rà soát quyền ngay sau khi lấy lại được tài khoản.',
        ],
      },
      {
        heading: 'Bước 4: Lấy lại xong phải khóa chặt và rà soát tài sản',
        bullets: [
          'Đổi mật khẩu mới, không dùng lại mật khẩu của nơi khác; đăng xuất mọi thiết bị lạ.',
          'Bật xác thực hai yếu tố bằng phương thức của chính bạn và lưu mã khôi phục ở nơi an toàn.',
          'Kiểm tra email, số điện thoại liên kết và gỡ mọi thông tin của kẻ gian.',
          'Rà soát quyền quản trị Fanpage, BM, tài khoản quảng cáo và gỡ người lạ khỏi mọi tài sản.',
          'Báo cho bạn bè, khách hàng biết tài khoản từng bị chiếm để họ cảnh giác với tin nhắn vay tiền hoặc gửi liên kết lạ.',
        ],
        paragraphs: ['Nếu bạn cần người đồng hành rà soát từng bước trong lúc tài khoản đang bị chiếm, trang dịch vụ khôi phục Facebook bị hack của Crisis Shield trình bày phạm vi hỗ trợ và giới hạn thật của quy trình này.'],
      },
      {
        heading: 'Lỗi thường gặp làm mất cơ hội',
        bullets: [
          'Đưa mã xác thực cho người tự xưng là hỗ trợ Facebook hoặc dịch vụ lấy lại tài khoản.',
          'Bấm liên kết trong thư giả mạo rồi nhập mật khẩu, khiến kẻ gian chiếm thêm email của bạn.',
          'Chờ nhiều ngày mới xử lý, để kẻ gian đổi hết thông tin và bật xác thực hai yếu tố của họ.',
          'Chỉ đổi mật khẩu sau khi lấy lại mà không đăng xuất thiết bị lạ, không rà soát quyền Fanpage và BM.',
          'Dùng giấy tờ của người khác hoặc giấy tờ đã chỉnh sửa khi hệ thống yêu cầu xác minh danh tính.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Khôi phục thành công phụ thuộc vào việc bạn còn giữ được email cũ, thiết bị quen hay giấy tờ khớp tài khoản hay không, và quyết định cuối cùng thuộc về Meta. Không ai ngoài Meta mở được tài khoản của bạn bằng một nút bấm riêng; ai cam kết chắc chắn lấy lại được trong mọi trường hợp đều đáng ngờ.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí hỗ trợ đồng hành khôi phục được báo riêng qua tin nhắn sau khi đánh giá tình trạng tài khoản và những gì bạn còn giữ được.',
        ],
      },
    ],
    related: ['facebook-bi-hack-bat-xac-thuc-hai-yeu-to', 'facebook-bi-hack-nhan-tin-vay-tien-ban-be', 'mat-quyen-quan-tri-fanpage-bm'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack' },
  },
  {
    slug: 'dau-hieu-lua-dao-dich-vu-lay-lai-tai-khoan-facebook',
    publishedAt: '2026-12-18T02:43:00+07:00',
    title: 'Dấu hiệu lừa đảo dịch vụ lấy lại tài khoản Facebook: đòi mật khẩu, mã xác thực, cọc trước',
    description: 'Nhận diện dịch vụ lấy lại tài khoản Facebook lừa đảo qua các dấu hiệu đòi mật khẩu, mã xác thực, đặt cọc trước và cam kết chắc chắn. Cách dừng lại an toàn nếu đã lỡ đưa thông tin.',
    excerpt: 'Meta không bao giờ hỏi mật khẩu hay mã xác thực của bạn qua tin nhắn. Bất kỳ dịch vụ nào đòi hai thứ đó đều là dấu hiệu phải dừng ngay.',
    category: 'Khôi phục tài khoản',
    readTime: '6 phút',
    image: '/article-images/dau-hieu-lua-dao-dich-vu-lay-lai-tai-khoan-facebook.svg',
    keywords: ['lừa đảo lấy lại tài khoản facebook', 'dịch vụ mở khóa facebook lừa đảo', 'đòi mã xác thực facebook'],
    tags: ['Bị hack', 'Lừa đảo mở khóa'],
    intro: [
      'Trả lời ngay: ba dấu hiệu phải dừng ngay là đòi mật khẩu, đòi mã xác thực gửi về điện thoại hoặc email của bạn, và đòi đặt cọc trước kèm cam kết chắc chắn lấy lại được. Không quy trình chính thức nào của Meta cần bạn đưa mật khẩu hay mã xác thực cho một người thứ ba; ai có hai thứ đó là có thể chiếm luôn tài khoản của bạn.',
      'Khi tài khoản bị khóa hoặc bị hack, tâm lý hoảng loạn khiến nhiều người mất thêm tiền và mất luôn quyền kiểm soát tài khoản vào tay kẻ lừa đảo. Bài này giúp bạn nhận diện sớm và biết cách xử lý nếu đã lỡ đưa thông tin.',
    ],
    sections: [
      {
        heading: 'Các dấu hiệu lừa đảo thường gặp',
        bullets: [
          'Đòi mật khẩu hiện tại, mật khẩu cũ hoặc mã xác thực hai yếu tố để đăng nhập hộ.',
          'Đòi đặt cọc trước một phần hoặc toàn bộ phí, chỉ nhận chuyển khoản vào tài khoản cá nhân, hối thúc chuyển ngay.',
          'Cam kết chắc chắn mở được mọi dạng khóa, kể cả vô hiệu hóa vĩnh viễn, trong thời gian rất ngắn.',
          'Tự xưng có quan hệ nội bộ Meta, có công cụ riêng hoặc kênh ưu tiên không công khai.',
          'Gửi liên kết đăng nhập, biểu mẫu lạ yêu cầu nhập mật khẩu, mã xác thực hoặc tải giấy tờ tùy thân lên trang không thuộc tên miền của Meta.',
          'Ép bạn giữ bí mật, không cho hỏi thêm, hoặc dọa tài khoản sẽ mất vĩnh viễn nếu không trả tiền ngay.',
          'Trang cá nhân mới lập, không thông tin liên hệ rõ ràng, dùng ảnh chụp tin nhắn và đánh giá không kiểm chứng được để tạo niềm tin.',
        ],
      },
      {
        heading: 'Dịch vụ nghiêm túc sẽ làm việc thế nào',
        paragraphs: [
          'Một đơn vị nghiêm túc sẽ hỏi về trạng thái tài khoản và màn hình thông báo để đánh giá trước, giải thích quy trình đi qua kênh chính thức của Meta, nói rõ giới hạn thật rằng quyết định cuối cùng thuộc về nền tảng và không cam kết chắc chắn kết quả. Họ không cần mật khẩu hay mã xác thực của bạn; mọi bước xác minh danh tính đều do chính bạn thực hiện trên thiết bị của bạn.',
          'Chi phí, nếu có, cần được báo rõ ràng trước khi bắt đầu và gắn với phạm vi công việc cụ thể như rà soát hồ sơ, chuẩn bị giấy tờ, đồng hành từng bước. Trang dịch vụ khôi phục Facebook bị hack của Crisis Shield trình bày phạm vi hỗ trợ theo đúng nguyên tắc này.',
        ],
      },
      {
        heading: 'Nếu đã lỡ đưa mật khẩu hoặc mã xác thực, làm ngay',
        bullets: [
          'Đổi mật khẩu Facebook ngay trên thiết bị của bạn nếu còn đăng nhập được, đồng thời đổi mật khẩu email liên kết nếu dùng chung mật khẩu.',
          'Đăng xuất mọi thiết bị lạ trong mục nơi bạn đã đăng nhập và bật xác thực hai yếu tố của chính bạn.',
          'Kiểm tra email, số điện thoại liên kết và quyền quản trị Fanpage, BM; gỡ thông tin và người lạ.',
          'Lưu lại toàn bộ tin nhắn, số tài khoản nhận tiền và biên lai chuyển khoản làm bằng chứng.',
          'Nếu đã chuyển tiền, liên hệ ngân hàng của bạn để hỏi khả năng hỗ trợ tra soát và cân nhắc trình báo cơ quan chức năng khi có dấu hiệu lừa đảo chiếm đoạt.',
          'Báo cáo tài khoản, trang của kẻ lừa đảo với nền tảng qua chức năng báo cáo chính thức.',
        ],
      },
      {
        heading: 'Lỗi thường gặp khiến nạn nhân mất thêm',
        bullets: [
          'Tiếp tục chuyển thêm tiền khi kẻ lừa đảo nói cần thêm phí để hoàn tất hoặc để rút lại khoản cọc.',
          'Đưa tiếp giấy tờ tùy thân, ảnh selfie cầm giấy tờ cho người lạ, tạo rủi ro bị dùng danh tính vào việc khác.',
          'Xóa hết tin nhắn vì xấu hổ, làm mất bằng chứng khi cần trình báo.',
          'Nhờ một dịch vụ khác hứa lấy lại tiền đã mất bằng cách tương tự và tiếp tục bị lừa lần hai.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Không ai ngoài Meta quyết định mở lại tài khoản của bạn, và không dịch vụ hợp pháp nào cần mật khẩu hay mã xác thực của bạn để hỗ trợ. Tiền đã chuyển cho kẻ lừa đảo thường rất khó thu hồi; việc làm được là dừng sớm, khóa chặt tài khoản, giữ bằng chứng và trình báo đúng nơi.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí hỗ trợ đánh giá tình trạng tài khoản và đồng hành qua kênh chính thức được báo riêng qua tin nhắn sau khi đánh giá, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['facebook-bi-hack-doi-email-so-dien-thoai', 'facebook-dinh-chi-180-ngay-khang-nghi'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack' },
  },
  {
    slug: 'nhan-vien-cu-agency-giu-quyen-fanpage-khong-ban-giao',
    publishedAt: '2026-12-18T02:43:00+07:00',
    title: 'Nhân viên cũ, agency giữ quyền Fanpage không bàn giao: cách đòi lại đúng quy trình',
    description: 'Nhân viên cũ hoặc agency giữ toàn quyền Fanpage không bàn giao cần xử lý theo thứ tự: yêu cầu bằng văn bản, chuẩn bị hồ sơ sở hữu và tranh chấp quyền qua kênh chính thức của Meta.',
    excerpt: 'Đòi lại Fanpage từ nhân viên cũ hay agency là bài toán bằng chứng sở hữu, không phải bài toán kỹ thuật. Văn bản yêu cầu bàn giao và hồ sơ doanh nghiệp quyết định kết quả.',
    category: 'Fanpage & BM',
    readTime: '8 phút',
    image: '/article-images/nhan-vien-cu-agency-giu-quyen-fanpage-khong-ban-giao.svg',
    keywords: ['nhân viên cũ giữ fanpage', 'agency không bàn giao fanpage', 'đòi lại quyền quản trị fanpage'],
    tags: ['Fanpage'],
    intro: [
      'Trả lời ngay: hãy đi theo ba nấc. Đầu tiên, gửi yêu cầu bàn giao bằng văn bản tới người đang giữ toàn quyền, nêu rõ thời hạn. Nếu họ không hợp tác và trong công ty không còn ai giữ toàn quyền, chuẩn bị hồ sơ chứng minh doanh nghiệp sở hữu Trang rồi gửi tranh chấp quyền quản trị qua kênh chính thức của Meta. Song song, rà soát hợp đồng lao động hoặc hợp đồng agency để biết quyền sở hữu tài sản số đã được thỏa thuận thế nào.',
      'Không hack ngược, không mua quyền từ người giữ Trang và không đưa mật khẩu cho dịch vụ hứa lấy lại nhanh. Những cách đó vừa rủi ro vừa làm yếu vị thế của chính doanh nghiệp khi tranh chấp đi xa hơn.',
    ],
    sections: [
      {
        heading: 'Bước 1: Xác định hiện trạng quyền và người đang giữ toàn quyền',
        bullets: [
          'Trang còn hoạt động không, bạn còn giữ quyền nào trên Trang, kể cả quyền một phần?',
          'Ai đang giữ toàn quyền: nhân viên cũ, agency, hay một tài khoản cá nhân không rõ chủ?',
          'Trang thuộc về BM nào, và doanh nghiệp còn giữ quyền trong BM đó không?',
          'Có dấu hiệu tài khoản cá nhân của người giữ quyền bị hack không, hay đây thuần túy là không chịu bàn giao?',
        ],
        paragraphs: ['Chụp lại toàn bộ hiện trạng quyền truy cập, danh sách người có quyền và thời điểm chụp. Nếu sự cố thật ra là tài khoản bị hack hoặc tài sản bị Meta hạn chế, đường xử lý khác hẳn tranh chấp bàn giao.'],
      },
      {
        heading: 'Bước 2: Gửi yêu cầu bàn giao bằng văn bản',
        paragraphs: [
          'Gửi văn bản chính thức qua email và kênh liên lạc còn dùng được: nêu rõ Trang là tài sản của doanh nghiệp, yêu cầu cấp toàn quyền cho tài khoản do doanh nghiệp chỉ định và gỡ quyền của người không còn liên quan, kèm thời hạn cụ thể. Giữ giọng điệu bình tĩnh, đúng trọng tâm và lưu lại bằng chứng đã gửi, đã nhận.',
          'Nhiều vụ việc kết thúc ở bước này khi yêu cầu rõ ràng và có căn cứ hợp đồng. Nếu người giữ quyền đòi tiền chuộc quyền hoặc đe dọa xóa Trang, lưu toàn bộ tin nhắn làm bằng chứng và cân nhắc tư vấn pháp lý trước khi trả lời tiếp.',
        ],
      },
      {
        heading: 'Bước 3: Chuẩn bị hồ sơ sở hữu và tranh chấp quyền qua Meta',
        paragraphs: [
          'Meta có quy trình tranh chấp quyền quản trị Trang gửi qua Trung tâm hỗ trợ doanh nghiệp, áp dụng cho các trường hợp như người giữ quyền là nhân viên hoặc nhà thầu cũ không còn quyền sở hữu và không còn ai trong doanh nghiệp giữ toàn quyền. Hồ sơ thường gồm giấy tờ tùy thân của người yêu cầu, tài liệu chứng minh doanh nghiệp sở hữu thương hiệu hoặc Trang, và thư xác nhận có chữ ký của người đại diện; tên người ký phải khớp giấy tờ tùy thân, tài liệu nộp ở dạng không chỉnh sửa được như PDF hoặc ảnh chụp rõ nét.',
          'Trang dịch vụ mất quyền quản trị Fanpage của Crisis Shield trình bày phạm vi hỗ trợ rà soát hiện trạng, chuẩn bị hồ sơ tranh chấp và giới hạn thật của quy trình này.',
        ],
      },
      {
        heading: 'Bằng chứng nên chuẩn bị sẵn',
        bullets: [
          'Giấy đăng ký doanh nghiệp, giấy chứng nhận nhãn hiệu nếu có.',
          'Hợp đồng lao động, quyết định nghỉ việc, hợp đồng và biên bản nghiệm thu với agency, điều khoản về tài sản số và bàn giao.',
          'Hóa đơn, chứng từ quảng cáo, tài liệu cho thấy doanh nghiệp vận hành và chi trả cho Trang.',
          'Email, tin nhắn yêu cầu bàn giao và phản hồi của người giữ quyền.',
          'Đường dẫn Trang, mã BM liên quan và ảnh chụp hiện trạng quyền truy cập.',
        ],
      },
      {
        heading: 'Lỗi thường gặp làm mất cơ hội',
        bullets: [
          'Chỉ nhắn tin miệng, không có văn bản yêu cầu bàn giao để làm căn cứ về sau.',
          'Hồ sơ tranh chấp thiếu thư xác nhận, tên người ký không khớp giấy tờ, tài liệu mờ hoặc bị chỉnh sửa.',
          'Đưa mật khẩu, mã xác thực cho dịch vụ hứa lấy lại Fanpage nhanh hoặc trả tiền chuộc quyền mà không có thỏa thuận văn bản.',
          'Sau khi lấy lại được quyền mà không gỡ người cũ, không rà soát toàn bộ quyền truy cập và BM liên quan.',
          'Tiếp tục để một cá nhân duy nhất giữ toàn quyền mọi tài sản, không có người dự phòng của doanh nghiệp.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Meta không công bố thời gian xử lý tranh chấp quyền và kết quả phụ thuộc vào hồ sơ chứng minh sở hữu; quyết định cuối cùng thuộc về Meta. Nếu hợp đồng với agency quy định Trang hoặc BM thuộc sở hữu của agency, tranh chấp trên nền tảng sẽ khó hơn nhiều và cần hướng xử lý pháp lý riêng. Không đơn vị nào cam kết chắc chắn lấy lại được trong mọi trường hợp.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí hỗ trợ rà soát hiện trạng và chuẩn bị hồ sơ được báo riêng qua tin nhắn sau khi đánh giá từng trường hợp cụ thể.',
        ],
      },
    ],
    related: ['fanpage-bi-doi-ten-khi-bi-chiem-quyen', 'mat-quyen-quan-tri-fanpage-bm', 'facebook-bi-hack-doi-email-so-dien-thoai'],
    serviceLink: { href: '/services/mat-quyen-quan-tri-fanpage', label: 'Xem dịch vụ lấy lại quyền quản trị Fanpage' },
  },
  {
    slug: 'tai-khoan-quang-cao-bi-han-che-bm-bi-khoa',
    publishedAt: '2026-12-18T02:43:00+07:00',
    title: 'Tài khoản quảng cáo bị hạn chế, BM bị khóa: phân biệt và hướng khiếu nại',
    description: 'Tài khoản quảng cáo bị hạn chế, BM bị khóa và mất quyền BM là ba trạng thái khác nhau. Cách kiểm tra trong chất lượng tài khoản, chuẩn bị hồ sơ và gửi yêu cầu xem xét lại đúng kênh.',
    excerpt: 'Hạn chế ở cấp tài khoản quảng cáo chỉ ảnh hưởng một tài khoản; hạn chế ở cấp BM ảnh hưởng nhiều tài sản cùng lúc. Xác định đúng cấp bị hạn chế trước khi khiếu nại.',
    category: 'Fanpage & BM',
    readTime: '8 phút',
    image: '/article-images/tai-khoan-quang-cao-bi-han-che-bm-bi-khoa.svg',
    keywords: ['tài khoản quảng cáo bị hạn chế', 'bm bị khóa', 'khiếu nại tài khoản quảng cáo facebook', 'business manager bị hạn chế'],
    tags: ['BM', 'Tài khoản quảng cáo'],
    intro: [
      'Trả lời ngay: hãy xác định hạn chế đang nằm ở cấp nào. Tài khoản quảng cáo bị hạn chế thường do quảng cáo hoặc trang đích vi phạm chính sách quảng cáo và chỉ ảnh hưởng tài khoản đó. BM, nay gọi là danh mục doanh nghiệp, bị hạn chế sẽ ảnh hưởng nhiều tài sản trong đó cùng lúc. Còn mất quyền truy cập BM vì bị gỡ quyền hoặc bị hack lại là chuyện khác hẳn và đi đường tranh chấp quyền, không phải khiếu nại hạn chế.',
      'Gửi khiếu nại đúng cấp, kèm bằng chứng đã khắc phục nguyên nhân, là cách duy nhất qua kênh chính thức. Tạo tài khoản quảng cáo hoặc BM mới để né hạn chế có thể bị coi là hành vi lách hệ thống và khiến tình trạng nặng hơn.',
    ],
    sections: [
      {
        heading: 'Bước 1: Kiểm tra trạng thái trong chất lượng tài khoản',
        bullets: [
          'Mở mục chất lượng tài khoản của Meta và xem tài sản nào đang bị hạn chế: tài khoản quảng cáo, BM, Fanpage hay tài khoản cá nhân.',
          'Đọc lý do hạn chế và chính sách được viện dẫn; chụp lại toàn bộ thông báo kèm thời điểm.',
          'Kiểm tra còn nút yêu cầu xem xét lại hay không và có yêu cầu xác minh danh tính, xác minh doanh nghiệp kèm theo không.',
          'Rà soát quảng cáo, trang đích và nội dung gần nhất để tìm điểm có thể đã vi phạm chính sách.',
        ],
      },
      {
        heading: 'Bước 2: Khắc phục nguyên nhân trước khi yêu cầu xem xét lại',
        paragraphs: [
          'Nếu quảng cáo hoặc trang đích có nội dung gây hiểu nhầm, cam kết quá mức, thiếu thông tin doanh nghiệp hoặc không khớp với sản phẩm thật, hãy sửa hoặc gỡ phần vi phạm trước. Yêu cầu xem xét lại trong khi nguyên nhân vẫn còn nguyên thường chỉ nhận lại cùng một kết quả.',
          'Nếu hạn chế liên quan tới xác minh, chuẩn bị giấy tờ tùy thân của người quản trị và tài liệu doanh nghiệp khớp thông tin trong BM: giấy đăng ký doanh nghiệp, thông tin liên hệ và website chính thức. Mọi tài liệu phải thật, rõ nét và nhất quán với nhau.',
        ],
      },
      {
        heading: 'Bước 3: Gửi yêu cầu xem xét lại qua kênh chính thức',
        paragraphs: [
          'Gửi yêu cầu ngay trong mục chất lượng tài khoản, tại đúng tài sản đang bị hạn chế. Nếu có ô trình bày, viết ngắn gọn: bạn đã kiểm tra nguyên nhân nào, đã khắc phục cụ thể ra sao và đề nghị xem xét lại. Đính kèm bằng chứng khắc phục nếu hệ thống cho phép, ví dụ trang đích đã sửa hoặc tài liệu doanh nghiệp.',
          'Trong lúc chờ, không gửi chồng nhiều yêu cầu trùng lặp và không tạo tài sản mới để chạy quảng cáo thay thế nhằm né hạn chế. Trang dịch vụ mất quyền BM, tài khoản quảng cáo của Crisis Shield trình bày phạm vi hỗ trợ rà soát trạng thái, chuẩn bị hồ sơ khiếu nại và giới hạn thật của quy trình này.',
        ],
      },
      {
        heading: 'Phân biệt nhanh ba trạng thái hay bị nhầm',
        bullets: [
          'Tài khoản quảng cáo bị hạn chế: không chạy được quảng cáo từ tài khoản đó, nhưng BM và Fanpage có thể vẫn bình thường; khiếu nại ở cấp tài khoản quảng cáo.',
          'BM bị hạn chế: nhiều tài sản trong BM bị ảnh hưởng cùng lúc, thường cần xác minh doanh nghiệp và xem xét lại ở cấp BM.',
          'Mất quyền BM: bạn không còn thấy hoặc không vào được BM vì bị gỡ quyền, nhân viên cũ giữ quyền hoặc bị hack; đây là tranh chấp quyền quản trị, không phải khiếu nại hạn chế.',
        ],
      },
      {
        heading: 'Lỗi thường gặp làm mất cơ hội',
        bullets: [
          'Tạo BM, tài khoản quảng cáo mới để né hạn chế, khiến hệ thống đánh dấu hành vi lách và hạn chế lan sang tài sản khác.',
          'Yêu cầu xem xét lại khi chưa sửa quảng cáo, trang đích vi phạm.',
          'Giấy tờ doanh nghiệp không khớp tên, địa chỉ, website khai trong BM.',
          'Đưa mật khẩu, mã xác thực cho dịch vụ hứa mở hạn chế quảng cáo nhanh hoặc bán tài khoản quảng cáo thay thế.',
          'Để một tài khoản cá nhân duy nhất giữ toàn quyền BM, tài khoản đó bị khóa là mất luôn đường khiếu nại.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Quyết định gỡ hạn chế thuộc về Meta theo chính sách quảng cáo và kết quả xác minh; vi phạm lặp lại hoặc nghiêm trọng có thể dẫn tới hạn chế vĩnh viễn tài sản liên quan. Không đơn vị nào cam kết chắc chắn mở được mọi hạn chế và không có kênh trả phí để xử lý nhanh hơn.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí hỗ trợ rà soát trạng thái và chuẩn bị hồ sơ khiếu nại được báo riêng qua tin nhắn sau khi đánh giá cấp độ hạn chế cụ thể.',
        ],
      },
    ],
    related: ['xac-minh-doanh-nghiep-bm-that-bai', 'tai-khoan-quang-cao-bi-khoa-do-thanh-toan', 'mat-quyen-quan-tri-fanpage-bm'],
    serviceLink: { href: '/services/mat-quyen-bm-tai-khoan-quang-cao', label: 'Xem dịch vụ hỗ trợ BM, tài khoản quảng cáo' },
  },
  {
    slug: 'lap-vi-bang-noi-dung-boc-phot-facebook',
    publishedAt: '2026-12-18T02:43:00+07:00',
    title: 'Lập vi bằng nội dung bóc phốt trên Facebook: khi nào cần, chuẩn bị gì?',
    description: 'Lập vi bằng ghi nhận nội dung bóc phốt trên Facebook tại thời điểm lập, dùng làm nguồn chứng cứ khi khiếu nại hoặc xử lý pháp lý. Khi nào nên lập, chuẩn bị gì và giới hạn thật của vi bằng.',
    excerpt: 'Vi bằng ghi nhận nội dung đang hiển thị tại thời điểm lập, không kết luận nội dung đó đúng hay sai. Giá trị của nó nằm ở việc cố định chứng cứ trước khi bài đăng bị xóa.',
    category: 'Bảo vệ danh tiếng',
    readTime: '7 phút',
    image: '/article-images/lap-vi-bang-noi-dung-boc-phot-facebook.svg',
    keywords: ['lập vi bằng facebook', 'vi bằng bóc phốt', 'vi bằng nội dung mạng xã hội'],
    tags: ['Bóc phốt', 'Vi bằng'],
    intro: [
      'Trả lời ngay: nên cân nhắc lập vi bằng khi nội dung bóc phốt sai sự thật đang lan truyền, gây thiệt hại thật cho cá nhân hoặc doanh nghiệp, và có khả năng bạn sẽ khiếu nại nền tảng, yêu cầu gỡ bỏ, cải chính hoặc xử lý theo hướng pháp lý. Vi bằng do thừa phát lại lập, ghi nhận nội dung, hình ảnh, đường dẫn đang hiển thị tại thời điểm lập; đây là nguồn chứng cứ để cơ quan có thẩm quyền xem xét, chắc chắn hơn ảnh chụp màn hình tự làm.',
      'Điều vi bằng không làm được là kết luận nội dung bóc phốt đúng hay sai, hay buộc nền tảng gỡ bài. Nó cố định chứng cứ; phần xử lý tiếp theo vẫn đi qua báo cáo nền tảng, yêu cầu gỡ bỏ bằng văn bản hoặc hướng pháp lý phù hợp.',
    ],
    sections: [
      {
        heading: 'Khi nào nên lập vi bằng, khi nào chưa cần',
        bullets: [
          'Nên cân nhắc: bài đăng sai sự thật lan nhanh, nhiều lượt chia sẻ, ảnh hưởng doanh thu, uy tín hoặc công việc; người đăng đe dọa xóa bài, đổi tên tài khoản; bạn dự định khiếu nại hoặc khởi kiện.',
          'Nên cân nhắc: nội dung kèm hình ảnh, thông tin cá nhân, tin nhắn bị cắt ghép khiến ngữ cảnh dễ bị thay đổi khi bài bị sửa.',
          'Chưa nhất thiết: bình luận tiêu cực nhỏ lẻ, phản ánh thật của khách hàng, hoặc nội dung bạn chỉ cần báo cáo nền tảng và phản hồi công khai là đủ.',
          'Lưu ý thời điểm: vi bằng chỉ ghi nhận được nội dung còn hiển thị lúc lập. Bài đã bị xóa trước đó thì không lập lại được trạng thái cũ.',
        ],
      },
      {
        heading: 'Chuẩn bị gì trước khi liên hệ văn phòng thừa phát lại',
        bullets: [
          'Đường dẫn đầy đủ của bài đăng, bình luận, trang hoặc tài khoản đăng; ghi rõ tên và mã tài khoản nếu thấy được.',
          'Ảnh chụp, video quay màn hình bạn đã tự lưu kèm thời điểm, để đối chiếu và giúp quá trình ghi nhận không bỏ sót nội dung.',
          'Giấy tờ tùy thân của người yêu cầu lập vi bằng; với doanh nghiệp, giấy đăng ký doanh nghiệp và giấy tờ của người đại diện.',
          'Danh sách nội dung cần ghi nhận theo thứ tự: bài gốc, bình luận nổi bật, phần chia sẻ, thông tin hồ sơ người đăng.',
          'Mục tiêu sử dụng vi bằng: khiếu nại nền tảng, gửi yêu cầu gỡ bỏ, làm việc với cơ quan chức năng hay khởi kiện, để phạm vi ghi nhận khớp nhu cầu.',
        ],
      },
      {
        heading: 'Quy trình qua kênh chính thức',
        paragraphs: [
          'Liên hệ văn phòng thừa phát lại có thẩm quyền tại địa phương để được hướng dẫn thủ tục, phạm vi ghi nhận và chi phí theo quy định của văn phòng đó. Trong buổi lập vi bằng, nội dung trên Facebook được mở và ghi nhận trực tiếp theo đúng trạng thái hiển thị; bạn cần kiểm tra kỹ đường dẫn và nội dung được ghi trước khi ký.',
          'Sau khi có vi bằng, lưu bản gốc cẩn thận và chỉ cung cấp bản sao khi khiếu nại hoặc làm việc với cơ quan có thẩm quyền. Song song, vẫn báo cáo nội dung vi phạm với nền tảng và gửi yêu cầu gỡ bỏ, cải chính bằng văn bản tới người đăng nếu xác định được. Trang dịch vụ xử lý nội dung bôi nhọ, xuyên tạc của Crisis Shield trình bày phạm vi hỗ trợ đánh giá vụ việc và chuẩn bị hồ sơ khiếu nại đi kèm.',
        ],
      },
      {
        heading: 'Lỗi thường gặp làm giảm giá trị chứng cứ',
        bullets: [
          'Chờ bài bị xóa hoặc bị sửa mới nghĩ tới việc cố định chứng cứ.',
          'Chỉ chụp một phần bài đăng, không có đường dẫn, tên tài khoản và thời điểm.',
          'Nhắn tin yêu cầu gỡ bài trước khi cố định chứng cứ, khiến người đăng xóa bài và mất dấu vết.',
          'Nghĩ rằng có vi bằng là nền tảng bắt buộc gỡ bài hoặc vụ việc chắc chắn thắng.',
          'Đưa mật khẩu, mã xác thực cho người hứa gỡ bài bóc phốt nhanh thay vì đi qua kênh chính thức.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Vi bằng là nguồn chứng cứ ghi nhận sự kiện, hành vi tại thời điểm lập; cơ quan có thẩm quyền và tòa án đánh giá giá trị chứng cứ cùng toàn bộ hồ sơ, còn nền tảng quyết định gỡ hay không theo chính sách của họ. Không ai cam kết chắc chắn kết quả khiếu nại hay xử lý pháp lý chỉ dựa trên một vi bằng.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí hỗ trợ đánh giá vụ việc và chuẩn bị hồ sơ khiếu nại được báo riêng qua tin nhắn sau khi xem nội dung cụ thể; chi phí lập vi bằng do văn phòng thừa phát lại thông báo theo quy định của họ.',
        ],
      },
    ],
    related: ['bi-boc-phot-xuyen-tac-giu-bang-chung', 'luat-an-ninh-mang'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ xử lý nội dung bôi nhọ, xuyên tạc' },
  },
  {
    slug: 'bao-cao-noi-dung-sai-su-that-tren-facebook',
    publishedAt: '2026-12-18T02:43:00+07:00',
    title: 'Báo cáo nội dung sai sự thật trên Facebook: chọn đúng mục báo cáo để không bị từ chối',
    description: 'Báo cáo nội dung sai sự thật trên Facebook dễ bị từ chối nếu chọn sai mục. Cách phân loại mạo danh, quấy rối, lộ thông tin cá nhân, thông tin sai lệch và chuẩn bị bằng chứng kèm theo.',
    excerpt: 'Facebook xét báo cáo theo chính sách của mục bạn chọn. Nội dung bôi nhọ mà báo cáo như spam thì gần như chắc chắn bị từ chối.',
    category: 'Bảo vệ danh tiếng',
    readTime: '7 phút',
    image: '/article-images/bao-cao-noi-dung-sai-su-that-tren-facebook.svg',
    keywords: ['báo cáo nội dung sai sự thật facebook', 'báo cáo bài viết facebook bị từ chối', 'report bài bôi nhọ facebook'],
    tags: ['Bóc phốt'],
    intro: [
      'Trả lời ngay: báo cáo bị từ chối phần lớn vì chọn sai mục, không phải vì nội dung không sai. Facebook xét từng báo cáo theo chính sách của mục bạn chọn: mạo danh xét khác quấy rối, lộ thông tin cá nhân xét khác thông tin sai lệch. Việc đầu tiên là phân loại đúng bản chất nội dung, cố định bằng chứng, rồi mới bấm báo cáo kèm mô tả ngắn gọn điểm sai sự thật.',
      'Cũng cần biết giới hạn: không phải nội dung sai sự thật nào cũng bị gỡ qua nút báo cáo. Một số trường hợp cần thêm yêu cầu gỡ bỏ bằng văn bản tới người đăng hoặc hướng pháp lý, nhất là khi nội dung xâm phạm danh dự, uy tín và gây thiệt hại thật.',
    ],
    sections: [
      {
        heading: 'Bước 1: Cố định bằng chứng trước khi báo cáo',
        bullets: [
          'Chụp màn hình toàn bộ bài đăng, bình luận kèm đường dẫn đầy đủ, tên và mã tài khoản người đăng, thời điểm đăng.',
          'Quay video màn hình khi cuộn qua trang để thấy rõ ngữ cảnh nếu nội dung dài hoặc nhiều bình luận.',
          'Lưu tài liệu chứng minh điểm sai sự thật: hóa đơn, hợp đồng, thông báo chính thức, hình ảnh gốc chưa bị cắt ghép.',
          'Với nội dung lan nhanh hoặc thiệt hại lớn, cân nhắc lập vi bằng trước khi người đăng sửa hoặc xóa bài.',
        ],
      },
      {
        heading: 'Bước 2: Chọn đúng mục báo cáo theo bản chất nội dung',
        bullets: [
          'Tài khoản, trang giả mạo bạn hoặc doanh nghiệp: chọn mục mạo danh.',
          'Nội dung công kích, đe dọa, bôi nhọ nhắm vào một cá nhân cụ thể: chọn mục quấy rối, bắt nạt.',
          'Đăng số điện thoại, địa chỉ, giấy tờ, hình ảnh riêng tư của người khác: chọn mục vi phạm quyền riêng tư, lộ thông tin cá nhân.',
          'Tin tức, thông tin sai lệch lan truyền: chọn mục thông tin sai lệch; lưu ý hướng xử lý của nền tảng với mục này có thể là gắn nhãn, giảm phân phối thay vì gỡ bỏ.',
          'Dùng hình ảnh, video, logo của bạn trái phép: cân nhắc thêm khiếu nại bản quyền hoặc nhãn hiệu qua biểu mẫu sở hữu trí tuệ của Meta.',
        ],
        paragraphs: ['Một bài đăng có thể vi phạm nhiều chính sách cùng lúc; hãy báo cáo theo mục khớp nhất với bằng chứng mạnh nhất bạn có, thay vì báo cáo tràn lan mọi mục.'],
      },
      {
        heading: 'Bước 3: Gửi báo cáo và theo dõi qua kênh chính thức',
        paragraphs: [
          'Bấm báo cáo ngay trên bài đăng, bình luận hoặc trang liên quan, chọn đúng mục và hoàn tất các câu hỏi hệ thống đưa ra. Nếu có ô mô tả, viết ngắn gọn: nội dung nào sai sự thật, sự thật đúng là gì và bằng chứng bạn có. Lưu lại mã số hoặc ảnh chụp xác nhận báo cáo để theo dõi.',
          'Nếu báo cáo bị từ chối, đọc kỹ lý do, kiểm tra lại mình đã chọn đúng mục và đủ bằng chứng chưa trước khi gửi lại. Song song, gửi yêu cầu gỡ bỏ, cải chính bằng văn bản tới người đăng và cân nhắc hướng pháp lý khi thiệt hại thật. Trang dịch vụ xử lý nội dung bôi nhọ, xuyên tạc của Crisis Shield trình bày phạm vi hỗ trợ đánh giá và chuẩn bị hồ sơ khiếu nại cho các trường hợp này.',
        ],
      },
      {
        heading: 'Lỗi thường gặp khiến báo cáo bị từ chối',
        bullets: [
          'Báo cáo nội dung bôi nhọ, sai sự thật bằng mục spam hoặc nội dung không liên quan.',
          'Chỉ khẳng định bài viết sai mà không có tài liệu đối chiếu chứng minh sự thật.',
          'Thuê báo cáo hàng loạt, dùng tài khoản ảo report tập thể; hành vi này vi phạm chính sách và làm hồ sơ mất uy tín.',
          'Chưa lưu bằng chứng đã nhắn tin yêu cầu gỡ, để người đăng xóa bài và mất chứng cứ.',
          'Đăng bài đáp trả bằng lời lẽ xúc phạm, khiến chính tài khoản của bạn bị xử lý.',
          'Đưa mật khẩu, mã xác thực cho dịch vụ hứa gỡ bài nhanh.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Quyết định gỡ hay không thuộc về Meta theo chính sách nội dung và bằng chứng kèm theo; nội dung là ý kiến cá nhân, phản ánh thật của khách hàng hoặc tranh chấp dân sự thuần túy thường không bị gỡ chỉ bằng nút báo cáo. Không ai cam kết chắc chắn gỡ được mọi bài viết sai sự thật trong một mốc thời gian cố định.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Chi phí hỗ trợ đánh giá nội dung, phân loại đúng mục báo cáo và chuẩn bị hồ sơ khiếu nại được báo riêng qua tin nhắn sau khi xem vụ việc cụ thể.',
        ],
      },
    ],
    related: ['bi-boc-phot-xuyen-tac-giu-bang-chung', 'xu-ly-thong-tin-tieu-cuc-fb'],
    serviceLink: { href: '/services/defamation', label: 'Xem dịch vụ xử lý nội dung bôi nhọ, xuyên tạc' },
  },
  {
    slug: 'dem-nguoc-180-ngay-facebook-tinh-tu-khi-nao',
    publishedAt: '2026-12-18T03:38:00+07:00',
    title: 'Đếm ngược 180 ngày Facebook tính từ khi nào? Hết hạn thì sao?',
    description: 'Hạn 180 ngày kháng nghị Facebook tính từ thời điểm Meta đình chỉ tài khoản, không phải từ ngày bạn phát hiện. Cách đọc số ngày còn lại trên màn hình và việc cần làm khi sắp hết hạn.',
    excerpt: 'Hạn đếm ngược chạy từ lúc Meta đình chỉ, kể cả khi bạn chưa đăng nhập để biết. Số ngày còn lại trên màn hình thông báo mới là mốc quyết định.',
    category: 'Khôi phục tài khoản',
    readTime: '6 phút',
    image: '/article-images/dem-nguoc-180-ngay-facebook-tinh-tu-khi-nao.svg',
    keywords: ['đếm ngược 180 ngày facebook', 'facebook đình chỉ 180 ngày hết hạn', 'hạn kháng nghị facebook'],
    tags: ['Đình chỉ 180 ngày', 'Vô hiệu hóa'],
    intro: [
      'Trả lời ngay: hạn 180 ngày tính từ thời điểm Meta đình chỉ tài khoản và gửi thông báo, không tính từ ngày bạn đăng nhập lại và phát hiện. Nếu bạn bỏ tài khoản nhiều tháng mới mở lên, số ngày còn lại trên màn hình có thể đã ít hơn 180 rất nhiều, thậm chí đã hết hạn.',
      'Vì vậy đừng tự cộng 180 ngày từ hôm nay. Mốc đúng duy nhất là thông báo trên màn hình đăng nhập của chính tài khoản đó, kèm email Meta gửi về địa chỉ liên kết tại thời điểm đình chỉ.',
    ],
    sections: [
      {
        heading: 'Bước 1: Đọc đúng số ngày còn lại',
        bullets: [
          'Đăng nhập trên thiết bị và mạng quen thuộc, chụp toàn bộ màn hình thông báo: lý do đình chỉ, số ngày còn lại và nút kháng nghị.',
          'Kiểm tra email liên kết, kể cả mục thư rác, tìm thư thông báo đình chỉ để đối chiếu thời điểm Meta ra quyết định.',
          'Ghi lại ngày hết hạn theo màn hình và đặt nhắc trước hạn ít nhất vài ngày, không chờ tới ngày cuối.',
        ],
      },
      {
        heading: 'Bước 2: Còn hạn thì chuẩn bị hồ sơ trước khi bấm kháng nghị',
        paragraphs: [
          'Còn trong hạn là còn cửa, nhưng bấm kháng nghị khi giấy tờ chưa sẵn sàng có thể lãng phí lượt xem xét. Chuẩn bị giấy tờ tùy thân thật khớp tên và ngày sinh trên tài khoản, chụp rõ bốn góc; sẵn sàng quay video selfie rõ mặt nếu được yêu cầu.',
          'Hoàn tất kháng nghị trong một lần ngồi qua đúng nút trên màn hình thông báo. Gửi xong chụp màn hình xác nhận và theo dõi email liên kết.',
        ],
      },
      {
        heading: 'Sắp hết hạn hoặc vừa hết hạn thì sao?',
        paragraphs: [
          'Nếu còn vài ngày, ưu tiên gửi hồ sơ đúng và đủ ngay thay vì tiếp tục tìm cách khác. Nếu màn hình đã ghi quá hạn hoặc tài khoản bị vô hiệu hóa vĩnh viễn và không còn nút xem xét lại, Meta thường không mở thêm kênh kháng nghị cho trường hợp đó; cần chuyển sang bảo vệ Fanpage, BM và dữ liệu khách hàng còn lại.',
          'Không ai kéo dài được hạn đếm ngược thay bạn, và không có biểu mẫu bí mật nào khôi phục lại hạn đã hết. Ai hứa gia hạn hoặc mở lại sau quyết định cuối đều đáng ngờ.',
        ],
      },
      {
        heading: 'Lỗi thường gặp làm mất cơ hội',
        bullets: [
          'Tự tính 180 ngày từ ngày phát hiện rồi chủ quan chờ đợi.',
          'Để sát ngày cuối mới chuẩn bị giấy tờ, gặp trục trặc chụp ảnh hoặc quay video là không kịp sửa.',
          'Đăng nhập nhiều thiết bị lạ, bật VPN kiểm tra liên tục khiến hệ thống nghi ngờ thêm.',
          'Đưa mật khẩu, mã xác thực cho người hứa xử lý nhanh trước hạn.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Không nhận được email thông báo thì hạn có chạy không? Vẫn chạy từ thời điểm đình chỉ; màn hình đăng nhập là mốc đối chiếu chính.',
          'Đã gửi kháng nghị rồi, hạn đếm ngược còn ý nghĩa không? Hồ sơ đã nộp trong hạn sẽ được xem xét; việc của bạn là theo dõi email và bổ sung nếu Meta yêu cầu.',
          'Còn đúng một ngày có kịp không? Kịp nếu giấy tờ khớp và gửi hoàn tất ngay; đừng bỏ dở giữa chừng.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Quyết định cuối cùng thuộc về Meta. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn; chi phí hỗ trợ rà soát hồ sơ trước khi gửi được báo riêng qua tin nhắn sau khi xem màn hình thông báo và số ngày còn lại của bạn.',
        ],
      },
    ],
    related: ['khoi-phuc-tai-khoan-facebook-bi-khoa', 'facebook-dinh-chi-180-ngay-khang-nghi', 'khang-nghi-facebook-bi-tu-choi-con-duong-nao'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa' },
  },
  {
    slug: 'khang-nghi-facebook-dang-cho-xet-duyet-bao-lau',
    publishedAt: '2026-12-18T03:38:00+07:00',
    title: 'Kháng nghị Facebook đang chờ xét duyệt bao lâu? Có nên gửi lại không?',
    description: 'Kháng nghị Facebook đình chỉ 180 ngày đang chờ xét duyệt thì không nên gửi chồng hồ sơ. Cách theo dõi trạng thái, bổ sung khi Meta yêu cầu và dấu hiệu cần chờ tiếp.',
    excerpt: 'Đã gửi kháng nghị thành công thì việc đúng là chờ và theo dõi, không gửi lại nhiều lần. Meta không công bố mốc thời gian xét duyệt cố định cho mọi trường hợp.',
    category: 'Khôi phục tài khoản',
    readTime: '6 phút',
    image: '/article-images/khang-nghi-facebook-dang-cho-xet-duyet-bao-lau.svg',
    keywords: ['kháng nghị facebook đang xét duyệt', 'kháng nghị facebook bao lâu có kết quả', 'facebook đang xem xét kháng nghị'],
    tags: ['Đình chỉ 180 ngày', 'Kháng nghị bị từ chối'],
    intro: [
      'Trả lời ngay: Meta không công bố một mốc thời gian cố định cho mọi kháng nghị đình chỉ 180 ngày. Có hồ sơ có kết quả nhanh, có hồ sơ chờ lâu hơn tùy mức độ kiểm tra. Trong lúc trạng thái đang chờ xét duyệt, không nên gửi thêm hồ sơ trùng lặp, vì thông tin mâu thuẫn giữa các lần gửi có thể làm quy trình rối thêm.',
      'Việc cần làm trong lúc chờ là theo dõi đúng kênh: email liên kết, màn hình đăng nhập và mục chất lượng tài khoản nếu còn vào được, đồng thời chuẩn bị sẵn giấy tờ để bổ sung ngay khi Meta yêu cầu.',
    ],
    sections: [
      {
        heading: 'Bước 1: Xác nhận hồ sơ đã gửi thành công',
        bullets: [
          'Giữ ảnh chụp màn hình xác nhận sau khi gửi và ghi lại ngày giờ đã nộp.',
          'Kiểm tra email liên kết, kể cả thư rác, để không bỏ lỡ thư yêu cầu bổ sung hoặc thư kết quả.',
          'Đăng nhập kiểm tra trạng thái trên thiết bị quen với tần suất vừa phải, không đăng nhập dồn dập nhiều thiết bị lạ.',
        ],
      },
      {
        heading: 'Bước 2: Meta yêu cầu bổ sung thì trả lời đúng một lần, đủ và khớp',
        paragraphs: [
          'Nếu Meta yêu cầu thêm giấy tờ, video selfie hoặc thông tin xác minh, bổ sung qua đúng liên kết hoặc nút trong thông báo chính thức. Giấy tờ phải là của chính chủ tài khoản, khớp tên và ngày sinh, chụp rõ bốn góc, không chỉnh sửa.',
          'Không gửi giấy tờ tùy thân cho người lạ qua tin nhắn để họ nộp hộ. Giấy tờ chỉ nộp trực tiếp trong quy trình của Meta.',
        ],
      },
      {
        heading: 'Có nên gửi lại kháng nghị khi chờ lâu?',
        paragraphs: [
          'Chỉ gửi tiếp khi màn hình hoặc email chính thức cho phép yêu cầu xem xét lại, bổ sung thông tin hay kháng nghị thêm. Nếu trạng thái vẫn đang xét duyệt và không có nút gửi mới, hãy chờ; các liên kết biểu mẫu cũ trôi nổi trên mạng phần lớn đã đóng hoặc không thuộc quy trình của tài khoản bạn.',
          'Nếu kết quả là từ chối, đọc kỹ thông báo: còn lựa chọn xem xét lại hay đã là quyết định cuối. Hai trạng thái này xử lý hoàn toàn khác nhau.',
        ],
      },
      {
        heading: 'Lỗi thường gặp trong lúc chờ',
        bullets: [
          'Gửi nhiều hồ sơ với giải trình mâu thuẫn nhau.',
          'Nhờ nhiều dịch vụ cùng lúc đăng nhập và nộp hồ sơ chồng chéo.',
          'Bỏ lỡ email yêu cầu bổ sung vì không kiểm tra thư rác.',
          'Tạo tài khoản mới mạo danh tính hoặc dùng danh tính người khác để né đình chỉ, khiến tài sản liên quan bị xử lý tiếp.',
          'Đưa mã xác thực cho người hứa thúc đẩy xét duyệt nhanh; không ai can thiệp được hàng chờ của Meta.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Chờ lâu có nghĩa là sắp bị từ chối không? Không kết luận được từ thời gian chờ; chỉ thông báo chính thức mới cho biết kết quả.',
          'Hạn 180 ngày hết trong lúc đang xét duyệt thì sao? Hồ sơ đã nộp trong hạn vẫn được xem xét theo quy trình đã mở; giữ bằng chứng đã gửi đúng hạn.',
          'Có cách nào hỏi Meta tiến độ không? Chỉ qua các kênh hỗ trợ chính thức hiển thị cho tài khoản của bạn; không có số điện thoại thúc duyệt cho kháng nghị cá nhân.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Thời gian và kết quả xét duyệt thuộc về Meta, không đơn vị nào cam kết chắc chắn về mốc ngày hay kết quả. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn; chi phí hỗ trợ đánh giá trạng thái và chuẩn bị bổ sung được báo riêng qua tin nhắn sau khi xem thông báo của bạn.',
        ],
      },
    ],
    related: ['facebook-dinh-chi-180-ngay-khang-nghi', 'dem-nguoc-180-ngay-facebook-tinh-tu-khi-nao'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa' },
  },
  {
    slug: 'anh-giay-to-mo-cat-goc-selfie-khong-duoc-chap-nhan-facebook',
    publishedAt: '2026-12-18T03:38:00+07:00',
    title: 'Ảnh giấy tờ mờ, cắt góc, video selfie không được chấp nhận khi kháng nghị Facebook: chụp lại thế nào cho đúng?',
    description: 'Ảnh giấy tờ mờ, lóa, cắt góc và video selfie không rõ mặt là lý do kháng nghị Facebook đình chỉ 180 ngày bị trả hồ sơ. Cách chụp lại đúng chuẩn ngay lần đầu.',
    excerpt: 'Hệ thống không đọc được giấy tờ thì hồ sơ đúng người vẫn bị trả. Chuẩn bị ảnh rõ bốn góc và video selfie đủ sáng trước khi bấm gửi.',
    category: 'Khôi phục tài khoản',
    readTime: '6 phút',
    image: '/article-images/anh-giay-to-mo-cat-goc-selfie-khong-duoc-chap-nhan-facebook.svg',
    keywords: ['ảnh giấy tờ facebook bị từ chối', 'video selfie facebook không được chấp nhận', 'chụp giấy tờ kháng nghị facebook'],
    tags: ['Giấy tờ khớp', 'Đình chỉ 180 ngày'],
    intro: [
      'Trả lời ngay: ảnh giấy tờ phải rõ toàn bộ bốn góc, không lóa, không mờ, không bị cắt mất thông tin và là ảnh chụp trực tiếp giấy tờ thật. Video selfie phải rõ khuôn mặt, đủ sáng, không khẩu trang hay kính râm và làm đúng hướng dẫn xoay đầu trên màn hình. Thiếu một trong các điều này, hồ sơ có thể bị trả lại dù bạn là chủ tài khoản thật.',
      'Tin tốt là đây là lỗi sửa được nếu màn hình còn cho gửi lại hoặc bổ sung. Chuẩn bị lại cẩn thận một lần thay vì gửi thử nhiều ảnh kém chất lượng.',
    ],
    sections: [
      {
        heading: 'Bước 1: Chụp giấy tờ đúng chuẩn',
        bullets: [
          'Đặt giấy tờ trên nền phẳng, màu tương phản, chụp thẳng từ trên xuống, thấy đủ bốn góc và toàn bộ dòng thông tin.',
          'Ánh sáng đều, tránh đèn chiếu thẳng gây lóa lên mặt nhựa; lau sạch ống kính trước khi chụp.',
          'Không chụp lại màn hình, không dùng ảnh đã qua bộ lọc, không che hay sửa bất kỳ thông tin nào trên giấy tờ.',
          'Giấy tờ còn hiệu lực và thuộc về chính chủ tài khoản, khớp tên và ngày sinh trên tài khoản.',
        ],
      },
      {
        heading: 'Bước 2: Quay video selfie rõ mặt',
        bullets: [
          'Đứng nơi đủ sáng, mặt hướng về nguồn sáng, không ngược sáng.',
          'Tháo khẩu trang, kính râm, mũ che mặt; để khuôn mặt nằm trọn trong khung hình.',
          'Xoay đầu chậm theo đúng hướng dẫn trên màn hình, không quay quá nhanh.',
          'Dùng thiết bị quen và mạng ổn định để video tải lên hoàn tất, không bỏ dở giữa chừng.',
        ],
      },
      {
        heading: 'Bước 3: Gửi lại qua đúng kênh chính thức',
        paragraphs: [
          'Chỉ gửi lại khi màn hình đăng nhập, email chính thức hoặc mục chất lượng tài khoản cho phép bổ sung hay yêu cầu xem xét lại. Hoàn tất mọi bước trong một lần ngồi và chụp lại màn hình xác nhận.',
          'Không gửi ảnh giấy tờ cho người lạ qua tin nhắn để nhờ nộp hộ; giấy tờ tùy thân chỉ nộp trực tiếp trong quy trình của Meta.',
        ],
      },
      {
        heading: 'Lỗi thường gặp làm hồ sơ bị trả tiếp',
        bullets: [
          'Ảnh chụp nghiêng, mất góc, chữ mờ hoặc lóa trắng một phần giấy tờ.',
          'Dùng ảnh giấy tờ cũ chụp từ màn hình điện thoại khác.',
          'Video selfie ngược sáng, mặt quá xa hoặc che một phần khuôn mặt.',
          'Gửi lại nhiều lần liên tiếp với ảnh chất lượng kém thay vì chuẩn bị kỹ một lần.',
          'Chỉnh sửa ảnh giấy tờ để làm rõ chữ; ảnh đã chỉnh sửa có thể bị coi là không trung thực.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Giấy tờ hơi cũ, ảnh trên giấy tờ khác hiện tại có sao không? Miễn giấy tờ còn hiệu lực và thông tin khớp tài khoản; video selfie giúp đối chiếu khuôn mặt hiện tại.',
          'Không có căn cước, dùng giấy tờ khác được không? Dùng giấy tờ tùy thân do cơ quan nhà nước cấp mà quy trình trên màn hình chấp nhận, ví dụ hộ chiếu hoặc bằng lái xe.',
          'Bị trả hồ sơ vì ảnh mờ có mất luôn cơ hội không? Nếu còn lựa chọn bổ sung hoặc xem xét lại trong hạn, vẫn còn cơ hội; chuẩn bị lại đúng chuẩn trước khi gửi.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Ảnh đúng chuẩn giúp hồ sơ được đọc và đối chiếu, nhưng quyết định cuối cùng vẫn thuộc về Meta và phụ thuộc cả thông tin tài khoản có khớp giấy tờ hay không. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn; chi phí hỗ trợ rà soát hồ sơ được báo riêng qua tin nhắn sau khi đánh giá trạng thái tài khoản.',
        ],
      },
    ],
    related: ['giay-to-khong-khop-ten-ngay-sinh-khang-nghi-facebook', 'facebook-dinh-chi-180-ngay-khang-nghi'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa' },
  },
  {
    slug: 'mat-so-dien-thoai-email-khi-facebook-dinh-chi-180-ngay',
    publishedAt: '2026-12-18T03:38:00+07:00',
    title: 'Mất số điện thoại, không vào được email khi Facebook bị đình chỉ 180 ngày: kháng nghị thế nào?',
    description: 'Facebook bị đình chỉ 180 ngày mà mất số điện thoại hoặc không vào được email liên kết vẫn còn đường kháng nghị qua màn hình đăng nhập và xác minh danh tính. Thứ tự xử lý đúng.',
    excerpt: 'Mất quyền vào số điện thoại hay email liên kết làm kháng nghị khó hơn, nhưng nút kháng nghị trên màn hình đăng nhập và xác minh giấy tờ vẫn là đường chính thức.',
    category: 'Khôi phục tài khoản',
    readTime: '7 phút',
    image: '/article-images/mat-so-dien-thoai-email-khi-facebook-dinh-chi-180-ngay.svg',
    keywords: ['mất số điện thoại facebook bị đình chỉ', 'không vào được email facebook kháng nghị', 'facebook đình chỉ 180 ngày mất sim'],
    tags: ['Đình chỉ 180 ngày', 'Giấy tờ khớp'],
    intro: [
      'Trả lời ngay: mất số điện thoại hoặc không vào được email liên kết không tự động đóng cửa kháng nghị. Đường chính thức vẫn là đăng nhập trên thiết bị quen để tới màn hình thông báo đình chỉ, bấm kháng nghị và xác minh danh tính bằng video selfie hoặc giấy tờ tùy thân theo hướng dẫn trên màn hình.',
      'Điều cần tránh là đổi thông tin liên hệ dồn dập, đăng nhập từ nhiều thiết bị lạ hoặc nhờ người lạ nhận mã hộ. Những việc đó khiến hệ thống nghi ngờ thêm và có thể làm mất cơ hội trong hạn 180 ngày.',
    ],
    sections: [
      {
        heading: 'Bước 1: Thử khôi phục quyền vào email và số điện thoại trước',
        bullets: [
          'Email liên kết: dùng quy trình khôi phục chính thức của nhà cung cấp email, kiểm tra cả thư mục thư rác nếu vào lại được.',
          'Số điện thoại đã mất: liên hệ nhà mạng hỏi cấp lại SIM chính chủ theo quy định của nhà mạng, nếu số vẫn thuộc về bạn.',
          'Kiểm tra thiết bị cũ từng đăng nhập Facebook hoặc email; phiên đăng nhập còn hiệu lực có thể giúp nhận thông báo và mã xác minh.',
        ],
      },
      {
        heading: 'Bước 2: Kháng nghị ngay trên màn hình đình chỉ',
        paragraphs: [
          'Dùng thiết bị và mạng quen thuộc, đăng nhập để tới màn hình thông báo, đọc số ngày còn lại và bấm kháng nghị. Hoàn tất các bước xác minh danh tính được yêu cầu: video selfie rõ mặt, giấy tờ tùy thân thật khớp tên và ngày sinh trên tài khoản, chụp rõ bốn góc.',
          'Nếu quy trình yêu cầu email hoặc số điện thoại mới do bạn kiểm soát để nhận kết quả, nhập thông tin bạn dùng lâu dài và kiểm tra kỹ từng ký tự trước khi gửi. Chụp lại màn hình xác nhận sau khi nộp.',
        ],
      },
      {
        heading: 'Bước 3: Theo dõi kết quả và bảo vệ tài sản liên quan',
        bullets: [
          'Theo dõi email mới đã khai và màn hình đăng nhập để nhận yêu cầu bổ sung hoặc kết quả.',
          'Kiểm tra Fanpage, BM và tài khoản quảng cáo: còn người quản trị hợp lệ khác giữ toàn quyền không; nếu có, củng cố quyền ngay.',
          'Cảnh báo khách hàng, đối tác về kênh liên hệ chính thức còn hoạt động để tránh kẻ gian mạo danh trong lúc tài khoản đình chỉ.',
        ],
      },
      {
        heading: 'Lỗi thường gặp làm mất cơ hội',
        bullets: [
          'Mua SIM số cũ từ người lạ hoặc nhờ người lạ nhận mã xác minh hộ.',
          'Đưa mật khẩu, mã xác thực cho dịch vụ hứa đổi thông tin liên hệ thay bạn.',
          'Đăng nhập thử trên nhiều thiết bị lạ, bật VPN liên tục trong lúc kháng nghị.',
          'Khai email mới gõ sai ký tự, khiến kết quả và yêu cầu bổ sung gửi tới địa chỉ không kiểm soát.',
          'Chờ cấp lại SIM quá lâu mà không bắt đầu kháng nghị, để hạn đếm ngược trôi qua.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Không còn cả email lẫn số điện thoại có kháng nghị được không? Vẫn thử qua màn hình đình chỉ và xác minh danh tính; kết quả phụ thuộc mức độ khớp thông tin và quyết định của Meta.',
          'Đổi số điện thoại mới có làm tài khoản bị nghi ngờ thêm không? Khai thông tin mới trong đúng quy trình chính thức khác hẳn việc đổi thông tin dồn dập ngoài quy trình.',
          'Nên chờ cấp lại SIM rồi mới kháng nghị không? Nếu hạn còn dài và cấp lại nhanh thì tốt; nếu hạn sắp hết, ưu tiên nộp hồ sơ trong hạn trước.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Quyết định cuối cùng thuộc về Meta; mất cả email, số điện thoại và thiết bị quen khiến việc xác minh khó hơn rõ rệt và không ai cam kết chắc chắn khôi phục được. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn; chi phí hỗ trợ đánh giá và rà soát hồ sơ được báo riêng qua tin nhắn sau khi xem màn hình thông báo của bạn.',
        ],
      },
    ],
    related: ['facebook-dinh-chi-180-ngay-khang-nghi', 'facebook-bi-hack-mat-ca-email-so-dien-thoai'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa' },
  },

  {
    slug: 'facebook-bi-hack-bat-xac-thuc-hai-yeu-to',
    publishedAt: '2026-12-18T04:15:00+07:00',
    title: 'Facebook bị hack, kẻ gian bật xác thực hai yếu tố: còn lấy lại được không?',
    description: 'Kẻ gian bật xác thực hai yếu tố sau khi hack Facebook khiến việc đăng nhập khó hơn nhưng vẫn còn đường khôi phục qua email cũ, thiết bị quen và xác minh danh tính.',
    excerpt: 'Xác thực hai yếu tố của kẻ gian không khóa vĩnh viễn tài khoản của bạn. Điểm quyết định là bạn còn giữ email cũ, thiết bị quen hoặc giấy tờ khớp tài khoản hay không.',
    category: 'Khôi phục tài khoản',
    readTime: '7 phút',
    image: '/article-images/facebook-bi-hack-bat-xac-thuc-hai-yeu-to.svg',
    keywords: ['facebook bị hack bật xác thực hai yếu tố', 'mất mã xác thực facebook', 'lấy lại facebook bị hack 2fa'],
    tags: ['Bị hack'],
    intro: [
      'Trả lời ngay: vẫn còn khả năng lấy lại, nhưng khó hơn trường hợp chỉ bị đổi mật khẩu. Khi kẻ gian đã bật xác thực hai yếu tố bằng số điện thoại hoặc ứng dụng của họ, bạn không nên đoán mã, mua mã hay nhờ người lạ đăng nhập hộ. Đường đúng là dùng thư hoàn tác ở email cũ nếu còn, vào facebook.com/hacked trên thiết bị quen và đi theo quy trình xác minh danh tính mà Meta hiển thị.',
      'Mỗi lần nhập sai mã hoặc đăng nhập từ thiết bị, mạng lạ đều có thể khiến hệ thống siết kiểm tra thêm. Hãy dừng các lần thử ngẫu nhiên, chụp lại màn hình hiện tại rồi xử lý theo đúng thứ tự.',
    ],
    sections: [
      {
        heading: 'Bước 1: Kiểm tra email cũ và thiết bị quen trước',
        bullets: [
          'Mở hộp thư của email từng gắn với tài khoản, gồm cả thư rác, tìm thông báo đổi email, đổi mật khẩu hoặc thêm phương thức xác thực.',
          'Chỉ bấm liên kết hoàn tác khi người gửi thuộc tên miền của Facebook hoặc Meta; không chắc thư là thật thì bỏ qua.',
          'Dùng điện thoại hoặc máy tính từng đăng nhập tài khoản, mạng quen thuộc và tắt VPN nếu đang bật.',
          'Chụp màn hình yêu cầu mã xác thực, thông báo bảo mật và thời điểm phát hiện bị chiếm quyền.',
        ],
      },
      {
        heading: 'Bước 2: Vào facebook.com/hacked và chọn đúng tình trạng',
        paragraphs: [
          'Trang facebook.com/hacked là điểm bắt đầu chính thức khi tài khoản bị xâm nhập. Nếu hệ thống nhận diện thiết bị quen, quy trình có thể dẫn bạn đặt lại mật khẩu và rà soát đăng nhập. Nếu bị chặn ở bước mã xác thực, hãy tìm lựa chọn cho biết bạn không dùng được phương thức xác thực đang hiển thị, thay vì nhập mã đoán.',
          'Khi không còn dùng được email và số điện thoại trên tài khoản, facebook.com/login/identify giúp tìm tài khoản và mở các lựa chọn khôi phục khác. Meta có thể yêu cầu email liên lạc do bạn kiểm soát, video selfie hoặc giấy tờ tùy thân khớp thông tin tài khoản.',
        ],
      },
      {
        heading: 'Bước 3: Chuẩn bị bằng chứng và giấy tờ khớp tài khoản',
        bullets: [
          'Giấy tờ tùy thân do cơ quan nhà nước cấp của chính chủ tài khoản, chụp rõ bốn góc, không chỉnh sửa.',
          'Tên và ngày sinh trên giấy tờ khớp thông tin tài khoản càng nhiều càng tốt.',
          'Email mới do bạn kiểm soát hoàn toàn để nhận liên lạc trong quá trình xác minh.',
          'Ảnh chụp thông báo đổi email, đăng nhập lạ, tin nhắn kẻ gian gửi từ tài khoản nếu còn lưu.',
          'Danh sách Fanpage, BM và tài khoản quảng cáo cần rà soát ngay sau khi lấy lại được quyền truy cập.',
        ],
      },
      {
        heading: 'Bước 4: Lấy lại xong phải gỡ phương thức xác thực của kẻ gian',
        bullets: [
          'Đổi mật khẩu mới và đăng xuất mọi thiết bị lạ.',
          'Gỡ số điện thoại, ứng dụng xác thực và email không thuộc về bạn.',
          'Bật xác thực hai yếu tố bằng phương thức của chính bạn, lưu mã khôi phục ở nơi an toàn.',
          'Rà soát quyền quản trị Fanpage, BM, tài khoản quảng cáo và gỡ người lạ.',
          'Cảnh báo bạn bè, khách hàng nếu kẻ gian đã dùng tài khoản nhắn tin vay tiền hoặc gửi liên kết lạ.',
        ],
        paragraphs: ['Trang dịch vụ khôi phục Facebook bị hack của Crisis Shield trình bày phạm vi đồng hành rà soát từng bước và giới hạn thật của quy trình này.'],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Không còn mã khôi phục thì sao? Vẫn thử quy trình tài khoản bị xâm nhập và xác minh danh tính; kết quả phụ thuộc mức độ khớp thông tin và quyết định của Meta.',
          'Có nên nhờ người khác đăng nhập hộ không? Không. Đưa mật khẩu hoặc mã xác thực cho người lạ có thể làm mất luôn tài khoản.',
          'Kẻ gian đổi cả email, số điện thoại và bật xác thực hai yếu tố thì còn cửa không? Cửa hẹp hơn, nhưng email cũ, thiết bị quen và giấy tờ khớp vẫn là các căn cứ để Meta xem xét.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Quyết định cuối cùng thuộc về Meta. Không ai ngoài Meta gỡ được phương thức xác thực của kẻ gian bằng một công cụ riêng và không đơn vị nào cam kết chắc chắn lấy lại được mọi tài khoản. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn; chi phí hỗ trợ được báo riêng qua tin nhắn sau khi đánh giá những gì bạn còn giữ được.',
        ],
      },
    ],
    related: ['facebook-bi-hack-doi-email-so-dien-thoai', 'facebook-bi-hack-mat-ca-email-so-dien-thoai', 'dau-hieu-lua-dao-dich-vu-lay-lai-tai-khoan-facebook'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack' },
  },
  {
    slug: 'facebook-bi-hack-nhan-tin-vay-tien-ban-be',
    publishedAt: '2026-12-18T04:15:00+07:00',
    title: 'Facebook bị hack nhắn tin vay tiền bạn bè: làm gì để chặn thiệt hại ngay?',
    description: 'Tài khoản Facebook bị hack dùng để nhắn tin vay tiền cần cảnh báo người quen, giữ bằng chứng, khôi phục tài khoản qua kênh chính thức và xử lý trường hợp đã có người chuyển tiền.',
    excerpt: 'Việc đầu tiên không chỉ là lấy lại tài khoản, mà là cảnh báo bạn bè và khách hàng dừng chuyển tiền, đồng thời giữ lại bằng chứng tin nhắn của kẻ gian.',
    category: 'Khôi phục tài khoản',
    readTime: '7 phút',
    image: '/article-images/facebook-bi-hack-nhan-tin-vay-tien-ban-be.svg',
    keywords: ['facebook bị hack nhắn tin vay tiền', 'facebook bị hack lừa bạn bè', 'tài khoản facebook bị hack vay tiền'],
    tags: ['Bị hack', 'Lừa đảo mở khóa'],
    intro: [
      'Trả lời ngay: hãy cảnh báo người quen bằng một kênh khác ngay lập tức, đồng thời bắt đầu khôi phục tài khoản qua facebook.com/hacked. Kẻ gian thường nhắn cho nhiều người trong thời gian ngắn, giả giọng chủ tài khoản, đưa lý do gấp và yêu cầu chuyển vào tài khoản ngân hàng lạ. Chỉ cần một người chuyển tiền là thiệt hại đã xảy ra.',
      'Đừng dành toàn bộ thời gian tranh cãi với kẻ gian trong Messenger. Ưu tiên cắt đường tiền, cố định bằng chứng rồi mới xử lý quyền truy cập và các tài sản liên quan.',
    ],
    sections: [
      {
        heading: 'Bước 1: Cảnh báo bạn bè, khách hàng bằng kênh ngoài Facebook',
        bullets: [
          'Gọi điện, nhắn Zalo hoặc dùng tài khoản dự phòng có dấu hiệu nhận diện rõ để thông báo tài khoản đang bị chiếm.',
          'Nói rõ không vay tiền, không nhờ chuyển khoản, không gửi liên kết hay mã xác thực qua tài khoản đó.',
          'Nhờ người đã nhận tin nhắn chụp lại toàn bộ cuộc trò chuyện, số tài khoản nhận tiền và thời gian nhắn.',
          'Với Fanpage doanh nghiệp, đăng cảnh báo trên kênh chính thức còn kiểm soát được và ghim ở vị trí dễ thấy.',
        ],
      },
      {
        heading: 'Bước 2: Giữ bằng chứng trước khi tin nhắn bị xóa',
        bullets: [
          'Ảnh chụp hoặc quay màn hình tin nhắn vay tiền, tên tài khoản, đường dẫn hồ sơ và thời điểm gửi.',
          'Số tài khoản ngân hàng, tên người nhận, mã giao dịch và biên lai nếu đã có người chuyển tiền.',
          'Thông báo đổi email, đổi mật khẩu, đăng nhập lạ và các email bảo mật của Meta.',
          'Danh sách người đã nhận tin nhắn để chủ động cảnh báo và đối chiếu thiệt hại.',
        ],
      },
      {
        heading: 'Bước 3: Khôi phục tài khoản qua kênh chính thức',
        paragraphs: [
          'Vào facebook.com/hacked trên thiết bị quen, mạng quen thuộc. Kiểm tra email cũ để tìm thư hoàn tác nếu email tài khoản bị đổi. Nếu không còn dùng được email và số điện thoại trên tài khoản, đi qua facebook.com/login/identify và hoàn tất xác minh danh tính theo hướng dẫn của Meta.',
          'Lấy lại được tài khoản thì đổi mật khẩu, đăng xuất thiết bị lạ, gỡ email, số điện thoại và phương thức xác thực của kẻ gian, bật xác thực hai yếu tố của chính bạn. Sau đó rà soát Fanpage, BM và tài khoản quảng cáo vì kẻ gian có thể đã thêm người lạ vào tài sản doanh nghiệp.',
        ],
      },
      {
        heading: 'Nếu đã có người chuyển tiền',
        bullets: [
          'Liên hệ ngay ngân hàng của người chuyển để hỏi khả năng tra soát hoặc hỗ trợ chặn giao dịch theo quy định của ngân hàng.',
          'Giữ biên lai, sao kê, tin nhắn và thông tin tài khoản nhận tiền; không xóa cuộc trò chuyện.',
          'Cân nhắc trình báo cơ quan chức năng khi có thiệt hại và dấu hiệu lừa đảo chiếm đoạt tài sản.',
          'Báo cáo tài khoản hoặc nội dung lừa đảo với Meta qua chức năng báo cáo chính thức.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Có nên nhắn lại chửi hoặc dọa kẻ gian không? Không cần thiết và có thể khiến họ xóa bằng chứng hoặc tăng tốc nhắn tin lừa người khác.',
          'Lấy lại tài khoản rồi có xóa tin nhắn vay tiền không? Chỉ xóa sau khi đã lưu bằng chứng cần thiết và cảnh báo những người liên quan.',
          'Người quen đã chuyển tiền thì Facebook có hoàn tiền không? Việc xử lý tiền đi qua ngân hàng và cơ quan chức năng; báo cáo với Meta không thay thế các bước đó.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Khôi phục tài khoản phụ thuộc vào email cũ, thiết bị quen, giấy tờ khớp tài khoản và quyết định của Meta. Tiền đã chuyển cho kẻ lừa đảo thường khó thu hồi, vì vậy cảnh báo sớm quan trọng không kém việc lấy lại tài khoản. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn; chi phí hỗ trợ được báo riêng qua tin nhắn sau khi đánh giá tình trạng tài khoản.',
        ],
      },
    ],
    related: ['facebook-bi-hack-doi-email-so-dien-thoai', 'facebook-bi-hack-bat-xac-thuc-hai-yeu-to', 'dau-hieu-lua-dao-dich-vu-lay-lai-tai-khoan-facebook'],
    serviceLink: { href: '/services/khoi-phuc-facebook-bi-hack', label: 'Xem dịch vụ khôi phục Facebook bị hack' },
  },
  {
    slug: 'fanpage-bi-doi-ten-khi-bi-chiem-quyen',
    publishedAt: '2026-12-18T04:15:00+07:00',
    title: 'Fanpage bị đổi tên khi bị chiếm quyền: cách giành lại tên và quyền quản trị',
    description: 'Fanpage bị đổi tên, logo hoặc thông tin sau khi bị chiếm quyền cần cố định bằng chứng, khôi phục tài khoản quản trị, tranh chấp quyền và yêu cầu Meta xem xét tên Trang.',
    excerpt: 'Đổi tên Fanpage thường là dấu hiệu kẻ gian đã có toàn quyền. Muốn giành lại tên, trước hết phải xác định ai đang giữ quyền và Trang thuộc BM nào.',
    category: 'Fanpage & BM',
    readTime: '8 phút',
    image: '/article-images/fanpage-bi-doi-ten-khi-bi-chiem-quyen.svg',
    keywords: ['fanpage bị đổi tên', 'fanpage bị chiếm quyền đổi tên', 'lấy lại tên fanpage'],
    tags: ['Fanpage', 'Giả mạo thương hiệu'],
    intro: [
      'Trả lời ngay: nếu Fanpage bị đổi tên, ảnh đại diện hoặc thông tin liên hệ mà đội ngũ không thực hiện, hãy coi đây là sự cố chiếm quyền cho tới khi chứng minh được ngược lại. Việc đầu tiên là cố định bằng chứng và kiểm tra ai còn giữ toàn quyền, Trang thuộc BM nào, tài khoản cá nhân quản trị có bị hack hay không. Đổi lại tên chỉ là bước sau; giành lại quyền kiểm soát mới là gốc.',
      'Nếu trong doanh nghiệp còn người giữ toàn quyền, người đó có thể gỡ người lạ và gửi yêu cầu đổi tên theo quy trình của Meta. Nếu không còn ai giữ toàn quyền, hồ sơ tranh chấp quyền quản trị và bằng chứng sở hữu thương hiệu sẽ quyết định phần lớn kết quả.',
    ],
    sections: [
      {
        heading: 'Bước 1: Cố định bằng chứng và cảnh báo khách hàng',
        bullets: [
          'Chụp tên cũ, tên mới, ảnh đại diện, thông tin liên hệ, đường dẫn Trang và thời điểm phát hiện thay đổi.',
          'Lưu bài đăng, tin nhắn hoặc quảng cáo lạ xuất hiện sau khi Trang bị đổi tên.',
          'Cảnh báo khách hàng trên website và kênh chính thức còn kiểm soát được nếu Trang đang bị dùng để bán hàng, nhận tiền hoặc gửi liên kết lạ.',
          'Không xóa bài, tin nhắn hay thay đổi thêm thông tin trước khi đã lưu bằng chứng cần thiết.',
        ],
      },
      {
        heading: 'Bước 2: Xác định đường chiếm quyền',
        bullets: [
          'Tài khoản cá nhân giữ toàn quyền có bị đổi email, mật khẩu hoặc đăng nhập lạ không?',
          'Nhân viên cũ, agency hoặc người lạ nào đang giữ toàn quyền trên Trang?',
          'Trang thuộc BM của doanh nghiệp hay BM lạ; doanh nghiệp còn quyền trong BM đó không?',
          'Có thông báo Meta hạn chế Trang hay đây thuần túy là thay đổi do người giữ quyền thực hiện?',
        ],
        paragraphs: ['Nếu tài khoản cá nhân bị hack, khôi phục tài khoản đó trước qua facebook.com/hacked. Nếu người giữ quyền là nhân viên cũ hoặc agency không bàn giao, đi theo yêu cầu bàn giao bằng văn bản rồi tranh chấp quyền. Nếu Trang bị Meta hạn chế, đường xử lý là yêu cầu xem xét lại theo thông báo của nền tảng.'],
      },
      {
        heading: 'Bước 3: Giành lại quyền rồi mới xử lý tên Trang',
        paragraphs: [
          'Khi còn người giữ toàn quyền trong doanh nghiệp, hãy gỡ người lạ, rà soát mọi quyền truy cập và kiểm tra BM liên quan trước khi đổi lại tên, logo, thông tin liên hệ. Tên Trang mới phải phản ánh đúng doanh nghiệp hoặc thương hiệu và tuân thủ chính sách đặt tên của Meta; hệ thống có thể yêu cầu xem xét trước khi phê duyệt.',
          'Khi không còn ai giữ toàn quyền, Meta có quy trình tranh chấp quyền quản trị Trang qua Trung tâm hỗ trợ doanh nghiệp. Hồ sơ thường gồm giấy tờ tùy thân của người yêu cầu, tài liệu chứng minh doanh nghiệp sở hữu thương hiệu hoặc Trang và thư xác nhận của người đại diện. Sau khi quyền được khôi phục, mới tiếp tục yêu cầu đổi tên về tên đúng.',
        ],
      },
      {
        heading: 'Bằng chứng nên chuẩn bị sẵn',
        bullets: [
          'Giấy đăng ký doanh nghiệp, giấy chứng nhận nhãn hiệu, tài liệu thương hiệu nếu có.',
          'Ảnh chụp Trang với tên cũ, hóa đơn quảng cáo, hợp đồng và tài liệu vận hành Trang.',
          'Hợp đồng lao động, hợp đồng agency và văn bản yêu cầu bàn giao nếu người giữ quyền không hợp tác.',
          'Đường dẫn Trang, mã BM, danh sách người từng có quyền và thời điểm phát hiện đổi tên.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Chỉ cần đổi lại tên là xong không? Không. Nếu người lạ vẫn giữ toàn quyền, họ có thể đổi tên lần nữa hoặc chiếm luôn tài sản liên quan.',
          'Tên cũ bị Trang khác lấy mất thì sao? Kết quả phụ thuộc chính sách tên Trang, quyền sở hữu thương hiệu và quyết định của Meta; không ai cam kết chắc chắn lấy lại đúng tên cũ.',
          'Có nên lập Fanpage mới ngay không? Có thể lập kênh dự phòng để cảnh báo khách hàng, nhưng không bỏ mặc Trang bị chiếm nếu nó còn đang nhận tiền hoặc nhắn tin cho khách.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Meta quyết định tranh chấp quyền và phê duyệt tên Trang dựa trên hồ sơ sở hữu, chính sách nền tảng và lịch sử tài sản. Không đơn vị nào cam kết chắc chắn giành lại được quyền hoặc đúng tên cũ trong mọi trường hợp. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn; chi phí hỗ trợ được báo riêng qua tin nhắn sau khi đánh giá hiện trạng quyền.',
        ],
      },
    ],
    related: ['mat-quyen-quan-tri-fanpage-bm', 'nhan-vien-cu-agency-giu-quyen-fanpage-khong-ban-giao', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok'],
    serviceLink: { href: '/services/mat-quyen-quan-tri-fanpage', label: 'Xem dịch vụ lấy lại quyền quản trị Fanpage' },
  },
  {
    slug: 'xac-minh-doanh-nghiep-bm-that-bai',
    publishedAt: '2026-12-18T04:15:00+07:00',
    title: 'Xác minh doanh nghiệp BM thất bại: kiểm tra giấy tờ và thông tin nào trước khi gửi lại?',
    description: 'Xác minh doanh nghiệp trong BM thất bại thường do thông tin không khớp, tài liệu mờ hoặc website, email tên miền chưa chứng minh được. Cách rà soát trước khi gửi lại qua kênh chính thức.',
    excerpt: 'Gửi lại y nguyên hồ sơ xác minh doanh nghiệp đã thất bại thường nhận cùng một kết quả. Cần rà soát tính khớp nhau của tên, địa chỉ, website, email và tài liệu.',
    category: 'Fanpage & BM',
    readTime: '8 phút',
    image: '/article-images/xac-minh-doanh-nghiep-bm-that-bai.svg',
    keywords: ['xác minh doanh nghiệp bm thất bại', 'xác minh business manager facebook', 'meta business verification bị từ chối'],
    tags: ['BM', 'Tài khoản quảng cáo'],
    intro: [
      'Trả lời ngay: trước khi gửi lại xác minh doanh nghiệp, hãy rà soát toàn bộ thông tin trong BM và tài liệu nộp lên có khớp nhau hay không. Tên pháp lý, địa chỉ, số điện thoại, website và email tên miền phải kể cùng một câu chuyện về cùng một doanh nghiệp. Tài liệu mờ, cắt góc, hết hiệu lực hoặc không chứng minh được mối liên hệ với doanh nghiệp là những điểm yếu thường gặp.',
      'Xác minh doanh nghiệp không phải thủ tục mua quyền chạy quảng cáo và không bảo đảm mọi hạn chế đều được gỡ. Nó giúp Meta xác nhận doanh nghiệp đứng sau BM; kết quả cuối cùng vẫn phụ thuộc hồ sơ và chính sách nền tảng.',
    ],
    sections: [
      {
        heading: 'Bước 1: Đọc đúng lý do và trạng thái trong BM',
        bullets: [
          'Mở phần cài đặt doanh nghiệp và trung tâm bảo mật để xem trạng thái xác minh, lý do chưa đạt nếu Meta hiển thị.',
          'Chụp lại thông báo, thời điểm gửi và danh sách tài liệu đã nộp.',
          'Kiểm tra người gửi yêu cầu có đủ quyền quản trị BM không và BM có đang bị hạn chế ở cấp khác không.',
          'Không gửi chồng nhiều yêu cầu giống nhau trong lúc yêu cầu trước còn đang chờ xem xét.',
        ],
      },
      {
        heading: 'Bước 2: Rà soát tính khớp nhau của thông tin',
        bullets: [
          'Tên doanh nghiệp trong BM khớp tên pháp lý trên giấy đăng ký doanh nghiệp, kể cả dấu và loại hình nếu hệ thống yêu cầu.',
          'Địa chỉ, số điện thoại và website trong BM khớp tài liệu chứng minh và thông tin công khai của doanh nghiệp.',
          'Email xác minh thuộc tên miền doanh nghiệp và nhận thư được; tránh email cá nhân khi quy trình yêu cầu email công việc.',
          'Website hoạt động, có thông tin doanh nghiệp rõ ràng và không chuyển hướng sang tên miền không liên quan.',
          'Tài liệu nộp rõ nét, đủ góc, không chỉnh sửa và còn hiệu lực.',
        ],
      },
      {
        heading: 'Bước 3: Chuẩn bị bộ tài liệu nhất quán',
        bullets: [
          'Giấy đăng ký doanh nghiệp hoặc tài liệu thành lập tương đương theo yêu cầu hiển thị của Meta.',
          'Tài liệu chứng minh địa chỉ hoặc số điện thoại doanh nghiệp nếu quy trình yêu cầu, ví dụ hóa đơn dịch vụ, sao kê hoặc giấy tờ chính thức có thông tin khớp.',
          'Giấy tờ tùy thân của người quản trị khi Meta yêu cầu xác minh cá nhân đi kèm.',
          'Bằng chứng kiểm soát tên miền, website hoặc email doanh nghiệp theo đúng phương thức Meta đưa ra.',
        ],
        paragraphs: ['Chỉ nộp tài liệu thật của chính doanh nghiệp qua giao diện chính thức của Meta. Không mua giấy tờ, không sửa ảnh tài liệu và không gửi giấy tờ doanh nghiệp cho người lạ qua tin nhắn.'],
      },
      {
        heading: 'Bước 4: Gửi lại sau khi đã sửa điểm yếu cụ thể',
        paragraphs: [
          'Ghi lại bạn đã sửa gì so với lần thất bại: tên pháp lý, địa chỉ, website, email tên miền hay tài liệu rõ nét hơn. Gửi lại trong đúng BM cần xác minh, bằng tài khoản quản trị của doanh nghiệp. Trong lúc chờ, giữ nguyên thông tin cốt lõi và theo dõi thông báo trong BM, email quản trị.',
          'Trang dịch vụ mất quyền BM, tài khoản quảng cáo của Crisis Shield trình bày phạm vi hỗ trợ rà soát trạng thái BM, hồ sơ xác minh và giới hạn thật của quy trình này.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Doanh nghiệp chưa có website hoặc email tên miền thì sao? Cần chuẩn bị hạ tầng thông tin thật trước; dùng website, email của đơn vị khác làm hồ sơ yếu đi rõ rệt.',
          'Xác minh doanh nghiệp xong có hết hạn chế quảng cáo không? Không bảo đảm. Hạn chế do chính sách quảng cáo vẫn phải khắc phục nguyên nhân và yêu cầu xem xét lại riêng.',
          'Có nên tạo BM mới để xác minh lại không? Tạo tài sản mới nhằm né hạn chế hoặc lịch sử xấu có thể bị coi là lách hệ thống; hãy xử lý đúng BM và nguyên nhân thật.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Meta quyết định kết quả xác minh dựa trên tài liệu và thông tin doanh nghiệp cung cấp; không đơn vị nào cam kết chắc chắn đạt xác minh hoặc gỡ mọi hạn chế sau xác minh. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn; chi phí hỗ trợ rà soát hồ sơ được báo riêng qua tin nhắn sau khi đánh giá trạng thái BM.',
        ],
      },
    ],
    related: ['tai-khoan-quang-cao-bi-han-che-bm-bi-khoa', 'mat-quyen-quan-tri-fanpage-bm', 'nhan-vien-cu-agency-giu-quyen-fanpage-khong-ban-giao'],
    serviceLink: { href: '/services/mat-quyen-bm-tai-khoan-quang-cao', label: 'Xem dịch vụ hỗ trợ BM, tài khoản quảng cáo' },
  },
  {
    slug: 'tai-khoan-quang-cao-bi-khoa-do-thanh-toan',
    publishedAt: '2026-12-18T04:15:00+07:00',
    title: 'Tài khoản quảng cáo bị khóa do thanh toán, nợ tiền: xử lý thế nào cho đúng?',
    description: 'Tài khoản quảng cáo Facebook bị khóa do thanh toán thất bại, nợ tiền hoặc phương thức thanh toán bị gắn cờ cần kiểm tra số dư, xác minh thanh toán và khiếu nại qua kênh chính thức.',
    excerpt: 'Khóa do thanh toán khác khóa do vi phạm chính sách quảng cáo. Cần xác định khoản nợ, phương thức thanh toán và trạng thái xác minh trước khi nạp tiền hoặc gửi khiếu nại.',
    category: 'Fanpage & BM',
    readTime: '8 phút',
    image: '/article-images/tai-khoan-quang-cao-bi-khoa-do-thanh-toan.svg',
    keywords: ['tài khoản quảng cáo bị khóa do thanh toán', 'facebook ads nợ tiền bị khóa', 'thanh toán quảng cáo facebook thất bại'],
    tags: ['Tài khoản quảng cáo', 'BM'],
    intro: [
      'Trả lời ngay: hãy kiểm tra trạng thái thanh toán trong Trình quản lý quảng cáo và mục thanh toán của BM trước khi làm bất cứ việc gì khác. Tài khoản có thể bị dừng vì thanh toán thất bại, còn số dư nợ, phương thức thanh toán bị ngân hàng từ chối hoặc Meta yêu cầu xác minh hoạt động thanh toán bất thường. Mỗi nguyên nhân có bước xử lý khác nhau; nạp tiền vào một tài khoản đang bị gắn cờ mà chưa hiểu lý do có thể làm tình trạng rối thêm.',
      'Không mua tài khoản quảng cáo thay thế, không dùng thẻ của người khác không rõ nguồn gốc và không đưa mật khẩu, mã xác thực cho dịch vụ hứa mở khóa thanh toán nhanh.',
    ],
    sections: [
      {
        heading: 'Bước 1: Xác định đúng nguyên nhân thanh toán',
        bullets: [
          'Tài khoản còn số dư nợ chưa thanh toán không, khoản nợ thuộc chiến dịch và thời điểm nào?',
          'Phương thức thanh toán bị hết hạn, thiếu số dư, ngân hàng chặn giao dịch quốc tế hay bị Meta gắn cờ?',
          'Có yêu cầu xác minh danh tính, xác minh doanh nghiệp hoặc xác nhận hoạt động thanh toán không?',
          'Hạn chế nằm ở tài khoản quảng cáo, BM hay tài khoản cá nhân của người quản trị?',
          'Có giao dịch lạ cho thấy tài khoản cá nhân hoặc BM bị chiếm quyền không?',
        ],
      },
      {
        heading: 'Bước 2: Xử lý khoản nợ và phương thức thanh toán hợp lệ',
        paragraphs: [
          'Nếu khoản nợ là thật và thuộc hoạt động quảng cáo của doanh nghiệp, thanh toán bằng phương thức hợp lệ của chính doanh nghiệp hoặc người được ủy quyền, sau khi đã đối chiếu số tiền và lịch sử giao dịch. Kiểm tra thẻ còn hiệu lực, đủ hạn mức, được phép thanh toán quốc tế và thông tin thanh toán khớp chủ thẻ.',
          'Nếu thấy giao dịch lạ, đừng vội thanh toán để mở khóa. Hãy bảo vệ tài khoản cá nhân, rà soát quyền BM, gỡ người lạ và báo cáo hoạt động không nhận diện được qua kênh chính thức của Meta, đồng thời liên hệ ngân hàng phát hành thẻ để hỏi biện pháp bảo vệ.',
        ],
      },
      {
        heading: 'Bước 3: Xác minh và yêu cầu xem xét lại',
        paragraphs: [
          'Hoàn tất xác minh danh tính hoặc doanh nghiệp nếu Meta yêu cầu, bằng giấy tờ thật và thông tin khớp BM. Khi đã thanh toán khoản nợ thật hoặc khắc phục nguyên nhân, gửi yêu cầu xem xét lại tại đúng tài sản đang bị hạn chế trong mục chất lượng tài khoản hoặc phần thanh toán theo hướng dẫn hiển thị.',
          'Nếu có ô trình bày, viết ngắn gọn: nguyên nhân bạn đã kiểm tra, khoản nợ đã xử lý ra sao, phương thức thanh toán hiện tại thuộc về ai và biện pháp phòng ngừa giao dịch lạ. Đính kèm bằng chứng thanh toán nếu hệ thống cho phép.',
        ],
      },
      {
        heading: 'Bằng chứng nên chuẩn bị sẵn',
        bullets: [
          'Ảnh chụp thông báo khóa, trạng thái thanh toán và số dư nợ.',
          'Lịch sử giao dịch quảng cáo, hóa đơn và biên lai thanh toán liên quan.',
          'Thông tin doanh nghiệp, giấy đăng ký doanh nghiệp và tài liệu xác minh nếu Meta yêu cầu.',
          'Danh sách người có quyền trong BM, tài khoản quảng cáo và thời điểm phát hiện giao dịch lạ nếu có.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
        bullets: [
          'Thanh toán hết nợ là tài khoản mở lại ngay không? Không bảo đảm. Meta còn xem xét lịch sử thanh toán, xác minh và các hạn chế chính sách khác nếu có.',
          'Đổi thẻ mới có hết khóa không? Chỉ khi nguyên nhân thật là thẻ cũ hết hạn hoặc bị ngân hàng từ chối và khoản nợ đã được xử lý đúng quy trình.',
          'Có nên tạo tài khoản quảng cáo mới để chạy tiếp không? Tạo tài sản mới nhằm né nợ hoặc hạn chế có thể bị coi là lách hệ thống và ảnh hưởng BM, Fanpage liên quan.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước',
        paragraphs: [
          'Meta quyết định việc mở lại tài khoản dựa trên lịch sử thanh toán, kết quả xác minh và chính sách nền tảng; khoản nợ thật vẫn phải được xử lý theo điều khoản thanh toán. Không đơn vị nào cam kết chắc chắn mở được tài khoản bị khóa thanh toán hoặc xóa khoản nợ thay doanh nghiệp. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn; chi phí hỗ trợ rà soát trạng thái được báo riêng qua tin nhắn sau khi đánh giá nguyên nhân cụ thể.',
        ],
      },
    ],
    related: ['tai-khoan-quang-cao-bi-han-che-bm-bi-khoa', 'xac-minh-doanh-nghiep-bm-that-bai', 'mat-quyen-quan-tri-fanpage-bm'],
    serviceLink: { href: '/services/mat-quyen-bm-tai-khoan-quang-cao', label: 'Xem dịch vụ hỗ trợ BM, tài khoản quảng cáo' },
  },

];

export const legacyPosts: BlogPost[] = [
  {
    slug: 'khoi-phuc-tai-khoan-facebook-bi-khoa',
    kind: 'huong-dan',
    publishedAt: '2026-12-21T15:40:00+07:00',
    title: 'Cách lấy lại tài khoản Facebook bị khóa 180 ngày (cập nhật 21/12/2026)',
    description: 'Cách lấy lại tài khoản Facebook bị khóa, đình chỉ 180 ngày: 180 ngày là hạn kháng nghị, không phải thời gian chờ mở khóa. Các bước kháng nghị đúng kênh chính thức, giấy tờ cần khớp gì, lỗi làm mất cơ hội và giới hạn thật.',
    excerpt: '180 ngày không phải án chờ mở khóa — đó là hạn cuối để bạn kháng nghị. Còn đếm ngược trên màn hình là còn cửa; việc quyết định là gửi đúng một lần, giấy tờ khớp thông tin tài khoản.',
    category: 'Khôi phục tài khoản',
    readTime: '8 phút',
    image: '/article-images/khoi-phuc-tai-khoan-facebook-bi-khoa.svg',
    keywords: ['cách lấy lại tài khoản facebook bị khóa 180 ngày', 'facebook bị khóa 180 ngày', 'lấy lại facebook bị đình chỉ 180 ngày', 'kháng nghị facebook 180 ngày', 'facebook bị vô hiệu hóa'],
    tags: ['Đình chỉ 180 ngày', 'Vô hiệu hóa', 'Kháng nghị'],
    intro: [
      'Trả lời ngay: cách lấy lại tài khoản Facebook bị khóa 180 ngày là kháng nghị ngay trên màn hình thông báo khi đăng nhập, trong thời gian đếm ngược còn hiện trên màn hình. Hiểu đúng một điểm này quyết định gần như toàn bộ kết quả: 180 ngày không phải thời gian tài khoản bị khóa rồi tự mở lại, mà là hạn cuối để bạn yêu cầu Meta xem xét lại. Hết hạn đó mà chưa kháng nghị, hoặc kháng nghị bị từ chối sau khi rà soát, tài khoản có thể bị vô hiệu hóa vĩnh viễn.',
      'Nhiều hướng dẫn cũ trên mạng vẫn khuyên chờ hết 180 ngày, gửi biểu mẫu rời rạc, đổi giao diện mbasic hay đổi ngôn ngữ để “lách” màn hình khóa. Những mẹo đó không còn đúng quy trình hiện tại và có thể làm bạn mất nốt cơ hội còn lại. Bài này, cập nhật ngày 21/12/2026, đi đúng một đường: đọc màn hình thông báo, chuẩn bị giấy tờ khớp thông tin, kháng nghị một lần cho đúng, rồi theo dõi kết quả.',
    ],
    sections: [
      {
        heading: 'Bước 1: Đăng nhập trên thiết bị quen và đọc kỹ màn hình thông báo',
        paragraphs: [
          'Dùng đúng điện thoại hoặc máy tính bạn vẫn dùng Facebook trước đây, trên mạng quen thuộc, không bật VPN. Đăng nhập và chụp lại toàn bộ màn hình thông báo: lý do đình chỉ, số ngày còn lại để kháng nghị và các nút lựa chọn. Số ngày trên màn hình của bạn mới là căn cứ thật, vì thời hạn có thể khác nhau tùy trường hợp và khu vực.',
          'Nếu màn hình còn nút kháng nghị, phản đối quyết định hoặc yêu cầu xem xét lại, bạn đang còn cửa. Nếu chỉ còn nút đăng xuất và không có lựa chọn kháng nghị nào, hãy kiểm tra thêm email liên kết và ứng dụng Facebook bản mới nhất trước khi tin bất kỳ biểu mẫu lạ nào được chia sẻ trên mạng.',
        ],
      },
      {
        heading: 'Bước 2: Chuẩn bị giấy tờ khớp thông tin tài khoản trước khi bấm',
        bullets: [
          'Một giấy tờ tùy thân do cơ quan nhà nước cấp — căn cước công dân, hộ chiếu hoặc bằng lái xe — còn hiệu lực, chụp rõ đủ bốn góc trên nền phẳng, không lóa sáng, không cắt mất thông tin.',
          'Họ tên trên giấy tờ phải khớp tên hiển thị trên tài khoản; ngày sinh trên tài khoản nên khớp giấy tờ. Lệch tên, lệch ngày sinh hoặc dùng tên biệt danh không có trên giấy tờ là lý do rớt kiểm tra rất thường gặp.',
          'Nếu hệ thống yêu cầu video selfie: khuôn mặt rõ trong khung hình, đủ sáng, không đeo khẩu trang hay kính râm, xoay đầu đúng hướng dẫn trên màn hình, quay một mạch không cắt ghép.',
          'Không dùng ảnh chụp lại màn hình, ảnh đã chỉnh sửa hay giấy tờ của người khác. Giấy tờ không thật không những bị từ chối mà còn có thể làm mất cơ hội kháng nghị.',
          'Mất số điện thoại hoặc không vào được email liên kết thì xử lý riêng theo đúng tình trạng đó, đừng mượn số của người khác để nhận mã.',
        ],
      },
      {
        heading: 'Bước 3: Kháng nghị một lần, hoàn tất một mạch',
        paragraphs: [
          'Bấm nút kháng nghị ngay trên màn hình thông báo và hoàn tất mọi bước kiểm tra bảo mật, mã xác nhận, video selfie hoặc tải giấy tờ trong một lần ngồi, không bỏ dở giữa chừng. Đây là kênh chính thức duy nhất cần dùng; không có biểu mẫu riêng nào ngoài màn hình này giúp hồ sơ được ưu tiên hơn.',
          'Nếu có ô trình bày, viết ngắn gọn và đúng sự thật: tài khoản là của bạn, bạn cho rằng quyết định chưa đúng ở điểm nào, và bạn đề nghị xem xét lại. Không sao chép văn mẫu dài trên mạng, không khai thêm tình tiết không có thật. Gửi xong, chụp lại màn hình xác nhận và theo dõi email liên kết, kể cả mục thư rác.',
          'Trong lúc chờ, đừng gửi thêm nhiều hồ sơ trùng lặp với thông tin mâu thuẫn nhau. Mỗi lần gửi lại không làm hồ sơ được xét nhanh hơn, mà có thể khiến quy trình rối thêm.',
        ],
      },
      {
        heading: 'Những lỗi làm mất cơ hội lấy lại tài khoản',
        bullets: [
          'Hiểu 180 ngày là thời gian chờ, để đếm ngược chạy hết mới bắt đầu xử lý.',
          'Đăng nhập từ thiết bị lạ, mạng lạ hoặc bật VPN khiến hệ thống nghi ngờ thêm ngay lúc xác minh danh tính.',
          'Giấy tờ lệch tên, lệch ngày sinh so với tài khoản; ảnh mờ, lóa, cắt mất góc.',
          'Đưa mật khẩu, mã xác thực cho người lạ “làm hộ” — không ai cần mật khẩu của bạn để kháng nghị, và đưa ra là mất luôn quyền kiểm soát.',
          'Tạo tài khoản mới cùng thông tin trong lúc tài khoản cũ đang bị đình chỉ, khiến hệ thống đánh giá thêm về hành vi lách hạn chế.',
          'Tin lời cam kết mở khóa chắc chắn trong vài giờ và chuyển tiền cọc trước.',
        ],
      },
      {
        heading: 'Đã quá hạn 180 ngày hoặc kháng nghị bị từ chối thì sao?',
        paragraphs: [
          'Khi đếm ngược đã hết hoặc Meta đã rà soát và giữ nguyên quyết định, cửa kháng nghị thông thường coi như đóng và khả năng lấy lại tài khoản rất thấp, đặc biệt với vi phạm nghiêm trọng. Lúc này việc nên làm là kiểm tra xem còn lựa chọn tải dữ liệu của bạn xuống hay không, rà soát các tài sản liên kết như Fanpage, nhóm, tài khoản quảng cáo để chuyển quyền quản trị sang tài khoản còn hoạt động, và dừng mọi khoản chi cho lời hứa mở khóa chắc chắn.',
          'Ngược lại, nếu bạn còn trong hạn mà giấy tờ chưa khớp, chưa đủ tuổi trên giấy tờ, hoặc không thấy nút kháng nghị, mỗi tình trạng có cách chuẩn bị riêng trong cụm bài đình chỉ 180 ngày của Crisis Shield liên kết ở cuối bài này. Đọc đúng tình trạng của mình trước khi bấm gửi là cách giữ cơ hội tốt nhất.',
        ],
      },
      {
        heading: 'Giới hạn thật cần biết trước khi bắt đầu',
        paragraphs: [
          'Quyết định cuối cùng thuộc về Meta. Không đơn vị nào cam kết chắc chắn lấy lại được tài khoản, cũng không ai kéo dài được hạn kháng nghị thay bạn. Việc làm được — và đáng làm — là chuẩn bị hồ sơ đúng, đủ, khớp thông tin và nộp đúng kênh chính thức ngay từ lần đầu.',
          'Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn. Nếu bạn cần đội ngũ rà soát tình trạng và hồ sơ trước khi gửi, chi phí hỗ trợ được báo riêng qua tin nhắn sau khi đánh giá tình trạng tài khoản, rõ ràng trước khi bắt đầu.',
        ],
      },
    ],
    related: ['facebook-dinh-chi-180-ngay-khang-nghi', 'dem-nguoc-180-ngay-facebook-tinh-tu-khi-nao', 'facebook-dinh-chi-180-ngay-khong-thay-nut-khang-nghi', 'facebook-dinh-chi-180-ngay-da-qua-han-con-lam-duoc-gi'],
    serviceLink: { href: '/services/mo-khoa-facebook-vo-hieu-hoa', label: 'Xem dịch vụ mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày' },
  },
  {
    slug: 'xu-ly-thong-tin-tieu-cuc-fb',
    publishedAt: '2024-03-15T00:00:00+07:00',
    title: 'Xử lý đánh giá ảo và thông tin sai lệch trên Fanpage doanh nghiệp',
    description: 'Cách phân loại đánh giá ảo, thông tin sai lệch trên Fanpage và chuẩn bị hồ sơ khiếu nại theo chính sách nền tảng.',
    excerpt: 'Phân loại đánh giá ảo, lưu bằng chứng và khiếu nại đúng chính sách để bảo vệ uy tín doanh nghiệp trên Facebook.',
    category: 'Bảo vệ danh tiếng',
    readTime: '5 phút',
    image: '/article-images/xu-ly-thong-tin-tieu-cuc-fb.svg',
    keywords: ['đánh giá ảo fanpage', 'thông tin sai lệch facebook'],
    tags: ['Review xấu', 'Fanpage'],
    intro: ['Đánh giá ảo và thông tin sai lệch trên Fanpage ảnh hưởng trực tiếp tới quyết định của khách hàng mới. Việc đầu tiên là phân loại đúng đâu là phản ánh thật, đâu là nội dung vi phạm chính sách nền tảng.'],
    sections: [
      { heading: 'Cách xử lý', bullets: ['Tập hợp bằng chứng: thời điểm đăng, tài khoản nghi vấn, nội dung sao chép hoặc sai sự thật.', 'Soạn hồ sơ khiếu nại dựa trên chính sách spam và hành vi không xác thực của Meta.', 'Gửi qua kênh chính thức, lưu mã báo cáo và theo dõi phản hồi.'] },
      { heading: 'Giới hạn thật', paragraphs: ['Quyết định gỡ thuộc về nền tảng theo chính sách và bằng chứng. Đánh giá thật từ khách hàng thật cần phản hồi và khắc phục, không gỡ bằng báo cáo. Chi phí hỗ trợ được báo riêng qua tin nhắn sau khi đánh giá.'] },
    ],
    related: ['go-review-xau-danh-gia-ao', 'bi-boc-phot-xuyen-tac-giu-bang-chung'],
  },
  {
    slug: 'bao-ve-thuong-hieu-tiktok',
    publishedAt: '2024-03-12T00:00:00+07:00',
    title: 'Bảo vệ thương hiệu bị giả mạo trên TikTok',
    description: 'Quy trình khiếu nại tài khoản giả mạo trên TikTok để bảo vệ thương hiệu cá nhân và doanh nghiệp.',
    excerpt: 'Quy trình khiếu nại và xử lý tài khoản giả mạo nhằm điều hướng khách hàng trái phép trên TikTok.',
    category: 'Bảo vệ thương hiệu',
    readTime: '8 phút',
    image: '/article-images/bao-ve-thuong-hieu-tiktok.svg',
    keywords: ['giả mạo tiktok', 'bảo vệ thương hiệu tiktok'],
    tags: ['Giả mạo thương hiệu'],
    intro: ['Thương hiệu bị sao chép video, lập tài khoản giả mạo để điều hướng khách hàng là rủi ro ngày càng phổ biến trên TikTok. Cần cố định bằng chứng trước khi báo cáo.'],
    sections: [
      { heading: 'Quy trình khiếu nại', bullets: ['Tổng hợp bằng chứng sở hữu: video gốc, thời điểm đăng tải, giấy tờ doanh nghiệp và nhãn hiệu nếu có.', 'Báo cáo mạo danh và gửi khiếu nại sở hữu trí tuệ qua biểu mẫu chính thức của TikTok.', 'Cảnh báo khách hàng trên kênh chính thức và theo dõi tài khoản giả xuất hiện lại.'] },
      { heading: 'Giới hạn thật', paragraphs: ['Quyết định xử lý thuộc về TikTok theo chính sách mạo danh và sở hữu trí tuệ. Chi phí hỗ trợ được báo riêng qua tin nhắn sau khi đánh giá từng trường hợp.'] },
    ],
    related: ['tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'mat-quyen-quan-tri-fanpage-bm'],
  },
  {
    slug: 'xu-ly-tin-don-google',
    publishedAt: '2024-03-10T00:00:00+07:00',
    title: 'Xử lý tin đồn thất thiệt trên kết quả tìm kiếm Google',
    description: 'Cách tiếp cận khi xử lý tin đồn sai sự thật và yêu cầu gỡ bỏ nội dung tiêu cực trên Google.',
    excerpt: 'Các bước xác minh căn cứ để yêu cầu gỡ bỏ bài viết sai sự thật ảnh hưởng uy tín trên Google.',
    category: 'Bảo vệ danh tiếng',
    readTime: '10 phút',
    image: '/article-images/xu-ly-tin-don-google.svg',
    keywords: ['tin đồn thất thiệt google', 'gỡ bài sai sự thật google'],
    tags: ['Bóc phốt', 'Khủng hoảng truyền thông'],
    intro: ['Bài viết sai sự thật hiển thị ngay trên kết quả tìm kiếm Google gây thiệt hại uy tín kéo dài. Cần đánh giá tính pháp lý và chứng cứ trước khi gửi yêu cầu gỡ bỏ.'],
    sections: [
      { heading: 'Cách tiếp cận', bullets: ['Xác định nội dung sai sự thật, mức độ xâm phạm danh dự, uy tín và chứng cứ liên quan.', 'Gửi yêu cầu gỡ bỏ tới đơn vị chủ quản và nền tảng theo chính sách hỗ trợ của Google.', 'Quản trị danh tiếng bằng nội dung chính thức, chính xác để khách hàng có nguồn đối chiếu.'] },
      { heading: 'Giới hạn thật', paragraphs: ['Google và đơn vị chủ quản quyết định theo chính sách và pháp luật liên quan; không ai cam kết chắc chắn gỡ được mọi kết quả tìm kiếm. Chi phí hỗ trợ được báo riêng qua tin nhắn sau khi đánh giá.'] },
    ],
    related: ['bi-boc-phot-xuyen-tac-giu-bang-chung', 'khung-hoang-truyen-thong-24-gio-dau'],
  },
  {
    slug: 'luat-an-ninh-mang',
    publishedAt: '2024-03-08T00:00:00+07:00',
    title: 'Luật An ninh mạng và khiếu nại nội dung tiêu cực',
    description: 'Hiểu rõ căn cứ pháp lý về an ninh mạng và cách khiếu nại nội dung tiêu cực trên môi trường số.',
    excerpt: 'Căn cứ pháp lý tại Việt Nam giúp cá nhân, tổ chức bảo vệ danh dự trên không gian mạng.',
    category: 'Pháp luật',
    readTime: '6 phút',
    image: '/article-images/luat-an-ninh-mang.svg',
    keywords: ['luật an ninh mạng', 'khiếu nại nội dung tiêu cực'],
    tags: ['Bóc phốt'],
    intro: ['Bài viết cung cấp căn cứ pháp lý cơ bản tại Việt Nam giúp cá nhân và tổ chức hiểu quyền của mình khi bị công kích trên không gian mạng.'],
    sections: [
      { heading: 'Việc cần làm', bullets: ['Thu thập chứng cứ số: đường dẫn, thời điểm, tài khoản đăng và nội dung đầy đủ.', 'Cân nhắc lập vi bằng với nội dung quan trọng trước khi bị xóa.', 'Chọn hướng xử lý khớp mục tiêu: báo cáo nền tảng, yêu cầu gỡ bỏ, hành chính, dân sự hoặc hình sự khi đủ dấu hiệu.'] },
      { heading: 'Lưu ý', paragraphs: ['Thông tin trong bài là kiến thức chung, không thay tư vấn pháp lý cho vụ việc cụ thể. Chi phí hỗ trợ đánh giá hồ sơ được báo riêng qua tin nhắn.'] },
    ],
    related: ['bi-boc-phot-xuyen-tac-giu-bang-chung', 'khung-hoang-truyen-thong-24-gio-dau'],
  },
  {
    slug: 'social-monitoring',
    publishedAt: '2024-03-05T00:00:00+07:00',
    title: 'Giám sát truyền thông: phát hiện sớm để xử lý khủng hoảng trước khi lan rộng',
    description: 'Tại sao giám sát truyền thông là chìa khóa để phòng ngừa và xử lý khủng hoảng sớm.',
    excerpt: 'Phát hiện sớm là chìa khóa xử lý khủng hoảng truyền thông trước khi lan rộng.',
    category: 'Kiến thức',
    readTime: '7 phút',
    image: '/article-images/social-monitoring.svg',
    keywords: ['giám sát truyền thông', 'social monitoring'],
    tags: ['Khủng hoảng truyền thông'],
    intro: ['Phát hiện sớm là chìa khóa của xử lý khủng hoảng. Theo dõi nhắc tên thương hiệu giúp doanh nghiệp nắm dấu hiệu rủi ro từ khi còn nhỏ.'],
    sections: [
      { heading: 'Thiết lập tối thiểu', bullets: ['Theo dõi tên thương hiệu, sản phẩm, lãnh đạo và từ khóa nhạy cảm trên các nền tảng chính.', 'Phân loại mức độ: phản ánh thường, dấu hiệu lan truyền, khủng hoảng thật.', 'Có sẵn đầu mối xử lý và mẫu thông báo ban đầu cho tình huống chính.'] },
      { heading: 'Giới hạn thật', paragraphs: ['Giám sát giúp phát hiện sớm, không ngăn được mọi sự cố. Giá trị nằm ở tốc độ xác minh và phản hồi nhất quán khi sự việc xảy ra.'] },
    ],
    related: ['khung-hoang-truyen-thong-24-gio-dau', 'go-review-xau-danh-gia-ao'],
  },
  {
    slug: 'bao-ve-uy-tin-ca-nhan',
    publishedAt: '2024-03-01T00:00:00+07:00',
    title: 'Phòng ngừa khủng hoảng uy tín cá nhân trên môi trường số',
    description: 'Các bước phòng ngừa khủng hoảng uy tín cá nhân và bảo vệ danh tiếng trên mạng xã hội.',
    excerpt: 'Xây dựng lá chắn phòng thủ cho danh tiếng cá nhân trước các cuộc tấn công có chủ đích.',
    category: 'Thương hiệu',
    readTime: '9 phút',
    image: '/article-images/bao-ve-uy-tin-ca-nhan.svg',
    keywords: ['bảo vệ uy tín cá nhân', 'khủng hoảng uy tín'],
    tags: ['Khủng hoảng truyền thông', 'Giả mạo thương hiệu'],
    intro: ['Uy tín cá nhân trên môi trường số cần được bảo vệ trước khi sự cố xảy ra, không chỉ xử lý khi bài bóc phốt đã lan rộng.'],
    sections: [
      { heading: 'Việc nên làm ngay', bullets: ['Khóa chặt tài khoản chính thức: mật khẩu riêng, xác thực hai yếu tố, rà soát quyền quản trị.', 'Công khai kênh chính thức duy nhất để khách hàng đối chiếu khi có tài khoản giả mạo.', 'Chuẩn bị sẵn cách cố định bằng chứng và đầu mối hỗ trợ khi có nội dung xuyên tạc.'] },
      { heading: 'Giới hạn thật', paragraphs: ['Phòng ngừa giảm rủi ro nhưng không loại bỏ hoàn toàn tấn công danh tiếng. Khi sự cố xảy ra, chứng cứ và tốc độ phản hồi quyết định phần lớn kết quả.'] },
    ],
    related: ['tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'bi-boc-phot-xuyen-tac-giu-bang-chung'],
  },
];

export const allBlogPosts: BlogPost[] = [...blogPosts, ...legacyPosts];

export function getBlogPost(slug: string): BlogPost | undefined {
  return allBlogPosts.find((post) => post.slug === slug);
}


/** Hiển thị ngày giờ đăng theo giờ Việt Nam. Bài cũ chỉ khai ngày (00:00) thì không bịa giờ. */
export function formatPublishedAt(publishedAt: string): string {
  const date = new Date(publishedAt);
  const day = new Intl.DateTimeFormat('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
  if (publishedAt.includes('T00:00:00')) return `Đăng ${day}`;
  const time = new Intl.DateTimeFormat('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
  return `Đăng ${time} · ${day} (giờ Việt Nam)`;
}
