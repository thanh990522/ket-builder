# KET Builder

[**Mở KET Builder trên GitHub Pages**](https://thanh990522.github.io/ket-builder/)

## Hai cấp độ KET và PET

Nút **KET A2 · PET B1** ở đầu trang đổi cả sáu mục sang cấp độ đang chọn. Trình duyệt nhớ cấp độ dùng gần nhất của từng người học.

| Mục | KET (A2 Key) | PET (B1 Preliminary) |
| --- | --- | --- |
| Ngữ pháp | 18 bài, 44 slide, 304 bài tập | 30 bài, 60 slide, 183 bài tập |
| Exam Booster | 21 chủ đề, 42 bài | 24 chủ đề, 45 bài |
| Từ vựng | 25 nhóm, 1.100 thẻ | 23 nhóm, 1.959 thẻ |
| Luyện đề | 8 đề Collins | [11 đề](#gói-đề-pet) gồm 4 Collins, 4 Extra và 3 Booster |
| Tiến độ | Tính trên 60 bài | Tính trên 75 bài |

- Điểm, tiến độ và thẻ đã nhớ của hai cấp độ tính riêng. Bài KET đã làm trước đây giữ nguyên. Chuông thông báo hiện tin của cả hai cấp độ và mở đúng cấp độ khi bấm vào.
- Liên kết [`#pet`](https://thanh990522.github.io/ket-builder/#pet) mở thẳng phần PET. Có thể thêm tên mục, ví dụ [`#pet/booster`](https://thanh990522.github.io/ket-builder/#pet/booster), [`#pet/vocabulary`](https://thanh990522.github.io/ket-builder/#pet/vocabulary), [`#pet/collins`](https://thanh990522.github.io/ket-builder/#pet/collins) hoặc [`#pet/grammar/13/ly-thuyet`](https://thanh990522.github.io/ket-builder/#pet/grammar/13/ly-thuyet). Liên kết không có `pet` mở như trước.
- Nguồn, cách soạn và giới hạn của phần PET nằm ở mục [Học liệu PET](#học-liệu-pet).

## Bố cục vừa màn hình

Mỗi màn hình hiển thị trọn trong cửa sổ trình duyệt, không cuộn trang. Trình duyệt tự chọn cỡ chữ và số cột theo kích thước màn hình. Nếu một phần dài hơn một màn hình, nội dung được chia thành nhiều trang.

- Lật trang bằng nút **Trang sau**, các chấm ở cuối màn hình, con lăn chuột, thao tác vuốt hoặc phím Page Up và Page Down.
- Trên điện thoại, bài đọc hoặc lời thoại và câu hỏi nằm ở hai thẻ. Nút ⓘ mở lại đề bài.
- Đã đo ở các cỡ 1920×945, 1366×657, 1280×585, 1024×695, 768×954, 390×664, 375×553, 360×640 và 844×390 cho cả hai cấp độ, gồm cả bài đang làm và bài đã chấm.
- Hình minh hoạ trong `data/art` là bộ [Fluent Emoji 3D](https://github.com/microsoft/fluentui-emoji) của Microsoft, giấy phép MIT. Tên tệp là mã Unicode của biểu tượng. Slide và thẻ từ chọn hình bằng trường `art`. Khi dùng biểu tượng mới, thêm tệp WebP tương ứng rồi chạy `npm test`.

## Học trực tuyến trên GitHub Pages

Bản công khai chạy trong trình duyệt, không cần tài khoản. Học liệu, đáp án, lời thoại và tệp nghe có trong kho công khai. Chỉ dùng để luyện tập. Người dùng có thể xem mã nguồn, thay đổi đồng hồ máy và xóa dữ liệu trình duyệt.

- Nhập tên hoặc biệt danh rồi chọn **Lưu tên**. Hồ sơ đầu tiên giữ lại lịch sử đã có trên trình duyệt. Bấm vào ảnh đại diện rồi chọn **Thêm người học** nếu dùng chung máy. Đổi tên giữ lại dữ liệu, tạo hồ sơ mới bắt đầu từ 0. Mỗi tab tiếp tục dùng hồ sơ đang mở, khi tải lại sẽ dùng hồ sơ được chọn gần nhất. Hồ sơ trên máy không có mật khẩu, ai dùng chung trình duyệt cũng có thể xem.
- [**Tiến độ**](https://thanh990522.github.io/ket-builder/#progress) hiển thị số bài đã hoàn thành của cấp độ đang mở và phần trăm tương ứng. KET có 60 bài, PET có 75 bài. Tính một lần cho mỗi bài Ngữ pháp đã nộp (18 hoặc 30 bài) hoặc mỗi bài Booster đã nộp cả Practice và Exam task (42 hoặc 45 bài). Bài đang học, từng phần Booster, đề thi đủ 4 kỹ năng, Homework và tỉ lệ trả lời đúng có thống kê riêng.
- Chọn **Ngữ pháp** để học English Grammar for KET hoặc PET, hoặc **Luyện đề** để mở trực tiếp [đề KET](https://thanh990522.github.io/ket-builder/#ket/tests) và [đề PET](https://thanh990522.github.io/ket-builder/#pet/tests). Chỉ Homework có đồng hồ đếm ngược.
- Chọn **Homework → Tạo bài** để đặt thời lượng và hạn nộp theo giờ Việt Nam. Bài lấy từ các đề của cấp độ đang mở. Sao chép liên kết gửi cho học sinh. Liên kết chứa thiết lập của bài, nên tránh dùng tên riêng hoặc thông tin cá nhân. Bấm giờ khi học sinh chọn **Bắt đầu tính giờ**. Mở cùng liên kết sẽ tìm lại lượt làm bài trong trình duyệt này.
- **Tiến độ** và bản ghi Speaking lưu trong IndexedDB trên thiết bị hiện tại. Xóa dữ liệu trang web hoặc kết thúc phiên ẩn danh có thể làm mất bài. Sau khi nộp hoặc khi xem lại, chọn **Tải kết quả CSV** để gửi thủ công cho giáo viên. CSV gồm tên đã lưu, câu trả lời và điểm từng câu, không gồm bản ghi. Hãy dùng kênh riêng khi gửi kết quả.
- Bản công khai không đồng bộ tài khoản, điểm hay thao tác quản trị giữa nhiều thiết bị. Dùng bản máy chủ bên dưới cho lớp học có quản lý tập trung.

### [Vocabulary theo chủ đề](https://thanh990522.github.io/ket-builder/#vocabulary)

Chọn **Từ vựng**. Trên điện thoại, mở danh sách chủ đề ở đầu trang để đổi nhóm. Có thể tìm bằng tiếng Anh và tiếng Việt có dấu hoặc không dấu. Chạm vào thẻ để xem phiên âm IPA Anh–Anh, loại từ, nghĩa và câu ví dụ. 826 thẻ KET và 1.743 thẻ PET có hình riêng, các thẻ còn lại dùng hình của chủ đề. Dùng hai nút mũi tên hoặc phím ← và → để chuyển thẻ. Nút nghe chỉ hiện khi trình duyệt có giọng đọc tiếng Anh Anh.

- **Đánh dấu đã nhớ** lưu kết quả tự đánh giá theo từng hồ sơ và chủ đề. Có thể bỏ dấu, trộn thẻ hoặc chỉ ôn từ chưa nhớ. Khi mở lại, trình duyệt nhớ thẻ đã chọn gần nhất của mỗi người.
- **Tiến độ → Thẻ từ đã nhớ** thống kê riêng số lượng và phần trăm thẻ đã đánh dấu. Phần này không cộng vào số bài Ngữ pháp và Booster. Bản máy chủ cũng hiển thị số thẻ đã nhớ trong phần quản lý học sinh.
- Danh sách KET chỉ lấy từ **KET Vocabulary List, UCLES, June 2009, Appendix 3 · Topic Lists**, trang 20–28. Giữ đủ 25 nhóm và 1.049 mục theo chủ đề, kể cả từ lặp. Tách các dạng viết gộp, các tháng và các thứ trong tuần thành tổng cộng 1.100 thẻ. Trong [dữ liệu thẻ](data/vocabulary.json), trường `source` giữ nguyên mục từ trong sách. Lời giải nghĩa, phiên âm, thông tin ngữ pháp bổ sung và ví dụ được soạn cho website.
- Danh sách PET lấy từ **B1 Preliminary and Preliminary for Schools Vocabulary List, CUPA, August 2025, Appendix 2 · Topic Lists**, trang 42–52, đủ 23 nhóm. 984 thẻ đã có ở KET. Nút **Từ mới so với KET** chỉ để lại 975 thẻ còn lại.

### [A2 Key Exam Booster theo chủ đề](https://thanh990522.github.io/ket-builder/#booster)

Chọn **Exam Booster** rồi chọn một trong 21 chủ đề. Bạn có thể lọc theo kỹ năng hoặc tìm bằng tiếng Anh, tiếng Việt có dấu hoặc không dấu. Có 42 bài học, mỗi bài có hai nút với tiến độ và điểm riêng.

- **Practice** gồm 125 phần luyện từ trang 12–95 và 14 phần ôn “Think about it” từ trang 96–103. Có 996 ô trả lời khác nhau, gồm 955 ô tự chấm và 41 ô tự luận. Học sinh có thể kiểm tra từng phần, lưu nháp, xem lại và chuyển sang Exam task sau khi nộp. Khi kiểm tra, bài tự lật đến câu sai đầu tiên. [Bảng đối chiếu theo trang và chủ đề](data/practice/coverage.md) ghi chi tiết cách đếm và những phần dùng chung.
- **Exam task** có 181 câu tự chấm gồm 90 câu Reading, 75 câu Listening và 16 câu nghe bổ trợ. Sáu bài Writing có bài mẫu sau khi nộp. Sáu bài Speaking hỗ trợ thu âm. Mở **Khởi động** để xem thẻ từ vựng, bài sửa lỗi và Exam tips.
- Điểm hiển thị trong bài, tiến độ và báo cáo dùng cùng quy tắc chấm hiện tại, kể cả khi bổ sung cách viết hợp lệ cho câu trả lời cũ. Nội dung đã nộp được giữ nguyên.
- Có thể nghe Track 1 và 2 khi làm bài 3 ở trang 23 và 27 trong Practice. Sau khi nộp, chọn **Lời thoại** cạnh câu hỏi để tìm đoạn được tô sáng. Hai bài nghe này vẫn nằm trong Exam task của bài đọc tương ứng để giữ cách tính điểm cũ.
- [Cambridge University Press & Cambridge Assessment](https://www.cambridge.org/a2keybooster) phát hành Classroom Audio cho ấn bản thứ hai dưới dạng tệp ZIP. [Danh mục audio](data/booster/audio/manifest.json) ghi nguồn, thời lượng và mã kiểm tra từng tệp. Các tệp MP3 được tách nguyên vẹn để phát trực tiếp từ website. Track 00 là thông báo bản quyền. Track 01–02 đi kèm bài đọc, Track 03–17 dành cho 15 bài Listening.
- Mỗi bài dùng số trang bắt đầu làm mã tham chiếu. Trên máy chủ, giáo viên mở **Quản trị → Booster Practice** hoặc **Quản trị → Exam Booster** để đặt hạn và đóng hoặc mở riêng từng bài. Các lượt học tự do không có đồng hồ đếm ngược.

### Gói đề PET

Học sinh mở [**Luyện đề PET**](https://thanh990522.github.io/ket-builder/#pet/tests), chọn nhóm đề rồi làm cả bài hoặc luyện từng kỹ năng. [**Homework**](https://thanh990522.github.io/ket-builder/#pet/homework) có cùng danh sách đề. Trình duyệt mới mở được cả 11 đề PET và [8 đề KET](https://thanh990522.github.io/ket-builder/#ket/tests) mà không cần nạp ZIP.

| Nhóm | Đề có sẵn | Câu tự chấm mỗi đề | Bản nghe |
| --- | --- | ---: | ---: |
| PET Collins, B1 Preliminary (2020) | Practice Test 1, 3, 4, 5 | 57 | 16/16 |
| Cambridge Exams Extra, PET (2006) | Extra Test 1–4 | 65 | 15/16 |
| PET Booster | Booster Test 1–3 | 57 | 12/12 |

**Extra Test 4, Listening Part 4** có lời thoại và đáp án nhưng gói gốc thiếu bản thu. Dùng **Lời thoại để đọc** để giáo viên đọc cho học sinh. Để bổ sung bản thu gốc, thêm `data/pet/tests/12/L4.mp3`, bỏ `audio: null` cùng trường `paper.aloud` của `parts.L4` trong `pack.json` rồi xây dựng lại website.

Số đề giữ nguyên theo sách. Hiện còn thiếu tệp Collins 2, 6, 7 và 8. Liên kết Homework cũ trỏ tới đề còn thiếu sẽ báo tên đề và chưa bắt đầu tính giờ.

**Lấy lại tệp gốc.** Trên đúng trình duyệt và thiết bị từng lưu đề, mở [Đề PET trên thiết bị](https://thanh990522.github.io/ket-builder/#pet/packs). Dùng nút tải xuống cạnh từng đề riêng để sao lưu ZIP gồm đề, đáp án, hình và audio. Bản sao không chứa hồ sơ, bài làm hay ghi âm của học sinh. Đề lưu riêng vẫn dùng được trên thiết bị cũ. Với Homework gửi cho lớp, hãy dùng đề đã có trên web để mọi người đều mở được.

**Đưa đề lên website.** Chỉ xuất bản học liệu được phép phân phối công khai. Từ thư mục dự án, chạy các lệnh sau với đường dẫn tới một hoặc nhiều tệp ZIP gốc.

```sh
npm run publish:tests -- /duong-dan/den-de/*.zip
npm test
npm run build:pages
```

Lệnh đầu kiểm tra số đề, các phần thi, đáp án và tệp đính kèm, rồi ghi mỗi đề vào `data/pet/tests/<số gói>/`. Lệnh dừng nếu số đề đã tồn tại. Đưa các thư mục vừa tạo cùng `index.html` và `site/` lên nhánh `main` để GitHub Pages phục vụ nội dung cho mọi thiết bị. Tệp ZIP gốc không cần đưa lên Git. Trên Pages, đáp án cũng là dữ liệu công khai. Máy chủ lớp học đọc cùng thư mục khi khởi động và ưu tiên các bản riêng do giáo viên thêm trên máy chủ.

Mỗi gói là tệp ZIP gồm `pack.json`, các hình WebP và tối đa bốn bản nghe `L1.mp3` đến `L4.mp3`. `pack.json` có `format` là `ket-builder-pack`, `version` là 1, `level` là `PET`, `number` từ 1 đến 12, `source` ghi nguồn và `parts` chứa các phần của đề. Gói 1–8 có 15 phần `R1`–`R6`, `W1`, `W2`, `L1`–`L4`, `S1`–`S3`. Mỗi phần có `paper` (đề, với `instructions` là câu lệnh). Reading và Listening có thêm `keys`, mỗi câu là một danh sách cách trả lời đúng. Listening có `script` gồm `text` và `hints`, mỗi câu một đoạn chép đúng từ lời thoại để tô sáng, hoặc một danh sách đoạn. Writing và Speaking có `sample` là bài mẫu.

| Phần | Các trường trong `paper` |
| --- | --- |
| R1 | `texts`: `kind`, `head`, `body`, `choices` |
| R2 | `title`, `intro`, `people`: `text`, `picture`, `places`: `title`, `text` |
| R3 | `title`, `paragraphs`, `questions`: `prompt`, `choices` |
| R4 | `title`, `paragraphs`, `sentences` |
| R5 | `title`, `paragraphs`, `choices` |
| R6 | `title`, `paragraphs`, có thể thêm `picture` |
| W1 | `intro`, `from`, `subject`, `lines`: `text`, `note` |
| W2 | `article`: `lead`, `banner`, `title`, `text`, `end`, rồi `story`, `end` |
| L1 | `items`: `prompt`, `pictures` |
| L2, L4 | `intro`, `items`: `intro`, `prompt`, `choices` |
| L3 | `intro`, `title`, `paragraphs` |
| S1 | `talks`: các lượt nói `[người nói, câu]`, lượt của học sinh là `[null, null]`. Có thể thêm `extra` là câu hỏi luyện thêm: `title`, `paragraphs`, `note`, `topics`: `title`, `questions` |
| S2 | `photos`, `talks` |
| S3 | `title`, `picture`, `talks` cho Part 3 và Part 4 |

Gói 9–12 có 14 phần của đề trước năm 2020: Reading 5 phần, 35 câu; Writing 5 câu tự chấm và 2 bài viết; Listening 4 phần, 25 câu; Speaking Part 2 và Part 3–4. Các phần khác với bảng trên:

| Phần | Các trường trong `paper` |
| --- | --- |
| R1, L1 | Thêm `intro` và câu ví dụ `example`, có `answer` |
| R3 | 10 câu, hai lựa chọn: `intro`, `title`, `paragraphs`, `questions`, có thể thêm `picture` |
| R4 | Như R3 của gói 1–8 |
| R5 | 10 câu: `intro`, `title`, `paragraphs`, `choices` và `example`: `choices`, `answer`. Ký tự `§` là chỗ của câu ví dụ |
| W1 | `intro`, `items`: `first`, `second`, và `example` có thêm `answer`. Có `keys` như Reading |
| W2, W3 | `intro`, `range`, `limit` là số từ, `tasks`: `title`, `lines`, có thể thêm `picture`. `sample` gồm `scheme` và `answers`: `question`, `title`, `text`, `comments`, `band` |
| L4 | 6 câu, hai lựa chọn |
| S2 | `range`, `title`, `picture`, `talks`: `title`, `lines` |
| S3 | `range`, `photos`, `numbers` là số in trên ảnh, `talks`: `title`, `lines` |

Khi thiếu bản nghe của một phần, phần đó có `audio` là `null` và `paper.aloud` là lời thoại để giáo viên đọc.

Trong bài đọc, `#` là một ô trả lời, `**từ**` là chữ đậm, `*từ*` là gạch chân và `_từ_` là chữ nghiêng. Dòng bắt đầu bằng `## ` là tiêu đề, `• ` là một ý và `> ` là câu cho sẵn. Trường `words` của phần bất kỳ là từ điển nhỏ, gồm `word`, `ipa`, `pos`, `forms`, `meaning` và `example`. `data/pack.js` đọc và kiểm tra gói, `test/pack.test.js` có gói mẫu tự bịa của cả hai cấu trúc.

### Liên kết sau khi đổi tên

Địa chỉ mới là [thanh990522.github.io/ket-builder/](https://thanh990522.github.io/ket-builder/). Với liên kết Homework đã gửi trước đây, thay phần đường dẫn trước dấu `#` bằng địa chỉ mới và giữ nguyên toàn bộ phần từ dấu `#` trở đi. Nếu đã lưu bài trên máy, giáo viên cũng có thể chọn **Homework → Liên kết** để sao chép lại. Học sinh nên mở bằng cùng trình duyệt và hồ sơ đã dùng để làm bài.

### Cập nhật GitHub Pages

GitHub Pages xuất bản từ thư mục gốc của nhánh `main`. Chạy `npm ci`, `npm test` và `npm run build:pages` trước khi đưa các thay đổi lên GitHub. Commit cả `index.html`, `.nojekyll` và `site/` cùng với mã nguồn và học liệu. Các đường dẫn tương đối hỗ trợ cả đường dẫn con `/ket-builder/`. Tránh phục vụ toàn bộ thư mục làm việc bằng máy chủ tĩnh vì có thể để lộ tệp riêng trên máy.

## Bản máy chủ lớp học

Website lớp học A2 Key và B1 Preliminary bằng tiếng Việt. Ứng dụng dùng React, Vite, Express và SQLite trên một máy chủ. Bản thử trong Cloud đã được kiểm tra trên Node.js 24.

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

1. Chọn ảnh đại diện → **Quản trị giáo viên**. Trang quản trị hiện bài của cấp độ đang chọn ở đầu trang. Dùng tên đăng nhập `admin`. Khi tạo cơ sở dữ liệu mới, ứng dụng lấy mật khẩu từ `ADMIN_PASSWORD` nếu có, hoặc tạo mật khẩu ngẫu nhiên và lưu trong `.local/admin-password.txt` trên máy chủ. Thiết lập biến sau khi đã tạo tài khoản sẽ không thay mật khẩu hiện có.
2. Trong mục **Bài học** và **Luyện đề** của trang quản trị, dùng nút **Đóng bài** hoặc **Mở bài**. Biểu tượng cài đặt dùng để đổi tên, đặt hạn theo giờ Việt Nam hoặc đính kèm tài liệu cho bài học. Giáo viên cũng có thể thêm PDF và ghi chú vào mục Tài liệu bổ sung.
3. Các [đề PET đã xuất bản](#gói-đề-pet) có sẵn khi máy chủ khởi động. Để thêm đề riêng cho lớp, mở **PET → Luyện đề → Nạp gói đề** bằng tài khoản giáo viên. Gói lưu trên máy chủ, học sinh không cần nạp. Học sinh chỉ tải được hình và audio của bài mình đang làm. Đáp án, lời thoại và bài mẫu chỉ gửi đến sau khi nộp. Nạp lại cùng số đề sẽ thay bản cũ, và bài đã nộp được chấm lại theo đáp án mới.
4. **Homework** ban đầu trống. Nút **Giao bài** tạo đề tự luyện cho cả lớp hoặc một học sinh đã đăng ký. Chọn một đề của cấp độ đang mở hoặc một kỹ năng của đề đó, thời lượng từ 1 đến 240 phút và hạn nộp tùy chọn. Mỗi học sinh làm một lần. Khi bắt đầu, đồng hồ chạy cả khi đóng trình duyệt. Máy chủ tự nộp bản đã lưu khi hết thời gian hoặc đến hạn, tùy thời điểm nào sớm hơn. Đóng bài ngăn lưu và bắt đầu lượt mới. Thao tác này không tạm dừng đồng hồ. Hạn nộp ở Bài học và Luyện đề cũng tự chốt bài dở dang.
5. **Học sinh** hiển thị số bài và phần trăm hoàn thành, số đề hoàn thành, Homework, tỉ lệ đúng và lịch sử. Chọn học sinh, lọc loại bài, bấm **Xem lại** để xem câu trả lời, nghe bản ghi và gửi nhận xét. Tỉ lệ đúng lấy tổng câu đúng chia tổng câu có chấm tự động ở các lượt nộp, tính cả câu bỏ trống. Bài viết, nói và câu cần diễn đạt tự do được giáo viên nhận xét riêng.
6. Mục **Audio** dành cho các đề Collins của KET. Chọn đề và nghe từng phần. Để thay một đoạn riêng, chọn **Tải MP3 lên** hoặc **Chọn từ Drive**. Mỗi MP3 tối đa 60 MB. **Nhập nhiều MP3** cho phép xem và sửa đề xuất ghép theo số track hoặc tên đề, kỹ năng và số phần. Mỗi đề dùng 7 số track liên tiếp, gồm 5 Listening rồi 2 Speaking. Kiểm tra phần thi trước khi lưu. Bản thay được lưu trên máy chủ và sử dụng cho cả lần làm lẫn lần chữa bài.

### Hướng dẫn học sinh trên máy chủ

- Nhập tên ở đầu trang để giáo viên nhận ra bài làm. Chọn **Đổi tên** để cập nhật tên hiển thị. Chọn ảnh đại diện → **Tạo tài khoản** để giữ bài đang làm trên thiết bị này, nhận Homework và đăng nhập từ máy khác. Phiên khách gắn với cookie trình duyệt. Đăng nhập vào tài khoản đã có không gộp bài của khách.
- Vào **Ngữ pháp** và chọn trực tiếp từ **Lesson 1** đến **Lesson 18** của KET hoặc **Lesson 30** của PET. Lọc theo trạng thái để tìm bài đang học hoặc đã hoàn thành. Nút **Trình chiếu** mở toàn màn hình. Dùng phím ← và → để chuyển slide hoặc chọn số slide để tìm chủ đề. **Xem đáp án** chỉ bật lời giải cho câu hỏi nhanh. Chọn **Practice** và số Exercise để làm bài ngay trong Lesson.
- **Kiểm tra** xem đúng sai của riêng Exercise có đáp án tự động và cho phép sửa tiếp. **Nộp bài** chốt toàn bộ Lesson, mở gợi ý đáp án cho các bài tự luận và ghi nhận kết quả. Để tiếp tục sau, chờ trạng thái **Đã lưu** hoặc dùng nút quay lại. Phần đang xem được ghi nhớ trên trình duyệt hiện tại.
- **Luyện đề** cho phép làm cả đề hoặc từng kỹ năng, không đếm ngược. Tua, phát lại và chọn tốc độ từ 0,5× đến 2×. Sau khi nộp, chọn Listening rồi **Lời thoại** để đến phần đánh dấu. Với Speaking, dùng micro trên HTTPS hoặc localhost, hoặc tải bản ghi âm tối đa 25 MB. Bài Writing và Speaking của PET có bài mẫu sau khi nộp.
- **Tiến độ** lưu bài làm và nhận xét. Học sinh có thể xem lại bài đã nộp sau khi giáo viên đóng bài.

## Slide bài giảng

- [Xem Lesson 1](https://thanh990522.github.io/ket-builder/#grammar/1/ly-thuyet) hoặc [Lesson 10](https://thanh990522.github.io/ket-builder/#grammar/10/ly-thuyet). Thay số Lesson trong liên kết bằng số từ 1 đến 18. Với PET, thêm `pet/` trước `grammar` và dùng số từ 1 đến 30.
- KET có 44 slide với 176 thẻ kiến thức và 44 câu hỏi nhanh. PET có 60 slide với 240 thẻ kiến thức và 60 câu hỏi nhanh. Nội dung được biên soạn lại theo chủ điểm. Sửa tiêu đề, công thức, giải thích, ví dụ, mẹo và câu hỏi trong `data/decks.json` hoặc `data/pet/decks.json`. Dùng dấu sao theo cặp để nhấn mạnh từ trong ví dụ. Trường `art` chọn hình cho từng thẻ. Ba trường tùy chọn vẽ thêm hình giải thích: `time` là trục thời gian cho các thì, `bars` là cột so sánh, `places` là vị trí của quả bóng và chiếc hộp cho giới từ. Cách viết nằm ở đầu `web/Sketch.jsx`.
- Từng Lesson có văn bản bài tập trong `data/lessons/<số>.json` và gợi ý tự luận trong `data/solutions/<số>.json`. Trong câu hỏi, `___` là ô điền, `{a|b|c}` là các lựa chọn và `*từ*` là phần gạch chân. Đáp án của câu có nhiều ô được ngăn bằng dấu phẩy và một dấu cách. Dấu `/` ngăn các đáp án cùng đúng. Thứ tự Exercise và câu khớp mã đáp án trong `data/grammar.js`. Bài của PET theo cùng cách viết, nằm trong `data/pet/lessons` với đáp án ở `data/pet/grammar.json`. Chạy `npm test` để kiểm tra sau khi chỉnh sửa, rồi xây dựng lại bản triển khai.

## Học liệu và giới hạn

| Học liệu | Phạm vi |
| --- | --- |
| English Grammar for KET | Lesson 1–18, 304 bài tập |
| Collins A2 Key for Schools | 8 đề, 440 câu Reading và Listening tự chấm, 200 đoạn đánh dấu trong lời thoại |
| PET Collins và Cambridge Exams Extra | 8 đề, 488 câu tự chấm, 250 hình, 31 bản nghe và 200 câu có đáp án đánh dấu trong lời thoại |
| Phần PET (B1 Preliminary), tự soạn | 30 bài ngữ pháp, 45 bài Booster, 3 đề, 12 bài nghe, 1.959 thẻ từ |

Giáo trình ngữ pháp KET có 2.976 câu được chấm theo đáp án và 733 câu tự luận có gợi ý để đối chiếu sau khi nộp.

Học sinh làm đề Collins trực tiếp trên web. Mỗi thư mục `data/collins/<số đề>/` chứa nội dung `paper.json` và các tranh cần thiết cho Listening, Writing và Speaking. Trong văn bản điền từ, mỗi ký tự `#` là một ô trả lời. Ô đầu tiên của email là ví dụ đã điền. Các đáp án vẫn dùng mã câu cố định để giữ tương thích với bài đã lưu.

Câu hỏi, đáp án và lời thoại được nhận dạng từ bản quét, đã được rà soát lại nhưng vẫn có thể còn lỗi. Với Test 6 Listening câu 6, ứng dụng chấp nhận cả 6.700 theo đáp án và 7.000 theo lời thoại.

8 MP3 Listening trọn đề từ [thư mục Collins](https://drive.google.com/drive/folders/1d5RvVaGGuXR7UKG3hQB99F9pjvF2yhov) được lưu nguyên bản tại `data/listening`. Bản ghi được phát từ máy chủ với hỗ trợ HTTP Range. ID tệp, mã kiểm tra SHA-256 và mốc thời gian tính bằng giây nằm trong `data/listening.json`. Năm mốc đầu chỉ vị trí bắt đầu từng phần và mốc cuối chỉ thời lượng tệp. Trình phát dùng thanh tua riêng cho từng Part. Khi làm bài, chế độ tự chuyển phần được bật mặc định cho các phần gốc liên tiếp. Khi chữa bài, trình phát dừng cuối phần. Có thể dùng nút Phát lại hoặc thay đổi tốc độ bất cứ lúc nào.

Thư mục Drive không có bản thu Speaking. Học sinh đọc câu hỏi dành cho thí sinh B và ghi âm câu trả lời. Bản máy chủ cho phép giáo viên gắn thêm MP3 cho từng phần Speaking. Học sinh không cần kết nối Drive để phát bản nghe có sẵn. Để nhập thêm từ Drive, máy chủ cần có quyền truy cập drive.google.com và drive.usercontent.google.com.

### Học liệu PET

**Ngữ pháp và Exam Booster PET được soạn mới cho website.** Lời giải thích, câu hỏi, bài đọc, lời thoại, bài mẫu và bản ghi âm không chép từ sách. Tên người và địa điểm trong bài đọc là hư cấu. Sách chỉ dùng để chọn chủ điểm, dạng bài, thứ tự và số trang tham chiếu, nên học sinh có thể học kèm sách.

| Phần | Khung tham chiếu | Nội dung trên website |
| --- | --- | --- |
| Ngữ pháp | *Cambridge Grammar for PET*, Louise Hashemi và Barbara Thomas, Cambridge University Press, 2006 | 183 bài tập, 1.460 câu tự chấm |
| Booster · Practice | *Exam Booster for B1 Preliminary and B1 Preliminary for Schools*, ấn bản thứ hai, Helen Chilton, Sheila Dignen và Mark Little, 2020, trang 12–101 | 180 phần luyện, 1.202 câu tự chấm |
| Booster · Exam task | Cùng sách | 45 bài theo định dạng thi từ năm 2020, gồm 171 câu tự chấm, 6 bài Writing và 9 bài Speaking |
| Từ vựng | *B1 Preliminary and Preliminary for Schools Vocabulary List*, CUPA, tháng 8 năm 2025, Appendix 2 | 1.959 thẻ, có phiên âm Anh–Anh, nghĩa và ví dụ tự soạn |

- **Đề luyện.** Ba đề PET Booster Test 1–3 ghép từ 45 Exam task của Booster, mỗi bài dùng đúng một lần. Mỗi đề có 32 câu Reading, 25 câu Listening, 2 bài Writing và 3 phần ghi âm Speaking (Part 3 và 4 ghi chung). Học sinh đã làm Exam task sẽ gặp lại các câu đó trong đề. Đây không phải đề thi chính thức của Cambridge. Các đề Collins và Extra lấy nội dung từ [gói đề đã xuất bản](#gói-đề-pet).
- **Bài nghe là giọng đọc tổng hợp**, không phải audio chính thức của sách. 12 bản ghi trong `data/pet/audio` dài tổng cộng khoảng 40 phút, đọc bằng các giọng Anh của [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache-2.0). Lời thoại được đối chiếu bằng [Whisper](https://github.com/openai/whisper) (MIT). Muốn dùng audio của sách, giáo viên cần tự mở bản được cấp phép.
- **Ảnh Speaking Part 2** lấy từ bộ dữ liệu [Open Images](https://storage.googleapis.com/openimages/web/index.html), nơi ghi các ảnh có giấy phép [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Open Images khuyên người dùng tự kiểm tra giấy phép của từng ảnh. Việc kiểm tra lại trên Flickr chưa thực hiện được từ môi trường soạn bài. Tên tác giả hiện dưới ảnh trong bài.

| Ảnh | Tác giả | Nguồn |
| --- | --- | --- |
| 90a | 克年 三沢, “100_3505” | [flickr.com](https://www.flickr.com/photos/misawakatsutoshi/5972331308) |
| 90b | Kecko, “Walzenhausen - Switzerland” | [flickr.com](https://www.flickr.com/photos/kecko/72081190) |
| 92a | U.S. Department of Agriculture, “Trudging” | [flickr.com](https://www.flickr.com/photos/usdagov/6283849270) |
| 92b | Rubén Vique, “Chinchón” | [flickr.com](https://www.flickr.com/photos/vike/11528924794) |
| 94a | Tristan Schmurr, “What's in there?” | [flickr.com](https://www.flickr.com/photos/kewl/6897297015) |
| 94b | Sunset Removals, “Movers lifting display cabinet through house image.” | [flickr.com](https://www.flickr.com/photos/128772241@N07/15392742707) |

- **Tệp dữ liệu.** `data/pet/units.json` chứa chủ đề, thẻ khởi động và mẹo làm bài. `data/pet/practice` và `data/pet/booster` chứa đề theo số trang, đáp án nằm riêng trong `answers.json` của mỗi thư mục. Chạy `npm test` sau khi sửa. Bộ kiểm thử xem lại độ dài bài đọc, số lựa chọn, đáp án và đoạn đánh dấu trong lời thoại.
- **Mã bài.** Bài của PET dùng mã âm dưới −2000 (ngữ pháp −2001 đến −2030, Booster −3000 trừ số trang, Practice −4000 trừ số trang, đề Booster −5001 đến −5003, đề từ gói −5004 đến −5015), nên không trùng bài KET hoặc bài giáo viên tự thêm.

## Vận hành

- Lưu trữ bền vững và bảo mật thư mục `DATA_DIR` (mặc định `.local`). Thư mục chứa SQLite, mật khẩu khởi tạo nếu có, tệp bổ sung, bản ghi của học sinh và các gói đề đã nạp (`pack-12` đến `pack-23`). Dừng máy chủ trước khi sao chép cả thư mục để sao lưu. Không đưa dữ liệu này vào Git.
- `npm test` chạy trên dữ liệu tạm. Nếu kiểm tra thủ công, có thể chạy `DATA_DIR=/tmp/ket-builder-demo PORT=3100 npm start` cho lớp thử riêng.
- Mã nguồn và học liệu trong thư mục dự án là phần riêng với cấu hình Cloud. Bản nháp cấu hình không tự sao lưu mã nguồn. Trước khi dùng với lớp thật, bố trí máy chủ HTTPS có lưu trữ lâu dài và giới hạn truy cập cho lớp. Bản này cho phép khách dùng bài đang mở và tự đăng ký học sinh. Chỉ phân phối học liệu trong phạm vi được phép.
