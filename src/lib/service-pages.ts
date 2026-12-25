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
        slug: 'facebook-dinh-chi-180-ngay-khang-nghi',
        title: 'Facebook bị đình chỉ 180 ngày: còn kịp kháng nghị không, giấy tờ cần khớp gì?',
        note: 'Đọc trước nếu thông báo của bạn ghi rõ thời hạn 180 ngày.',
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
        slug: 'khung-hoang-truyen-thong-24-gio-dau',
        title: 'Khủng hoảng truyền thông doanh nghiệp: 24 giờ đầu làm gì, không làm gì?',
        note: 'Khi nội dung tiêu cực đang lan nhanh và cần phản ứng truyền thông.',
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

];

export function getServicePage(slug: string): ServicePage {
  const page = servicePages.find((item) => item.slug === slug);
  if (!page) {
    throw new Error(`Unknown service page: ${slug}`);
  }
  return page;
}
