# Tập 02 (Bản Đạo Diễn 2,5D — Cinema V2): Sao Tép chạy 30 phút máy vẫn báo 0 bước?

- **Mã bản dựng**: `tap-02-dem-buoc-cinema` (remake nâng cấp theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `videoDauRa/tap-02-dem-buoc.mp4`).
- **Tệp xuất dự kiến**: `videoDauRa/tap-02-dem-buoc-cinema.mp4` + `.srt` (`1080 × 1920`, `30 fps`, `54,22s`, `1627 khung`).
- **Giọng kể**: Tái sử dụng nguyên vẹn `tap-02-dem-buoc/master_audio.wav` và `tap-02-dem-buoc/timings.json` (khớp 100% từng từ với 31 dòng phụ đề).
- **Dàn diễn viên gốc (`hanh-dong-v3.mjs`, giữ nguyên 100% tạo hình)**:
  - **Chính**: Tép (`04-Tep.png`), Na (`03-Na.png`), cùng người đi bộ `Chú Tư` làm nền công viên sống động.

---

## 1. Soi 3 tập gần nhất & Chống lặp bố cục

- Khác hẳn `EP05 Cinema` (quán cà phê trong nhà), `EP03 Cinema` (bếp trà rot nước nóng), và `EP04 Cinema` (phòng tối cúp điện dùng đèn pin): `EP02 Cinema V2` diễn ra hoàn toàn ngoài **đường chạy bộ công viên chiều nắng 2,5D** với **ghế đá & tán cây tiền cảnh trượt parallax 1.5x**, **nhiều cú `ECU` sát mặt kính đồng hồ thông minh (`0 BƯỚC` → bóc nilon → nhấn giữ nút nguồn sáng xanh)** và **bộ đếm nhảy số trực tiếp theo bước chạy**! **0 thẻ trắng bo góc treo trên đầu nhân vật.**

---

## 2. Thiết kế địa điểm từ sự việc (3 câu hỏi bắt buộc)

1. **Khán giả cần nhìn thấy điều gì để hiểu chuyện vừa xảy ra mà không cần đọc chữ?**
   - Tép chạy hồng hộc mồ hôi đẫm trán qua ghế đá công viên nhưng đặc tả mặt đồng hồ trên cổ tay vẫn đứng im số `0`; Na bóc lớp nilon có hình số `0` in sẵn rồi nhấn giữ nút nguồn sáng xanh khiến số nhảy `1 → 2 → 3`.
2. **Đặc điểm vật lý nào của địa điểm khiến nhân vật gặp khó hoặc phát hiện điều bất thường?**
   - **Đường chạy dài có cột mốc & hàng cây** giúp cảm nhận rõ quãng đường Tép chạy mệt rã rời suốt 30 phút — đối lập mạnh với con số `0` bất động trên cổ tay; ánh nắng chiều rọi chéo làm lộ mép bóng loáng của miếng dán nilon.
3. **Sau hành động, điều gì thay đổi ngay trong khung hình?**
   - Miếng nilon được bóc phăng khỏi mặt kính, màn hình chuyển từ đen lì chữ `0` in giả sang sáng xanh neon đếm bước thật (`1 → 2 → 3 → 4...`) ngay khi Tép chạy lại!

---

## 3. Bảng Storyboard & Shot List (15 cú máy khớp chính xác `master_audio.wav` gốc)

| Cú máy | Mốc thời gian | Điều cần thấy | Vị trí, động tác & ánh mắt | Cỡ cảnh, góc máy & lý do |
|---|---|---|---|---|
| `sh01_park_sprint_hook` | `0,000–3,934s` | Tép chạy hồng hộc qua hàng cây tiền cảnh rồi giơ cổ tay số `0` | Tracking ngang `swingArms("chay")`; mồ hôi bay | **Tracking MS → Tilt Wrist** |
| `sh02_watch_zero_ecu` | `3,934–5,859s` | Đặc tả mặt đồng hồ `0 BƯỚC` giữa nắng chiều kèm dấu `?` | Mặt đồng hồ to kín khung, số `0` lì không sáng | **Macro Wrist ECU** |
| `sh03_halfhour_handoff` | `5,859–8,850s` | `30 PHÚT TRƯỚC`: Na đưa hộp/đồng hồ mới cho Tép ở ghế đá | Hai nhân vật lệch chiều sâu cạnh ghế đá công viên | **Flashback WS** |
| `sh04_tep_snatch_run` | `8,850–12,394s` | Tép giật vội đồng hồ, chạy vù khỏi Na chưa kịp dặn | Tép quay phải lao vút (`swingArms("chay")`); Na giơ tay hụt | **Action MS** |
| `sh05_park_lap_sweat` | `12,394–16,514s` | Tracking dài Tép cắm đầu chạy, mồ hôi rơi liên tục | Cây/ghế đá tiền cảnh vút nhanh hơn rặng cây xa (`parallax 2.5D`) | **Parallax Tracking WS** |
| `sh06_stop_check_zero` | `16,514–19,813s` | Tép khựng lại thở dốc nhìn cổ tay: vẫn số `0`! | Mắt cúi nhìn xuống cổ tay trước khi đầu chúi theo | **CU + Wrist Peek** |
| `sh07_jump_shake_ms` | `19,813–23,454s` | Tép nhảy tưng tới tấp, lắc mạnh cổ tay tại chỗ | Nhịp nhảy mạnh vung tay (`bend` + nén bật đất) | **Dynamic Jump MS** |
| `sh08_wrist_still_zero_ecu` | `23,454–27,051s` | Đặc tả cổ tay đang rung lắc mà số `0` vẫn in chết lì | Mép nilon bóng mờ khẽ phản chiếu ánh nắng | **Macro Evidence ECU** |
| `sh09_accuse_na_ms` | `27,051–29,605s` | Tép chạy về chỉ mặt đồng hồ trách Na | Tép đứng trái nhăn nhó, Na bên phải lắng nghe bình tĩnh | **MS Confrontation** |
| `sh10_na_smirk_point_ots` | `29,605–33,464s` | Qua vai Tép: Na chống hông cười nửa miệng chỉ thẳng mặt kính | Mắt Na liếc mặt kính → nhướng mày → ngón tay chỉ | **OTS Detective** |
| `sh11_peel_nylon_ecu` | `33,464–36,705s` | Đặc tả ngón tay Na bóc phăng góc miếng dán nilon trong suốt | Tấm nilon cuộn cong lên mang theo chữ `0` in sẵn! | **Macro Peel ECU** |
| `sh12_printed_zero_reveal` | `36,705–40,458s` | Miếng nilon lơ lửng lộ màn hình bên dưới đen xì! | So sánh cạnh nhau: miếng nilon `"0"` ↔ màn hình chưa bật | **Split Evidence ECU** |
| `sh13_press_power_on` | `40,458–46,842s` | Ngón tay Na nhấn giữ nút nguồn 1 giây → màn hình bừng sáng xanh `0` thật! | Nút cạnh đồng hồ lún vào; vòng tiến trình `1s` đầy → sáng xanh | **Macro Button ECU** |
| `sh14_tep_shame_scratch` | `46,842–50,121s` | Cận Tép đứng hình quê độ, gãi sau gáy cười trừ | Mắt chớp đứng hình → gãi sau gáy (`behind:[false,true]`) + mồ hôi | **Static Reaction CU** |
| `sh15_run_counting_end` | `50,121–54,217s` | Tép chạy hào hứng; bộ đếm nhảy `1 → 2 → 3 → 4 → 5!` ngay bên cạnh | `swingArms("chay")` rực nắng vàng + Na vẫy vui phía xa | **Tracking Finale WS** |
