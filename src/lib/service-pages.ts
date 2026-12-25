export type ServiceSituation = {
  caseName: string;
  signs: string;
  direction: string;
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceBlogLink = {
  slug: string;
  title: string;
  note: string;
};

export type ServicePricingRow = {
  item: string;
  price: string;
  note: string;
};

export type ServicePage = {
  pricing?: ServicePricingRow[];
  pricingNote?: string;
  images?: { src: string; alt: string; caption: string }[];
  publishedAt?: string;
  tags?: string[];
  slug: string;
  path: string;
  cardTitle: string;
  cardDescription: string;
  eyebrow: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  directAnswer: string[];
  situationsIntro: string;
  situations: ServiceSituation[];
  stepsIntro: string;
  steps: string[];
  documents: string[];
  mistakes: string[];
  faqs: ServiceFaq[];
  blogLinks: ServiceBlogLink[];
};

export const servicePages: ServicePage[] = [
  {
    slug: 'mo-khoa-facebook-vo-hieu-hoa',
    path: '/services/mo-khoa-facebook-vo-hieu-hoa',
    cardTitle: 'Mở khóa Facebook vô hiệu hóa / đình chỉ 180 ngày',
    cardDescription:
      'Tài khoản bị vô hiệu hóa hoặc đình chỉ 180 ngày: phân biệt đúng dạng khóa, chuẩn bị giấy tờ khớp và kháng nghị qua kênh chính thức của Meta.',
    eyebrow: 'Tài khoản Facebook bị vô hiệu hóa · đình chỉ 180 ngày',
    h1: 'Mở khóa Facebook vô hiệu hóa, đình chỉ 180 ngày',
    metaTitle: 'Mở khóa Facebook bị vô hiệu hóa, đình chỉ 180 ngày',
    metaDescription:
      'Facebook bị vô hiệu hóa hoặc đình chỉ 180 ngày còn kháng nghị được không? Phân biệt dạng khóa, giấy tờ cần chuẩn bị và cách kháng nghị qua kênh chính thức của Meta. Không hỏi mật khẩu, mã xác thực.',
    keywords: [
      'mở khóa facebook vô hiệu hóa',
      'facebook bị đình chỉ 180 ngày',
      'kháng nghị facebook bị vô hiệu hóa',
      'facebook bị khóa 180 ngày',
      'mở khóa tài khoản facebook bị đình chỉ',
    ],
    directAnswer: [
      'Nếu Facebook báo tài khoản bị đình chỉ 180 ngày hoặc bị vô hiệu hóa, việc đầu tiên không phải là gửi kháng nghị ngay bằng mọi giá, mà là xác định đúng dạng khóa: còn nút yêu cầu xem xét lại hay không, còn hạn kháng nghị hay không, và giấy tờ tùy thân có khớp tên, ngày sinh trên tài khoản hay không. Ba yếu tố đó quyết định hồ sơ có cơ hội thật hay không.',
      'Crisis Shield hỗ trợ bạn đọc đúng thông báo của Meta, chuẩn bị giấy tờ và nội dung kháng nghị nhất quán, rồi gửi qua kênh chính thức của Meta. Chúng tôi không bao giờ hỏi mật khẩu hay mã xác thực của bạn, và quyết định mở khóa cuối cùng luôn thuộc về Meta — không ai có thể cam kết chắc chắn thay Meta.',
    ],
    situationsIntro:
      'Cùng một câu “Facebook bị khóa” nhưng có ít nhất bốn tình huống khác nhau, mỗi tình huống một hướng xử lý. Gửi sai hướng là cách nhanh nhất để mất cơ hội còn lại.',
    situations: [
      {
        caseName: 'Đình chỉ 180 ngày, còn nút kháng nghị',
        signs: 'Đăng nhập thấy thông báo đình chỉ kèm thời hạn 180 ngày và nút yêu cầu xem xét lại / kháng nghị.',
        direction: 'Đây là trường hợp còn cơ hội rõ nhất. Cần kháng nghị trong hạn, một hồ sơ nhất quán, giấy tờ khớp thông tin tài khoản.',
      },
      {
        caseName: 'Bị vô hiệu hóa, còn biểu mẫu kháng nghị',
        signs: 'Đăng nhập báo “tài khoản của bạn đã bị vô hiệu hóa” nhưng vẫn có đường dẫn gửi yêu cầu xem xét hoặc biểu mẫu xác minh danh tính.',
        direction: 'Chuẩn bị giấy tờ và giải trình ngắn gọn, đúng sự thật; gửi qua biểu mẫu chính thức mà Meta hiển thị cho chính tài khoản đó.',
      },
      {
        caseName: 'Khóa xác minh danh tính (dạng 282, 956)',
        signs: 'Facebook yêu cầu xác minh danh tính, tải giấy tờ hoặc nhận diện, chưa kết luận vô hiệu hóa.',
        direction: 'Đây là khóa kiểm tra, khác vô hiệu hóa. Xử lý theo đúng bước xác minh Meta yêu cầu, tránh gửi giấy tờ mờ hoặc không khớp.',
      },
      {
        caseName: 'Đã kháng nghị bị từ chối hoặc quá hạn',
        signs: 'Meta đã trả lời giữ nguyên quyết định, hết thời hạn 180 ngày, hoặc thông báo vô hiệu hóa vĩnh viễn.',
        direction: 'Cơ hội hẹp hơn nhiều và phải nói thật với nhau từ đầu. Cần đánh giá lại toàn bộ lịch sử trước khi quyết định có nên gửi thêm hay dừng để tránh mất thêm chi phí.',
      },
    ],
    stepsIntro:
      'Quy trình dưới đây đi qua kênh chính thức của Meta. Không có “cổng nội bộ” hay đường tắt nào thay được bước xem xét của Meta.',
    steps: [
      'Chụp lại nguyên văn thông báo khóa, ngày xuất hiện và mọi nút/biểu mẫu Meta hiển thị. Đừng đăng nhập dồn dập nhiều thiết bị, nhiều mạng trong lúc chờ.',
      'Kiểm tra bạn còn giữ email và số điện thoại gắn với tài khoản hay không; đây là kênh Meta gửi kết quả và yêu cầu bổ sung.',
      'Đối chiếu tên, ngày sinh trên tài khoản với giấy tờ tùy thân. Nếu lệch do đổi tên, dùng tên gọi khác hoặc lỗi nhập liệu, cần chuẩn bị cách giải trình và giấy tờ chứng minh liên quan.',
      'Gửi kháng nghị qua đúng kênh chính thức Meta mở cho tài khoản: nút yêu cầu xem xét lại trong thông báo, biểu mẫu xác minh danh tính, hoặc Trung tâm trợ giúp của Facebook. Một hồ sơ rõ ràng, nhất quán tốt hơn nhiều hồ sơ gửi trùng.',
      'Theo dõi hộp thư hỗ trợ trong tài khoản (nếu còn truy cập được) và email gắn với tài khoản; chỉ bổ sung giấy tờ khi Meta yêu cầu, đúng loại giấy tờ được yêu cầu.',
      'Trong lúc chờ, bảo vệ các tài sản liên quan: Fanpage, BM, tài khoản quảng cáo mà tài khoản này đang giữ quyền — thêm người quản trị dự phòng nếu còn truy cập được qua tài khoản khác.',
    ],
    documents: [
      'Ảnh chụp nguyên văn thông báo đình chỉ / vô hiệu hóa, kèm ngày xuất hiện.',
      'Giấy tờ tùy thân có ảnh (CCCD hoặc hộ chiếu) rõ nét — chỉ tải lên biểu mẫu chính thức của Meta, không gửi cho người lạ qua tin nhắn.',
      'Email và số điện thoại gốc gắn với tài khoản, và xác nhận bạn còn nhận được thư/tin nhắn ở đó hay không.',
      'Đường dẫn trang cá nhân hoặc mã số tài khoản (UID) nếu bạn biết.',
      'Dòng thời gian ngắn: tài khoản dùng để làm gì, sự cố xảy ra khi nào, đã gửi kháng nghị lần nào chưa và Meta trả lời ra sao.',
      'Nếu tài khoản giữ Fanpage/BM của doanh nghiệp: thông tin doanh nghiệp liên quan để chứng minh vai trò quản trị khi cần.',
    ],
    mistakes: [
      'Gửi giấy tờ mờ, cắt mất góc, hoặc giấy tờ không khớp tên/ngày sinh mà không giải trình — hồ sơ bị loại ngay từ vòng kiểm tra.',
      'Dùng giấy tờ của người khác hoặc chỉnh sửa ảnh giấy tờ. Đây là hành vi có thể khiến tài khoản bị khóa vĩnh viễn.',
      'Gửi kháng nghị trùng lặp liên tục qua nhiều biểu mẫu, nhiều nội dung mâu thuẫn nhau.',
      'Đưa mật khẩu hoặc mã xác thực cho dịch vụ “mở khóa nhanh”. Chúng tôi không bao giờ hỏi hai thứ này; ai hỏi thì nên dừng lại.',
      'Để quá thời hạn 180 ngày mới bắt đầu xử lý, hoặc tạo tài khoản mới mạo danh để “kháng nghị hộ”.',
    ],
    faqs: [
      {
        question: 'Facebook đình chỉ 180 ngày nghĩa là gì, có phải chờ hết 180 ngày là tự mở?',
        answer:
          'Không. 180 ngày là thời hạn Meta cho bạn kháng nghị, không phải thời gian chờ tự mở khóa. Nếu hết hạn mà không kháng nghị, hoặc kháng nghị bị từ chối, tài khoản có thể bị vô hiệu hóa vĩnh viễn. Vì vậy cần xử lý trong hạn, nhưng xử lý đúng hồ sơ quan trọng hơn gửi vội.',
      },
      {
        question: 'Giấy tờ của tôi không khớp tên trên Facebook thì còn kháng nghị được không?',
        answer:
          'Còn tùy mức độ lệch và giấy tờ chứng minh được mối liên hệ. Tên gọi thường ngày khác tên trên giấy tờ là tình huống gặp nhiều; điều quan trọng là giải trình nhất quán và không dùng giấy tờ của người khác. Chúng tôi sẽ đánh giá cụ thể trước khi bạn gửi, để tránh một lần gửi sai làm hẹp cơ hội còn lại.',
      },
      {
        question: 'Bao lâu thì Meta trả lời kháng nghị?',
        answer:
          'Thời gian do Meta quyết định và thay đổi theo từng trường hợp; chúng tôi không cam kết một mốc thời gian cụ thể thay Meta. Việc của chúng ta là gửi hồ sơ đúng ngay từ đầu và theo dõi đúng kênh để không bỏ lỡ yêu cầu bổ sung.',
      },
      {
        question: 'Tôi có phải đưa mật khẩu hoặc mã xác thực không?',
        answer:
          'Không bao giờ. Kháng nghị qua kênh chính thức không cần bạn đưa mật khẩu hay mã xác thực cho bất kỳ ai. Nếu một bên yêu cầu hai thứ này, đó là dấu hiệu rủi ro mất tài khoản thêm lần nữa.',
      },
      {
        question: 'Chi phí mở khóa là bao nhiêu?',
        answer:
          'Giá được báo riêng qua tin nhắn sau khi đánh giá tình trạng tài khoản, dạng khóa, hạn kháng nghị và giấy tờ bạn có. Chúng tôi không báo một giá chung cho mọi trường hợp vì cơ hội và khối lượng hồ sơ mỗi ca khác nhau, và không cam kết kết quả thay Meta.',
      },
    ],
    blogLinks: [
      {
        slug: 'khoi-phuc-tai-khoan-facebook-bi-khoa',
        title: 'Cách lấy lại tài khoản Facebook bị khóa 180 ngày',
        note: 'Bài trụ cột: toàn cảnh kháng nghị đình chỉ 180 ngày, giấy tờ và các mốc cần giữ.',
      },
      {
        slug: 'facebook-dinh-chi-180-ngay-khang-nghi',
        title: 'Facebook bị đình chỉ 180 ngày: còn kịp kháng nghị không, giấy tờ cần khớp gì?',
        note: 'Đọc trước nếu thông báo của bạn ghi rõ thời hạn 180 ngày. Trang dịch vụ riêng cho dạng này: /services/facebook-dinh-chi-180-ngay.',
      },
      {
        slug: 'khoa-facebook-282-956-la-gi',
        title: 'Khóa Facebook 282, 956 là gì? Khác vô hiệu hóa vĩnh viễn thế nào?',
        note: 'Phân biệt khóa xác minh danh tính với vô hiệu hóa.',
      },
    ],
  },
  {
    slug: 'khoi-phuc-facebook-bi-hack',
    path: '/services/khoi-phuc-facebook-bi-hack',
    cardTitle: 'Khôi phục Facebook bị hack đổi email / số điện thoại',
    cardDescription:
      'Bị hack đổi email, số điện thoại, bật xác thực hai yếu tố lạ: xử lý giờ đầu tiên qua kênh chính thức, giành lại quyền kiểm soát và chặn thiệt hại lan sang Fanpage, BM.',
    eyebrow: 'Facebook bị hack · bị đổi email, số điện thoại',
    h1: 'Khôi phục Facebook bị hack đổi email, số điện thoại',
    metaTitle: 'Khôi phục Facebook bị hack đổi email, số điện thoại',
    metaDescription:
      'Facebook bị hack, bị đổi email và số điện thoại, mất quyền đăng nhập: các bước giành lại tài khoản qua kênh chính thức của Meta, giấy tờ cần chuẩn bị và lỗi cần tránh. Không hỏi mật khẩu, mã xác thực.',
    keywords: [
      'khôi phục facebook bị hack',
      'facebook bị hack đổi email',
      'facebook bị hack đổi số điện thoại',
      'lấy lại facebook bị hack',
      'facebook bị chiếm đoạt tài khoản',
    ],
    directAnswer: [
      'Khi Facebook bị hack và kẻ tấn công đã đổi email, số điện thoại, yếu tố quyết định là thời gian và dấu vết còn lại: bạn còn đăng nhập được ở thiết bị nào không, email cũ còn nhận thông báo bảo mật của Meta không, và kẻ tấn công đã kịp bật xác thực hai yếu tố hay chiếm Fanpage, BM chưa.',
      'Crisis Shield hỗ trợ bạn đi đúng trình tự qua kênh chính thức của Meta — khóa các phiên đăng nhập lạ, giành lại thông tin liên hệ, bảo vệ tài sản liên quan — thay vì thử đăng nhập loạn xạ làm mất dấu vết. Chúng tôi không bao giờ hỏi mật khẩu hay mã xác thực; quyết định khôi phục cuối cùng thuộc về Meta.',
    ],
    situationsIntro:
      'Bốn tình huống dưới đây cần bốn thứ tự xử lý khác nhau. Xác định đúng tình huống của bạn trước khi bấm bất kỳ nút nào.',
    situations: [
      {
        caseName: 'Còn đăng nhập được ở một thiết bị',
        signs: 'Điện thoại hoặc máy tính cũ vẫn vào được tài khoản, nhưng thấy email/số điện thoại lạ hoặc phiên đăng nhập không phải của mình.',
        direction: 'Ưu tiên số một: đổi mật khẩu, đăng xuất mọi phiên, gỡ thông tin liên hệ lạ và bật xác thực hai yếu tố bằng ứng dụng của chính bạn.',
      },
      {
        caseName: 'Bị đổi email/số điện thoại, email cũ còn nhận thông báo',
        signs: 'Không đăng nhập được nữa, nhưng email gốc vẫn nhận thư thông báo thay đổi thông tin từ Meta.',
        direction: 'Thư thông báo bảo mật của Meta thường có đường dẫn để báo “đây không phải tôi” và bảo vệ tài khoản. Đừng xóa các thư này; chúng là dấu vết quan trọng.',
      },
      {
        caseName: 'Mất toàn bộ quyền truy cập, bị bật xác thực hai yếu tố lạ',
        signs: 'Không còn email, số điện thoại, thiết bị nào vào được; đăng nhập yêu cầu mã từ ứng dụng bạn không sở hữu.',
        direction: 'Phải đi qua quy trình xác minh danh tính của Meta bằng giấy tờ khớp thông tin tài khoản. Cơ hội phụ thuộc vào giấy tờ và lịch sử tài khoản, cần đánh giá thật trước khi làm.',
      },
      {
        caseName: 'Hack kèm chiếm Fanpage, BM hoặc chạy quảng cáo lạ',
        signs: 'Fanpage đổi tên, bị gỡ quyền quản trị, tài khoản quảng cáo phát sinh chi tiêu không phải của bạn.',
        direction: 'Xử lý song song: giành lại tài khoản cá nhân, bảo vệ Fanpage/BM và liên hệ ngân hàng về giao dịch thẻ lạ. Đừng chờ lấy lại nick xong mới xử lý tiền quảng cáo.',
      },
    ],
    stepsIntro:
      'Trình tự này dùng kênh chính thức của Meta, bắt đầu từ trang hỗ trợ tài khoản bị xâm nhập và Trung tâm trợ giúp của Facebook.',
    steps: [
      'Vào kênh chính thức dành cho tài khoản bị xâm nhập của Meta (trang “tài khoản bị hack” trong Trung tâm trợ giúp Facebook) từ thiết bị và mạng bạn từng đăng nhập trước đây nếu còn.',
      'Kiểm tra email gốc: tìm thư thông báo thay đổi email, số điện thoại hoặc mật khẩu từ Meta. Nếu thư có tùy chọn báo không phải bạn thực hiện, hãy dùng chính đường dẫn trong thư đó.',
      'Nếu còn vào được tài khoản: đổi mật khẩu ngay, đăng xuất khỏi mọi thiết bị, gỡ email/số điện thoại lạ, kiểm tra ứng dụng và phiên đăng nhập đã cấp quyền.',
      'Bật xác thực hai yếu tố bằng ứng dụng xác thực trên điện thoại của bạn và lưu mã dự phòng ở nơi an toàn, không chụp gửi cho ai.',
      'Rà soát Fanpage, BM, tài khoản quảng cáo và phương thức thanh toán gắn với tài khoản; gỡ người lạ khỏi vai trò quản trị và liên hệ ngân hàng nếu có giao dịch thẻ không phải của bạn.',
      'Nếu mất toàn bộ quyền truy cập: chuẩn bị giấy tờ tùy thân khớp thông tin tài khoản và gửi xác minh qua biểu mẫu chính thức Meta hiển thị, kèm dòng thời gian sự cố rõ ràng.',
    ],
    documents: [
      'Email và số điện thoại gốc từng gắn với tài khoản, và bạn còn dùng được chúng hay không.',
      'Ảnh chụp hoặc giữ nguyên các thư thông báo bảo mật của Meta về thay đổi email, số điện thoại, mật khẩu.',
      'Thiết bị và mạng wifi bạn thường đăng nhập trước khi bị hack (Meta có thể dùng dấu hiệu này khi xác minh).',
      'Giấy tờ tùy thân khớp tên, ngày sinh trên tài khoản — chỉ tải lên biểu mẫu chính thức của Meta.',
      'Đường dẫn trang cá nhân, Fanpage, BM liên quan và thời điểm phát hiện bị hack.',
      'Sao kê hoặc thông báo giao dịch quảng cáo lạ nếu thẻ của bạn bị trừ tiền.',
    ],
    mistakes: [
      'Bấm vào đường dẫn “hỗ trợ mở khóa” gửi qua tin nhắn, bình luận hoặc trang giả mạo giao diện Meta — đây là cách nhiều người mất tài khoản lần hai.',
      'Đưa mã xác thực cho bất kỳ ai tự xưng là nhân viên hỗ trợ. Meta không hỏi mã của bạn qua tin nhắn, và chúng tôi cũng không bao giờ hỏi.',
      'Chờ đợi nhiều ngày mới xử lý, để kẻ tấn công kịp đổi hết thông tin, gỡ quyền Fanpage/BM và xóa dấu vết.',
      'Xóa email thông báo bảo mật của Meta hoặc dọn hộp thư trước khi ghi lại các thay đổi.',
      'Tạo tài khoản mới nhắn tin thương lượng, mua lại tài khoản từ kẻ tấn công — vừa rủi ro tiền bạc vừa không có gì bảo đảm.',
    ],
    faqs: [
      {
        question: 'Bị đổi cả email lẫn số điện thoại rồi còn lấy lại được không?',
        answer:
          'Còn cơ hội nếu bạn còn dấu vết sở hữu: email gốc nhận thông báo bảo mật, thiết bị từng đăng nhập, hoặc giấy tờ khớp thông tin tài khoản để xác minh danh tính với Meta. Mức độ khó tăng theo thời gian kẻ tấn công kiểm soát tài khoản, nên xử lý sớm quan trọng hơn xử lý cầu kỳ.',
      },
      {
        question: 'Kẻ hack đã bật xác thực hai yếu tố thì sao?',
        answer:
          'Khi đó đường đăng nhập thông thường gần như bị chặn, và phải đi qua quy trình xác minh danh tính của Meta. Kết quả phụ thuộc vào giấy tờ và lịch sử tài khoản; chúng tôi sẽ nói rõ cơ hội thật sau khi đánh giá, thay vì hứa chắc chắn.',
      },
      {
        question: 'Lấy lại được tài khoản cá nhân thì Fanpage, BM có tự quay về không?',
        answer:
          'Không tự động. Nếu kẻ tấn công đã gỡ quyền của bạn khỏi Fanpage hoặc chuyển quyền sở hữu BM, đó là các hồ sơ riêng cần xử lý song song bằng bằng chứng sở hữu doanh nghiệp và vai trò quản trị trước đây.',
      },
      {
        question: 'Tôi có phải đưa mật khẩu cũ hoặc mã xác thực cho bên hỗ trợ không?',
        answer:
          'Không. Mọi bước khôi phục chính thức đều do bạn tự nhập thông tin trên trang của Meta. Chúng tôi hướng dẫn trình tự và chuẩn bị hồ sơ, không bao giờ hỏi mật khẩu hay mã xác thực của bạn.',
      },
      {
        question: 'Chi phí khôi phục tính thế nào?',
        answer:
          'Giá được báo riêng qua tin nhắn sau khi đánh giá bạn còn giữ được dấu vết sở hữu nào, tài khoản có kéo theo Fanpage/BM hay chi tiêu quảng cáo lạ không. Không có một giá chung cho mọi ca bị hack.',
      },
    ],
    blogLinks: [
      {
        slug: 'facebook-bi-hack-doi-email-so-dien-thoai',
        title: 'Facebook bị hack đổi email, số điện thoại: làm ngay trong giờ đầu tiên',
        note: 'Trình tự xử lý trong giờ đầu tiên sau khi phát hiện bị hack.',
      },
      {
        slug: 'mat-quyen-quan-tri-fanpage-bm',
        title: 'Mất quyền quản trị Fanpage, BM bị chuyển: phân biệt mất quyền, bị hack, bị Meta hạn chế',
        note: 'Đọc thêm nếu vụ hack đã lan sang Fanpage hoặc BM.',
      },
    ],
  },
  {
    slug: 'mat-quyen-quan-tri-fanpage',
    path: '/services/mat-quyen-quan-tri-fanpage',
    cardTitle: 'Mất quyền quản trị Fanpage',
    cardDescription:
      'Bị gỡ khỏi vai trò admin Fanpage, admin duy nhất mất tài khoản, nhân viên cũ giữ quyền: phân biệt tình huống và chuẩn bị hồ sơ chứng minh sở hữu gửi Meta.',
    eyebrow: 'Fanpage · quyền quản trị · quyền admin',
    h1: 'Mất quyền quản trị Fanpage: khôi phục quyền admin',
    metaTitle: 'Mất quyền quản trị Fanpage, khôi phục quyền admin Facebook',
    metaDescription:
      'Mất quyền quản trị Fanpage, bị gỡ khỏi admin, nhân viên cũ giữ quyền: cách phân biệt tình huống, bằng chứng sở hữu cần chuẩn bị và kênh khiếu nại chính thức của Meta. Không hỏi mật khẩu, mã xác thực.',
    keywords: [
      'mất quyền quản trị fanpage',
      'khôi phục quyền admin fanpage',
      'bị gỡ quyền quản trị fanpage',
      'mất quyền admin fanpage facebook',
      'lấy lại quyền quản trị fanpage',
    ],
    directAnswer: [
      'Mất quyền quản trị Fanpage có ba nguyên nhân chính: bị người có quyền cao hơn gỡ khỏi vai trò, tài khoản cá nhân giữ quyền admin bị khóa hoặc bị hack, hoặc Fanpage thuộc về một BM mà bạn không còn quyền trong đó. Mỗi nguyên nhân một hồ sơ khác nhau, và Meta chỉ xem xét khi bằng chứng sở hữu đủ rõ.',
      'Crisis Shield hỗ trợ bạn xác định Fanpage đang nằm ở đâu trong hệ thống quyền của Meta, ai còn giữ quyền cao nhất, và chuẩn bị hồ sơ chứng minh sở hữu doanh nghiệp, thương hiệu để gửi qua kênh hỗ trợ chính thức. Chúng tôi không bao giờ hỏi mật khẩu hay mã xác thực; quyết định cấp lại quyền cuối cùng thuộc về Meta.',
    ],
    situationsIntro:
      'Trước khi gửi bất kỳ yêu cầu nào, cần trả lời được: Fanpage thuộc BM nào, ai là người có quyền cao nhất hiện tại, và bạn mất quyền từ khi nào.',
    situations: [
      {
        caseName: 'Bị gỡ khỏi vai trò quản trị, Page vẫn hoạt động',
        signs: 'Fanpage vẫn đăng bài, chạy quảng cáo bình thường nhưng tài khoản của bạn không còn thấy mục quản trị.',
        direction: 'Kiểm tra ai còn quyền quản trị cao nhất. Nếu còn admin thân tín, khôi phục qua người đó là đường ngắn nhất; nếu không, cần hồ sơ chứng minh sở hữu gửi Meta.',
      },
      {
        caseName: 'Admin duy nhất bị khóa hoặc bị hack tài khoản cá nhân',
        signs: 'Người giữ quyền duy nhất không đăng nhập được Facebook, Fanpage thành “vô chủ” về mặt quản trị.',
        direction: 'Xử lý song song hai việc: khôi phục tài khoản cá nhân và chuẩn bị hồ sơ sở hữu Fanpage, vì chỉ chờ một phía thường không đủ.',
      },
      {
        caseName: 'Nhân viên cũ hoặc đối tác giữ quyền, không bàn giao',
        signs: 'Người đã nghỉ việc vẫn là admin, từ chối gỡ quyền hoặc dùng Fanpage cho mục đích khác.',
        direction: 'Đây là tranh chấp sở hữu. Cần bằng chứng doanh nghiệp, thương hiệu, hợp đồng và lịch sử quản trị để Meta có căn cứ xem xét; đồng thời rà soát BM và tài khoản quảng cáo liên quan.',
      },
      {
        caseName: 'Fanpage bị chiếm, đổi tên và thông tin',
        signs: 'Tên Page, ảnh đại diện, thông tin liên hệ bị thay đổi, nội dung lạ xuất hiện.',
        direction: 'Vừa là mất quyền vừa là xâm nhập. Cần giữ bằng chứng trước/sau, bảo vệ tài khoản cá nhân còn lại và gửi hồ sơ theo hướng tài khoản bị xâm nhập kèm chứng minh sở hữu.',
      },
    ],
    stepsIntro:
      'Các bước dưới đây đi qua Meta Business Suite và kênh hỗ trợ doanh nghiệp chính thức của Meta.',
    steps: [
      'Xác định cấu trúc quyền hiện tại: Fanpage thuộc BM nào, tài khoản cá nhân nào còn vai trò quản trị, quyền của bạn bị mất từ thời điểm nào.',
      'Nếu còn admin thân tín giữ quyền cao nhất, yêu cầu người đó cấp lại quyền cho tài khoản cá nhân chính thức của bạn và gỡ các tài khoản lạ.',
      'Giữ bằng chứng ngay: ảnh chụp vai trò quản trị trước đây, lịch sử đăng bài, hóa đơn quảng cáo, thư từ với Meta về Fanpage.',
      'Chuẩn bị hồ sơ sở hữu: giấy phép kinh doanh, giấy tờ thương hiệu, email theo tên miền doanh nghiệp, tài liệu chứng minh Fanpage là kênh chính thức của doanh nghiệp.',
      'Gửi yêu cầu qua kênh hỗ trợ doanh nghiệp chính thức của Meta (Trung tâm trợ giúp doanh nghiệp / hỗ trợ trong Meta Business Suite) kèm hồ sơ sở hữu và dòng thời gian sự cố.',
      'Sau khi lấy lại quyền: đặt tối thiểu hai người quản trị tin cậy, rà soát BM, tài khoản quảng cáo, phương thức thanh toán và bật xác thực hai yếu tố cho mọi tài khoản quản trị.',
    ],
    documents: [
      'Đường dẫn Fanpage và mã số Page nếu biết; thời điểm phát hiện mất quyền.',
      'Ảnh chụp bằng chứng bạn từng là quản trị viên: màn hình vai trò, lịch sử hoạt động, email thông báo của Meta.',
      'Giấy phép kinh doanh hoặc giấy tờ pháp lý của doanh nghiệp sở hữu Fanpage.',
      'Giấy chứng nhận đăng ký nhãn hiệu hoặc tài liệu thương hiệu trùng tên Fanpage nếu có.',
      'Hóa đơn, sao kê quảng cáo Meta từng thanh toán cho Fanpage; email doanh nghiệp theo tên miền riêng.',
      'Thông tin các tài khoản từng giữ quyền quản trị và quan hệ của họ với doanh nghiệp (nhân viên, đối tác, agency).',
    ],
    mistakes: [
      'Để Fanpage chỉ có một admin duy nhất trong thời gian dài — một sự cố tài khoản cá nhân là mất luôn kênh bán hàng.',
      'Mua bán, thuê “quyền admin” từ người lạ hoặc đưa mật khẩu tài khoản cá nhân cho bên thứ ba giữ hộ.',
      'Báo cáo hàng loạt chính Fanpage của mình với hy vọng Meta “trả lại”, khiến Page bị hạn chế hoặc gỡ bỏ.',
      'Xóa tin nhắn, email, hóa đơn cũ liên quan đến Fanpage trước khi lập hồ sơ — đó chính là bằng chứng sở hữu.',
      'Chỉ tập trung vào Fanpage mà quên BM và tài khoản quảng cáo: lấy lại Page nhưng BM vẫn nằm trong tay người khác thì rủi ro vẫn còn nguyên.',
    ],
    faqs: [
      {
        question: 'Không còn admin nào thân tín thì Meta có cấp lại quyền cho tôi không?',
        answer:
          'Meta xem xét dựa trên bằng chứng sở hữu doanh nghiệp, thương hiệu và lịch sử quản trị, không dựa trên lời khẳng định. Hồ sơ càng khớp giữa giấy tờ pháp lý, tên Fanpage, email doanh nghiệp và lịch sử quảng cáo thì cơ hội càng rõ; nhưng quyết định cuối cùng vẫn thuộc về Meta.',
      },
      {
        question: 'Fanpage do nhân viên cũ tạo bằng tài khoản cá nhân của họ thì sao?',
        answer:
          'Đây là tình huống khó và gặp nhiều. Cần chứng minh Fanpage là tài sản của doanh nghiệp: thương hiệu, nội dung, ngân sách quảng cáo, kênh chính thức công bố trên website. Chúng tôi sẽ đánh giá hồ sơ thật của bạn trước khi gửi để tránh gửi một yêu cầu yếu làm mất cơ hội.',
      },
      {
        question: 'Mất quyền Fanpage có liên quan gì đến BM không?',
        answer:
          'Rất liên quan. Nhiều Fanpage thuộc quyền sở hữu của một BM; nếu bạn mất quyền trong BM đó, chỉ xin lại vai trò trên Page thường không đủ. Vì vậy bước đầu tiên luôn là xác định Page thuộc BM nào và ai giữ quyền cao nhất trong BM.',
      },
      {
        question: 'Tôi có phải đưa mật khẩu tài khoản cá nhân không?',
        answer:
          'Không bao giờ. Việc cấp lại quyền và gửi hồ sơ đều thực hiện trên tài khoản của chính bạn qua kênh chính thức của Meta. Chúng tôi không hỏi mật khẩu hay mã xác thực trong bất kỳ bước nào.',
      },
      {
        question: 'Chi phí xử lý mất quyền Fanpage là bao nhiêu?',
        answer:
          'Giá được báo riêng qua tin nhắn sau khi đánh giá cấu trúc quyền hiện tại, bằng chứng sở hữu bạn có và Fanpage có kéo theo BM, tài khoản quảng cáo hay tranh chấp nhân sự cũ không.',
      },
    ],
    blogLinks: [
      {
        slug: 'mat-quyen-quan-tri-fanpage-bm',
        title: 'Mất quyền quản trị Fanpage, BM bị chuyển: phân biệt mất quyền, bị hack, bị Meta hạn chế',
        note: 'Phân biệt ba nguyên nhân mất quyền thường bị nhầm với nhau.',
      },
      {
        slug: 'tai-khoan-gia-mao-thuong-hieu-facebook-tiktok',
        title: 'Tài khoản giả mạo thương hiệu trên Facebook, TikTok: hồ sơ khiếu nại cần gì?',
        note: 'Đọc thêm nếu Fanpage bị chiếm kèm giả mạo thương hiệu.',
      },
    ],
  },
  {
    slug: 'mat-quyen-bm-tai-khoan-quang-cao',
    path: '/services/mat-quyen-bm-tai-khoan-quang-cao',
    cardTitle: 'Mất quyền BM / tài khoản quảng cáo',
    cardDescription:
      'Bị gỡ khỏi Business Manager, BM bị chuyển quyền sở hữu, tài khoản quảng cáo bị hạn chế: phân biệt mất quyền với bị Meta hạn chế và chuẩn bị hồ sơ doanh nghiệp.',
    eyebrow: 'Business Manager · tài khoản quảng cáo · Meta Ads',
    h1: 'Mất quyền BM, tài khoản quảng cáo Facebook',
    metaTitle: 'Mất quyền BM, tài khoản quảng cáo Facebook: cách xử lý',
    metaDescription:
      'Mất quyền Business Manager (BM), bị gỡ khỏi BM, tài khoản quảng cáo bị hạn chế hoặc vô hiệu hóa: phân biệt tình huống, hồ sơ doanh nghiệp cần chuẩn bị và kênh hỗ trợ chính thức của Meta.',
    keywords: [
      'mất quyền bm',
      'mất quyền business manager',
      'bị gỡ khỏi bm facebook',
      'tài khoản quảng cáo bị vô hiệu hóa',
      'khôi phục quyền bm tài khoản quảng cáo',
    ],
    directAnswer: [
      '“Mất BM” thực ra gồm hai vấn đề khác nhau: mất quyền truy cập vào Business Manager (bị gỡ khỏi BM, BM bị chuyển quyền sở hữu) và tài khoản quảng cáo bị Meta hạn chế hoặc vô hiệu hóa vì chính sách. Nhầm hai vấn đề này là lý do nhiều hồ sơ gửi sai kênh và bị từ chối.',
      'Crisis Shield hỗ trợ bạn xác định đúng vấn đề, kiểm tra ai đang giữ quyền cao nhất trong BM, và chuẩn bị hồ sơ doanh nghiệp để gửi qua kênh hỗ trợ doanh nghiệp chính thức của Meta. Chúng tôi không bao giờ hỏi mật khẩu hay mã xác thực; quyết định cấp lại quyền hoặc gỡ hạn chế cuối cùng thuộc về Meta.',
    ],
    situationsIntro:
      'Bốn tình huống dưới đây nhìn bề ngoài giống nhau — không vào được BM, không chạy được quảng cáo — nhưng hướng xử lý hoàn toàn khác nhau.',
    situations: [
      {
        caseName: 'Bị gỡ khỏi BM, BM vẫn thuộc doanh nghiệp',
        signs: 'Không còn thấy BM trong danh sách, nhưng Fanpage và tài khoản quảng cáo vẫn hoạt động, người khác trong công ty còn quyền.',
        direction: 'Đường ngắn nhất là admin còn lại trong BM cấp lại quyền cho bạn. Đồng thời rà soát vì sao bị gỡ và ai đã thực hiện.',
      },
      {
        caseName: 'BM bị chuyển quyền sở hữu cho người lạ hoặc nhân sự cũ',
        signs: 'Toàn bộ người của doanh nghiệp bị gỡ, Fanpage/tài khoản quảng cáo nằm trong BM không còn kiểm soát được.',
        direction: 'Cần hồ sơ chứng minh sở hữu doanh nghiệp, thương hiệu, lịch sử thanh toán quảng cáo để gửi Meta xem xét; song song bảo vệ thẻ thanh toán và các tài sản còn lại.',
      },
      {
        caseName: 'Tài khoản quảng cáo bị hạn chế / vô hiệu hóa vì chính sách',
        signs: 'Vẫn vào được BM nhưng tài khoản quảng cáo báo bị hạn chế, yêu cầu xác minh doanh nghiệp hoặc kháng nghị trong Chất lượng tài khoản.',
        direction: 'Đây không phải mất quyền mà là hạn chế chính sách. Xử lý qua mục Chất lượng tài khoản và xác minh doanh nghiệp theo đúng yêu cầu Meta hiển thị.',
      },
      {
        caseName: 'Phát sinh chi tiêu quảng cáo lạ, thẻ bị trừ tiền',
        signs: 'Quảng cáo lạ đang chạy, sao kê thẻ có giao dịch Meta không phải của doanh nghiệp.',
        direction: 'Ưu tiên chặn thiệt hại tiền trước: liên hệ ngân hàng về giao dịch lạ, gỡ phương thức thanh toán nếu còn quyền, rồi mới xử lý quyền BM.',
      },
    ],
    stepsIntro:
      'Trình tự này dùng Meta Business Suite, mục Chất lượng tài khoản và kênh hỗ trợ doanh nghiệp chính thức của Meta.',
    steps: [
      'Xác định đúng vấn đề: bạn bị gỡ khỏi BM, BM bị chuyển sở hữu, hay tài khoản quảng cáo bị hạn chế chính sách. Chụp lại thông báo nguyên văn trong Business Suite và Chất lượng tài khoản.',
      'Kiểm tra ai còn giữ quyền quản trị cao nhất trong BM. Nếu còn người của doanh nghiệp, khôi phục quyền qua người đó trước khi nghĩ đến hồ sơ tranh chấp.',
      'Nếu có chi tiêu lạ: liên hệ ngân hàng ngay về giao dịch thẻ, đồng thời ghi lại mã tài khoản quảng cáo, chiến dịch lạ và thời điểm phát sinh.',
      'Chuẩn bị hồ sơ doanh nghiệp: giấy phép kinh doanh, giấy tờ thương hiệu, email tên miền doanh nghiệp, hóa đơn quảng cáo Meta cũ, bằng chứng Fanpage/tài sản thuộc doanh nghiệp.',
      'Gửi yêu cầu qua kênh hỗ trợ doanh nghiệp chính thức của Meta, nêu rõ dòng thời gian: BM tạo khi nào, ai quản trị, mất quyền từ lúc nào, bằng chứng sở hữu kèm theo.',
      'Sau khi lấy lại quyền: đặt tối thiểu hai quản trị viên tin cậy, tách quyền theo vai trò, rà soát phương thức thanh toán, pixel và các tài sản trong BM, bật xác thực hai yếu tố cho mọi tài khoản quản trị.',
    ],
    documents: [
      'Mã số BM và mã số tài khoản quảng cáo nếu biết; ảnh chụp thông báo mất quyền hoặc hạn chế nguyên văn.',
      'Giấy phép kinh doanh và giấy tờ của người đại diện doanh nghiệp.',
      'Hóa đơn, sao kê thanh toán quảng cáo Meta trong quá khứ gắn với BM/tài khoản quảng cáo.',
      'Email doanh nghiệp theo tên miền riêng và bằng chứng website, Fanpage là kênh chính thức của doanh nghiệp.',
      'Danh sách người từng giữ quyền quản trị BM và quan hệ với doanh nghiệp; thời điểm phát hiện mất quyền.',
      'Sao kê giao dịch thẻ lạ nếu có chi tiêu quảng cáo không phải của doanh nghiệp.',
    ],
    mistakes: [
      'Nhầm mất quyền BM với tài khoản quảng cáo bị hạn chế chính sách, gửi hồ sơ sai kênh nhiều lần.',
      'Để một cá nhân duy nhất — thường là nhân viên hoặc agency — giữ quyền sở hữu BM của doanh nghiệp.',
      'Chia sẻ mật khẩu tài khoản cá nhân hoặc mã xác thực để “cấp quyền nhanh” cho người ngoài.',
      'Tạo BM mới, tài khoản quảng cáo mới chạy tiếp trong lúc BM cũ đang tranh chấp mà không đánh giá rủi ro liên đới chính sách.',
      'Quên xử lý phương thức thanh toán: lấy lại được BM nhưng thẻ vẫn gắn trong tài khoản quảng cáo lạ thì thiệt hại tiền vẫn tiếp diễn.',
    ],
    faqs: [
      {
        question: 'BM bị người khác giữ quyền sở hữu, Meta có chuyển lại cho doanh nghiệp không?',
        answer:
          'Meta xem xét dựa trên bằng chứng sở hữu: giấy tờ doanh nghiệp, thương hiệu, lịch sử thanh toán, tài sản trong BM. Không có cam kết chắc chắn; hồ sơ càng khớp và nhất quán thì cơ hội càng rõ. Chúng tôi đánh giá hồ sơ thật trước khi gửi và nói rõ điểm yếu nếu có.',
      },
      {
        question: 'Tài khoản quảng cáo bị vô hiệu hóa có phải là mất BM không?',
        answer:
          'Không. Bị vô hiệu hóa hoặc hạn chế quảng cáo là quyết định chính sách của Meta đối với tài khoản quảng cáo, xử lý qua Chất lượng tài khoản và xác minh doanh nghiệp. Mất quyền BM là vấn đề ai được truy cập và sở hữu BM. Hai việc có thể xảy ra cùng lúc nhưng phải xử lý đúng từng kênh.',
      },
      {
        question: 'Agency cũ giữ BM của công ty tôi thì làm thế nào?',
        answer:
          'Cần xem thỏa thuận ban đầu, ai tạo BM, tài sản và ngân sách thuộc về ai, cùng bằng chứng doanh nghiệp. Đây là tranh chấp sở hữu cần hồ sơ chặt chẽ; đồng thời doanh nghiệp nên rà soát toàn bộ tài sản số đang nằm ngoài quyền kiểm soát.',
      },
      {
        question: 'Tôi có phải đưa mật khẩu hay mã xác thực không?',
        answer:
          'Không bao giờ. Mọi thao tác cấp quyền, xác minh doanh nghiệp và gửi hồ sơ đều thực hiện trên tài khoản của chính bạn qua kênh chính thức của Meta. Chúng tôi không hỏi mật khẩu hay mã xác thực.',
      },
      {
        question: 'Chi phí xử lý mất quyền BM là bao nhiêu?',
        answer:
          'Giá được báo riêng qua tin nhắn sau khi đánh giá bạn mất quyền BM hay bị hạn chế quảng cáo, bằng chứng sở hữu doanh nghiệp hiện có và có chi tiêu lạ cần xử lý song song hay không.',
      },
    ],
    blogLinks: [
      {
        slug: 'mat-quyen-quan-tri-fanpage-bm',
        title: 'Mất quyền quản trị Fanpage, BM bị chuyển: phân biệt mất quyền, bị hack, bị Meta hạn chế',
        note: 'Phân biệt mất quyền, bị hack và bị Meta hạn chế.',
      },
      {
        slug: 'facebook-bi-hack-doi-email-so-dien-thoai',
        title: 'Facebook bị hack đổi email, số điện thoại: làm ngay trong giờ đầu tiên',
        note: 'Đọc thêm nếu mất BM bắt đầu từ tài khoản cá nhân bị hack.',
      },
    ],
  },
  {
    slug: 'defamation',
    path: '/services/defamation',
    cardTitle: 'Gỡ bài bóc phốt, bôi nhọ sai sự thật',
    cardDescription:
      'Bài bóc phốt, tin đồn xuyên tạc, review ảo, tài khoản giả mạo bôi nhọ: giữ bằng chứng đúng cách, khiếu nại đúng hạng mục chính sách của nền tảng.',
    eyebrow: 'Bóc phốt · bôi nhọ · tin đồn sai sự thật',
    h1: 'Gỡ bài bóc phốt, bôi nhọ sai sự thật trên mạng xã hội',
    metaTitle: 'Gỡ bài bóc phốt, bôi nhọ sai sự thật trên Facebook, mạng xã hội',
    metaDescription:
      'Bị bóc phốt, bôi nhọ, xuyên tạc trên Facebook và mạng xã hội: cách giữ bằng chứng, phân loại vi phạm chính sách, khiếu nại gỡ bài qua kênh chính thức của nền tảng. Không cam kết gỡ 100%, quyết định thuộc nền tảng.',
    keywords: [
      'gỡ bài bóc phốt',
      'gỡ bài bôi nhọ facebook',
      'khiếu nại bài viết xuyên tạc',
      'xử lý tin đồn sai sự thật',
      'gỡ review xấu đánh giá ảo',
    ],
    directAnswer: [
      'Muốn gỡ bài bóc phốt, bôi nhọ sai sự thật, điều quyết định không phải là báo cáo thật nhiều lần, mà là hai việc làm đúng ngay từ đầu: giữ bằng chứng đầy đủ trước khi nội dung bị sửa hoặc xóa, và khiếu nại đúng hạng mục vi phạm chính sách của nền tảng kèm bằng chứng đối chứng.',
      'Crisis Shield hỗ trợ bạn đánh giá nội dung thuộc dạng vi phạm nào, lập hồ sơ bằng chứng và gửi khiếu nại qua kênh chính thức của nền tảng. Cần nói thật: không phải nội dung tiêu cực nào cũng gỡ được, quyết định cuối cùng thuộc về nền tảng, và chúng tôi không bao giờ hỏi mật khẩu hay mã xác thực của bạn.',
    ],
    situationsIntro:
      'Mỗi dạng nội dung tiêu cực có một căn cứ khiếu nại khác nhau. Phân loại sai là lý do phổ biến nhất khiến báo cáo bị nền tảng từ chối.',
    situations: [
      {
        caseName: 'Bài bóc phốt sai sự thật trên Facebook, nhóm, Fanpage',
        signs: 'Bài viết nêu đích danh cá nhân/doanh nghiệp với thông tin bịa đặt, cắt ghép hoặc không có bằng chứng.',
        direction: 'Giữ nguyên link, ảnh chụp kèm thời gian; lập bảng đối chứng từng luận điểm sai với bằng chứng thật, khiếu nại theo hạng mục thông tin sai lệch / quấy rối phù hợp.',
      },
      {
        caseName: 'Review xấu, đánh giá ảo cho doanh nghiệp',
        signs: 'Đánh giá một sao hàng loạt, nội dung giống nhau, từ tài khoản không phải khách hàng thật.',
        direction: 'Báo cáo theo chính sách đánh giá của từng nền tảng (Google, Facebook), kèm dấu hiệu bất thường về thời gian, nội dung và tài khoản.',
      },
      {
        caseName: 'Tài khoản giả mạo thương hiệu để bôi nhọ, lừa khách',
        signs: 'Tài khoản/Fanpage dùng tên, logo, hình ảnh của doanh nghiệp để đăng nội dung sai lệch hoặc nhắn tin lừa đảo.',
        direction: 'Khiếu nại giả mạo danh tính/thương hiệu bằng giấy tờ thương hiệu và bằng chứng kênh chính thức; đồng thời cảnh báo khách hàng trên kênh thật.',
      },
      {
        caseName: 'Nội dung lan sang nhiều nền tảng và kết quả tìm kiếm',
        signs: 'Bài bóc phốt bị chụp lại đăng TikTok, YouTube, website khác; tìm tên doanh nghiệp trên Google thấy nội dung tiêu cực.',
        direction: 'Xử lý theo từng nền tảng với hồ sơ riêng, ưu tiên nơi lan truyền mạnh nhất; song song chuẩn bị phương án truyền thông phản hồi thận trọng trong 24 giờ đầu.',
      },
      {
        caseName: 'Thông tin đúng một phần nhưng cắt ghép gây hiểu lầm',
        signs: 'Nội dung dựa trên sự việc có thật nhưng bỏ ngữ cảnh, thêm suy diễn làm tổn hại uy tín.',
        direction: 'Đây là dạng khó nhất: nền tảng xét theo chính sách của họ, không phải mọi nội dung gây khó chịu đều vi phạm. Cần đánh giá thật phần nào khiếu nại được, phần nào nên phản hồi bằng thông tin chính xác.',
      },
    ],
    stepsIntro:
      'Trình tự này đi qua kênh báo cáo và khiếu nại chính thức của từng nền tảng, không dùng báo cáo bẩn hay công cụ giả mạo.',
    steps: [
      'Giữ bằng chứng trước khi làm bất cứ việc gì khác: đường dẫn bài viết, ảnh chụp màn hình thấy rõ nội dung, tên tài khoản, thời gian đăng; lưu cả bản chụp toàn trang nếu có thể.',
      'Phân loại vi phạm: thông tin sai sự thật, quấy rối/bắt nạt, xâm phạm quyền riêng tư, giả mạo danh tính/thương hiệu, hay vi phạm bản quyền hình ảnh. Mỗi loại một hạng mục báo cáo khác nhau.',
      'Lập hồ sơ đối chứng: từng luận điểm sai trong bài đặt cạnh bằng chứng thật (hóa đơn, hợp đồng, tin nhắn gốc, giấy tờ doanh nghiệp/thương hiệu).',
      'Gửi báo cáo/khiếu nại qua kênh chính thức của nền tảng, đúng hạng mục, đính kèm hồ sơ đối chứng ngắn gọn, rõ ràng.',
      'Theo dõi phản hồi; nếu bị từ chối, xem lý do nền tảng đưa ra để bổ sung bằng chứng hoặc kháng nghị đúng điểm còn thiếu, thay vì báo cáo lại y nguyên.',
      'Song song kiểm soát lan truyền: phản hồi chính thức thận trọng nếu cần, cảnh báo kênh giả mạo, và cân nhắc biện pháp pháp lý như lập vi bằng khi thiệt hại nghiêm trọng — phần này cần tư vấn pháp lý riêng, chúng tôi không thay thế cơ quan chức năng.',
    ],
    documents: [
      'Đường dẫn từng bài viết, video, đánh giá cần xử lý và ảnh chụp màn hình kèm thời gian xuất hiện.',
      'Bằng chứng đối chứng cho từng thông tin sai: tài liệu, hóa đơn, hợp đồng, tin nhắn gốc, hình ảnh gốc.',
      'Giấy phép kinh doanh, giấy tờ thương hiệu nếu nội dung liên quan đến doanh nghiệp hoặc giả mạo thương hiệu.',
      'Dòng thời gian lan truyền: bài xuất hiện khi nào, ở đâu, đã lan sang nền tảng nào.',
      'Ghi nhận thiệt hại cụ thể nếu có: khách hủy đơn, đối tác chất vấn, doanh thu bị ảnh hưởng — ghi đúng sự thật, không phóng đại.',
      'Các báo cáo đã gửi trước đây và phản hồi của nền tảng nếu bạn đã tự xử lý một phần.',
    ],
    mistakes: [
      'Vào bình luận đôi co, đe dọa người đăng — vừa làm bài viết lan mạnh hơn, vừa tạo thêm nội dung bất lợi cho chính mình.',
      'Thuê báo cáo hàng loạt sai hạng mục hoặc dùng tài khoản ảo report bẩn; nền tảng có thể khóa luôn tài khoản/Fanpage của bạn.',
      'Không giữ bằng chứng trước khi báo cáo: bài bị sửa hoặc xóa là mất căn cứ khiếu nại và cả căn cứ pháp lý về sau.',
      'Đăng bài đáp trả chứa thông tin riêng tư của người khác, biến mình từ người bị hại thành người vi phạm chính sách.',
      'Tin vào cam kết “gỡ 100% trong vài giờ” của dịch vụ lạ và đưa mật khẩu, mã xác thực cho họ. Chúng tôi không bao giờ hỏi hai thứ này.',
    ],
    faqs: [
      {
        question: 'Bài viết tiêu cực nhưng đúng sự thật thì có gỡ được không?',
        answer:
          'Thường là không, nếu nội dung không vi phạm chính sách của nền tảng. Nền tảng gỡ nội dung vì vi phạm chính sách của họ — sai sự thật, quấy rối, xâm phạm riêng tư, giả mạo — chứ không gỡ chỉ vì nội dung gây khó chịu. Với nội dung đúng sự thật, hướng phù hợp là phản hồi bằng thông tin chính xác và xử lý gốc rễ vấn đề.',
      },
      {
        question: 'Không biết người đăng là ai, tài khoản ẩn danh thì khiếu nại được không?',
        answer:
          'Được, vì khiếu nại gửi tới nền tảng về nội dung, không cần biết danh tính người đăng. Điều cần là bằng chứng nội dung vi phạm chính sách và bằng chứng đối chứng. Việc xác định danh tính để xử lý pháp lý là một hướng riêng, khó hơn và cần tư vấn pháp lý.',
      },
      {
        question: 'Bao lâu thì bài bóc phốt được gỡ?',
        answer:
          'Ca khẩn, căn cứ rõ thường xử lý trong 30 phút đến vài giờ; ca khó cần đối chứng, kháng nghị mất vài ngày. Thời gian cuối cùng do nền tảng quyết định. Hồ sơ đúng hạng mục, bằng chứng rõ ràng ngay từ đầu giúp tránh vòng từ chối — bổ sung kéo dài.',
      },
      {
        question: 'Tôi có phải đưa mật khẩu tài khoản để bên hỗ trợ báo cáo hộ không?',
        answer:
          'Không bao giờ. Báo cáo và khiếu nại thực hiện trên tài khoản của chính bạn hoặc qua biểu mẫu chính thức của nền tảng. Chúng tôi chuẩn bị hồ sơ và hướng dẫn trình tự, không hỏi mật khẩu hay mã xác thực.',
      },
      {
        question: 'Chi phí gỡ bài bóc phốt tính thế nào?',
        answer:
          'Giá công khai: kiểm tra ca miễn phí; gỡ bài Facebook hoặc TikTok 1.990.000–2.990.000đ/bài; gỡ video YouTube 2.490.000–3.490.000đ/video; gỡ kết quả tìm kiếm Google chứa thông tin cá nhân 1.490.000đ/link. Cọc 50% khi nhận ca, không gỡ được trong 30 ngày hoàn cọc 100%. Mức cụ thể trong khung giá phụ thuộc dạng vi phạm và hồ sơ bằng chứng, được chốt rõ trước khi nhận ca.',
      },
    ],
    pricing: [
      { item: 'Kiểm tra và phân loại ca', price: 'Miễn phí', note: 'Gửi link bài viết qua Zalo 0877 852 153, chúng tôi phân loại gỡ được hay không, đi đường nào, trước khi bạn quyết định.' },
      { item: 'Gỡ bài Facebook', price: '1.990.000–2.990.000đ/bài', note: 'Ca rõ vi phạm như lộ thông tin, mạo danh, bản quyền ở mức thấp; ca vu khống, quấy rối cần hồ sơ bằng chứng và kháng nghị ở mức cao.' },
      { item: 'Gỡ bài / video TikTok', price: '1.990.000–2.990.000đ/video', note: 'Áp dụng cho nội dung lộ thông tin cá nhân, hình ảnh không đồng thuận, mạo danh, vi phạm bản quyền.' },
      { item: 'Gỡ video YouTube', price: '2.490.000–3.490.000đ/video', note: 'Hồ sơ bản quyền, quyền riêng tư hoặc vu khống kèm bằng chứng đối chứng.' },
      { item: 'Gỡ kết quả tìm kiếm Google', price: '1.490.000đ/link', note: 'Chỉ gỡ kết quả tìm kiếm chứa thông tin cá nhân thuộc diện Google chấp nhận, không xóa trang gốc.' },
    ],
    pricingNote:
      'Điều kiện chung: cọc 50% khi nhận ca, 50% còn lại chỉ thu khi bài đã gỡ và bạn xác nhận. Không gỡ được trong 30 ngày, hoàn cọc 100%. Chỉ nhận ca có căn cứ vi phạm chính sách nền tảng hoặc pháp luật; không nhận gỡ bài đúng sự thật, bài báo chí đúng sự thật hay đánh giá trung thực. Từ bài thứ hai trong cùng vụ việc giảm 30%.',
    blogLinks: [
      {
        slug: 'bi-boc-phot-xuyen-tac-giu-bang-chung',
        title: 'Bị bóc phốt, xuyên tạc trên Facebook: giữ bằng chứng, lập vi bằng và khiếu nại thế nào?',
        note: 'Cách giữ bằng chứng trước khi khiếu nại hoặc làm việc pháp lý.',
      },
      {
        slug: 'go-review-xau-danh-gia-ao',
        title: 'Gỡ review xấu, đánh giá ảo cho doanh nghiệp: báo cáo đúng chính sách Google và Facebook',
        note: 'Đọc thêm nếu vấn đề nằm ở đánh giá, review ảo.',
      },
      {
        slug: 'lap-vi-bang-noi-dung-boc-phot-facebook',
        title: 'Lập vi bằng nội dung bóc phốt trên Facebook: khi nào cần, chuẩn bị gì?',
        note: 'Khi bài bóc phốt có nguy cơ bị sửa hoặc xóa trước lúc khiếu nại.',
      },
    ],
  },
  {
    slug: 'dich-vu-go-bai-viet',
    path: '/dich-vu-go-bai-viet',
    cardTitle: 'Dịch vụ gỡ bài viết Facebook, TikTok, YouTube, Google',
    cardDescription:
      'Dịch vụ gỡ bài viết bóc phốt sai sự thật, lộ thông tin cá nhân, mạo danh, vi phạm bản quyền trên Facebook, TikTok, YouTube và kết quả tìm kiếm Google. Kiểm tra ca miễn phí, giá công khai, hoàn cọc 100% nếu không gỡ được trong 30 ngày.',
    eyebrow: 'Dịch vụ gỡ bài viết · Facebook · TikTok · YouTube · Google',
    h1: 'Dịch vụ gỡ bài viết trên Facebook, TikTok, YouTube và Google',
    metaTitle: 'Dịch vụ gỡ bài viết Facebook, TikTok, YouTube, Google — giá công khai',
    metaDescription:
      'Dịch vụ gỡ bài viết bóc phốt sai sự thật, lộ số điện thoại CCCD, mạo danh, đăng hình ảnh không xin phép. Kiểm tra ca miễn phí, giá 1,49–3,49 triệu, cọc 50%, hoàn cọc 100% nếu không gỡ được trong 30 ngày. Chỉ nhận ca có căn cứ hợp lệ.',
    keywords: [
      'dịch vụ gỡ bài viết',
      'dịch vụ gỡ bài facebook',
      'gỡ bài viết bóc phốt',
      'dịch vụ xóa bài viết',
      'gỡ bài tiktok youtube',
      'gỡ kết quả tìm kiếm google',
      'chi phí gỡ bài viết',
    ],
    publishedAt: '2026-12-25T01:00:00+07:00',
    tags: ['Gỡ bài viết', 'Bóc phốt', 'Lộ thông tin cá nhân', 'Mạo danh', 'Bản quyền'],
    directAnswer: [
      'Dịch vụ gỡ bài viết của Crisis Shield xử lý các bài đăng, video và kết quả tìm kiếm vi phạm chính sách nền tảng: bóc phốt sai sự thật, lộ số điện thoại, CCCD, địa chỉ, đăng hình ảnh riêng tư không đồng thuận, mạo danh cá nhân hoặc thương hiệu, sao chép nội dung vi phạm bản quyền, quấy rối và đe dọa. Chúng tôi kiểm tra ca miễn phí trước, phân loại rõ gỡ được bằng đường nào, báo giá công khai theo bảng giá dưới đây và chỉ nhận ca khi có căn cứ vi phạm hợp lệ.',
      'Cam kết của chúng tôi nằm ở tiền cọc, không nằm ở lời hứa gỡ mọi bài: cọc 50% khi nhận ca, phần còn lại chỉ thu khi bài đã gỡ và bạn xác nhận, không gỡ được trong 30 ngày hoàn cọc 100%. Quyết định gỡ cuối cùng thuộc về Facebook, TikTok, YouTube hoặc Google; không đơn vị nào gỡ thay nền tảng được. Chúng tôi không bao giờ hỏi mật khẩu hay mã xác thực của bạn, không dùng báo cáo bẩn hàng loạt, không mạo danh và không đe dọa người đăng.',
    ],
    situationsIntro:
      'Không phải bài viết tiêu cực nào cũng gỡ được. Trước khi nhận ca, chúng tôi phân loại nội dung của bạn thuộc dạng nào dưới đây, vì mỗi dạng đi một cửa khiếu nại khác nhau và tỉ lệ thành công khác nhau rõ rệt. Ca không có căn cứ vi phạm sẽ được nói rõ là không nhận, thay vì nhận tiền rồi chờ may rủi.',
    situations: [
      {
        caseName: 'Bài bóc phốt, vu khống sai sự thật trên Facebook',
        signs: 'Bài đăng nêu đích danh bạn hoặc doanh nghiệp với thông tin bịa đặt, cắt ghép, không có bằng chứng, lan trong nhóm, Fanpage hoặc trang cá nhân.',
        direction: 'Giữ bằng chứng ngay, lập bảng đối chứng từng luận điểm sai với tài liệu thật, khiếu nại đúng hạng mục thông tin sai lệch, quấy rối hoặc xâm phạm riêng tư của Meta kèm hồ sơ.',
      },
      {
        caseName: 'Lộ số điện thoại, CCCD, địa chỉ, tài khoản ngân hàng',
        signs: 'Thông tin cá nhân bị đăng công khai trên Facebook, TikTok, nhóm Zalo, website hoặc hiện trong kết quả tìm kiếm Google.',
        direction: 'Đây là ca gỡ rõ nhất vì mọi nền tảng lớn đều cấm đăng thông tin cá nhân của người khác khi chưa đồng ý. Đi cửa quyền riêng tư của từng nền tảng, đồng thời gỡ kết quả tìm kiếm Google nếu thông tin đã bị lập chỉ mục.',
      },
      {
        caseName: 'Đăng hình ảnh, video riêng tư không xin phép',
        signs: 'Ảnh, video của bạn, con bạn hoặc nhân viên bị đăng lên TikTok, YouTube, Facebook không đồng thuận, kèm nội dung bôi nhọ hoặc câu tương tác.',
        direction: 'Khiếu nại quyền riêng tư và bản quyền hình ảnh; với ảnh nhạy cảm không đồng thuận còn có kênh chặn lan truyền miễn phí. Cần chứng minh bạn là người trong ảnh hoặc chủ sở hữu nội dung.',
      },
      {
        caseName: 'Tài khoản giả mạo bạn hoặc thương hiệu của bạn',
        signs: 'Tài khoản, Fanpage dùng tên, ảnh, logo của bạn để vay tiền, bán hàng, đăng nội dung sai lệch hoặc lừa khách hàng.',
        direction: 'Khiếu nại giả mạo danh tính và thương hiệu bằng giấy tờ tùy thân, giấy phép kinh doanh, đăng ký nhãn hiệu và bằng chứng kênh chính thức. Song song cảnh báo người thân, khách hàng trên kênh thật.',
      },
      {
        caseName: 'Sao chép bài viết, video, nội dung của bạn',
        signs: 'Bài viết, video, hình ảnh do bạn sáng tạo bị đăng lại nguyên vẹn trên Facebook, TikTok, YouTube, website khác để kiếm tiền hoặc câu tương tác.',
        direction: 'Gửi thông báo vi phạm bản quyền đúng mẫu từng nền tảng, kèm bằng chứng sở hữu và thời điểm đăng gốc. Đây là cửa xử lý có quy trình rõ ràng nhất trong các dạng gỡ bài.',
      },
      {
        caseName: 'Đánh giá xấu, review ảo, bình luận quấy rối',
        signs: 'Đánh giá một sao hàng loạt không phải khách thật, bình luận xúc phạm, đe dọa, tung thông tin cá nhân dưới bài đăng của bạn.',
        direction: 'Báo cáo theo chính sách đánh giá và quấy rối của từng nền tảng, kèm dấu hiệu bất thường về tài khoản, thời gian và nội dung. Đánh giá tiêu cực nhưng là trải nghiệm thật thì không gỡ được và chúng tôi sẽ nói rõ.',
      },
    ],
    stepsIntro:
      'Quy trình gỡ bài viết đi hoàn toàn qua kênh chính thức của nền tảng: báo cáo trong ứng dụng, biểu mẫu quyền riêng tư, biểu mẫu bản quyền và kháng nghị khi bị từ chối. Không hack, không báo cáo spam hàng loạt, không dùng tài khoản ảo, vì những cách đó vừa không bền vừa có thể khiến chính tài khoản của bạn bị khóa.',
    steps: [
      'Kiểm tra ca miễn phí: bạn gửi link bài viết, video hoặc kết quả tìm kiếm qua Zalo 0877 852 153. Chúng tôi phân loại dạng vi phạm, nói rõ gỡ được hay không, đi đường nào, giá bao nhiêu và mất khoảng bao lâu, trước khi bạn quyết định.',
      'Giữ bằng chứng trong giờ đầu: lưu link gốc, chụp màn hình thấy rõ nội dung, tên tài khoản đăng, thời gian đăng; ghi lại các nơi nội dung đã lan tới. Bài có thể bị sửa hoặc xóa bất cứ lúc nào, và mọi hồ sơ đều cần chứng cứ này.',
      'Lập hồ sơ đối chứng: từng thông tin sai trong bài đặt cạnh bằng chứng thật như hóa đơn, hợp đồng, tin nhắn gốc, giấy tờ doanh nghiệp, đăng ký nhãn hiệu hoặc bằng chứng sở hữu nội dung.',
      'Nộp hồ sơ đúng cửa trong 24 giờ kể từ khi đủ bằng chứng: báo cáo đúng hạng mục vi phạm trong ứng dụng, đồng thời gửi biểu mẫu quyền riêng tư hoặc bản quyền của nền tảng khi ca thuộc diện đó.',
      'Theo dõi và cập nhật mỗi 48 giờ. Nếu nền tảng từ chối vòng đầu, chúng tôi đọc lý do từ chối, bổ sung đúng điểm còn thiếu và kháng nghị, tối đa hai vòng kháng nghị trong gói dịch vụ.',
      'Nghiệm thu và thanh toán phần còn lại chỉ khi bài đã gỡ và bạn xác nhận. Nếu sau 30 ngày không gỡ được, hoàn cọc 100% theo cam kết. Đồng thời hướng dẫn bạn theo dõi tái đăng và bảo vệ thông tin để tránh bị đăng lại.',
    ],
    documents: [
      'Đường dẫn gốc của từng bài viết, video, bình luận hoặc kết quả tìm kiếm cần gỡ.',
      'Ảnh chụp màn hình nội dung vi phạm, thấy rõ tên tài khoản đăng và thời gian đăng.',
      'Bằng chứng đối chứng cho thông tin sai: tài liệu, hóa đơn, hợp đồng, tin nhắn gốc, hình ảnh gốc.',
      'Giấy tờ chứng minh bạn là chủ thông tin bị lộ hoặc người trong hình ảnh, chỉ gửi qua biểu mẫu chính thức của nền tảng.',
      'Giấy phép kinh doanh, đăng ký nhãn hiệu nếu nội dung mạo danh thương hiệu hoặc bôi nhọ doanh nghiệp.',
      'Bằng chứng sở hữu nội dung nếu khiếu nại bản quyền: file gốc, link đăng đầu tiên, thời điểm sáng tạo.',
      'Các báo cáo bạn đã tự gửi trước đây và phản hồi của nền tảng nếu có, để tránh nộp trùng hồ sơ mâu thuẫn.',
    ],
    mistakes: [
      'Huy động bạn bè vào báo cáo hàng loạt sai hạng mục hoặc thuê dịch vụ hứa xóa mọi bài trong vài giờ. Nền tảng xét nội dung theo chính sách của họ, số lượng báo cáo sai không thay được hồ sơ đúng.',
      'Vào bình luận đôi co, đe dọa người đăng, hoặc đăng bài đáp trả chứa thông tin riêng tư của người khác. Việc này làm bài lan mạnh hơn và biến bạn thành người vi phạm chính sách.',
      'Không giữ bằng chứng trước khi báo cáo. Bài bị sửa, bị xóa hoặc đổi nội dung là mất căn cứ khiếu nại và cả căn cứ làm việc pháp lý về sau.',
      'Đưa mật khẩu, mã xác thực cho dịch vụ gỡ bài lạ. Không bước nào trong quy trình chính thức cần mật khẩu của bạn; ai hỏi hai thứ này đều là dấu hiệu rủi ro.',
      'Tin cam kết gỡ 100% mọi bài, kể cả bài báo chí đúng sự thật và đánh giá trung thực. Nội dung hợp pháp, không vi phạm chính sách thì nền tảng không gỡ, và nhận tiền cho ca như vậy là không trung thực.',
      'Chỉ gỡ bài gốc mà quên các bản chụp lại, đăng lại và kết quả tìm kiếm Google. Nội dung thường lan sang nhiều nơi; cần rà soát toàn bộ dấu vết của cùng vụ việc.',
    ],
    faqs: [
      {
        question: 'Dịch vụ gỡ bài viết giá bao nhiêu?',
        answer:
          'Giá công khai: kiểm tra ca miễn phí; gỡ bài Facebook hoặc TikTok 1.990.000–2.990.000đ/bài; gỡ video YouTube 2.490.000–3.490.000đ/video; gỡ kết quả tìm kiếm Google chứa thông tin cá nhân 1.490.000đ/link. Từ bài thứ hai trong cùng vụ việc giảm 30%. Mức cụ thể trong khung giá được chốt rõ sau khi kiểm tra ca, trước khi nhận tiền cọc.',
      },
      {
        question: 'Không gỡ được thì sao, có hoàn tiền không?',
        answer:
          'Có. Bạn cọc 50% khi nhận ca, 50% còn lại chỉ thu khi bài đã gỡ và bạn xác nhận. Nếu sau 30 ngày bài không được gỡ, chúng tôi hoàn cọc 100%. Đây là cam kết bằng tiền thật, thay cho lời hứa gỡ mọi bài mà không ai kiểm chứng được.',
      },
      {
        question: 'Bao lâu thì bài viết được gỡ?',
        answer:
          'Ca khẩn, căn cứ rõ như lộ thông tin cá nhân, mạo danh, bản quyền thường xử lý trong 30 phút đến vài giờ. Ca khó như vu khống cần đối chứng và kháng nghị mất vài ngày. Thời gian cuối cùng do nền tảng quyết định; chúng tôi cam kết hồ sơ nộp đúng cửa, cập nhật tiến độ rõ ràng và hoàn cọc 100% nếu không gỡ được trong 30 ngày.',
      },
      {
        question: 'Bài viết đúng sự thật hoặc bài báo chí thì có gỡ được không?',
        answer:
          'Không, và chúng tôi không nhận những ca này. Nền tảng chỉ gỡ nội dung vi phạm chính sách của họ hoặc pháp luật: thông tin sai sự thật có bằng chứng, lộ thông tin cá nhân, hình ảnh không đồng thuận, mạo danh, bản quyền, quấy rối, đe dọa. Bài đúng sự thật, review trung thực, tin tức báo chí đúng sự thật không thuộc diện gỡ, nhận tiền cho ca như vậy là không trung thực với khách.',
      },
      {
        question: 'Gỡ kết quả Google có xóa được trang gốc không?',
        answer:
          'Không. Google chỉ gỡ kết quả tìm kiếm chứa thông tin cá nhân thuộc diện họ chấp nhận, trang gốc vẫn mở được bằng link trực tiếp. Nhưng gỡ kết quả tìm kiếm rất đáng làm vì đa số người xấu tìm thấy số điện thoại, CCCD của bạn qua ô tìm kiếm. Muốn xóa tận gốc phải xử lý thêm tại nền tảng hoặc website đăng nội dung.',
      },
      {
        question: 'Tôi có phải đưa mật khẩu tài khoản không?',
        answer:
          'Không bao giờ. Mọi bước báo cáo, khiếu nại và kháng nghị đều qua kênh chính thức của nền tảng và không cần mật khẩu hay mã xác thực của bạn. Thông tin, giấy tờ bạn cung cấp chỉ dùng cho hồ sơ khiếu nại, được bảo mật và xóa sau khi xong việc theo thỏa thuận.',
      },
      {
        question: 'Người đăng là tài khoản ẩn danh, không biết là ai thì gỡ được không?',
        answer:
          'Được, vì khiếu nại gửi tới nền tảng về nội dung vi phạm, không cần biết danh tính người đăng. Điều cần là bằng chứng nội dung vi phạm chính sách và bằng chứng đối chứng của bạn. Xác định danh tính người đăng để xử lý pháp lý là hướng riêng, khó hơn và cần tư vấn pháp lý.',
      },
      {
        question: 'Bài đã gỡ rồi bị đăng lại thì sao?',
        answer:
          'Tái đăng là tình huống thường gặp. Trong thời gian xử lý, chúng tôi hướng dẫn bạn theo dõi các bản đăng lại cùng vụ việc; bài đăng lại cùng nội dung vi phạm thường xử lý nhanh hơn vì đã có hồ sơ và kết quả xét duyệt trước đó. Từ bài thứ hai trong cùng vụ việc, phí giảm 30%.',
      },
    ],
    pricing: [
      { item: 'Kiểm tra và phân loại ca', price: 'Miễn phí', note: 'Gửi link bài viết qua Zalo 0877 852 153, chúng tôi phân loại gỡ được hay không, đi đường nào, trước khi bạn quyết định.' },
      { item: 'Gỡ bài Facebook', price: '1.990.000–2.990.000đ/bài', note: 'Ca rõ vi phạm như lộ thông tin, mạo danh, bản quyền ở mức thấp; ca vu khống, quấy rối cần hồ sơ bằng chứng và kháng nghị ở mức cao.' },
      { item: 'Gỡ bài / video TikTok', price: '1.990.000–2.990.000đ/video', note: 'Áp dụng cho nội dung lộ thông tin cá nhân, hình ảnh không đồng thuận, mạo danh, vi phạm bản quyền.' },
      { item: 'Gỡ video YouTube', price: '2.490.000–3.490.000đ/video', note: 'Hồ sơ bản quyền, quyền riêng tư hoặc vu khống kèm bằng chứng đối chứng.' },
      { item: 'Gỡ kết quả tìm kiếm Google', price: '1.490.000đ/link', note: 'Chỉ gỡ kết quả tìm kiếm chứa thông tin cá nhân thuộc diện Google chấp nhận, không xóa trang gốc.' },
    ],
    pricingNote:
      'Điều kiện chung: cọc 50% khi nhận ca, 50% còn lại chỉ thu khi bài đã gỡ và bạn xác nhận. Không gỡ được trong 30 ngày, hoàn cọc 100%. Chỉ nhận ca có căn cứ vi phạm chính sách nền tảng hoặc pháp luật; không nhận gỡ bài đúng sự thật, bài báo chí đúng sự thật hay đánh giá trung thực. Từ bài thứ hai trong cùng vụ việc giảm 30%.',
    images: [
      { src: '/dich-vu-go-bai-viet/kiem-tra-ca-mien-phi.svg', alt: 'Kiểm tra ca gỡ bài viết miễn phí qua Zalo', caption: 'Kiểm tra và phân loại ca miễn phí trước khi nhận' },
      { src: '/dich-vu-go-bai-viet/go-bai-facebook.svg', alt: 'Gỡ bài viết bóc phốt trên Facebook', caption: 'Gỡ bài Facebook bóc phốt, lộ thông tin, mạo danh' },
      { src: '/dich-vu-go-bai-viet/go-bai-tiktok.svg', alt: 'Gỡ video TikTok đăng hình ảnh không xin phép', caption: 'Gỡ bài, video TikTok vi phạm riêng tư và bản quyền' },
      { src: '/dich-vu-go-bai-viet/go-video-youtube.svg', alt: 'Gỡ video YouTube vi phạm bản quyền và quyền riêng tư', caption: 'Gỡ video YouTube kèm hồ sơ đối chứng' },
      { src: '/dich-vu-go-bai-viet/go-ket-qua-google.svg', alt: 'Gỡ kết quả tìm kiếm Google chứa thông tin cá nhân', caption: 'Gỡ kết quả Google lộ số điện thoại, CCCD' },
      { src: '/dich-vu-go-bai-viet/giu-bang-chung.svg', alt: 'Giữ bằng chứng bài viết vi phạm trước khi khiếu nại', caption: 'Giữ link gốc, ảnh chụp và thời gian đăng' },
      { src: '/dich-vu-go-bai-viet/ho-so-khieu-nai.svg', alt: 'Lập hồ sơ khiếu nại gỡ bài đúng hạng mục chính sách', caption: 'Hồ sơ đúng cửa, đúng hạng mục vi phạm' },
      { src: '/dich-vu-go-bai-viet/khang-nghi.svg', alt: 'Kháng nghị khi nền tảng từ chối gỡ bài', caption: 'Kháng nghị bổ sung đúng điểm còn thiếu' },
      { src: '/dich-vu-go-bai-viet/cam-ket-hoan-coc.svg', alt: 'Cam kết hoàn cọc nếu không gỡ được bài viết trong 30 ngày', caption: 'Hoàn cọc 100% nếu không gỡ được trong 30 ngày' },
      { src: '/dich-vu-go-bai-viet/bao-mat-khach-hang.svg', alt: 'Bảo mật thông tin khách hàng, không hỏi mật khẩu', caption: 'Không hỏi mật khẩu hay mã xác thực' },
    ],
    blogLinks: [
      {
        slug: 'go-bai-boc-phot-sai-su-that-facebook',
        title: 'Cách gỡ bài bóc phốt sai sự thật trên Facebook',
        note: 'Hướng dẫn từng bước phân loại vi phạm và nộp hồ sơ đúng cửa.',
      },
      {
        slug: 'bi-lo-so-dien-thoai-cccd-tren-mang-xa-hoi-phai-lam-gi',
        title: 'Bị lộ số điện thoại, CCCD trên mạng xã hội phải làm gì?',
        note: 'Thứ tự việc cần làm trong giờ đầu tiên khi thông tin cá nhân bị lộ.',
      },
      {
        slug: 'go-video-tiktok-youtube-dang-hinh-anh-khong-xin-phep',
        title: 'Gỡ video TikTok, YouTube đăng hình ảnh không xin phép',
        note: 'Cửa quyền riêng tư và bản quyền cho video đăng lại hình ảnh của bạn.',
      },
      {
        slug: 'bi-boc-phot-xuyen-tac-giu-bang-chung',
        title: 'Bị bóc phốt, xuyên tạc trên Facebook: giữ bằng chứng, lập vi bằng và khiếu nại thế nào?',
        note: 'Cách giữ bằng chứng trước khi khiếu nại hoặc làm việc pháp lý.',
      },
    ],
  },

  {
    slug: 'facebook-dinh-chi-180-ngay',
    path: '/services/facebook-dinh-chi-180-ngay',
    cardTitle: 'Mở khóa Facebook bị đình chỉ 180 ngày',
    cardDescription:
      'Màn hình đếm ngược 180 ngày: còn hạn là còn cửa kháng nghị. Rà giấy tờ khớp thông tin tài khoản và gửi đúng quy trình ngay từ lần đầu.',
    eyebrow: 'Khôi phục tài khoản Facebook · Đình chỉ 180 ngày',
    h1: 'Mở khóa Facebook bị đình chỉ 180 ngày',
    metaTitle: 'Mở khóa Facebook bị đình chỉ 180 ngày',
    metaDescription:
      'Facebook bị đình chỉ 180 ngày còn kháng nghị được không, giấy tờ cần khớp gì, phân biệt với vô hiệu hóa vĩnh viễn. Kiểm tra ca trước, không yêu cầu mật khẩu.',
    keywords: [
      'facebook bị đình chỉ 180 ngày',
      'mở khóa facebook 180 ngày',
      'kháng nghị facebook đình chỉ 180 ngày',
      'dịch vụ mở khóa facebook 180 ngày',
    ],
    publishedAt: '2026-12-26T00:00:00+07:00',
    tags: ['Đình chỉ 180 ngày', 'Kháng nghị', 'Giấy tờ khớp'],
    directAnswer: [
      'Facebook bị đình chỉ 180 ngày nghĩa là Meta tạm khóa tài khoản và cho một thời hạn đếm ngược để chủ tài khoản kháng nghị, thường kèm yêu cầu xác minh danh tính. Còn trong hạn 180 ngày là còn cửa xử lý chính thức; hết hạn mà không kháng nghị thành công, tài khoản có thể bị vô hiệu hóa vĩnh viễn và dữ liệu bị xóa theo chính sách của Meta. Việc quyết định không nằm ở tốc độ gửi thật nhiều lần, mà ở giấy tờ có khớp thông tin trên tài khoản hay không và hồ sơ gửi đúng quy trình ngay từ lần đầu.',
      'Crisis Shield kiểm tra ảnh chụp màn hình khóa để xác nhận đúng dạng đình chỉ, rà soát mức khớp giữa giấy tờ và thông tin tài khoản, chuẩn bị hồ sơ kháng nghị qua kênh chính thức và theo dõi phản hồi. Chúng tôi không yêu cầu mật khẩu hay mã xác thực, không cam kết Meta chắc chắn mở khóa, và báo giá riêng sau khi kiểm tra ca vì mỗi hồ sơ khác nhau về giấy tờ, lịch sử kháng nghị và thời hạn còn lại.',
    ],
    situationsIntro:
      'Đình chỉ 180 ngày bị nhầm với vô hiệu hóa vĩnh viễn rất thường xuyên, và hai dạng đi hai hướng khác nhau. Trước khi nhận ca, chúng tôi phân loại màn hình khóa của bạn thuộc tình huống nào dưới đây.',
    situations: [
      {
        caseName: 'Còn đếm ngược 180 ngày, chưa kháng nghị lần nào',
        signs: 'Đăng nhập thấy thông báo đình chỉ kèm số ngày còn lại và nút kháng nghị hoặc yêu cầu xác minh danh tính.',
        direction: 'Đây là thời điểm xử lý tốt nhất. Rà giấy tờ khớp tên, ngày sinh, ảnh đại diện trước khi gửi, vì lần gửi đầu tiên thường là lần hồ sơ sạch nhất.',
      },
      {
        caseName: 'Đã kháng nghị, đang chờ xét duyệt hoặc bị yêu cầu bổ sung',
        signs: 'Đã gửi giấy tờ, nhận thông báo đang xem xét, hoặc Meta yêu cầu gửi lại ảnh giấy tờ, video selfie rõ hơn.',
        direction: 'Không gửi trùng lặp liên tục. Đọc đúng yêu cầu bổ sung, chuẩn bị lại đúng điểm bị chê và gửi một lần cho đủ.',
      },
      {
        caseName: 'Kháng nghị bị từ chối nhưng vẫn còn hạn đếm ngược',
        signs: 'Nhận thông báo từ chối, tài khoản vẫn hiện số ngày đình chỉ còn lại.',
        direction: 'Phân tích lý do từ chối: giấy tờ không khớp, ảnh mờ, thông tin tài khoản lệch. Chỉ kháng nghị lại khi đã sửa đúng nguyên nhân, không gửi lại nguyên hồ sơ cũ.',
      },
      {
        caseName: 'Tên, ngày sinh trên tài khoản lệch giấy tờ',
        signs: 'Tài khoản dùng biệt danh, tên rút gọn, ngày sinh khai sai hoặc ảnh đại diện không phải ảnh thật.',
        direction: 'Đánh giá mức lệch trước: lệch dấu, thứ tự tên khác hẳn tài khoản mang tên người khác. Mức lệch quyết định còn đường kháng nghị hay phải nói rõ giới hạn ngay từ đầu.',
      },
      {
        caseName: 'Hết hạn 180 ngày hoặc chuyển thành vô hiệu hóa vĩnh viễn',
        signs: 'Không còn đếm ngược, thông báo tài khoản bị vô hiệu hóa và không còn nút kháng nghị.',
        direction: 'Chuyển sang hướng xử lý vô hiệu hóa vĩnh viễn, cơ hội hẹp hơn nhiều. Chúng tôi nói rõ khả năng thực tế thay vì nhận ca theo giá đình chỉ còn hạn.',
      },
    ],
    stepsIntro:
      'Quy trình đi hoàn toàn qua kênh kháng nghị và xác minh chính thức của Meta. Không dùng tài khoản ảo báo cáo, không thuê người xưng nhân viên Meta, vì quyết định cuối cùng thuộc về hệ thống xét duyệt của nền tảng.',
    steps: [
      'Kiểm tra ca: bạn gửi ảnh chụp màn hình khóa thấy rõ số ngày còn lại, thông báo nguyên văn và các bước đã thử. Chúng tôi xác nhận đúng dạng đình chỉ và thời hạn còn lại.',
      'Rà soát giấy tờ: đối chiếu tên, ngày sinh, ảnh trên giấy tờ với thông tin tài khoản; xác định giấy tờ nào dùng được, điểm lệch nào cần giải trình.',
      'Chuẩn bị hồ sơ: ảnh giấy tờ rõ nét, đủ bốn góc, không lóa; nội dung kháng nghị ngắn gọn, đúng sự thật, không khai thêm thông tin mâu thuẫn.',
      'Gửi kháng nghị qua kênh chính thức trong hạn đếm ngược. Bước đăng nhập và tải giấy tờ nhạy cảm do chính bạn thao tác trên thiết bị của bạn.',
      'Theo dõi phản hồi: nếu Meta yêu cầu bổ sung hoặc từ chối, đọc lý do, sửa đúng điểm thiếu và kháng nghị lại khi còn hạn.',
      'Khi tài khoản mở lại: hướng dẫn đổi mật khẩu, bật xác thực hai yếu tố, rà soát email, số điện thoại liên kết và phiên đăng nhập lạ để tránh bị khóa lại.',
    ],
    documents: [
      'Ảnh chụp màn hình thông báo đình chỉ, thấy rõ số ngày còn lại.',
      'Giấy tờ tùy thân có ảnh, tên và ngày sinh khớp nhất với thông tin tài khoản.',
      'Email và số điện thoại từng liên kết với tài khoản, nếu còn truy cập được.',
      'Ảnh đại diện và tên hiển thị trên tài khoản trước khi bị đình chỉ.',
      'Lịch sử đã kháng nghị: ngày gửi, giấy tờ đã dùng, thông báo phản hồi của Meta.',
    ],
    mistakes: [
      'Chờ gần hết 180 ngày mới xử lý, để thời hạn đếm ngược thành vô hiệu hóa vĩnh viễn.',
      'Gửi giấy tờ mờ, cắt góc, lóa sáng hoặc giấy tờ của người khác không khớp tài khoản.',
      'Kháng nghị liên tục nhiều lần với cùng một hồ sơ khi chưa biết lý do bị từ chối.',
      'Đưa mật khẩu, mã xác thực hoặc giấy tờ gốc cho người lạ xưng dịch vụ mở khóa.',
      'Tạo tài khoản mới cùng thông tin trong lúc đang kháng nghị, làm hồ sơ thêm rối.',
    ],
    faqs: [
      {
        question: 'Facebook bị đình chỉ 180 ngày có lấy lại được không?',
        answer:
          'Còn trong hạn đếm ngược là còn cửa kháng nghị chính thức. Kết quả phụ thuộc giấy tờ có khớp thông tin tài khoản và lý do Meta đình chỉ. Không đơn vị nào cam kết chắc chắn thay Meta được; điều làm được là chuẩn bị hồ sơ đúng ngay từ đầu.',
      },
      {
        question: 'Đình chỉ 180 ngày khác vô hiệu hóa vĩnh viễn thế nào?',
        answer:
          'Đình chỉ 180 ngày có thời hạn kháng nghị rõ ràng trên màn hình. Vô hiệu hóa vĩnh viễn thường không còn đếm ngược và cửa kháng nghị hẹp hơn nhiều. Phân biệt đúng hai dạng quyết định hướng xử lý và chi phí.',
      },
      {
        question: 'Giấy tờ không khớp tên, ngày sinh thì sao?',
        answer:
          'Cần đánh giá mức lệch cụ thể. Lệch dấu, thứ tự tên khác với tài khoản mang tên người khác hoặc ngày sinh khai sai hoàn toàn. Gửi ảnh chụp màn hình và mô tả mức lệch để kiểm tra trước khi quyết định.',
      },
      {
        question: 'Đã kháng nghị bị từ chối, còn làm được gì?',
        answer:
          'Nếu vẫn còn hạn đếm ngược, cần đọc lý do từ chối và sửa đúng nguyên nhân rồi mới kháng nghị lại. Gửi lại nguyên hồ sơ cũ thường nhận kết quả cũ.',
      },
      {
        question: 'Chi phí mở khóa đình chỉ 180 ngày là bao nhiêu?',
        answer:
          'Giá báo riêng sau khi kiểm tra ca: thời hạn còn lại, giấy tờ có khớp không và lịch sử kháng nghị quyết định khối lượng hồ sơ. Điều kiện cọc và hoàn tiền được thỏa thuận rõ theo từng ca trước khi làm.',
      },
      {
        question: 'Có phải đưa mật khẩu cho Crisis Shield không?',
        answer:
          'Không bao giờ. Kháng nghị chính thức không cần bạn đưa mật khẩu hay mã xác thực cho bất kỳ ai. Bước đăng nhập nhạy cảm do chính bạn thao tác.',
      },
    ],
    images: [
      { src: '/images/services/facebook-dinh-chi-180-ngay.svg', alt: 'Mở khóa Facebook bị đình chỉ 180 ngày trong hạn đếm ngược', caption: 'Còn hạn 180 ngày là còn cửa kháng nghị chính thức' },
    ],
    blogLinks: [
      {
        slug: 'khoi-phuc-tai-khoan-facebook-bi-khoa',
        title: 'Cách lấy lại tài khoản Facebook bị khóa 180 ngày',
        note: 'Bài trụ cột toàn cảnh kháng nghị đình chỉ 180 ngày.',
      },
      {
        slug: 'facebook-dinh-chi-180-ngay-khang-nghi',
        title: 'Facebook bị đình chỉ 180 ngày: còn kịp kháng nghị không, giấy tờ cần khớp gì?',
        note: 'Điểm quyết định nằm ở giấy tờ khớp thông tin tài khoản.',
      },
      {
        slug: 'dem-nguoc-180-ngay-facebook-tinh-tu-khi-nao',
        title: 'Đếm ngược 180 ngày Facebook tính từ khi nào?',
        note: 'Hiểu đúng mốc thời hạn để không bỏ lỡ cửa kháng nghị.',
      },
    ],
  },
  {
    slug: 'xac-minh-danh-tinh-facebook',
    path: '/services/xac-minh-danh-tinh-facebook',
    cardTitle: 'Hỗ trợ xác minh danh tính Facebook',
    cardDescription:
      'Video selfie bị từ chối, tên trên tài khoản không khớp giấy tờ, ảnh giấy tờ không được chấp nhận: rà đúng nguyên nhân trước khi gửi lại.',
    eyebrow: 'Khôi phục tài khoản Facebook · Xác minh danh tính',
    h1: 'Hỗ trợ xác minh danh tính Facebook',
    metaTitle: 'Xác minh danh tính Facebook bị từ chối',
    metaDescription:
      'Facebook yêu cầu xác minh danh tính, video selfie bị từ chối, tên không khớp giấy tờ: nguyên nhân thường gặp và cách chuẩn bị hồ sơ gửi lại đúng.',
    keywords: [
      'xác minh danh tính facebook',
      'video selfie facebook bị từ chối',
      'facebook yêu cầu xác nhận danh tính',
      'giấy tờ không khớp tên facebook',
    ],
    publishedAt: '2026-12-26T00:00:00+07:00',
    tags: ['Xác minh danh tính', 'Video selfie', 'Giấy tờ khớp'],
    directAnswer: [
      'Facebook yêu cầu xác minh danh tính khi hệ thống nghi ngờ tài khoản không phải của người thật, thông tin không khớp, hoặc tài khoản đang bị đình chỉ, checkpoint và cần chứng minh chủ tài khoản. Các lỗi thường gặp nhất là video selfie bị từ chối, ảnh giấy tờ mờ hoặc cắt góc, tên và ngày sinh trên tài khoản lệch giấy tờ, ảnh đại diện không phải khuôn mặt thật. Gửi lại liên tục cùng một bộ ảnh thường chỉ nhận cùng một kết quả từ chối.',
      'Crisis Shield rà soát nguyên nhân bị từ chối, đối chiếu mức khớp giữa tài khoản và giấy tờ, hướng dẫn chuẩn bị lại ảnh giấy tờ, video selfie đúng yêu cầu của Meta và gửi qua kênh xác minh chính thức. Giấy tờ chỉ tải lên biểu mẫu của Meta do chính bạn thao tác; chúng tôi không yêu cầu mật khẩu, mã xác thực và không giữ bản gốc giấy tờ của bạn.',
    ],
    situationsIntro:
      'Mỗi thông báo từ chối xác minh chỉ về một nguyên nhân khác nhau. Nhận diện đúng nguyên nhân trước khi gửi lại quan trọng hơn gửi nhanh.',
    situations: [
      {
        caseName: 'Video selfie bị từ chối một hoặc nhiều lần',
        signs: 'Quay video khuôn mặt theo hướng dẫn nhưng hệ thống báo không xác nhận được, hoặc bị từ chối lần hai.',
        direction: 'Kiểm tra ánh sáng, góc quay, vật che mặt và mức giống giữa khuôn mặt hiện tại với ảnh đại diện, ảnh đã đăng trên tài khoản.',
      },
      {
        caseName: 'Tên trên tài khoản là biệt danh, tên rút gọn',
        signs: 'Tài khoản dùng tên gọi thường ngày, tên thiếu họ hoặc đảo thứ tự so với giấy tờ.',
        direction: 'Đánh giá mức lệch và khả năng giải trình. Lệch nhẹ khác hẳn tài khoản mang tên một người khác hoàn toàn.',
      },
      {
        caseName: 'Ngày sinh trên tài khoản khai sai',
        signs: 'Ngày, tháng hoặc năm sinh đăng ký không trùng giấy tờ, thường do khai vội lúc tạo tài khoản.',
        direction: 'Đối chiếu từng trường thông tin, xác định giấy tờ nào khớp nhất và nội dung giải trình kèm hồ sơ.',
      },
      {
        caseName: 'Ảnh giấy tờ mờ, lóa, cắt góc không được chấp nhận',
        signs: 'Hệ thống báo không đọc được giấy tờ dù thông tin trên giấy tờ là đúng.',
        direction: 'Chụp lại đủ bốn góc, nền phẳng, không lóa sáng, không che thông tin; kiểm tra giấy tờ còn hạn và đúng loại Meta chấp nhận.',
      },
      {
        caseName: 'Xác minh danh tính gắn với đình chỉ 180 ngày hoặc checkpoint',
        signs: 'Yêu cầu xác minh xuất hiện cùng màn hình đình chỉ đếm ngược hoặc khóa checkpoint.',
        direction: 'Xử lý xác minh như một phần của hồ sơ kháng nghị tổng thể, đúng thời hạn của dạng khóa chính.',
      },
    ],
    stepsIntro:
      'Xác minh danh tính chỉ đi qua biểu mẫu và luồng kiểm tra chính thức của Meta. Không có kênh tắt nào bỏ qua được bước đối chiếu khuôn mặt và giấy tờ.',
    steps: [
      'Kiểm tra ca: bạn gửi ảnh chụp thông báo yêu cầu xác minh và các lần bị từ chối, mô tả tên, ngày sinh trên tài khoản so với giấy tờ.',
      'Chẩn đoán nguyên nhân: phân biệt lỗi ảnh chụp, lỗi video selfie, lệch thông tin hay tài khoản không đủ dấu hiệu chính chủ.',
      'Chuẩn bị lại hồ sơ: chọn giấy tờ khớp nhất, hướng dẫn chụp ảnh giấy tờ và quay video selfie đúng điều kiện ánh sáng, góc mặt.',
      'Gửi qua kênh xác minh chính thức do chính bạn thao tác trên thiết bị quen thuộc.',
      'Theo dõi kết quả: nếu bị từ chối tiếp, đọc thông báo mới và chỉ gửi lại khi đã thay đổi đúng điểm bị chê.',
      'Sau khi xác minh thành công: cập nhật thông tin tài khoản cho khớp giấy tờ, bật xác thực hai yếu tố để giảm nguy cơ bị yêu cầu lại.',
    ],
    documents: [
      'Ảnh chụp thông báo yêu cầu xác minh và thông báo từ chối gần nhất.',
      'Giấy tờ tùy thân có ảnh, còn hạn, tên và ngày sinh khớp nhất với tài khoản.',
      'Tên hiển thị, ngày sinh và ảnh đại diện hiện tại trên tài khoản.',
      'Thiết bị và mạng thường dùng đăng nhập tài khoản trước khi bị yêu cầu xác minh.',
    ],
    mistakes: [
      'Gửi lại nguyên bộ ảnh, video đã bị từ chối mà không thay đổi điều kiện chụp quay.',
      'Dùng giấy tờ của người khác hoặc chỉnh sửa ảnh giấy tờ, video selfie.',
      'Quay video selfie nơi tối, ngược sáng, đeo kính râm, khẩu trang che mặt.',
      'Gửi giấy tờ qua tin nhắn cho người lạ thay vì chỉ tải lên biểu mẫu chính thức của Meta.',
      'Khai thêm thông tin mâu thuẫn với hồ sơ đã gửi ở các lần trước.',
    ],
    faqs: [
      {
        question: 'Video selfie Facebook bị từ chối thì làm sao?',
        answer:
          'Cần xác định bị từ chối vì điều kiện quay hay vì khuôn mặt không khớp ảnh trên tài khoản. Sửa đúng nguyên nhân rồi mới gửi lại; gửi lặp lại cùng một video thường không đổi kết quả.',
      },
      {
        question: 'Tên Facebook là biệt danh, giấy tờ tên thật có xác minh được không?',
        answer:
          'Phụ thuộc mức lệch và dấu hiệu chính chủ khác trên tài khoản. Lệch nhẹ có thể giải trình; tài khoản mang tên người khác hoàn toàn thì cơ hội thấp và cần nói rõ trước khi nhận ca.',
      },
      {
        question: 'Meta chấp nhận giấy tờ nào?',
        answer:
          'Thường là giấy tờ tùy thân do cơ quan nhà nước cấp, có ảnh, tên và ngày sinh, còn hạn sử dụng. Loại giấy tờ cụ thể hiển thị trong luồng xác minh của từng tài khoản.',
      },
      {
        question: 'Có phải gửi ảnh CCCD cho Crisis Shield không?',
        answer:
          'Không cần gửi bản gốc hay ảnh giấy tờ đầy đủ qua tin nhắn. Giấy tờ chỉ tải lên biểu mẫu chính thức của Meta do chính bạn thao tác; chúng tôi hướng dẫn chuẩn bị và kiểm tra mức khớp thông tin.',
      },
      {
        question: 'Chi phí hỗ trợ xác minh danh tính là bao nhiêu?',
        answer:
          'Báo riêng sau khi kiểm tra nguyên nhân từ chối và mức lệch thông tin. Điều kiện cọc, hoàn tiền thỏa thuận rõ theo từng ca trước khi làm.',
      },
    ],
    images: [
      { src: '/images/services/xac-minh-danh-tinh-facebook.svg', alt: 'Hỗ trợ xác minh danh tính Facebook, video selfie và giấy tờ khớp tên', caption: 'Rà đúng nguyên nhân bị từ chối trước khi gửi lại' },
    ],
    blogLinks: [
      {
        slug: 'video-selfie-khang-nghi-facebook-bi-tu-choi-lan-hai',
        title: 'Video selfie kháng nghị Facebook bị từ chối lần hai: sửa gì trước khi gửi lại?',
        note: 'Nguyên nhân video selfie bị từ chối và cách quay lại đúng.',
      },
      {
        slug: 'giay-to-khong-khop-ten-ngay-sinh-khang-nghi-facebook',
        title: 'Giấy tờ không khớp tên, ngày sinh khi kháng nghị Facebook: xử lý thế nào?',
        note: 'Phân biệt mức lệch thông tin trước khi gửi hồ sơ.',
      },
      {
        slug: 'anh-giay-to-mo-cat-goc-selfie-khong-duoc-chap-nhan-facebook',
        title: 'Ảnh giấy tờ mờ, cắt góc, selfie không được chấp nhận trên Facebook',
        note: 'Chuẩn bị ảnh giấy tờ và selfie đúng yêu cầu hệ thống.',
      },
    ],
  },
  {
    slug: 'checkpoint-956-282',
    path: '/services/checkpoint-956-282',
    cardTitle: 'Xử lý checkpoint 956, 282 Facebook',
    cardDescription:
      'Két sắt tím 956, checkpoint 282 các dạng: nhận diện đúng màn hình khóa và đi đường xác minh chính thức thay vì thử sai làm nặng thêm.',
    eyebrow: 'Khôi phục tài khoản Facebook · Checkpoint 956/282',
    h1: 'Xử lý checkpoint 956, 282 Facebook',
    metaTitle: 'Checkpoint 956, 282 Facebook là gì',
    metaDescription:
      'Facebook bị checkpoint 956 két sắt tím, khóa 282 các dạng: cách nhận diện, giấy tờ cần chuẩn bị và hướng xác minh chính thức, không yêu cầu mật khẩu.',
    keywords: [
      'checkpoint 956 facebook',
      'két sắt tím facebook',
      'khóa facebook 282',
      'mở khóa checkpoint facebook',
    ],
    publishedAt: '2026-12-26T00:00:00+07:00',
    tags: ['Checkpoint 956', 'Khóa 282', 'Két sắt tím'],
    directAnswer: [
      '956 và 282 là cách cộng đồng gọi tắt các dạng khóa checkpoint của Facebook theo số đuôi đường dẫn kiểm tra. Màn hình két sắt tím thường gắn với dạng 956, yêu cầu xác minh danh tính chặt; các dạng 282 có nhiều biến thể như xác minh bạn bè, giấy tờ, độ tuổi hoặc nội dung. Điểm chung là Meta đang yêu cầu chứng minh tài khoản thuộc về người thật, chính chủ, trước khi cho đăng nhập lại. Thử sai nhiều lần, đổi thiết bị và mạng liên tục hoặc gửi giấy tờ không khớp có thể làm dạng khóa nặng thêm.',
      'Crisis Shield nhận diện đúng dạng checkpoint từ ảnh chụp màn hình, kiểm tra giấy tờ và dấu hiệu chính chủ, hướng dẫn đi đúng luồng xác minh chính thức của Meta. Chúng tôi không yêu cầu mật khẩu, mã xác thực, không dùng công cụ đăng nhập hộ và báo giá riêng sau khi kiểm tra dạng khóa cụ thể.',
    ],
    situationsIntro:
      'Cùng gọi là checkpoint nhưng mỗi màn hình khóa yêu cầu một loại bằng chứng khác nhau. Gửi nhầm loại bằng chứng là lỗi phổ biến nhất.',
    situations: [
      {
        caseName: 'Két sắt tím 956',
        signs: 'Màn hình khóa có hình két sắt màu tím, yêu cầu xác minh danh tính, thường xuất hiện sau đăng nhập bất thường hoặc bị báo cáo.',
        direction: 'Chuẩn bị giấy tờ khớp thông tin tài khoản và đi luồng xác minh danh tính chính thức; tránh thử đăng nhập dồn dập trên nhiều thiết bị.',
      },
      {
        caseName: 'Checkpoint 282 yêu cầu giấy tờ',
        signs: 'Đường dẫn kiểm tra đuôi 282, hệ thống yêu cầu tải giấy tờ tùy thân để xác nhận danh tính.',
        direction: 'Rà mức khớp tên, ngày sinh, ảnh đại diện trước khi tải giấy tờ; ảnh giấy tờ phải rõ, đủ góc.',
      },
      {
        caseName: 'Checkpoint 282 xác minh bạn bè, hoạt động gần đây',
        signs: 'Hệ thống hỏi nhận diện bạn bè, bình luận hoặc hoạt động gần đây trên tài khoản.',
        direction: 'Trả lời dựa trên hoạt động thật của chính chủ; đoán mò sai nhiều lần làm giảm độ tin cậy của phiên kiểm tra.',
      },
      {
        caseName: 'Checkpoint liên quan độ tuổi, nội dung',
        signs: 'Khóa gắn với nghi ngờ chưa đủ tuổi hoặc nội dung, bình luận bị hệ thống gắn cờ.',
        direction: 'Giấy tờ chứng minh độ tuổi và rà soát nội dung liên quan; hướng xử lý khác checkpoint danh tính thông thường.',
      },
      {
        caseName: 'Checkpoint lặp lại sau khi vừa mở',
        signs: 'Mở được một thời gian ngắn rồi bị khóa lại khi đăng nhập thiết bị mới, đổi mạng hoặc hoạt động bất thường.',
        direction: 'Ổn định thiết bị, mạng đăng nhập, cập nhật thông tin chính chủ và bật bảo mật hai lớp sau khi mở.',
      },
    ],
    stepsIntro:
      'Checkpoint là cổng kiểm tra của Meta, không phải lỗi có thể bỏ qua bằng đăng nhập hộ. Cách xử lý đúng là cung cấp đúng bằng chứng hệ thống đang yêu cầu.',
    steps: [
      'Kiểm tra ca: bạn gửi ảnh chụp màn hình khóa, đường dẫn kiểm tra nếu thấy, và mô tả hoạt động trước khi bị khóa.',
      'Nhận diện dạng checkpoint và loại bằng chứng Meta yêu cầu: giấy tờ, video selfie, bạn bè, độ tuổi hay nội dung.',
      'Rà dấu hiệu chính chủ: thông tin tài khoản, giấy tờ khớp, thiết bị và mạng thường dùng.',
      'Chuẩn bị và gửi bằng chứng qua luồng kiểm tra chính thức do chính bạn thao tác.',
      'Theo dõi kết quả: bị từ chối thì đọc thông báo, sửa đúng điểm thiếu, không thử dồn dập làm phiên kiểm tra xấu đi.',
      'Sau khi mở: đổi mật khẩu, bật xác thực hai yếu tố, kiểm tra phiên đăng nhập và thông tin liên kết.',
    ],
    documents: [
      'Ảnh chụp màn hình checkpoint, thấy rõ biểu tượng và nội dung yêu cầu.',
      'Giấy tờ tùy thân khớp tên, ngày sinh trên tài khoản nếu dạng khóa yêu cầu.',
      'Thiết bị, mạng và trình duyệt thường dùng đăng nhập trước khi bị khóa.',
      'Thông tin hoạt động gần đây trên tài khoản nếu hệ thống hỏi xác minh bạn bè.',
    ],
    mistakes: [
      'Thử đăng nhập liên tục trên nhiều thiết bị, nhiều mạng trong thời gian ngắn.',
      'Đoán mò câu hỏi xác minh bạn bè, hoạt động gần đây.',
      'Gửi giấy tờ không khớp tên, ngày sinh trên tài khoản.',
      'Đưa mật khẩu, mã xác thực cho dịch vụ hứa mở checkpoint không cần giấy tờ.',
      'Dùng công cụ đăng nhập tự động, đổi IP liên tục làm hệ thống nghi ngờ thêm.',
    ],
    faqs: [
      {
        question: 'Checkpoint 956 két sắt tím có mở được không?',
        answer:
          'Phụ thuộc giấy tờ và dấu hiệu chính chủ có khớp tài khoản hay không. Đây là dạng xác minh chặt; chuẩn bị đúng hồ sơ ngay từ đầu quan trọng hơn thử nhiều lần.',
      },
      {
        question: 'Khóa 282 và 956 khác nhau thế nào?',
        answer:
          '956 thường gắn màn hình két sắt tím và xác minh danh tính chặt. 282 có nhiều biến thể yêu cầu bằng chứng khác nhau. Nhận diện đúng dạng từ màn hình khóa mới chọn đúng hướng xử lý.',
      },
      {
        question: 'Không có giấy tờ khớp tên tài khoản thì sao?',
        answer:
          'Cần đánh giá mức lệch và dấu hiệu chính chủ còn lại. Nếu không có cơ sở chứng minh chính chủ, chúng tôi nói rõ giới hạn thay vì nhận ca không có đường xử lý.',
      },
      {
        question: 'Mở checkpoint mất bao lâu?',
        answer:
          'Phụ thuộc thời gian hệ thống Meta xét duyệt bằng chứng, không có mốc chắc chắn cho mọi ca. Chúng tôi báo mốc dự kiến sau khi kiểm tra dạng khóa.',
      },
      {
        question: 'Chi phí xử lý checkpoint là bao nhiêu?',
        answer:
          'Báo riêng theo dạng khóa, giấy tờ có khớp không và lịch sử đã thử xử lý. Điều kiện cọc, hoàn tiền thỏa thuận rõ trước khi làm.',
      },
    ],
    images: [
      { src: '/images/services/checkpoint-956-282.svg', alt: 'Xử lý checkpoint 956 két sắt tím và khóa 282 Facebook', caption: 'Nhận diện đúng dạng checkpoint trước khi gửi bằng chứng' },
    ],
    blogLinks: [
      {
        slug: 'khoa-facebook-282-956-la-gi',
        title: 'Khóa Facebook 282, 956 là gì? Khác vô hiệu hóa vĩnh viễn thế nào?',
        note: 'Phân biệt các dạng khóa checkpoint với vô hiệu hóa.',
      },
      {
        slug: 'giay-to-khong-khop-ten-ngay-sinh-khang-nghi-facebook',
        title: 'Giấy tờ không khớp tên, ngày sinh khi kháng nghị Facebook: xử lý thế nào?',
        note: 'Mức lệch thông tin quyết định đường xác minh.',
      },
      {
        slug: 'facebook-dinh-chi-180-ngay-khang-nghi',
        title: 'Facebook bị đình chỉ 180 ngày: còn kịp kháng nghị không, giấy tờ cần khớp gì?',
        note: 'Nếu màn hình khóa có đếm ngược 180 ngày, đây là dạng khác checkpoint.',
      },
    ],
  },
  {
    slug: 'mat-2fa-email-so-dien-thoai',
    path: '/services/mat-2fa-email-so-dien-thoai',
    cardTitle: 'Mất 2FA, email, số điện thoại Facebook',
    cardDescription:
      'Mất ứng dụng xác thực hai yếu tố, mất email và số điện thoại liên kết: rà dấu hiệu chính chủ còn lại và đi đường khôi phục chính thức.',
    eyebrow: 'Khôi phục tài khoản Facebook · Mất quyền truy cập',
    h1: 'Mất 2FA, email, số điện thoại Facebook',
    metaTitle: 'Mất 2FA, email, số điện thoại Facebook',
    metaDescription:
      'Facebook mất xác thực hai yếu tố, mất email và số điện thoại liên kết, không đăng nhập được: cách rà dấu hiệu chính chủ và khôi phục qua kênh chính thức.',
    keywords: [
      'mất 2fa facebook',
      'mất xác thực hai yếu tố facebook',
      'facebook mất email số điện thoại',
      'không đăng nhập được facebook',
    ],
    publishedAt: '2026-12-26T00:00:00+07:00',
    tags: ['Mất 2FA', 'Mất email', 'Không đăng nhập được'],
    directAnswer: [
      'Mất 2FA, email và số điện thoại liên kết là tình huống mất quyền truy cập khó nhất, vì mọi đường đặt lại mật khẩu thông thường đều gửi mã về đúng những nơi bạn không còn dùng được. Đường còn lại phụ thuộc dấu hiệu chính chủ bạn còn giữ: thiết bị từng đăng nhập, trình duyệt còn phiên, giấy tờ khớp thông tin tài khoản, bạn bè tin cậy hoặc email, số điện thoại cũ có khôi phục lại được từ nhà mạng, nhà cung cấp hay không.',
      'Crisis Shield rà soát toàn bộ dấu hiệu chính chủ còn lại, xác định đường khôi phục chính thức khả thi nhất và hướng dẫn từng bước, đồng thời cảnh báo các dịch vụ hứa lấy lại tài khoản bằng cách yêu cầu mật khẩu, mã OTP. Giá báo riêng sau kiểm tra ca vì khả thi của mỗi hồ sơ khác nhau rất lớn.',
    ],
    situationsIntro:
      'Mất một phương thức xác thực khác hẳn mất tất cả. Phân loại đúng mức mất quyền truy cập quyết định còn đường nào.',
    situations: [
      {
        caseName: 'Mất ứng dụng 2FA, còn email hoặc số điện thoại',
        signs: 'Đổi điện thoại, xóa ứng dụng xác thực, không còn mã dự phòng nhưng vẫn nhận được email hoặc tin nhắn.',
        direction: 'Đi đường đặt lại qua email, số điện thoại còn dùng được và thiết lập lại xác thực hai yếu tố ngay sau khi vào được.',
      },
      {
        caseName: 'Mất email và số điện thoại, còn thiết bị từng đăng nhập',
        signs: 'Không nhận được mã đặt lại nhưng điện thoại, máy tính cũ vẫn còn phiên đăng nhập hoặc lịch sử thiết bị quen thuộc.',
        direction: 'Tận dụng phiên và thiết bị quen thuộc để cập nhật thông tin liên kết trước khi phiên hết hạn.',
      },
      {
        caseName: 'Mất toàn bộ phương thức liên kết, chỉ còn giấy tờ',
        signs: 'Không còn email, số điện thoại, ứng dụng 2FA, thiết bị cũ; chỉ chứng minh được danh tính khớp tài khoản.',
        direction: 'Đi đường xác minh danh tính chính thức nếu tài khoản đủ dấu hiệu chính chủ; nói rõ giới hạn nếu thông tin tài khoản không khớp giấy tờ.',
      },
      {
        caseName: 'Bị hack đổi email, số điện thoại và bật 2FA của kẻ gian',
        signs: 'Email cũ nhận thông báo thay đổi thông tin, mật khẩu bị đổi, mã xác thực gửi về số lạ.',
        direction: 'Đây là ca bị chiếm quyền, ưu tiên thư hoàn tác trong email cũ và trang khôi phục chính thức trong giờ đầu tiên.',
      },
      {
        caseName: 'Quên mật khẩu và không còn thông tin liên kết',
        signs: 'Không nhớ mật khẩu, email đăng ký đã mất, số điện thoại đã đổi chủ.',
        direction: 'Rà khả năng khôi phục lại email, số điện thoại từ nhà cung cấp trước; song song đánh giá dấu hiệu chính chủ trên tài khoản.',
      },
    ],
    stepsIntro:
      'Khôi phục mất quyền truy cập không có đường tắt bỏ qua xác minh chính chủ. Thứ tự đúng là giữ lại mọi dấu hiệu còn dùng được trước khi chúng hết hạn.',
    steps: [
      'Kiểm tra ca: liệt kê những gì còn giữ được — thiết bị, phiên đăng nhập, email, số điện thoại, mã dự phòng, giấy tờ khớp tài khoản.',
      'Ưu tiên đường còn sống: phiên đăng nhập cũ, email hoàn tác, khôi phục email hoặc số điện thoại từ nhà cung cấp.',
      'Xác định đường chính thức khả thi: đặt lại mật khẩu, xác minh danh tính hay kháng nghị chiếm quyền.',
      'Chuẩn bị bằng chứng chính chủ và thực hiện từng bước trên thiết bị quen thuộc do chính bạn thao tác.',
      'Khi vào lại được: đổi mật khẩu, cập nhật email, số điện thoại mới, bật lại 2FA và lưu mã dự phòng an toàn.',
      'Rà soát phiên đăng nhập lạ, ứng dụng liên kết và thông tin khôi phục để không mất quyền lần hai.',
    ],
    documents: [
      'Danh sách email, số điện thoại từng liên kết và tình trạng còn dùng được hay không.',
      'Thiết bị, trình duyệt từng đăng nhập tài khoản.',
      'Giấy tờ tùy thân khớp tên, ngày sinh trên tài khoản.',
      'Ảnh chụp thông báo thay đổi email, mật khẩu nếu nghi bị hack.',
    ],
    mistakes: [
      'Xóa ứng dụng, đăng xuất khỏi thiết bị cũ còn phiên đăng nhập trước khi cập nhật thông tin liên kết.',
      'Đưa mã OTP, mật khẩu cho người hứa lấy lại tài khoản không cần xác minh.',
      'Thử đặt lại mật khẩu dồn dập làm tài khoản bị khóa thêm vì hoạt động bất thường.',
      'Bỏ qua thư hoàn tác trong email cũ khi bị hack đổi thông tin.',
      'Không lưu mã dự phòng sau khi bật lại xác thực hai yếu tố.',
    ],
    faqs: [
      {
        question: 'Mất 2FA và mất cả email, số điện thoại có lấy lại được không?',
        answer:
          'Phụ thuộc dấu hiệu chính chủ còn lại: thiết bị quen thuộc, giấy tờ khớp tài khoản, khả năng khôi phục email hoặc số điện thoại cũ. Kiểm tra ca trước mới kết luận được đường khả thi.',
      },
      {
        question: 'Có cách nào bỏ qua mã xác thực hai yếu tố không?',
        answer:
          'Không có cách hợp lệ bỏ qua xác minh của Meta. Mọi lời hứa bỏ qua 2FA bằng cách yêu cầu mật khẩu, mã OTP đều là dấu hiệu lừa đảo hoặc chiếm quyền thêm.',
      },
      {
        question: 'Số điện thoại cũ đã đổi chủ thì sao?',
        answer:
          'Không nên gửi mã về số không còn của mình. Cần đi đường xác minh chính chủ khác và cập nhật số mới ngay khi vào lại được tài khoản.',
      },
      {
        question: 'Bị hack đổi email, số điện thoại khác mất 2FA thế nào?',
        answer:
          'Bị hack là kẻ gian chủ động đổi thông tin, thường còn thư hoàn tác trong email cũ và cần xử lý khẩn trong giờ đầu. Mất 2FA do đổi thiết bị đi đường đặt lại bình tĩnh hơn.',
      },
      {
        question: 'Chi phí khôi phục mất 2FA, email, số điện thoại là bao nhiêu?',
        answer:
          'Báo riêng sau khi rà dấu hiệu chính chủ còn lại. Ca còn email hoặc thiết bị quen thuộc khác hẳn ca mất toàn bộ phương thức liên kết.',
      },
    ],
    images: [
      { src: '/images/services/mat-2fa-email-so-dien-thoai.svg', alt: 'Khôi phục Facebook mất 2FA, email và số điện thoại liên kết', caption: 'Rà dấu hiệu chính chủ còn lại trước khi chọn đường khôi phục' },
    ],
    blogLinks: [
      {
        slug: 'mat-so-dien-thoai-email-khi-facebook-dinh-chi-180-ngay',
        title: 'Mất số điện thoại, email khi Facebook bị đình chỉ 180 ngày: còn đường nào?',
        note: 'Mất thông tin liên kết trong lúc tài khoản đang đình chỉ.',
      },
      {
        slug: 'facebook-bi-hack-doi-email-so-dien-thoai',
        title: 'Facebook bị hack đổi email, số điện thoại: làm ngay trong giờ đầu tiên',
        note: 'Nếu thông tin bị kẻ gian đổi, xử lý theo hướng chiếm quyền.',
      },
      {
        slug: 'facebook-bi-hack-mat-ca-email-so-dien-thoai',
        title: 'Facebook bị hack mất cả email, số điện thoại: còn dấu hiệu chính chủ nào?',
        note: 'Đánh giá dấu hiệu chính chủ khi mất toàn bộ liên kết.',
      },
    ],
  },
  {
    slug: 'chi-phi-khoi-phuc-facebook',
    path: '/services/chi-phi-khoi-phuc-facebook',
    cardTitle: 'Chi phí khôi phục tài khoản Facebook',
    cardDescription:
      'Yếu tố quyết định giá khôi phục Facebook, quy trình báo giá sau kiểm tra ca và điều kiện cọc, hoàn tiền thỏa thuận rõ trước khi làm.',
    eyebrow: 'Khôi phục tài khoản Facebook · Chi phí và điều kiện',
    h1: 'Chi phí khôi phục tài khoản Facebook',
    metaTitle: 'Chi phí khôi phục tài khoản Facebook',
    metaDescription:
      'Khôi phục tài khoản Facebook giá bao nhiêu phụ thuộc dạng khóa, giấy tờ, lịch sử kháng nghị. Quy trình kiểm tra ca, báo giá riêng và điều kiện cọc rõ ràng.',
    keywords: [
      'chi phí khôi phục facebook',
      'giá mở khóa facebook',
      'mở khóa facebook bao nhiêu tiền',
      'báo giá khôi phục tài khoản facebook',
    ],
    publishedAt: '2026-12-26T00:00:00+07:00',
    tags: ['Chi phí khôi phục', 'Báo giá theo ca', 'Điều kiện cọc'],
    directAnswer: [
      'Crisis Shield không niêm yết một giá chung cho khôi phục tài khoản Facebook, vì chi phí phụ thuộc dạng khóa và hồ sơ của từng ca: đình chỉ 180 ngày còn hạn khác vô hiệu hóa vĩnh viễn, checkpoint giấy tờ khớp khác tài khoản lệch tên, ngày sinh, ca chưa kháng nghị lần nào khác ca đã bị từ chối nhiều vòng. Báo một giá chung cho mọi trường hợp hoặc hứa chắc chắn mở được đều là dấu hiệu cần cảnh giác.',
      'Quy trình của chúng tôi: kiểm tra ca từ ảnh chụp màn hình khóa và thông tin giấy tờ, phân loại dạng khóa và khả thi, sau đó báo giá riêng kèm điều kiện cọc, hoàn tiền thỏa thuận rõ theo từng ca trước khi bắt đầu. Bạn biết tổng chi phí và điều kiện của mình trước khi quyết định, không phát sinh khoản ngoài thỏa thuận. Giá gỡ bài viết là nhóm dịch vụ riêng và được công khai trên trang dịch vụ gỡ bài.',
    ],
    situationsIntro:
      'Năm yếu tố dưới đây quyết định báo giá khôi phục. Gửi đủ thông tin ngay từ đầu giúp báo giá đúng một lần, không báo thấp rồi tăng giá giữa chừng.',
    situations: [
      {
        caseName: 'Dạng khóa và thời hạn còn lại',
        signs: 'Đình chỉ 180 ngày còn nhiều hạn, checkpoint, vô hiệu hóa vĩnh viễn hay mất quyền truy cập.',
        direction: 'Dạng khóa quyết định đường xử lý và khối lượng hồ sơ. Ca sắp hết hạn kháng nghị cần ưu tiên xử lý ngay.',
      },
      {
        caseName: 'Giấy tờ có khớp thông tin tài khoản không',
        signs: 'Tên, ngày sinh, ảnh đại diện trên tài khoản so với giấy tờ tùy thân.',
        direction: 'Giấy tờ khớp giúp hồ sơ đi thẳng. Lệch thông tin cần thêm bước giải trình và đánh giá khả thi.',
      },
      {
        caseName: 'Lịch sử đã tự xử lý trước đó',
        signs: 'Đã kháng nghị mấy lần, bị từ chối vì lý do gì, đã gửi giấy tờ nào.',
        direction: 'Hồ sơ đã bị từ chối cần sửa đúng nguyên nhân, khối lượng việc khác ca chưa gửi lần nào.',
      },
      {
        caseName: 'Tài sản gắn với tài khoản',
        signs: 'Fanpage, BM, tài khoản quảng cáo, nhóm đang phụ thuộc tài khoản bị khóa.',
        direction: 'Ca có tài sản kinh doanh cần thêm bước rà soát quyền quản trị và phương án dự phòng trong lúc chờ xét duyệt.',
      },
      {
        caseName: 'Mức khẩn cấp và kênh theo dõi',
        signs: 'Tài khoản đang chạy quảng cáo, bán hàng, giữ đơn khách hoặc sắp hết hạn kháng nghị.',
        direction: 'Mức khẩn cấp ảnh hưởng thứ tự ưu tiên xử lý và tần suất cập nhật, được nói rõ trong báo giá.',
      },
    ],
    stepsIntro:
      'Báo giá chỉ có ý nghĩa sau khi biết đúng dạng khóa. Quy trình dưới đây bảo đảm bạn biết chi phí và điều kiện trước khi bất kỳ khoản cọc nào được chuyển.',
    steps: [
      'Gửi ảnh chụp màn hình khóa và mô tả ngắn: dạng thông báo, thời hạn còn lại, đã thử xử lý gì.',
      'Kiểm tra ca: phân loại dạng khóa, mức khớp giấy tờ và khả thi qua kênh chính thức.',
      'Báo giá riêng kèm phạm vi công việc, mốc dự kiến, điều kiện cọc và hoàn tiền của ca.',
      'Bạn xác nhận điều kiện rồi mới bắt đầu; không phát sinh khoản ngoài thỏa thuận đã chốt.',
      'Triển khai hồ sơ, cập nhật tiến độ và phản hồi của Meta theo từng mốc.',
      'Kết thúc ca: bàn giao kết quả, hướng dẫn bảo mật lại tài khoản; trường hợp không đạt kết quả xử lý theo đúng điều kiện hoàn tiền đã thỏa thuận.',
    ],
    documents: [
      'Ảnh chụp màn hình khóa hoặc thông báo lỗi đăng nhập.',
      'Thông tin tên, ngày sinh trên tài khoản so với giấy tờ (chưa cần gửi ảnh giấy tờ đầy đủ khi kiểm tra ca).',
      'Lịch sử kháng nghị, xác minh đã thử và thông báo phản hồi của Meta.',
      'Danh sách Fanpage, BM, tài khoản quảng cáo gắn với tài khoản nếu có.',
    ],
    mistakes: [
      'Chọn dịch vụ chỉ vì giá rẻ nhất mà không hỏi điều kiện cọc, hoàn tiền và phạm vi công việc.',
      'Chuyển tiền cho bên hứa chắc chắn mở khóa, cam kết thời gian tuyệt đối thay Meta.',
      'Đưa mật khẩu, mã xác thực như một phần của thỏa thuận giá.',
      'Không hỏi rõ giá đã gồm mấy vòng kháng nghị, bổ sung hồ sơ hay chưa.',
      'So giá khôi phục tài khoản với giá gỡ bài viết, hai nhóm dịch vụ hoàn toàn khác nhau.',
    ],
    faqs: [
      {
        question: 'Khôi phục tài khoản Facebook giá bao nhiêu?',
        answer:
          'Không có một giá chung. Giá phụ thuộc dạng khóa, thời hạn kháng nghị, giấy tờ có khớp không và lịch sử đã bị từ chối. Gửi ảnh chụp màn hình khóa để kiểm tra ca và nhận báo giá riêng.',
      },
      {
        question: 'Vì sao không công khai bảng giá khôi phục như gỡ bài?',
        answer:
          'Gỡ bài phân loại được theo nền tảng và dạng vi phạm nên niêm yết được. Khôi phục phụ thuộc hồ sơ từng tài khoản và quyết định xét duyệt của Meta, niêm yết giá chung sẽ gây hiểu nhầm cho cả hai phía.',
      },
      {
        question: 'Điều kiện cọc và hoàn tiền thế nào?',
        answer:
          'Thỏa thuận rõ theo từng ca trước khi làm: mức cọc, mốc thanh toán còn lại và trường hợp hoàn tiền. Bạn xác nhận điều kiện của ca mình rồi mới bắt đầu.',
      },
      {
        question: 'Kiểm tra ca có mất phí không?',
        answer:
          'Gửi ảnh chụp màn hình khóa qua Zalo để phân loại dạng khóa và nhận báo giá. Nếu ca không có đường xử lý khả thi, chúng tôi nói rõ thay vì nhận tiền.',
      },
      {
        question: 'Giá có phát sinh giữa chừng không?',
        answer:
          'Phạm vi công việc và tổng chi phí được chốt trong báo giá của ca. Nếu tình huống thay đổi bản chất, ví dụ phát hiện tài sản Fanpage/BM liên quan, phần việc mới chỉ làm khi bạn xác nhận.',
      },
    ],
    images: [
      { src: '/images/services/chi-phi-khoi-phuc-facebook.svg', alt: 'Chi phí khôi phục tài khoản Facebook báo giá sau kiểm tra ca', caption: 'Biết tổng chi phí và điều kiện trước khi bắt đầu' },
    ],
    blogLinks: [
      {
        slug: 'khoi-phuc-tai-khoan-facebook-bi-khoa',
        title: 'Cách lấy lại tài khoản Facebook bị khóa 180 ngày',
        note: 'Hiểu dạng khóa của mình trước khi hỏi giá.',
      },
      {
        slug: 'khoa-facebook-282-956-la-gi',
        title: 'Khóa Facebook 282, 956 là gì? Khác vô hiệu hóa vĩnh viễn thế nào?',
        note: 'Dạng khóa là yếu tố đầu tiên quyết định báo giá.',
      },
      {
        slug: 'facebook-bi-hack-doi-email-so-dien-thoai',
        title: 'Facebook bị hack đổi email, số điện thoại: làm ngay trong giờ đầu tiên',
        note: 'Ca bị chiếm quyền cần xử lý khẩn trước khi bàn chi phí dài hạn.',
      },
    ],
  },
];

export function getServicePage(slug: string): ServicePage {
  const page = servicePages.find((item) => item.slug === slug);
  if (!page) {
    throw new Error(`Unknown service page: ${slug}`);
  }
  return page;
}
