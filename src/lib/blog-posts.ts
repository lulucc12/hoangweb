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
  readTime: string;
  image: string;
  keywords: string[];
  intro: string[];
  sections: BlogSection[];
  related: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'facebook-dinh-chi-180-ngay-khang-nghi',
    title: 'Facebook bị đình chỉ 180 ngày: còn kịp kháng nghị không, giấy tờ cần khớp gì?',
    description: 'Facebook bị đình chỉ 180 ngày vẫn còn cửa kháng nghị nếu chưa quá hạn trên màn hình. Cách chuẩn bị giấy tờ khớp tên, ngày sinh và gửi đúng một lần qua kênh chính thức.',
    excerpt: 'Còn trong hạn đếm ngược trên màn hình là còn cửa kháng nghị. Điều quyết định là giấy tờ khớp thông tin tài khoản và gửi đúng quy trình ngay từ lần đầu.',
    category: 'Khôi phục tài khoản',
    readTime: '7 phút',
    image: '/card-facebook-disabled.png',
    keywords: ['facebook bị đình chỉ 180 ngày', 'kháng nghị facebook 180 ngày', 'facebook bị vô hiệu hóa'],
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
    related: ['khoa-facebook-282-956-la-gi', 'facebook-bi-hack-doi-email-so-dien-thoai'],
  },
  {
    slug: 'facebook-bi-hack-doi-email-so-dien-thoai',
    title: 'Facebook bị hack đổi email, số điện thoại: làm ngay trong giờ đầu tiên',
    description: 'Facebook bị hack và bị đổi email, số điện thoại vẫn có đường lấy lại qua email cũ và facebook.com/hacked. Các bước làm ngay trong giờ đầu và cách khóa chặt tài khoản sau khi lấy lại.',
    excerpt: 'Kẻ gian đổi email, số điện thoại chưa phải là hết đường. Email cũ của bạn thường nhận được thư hoàn tác, và trang khôi phục chính thức của Meta xử lý đúng tình huống này.',
    category: 'Khôi phục tài khoản',
    readTime: '7 phút',
    image: '/card-account-hacked.png',
    keywords: ['facebook bị hack', 'facebook bị hack đổi email', 'lấy lại facebook bị hack'],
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
    related: ['facebook-dinh-chi-180-ngay-khang-nghi', 'mat-quyen-quan-tri-fanpage-bm'],
  },
  {
    slug: 'mat-quyen-quan-tri-fanpage-bm',
    title: 'Mất quyền quản trị Fanpage, BM bị chuyển: phân biệt mất quyền, bị hack, bị Meta hạn chế',
    description: 'Mất quyền quản trị Fanpage hoặc Business Manager có ba nguyên nhân khác nhau và ba đường xử lý khác nhau. Cách kiểm tra hiện trạng, chuẩn bị hồ sơ sở hữu và gửi tranh chấp quyền qua kênh chính thức của Meta.',
    excerpt: 'Mất quyền Fanpage, bị hack chiếm BM và bị Meta hạn chế tài sản trông giống nhau nhưng xử lý hoàn toàn khác nhau. Xác định đúng loại sự cố trước khi gửi bất kỳ yêu cầu nào.',
    category: 'Fanpage & BM',
    readTime: '8 phút',
    image: '/card-crisis.png',
    keywords: ['mất quyền quản trị fanpage', 'lấy lại fanpage', 'mất quyền bm facebook'],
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
    related: ['facebook-bi-hack-doi-email-so-dien-thoai', 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok'],
  },
  {
    slug: 'bi-boc-phot-xuyen-tac-giu-bang-chung',
    title: 'Bị bóc phốt, xuyên tạc trên Facebook: giữ bằng chứng, lập vi bằng và khiếu nại thế nào?',
    description: 'Bị bóc phốt, xuyên tạc trên Facebook cần giữ bằng chứng trước khi phản ứng, báo cáo nền tảng, gửi yêu cầu gỡ bỏ và cân nhắc hướng pháp lý. Quy trình từng bước và lỗi cần tránh.',
    excerpt: 'Việc đầu tiên khi bị bóc phốt không phải là đăng bài đáp trả, mà là giữ bằng chứng. Bài đăng có thể bị xóa bất cứ lúc nào, và mọi con đường xử lý đều cần chứng cứ.',
    category: 'Bảo vệ danh tiếng',
    readTime: '8 phút',
    image: '/card-reputation.png',
    keywords: ['bị bóc phốt', 'gỡ bài bóc phốt', 'bị xuyên tạc trên facebook', 'bị bôi nhọ trên mạng xã hội'],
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
    title: 'Khóa Facebook 282, 956 là gì? Khác vô hiệu hóa vĩnh viễn thế nào?',
    description: 'Khóa 956 là khóa bảo mật tạm thời, 282 là đình chỉ 180 ngày chờ kháng nghị, vô hiệu hóa vĩnh viễn là trạng thái cuối. Cách nhận biết từng dạng và hướng xử lý đúng kênh chính thức.',
    excerpt: '282 và 956 là cách cộng đồng gọi tắt theo số đuôi đường dẫn kiểm tra của Meta. Nhận biết đúng dạng khóa giúp bạn không đi nhầm hướng xử lý.',
    category: 'Khôi phục tài khoản',
    readTime: '6 phút',
    image: '/card-facebook-disabled.png',
    keywords: ['khóa facebook 282', 'khóa facebook 956', 'checkpoint 282', 'két sắt tím 956'],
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
    title: 'Gỡ review xấu, đánh giá ảo cho doanh nghiệp: báo cáo đúng chính sách Google và Facebook',
    description: 'Doanh nghiệp không tự xóa được review xấu, nhưng có thể yêu cầu Google và Facebook gỡ đánh giá vi phạm chính sách như spam, giả mạo, xung đột lợi ích. Cách lưu bằng chứng, báo cáo và phản hồi giữ uy tín.',
    excerpt: 'Review 1 sao thật vì dịch vụ chưa tốt thì phải khắc phục và phản hồi. Review ảo, spam, đối thủ phá hoại thì báo cáo gỡ theo chính sách nền tảng, kèm bằng chứng.',
    category: 'Bảo vệ danh tiếng',
    readTime: '7 phút',
    image: '/card-reputation.png',
    keywords: ['gỡ review xấu', 'đánh giá ảo google maps', 'review 1 sao ảo', 'gỡ đánh giá xấu facebook'],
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
    title: 'Tài khoản giả mạo thương hiệu trên Facebook, TikTok: hồ sơ khiếu nại cần gì?',
    description: 'Tài khoản giả mạo thương hiệu trên Facebook, TikTok cần báo cáo mạo danh kèm bằng chứng sở hữu. Cách thu thập chứng cứ, chọn đúng loại khiếu nại và giấy tờ doanh nghiệp cần chuẩn bị.',
    excerpt: 'Báo cáo mạo danh xử lý tài khoản giả; khiếu nại nhãn hiệu và bản quyền xử lý logo, nội dung bị sao chép. Nhiều trường hợp cần gửi cả hai, kèm bằng chứng đã cố định trước.',
    category: 'Bảo vệ thương hiệu',
    readTime: '7 phút',
    image: '/card-crisis.png',
    keywords: ['tài khoản giả mạo thương hiệu', 'giả mạo fanpage', 'khiếu nại mạo danh tiktok', 'báo cáo tài khoản giả mạo facebook'],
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
    title: 'Khủng hoảng truyền thông doanh nghiệp: 24 giờ đầu làm gì, không làm gì?',
    description: '24 giờ đầu khủng hoảng truyền thông quyết định sự việc lắng xuống hay lan rộng. Quy trình xác minh sự thật, lập nhóm xử lý, thống nhất thông điệp, phản hồi đúng kênh và những điều tuyệt đối tránh.',
    excerpt: 'Im lặng quá lâu, phát ngôn khi chưa xác minh và mỗi người nói một kiểu là ba lỗi làm khủng hoảng lan rộng. Quy trình 24 giờ đầu gói trong năm việc không được bỏ.',
    category: 'Khủng hoảng truyền thông',
    readTime: '8 phút',
    image: '/card-crisis.png',
    keywords: ['khủng hoảng truyền thông', 'xử lý khủng hoảng truyền thông', 'khủng hoảng truyền thông doanh nghiệp'],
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
];

export const legacyPosts: BlogPost[] = [
  {
    slug: 'khoi-phuc-tai-khoan-facebook-bi-khoa',
    title: 'Facebook bị vô hiệu hóa, đình chỉ 180 ngày: cách kháng nghị đúng kênh',
    description: 'Hướng dẫn xử lý tài khoản Facebook bị khóa, bị hack hoặc mất quyền truy cập bằng quy trình chuẩn và bằng chứng hợp lệ.',
    excerpt: 'Hướng dẫn bước cốt lõi để khôi phục tài khoản Facebook khi bị khóa, bị chiếm quyền hoặc mất quyền truy cập.',
    category: 'Khôi phục tài khoản',
    readTime: '7 phút',
    image: '/card-facebook-disabled.png',
    keywords: ['facebook bị vô hiệu hóa', 'khôi phục tài khoản facebook'],
    intro: ['Tài khoản Facebook bị khóa đột ngột, bị hack hoặc mất quyền truy cập khiến bạn không thể đăng nhập và liên lạc với khách hàng. Bài này tóm tắt quy trình cốt lõi; trường hợp đình chỉ 180 ngày, hãy đọc bài chuyên sâu về kháng nghị trong hạn.'],
    sections: [
      { heading: 'Quy trình cốt lõi', bullets: ['Xác minh danh tính và thu thập bằng chứng: email, số điện thoại liên kết, giấy tờ tùy thân, ảnh màn hình lỗi đăng nhập.', 'Soạn hồ sơ khôi phục đúng nguyên nhân, bằng chứng và yêu cầu hỗ trợ qua kênh chính thức.', 'Theo dõi phản hồi, bổ sung thông tin khi nền tảng yêu cầu và chờ quyết định cuối cùng từ Meta.'] },
      { heading: 'Giới hạn thật', paragraphs: ['Quyết định cuối cùng thuộc về Meta, không đơn vị nào cam kết chắc chắn khôi phục được. Crisis Shield không bao giờ yêu cầu mật khẩu hay mã xác thực của bạn; chi phí hỗ trợ được báo riêng qua tin nhắn sau khi đánh giá tình trạng tài khoản.'] },
    ],
    related: ['facebook-dinh-chi-180-ngay-khang-nghi', 'khoa-facebook-282-956-la-gi'],
  },
  {
    slug: 'xu-ly-thong-tin-tieu-cuc-fb',
    title: 'Xử lý đánh giá ảo và thông tin sai lệch trên Fanpage doanh nghiệp',
    description: 'Cách phân loại đánh giá ảo, thông tin sai lệch trên Fanpage và chuẩn bị hồ sơ khiếu nại theo chính sách nền tảng.',
    excerpt: 'Phân loại đánh giá ảo, lưu bằng chứng và khiếu nại đúng chính sách để bảo vệ uy tín doanh nghiệp trên Facebook.',
    category: 'Bảo vệ danh tiếng',
    readTime: '5 phút',
    image: '/card-reputation.png',
    keywords: ['đánh giá ảo fanpage', 'thông tin sai lệch facebook'],
    intro: ['Đánh giá ảo và thông tin sai lệch trên Fanpage ảnh hưởng trực tiếp tới quyết định của khách hàng mới. Việc đầu tiên là phân loại đúng đâu là phản ánh thật, đâu là nội dung vi phạm chính sách nền tảng.'],
    sections: [
      { heading: 'Cách xử lý', bullets: ['Tập hợp bằng chứng: thời điểm đăng, tài khoản nghi vấn, nội dung sao chép hoặc sai sự thật.', 'Soạn hồ sơ khiếu nại dựa trên chính sách spam và hành vi không xác thực của Meta.', 'Gửi qua kênh chính thức, lưu mã báo cáo và theo dõi phản hồi.'] },
      { heading: 'Giới hạn thật', paragraphs: ['Quyết định gỡ thuộc về nền tảng theo chính sách và bằng chứng. Đánh giá thật từ khách hàng thật cần phản hồi và khắc phục, không gỡ bằng báo cáo. Chi phí hỗ trợ được báo riêng qua tin nhắn sau khi đánh giá.'] },
    ],
    related: ['go-review-xau-danh-gia-ao', 'bi-boc-phot-xuyen-tac-giu-bang-chung'],
  },
  {
    slug: 'bao-ve-thuong-hieu-tiktok',
    title: 'Bảo vệ thương hiệu bị giả mạo trên TikTok',
    description: 'Quy trình khiếu nại tài khoản giả mạo trên TikTok để bảo vệ thương hiệu cá nhân và doanh nghiệp.',
    excerpt: 'Quy trình khiếu nại và xử lý tài khoản giả mạo nhằm điều hướng khách hàng trái phép trên TikTok.',
    category: 'Bảo vệ thương hiệu',
    readTime: '8 phút',
    image: '/card-crisis.png',
    keywords: ['giả mạo tiktok', 'bảo vệ thương hiệu tiktok'],
    intro: ['Thương hiệu bị sao chép video, lập tài khoản giả mạo để điều hướng khách hàng là rủi ro ngày càng phổ biến trên TikTok. Cần cố định bằng chứng trước khi báo cáo.'],
    sections: [
      { heading: 'Quy trình khiếu nại', bullets: ['Tổng hợp bằng chứng sở hữu: video gốc, thời điểm đăng tải, giấy tờ doanh nghiệp và nhãn hiệu nếu có.', 'Báo cáo mạo danh và gửi khiếu nại sở hữu trí tuệ qua biểu mẫu chính thức của TikTok.', 'Cảnh báo khách hàng trên kênh chính thức và theo dõi tài khoản giả xuất hiện lại.'] },
      { heading: 'Giới hạn thật', paragraphs: ['Quyết định xử lý thuộc về TikTok theo chính sách mạo danh và sở hữu trí tuệ. Chi phí hỗ trợ được báo riêng qua tin nhắn sau khi đánh giá từng trường hợp.'] },
    ],
    related: ['tai-khoan-gia-mao-thuong-hieu-facebook-tiktok', 'mat-quyen-quan-tri-fanpage-bm'],
  },
  {
    slug: 'xu-ly-tin-don-google',
    title: 'Xử lý tin đồn thất thiệt trên kết quả tìm kiếm Google',
    description: 'Cách tiếp cận khi xử lý tin đồn sai sự thật và yêu cầu gỡ bỏ nội dung tiêu cực trên Google.',
    excerpt: 'Các bước xác minh căn cứ để yêu cầu gỡ bỏ bài viết sai sự thật ảnh hưởng uy tín trên Google.',
    category: 'Bảo vệ danh tiếng',
    readTime: '10 phút',
    image: '/card-reputation.png',
    keywords: ['tin đồn thất thiệt google', 'gỡ bài sai sự thật google'],
    intro: ['Bài viết sai sự thật hiển thị ngay trên kết quả tìm kiếm Google gây thiệt hại uy tín kéo dài. Cần đánh giá tính pháp lý và chứng cứ trước khi gửi yêu cầu gỡ bỏ.'],
    sections: [
      { heading: 'Cách tiếp cận', bullets: ['Xác định nội dung sai sự thật, mức độ xâm phạm danh dự, uy tín và chứng cứ liên quan.', 'Gửi yêu cầu gỡ bỏ tới đơn vị chủ quản và nền tảng theo chính sách hỗ trợ của Google.', 'Quản trị danh tiếng bằng nội dung chính thức, chính xác để khách hàng có nguồn đối chiếu.'] },
      { heading: 'Giới hạn thật', paragraphs: ['Google và đơn vị chủ quản quyết định theo chính sách và pháp luật liên quan; không ai cam kết chắc chắn gỡ được mọi kết quả tìm kiếm. Chi phí hỗ trợ được báo riêng qua tin nhắn sau khi đánh giá.'] },
    ],
    related: ['bi-boc-phot-xuyen-tac-giu-bang-chung', 'khung-hoang-truyen-thong-24-gio-dau'],
  },
  {
    slug: 'luat-an-ninh-mang',
    title: 'Luật An ninh mạng và khiếu nại nội dung tiêu cực',
    description: 'Hiểu rõ căn cứ pháp lý về an ninh mạng và cách khiếu nại nội dung tiêu cực trên môi trường số.',
    excerpt: 'Căn cứ pháp lý tại Việt Nam giúp cá nhân, tổ chức bảo vệ danh dự trên không gian mạng.',
    category: 'Pháp luật',
    readTime: '6 phút',
    image: '/card-reputation.png',
    keywords: ['luật an ninh mạng', 'khiếu nại nội dung tiêu cực'],
    intro: ['Bài viết cung cấp căn cứ pháp lý cơ bản tại Việt Nam giúp cá nhân và tổ chức hiểu quyền của mình khi bị công kích trên không gian mạng.'],
    sections: [
      { heading: 'Việc cần làm', bullets: ['Thu thập chứng cứ số: đường dẫn, thời điểm, tài khoản đăng và nội dung đầy đủ.', 'Cân nhắc lập vi bằng với nội dung quan trọng trước khi bị xóa.', 'Chọn hướng xử lý khớp mục tiêu: báo cáo nền tảng, yêu cầu gỡ bỏ, hành chính, dân sự hoặc hình sự khi đủ dấu hiệu.'] },
      { heading: 'Lưu ý', paragraphs: ['Thông tin trong bài là kiến thức chung, không thay tư vấn pháp lý cho vụ việc cụ thể. Chi phí hỗ trợ đánh giá hồ sơ được báo riêng qua tin nhắn.'] },
    ],
    related: ['bi-boc-phot-xuyen-tac-giu-bang-chung', 'khung-hoang-truyen-thong-24-gio-dau'],
  },
  {
    slug: 'social-monitoring',
    title: 'Giám sát truyền thông: phát hiện sớm để xử lý khủng hoảng trước khi lan rộng',
    description: 'Tại sao giám sát truyền thông là chìa khóa để phòng ngừa và xử lý khủng hoảng sớm.',
    excerpt: 'Phát hiện sớm là chìa khóa xử lý khủng hoảng truyền thông trước khi lan rộng.',
    category: 'Kiến thức',
    readTime: '7 phút',
    image: '/card-crisis.png',
    keywords: ['giám sát truyền thông', 'social monitoring'],
    intro: ['Phát hiện sớm là chìa khóa của xử lý khủng hoảng. Theo dõi nhắc tên thương hiệu giúp doanh nghiệp nắm dấu hiệu rủi ro từ khi còn nhỏ.'],
    sections: [
      { heading: 'Thiết lập tối thiểu', bullets: ['Theo dõi tên thương hiệu, sản phẩm, lãnh đạo và từ khóa nhạy cảm trên các nền tảng chính.', 'Phân loại mức độ: phản ánh thường, dấu hiệu lan truyền, khủng hoảng thật.', 'Có sẵn đầu mối xử lý và mẫu thông báo ban đầu cho tình huống chính.'] },
      { heading: 'Giới hạn thật', paragraphs: ['Giám sát giúp phát hiện sớm, không ngăn được mọi sự cố. Giá trị nằm ở tốc độ xác minh và phản hồi nhất quán khi sự việc xảy ra.'] },
    ],
    related: ['khung-hoang-truyen-thong-24-gio-dau', 'go-review-xau-danh-gia-ao'],
  },
  {
    slug: 'bao-ve-uy-tin-ca-nhan',
    title: 'Phòng ngừa khủng hoảng uy tín cá nhân trên môi trường số',
    description: 'Các bước phòng ngừa khủng hoảng uy tín cá nhân và bảo vệ danh tiếng trên mạng xã hội.',
    excerpt: 'Xây dựng lá chắn phòng thủ cho danh tiếng cá nhân trước các cuộc tấn công có chủ đích.',
    category: 'Thương hiệu',
    readTime: '9 phút',
    image: '/card-reputation.png',
    keywords: ['bảo vệ uy tín cá nhân', 'khủng hoảng uy tín'],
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
