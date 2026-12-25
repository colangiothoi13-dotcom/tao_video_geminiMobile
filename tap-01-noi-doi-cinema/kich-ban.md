# Tập 01 (Bản Đạo Diễn 2,5D — Cinema V2): Sao Kính nhìn 1 cái đã biết Tếu nói dối?

- **Mã bản dựng**: `tap-01-noi-doi-cinema` (remake nâng cấp theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `videoDauRa/tap-01-noi-doi.mp4`).
- **Tệp xuất dự kiến**: `videoDauRa/tap-01-noi-doi-cinema.mp4` + `.srt` (`1080 × 1920`, `30 fps`, `54,83s`, `1645 khung`).
- **Giọng kể**: Tái sử dụng nguyên vẹn `tap-01-noi-doi/master_audio_v2.wav` và `tap-01-noi-doi/timings_v2.json` (khớp 100% từng từ với 36 dòng phụ đề và toàn bộ hiệu ứng tiếng đẩy kính, bước chân, vạch trần).
- **Dàn diễn viên gốc (`hanh-dong-v3.mjs`, giữ nguyên 100% tạo hình)**:
  - **Chính**: Tếu (`01-Teu.png` — khóa **vệt kem vàng `p.bodyMark`** 100% sau khi ăn vụng và ở cảnh mở đầu hiện tại!), Kính (`02-Kinh.png`).

---

## 1. Soi 3 tập gần nhất & Chống lặp bố cục

- Khác hẳn `EP04 Cinema` (phòng tối cúp điện dùng đèn pin), `EP03 Cinema` (bếp trà thí nghiệm rót nước sôi), và `EP02 Cinema` (đường chạy công viên ngoài trời): `EP01 Cinema V2` là **câu chuyện trinh thám hài phòng khách nắng sớm với bàn gỗ 3 lớp Z-index, góc quay qua vai `OTS`, đặc tả mắt liếc → mồ hôi (`CU`) và cận mặt soi vệt kem vàng trên áo trắng + mẩu giấy bánh dưới sàn**. Khóa chặt continuity `hasCreamStain` và `hasCakeWrapper`, **0 thẻ trắng bo góc treo trên đầu nhân vật.**

---

## 2. Thiết kế địa điểm từ sự việc (3 câu hỏi bắt buộc)

1. **Khán giả cần nhìn thấy điều gì để hiểu chuyện vừa xảy ra mà không cần đọc chữ?**
   - Đĩa bánh kem trống trơn trên bàn gỗ phòng khách, Kính cầm bình tưới cây góc cửa sổ, Tếu chối bay nhưng trên áo trắng dính nguyên **vệt kem vàng** (`p.bodyMark`) và **mẩu giấy bánh** rơi sát chân phải.
2. **Đặc điểm vật lý nào của địa điểm khiến nhân vật gặp khó hoặc lộ sơ hở?**
   - **Cửa sổ nắng sớm** bên phải tạo lý do Kính quay lưng tưới chậu cây (không thấy lúc Tếu ăn vụng) VÀ chiếu sáng rực mặt sàn gạch/áo trắng Tếu khiến vệt kem vàng lẫn giấy bánh không thể giấu.
3. **Sau hành động, điều gì thay đổi ngay trong khung hình?**
   - Đĩa bánh kem **đầy ắp → trống trơn**, áo trắng Tếu **sạch → dính kem vàng vĩnh viễn**, giấy bánh **trên đĩa → dưới sàn cách mũi giày**, và hai đứa **căng thẳng → bắt tay làm hòa đúng 1 lần rồi cùng bước ra cửa đi mua bánh mới**.

---

## 3. Bảng Storyboard & Shot List (15 cú máy khớp chính xác `master_audio_v2.wav` gốc)

| Cú máy | Mốc thời gian | Điều cần thấy | Vị trí, động tác & ánh mắt | Cỡ cảnh, góc máy & lý do |
|---|---|---|---|---|
| `sh01_empty_plate_ots` | `0,000–3,221s` | Qua vai Kính nhìn Tếu chối tội (áo Tếu đã có vệt kem vàng!) cạnh đĩa bánh trống | Kính tiền cảnh phải đẩy kính; Tếu nghiêm mặt hơi chột dạ | **OTS Hook** |
| `sh02_question_cu` | `3,221–6,120s` | Cận mặt Kính nhướng mày đẩy gọng kính lóe sáng | Ánh kính lóe đúng 1 nhịp (`glasses_ting`) | **Detective CU** |
| `sh03_kinh_place_cake` | `6,120–8,914s` | `5 PHÚT TRƯỚC`: Kính (sau bàn, 3 lớp Z-index) đặt đĩa bánh kem vàng lên giữa bàn | Đĩa bánh đầy ắp hạ khít mặt bàn gỗ | **3-Layer Action MS** |
| `sh04_kinh_water_plant` | `8,914–11,014s` | Kính bước hẳn sang góc cửa sổ phải tưới chậu cây | `swingArms("di")` đi ngang sang phải, cầm bình tưới xanh | **Pan / Follow WS** |
| `sh05_teu_sneak_eat` | `11,014–16,395s` | Tếu (sau bàn 3 lớp) rón rén ăn sạch miếng bánh → **vệt kem vàng dính áo** + giấy rơi sàn | Tay chạm bánh đưa lên miệng, `hasCreamStain=true`, giấy rơi cách mũi giày ~30px | **3-Layer Sneak MS** |
| `sh06_kinh_shock_empty` | `16,395–21,697s` | Kính quay lại giật mình thấy đĩa trống trơn rồi hỏi thẳng Tếu | Biểu cảm hoang mang nghiêm túc (không cười) | **WS Shock → Turn** |
| `sh07_teu_forced_smile` | `21,697–25,102s` | Tếu vội lắc đầu, nhún vai, cười gượng (giữ vệt kem vàng!) | Vai nhún + lắc đầu gượng | **MS Reaction** |
| `sh08_clue1_eye_dart_cu` | `25,102–29,009s` | **Manh mối #1**: Cận mặt Tếu — mắt mở liếc ngang trước rồi đầu mới xoay theo! | Vòng nét đứt đỏ bật ĐÚNG khi mắt đang mở liếc ngang | **Macro Face CU** |
| `sh09_kinh_step_stare` | `29,009–31,216s` | Kính bước thật về phía Tếu im lặng nhìn chằm chằm | Không bóng đèn lặp; ánh mắt sắc căng thẳng | **Tension Two-Shot** |
| `sh10_clue2_sweat_cu` | `31,216–34,857s` | **Manh mối #2**: Cận mặt Tếu chớp mắt liên tục, giọt mồ hôi lấm tấm rõ rệt | Giọt mồ hôi hiện xuyên suốt badge `MANH MỐI #2` | **Close-up Stress CU** |
| `sh11_kinh_glasses_point` | `34,857–40,677s` | Kính đẩy kính 1 lần rồi chỉ thẳng vào ngực Tếu | Tắt tia sao đỏ ngay khi tay hạ xuống | **OTS / MS Reveal** |
| `sh12_cream_stain_ecu` | `40,677–43,653s` | **Đặc tả bằng chứng #1**: Zoom thẳng vào **vệt kem vàng** trên áo trắng Tếu | Vòng đỏ nét đứt bám sát ngực áo trắng | **Macro Stain ECU** |
| `sh13_wrapper_floor_ecu` | `43,653–46,068s` | **Đặc tả bằng chứng #2**: Zoom xuống sàn thấy **mẩu giấy bánh** cách mũi giày ~35px | Nằm rõ trên sàn gỗ nắng rọi | **Floor Prop ECU** |
| `sh14_teu_3beat_scratch` | `46,068–50,540s` | Đúng 3 nhịp: (1) cúi nhìn áo → (2) giật mình đứng hình → (3) gãi sau gáy cười trừ | Tay phải vòng sau gáy (`behind:[false,true]`), giấy bánh còn nguyên trên sàn | **3-Beat Reaction CU** |
| `sh15_handshake_walkout` | `50,540–54,834s` | Bắt tay làm hòa **đúng 1 lần** rồi cả hai cùng quay bước sang trái đi mua bánh mới | Tránh hoàn toàn chậu hoa hậu cảnh bên phải; bóng suy nghĩ bánh kem mới | **Warm Finale Tracking** |
