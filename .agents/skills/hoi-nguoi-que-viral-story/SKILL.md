---
name: hoi-nguoi-que-viral-story
description: >-
  Creative screenwriting, anti-formula storytelling, critical-viewer script review
  gate, custom 2.5D location design, and storyboard/shot-list blueprint for Hội
  Người Que: character motivation, cause-and-effect verification, fact-checking
  with scope/sources, natural conversational Vietnamese narration, 3-episode
  story & visual audit, and 6-character cast rotation. Use whenever ideating,
  pitching, writing scripts, auditing scripts, designing locations, or building
  storyboards/shot lists for new episodes.
---

# Quy Trình Biên Kịch Sáng Tạo, Kiểm Duyệt Kịch Bản & Đạo Diễn Phân Cảnh Hội Người Que

Dùng skill này ở **Bước 1 (Ý tưởng, Biên kịch, Kiểm duyệt kịch bản, Bối cảnh, Storyboard & Shot List)** kết hợp đồng thời `PROMPT-QUY-TAC-KICH-BAN.md` và `PROMPT-DAO-DIEN-BOI-CANH.md`, trước khi chuyển sang `hoi-nguoi-que-video-pipeline` để thu giọng, dựng hình 2,5D, phối âm và QA.

Mục tiêu tối thượng: **viết một câu chuyện mà khán giả có thể kể lại bằng hành động của nhân vật — hiểu chuyện gì xảy ra, vì sao nó xảy ra và chi tiết nào giúp họ tự nhận ra điều đó, kể cả khi tắt tiếng và ẩn chữ.**

---

## 1. Dấu ấn kênh & Soi 3 tập gần nhất (Cả CÁCH KỂ lẫn HÌNH ẢNH)
- **Tài sản bất biến**: Giữ nguyên tạo hình 6 nhân vật gốc (`Tếu`, `Kính`, `Na`, `Tép`, `Chú Tư`, `Cô Sáu`), chuyển động sửa tay `hanh-dong-v3.mjs`, giọng kể tiếng Việt tự nhiên và phụ đề `Be Vietnam Pro ExtraBold`.
- **Đối chiếu 3 tập gần nhất (BẮT BUỘC trước khi viết)**:
  1. **Đọc `kho-giai-thich/da-giai-thich.md` (BẮT BUỘC)** để loại bỏ 100% cơ chế giải thích và từ khóa cấm lặp đã dùng ở mọi tập trước. Sau khi bàn giao tập mới, ghi bổ sung ngay cơ chế vừa dùng vào cuối bảng `kho-giai-thich/da-giai-thich.md`.
  2. Đọc `nhat-ky-tap.md`, đọc **lời kể** và **xem trực tiếp hình thực tế** (đoạn mở, khoảnh khắc phát hiện, đoạn kết) của **3 tập gần nhất trong `videoDauRa/`**.
  2. Ghi ngắn gọn vào đầu `kich-ban.md` hai nhóm cần tránh lặp:
     - **Cách kể đã lặp**: chú ý cả những tập đổi bối cảnh nhưng vẫn cùng khuôn (*hỏi hai câu → kể lại sự cố → giảng giải → cho lời khuyên → đặt câu hỏi xin ý kiến người xem*).
     - **Bố cục/góc máy đã lặp**: địa điểm, vị trí nhân vật, cỡ cảnh.
  3. **Bài test chống sao chép kịch bản**: Nếu bỏ tên nhân vật và thay đạo cụ mà lời kể vẫn dùng được nguyên xi cho tập trước, **đổi quyết định của nhân vật, cách phát hiện hoặc hậu quả** — đổi địa điểm thôi chưa đủ.
  4. Xoay vòng cặp diễn viên và mô-típ kết; tận dụng các nhân vật còn lại trong dàn 6 người que làm người qua đường hoặc nhân vật phụ khi câu chuyện cần.
  5. **Chế độ Studio tự chủ (≥5 ý tưởng nội bộ/tập)**: Với mỗi tập, tự đề xuất nội bộ ít nhất **5 ý tưởng** đa dạng (đời sống, khoa học, tâm lý, công nghệ, hài hước, hiện tượng gây tò mò), tự chấm điểm độ hấp dẫn/tính trực quan và chọn 1 ý tưởng tốt nhất (ghi ngắn gọn bảng 5 ý tưởng vào đầu `kich-ban.md`). Không hỏi người dùng duyệt ý tưởng, nhân vật hay bối cảnh.

---

## 2. Tìm phần đáng kể: Nhân vật có động cơ & Địa điểm từ sự việc

### 2A. Bốn câu hỏi nhân vật & diễn biến (BẮT BUỘC ghi trong `kich-ban.md`)
Nhân vật phải có **mục tiêu, động cơ, suy nghĩ và hành động dẫn tới kết quả** — không đứng làm người mẫu minh họa cho bài giảng:
1. **Nhân vật muốn làm gì ngay lúc này? Vì sao họ lại chọn cách đó?**
2. **Khán giả dễ đoán điều gì khi nhìn cảnh đầu?**
3. **Chi tiết nào có thể khiến họ thay đổi dự đoán?**
4. **Hành động cuối cùng nào cho thấy nhân vật đã hiểu, đã thay đổi hoặc vẫn còn hiểu lầm?**

### 2B. Ba câu hỏi thiết kế địa điểm 2,5D (BẮT BUỘC ghi trong `kich-ban.md`)
1. **Khán giả cần nhìn thấy điều gì** để hiểu chuyện vừa xảy ra mà không cần đọc chữ?
2. **Đặc điểm vật lý nào của địa điểm này** khiến nhân vật phải di chuyển, gặp khó, tương tác với đạo cụ hoặc phát hiện ra điều bất thường?
3. **Sau hành động, điều gì thay đổi ngay trong khung hình** để người xem tự nhận ra kết quả?

**Bài kiểm tra chống sao chép nền**: Nếu đổi địa điểm (ví dụ đổi bếp thành công viên) mà vị trí người, động tác và góc máy vẫn giữ nguyên được, **thiết kế lại ngay cảnh quan trọng nhất** để hành động bám chặt vào kiến trúc và vật thể của chính nơi đó. **Tuyệt đối không tái sử dụng khuôn nền phẳng lặp lại (`wainscot 960px + sàn ngang 1210px + cửa sổ hình chữ nhật bên phải`)** — mỗi tập có đường chân trời, hình khối kiến trúc và bố cục bất đối xứng riêng.

---

## 3. Chọn cách mở, cách kể & độ dài theo câu chuyện (KHÔNG ÉP KHUÔN CỐ ĐỊNH)

- **Bỏ công thức cố định**: Không ép mọi tập vào cùng 1 khung 5 nhịp, không mặc định mỗi tập phải dài **52 giây** hay có đúng **12 cú máy**, không mặc định mở bằng 2 câu hỏi rồi kết bằng lời khuyên + câu hỏi tương tác.
- **Thử ít nhất 2 cách mở trong nháp**: Chọn cách kéo tò mò trong `1–3 giây` đầu bằng một việc cụ thể: một tiếng động, một kết quả trái dự đoán, một hành động ngập ngừng, một câu nói tự nhiên hoặc một câu hỏi nằm hoàn toàn trong hình. Bỏ màn chào, tiêu đề tĩnh và giới thiệu dài.
- **Chọn cách triển khai phù hợp với điều thú vị nhất**:

| Khi điều thú vị nằm ở… | Cách kể nên thử |
|---|---|
| **Một hiểu lầm hài hước** | Cho người xem cùng hiểu lầm với nhân vật → đổi góc nhìn để lộ chi tiết đã có từ đầu → kết bằng một phản ứng riêng của nhân vật. |
| **Hai cách làm có kết quả khác nhau** | Cho thấy cùng điểm xuất phát, cùng mục tiêu và điều khác biệt giữa hai lựa chọn → để khán giả thấy kết quả → chỉ giải thích phần còn khó hiểu. |
| **Một bí ẩn** | Gài manh mối đủ sớm để khán giả có cơ hội tự đoán → dùng một hành động kiểm tra để loại lời giải sai. |
| **Một chuyện đời thường** | Cho nhân vật muốn một thứ, gặp trở ngại và tự quyết định cách xử lý → để hậu quả của quyết định đó tạo ra cái kết. |

- **Co giãn thời lượng & số cú máy tự nhiên**:
  - Viết câu chuyện liền mạch trước; số cú máy và độ dài đi theo diễn biến (4 đoạn thu giọng chỉ là kỹ thuật thu âm, chia sau khi viết xong).
  - Câu chuyện gọn thì kết gọn; câu chuyện thực sự cần thêm một lần thử, một lựa chọn có hậu quả hoặc một bằng chứng mới thì **cho phép phim dài hơn** (60–120s hoặc hơn). Không lặp lời hay kéo chậm để bù thời lượng.

---

## 4. Kiểm tra nguyên nhân – kết quả & Kiểm chứng thực tế (BẮT BUỘC)
1. **Phép thử bỏ nguyên nhân**: Viết 1 câu giải thích vì sao sự việc xảy ra, rồi thử bỏ nguyên nhân đó đi. **Nếu kết quả vẫn xảy ra y như cũ**, phải tìm đúng nguyên nhân thật hoặc tách riêng nguyên nhân của từng sự việc nối nhau (ví dụ: *vì sao cửa giữa không mở* và *vì sao đâm vào vách kính cố định bên hông* là 2 câu hỏi khác nhau).
2. **Kiểm chứng kiến thức & điều kiện áp dụng**: Với nội dung khoa học hoặc mẹo đời sống, tra nguồn đáng tin cậy, **lưu đường dẫn và phạm vi/điều kiện áp dụng vào `kich-ban.md`**, và đưa điều kiện cần thiết vào lời kể hoặc hình trước khi kết luận (ví dụ: mô hình mưa rơi đều thẳng đứng; không mặc định mọi cảm biến cửa đều chỉ quét đúng giữa thảm). Nếu chưa xác minh được, thu hẹp câu nói về đúng điều cảnh phim cho thấy.
3. **Kiểm tra đại lượng so sánh**: Khi so sánh, rà rõ đang đo thứ gì, trong bao lâu và yếu tố nào giữ giống nhau (ví dụ: số giọt mưa chạm áo trong *1 giây* khác với tổng số giọt trên *cả quãng đường*). Số giả định phải nói rõ là ví dụ. Rà cả tiêu đề, nhãn trên hình và phụ đề để không khẳng định quá mức.

---

## 5. Viết lời tự nhiên & Kể bằng hình ảnh
- **Viết như kể cho một người bạn**:
  - Đọc thành tiếng, gọt bỏ cụm khó nói, từ sai nghĩa (như *"đâm hụt"* khi nhân vật đâm trúng) và văn phong giáo trình (tránh câu nối mặc định *"vật lý chứng minh rồi"*, *"ai ngờ"*, *"vì vậy, lần sau..."*, *"cắt giảm thời gian dính mưa"*).
  - Hình đã cho thấy động tác thì lời bổ sung ý định, suy nghĩ hoặc nguyên nhân; chủ động để khoảng nghỉ ngắn cho tiếng va, tiếng nước nhỏ hoặc ánh mắt tự kể.
- **Không lặp lại sự cố vô ích**: Mỗi lần quay lại tình huống phải thêm thông tin hoặc góc nhìn mới (ví dụ: lần 2 hé lộ thứ nhân vật đang dán mắt nhìn lúc va); nếu chỉ lặp cú va và câu cảm thán thì cắt.
- **Để khán giả tự phát hiện manh mối qua hình ảnh**: Không dán nhãn bật mí kết luận (như `"NA ƯỚT SŨNG!"` / `"TÉP KHÔ HƠN!"`) trước khi người xem kịp nghe tiếng nước nhỏ và nhìn vạt áo.
- **Kết phim tự nhiên, không máy móc**: Khi câu hỏi mở đầu đã được giải đáp, ưu tiên một **hành động hoặc hình ảnh kết gợi lại đầu phim** (callback). Không mặc định kết bằng lời khuyên hay câu hỏi tương tác; chỉ thêm câu hỏi khi nó mở ra lựa chọn đáng bàn và tuyệt đối không hỏi lại điều vừa trả lời.
- **Quy tắc dùng sơ đồ minh họa**: Xóa bỏ bố cục mặc định *"2 nhân vật hai bên + bảng chữ phía trên + phụ đề phía dưới"*. Chỉ dùng sơ đồ khi cơ chế vô hình với mắt thường, gắn sát vào chính vật đang quan sát rồi cắt trở về hành động thật.

---

## 6. Cổng Kiểm Duyệt Kịch Bản Bắt Buộc (Đóng vai người xem khó tính — TRƯỚC KHI TẠO GIỌNG)

Trong `<ma-tap>/kich-ban.md`, ngoài tên tập, câu tóm tắt 1 câu, lời kể hoàn chỉnh, diễn biến hình, nguồn kiểm chứng và ghi chú khác 3 tập trước, **ở mỗi đoạn bắt buộc ghi rõ: *"Khán giả vừa biết thêm gì?"*** — gộp hoặc bỏ ngay đoạn không có đóng góp.

**Trước khi chốt lời để tạo giọng TTS hoặc lập mã dựng, bắt buộc tự đóng vai một người xem khó tính kiểm tra đủ 5 câu hỏi sau và ghi kết quả sửa vào `kich-ban.md`:**
1. **Đọc riêng lời kể**: Có câu nào hỏi lại, kể lại, giải thích lại cùng một ý hoặc nghe như văn bản giáo trình không?
2. **Chỉ nhìn chuỗi hành động**: Có thấy rõ nhân vật muốn gì, đã làm gì và kết quả thay đổi ra sao không?
3. **Đối chiếu từng câu với hình dự định dựng**: Đường đi, thời điểm, trạng thái đèn/đạo cụ, biểu cảm và bằng chứng có khớp 100% không? Có nhãn chữ nào bật mí trước khi người xem kịp quan sát không?
4. **Thử một lời giải khác**: Chi tiết cụ thể nào trong phim giúp khán giả phân biệt được hai cách giải thích?
5. **Thử bỏ câu cuối**: Nếu bỏ câu lời khuyên hoặc câu hỏi tương tác cuối mà cái kết gọn và đắt hơn, hãy dừng ngay ở hành động hoặc phản ứng vừa rồi.

---

## 7. Storyboard & Shot List theo thời gian thực (SAU KHI DUYỆT KỊCH BẢN & ĐO GIỌNG)

Mỗi khoảng `≤ 2,0 giây` nên có biến đổi thị giác mang thông tin mới (không rung lắc vô nghĩa hay chỉ đổi chữ trên bảng). Sau khi kịch bản đã vượt qua Cổng Kiểm Duyệt và đo xong bản thu giọng thật, lập đầy đủ **Bảng Storyboard & Shot List** trong `<ma-tap>/kich-ban.md` với **số cú máy linh hoạt theo diễn biến** (tối thiểu 4 cỡ cảnh/góc máy khác nhau):

| Mốc vào – ra | Điều cần thấy (Khán giả biết thêm gì?) | Vị trí, động tác và ánh mắt | Đạo cụ trước → sau | Cỡ cảnh, góc máy và lý do di chuyển | Âm thanh và điểm cắt |
|---|---|---|---|---|---|
| `0,0–2,4s` | *(Sự việc cụ thể + thông tin mới)* | *(Vùng đứng/đi, động cơ hành động, ánh mắt liếc trước khi đầu/tay chuyển)* | *(Trạng thái đạo cụ đổi từ A → B)* | *(WS / MS / CU / ECU / OTS / POV / Thấp / Cao + Dolly / Pan / Tracking / Tĩnh — lý do chọn)* | *(Lời kể/khoảng lặng + SFX + lý do cắt)* |
