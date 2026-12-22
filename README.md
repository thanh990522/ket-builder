# KET Builder

[**Mở KET Builder trên GitHub Pages**](https://thanh990522.github.io/ket-builder/)

## Học trực tuyến trên GitHub Pages

Bản công khai chạy trong trình duyệt, không cần tài khoản. Học liệu, đáp án, lời thoại và tệp nghe có trong kho công khai. Chỉ dùng để luyện tập. Người dùng có thể xem mã nguồn, thay đổi đồng hồ máy và xóa dữ liệu trình duyệt.

- Nhập tên hoặc biệt danh rồi chọn **Lưu tên**. Hồ sơ đầu tiên giữ lại lịch sử đã có trên trình duyệt. Chọn **Đổi người học → Thêm người học** nếu dùng chung máy. Đổi tên giữ lại dữ liệu, tạo hồ sơ mới bắt đầu từ 0. Mỗi tab tiếp tục dùng hồ sơ đang mở, khi tải lại sẽ dùng hồ sơ được chọn gần nhất. Hồ sơ trên máy không có mật khẩu, ai dùng chung trình duyệt cũng có thể xem.
- [**Tiến độ**](https://thanh990522.github.io/ket-builder/#progress) hiển thị số bài đã hoàn thành trên tổng 60 bài và phần trăm tương ứng. Tính một lần cho mỗi bài Ngữ pháp đã nộp (18 bài) hoặc mỗi bài Booster đã nộp cả Practice và Exam task (42 bài). Bài đang học, từng phần Booster, đề Collins đủ 4 kỹ năng, Homework và tỉ lệ trả lời đúng có thống kê riêng.
- Chọn **Bài học** để học English Grammar for KET, hoặc [**Luyện đề**](https://thanh990522.github.io/ket-builder/#collins) để luyện 8 đề Collins không bấm giờ.
- Chọn **Homework → Tạo bài** để đặt thời lượng và hạn nộp theo giờ Việt Nam. Sao chép liên kết gửi cho học sinh. Liên kết chứa thiết lập của bài, nên tránh dùng tên riêng hoặc thông tin cá nhân. Bấm giờ khi học sinh chọn **Bắt đầu tính giờ**. Mở cùng liên kết sẽ tìm lại lượt làm bài trong trình duyệt này.
- **Tiến độ** và bản ghi Speaking lưu trong IndexedDB trên thiết bị hiện tại. Xóa dữ liệu trang web hoặc kết thúc phiên ẩn danh có thể làm mất bài. Sau khi nộp hoặc khi xem lại, chọn **Tải kết quả CSV** để gửi thủ công cho giáo viên. CSV gồm tên đã lưu, câu trả lời và điểm từng câu, không gồm bản ghi. Hãy dùng kênh riêng khi gửi kết quả.
- Bản công khai không đồng bộ tài khoản, điểm hay thao tác quản trị giữa nhiều thiết bị. Dùng bản máy chủ bên dưới cho lớp học có quản lý tập trung.

### [Vocabulary theo chủ đề](https://thanh990522.github.io/ket-builder/#vocabulary)

Chọn **Bài học → Vocabulary**. Trên điện thoại, mở **Chủ đề** để đổi nhóm hoặc tìm bằng tiếng Anh và tiếng Việt có dấu hoặc không dấu. Chạm vào thẻ để xem phiên âm IPA Anh–Anh, loại từ, nghĩa và câu ví dụ. Dùng hai nút mũi tên hoặc phím ← và → để chuyển thẻ. Nút nghe chỉ hiện khi trình duyệt có giọng đọc tiếng Anh Anh.

- **Đánh dấu đã nhớ** lưu kết quả tự đánh giá theo từng hồ sơ và chủ đề. Có thể bỏ dấu, trộn thẻ hoặc chỉ ôn từ chưa nhớ. Khi mở lại, trình duyệt nhớ thẻ đã chọn gần nhất của mỗi người.
- **Tiến độ → Thẻ từ đã nhớ** thống kê riêng số lượng và phần trăm thẻ đã đánh dấu. Phần này không cộng vào 60 bài Ngữ pháp và Booster. Bản máy chủ cũng hiển thị số thẻ đã nhớ trong phần quản lý học sinh.
- Danh sách chỉ lấy từ **KET Vocabulary List, UCLES, June 2009, Appendix 3 · Topic Lists**, trang 20–28. Giữ đủ 25 nhóm và 1.049 mục theo chủ đề, kể cả từ lặp. Tách các dạng viết gộp, các tháng và các thứ trong tuần thành tổng cộng 1.100 thẻ. Trong [dữ liệu thẻ](data/vocabulary.json), trường `source` giữ nguyên mục từ trong sách. Lời giải nghĩa, phiên âm, thông tin ngữ pháp bổ sung và ví dụ được soạn cho website.

### [A2 Key Exam Booster theo chủ đề](https://thanh990522.github.io/ket-builder/#booster)

Chọn **Bài học → Exam Booster · Theo chủ đề**. Dùng **Mọi chủ đề** để chọn thẳng một chủ đề. Bạn có thể lọc tiếp theo kỹ năng hoặc tìm bằng tiếng Anh, tiếng Việt có dấu hoặc không dấu. Có 42 bài học thuộc 21 chủ đề. Mỗi bài có hai nút với tiến độ và điểm riêng.

- **Practice** gồm 125 phần luyện từ trang 12–95 và 14 phần ôn “Think about it” từ trang 96–103. Có 996 ô trả lời khác nhau, gồm 955 ô tự chấm và 41 ô tự luận. Học sinh có thể kiểm tra từng phần, lưu nháp, xem lại và chuyển sang Exam task sau khi nộp. Khi kiểm tra, trang cuộn đến câu sai đầu tiên. Nhấn tiêu đề danh sách lựa chọn để thu gọn hoặc mở lại. [Bảng đối chiếu theo trang và chủ đề](data/practice/coverage.md) ghi chi tiết cách đếm và những phần dùng chung.
- **Exam task** có 181 câu tự chấm gồm 90 câu Reading, 75 câu Listening và 16 câu nghe bổ trợ. Sáu bài Writing có bài mẫu sau khi nộp. Sáu bài Speaking hỗ trợ thu âm. Mở **Khởi động** để xem thẻ từ vựng, bài sửa lỗi và Exam tips.
- Điểm hiển thị trong bài, tiến độ và báo cáo dùng cùng quy tắc chấm hiện tại, kể cả khi bổ sung cách viết hợp lệ cho câu trả lời cũ. Nội dung đã nộp được giữ nguyên.
- Có thể nghe Track 1 và 2 khi làm bài 3 ở trang 23 và 27 trong Practice. Sau khi nộp, chọn **Xem trong lời thoại** để tìm đoạn được tô sáng. Hai bài nghe này vẫn nằm trong Exam task của bài đọc tương ứng để giữ cách tính điểm cũ.
- [Cambridge University Press & Cambridge Assessment](https://www.cambridge.org/a2keybooster) phát hành Classroom Audio cho ấn bản thứ hai dưới dạng tệp ZIP. [Danh mục audio](data/booster/audio/manifest.json) ghi nguồn, thời lượng và mã kiểm tra từng tệp. Các tệp MP3 được tách nguyên vẹn để phát trực tiếp từ website. Track 00 là thông báo bản quyền. Track 01–02 đi kèm bài đọc, Track 03–17 dành cho 15 bài Listening.
- Mỗi bài dùng số trang bắt đầu làm mã tham chiếu. Trên máy chủ, giáo viên mở **Quản trị → Booster Practice** hoặc **Quản trị → Exam Booster** để đặt hạn và đóng hoặc mở riêng từng bài. Các lượt học tự do không có đồng hồ đếm ngược.

### Liên kết sau khi đổi tên

Địa chỉ mới là [thanh990522.github.io/ket-builder/](https://thanh990522.github.io/ket-builder/). Với liên kết Homework đã gửi trước đây, thay phần đường dẫn trước dấu `#` bằng địa chỉ mới và giữ nguyên toàn bộ phần từ dấu `#` trở đi. Nếu đã lưu bài trên máy, giáo viên cũng có thể chọn **Homework → Liên kết** để sao chép lại. Học sinh nên mở bằng cùng trình duyệt và hồ sơ đã dùng để làm bài.

### Cập nhật GitHub Pages

GitHub Pages xuất bản từ thư mục gốc của nhánh `main`. Chạy `npm ci`, `npm test` và `npm run build:pages` trước khi đưa các thay đổi lên GitHub. Commit cả `index.html`, `.nojekyll` và `site/` cùng với mã nguồn và học liệu. Các đường dẫn tương đối hỗ trợ cả đường dẫn con `/ket-builder/`. Tránh phục vụ toàn bộ thư mục làm việc bằng máy chủ tĩnh vì có thể để lộ tệp riêng trên máy.

## Bản máy chủ lớp học

Website lớp học A2 Key bằng tiếng Việt. Ứng dụng dùng React, Vite, Express và SQLite trên một máy chủ. Bản thử trong Cloud đã được kiểm tra trên Node.js 24.

### Khởi động máy chủ

Trong thư mục dự án, chạy các lệnh sau.

```sh
npm ci
npm run build
npm test
npm start
```

Truy cập http://localhost:3000 trên máy chủ. Biến môi trường `PORT` đổi cổng. Dùng `npm run dev` để tạo lại giao diện và khởi động sau khi chỉnh sửa.

### Hướng dẫn giáo viên trên máy chủ

1. Chọn ảnh đại diện → **Quản trị giáo viên**. Dùng tên đăng nhập `admin`. Khi tạo cơ sở dữ liệu mới, ứng dụng lấy mật khẩu từ `ADMIN_PASSWORD` nếu có, hoặc tạo mật khẩu ngẫu nhiên và lưu trong `.local/admin-password.txt` trên máy chủ. Thiết lập biến sau khi đã tạo tài khoản sẽ không thay mật khẩu hiện có.
2. Trong **Bài học** và **Luyện đề**, dùng nút khóa để đóng hoặc mở. Biểu tượng cài đặt dùng để đổi tên, đặt hạn theo giờ Việt Nam hoặc đính kèm tài liệu cho bài học. Giáo viên cũng có thể thêm PDF và ghi chú vào mục Tài liệu bổ sung.
3. **Homework** ban đầu trống. Nút **Giao bài** tạo đề tự luyện cho cả lớp hoặc một học sinh đã đăng ký. Chọn một đề Collins hoặc một kỹ năng, thời lượng từ 1 đến 240 phút và hạn nộp tùy chọn. Mỗi học sinh làm một lần. Khi bắt đầu, đồng hồ chạy cả khi đóng trình duyệt. Máy chủ tự nộp bản đã lưu khi hết thời gian hoặc đến hạn, tùy thời điểm nào sớm hơn. Đóng bài ngăn lưu và bắt đầu lượt mới. Thao tác này không tạm dừng đồng hồ. Hạn nộp ở Bài học và Luyện đề cũng tự chốt bài dở dang.
4. **Học sinh** hiển thị số bài và phần trăm hoàn thành, số đề hoàn thành, Homework, tỉ lệ đúng và lịch sử. Chọn học sinh, lọc loại bài, bấm **Xem lại** để xem câu trả lời, nghe bản ghi và gửi nhận xét. Tỉ lệ đúng lấy tổng câu đúng chia tổng câu có chấm tự động ở các lượt nộp, tính cả câu bỏ trống. Bài viết, nói và câu cần diễn đạt tự do được giáo viên nhận xét riêng.
5. Trong **Audio**, chọn đề và nghe từng phần. Để thay một đoạn riêng, chọn **Tải MP3 lên** hoặc **Chọn từ Drive**. Mỗi MP3 tối đa 60 MB. **Nhập nhiều MP3** cho phép xem và sửa đề xuất ghép theo số track hoặc tên đề, kỹ năng và số phần. Mỗi đề dùng 7 số track liên tiếp, gồm 5 Listening rồi 2 Speaking. Kiểm tra phần thi trước khi lưu. Bản thay được lưu trên máy chủ và sử dụng cho cả lần làm lẫn lần chữa bài.

### Hướng dẫn học sinh trên máy chủ

- Nhập tên ở đầu trang để giáo viên nhận ra bài làm. Chọn **Đổi tên** để cập nhật tên hiển thị. Chọn ảnh đại diện → **Tạo tài khoản** để giữ bài đang làm trên thiết bị này, nhận Homework và đăng nhập từ máy khác. Phiên khách gắn với cookie trình duyệt. Đăng nhập vào tài khoản đã có không gộp bài của khách.
- Vào **Bài học** và chọn trực tiếp từ **Lesson 1** đến **Lesson 18**. Lọc theo trạng thái để tìm bài đang học hoặc đã hoàn thành. Nút **Trình chiếu** mở toàn màn hình. Dùng phím ← và → để chuyển slide hoặc chọn số slide để tìm chủ đề. **Xem đáp án** chỉ bật lời giải cho câu hỏi nhanh. Chọn **Practice** và số Exercise để làm bài ngay trong Lesson.
- **Kiểm tra** xem đúng sai của riêng Exercise có đáp án tự động và cho phép sửa tiếp. **Nộp bài** chốt toàn bộ Lesson, mở gợi ý đáp án cho các bài tự luận và ghi nhận kết quả. Để tiếp tục sau, chờ trạng thái **Đã lưu** hoặc dùng nút quay lại. Phần đang xem được ghi nhớ trên trình duyệt hiện tại.
- **Luyện đề** cho phép làm cả đề hoặc từng kỹ năng, không đếm ngược. Tua, phát lại và chọn tốc độ từ 0,5× đến 2×. Sau khi nộp, chọn Listening rồi **Xem trong lời thoại** để đến phần đánh dấu. Với Speaking, dùng micro trên HTTPS hoặc localhost, hoặc tải bản ghi âm tối đa 25 MB.
- **Tiến độ** lưu bài làm và nhận xét. Học sinh có thể xem lại bài đã nộp sau khi giáo viên đóng bài.

## Slide bài giảng

- [Xem Lesson 1](https://thanh990522.github.io/ket-builder/#grammar/1/ly-thuyet) hoặc [Lesson 10](https://thanh990522.github.io/ket-builder/#grammar/10/ly-thuyet). Thay số Lesson trong liên kết bằng số từ 1 đến 18.
- Giáo trình có 44 slide với 176 thẻ kiến thức và 44 câu hỏi nhanh. Nội dung được biên soạn lại theo chủ điểm. Sửa tiêu đề, công thức, giải thích, ví dụ, mẹo và câu hỏi trong `data/decks.json`. Dùng dấu sao theo cặp để nhấn mạnh từ trong ví dụ.
- Từng Lesson có văn bản bài tập trong `data/lessons/<số>.json` và gợi ý tự luận trong `data/solutions/<số>.json`. Thứ tự Exercise và câu khớp mã đáp án trong `data/grammar.js`. Chạy `npm test` để kiểm tra sau khi chỉnh sửa, rồi xây dựng lại bản triển khai.

## Học liệu và giới hạn

| Học liệu | Phạm vi |
| --- | --- |
| English Grammar for KET | Lesson 1–18, 304 bài tập |
| Collins A2 Key for Schools | 8 đề, 440 câu Reading và Listening tự chấm, 200 đoạn đánh dấu trong lời thoại |

Giáo trình ngữ pháp có 2.621 ô trả lời được chấm theo đáp án. Phần còn lại có ô tự luận và đáp án sách để đối chiếu.

Học sinh làm đề Collins trực tiếp trên web. Mỗi thư mục `data/collins/<số đề>/` chứa nội dung `paper.json` và các tranh cần thiết cho Listening, Writing và Speaking. Trong văn bản điền từ, mỗi ký tự `#` là một ô trả lời. Ô đầu tiên của email là ví dụ đã điền. Các đáp án vẫn dùng mã câu cố định để giữ tương thích với bài đã lưu.

Câu hỏi, đáp án và lời thoại được nhận dạng từ bản quét nên có thể còn lỗi, đặc biệt ở bảng, chỗ trống và các từ gạch chân. Với Test 6 Listening câu 6, ứng dụng chấp nhận cả 6.700 theo đáp án và 7.000 theo lời thoại.

8 MP3 Listening trọn đề từ [thư mục Collins](https://drive.google.com/drive/folders/1d5RvVaGGuXR7UKG3hQB99F9pjvF2yhov) được lưu nguyên bản tại `data/listening`. Bản ghi được phát từ máy chủ với hỗ trợ HTTP Range. ID tệp, mã kiểm tra SHA-256 và mốc thời gian tính bằng giây nằm trong `data/listening.json`. Năm mốc đầu chỉ vị trí bắt đầu từng phần và mốc cuối chỉ thời lượng tệp. Trình phát dùng thanh tua riêng cho từng Part. Khi làm bài, chế độ tự chuyển phần được bật mặc định cho các phần gốc liên tiếp. Khi chữa bài, trình phát dừng cuối phần. Có thể dùng nút Phát lại hoặc thay đổi tốc độ bất cứ lúc nào.

Thư mục Drive không có bản thu Speaking. Học sinh đọc câu hỏi dành cho thí sinh B và ghi âm câu trả lời. Bản máy chủ cho phép giáo viên gắn thêm MP3 cho từng phần Speaking. Học sinh không cần kết nối Drive để phát bản nghe có sẵn. Để nhập thêm từ Drive, máy chủ cần có quyền truy cập drive.google.com và drive.usercontent.google.com.

## Vận hành

- Lưu trữ bền vững và bảo mật thư mục `DATA_DIR` (mặc định `.local`). Thư mục chứa SQLite, mật khẩu khởi tạo nếu có, tệp bổ sung và bản ghi của học sinh. Dừng máy chủ trước khi sao chép cả thư mục để sao lưu. Không đưa dữ liệu này vào Git.
- `npm test` chạy trên dữ liệu tạm. Nếu kiểm tra thủ công, có thể chạy `DATA_DIR=/tmp/ket-builder-demo PORT=3100 npm start` cho lớp thử riêng.
- Mã nguồn và học liệu trong thư mục dự án là phần riêng với cấu hình Cloud. Bản nháp cấu hình không tự sao lưu mã nguồn. Trước khi dùng với lớp thật, bố trí máy chủ HTTPS có lưu trữ lâu dài và giới hạn truy cập cho lớp. Bản này cho phép khách dùng bài đang mở và tự đăng ký học sinh. Chỉ phân phối học liệu trong phạm vi được phép.
