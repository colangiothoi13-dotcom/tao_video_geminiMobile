# Tập 08 (Bản Đạo Diễn 2,5D — Cinema V2): Trời mưa to, Na phá án trong 3 giây?

- **Mã bản dựng**: `tap-08-dau-giay-troi-mua-cinema` (remake nâng cấp theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `videoDauRa/tap-08-dau-giay-troi-mua.mp4`).
- **Tệp xuất dự kiến**: `videoDauRa/tap-08-dau-giay-troi-mua-cinema.mp4` + `.srt` (`1080 × 1920`, `30 fps`, ~`52,0s`).
- **Giọng kể**: Tái sử dụng nguyên vẹn 4 bản thu **Gemini `Sulafat`** gốc trong `tap-08-dau-giay-troi-mua/sulafat_takes/` (`F0 std 3,38–4,53 st`, `atempo ≈ 1,10x`).
- **Dàn diễn viên gốc (`hanh-dong-v3.mjs`, giữ nguyên 100% tạo hình)**:
  - **Chính**: Na (`03-Na.png` — thám tử), Chú Tư (`05-Chu-Tu.png`), Tếu (`01-Teu.png`).

---

## 1. Soi 3 tập gần nhất & Chống lặp bố cục

- Khác hẳn `EP09 Cinema` (phố đi bộ đèn sân khấu), `EP10 Cinema` (macro mặt bàn bếp óc chó), và `EP11 Cinema` (đường chạy bình minh ven hồ), `EP08 Cinema V2` xây dựng **bầu không khí trinh thám hành lang trời mưa mát lạnh (`Rainy Detective Hallway`)**: hạt mưa lăn dài trên kính cửa sổ tiền cảnh, ánh sáng xám–xanh chiếu xiên qua song cửa, **góc máy thấp sát sàn nhà dò dấu giày (`Low Shoe Tracking`)**, **vệt nước bùn kéo dài từ cửa chính tới tủ bánh quy** và nhịp đếm ngược `3-2-1` cắt nhanh 3 khuôn mặt! **0 thẻ trắng bo góc.**

---

## 2. Thiết kế địa điểm từ sự việc (3 câu hỏi bắt buộc)

1. **Khán giả cần nhìn thấy điều gì để hiểu chuyện vừa xảy ra mà không cần đọc chữ?**
   - Ngoài cửa sổ mưa xối xả; **hộp bánh quy đỏ trên tủ mở trống trơn**; dấu giày ướt bùn đất kéo dài từ cửa ra vào dẫn thẳng tới chân Tếu, trong khi giày Chú Tư sạch bóng khô cong.
2. **Đặc điểm vật lý nào của địa điểm khiến nhân vật gặp khó hoặc lộ sơ hở?**
   - **Sàn gạch sáng phản bóng hành lang** khiến mọi vệt bùn nước mưa in rành rành không thể giấu; cộng thêm cửa sổ mưa chéo làm rõ nghịch lý lời khai *"chỉ ở trong nhà"*.
3. **Sau hành động, điều gì thay đổi ngay trong khung hình?**
   - Hộp bánh quy đỏ được Tếu ngoan ngoãn đặt trả lên tủ, trời ngoài cửa sổ ngớt mưa ánh nắng ấm len vào, Na chống hông cười nửa miệng đắc thắng.

---

## 3. Bảng Storyboard & Shot List (16 cú máy bám đúng mốc thu `Sulafat` thực tế)

| Cú máy | Đoạn / Mốc gốc | Điều cần thấy | Vị trí, động tác & ánh mắt | Cỡ cảnh, góc máy & lý do di chuyển | Âm thanh & điểm cắt |
|---|---|---|---|---|---|
| `sh01_rain_cookie_macro` | `seg1` `0,00–3,78s` | Mưa xối cửa sổ → lia sang hộp bánh quy đỏ trên tủ trống trơn | Cửa sổ mưa rơi chéo bên phải + hộp bánh quy đỏ trống lắc nắp | **Đặc tả → Pan ngang (Window-to-Prop Pan)** | *"Ngoài trời mưa như trút nước, hộp bánh trên tủ bỗng trống trơn."* + `whoosh` |
| `sh02_na_shoe_glance` | `seg1` `3,78–7,46s` | Na hạ mắt xuống soi sàn trong 3 giây | Cận mặt Na: mắt liếc chéo xuống sàn sắc bén → nhếch mép tự tin | **Cận mặt thám tử (Detective CU)** | *"Chỉ liếc nhìn đôi giày, Na vạch mặt thủ phạm trong ba giây!"* + `pop` |
| `sh03_chutu_walk_dry` | `seg1` `7,46–9,57s` | Chú Tư bước ra bình tĩnh (`swingArms("di")`) | Chú Tư đi vào hành lang từ trái sang giữa, dáng thong thả | **Trung cảnh (Hallway MS)** | *"Chú Tư bình tĩnh bước ra khai nãy giờ ngồi xem bóng đá,"* + `tick` |
| `sh04_chutu_shoes_low` | `seg1` `9,57–12,85s` | Góc thấp chiếu rõ giày Chú Tư sạch bóng khô cong | Chú Tư đứng yên, sàn sáng bóng quanh mũi giày không 1 giọt nước | **Góc thấp sát sàn (Low Shoe CU)** | *"không hề bước ra khỏi cửa nửa bước."* |
| `sh05_teu_plead_ms` | `seg2` `0,00–3,25s` | Tếu chắp tay thề chắc nịch, mắt liếc hơi chột dạ | Tếu đứng mép cửa đổ mồ hôi nhẹ nhưng cố cười gượng | **Trung cảnh chéo (Angled MS)** | *"Tếu vội thề chắc nịch mình chỉ ở trong phòng ngủ,"* + `pop` |
| `sh06_rain_window_cu` | `seg2` `3,25–6,55s` | Cửa sổ mưa gió + Tếu xua tay phủ nhận | Cửa sổ sấm chớp nhẹ hắt bóng lên mặt Tếu | **Trung–cận ngược sáng (Backlit MS)** | *"trời mưa to thế kia sao dám chạy ra ngoài!"* |
| `sh07_floor_pov_clue` | `seg2` `6,55–11,02s` | POV nhìn dọc hành lang xuống 2 đôi giày để khán giả tự đoán | Trái Chú Tư (sàn sạch) ↔ Phải Tếu (vũng nước bùn loang rõ dưới đế!) | **Góc cao POV soi bằng chứng (High Evidence POV)** | *"Bạn có ba giây nhìn kỹ xuống sàn: ai đang nói dối?"* |
| `sh08_countdown_321` | `seg2` `11,02–14,54s` | Đếm ngược `3 - 2 - 1!` cắt giật căng thẳng | Vòng số lớn **`3` → `2` → `1`** đập ngay giữa khung trên mặt Tếu & Chú Tư | **Split Tension Cut** + zoom đẩy nhẹ | *"Ba, hai, một!"* + `tick/tick/ding` |
| `sh09_chutu_clean_reveal` | `seg3` `0,00–3,50s` | Na chỉ dứt khoát; giày Chú Tư sáng tinh có dấu tích xanh | Cận thấp giày Chú Tư khô cong sạch bóng + tích xanh vector | **Góc thấp (Low Proof CU)** | *"Chính là Tếu! Giày Chú Tư khô cong sạch bóng,"* + `chime` |
| `sh10_teu_mud_ecu` | `seg3` `3,50–6,85s` | Đặc tả vũng nước mưa + bùn đất loang dưới đế giày Tếu | Vòng khoanh đỏ nét đứt bám sát vũng nước mưa nâu xám dưới chân Tếu | **Đặc tả sát sàn (Floor Mud ECU)** | *"còn giày Tếu ướt sũng nước mưa và dính đầy bùn đất!"* + `buzz` |
| `sh11_door_trail_ws` | `seg3` `6,85–10,23s` | Vệt bước chân bùn kéo từ cửa chính thẳng vào tủ bánh | Toàn cảnh góc cao thấy rõ chuỗi dấu chân nâu từ thảm cửa tới tủ | **Toàn cảnh góc cao (Trail WS)** | *"Hóa ra Tếu vừa chạy ngoài mưa vào giấu hộp bánh,"* + `pop` |
| `sh12_umbrella_rack_cu` | `seg3` `10,23–13,92s` | Ô ướt vứt vội ở giá cạnh cửa — nhỏ giọt nước! | Cây ô xanh ướt sũng nhỏ giọt cạnh cửa + mũi giày dính bùn | **Đặc tả đạo cụ (Umbrella Prop ECU)** | *"vội cất ô nhưng quên lau sạch vệt nước dưới đế giày!"* |
| `sh13_teu_busted_scratch` | `seg4` `0,00–4,17s` | Tếu cúi nhìn vũng nước → giật mình → gãi sau gáy cười trừ | Đúng 3 nhịp lệch pha, tay phải vòng sau gáy sạch không che mặt | **Trung–cận phản ứng (Reaction MS)** | *"Tếu cúi nhìn vũng nước dưới chân, giật mình gãi đầu cười trừ."* |
| `sh14_teu_returns_box` | `seg4` `4,17–8,10s` | Tếu ngoan ngoãn bước tới (`swingArms("di")`) trả hộp bánh đỏ lên tủ | Tếu bê hộp bánh đỏ đặt trả ngay ngắn vào kệ tủ gỗ | **Trung cảnh hành động (Action MS)** | *"Hết đường chối cãi, Tếu đành mang trả hộp bánh lên tủ."* + `tick` |
| `sh15_na_smirk_cu` | `seg4` `8,10–11,84s` | Na chống hông cười nửa miệng đầy đắc thắng | Cận Na khoanh/chống hông, nhướng mày tự hào | **Cận mặt tĩnh (Static Detective CU)** | *"Na chống hông cười nửa miệng đầy đắc thắng."* + `sparkle` |
| `sh16_sunbreak_end` | `seg4` `11,84–15,55s` | Ngoài cửa sổ trời hửng nắng; 2 lớp chiều sâu kết mở | Na foreground-right vẫy vui, Tếu lùi trái cạnh tủ bánh đỏ đầy đủ | **Depth Two-Shot kết ấm** | *"Bạn có nhìn ra vệt nước trước khi hết ba giây không?"* + `sparkle` |
