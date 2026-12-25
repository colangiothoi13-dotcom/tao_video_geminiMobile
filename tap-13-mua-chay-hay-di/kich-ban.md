# Tập 13 — `tap-13-mua-chay-hay-di`: Trời mưa không ô: Chạy nhanh hay đi bộ ít ướt hơn?

- **Mã tập**: `tap-13-mua-chay-hay-di` (`1080 × 1920`, `30 fps`, ~`51–54s`, giọng kể **Gemini `Sulafat`** 4 đoạn cảm xúc liền mạch).
- **Dàn diễn viên gốc (`hanh-dong-v3.mjs`)**: Tép (`04-Tep.png` — chạy nước rút `swingArms("rut")`), Na (`03-Na.png` — đi bộ `swingArms("di")`), và Cô Sáu (`06-Co-Sau.png` đứng trú dưới mái hiên chờ sẵn).

---

## 1. Soi 3 tập gần nhất & Chống lặp bố cục

- Đối chiếu với 3 tập gần nhất (`EP12` mặt tiền siêu thị kính ban ngày, `EP01 Cinema` phòng khách nắng sớm, `EP02 Cinema` công viên nắng chiều):
  - **EP13** chuyển hẳn sang **con phố chiều tối mưa rào ánh đèn đường vàng 2,5D**: cột đèn đường vàng có quầng sáng mờ, mặt đường nhựa tối loang phản bóng nước mưa, vũng nước bắn tia khi bàn chân chạm đất, mái hiên quán tạp hóa tiền cảnh trượt parallax, và **sơ đồ phân tách trực tiếp 2 luồng hạt mưa (từ trên đầu ↔ tạt phía trước)** ngay trên thân nhân vật! **0 tường phẳng `wainscot 960 / cửa sổ phải`.**

---

## 2. Thiết kế địa điểm từ sự việc (3 câu hỏi bắt buộc)

1. **Khán giả cần nhìn thấy điều gì để hiểu chuyện vừa xảy ra mà không cần đọc chữ?**
   - Cơn mưa rào bất ngờ ập xuống giữa phố: Na đi bộ thong thả còn Tép chạy nước rút về mái hiên của Cô Sáu. Vào tới mái hiên, áo Na ướt sũng sẫm màu nhỏ giọt còn Tép chỉ ướt nhẹ phía trước!
2. **Đặc điểm vật lý nào của địa điểm khiến nhân vật gặp khó hoặc lộ cơ chế?**
   - **Mưa rơi thẳng đứng dày đặc dọc cả đoạn phố dài** khiến tổng lượng nước tạt từ phía trước như nhau trên cùng quãng đường, nhưng lượng nước rơi từ đỉnh đầu tỉ lệ thuận với **thời gian** đứng ngoài trời!
3. **Sau hành động, điều gì thay đổi ngay trong khung hình?**
   - Độ ẩm trên áo Tép (khô ráo hơn rõ rệt) ↔ Na (ướt sũng nhỏ nước) ngay khi hai đứa bước vào dưới mái hiên vàng ấm của Cô Sáu!

---

## 3. Lời kể 4 đoạn cảm xúc (Single Source of Truth)

- **Đoạn 1 (`seg1_ngacnhien` — Kể ngạc nhiên, lên giọng câu hỏi)**:
  - *"Trời đổ mưa rào mà quên mang ô: chạy hết tốc lực hay cứ đi bộ bình tĩnh sẽ ít ướt hơn?"*
  - *"Chạy nhanh có bị tạt mưa nhiều hơn không?"*
- **Đoạn 2 (`seg2_tomo` — Kể hồi hộp sinh động, nhịp gọn)**:
  - *"Mưa vừa trút xuống giữa phố, Tép cắm đầu chạy nước rút một mạch về mái hiên."*
  - *"Na lại sợ chạy nhanh bị tạt ướt mặt nên cứ thong thả bước từng bước."*
  - *"Vào tới chỗ Cô Sáu, ai ngờ áo Na ướt sũng nhỏ giọt, còn Tép lại khô ráo hơn hẳn!"*
- **Đoạn 3 (`seg3_giaithich` — Giải thích chắc chắn, nhấn đối lập)**:
  - *"Vật lý chứng minh rồi: trên cùng một quãng đường, lượng mưa tạt vào mặt trước là y hệt nhau."*
  - *"Nhưng lượng mưa rơi từ trên đỉnh đầu xuống lại phụ thuộc hoàn toàn vào thời gian bạn ở ngoài trời."*
  - *"Đi bộ càng lâu, đầu và vai càng hứng trọn hàng trăm hạt mưa rơi thẳng xuống!"*
- **Đoạn 4 (`seg4_meoket` — Chia sẻ mẹo vui, chậm ấm ở cuối)**:
  - *"Vì vậy khi gặp mưa bất chợt, cứ mạnh dạn chạy nhanh về chỗ trú để cắt giảm thời gian dính mưa."*
  - *"Cô Sáu đưa khăn khô cho cả hai, Tép cười hớn hở còn Na bật cười chịu thua."*
  - *"Bình thường gặp mưa không ô, bạn chọn chạy hay đi bộ?"*

---

## 4. Bảng Storyboard & Shot List (12 cú máy đa góc)

| Cú máy | Điều cần thấy | Vị trí, động tác & ánh mắt | Đạo cụ trước → sau | Cỡ cảnh, góc máy |
|---|---|---|---|---|
| `sh01_rain_split_hook` | Mưa rào bất chợt giữa phố đèn vàng: Tép chạy vút qua Na đang đi bộ | Tép `swingArms("rut")` lao nhanh; Na `swingArms("di")` bình tĩnh | Đường ướt bắn nước | **Tracking WS + cột đèn tiền cảnh** |
| `sh02_face_splash_cu` | Cận mặt Tép nheo mắt tránh hạt mưa tạt chéo kèm dấu `?` | Hạt mưa bay ngang trước ống kính | Giọt nước tạt ngang | **Close-Up nghiêng** |
| `sh03_tep_sprint_track` | Tracking thấp theo Tép chạy hết tốc lực hướng tới mái hiên ấm | `swingArms("rut")` + vũng nước bắn tia sau gót | Mái hiên quán dần hiện rõ | **Low Tracking Shot** |
| `sh04_na_stroll_ms` | Trung cảnh Na bước thong thả dưới cột đèn vàng, áo bắt đầu sẫm ẩm | `swingArms("di")` chậm rãi, hạt mưa rơi dày trên đầu | Áo hồng bắt đầu thấm nước | **Medium Pan** |
| `sh05_awning_compare_ots` | Qua vai Cô Sáu dưới mái hiên: Na bước vào ướt sũng nhỏ giọt ↔ Tép khô hơn rõ! | Hai nhân vật đứng dưới đèn hiên vàng; nước nhỏ giọt quanh Na | Chênh lệch độ ướt rõ rệt | **OTS Shelter Reveal** |
| `sh06_front_rain_diagram` | Mưa tạt phía trước quét qua quãng đường bằng nhau (`TẠT TRƯỚC = NHƯ NHAU`) | Sơ đồ trực quan ngay trên bóng người lướt qua khối mưa xanh | 2 khối mưa trước bằng nhau | **In-World Physics Cutaway** |
| `sh07_top_rain_timer` | Đồng hồ bấm giây chạy: mưa rơi từ đỉnh đầu phụ thuộc **THỜI GIAN**! | `3s` (Tép chạy) ít giọt ↔ `12s` (Na đi bộ) hứng dày đặc | Mũi tên mưa từ trên xuống | **Split-Time Visual** |
| `sh08_walk_soaked_cu` | Cận Na đi bộ lâu hứng trọn cơn mưa từ trên đầu xuống | Hạt mưa dội liên tục lên đỉnh đầu & vai Na | Đồng hồ thời gian tăng vọt | **High Angle Downward CU** |
| `sh09_run_tip_action` | Tép chạy vút (`swingArms("rut")`) tiến thẳng vào mái hiên ấm áp | Cắt giảm thời gian dưới mưa rõ rệt | Chạy vào vùng khô ráo | **Dynamic Action MS** |
| `sh10_cosau_towels` | Cô Sáu đưa 2 chiếc khăn bông vàng ấm cho Tép & Na dưới mái hiên | 3 nhân vật tương tác ấm áp dưới ánh đèn hiên | Khăn bông trao tay | **Warm Shelter Group MS** |
| `sh11_na_laughs_cu` | Tép cười hớn hở lau mặt; Na chống hông bật cười chịu thua | Biểu cảm lệch pha tự nhiên | Khăn trên vai | **Reaction Two-Shot** |
| `sh12_rain_question_end` | Ba người đứng ấm áp dưới mái hiên nhìn ra phố mưa rơi lung linh | Đèn phố vàng phản chiếu ngoài mưa + câu hỏi kết mở | Không gian mưa đêm ấm áp | **Warm Depth Finale** |
