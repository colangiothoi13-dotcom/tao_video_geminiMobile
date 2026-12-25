# Tập 12 — `tap-12-cua-kinh-sieu-thi`: Sao cửa siêu thị tự mở mà Tếu lại đâm sầm?

- **Mã tập**: `tap-12-cua-kinh-sieu-thi` (`1080 × 1920`, `30 fps`, ~`51–54s`, giọng kể **Gemini `Sulafat`** 4 đoạn cảm xúc liền mạch).
- **Dàn diễn viên gốc (`hanh-dong-v3.mjs`)**: Tếu (`01-Teu.png`), Kính (`02-Kinh.png`), cùng quần chúng `Na` (`03-Na.png`) và `Chú Tư` (`05-Chu-Tu.png`) bước qua cửa siêu thị tạo bối cảnh sống động.

---

## 1. Soi 3 tập gần nhất & Chống lặp bố cục

- Đối chiếu trực tiếp với 3 tập gần nhất (`EP01 Cinema` phòng khách nắng sớm, `EP02 Cinema` đường chạy công viên, `EP04 Cinema` phòng tối cúp điện):
  - Xóa bỏ hoàn toàn khuôn tường phẳng `wainscot 960 / floor 1210 / cửa sổ chữ nhật góc phải` và bỏ kiểu đặt vật chính giữa kèm pill treo `y=400`.
  - **EP12** xây dựng **mặt tiền lối vào siêu thị kính xanh–vàng 2,5D**: mái hiên siêu thị có biển lớn `"SIÊU THỊ"`, hai cánh cửa trượt kính trong suốt có vệt phản chiếu chéo, thảm chùi chân đen phối cảnh nghiêng, **cảm biến hồng ngoại đen gắn trên khung cửa chiếu nón quét xanh/đỏ xuống thảm**, và **xe đẩy hàng tiền cảnh trượt parallax**!

---

## 2. Thiết kế địa điểm từ sự việc (3 câu hỏi bắt buộc)

1. **Khán giả cần nhìn thấy điều gì để hiểu chuyện vừa xảy ra mà không cần đọc chữ?**
   - Na đi giữa thảm chào → đèn cảm biến trên khung cửa bật xanh → hai cánh cửa kính trượt tách rộng; ngay sau đó Tếu vội vã chạy lấn sát mép vách kính cố định bên phải (ngoài vùng chùm tia cảm biến!) nên cửa không mở và Tếu đập mặt *BỐP!* vào kính.
2. **Đặc điểm vật lý nào của địa điểm khiến nhân vật gặp khó hoặc lộ cơ chế?**
   - **Mắt cảm biến chuyển động gắn trên đỉnh khung cửa** chỉ quét vùng hình nón ngay trước hai cánh cửa trượt, không quét tới tấm vách kính cố định hai bên — cùng độ trong suốt của kính khiến Tếu không phân biệt được cửa trượt với vách cố định.
3. **Sau hành động, điều gì thay đổi ngay trong khung hình?**
   - Kính chỉ lên hộp cảm biến bật chùm quét trực quan; Tếu bước lùi lại đi đúng giữa thảm chào → đèn cảm biến bật xanh, hai cánh cửa trượt mở êm ru cho hai đứa đi qua mua kem.

---

## 3. Lời kể 4 đoạn cảm xúc (Single Source of Truth)

- **Đoạn 1 (`seg1_ngacnhien` — Kể ngạc nhiên, nhấn nhịp hài bất ngờ)**:
  - *"Cửa siêu thị tự mở vèo vèo cho bao nhiêu người, vậy mà tới lượt Tếu lại đâm sầm vào kính!"*
  - *"Sao máy móc lại phân biệt đối xử vậy?"*
- **Đoạn 2 (`seg2_tomo` — Kể tò mò, nhịp gọn)**:
  - *"Na vừa thong thả bước giữa thảm chào, hai cánh cửa liền trượt mở êm ru."*
  - *"Thấy quầy kem bên trong, Tếu vội vàng lao sát mép tường bên phải, định lách nhanh vào trước."*
  - *"Bốp một cái, mũi Tếu dính chặt lên tấm kính trong suốt, đau điếng cả mặt!"*
- **Đoạn 3 (`seg3_giaithich` — Giải thích chắc chắn, nhấn cơ chế)**:
  - *"Kính đẩy gọng kính rồi chỉ thẳng lên hộp đen nhỏ xíu trên đỉnh khung cửa."*
  - *"Đó là mắt cảm biến chuyển động, chỉ quét đúng vùng hình nón ngay giữa lối đi."*
  - *"Tếu chạy lệch ra vách kính cố định bên hông, nằm ngoài tầm quét nên cửa chẳng hề mở ra!"*
- **Đoạn 4 (`seg4_meoket` — Chia sẻ mẹo vui, chậm ấm ở cuối)**:
  - *"Lần sau đi cửa tự động, cứ bước thẳng vào giữa thảm chào để cảm biến kịp nhận ra bạn."*
  - *"Tếu xoa trán cười trừ, bước lại đúng giữa lối đi và cửa lập tức mở rộng đón hai đứa vào mua kem."*
  - *"Bạn đã bao giờ đâm hụt vào cửa kính trong suốt chưa?"*

---

## 4. Bảng Storyboard & Shot List (12 cú máy đa góc)

| Cú máy | Điều cần thấy | Vị trí, động tác & ánh mắt | Đạo cụ trước → sau | Cỡ cảnh, góc máy & lý do |
|---|---|---|---|---|
| `sh01_door_bonk_hook` | Tếu chạy lao sát mép kính → đập *BỐP!* trượt xuống mặt kính | Tếu lao từ trái sang phải sát mép kính, giật nảy | Cửa đóng im → dấu bàn tay & sao quay trên kính | **Low Angled MS + xe đẩy tiền cảnh** |
| `sh02_question_ots` | Qua vai Kính nhìn Tếu xoa trán méo mặt trước cửa kính | Kính đẩy kính tiền cảnh trái; Tếu đứng bên phải ngơ ngác | Kính trong suốt không nhúc nhích | **OTS (Over-the-Shoulder)** |
| `sh03_na_smooth_pass` | Na thong thả đi giữa thảm (`swingArms("di")`) → cửa trượt tách rộng! | Na bước qua giữa thảm; đèn cảm biến chuyển xanh | Cửa đóng → trượt tách đôi êm ru | **Wide Establishing + Parallax cart** |
| `sh04_teu_icecream_dash` | Tếu thấy quầy kem phía trong, lao vội (`swingArms("chay")`) lệch sát mép phải | Mắt Tếu liếc quầy kem trước → cắm đầu chạy lệch phải | Quầy kem rực màu sau kính | **Tracking Shot lệch phải** |
| `sh05_glass_bonk_ecu` | Đặc tả mặt Tếu đập *BỐP!* vào mặt kính phản chiếu | Mắt tròn xoe, vòng va chạm tỏa ra trên mặt kính | Kính phẳng → vệt va chạm + 3 ngôi sao | **Macro Impact ECU** |
| `sh06_kinh_points_sensor` | Kính đẩy kính rồi chỉ thẳng lên hộp cảm biến đen trên đỉnh cửa | Mắt Kính liếc lên trước → tay nâng chỉ thẳng | Hộp cảm biến trên khung cửa lóe đèn đỏ | **Low Angle ngước lên khung cửa** |
| `sh07_sensor_cone_ecu` | Đặc tả hộp cảm biến phát nón tia quét xanh xuống đúng giữa thảm chào | Tia quét dạng nón chiếu thẳng từ cảm biến xuống thảm | Vùng giữa thảm sáng xanh `VÙNG QUÉT` | **In-world Sensor Overlay Angle** |
| `sh08_outside_zone_top` | Góc cao nhìn xuống thảm: Na trong vùng xanh ↔ Tếu chạy ngoài vùng đỏ! | Tếu lệch hẳn sang vách kính cố định ngoài rìa nón quét | Vạch đứt đỏ khoanh vùng ngoài tầm quét | **High Top-Down POV** |
| `sh09_center_mat_tip` | Mũi tên dẫn bước thẳng vào giữa thảm chào → cửa tự động tách mở | Chú Tư bước giữa thảm làm mẫu, cảm biến nháy xanh | Cửa trượt mở mượt mà | **Medium Action Shot** |
| `sh10_teu_rub_head_cu` | Cận mặt Tếu gãi đầu cười trừ ngượng ngùng | Tay phải gãi sau gáy (`behind:[false,true]`) + giọt mồ hôi | Biểu cảm ngượng → cười tươi | **Static Reaction CU** |
| `sh11_walk_in_together` | Tếu & Kính cùng bước thẳng giữa thảm (`swingArms("di")`), cửa mở rộng | Hai nhân vật bước từ tiền cảnh tiến sâu vào trong siêu thị | Cửa đóng → mở rộng đón 2 đứa | **Depth Walk-In Tracking** |
| `sh12_icecream_end` | Hai đứa cầm que kem cười vui bên trong quầy siêu thị | Kính & Tếu cụng que kem, nền quầy hàng mờ chiều sâu | Cầm que kem mát lạnh | **Warm Asymmetric Finale** |
