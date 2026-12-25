# Hội Người Que • Quy tắc sản xuất V2

**Muse, áp dụng tài liệu này cùng `PROMPT-QUY-TAC-KICH-BAN.md`, `PROMPT-DAO-DIEN-BOI-CANH.md`, `PROMPT-GOC-NGHIENG-CAN-TAY.md` và hai skill dự án cho mọi tập Hội Người Que, kể cả các lượt tự động.** V2 thay thế quy tắc dựng phim cũ của dự án. Giữ sáu ảnh gốc, `hanh-dong.mjs`, lịch đang có, các tập đã xuất trong `videoDauRa/` và nhật ký các tập. Ưu tiên yêu cầu riêng mới nhất của chủ dự án cho từng tập.

## 1. Mỗi lượt làm một phim hoàn chỉnh

- Làm một tập mới có **giọng kể tiếng Việt nghe rõ, phụ đề tiếng Việt hiện trực tiếp trong hình và tiếng động theo hành động**. Có thể thêm lời thoại và nhạc nền phù hợp. Thiếu giọng kể hoặc phụ đề thì tập chưa đạt.
- **Thời lượng và số cú máy đi theo câu chuyện**: Không mặc định mỗi tập phải dài đúng 52 giây hay có đúng 12 cú máy. Câu chuyện gọn thì kết gọn (~35–55 giây); câu chuyện cần thêm lần thử, lựa chọn có hậu quả hay bằng chứng mới thì cho phép dài hơn (**60–120 giây, 2–3 phút hoặc hơn**). Nếu chủ dự án nêu thời lượng, theo thời lượng đó. Nếu công cụ giới hạn độ dài mỗi lần tạo, dựng nhiều đoạn rồi ghép đủ thời lượng cả tập.
- Xuất một MP4 dọc 9:16, 30 fps cố định, ưu tiên 1080 × 1920, có thể dùng 720 × 1280. Lưu kèm phụ đề SRT tiếng Việt UTF-8 và kịch bản `<ma-tap>/kich-ban.md` có **phân tích nhân vật–động cơ, nguồn kiểm chứng, phân tích bối cảnh, kết quả phản biện kịch bản và bảng Storyboard & Shot List** theo mốc thời gian thực.
- Tự làm theo thứ tự: **soi 3 tập gần nhất (cả hình lẫn cách kể) → chọn ý, thiết kế động cơ nhân vật & địa điểm riêng → viết lời liền mạch → KIỂM DUYỆT KỊCH BẢN (đóng vai người xem khó tính, kiểm tra logic nguyên nhân–kết quả & kiểm chứng nguồn/điều kiện áp dụng) → tạo giọng & đo thời gian → lập Storyboard & Shot List từng cú máy → dựng bối cảnh 2,5D + hoạt ảnh `hanh-dong-v3.mjs` → pre-check (gồm so sánh 3 tập gần nhất, khớp hình–lời giải & bản tắt tiếng/ẩn chữ) → phối âm, ghép chữ & render → xem/nghe lại MP4 thật**. Mỗi tập dùng cách kể, bối cảnh, góc máy, hành động và kết thúc riêng; tuyệt đối không tái sử dụng máy móc công thức kịch bản, tọa độ nhân vật hay bố cục của tập trước. Tính lại toàn bộ thời lượng, khung hình, đường tiếng và chữ cho tập mới.

## 2. Biên kịch sáng tạo, logic và giữ người xem (Theo `PROMPT-QUY-TAC-KICH-BAN.md`)

1. **Chống lặp cách kể (Soi 3 tập gần nhất)**: Không chỉ đổi địa điểm — phải đọc lời kể của 3 tập gần nhất (mở đầu, lúc phát hiện, đoạn kết) để tránh lặp cùng một khuôn như *hỏi hai câu → kể lại sự cố → giảng giải → lời khuyên → xin ý kiến người xem*. Nếu bỏ tên nhân vật và thay đạo cụ mà lời kể vẫn dùng lại được cho tập trước, phải đổi quyết định của nhân vật, cách phát hiện hoặc hậu quả.
2. **Nhân vật có mục tiêu, động cơ và hậu quả**: Trước khi viết lời, chốt 4 ý trong `kich-ban.md`: (a) nhân vật muốn làm gì và vì sao chọn cách đó; (b) khán giả dễ đoán điều gì ở cảnh đầu; (c) chi tiết nào làm thay đổi dự đoán ấy; (d) hành động cuối cùng nào cho thấy nhân vật đã hiểu, thay đổi hoặc vẫn hiểu lầm.
3. **Chọn cách mở và cách kể theo điều thú vị nhất**: Thử ít nhất 2 cách mở trong nháp (tiếng động, kết quả trái dự đoán, hành động ngập ngừng, câu nói tự nhiên hoặc câu hỏi nằm hoàn toàn trong hình) để kéo tò mò trong 1–3 giây đầu — bỏ màn chào, tiêu đề đứng yên và giới thiệu dài. Chọn lối triển khai phù hợp câu chuyện (hiểu lầm hài hước, hai cách làm khác kết quả, bí ẩn gài manh mối, hoặc chuyện đời thường có trở ngại–quyết định–hậu quả), không ép mọi tập vào một công thức duy nhất.
4. **Kiểm tra nguyên nhân – kết quả & kiểm chứng thực tế**:
   - Viết 1 câu giải thích vì sao sự việc xảy ra rồi **thử bỏ nguyên nhân đó**: nếu kết quả vẫn xảy ra y như cũ thì phải tìm đúng nguyên nhân thật hoặc tách riêng nguyên nhân của từng sự việc nối nhau.
   - Với nội dung khoa học/mẹo đời sống, **kiểm chứng bằng nguồn phù hợp**, lưu đường dẫn và **điều kiện áp dụng** vào `kich-ban.md`, đồng thời đưa điều kiện cần thiết vào lời kể hoặc hình trước khi kết luận. Khi so sánh, rà rõ đang đo đại lượng nào, trong bao lâu và yếu tố nào giữ cố định. Phân biệt điều quan sát được với điều suy ra; tiêu đề, nhãn trên hình và phụ đề không khẳng định quá mức.
5. **Không lặp thừa, để khán giả tự phát hiện & kết có chủ đích**:
   - Mỗi lần quay lại một sự cố phải cung cấp thông tin/góc nhìn mới; nếu chỉ lặp cú va và câu cảm thán thì cắt bỏ.
   - Ưu tiên để khán giả tự thấy manh mối qua hình ảnh và âm thanh (tiếng nước nhỏ, vạt áo ướt, cánh cửa trượt tách khỏi hình dán...) trước khi lời kể hay nhãn chữ chốt lại; tránh dán nhãn bật mí quá sớm.
   - Không mặc định kết thúc bằng lời khuyên (`"Vì vậy lần sau..."`) hay câu hỏi tương tác (`"Bạn chọn X hay Y?"`). Ưu tiên một hành động hoặc hình ảnh kết gợi lại đầu phim; chỉ đặt câu hỏi khán giả khi nó thực sự mở ra lựa chọn đáng bàn và không hỏi lại điều vừa trả lời.
6. **Cổng kiểm duyệt kịch bản bắt buộc (TRƯỚC khi tạo giọng và dựng hình)**: Tự đóng vai một người xem khó tính đọc riêng lời kể, đối chiếu từng câu với chuỗi hình dự định dựng (đường đi, thời điểm, đạo cụ, biểu cảm, bằng chứng), thử một lời giải khác và thử bỏ câu cuối. Chỉ tạo giọng khi mọi điểm vô lý, lặp ý hoặc mâu thuẫn hình–lời đã được sửa sạch.

### Co giãn thời lượng theo câu chuyện

Các nhịp kể dài ngắn linh hoạt tùy diễn biến. Không gò phim vào tỉ lệ cố định hay một số cảnh cố định. Khi cần kể dài hơn, thêm một lần thử có kết quả khác, một lựa chọn có hậu quả, một bằng chứng hoặc một góc nhìn mới — mỗi phần dẫn tới phần sau. Tránh lặp lời, kéo chậm nhịp nói hay giữ ảnh tĩnh để bù thời lượng.

## 3. Giọng kể là mốc dựng phim

- **Lời dẫn tự nhiên như kể cho bạn bè**: Dùng một giọng kể tiếng Việt ổn định, sáng rõ, gần gũi, có nhấn nhá và hài hước đúng chỗ — tránh văn phong giáo trình và tránh câu nối mặc định như *"vật lý chứng minh rồi"*, *"ai ngờ"*, *"vì vậy, lần sau..."* hay cụm khô cứng kiểu *"cắt giảm thời gian dính mưa"*. Hình đã cho thấy động tác thì lời bổ sung ý định, suy nghĩ hoặc nguyên nhân; có thể chừa nhịp lặng ngắn để tiếng động hoặc ánh mắt tự kể phần còn lại.
- **Viết liền mạch trước, chia đoạn thu âm sau**: Bốn đoạn thu giọng là kỹ thuật thu âm để giữ ngữ điệu tự nhiên — không phải khuôn chia kịch bản thành 4 khúc cố định. Chỉ tạo bản thu sau khi kịch bản đã vượt qua Cổng Kiểm Duyệt.
- **Nghe và đo bản thu cuối cùng**, đánh dấu giờ bắt đầu và kết thúc từng câu, từng cụm cần nhấn. Dài quá thì gọt lời, ngắn quá thì thêm diễn biến có ích. Sau mỗi lần đổi lời hoặc giọng, cập nhật thời gian cảnh và chữ. Không ép tăng tốc giọng bất thường chỉ để nhét vừa một mốc giây cố định.
- **Người dẫn kể ngoài hình** thì nhân vật diễn bằng ánh mắt, tay và tư thế. Chỉ nhép miệng khi chính nhân vật đang nói. Nếu có đối đáp, dùng các giọng khác biệt và giữ đúng giọng từng vai. Khi chỉ có một giọng, kể gián tiếp. Tránh lấy cùng một giọng rồi chỉ thay tốc độ.
- Căn khẩu hình theo âm nghe được. Khép môi ở m, b, p. Mở rộng ở a, tròn ở o và u, kéo ngang ở i và ê. Miệng nghỉ ở chỗ ngắt. Người nghe có thể liếc hoặc nhướng mày trước khi người kia nói hết.
- Thêm âm thanh môi trường vừa đủ. Đặt tiếng bước chân, chạm, mở, nước nhỏ hoặc rơi đúng khung xảy ra. Nếu có nhạc, dùng nhạc có quyền sử dụng và hạ nhạc khi có lời. Nếu có thể, nghe thử bằng loa điện thoại hoặc loa nhỏ. Lời kể phải rõ cả lúc có hiệu ứng.

## 4. Phụ đề phải đọc được khi tắt tiếng

1. Dùng **bản tiếng cuối cùng** để lấy mốc từ hoặc cụm từ. Nếu công cụ thiếu mốc từ, nghe từng đoạn và đánh dấu bằng tay. Mọi câu kể và câu thoại đều phải có chữ đầy đủ, đúng dấu, đúng tên. Không chia đều thời gian theo số chữ.
2. Mỗi lần hiện một cụm ngắn, thường **2–5 âm tiết tiếng Việt**, ưu tiên một dòng, tối đa hai dòng. Ngắt ở chỗ có nghĩa, giữ liền tên riêng và cụm phủ định. Đừng để chữ tiết lộ đáp án trước khi người kể nói.
3. Cho chữ xuất hiện khi bắt đầu đọc và chuyển cụm theo giọng, thường khoảng 0,5–1,3 giây mỗi cụm. Nếu đọc không kịp, gộp các tiếng liên quan hoặc sửa nhịp nói. Trong khoảng lặng dài, cho chữ biến mất. Phụ đề có thể đổi nhiều lần trong một cú máy.
4. Dùng chữ **trắng, đậm, viền đen**, phông hỗ trợ đầy đủ tiếng Việt như Be Vietnam Pro ExtraBold. Căn giữa ngang, tâm dòng ở khoảng **70%–83% chiều cao tính từ trên xuống** (vùng trống ổn định không che mặt/tay/manh mối). Khởi điểm cho khung 1080 × 1920 là chữ 64–78 px, viền 6–8 px. Thu theo tỉ lệ ở 720p. Giữ chữ cách hai mép và vùng nút của ứng dụng. Nếu che mặt, bàn tay hoặc vật quan trọng, dời cả cụm tới vị trí trống ổn định.
5. Ghép chữ ở bước hậu kỳ sau khi đã dựng xong hình. Dùng cùng một bảng thời gian để tạo **chữ gắn vào hình MP4** và tệp SRT rời. Đồng bộ tới mili giây trong SRT. Khi dựng ở 30 fps, lấy số giây tính từ đầu phim nhân 30 rồi làm tròn để tìm khung hiện chữ. Mở riêng MP4, tắt lớp phụ đề của trình phát để xác nhận chữ vẫn hiện rõ và không bị chồng.

## 5. Đúng sáu người que của dự án

Chọn diễn viên phù hợp cho từng tập, thường một hoặc hai vai chính. Luôn đối chiếu PNG của đúng người. Chỉ đưa người có vai trò vào cảnh. Dùng nguyên tạo hình 2D, đầu tròn màu đào, viền đen, không mũi, thân áo bo tròn, tay chân nét đen, bàn tay tròn, bàn chân bầu dục.

| Ảnh gốc | Dấu hiệu nhận diện | Cách diễn đặc trưng |
|---|---|---|
| 01-Teu.png | Tếu, đầu trọc, áo trắng, răng cười lệch | Mắt liếc trước, miệng vẫn cố cười khi bị bắt gặp. |
| 02-Kinh.png | Kính, áo xanh da trời, kính tròn đen, ba sợi tóc | Đẩy gọng, nhướng một mày khi thấy vô lý. |
| 03-Na.png | Na, áo hồng, tóc bob đen, kẹp sao vàng | Chống hông, cười nửa miệng khi đoán ra sự thật. |
| 04-Tep.png | Tép, áo vàng, mũ đỏ đội ngược, mày rậm | Chồm tới làm trước khi nghe xong. |
| 05-Chu-Tu.png | Chú Tư, áo xanh lá, ria đen cong, tóc mai xám | Vai rung trước khi bật cười. |
| 06-Co-Sau.png | Cô Sáu, áo tím, tóc xám búi cao, dây đỏ | Chống cằm, liếc nhẹ khi nghi ngờ. |

Giữ đúng tỉ lệ, khuôn mặt, màu áo và phụ kiện ở mọi góc. Với vai chưa có bộ khớp, tách đầu, tóc, áo và tay thành các lớp riêng rồi thử một tư thế trước khi dựng toàn đoạn. Không lấy tạo hình, giọng, cảnh hoặc lời kể của kênh khác.

## 6. Đạo diễn bối cảnh, nhân vật và máy quay (Theo `PROMPT-DAO-DIEN-BOI-CANH.md`)

- **Thiết kế địa điểm riêng từ sự việc**: Trả lời đủ 3 câu (cần thấy gì, đặc điểm nào của nơi này tạo ra hành động/khó khăn/manh mối, điều gì thay đổi sau hành động) trong `kich-ban.md`. Không tái sử dụng bố cục của tập trước; loại bỏ hoàn toàn thói quen mặc định đặt hai nhân vật đứng hai bên màn hình, phía trên là bảng giải thích và phía dưới là phụ đề, cũng như khuôn nền phẳng lặp lại (`wainscot 960px + sàn ngang 1210px + cửa sổ góc phải`). Mỗi tập phải có kiến trúc phối cảnh, đường chân trời và ánh sáng đặc trưng riêng.
- **Lập Storyboard & Shot List bắt buộc trước khi viết mã dựng**: Ghi mỗi cú máy thành một hàng trong bảng dựng (`Mốc vào – ra`, `Điều cần thấy`, `Vị trí, động tác và ánh mắt`, `Đạo cụ trước → sau`, `Cỡ cảnh, góc máy và lý do di chuyển`, `Âm thanh và điểm cắt`). Số cú máy đi theo diễn biến câu chuyện (không mặc định 12 cú máy). Một câu kể có thể đi qua nhiều cú máy.
- **Ưu tiên kể bằng hình ảnh và hành động**: Cho nhân vật thực sự sống trong không gian — di chuyển qua các vị trí, tương tác với đạo cụ, phản ứng với sự việc và nhân vật xung quanh (dùng thêm các vai khác trong dàn 6 người que khi cần người qua đường). Không dán nhãn bật mí kết luận trước khi người xem kịp quan sát hình ảnh. Chỉ dùng sơ đồ minh họa khi cơ chế thực sự khó quan sát bằng mắt thường, gắn sát vào chính vật đang được quan sát rồi cắt trở về hành động thật.
- **Chuyển động V3, góc nghiêng & cận bàn tay (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Dựng trực tiếp bằng `hanh-dong-v3.mjs` (chuẩn sửa tay `swingArms` và lớp `farArm`) kết hợp `lib_ep_v3/goc-nghieng-tay.mjs` (`faceSide`, `drawSide` quay đầu `-90°..+90°` cho cả 6 nhân vật kèm bản chỉnh chuẩn Chú Tư; `grip`/`armTo` với 6 kiểu tay `hold`, `cap`, `pinch`, `point`, `press`, `open` đi đủ trình tự tới → chạm → khép ngón → lực → vật đổi → thả → phản ứng; `camera`/`frameHands` cho cảnh cận thao tác). Cho các bộ phận đổi **lệch nhịp có chủ đích** (mắt liếc về mục tiêu trước, đầu theo sau 2–4 khung, vai/tay trễ thêm 3–5 khung). Có lấy đà trước động tác mạnh, giữ chân trụ bám sàn, tay chạm khít vật, bóng tiếp xúc đúng chỗ.
- **Không gian 2,5D có chiều sâu & ánh sáng thật**: Tách rõ hậu cảnh xa, trung cảnh kiến trúc, sàn/mặt bàn, lớp hành động nhân vật và **tiền cảnh gần máy quay** (cạnh bàn, lan can, khung cửa, vai nhân vật góc qua vai). Khi máy tracking/pan ngang, vật gần lướt nhanh hơn vật xa; khi dolly tiến/lùi, các lớp giãn theo độ sâu thay vì phóng to phẳng cả tấm hình. Chọn nguồn sáng chính có lý do (cửa sổ, đèn trần, nắng xiên), giữ hướng sáng xuyên suốt cảnh, dùng tương phản và màu dẫn mắt tới chi tiết quan trọng.
- **Ngôn ngữ camera linh hoạt**: Phối hợp theo diễn biến câu chuyện: **toàn cảnh (WS)** định vị, **trung cảnh (MS)** theo hành động, **góc qua vai (OTS) / POV** để thấy thứ nhân vật đang nhìn, **đặc tả (ECU)** cho vật nhỏ quyết định kết quả, **cận mặt (CU)** đúng khoảnh khắc nhận ra, cùng **góc thấp, góc cao, tracking shot, dolly và pan**. Để máy yên khi cần đọc nét mặt nhỏ. Bảo toàn trục nhìn, hướng di chuyển và trạng thái đạo cụ qua điểm cắt (nhưng tính lại vị trí, tỉ lệ và khung nhìn riêng cho từng cú máy thay vì ghim cố định tọa độ).
- Nếu công cụ chỉ xuất đoạn ngắn, chia tại chuyển động hoặc điểm đổi ý. Dùng tư thế, vị trí vật, ánh sáng và hướng máy cuối đoạn trước để mở đoạn sau. Ghép trên **một đường tiếng liên tục**, đặt phụ đề theo thời gian toàn phim. Không khởi động lại lời kể, nhạc hoặc số giây phụ đề ở mỗi đoạn.

## 7. Chỉ đánh dấu ĐẠT sau khi kiểm tra phim thật

- [ ] **Đối chiếu 3 tập gần nhất (cả cách kể lẫn hình ảnh)**: Soi mở đầu, lúc phát hiện và đoạn kết cạnh 3 tập gần nhất trong `videoDauRa/`. Nếu có cảm giác lặp công thức kể chuyện hoặc chỉ đổi nhân vật, màu nền và nội dung chữ, tự thiết kế lại trước khi bàn giao.
- [ ] **Khớp logic hình dựng – lời giải & không bật mí sớm**: Kiểm tra mọi chi tiết trên MP4 (đường đi, đèn tín hiệu, đạo cụ, sơ đồ, nhãn chữ) hoàn toàn khớp với lời giải và điều kiện áp dụng đã kiểm chứng; không để nhãn chữ tiết lộ kết luận trước khi người xem kịp nhìn thấy manh mối.
- [ ] **Kiểm tra tắt tiếng & ẩn lớp chữ/thẻ**: Xem đoạn quan trọng khi tắt tiếng và ẩn phụ đề/thẻ minh họa — phải nhận ra ngay nhân vật ở đâu, muốn gì, đang làm gì và điều gì vừa thay đổi.
- [ ] Có một câu chuyện mới, mở đầu rõ, có diễn biến và kết thúc trả lời điều đã gợi ra. Đo thời lượng tệp xuất. Tổng số khung ở 30 fps bằng thời lượng phim tính theo giây nhân 30, làm tròn đến số nguyên.
- [ ] Nghe toàn bộ MP4 ở tốc độ thường. Có giọng kể tiếng Việt rõ, tự nhiên từ đầu đến cuối câu chuyện, đúng vai, không mất âm tiết ở điểm nối, tiếng động không lấn giọng.
- [ ] Tắt tiếng rồi xem lại trên bản có chữ. Đọc được lời kể và lời thoại trên hình. So chữ với tiếng ở đầu, giữa, cuối và các điểm ghép. Sửa chỗ lệch, chữ tràn, lỗi dấu hoặc che mặt/tay/manh mối.
- [ ] Soi **contact sheet 2 fps** toàn phim (không đứng im vô nghĩa quá 2 giây) và xem **60 khung liên tiếp trong 2 giây ở 30 fps** quanh mỗi khoảnh khắc biểu cảm/hành động chính để kiểm tra mí mắt, mày, khóe môi, lớp tay `farArm`, tiếp xúc tay–đạo cụ và chân trụ.
- [ ] Mở được MP4 hoàn chỉnh và SRT khớp thời gian. Lưu tên tập, diễn viên, thời lượng thực, đường dẫn, kết quả kiểm tra, kết quả đối chiếu 3 tập gần nhất (cả cách kể lẫn hình ảnh), **1 mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện** và lỗi còn lại vào `nhat-ky-tap.md`.

Nếu thiếu giọng, chữ, ảnh cần thiết hoặc công cụ xuất phim, hãy thử cách khả dụng trong phạm vi được phép. Nếu vẫn thiếu, lưu phần đã làm, ghi **CHƯA ĐẠT** và nêu đúng phần thiếu. Không chuyển bản lỗi sang bước đăng. Không báo đã nghe, xem hoặc xuất tệp khi chưa thực hiện.

## 8. Áp dụng vào các lượt sau

Lưu V2 làm quy tắc chung của Hội Người Que và tham chiếu bản này trong từng tác vụ sản xuất hiện có. Cập nhật phần hướng dẫn sản xuất trong chính tác vụ đó. Nếu lượt tự động không đọc được tệp, chép các quy tắc vào phần hướng dẫn của tác vụ nếu có thể. Giữ nguyên lịch, kênh, hạn mức và quyền đã được chủ dự án thiết lập. Tài liệu này không cấp thêm quyền đăng, chi tiền hay tạo lịch mới. Không thay đổi dự án khác.

Mỗi lượt kiểm tra mã tập để tránh làm trùng. Nếu chính mã tập đó đang dang dở, tiếp tục từ phần đã lưu. Cuối lượt báo ngắn gọn tên tập, thời lượng, tình trạng giọng Việt, phụ đề trong hình, trạng thái kiểm tra và nơi xem. Chỉ xác nhận đã cập nhật quy tắc cho các lượt sau khi đọc lại được V2 trong tác vụ. Nếu chỉ áp dụng được trong cuộc trò chuyện hiện tại, nói rõ giới hạn.
