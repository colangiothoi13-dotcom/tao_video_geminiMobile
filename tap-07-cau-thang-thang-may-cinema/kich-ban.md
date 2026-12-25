# Tập 07 (Bản Đạo Diễn 2,5D — Cinema V2): Leo 4 tầng lại nhanh hơn thang máy?

- **Mã bản dựng**: `tap-07-cau-thang-thang-may-cinema` (remake nâng cấp theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `videoDauRa/tap-07-cau-thang-thang-may.mp4`).
- **Tệp xuất dự kiến**: `videoDauRa/tap-07-cau-thang-thang-may-cinema.mp4` + `.srt` (`1080 × 1920`, `30 fps`, `53,54s` / `1606 khung`).
- **Giọng kể**: Tái sử dụng nguyên vẹn 4 bản thu **Gemini `Sulafat`** gốc (`gemini-3.1-flash-tts-preview`, `F0 std 3,93–4,41 st`, `atempo = 1,14x`).
- **Dàn diễn viên gốc (`hanh-dong-v3.mjs`, giữ nguyên 100% tạo hình)**:
  - **Chính**: Kính (`02-Kinh.png`), Cô Sáu (`06-Co-Sau.png`).
  - **Quần chúng làm môi trường sống**: Tếu (`01-Teu.png`), Tép (`04-Tep.png`), Na (`03-Na.png`).

---

## 1. Soi 3 tập gần nhất (`videoDauRa/`) & Chống lặp bố cục

Đã xem trực tiếp bảng khung hình của `EP09`, `EP10` và `EP11` (cùng bản gốc `EP07`):
- **Lặp đã thấy**: Cả 3 tập đều đặt **2 nhân vật đứng hai mép trái–phải** cùng 1 đường chân trời (`y = 920`), **cỡ cảnh trung–toàn cố định**, nửa sau đều biến thành **3–4 thẻ trắng bo góc xếp phía trên đầu nhân vật**. Riêng bản `EP07` cũ còn nhìn thấy khe nền tường trống phẳng khi hiện thẻ và bậc thang cụt ở góc phải.
- **Cách `EP07 Cinema V2` kể khác hẳn**:
  - **0 thẻ trắng bo góc treo trên đầu nhân vật.** Mọi cơ chế (chờ gọi cabin, dừng tầng 2–3, tốn `+20s` đóng mở cửa, dưới 5 tầng leo bộ thắng) được **tích hợp thẳng vào kiến trúc 4 tầng cắt lớp & khe cửa thang máy** rồi cắt ngay về hành động thật.
  - **15 cú máy full-frame `1080 × 1920`** với đa dạng cỡ cảnh & góc máy: góc thấp (`Low MS`), toàn cảnh sảnh có cột tiền cảnh parallax (`WS`), cận tay bấm nút (`ECU`), tracking xuyên lan can cầu thang (`Low Track`), nội thất cabin thang máy chật chội, góc qua vai từ trong cabin (`OTS`), cận mặt + đồng hồ (`CU`), mặt cắt dọc tòa nhà 4 tầng, cận khe cửa đếm vòng `+20s`, cận mặt tĩnh đẩy kính và khung kết có chiều sâu cửa thang máy đóng lại phía sau.
  - **Tương phản ánh sáng kể chuyện**: Khu thang máy lạnh xanh xám (bị động, tù túng, chờ đợi) đối lập hoàn toàn với cầu thang bộ ngập nắng vàng sáng chiếu xiên từ ô cửa sổ (chủ động, thoáng, nhịp bước đều).

---

## 2. Thiết kế địa điểm từ sự việc (3 câu hỏi bắt buộc)

1. **Khán giả cần nhìn thấy điều gì để hiểu chuyện vừa xảy ra mà không cần đọc chữ?**
   - Thấy Kính chờ trước thang máy và bị kẹt trong cabin đông người cứ mở ra đóng lại ở `T2` và `T3`; đồng thời thấy Cô Sáu bước liên tục qua các biển tường `T2`, `T3` lên `T4` rồi đứng vẫy tay sẵn khi cửa thang máy của Kính vừa mở.
2. **Đặc điểm vật lý nào của địa điểm này khiến nhân vật phải hành động, gặp khó hoặc phát hiện ra điều bất thường?**
   - **Thang máy kín**: Nút gọi sáng chờ, màn LED nhảy từng tầng, cửa thép mở–đóng chậm rãi mỗi lần đón thêm người (`Tếu`, `Tép`) ép Kính nép sát vách.
   - **Cầu thang bộ chéo 4 tầng**: Tay vịn lan can thép, chiếu nghỉ có cửa sổ nắng và biển tầng painted lớn trên tường ép Cô Sáu bước đều từng bậc theo `swingArms("thang")` không dừng.
3. **Sau hành động, điều gì thay đổi trong khung hình để người xem tự nhận ra kết quả?**
   - Cửa thép mở hé ra ánh nắng tầng `T4` nơi Cô Sáu đã đứng vẫy tay chờ sẵn (+ đồng hồ Kính báo chênh hơn 1 phút); ở cú kết sáng hôm sau, chính Kính quay sang leo cầu thang bộ cùng Cô Sáu, trong khi cửa thang máy phía sau tự đóng lại trống không.

---

## 3. Bảng Storyboard & Shot List (15 cú máy bám đúng mốc thu `Sulafat` thực tế)

*(Tất cả thời lượng đã nhân hệ số `scale = 1 / 1.138` từ 4 bản thu `Sulafat` gốc; `seg_gap = 0,22s` giữa 4 đoạn cảm xúc.)*

| Cú máy | Mốc vào – ra | Điều cần thấy | Vị trí, động tác và ánh mắt | Đạo cụ trước → sau | Cỡ cảnh, góc máy & lý do di chuyển | Âm thanh & điểm cắt |
|---|---|---|---|---|---|---|
| `sh01_low_wait` | `0,00 – 2,94s` | Kính bấm thang máy hiện đại nhưng phải chờ sốt ruột | Kính ở 1/3 trái nhìn lên bảng đèn, gõ chân nhẹ; tiền cảnh cột sảnh/vai người chờ (`Tếu`) mờ nhẹ | Nút gọi tắt → sáng cam; LED `T6 ▼` → `T5 ▼` | **Trung cảnh góc thấp (Low MS)** + dolly nhẹ lên trên tôn vẻ cao ngạo tòa nhà & sự sốt ruột | *"Kính bấm thang máy hiện đại lại phải đứng chờ mỏi chân,"* + `click/buzz` |
| `sh02_ots_stair_win` | `2,94 – 6,55s` | Cô Sáu leo bộ tới trước ở tầng `T4` trong nắng ấm | Cô Sáu bước lên bậc trên phải, ngoái lại cười vẫy tay; mắt nhìn thẳng về máy trước khi tay giơ | Biển `T4` ngập nắng; dấu `?` nhỏ cạnh bảng đèn `T4` | **Trung–toàn góc cao nhẹ** từ ô cửa sổ chiếu nghỉ, pan nhẹ theo bóng nắng | *"còn Cô Sáu leo bộ bốn tầng lại tới trước. Sao vô lý vậy?"* + `ding` → cắt hồi tưởng |
| `sh03_lobby_wide` | `6,55 – 10,07s` | Sảnh sáng thứ hai đông nghịt: 2 lối đi rõ rệt | Kính & Cô Sáu bước từ phải sang giữa (`swingArms("di")`); `Tếu`, `Tép`, `Na` xếp hàng chờ thang trái | Cột đá tiền cảnh lướt nhanh tạo parallax; 2 biển `THANG MÁY` / `THANG BỘ` | **Toàn cảnh (WS) pan ngang** + parallax 4 lớp (`fg` cột đá `1.5x`) để định vị không gian | *"Sáng thứ hai đông nghịt, cả hai cùng từ tầng một lên tầng bốn."* |
| `sh04_split_choice` | `10,07 – 13,60s` | Kính bấm thang máy tự tin; Cô Sáu rẽ sang cầu thang | Cận tay Kính nhấn nút `▲`, Kính cười đắc ý; sâu phía sau cô Sáu liếc sang phải rồi quay người rẽ vào vòm nắng | Nút `▲` bật sáng; lối vòm thang bộ mở ra ánh nắng | **Cận đạo cụ → Dolly lùi nhẹ** chuyển trọng tâm mắt từ ngón tay Kính sang bước rẽ Cô Sáu | *"Kính tự tin bấm thang máy, còn Cô Sáu rẽ ngay sang cầu thang bộ."* + `tick` |
| `sh05_stair_track_low` | `13,60 – 16,23s` | Cô Sáu bước đều thoăn thoắt không nghỉ | Cô Sáu leo chéo từ dưới trái lên trên phải (`swingArms("thang")`, `farArm` sạch), mắt nhìn bậc trước | Biển sơn `T2` lướt qua; lan can thép tiền cảnh trượt nhanh `1.5x` | **Tracking thấp qua lan can thép** (giấu nửa thân dưới nhịp điệu), khẳng định đà leo không dừng | *"Cô Sáu bước đều từng bậc thoăn thoắt không nghỉ,"* + `footstep ticks` |
| `sh06_cabin_interior` | `16,23 – 19,80s` | Trong cabin kín: dừng đón `T2`, `T3` bị ép chật cứng | Kính đứng giữa → `Tếu` chen vào ở `T2` → `Tép` chen tiếp ở `T3` ép Kính toát mồ hôi nhìn đồng hồ | Đèn cabin `T1 → T2 → T3`; cửa mở/đóng 2 lần thật | **Trung cảnh nội thất cabin (khung hẹp lạnh xanh)** + rung rất nhẹ lúc thang dừng, cắt đúng lúc `T3` đóng | *"trong khi thang máy Kính cứ dừng đón ở tầng hai rồi tầng ba."* + 2× `ding` |
| `sh07_door_open_ots` | `19,80 – 24,07s` | Cửa thang máy mở ở `T4`, lộ ngay Cô Sáu chờ sẵn | Máy đặt sau vai Kính trong khoang tối lạnh; cửa thép tách ngang mở sáng rực, Cô Sáu giơ tay vẫy từ nắng | Cửa thép đóng kín → trượt mở hoàn toàn sang 2 biên làm tiền cảnh | **Góc qua vai (OTS) từ trong cabin nhìn ra** + ánh sáng ấm tràn vào khi cửa mở | *"Cửa thang tầng bốn vừa mở, Kính thấy Cô Sáu đã vẫy tay chờ sẵn!"* + `ding/sparkle` |
| `sh08_time_gap_cu` | `24,07 – 26,18s` | Phản ứng sốc của Kính & chênh lệch hơn 1 phút | Kính nghiêng nhìn đồng hồ cổ tay (mắt liếc trước → đầu cúi → miệng há); nhãn nhỏ `+1p15` cạnh mặt đồng hồ | Kim đồng hồ quay quá 1 vòng; nhãn `+1p15` bám sát đồng hồ | **Cận mặt (CU) tĩnh có chủ đích** để đọc trọn nét mặt nhỏ rồi cắt sang giải thích | *"Chênh nhau tận hơn một phút đồng hồ!"* + `whoosh` |
| `sh09_cross_section_tower` | `26,18 – 32,38s` | Toàn cảnh 4 tầng cắt lớp: thang nhanh nhưng dừng liên tục | Thang máy bên trái chạy vụt rồi dừng nhấp nháy ở `T1`, `T2`, `T3`; đường xanh bên phải Cô Sáu đi liền mạch | Sơ đồ gắn thẳng lên khung tòa nhà 4 tầng (không hộp thẻ rời!) | **Toàn cảnh mặt cắt đứng** + máy tilt chậm lên theo hành trình từ `T1 → T4` | *"Đây là bẫy thời gian chờ... mất giờ gọi cabin và dừng đón từng tầng."* + `pop` |
| `sh10_ecu_door_timer` | `32,38 – 34,81s` | Mỗi lần dừng mở–đóng tốn trọn 20 giây | Khe cửa thang máy mở ra, bóng người bước qua, cửa đóng lại khít | Vòng đếm đỏ **`+20s`** vẽ trực tiếp quanh khe cửa thép | **Đặc tả (ECU) khe cửa thép** khóa máy để cảm nhận sự chậm chạp | *"Mỗi lần dừng mở đóng tốn thêm hai mươi giây,"* + `tick` |
| `sh11_split_floor_race` | `34,81 – 39,82s` | Dưới 5 tầng: leo thẳng 1 mạch thắng đứt dừng 3 trạm | Vùng xanh `T1–T4 (< 5 TẦNG)` sáng ngay trên thân tòa nhà; mũi tên xanh vượt mốc `T4` trước mũi tên đỏ dừng ở `T3` | Cột thời gian tích hợp ngay sát hố thang & lồng cầu thang | **Trung–toàn mặt cắt tòa nhà** dolly nhẹ vào vùng `T4` ngay lúc chạm đích | *"nên dưới năm tầng, leo bộ thẳng một mạch lại nhanh hơn hẳn!"* + `chime` |
| `sh12_stair_pov_sun` | `39,82 – 42,28s` | Gợi ý thực tế: sáng hôm sau tại cửa thang bộ `T1 → T4` | POV hướng vào cửa cầu thang bộ ngập nắng sớm, mũi tên dẫn hướng xanh vẽ ngay trên tay vịn | Biển `T1–T4` rực sáng; không bảng thẻ | **POV góc thấp bước vào vòm thang bộ** (dolly tiến nhẹ theo ánh sáng) | *"Lần sau đi từ tầng bốn trở xuống giờ cao điểm,"* + `chime` |
| `sh13_stairs_duo_track` | `42,28 – 46,21s` | Cả Cô Sáu lẫn Kính hào hứng leo bộ cùng nhau | Cô Sáu dẫn đầu, Kính bước theo sau đều nhịp (`swingArms("thang")` cả 2!), cười tươi không mệt | Lan can tiền cảnh trượt nhanh; vệt nắng lướt trên mặt tường | **Tracking chéo theo đà leo** của cả hai lên chiếu nghỉ `T4` | *"cứ chọn cầu thang bộ vừa nhanh gọn, vừa tập thể dục khỏe chân!"* |
| `sh14_kinh_cu_glasses` | `46,21 – 48,46s` | Kính đẩy kính 1 lần gật gù bái phục | Cận mặt Kính tại `T4`: mắt liếc sang phải 2 khung → tay nâng gọng kính đúng 1 lần → gật đầu cười | Kính phản xạ vệt nắng nhẹ; không lặp loop | **Cận mặt (CU) máy yên hoàn toàn** để đọc diễn xuất lệch nhịp | *"Kính đẩy gọng kính gật gù bái phục,"* + `tick` |
| `sh15_cosau_warm_end` | `48,46 – 53,54s` | Cô Sáu chống cằm cười tâm đắc; cửa thang máy sau lưng đóng trống | Cô Sáu ở 1/3 phải-gần chống cằm cười nửa miệng nhìn Kính/máy; Kính đứng lùi sau bên trái cạnh thang máy giơ ngón tay/vẫy nhẹ | Cửa thang máy phía sau tự khép lại trống không (*ding!*); nhãn nhỏ gắn cạnh 2 cửa | **Trung–cận sâu 2 lớp (Depth Two-Shot)** trước ô cửa nắng lớn + dolly lùi nhẹ kết ấm | *"Cô Sáu chống cằm cười đầy tâm đắc. Bạn thường chọn leo bộ hay chờ thang máy?"* + `sparkle` |
