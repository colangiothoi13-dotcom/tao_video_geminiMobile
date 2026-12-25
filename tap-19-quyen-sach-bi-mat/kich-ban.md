# Tập 19 — `tap-19-quyen-sach-bi-mat`: Ai đã đọc trộm cuốn sổ của Chú Tư?

- **Tóm gọn một câu**: Cuốn sổ công thức nấu phở của Chú Tư bị lật dở và kẹp một mảnh lá phong đỏ — Na chỉ cần nhìn đúng một chi tiết trên tay áo Kính là tìm ra ngay ai vừa lén xem sổ.
- **Nhân vật (`hanh-dong-v3.mjs`)**: `Chú Tư` (`05-Chu-Tu.png`), `Na` (`03-Na.png`), `Tếu` (`01-Teu.png`), `Kính` (`02-Kinh.png`).
- **Thể loại & Nhịp**: Trinh thám đời thường gài manh mối sớm (**10 cú máy**, ~**46–50 giây**).

---

## 1. Đối chiếu 3 tập gần nhất (`EP12`, `EP13`, `tap-18`)
- **Cách kể đã lặp trước đây**: `EP12/13` hỏi 2 câu + giảng bài + lời khuyên + câu hỏi cuối; `tap-18` là hài bếp núc thử sức thất bại → mẹo nước ấm.
- **Cách `tap-19` khác hẳn**:
  - **Bí ẩn trinh thám gài manh mối trực quan từ giây 1**: Không giảng khoa học, không lời khuyên, không câu hỏi tương tác. Mở bằng tiếng cửa gỗ *CẠCH!* và cuốn sổ bìa nâu bị đặt ngược trên bàn trà, bên trong thò ra đúng một góc lá phong đỏ.
  - Khán giả tinh mắt thấy Kính từ ban công gió thu bước vào ở cú 3 là có thể tự đoán ra trước khi Na kiểm tra!
- **Bối cảnh khác biệt**: **Phòng trà gỗ cổ điển nhìn xéo sang cửa ban công mùa thu** (lá phong đỏ ngoài hiên, bàn trà thấp, tách trà bốc khói, rèm sáo trúc tiền cảnh bên phải) — hoàn toàn khác bếp sáng `tap-18`, phố mưa `EP13` và siêu thị `EP12`.

---

## 2. Bốn câu hỏi nhân vật & Ba câu hỏi địa điểm
- **4 câu hỏi nhân vật**:
  1. *Muốn gì & vì sao?* Kính mê mùi nước dùng phở của Chú Tư nên tranh thủ lúc Chú Tư xuống bếp chạy từ ban công vào lật xem công thức; nghe tiếng bước chân nên vội khép sổ đặt ngược.
  2. *Khán giả dễ đoán gì ở cảnh đầu?* Dễ nghi Tếu vì Tếu hay tò mò và đang đứng gần bàn trà nhất.
  3. *Chi tiết nào đảo dự đoán?* Cuốn sổ kẹp một chiếc lá phong đỏ khô từ ngoài ban công gió thu; Tếu ở trong nhà cầm cốc nước cam sạch bong, còn tay áo xanh của Kính vẫn dính đúng một mảnh lá phong đỏ y hệt!
  4. *Hành động cuối?* Kính đỏ mặt thừa nhận; Chú Tư cười rung vai rồi tự tay mở trang sổ đưa Kính đọc thoải mái.
- **3 câu hỏi địa điểm**:
  1. *Cần thấy gì không cần chữ?* Cuốn sổ bìa nâu bị đặt ngược + góc lá phong đỏ thò ra; ban công lá phong rơi ngoài cửa; Tếu sạch sẽ ↔ tay áo Kính dính mảnh lá đỏ (`p.bodyMark` khóa liên tục!).
  2. *Đặc điểm vật lý của phòng trà?* Cửa ban công mở hé đón gió thu làm lá phong chỉ rơi ngoài hiên — ai vừa từ ban công bước vào mới dính lá.
  3. *Điều gì thay đổi trong khung hình?* Cuốn sổ từ trạng thái bị giấu/đặt ngược chuyển sang được Chú Tư mở rộng trang chia sẻ công khai giữa bàn trà.

---

## 3. Logic nguyên nhân – kết quả & Kiểm chứng
- **Phép thử bỏ nguyên nhân**: Nếu bỏ chiếc lá phong đỏ kẹt trong sổ (hoặc bỏ ban công mùa thu ngoài hiên), không có bằng chứng phân biệt Tếu với Kính. Chính sự khớp đôi giữa *lá phong kẹt trang sổ* + *ban công gió thu* + *mảnh lá phong đỏ trên tay áo Kính (`p.bodyMark`)* tạo suy luận chặt chẽ 100%.
- **Không cần nguồn khoa học bên ngoài**: Tình huống trinh thám suy luận hư cấu tự nhất quán hoàn toàn từ các chi tiết gài sẵn trong cảnh.

---

## 4. Lời kể liền mạch & Kiểm duyệt từng đoạn (*Khán giả vừa biết thêm gì?*)
1. `sh01_notebook_clue_hook`: *"Cạch! Chú Tư vừa quay lại phòng trà đã khựng ngay: cuốn sổ công thức nấu phở bị đặt ngược gáy, mép trang còn thò ra một góc lá phong đỏ."* — *Biết thêm gì?* Sự cố (sổ bị mở) + manh mối vật lý đầu tiên (lá phong đỏ).
2. `sh02_two_suspects_ws`: *"Trong phòng chỉ có hai người: Tếu đang cầm cốc nước cam đứng ngay cạnh bàn, còn Kính thì ngồi góc ghế lau kính."* — *Biết thêm gì?* Hai nghi phạm trong phòng; khán giả dễ nghi Tếu đứng gần bàn.
3. `sh03_balcony_wind_ms`: *"Ngoài ban công, gió thu đang thổi từng đợt lá phong đỏ rơi đầy sàn gạch. Trong nhà thì cửa kính chắn kín, chẳng có chiếc lá nào bay tới tận bàn trà."* — *Biết thêm gì?* Điều kiện vật lý của địa điểm: lá phong chỉ có ở ngoài ban công.
4. `sh04_teu_alibi_cu`: *"Tếu vội xua tay thanh minh: nãy giờ cậu chỉ ở trong bếp rót nước cam, chẳng hề bước ra hiên."* — *Biết thêm gì?* Lời khai của Tếu (sẽ được kiểm chứng bằng hình).
5. `sh05_na_inspect_ots`: *"Na không hỏi thêm câu nào. Cô nàng chỉ thong thả đi một vòng, liếc kỹ từ đôi tay Tếu sang tận vạt áo Kính."* — *Biết thêm gì?* Hành động kiểm tra trực quan thay vì cãi nhau.
6. `sh06_sleeve_leaf_ecu`: *"Áo trắng của Tếu sạch bong. Nhưng trên tay áo xanh của Kính lại dính đúng một mảnh lá phong đỏ khô hệt như chiếc lá kẹt trong cuốn sổ!"* — *Biết thêm gì?* Bằng chứng trực tiếp loại Tếu và chỉ đúng Kính.
7. `sh07_kinh_blush_cu`: *"Kính khựng tay lau kính, cúi xuống nhìn tay áo mình rồi đỏ bừng cả tai."* — *Biết thêm gì?* Phản ứng nhận tội không thể chối cãi.
8. `sh08_kinh_confess_ms`: *"Hóa ra cậu vừa từ ngoài ban công vào, thấy sổ để mở nên tò mò lật xem Chú Tư nêm gia vị gì mà nồi phở thơm nức cả xóm."* — *Biết thêm gì?* Động cơ thật dễ thương của Kính.
9. `sh09_chutu_laugh_ms`: *"Nghe vậy, Chú Tư bật cười rung cả vai. Chú cầm cuốn sổ lật ngay trang nước dùng đặt trước mặt Kính."* — *Biết thêm gì?* Phản ứng ấm áp đảo ngược sự căng thẳng.
10. `sh10_tea_room_end`: *"Bí quyết gì đâu, muốn học thì cứ hỏi thẳng, lần sau đừng để lá mùa thu tố cáo nữa nhé!"* — *Biết thêm gì?* Câu kết hóm hỉnh khép vòng chi tiết lá phong đầu phim.

---

## 5. Cổng Kiểm Duyệt Kịch Bản (Người xem khó tính — ĐẠT TRƯỚC TTS)
1. **Đọc riêng lời kể**: Mạch trinh thám tự nhiên, không giảng bài, không lặp ý, không câu hỏi tương tác cuối.
2. **Chỉ nhìn chuỗi hành động**: Thấy cuốn sổ ngược + lá đỏ → ban công lá rơi → Na kiểm tra áo Tếu sạch vs tay áo Kính dính lá đỏ → Kính giật mình → Chú Tư mở sổ chia sẻ.
3. **Khớp hình – lời & không bật mí sớm**: Khóa mảnh lá phong đỏ trên tay áo Kính qua `p.bodyMark` xuyên suốt từ `sh02` → `sh10` (để khán giả tinh mắt có thể tự thấy từ `sh02` mà không dán nhãn `"THỦ PHẠM!"` sớm!).
4. **Phép thử lời giải khác**: Không có gió lùa vào bàn trà (đã nêu rõ ở `sh03` và thể hiện bằng khung cửa ban công khép hờ xa bàn) → lá chỉ có thể dính theo người từ ban công vào.
5. **Thử bỏ câu cuối**: Câu chốt callback lá mùa thu ở `sh10` vừa hài hước vừa khép gọn toàn bộ câu chuyện.
