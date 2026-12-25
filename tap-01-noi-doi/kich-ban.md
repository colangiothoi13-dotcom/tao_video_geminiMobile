# Tập 01 (V2) — Sao Kính nhìn 1 cái đã biết Tếu nói dối?

- **Mã tập**: `tap-01-noi-doi` (Bản V2 — refactored)
- **Định dạng**: MP4 dọc 9:16 (`1080 × 1920`), 30 fps cố định, thời lượng thực **54,51 giây** (`1635 khung`), âm thanh stereo 48 kHz.
- **Nhân vật gốc (giữ nguyên 100% từ `Dan-nguoi-que/`)**:
  - **Tếu (`01-Teu.png`)**: Luôn ở bên **TRÁI** trong mọi cảnh 2 người (khóa trục 180°). State `hasCreamStain` (vệt kem vàng trên áo trắng) tắt trước khi ăn bánh (`s2`, đầu `s3`), bật ngay sau khi ăn xong và giữ nguyên xuyên suốt (`s3` sau ăn, `s5`, `s6`, `s8`, toàn bộ `s9`, và hiện tại `s1`).
  - **Kính (`02-Kinh.png`)**: Luôn ở bên **PHẢI** trong mọi cảnh 2 người (khóa trục 180°).
- **Đóng gói (`yt-package`, 100/100)**:
  - **Tiêu đề**: `Sao Kính nhìn 1 cái đã biết Tếu nói dối?` (40 ký tự)
  - **Chữ thumbnail**: `LỘ RỒI!`
- **Single Source of Truth (Voice = Subtitle 100% verbatim)**: Sinh trực tiếp từ cùng một mảng kịch bản trong `gen_voice_v2.py` (`atempo=1.15`, tổng 54,51 giây).

## Bảng phân cảnh V2 (Khớp từng khung)

| Cảnh | Thời gian | Lời kể (= Phụ đề 100%) | Đạo cụ & State khóa | Hành động (1 lần, không loop) & Camera |
|---|---|---|---|---|
| `s1_hook` | `0.00–6.12s` | Tếu thề không ăn vụng, mà Kính đẩy kính một cái là biết ngay. Sao Kính nhìn ra nhanh vậy? | Bàn 2 chân duy nhất, đĩa trống giữa bàn, mẩu giấy bánh dưới sàn, chậu hoa góc phải, `hasCreamStain=true` | Tếu (trái) nghiêm túc chối tội → chột dạ; Kính (phải) đẩy kính 1 lần có tia lóe rồi giữ sắc mặt biết tỏng; dolly-in nhẹ + dấu `?`. |
| `s2_setup_kinh` | `6.12–11.01s` | Năm phút trước, Kính đặt đĩa bánh kem lên bàn, rồi ra góc cửa sổ tưới cây. | Badge `⏪ 5 PHÚT TRƯỚC` (safe zone), bàn chính duy nhất, chậu hoa góc phải (không bàn phụ, không ly nước) | Kính bưng đĩa bánh kem đặt đúng giữa bàn chính, rồi đi sang góc cửa sổ phải tưới chậu hoa. |
| `s3_setup_teu` | `11.01–16.40s` | Tếu đi ngang qua, rón rén nếm thử một miếng, rồi chén sạch luôn không chừa mẩu nào. | Bàn chính duy nhất, bánh kem giữa bàn (không bàn phụ/bát/thìa); `hasCreamStain` từ `false → true` lúc ăn xong + rơi `mẩu giấy bánh` | Tếu bước tới bàn chính, đưa tay chạm/bốc trực tiếp miếng bánh ăn 2 nhịp cho đến khi đĩa trống trơn. |
| `s4_confront` | `16.40–21.70s` | Kính quay lại, giật mình thấy cái đĩa trống trơn, liền hỏi thẳng Tếu đĩa bánh đâu rồi. | Badge `⏪ 5 PHÚT TRƯỚC` tiếp tục giữ, đĩa trống giữa bàn, mẩu giấy bánh dưới sàn, chậu hoa góc phải | Kính quay lại giật mình `!`, giữ biểu cảm hoang mang/nghi ngờ (không cười tươi) chỉ vào đĩa trống hỏi Tếu. |
| `s5_clue1` | `21.70–29.01s` | Tếu vội lắc đầu, nhún vai, cố cười thật tươi. Nhưng nhìn mắt Tếu xem: mắt liếc ngang trước rồi đầu quay theo. | `hasCreamStain=true` | Tếu lắc đầu bối rối (không cau có) → nhún vai → cười gượng → mắt mở to liếc ngang trước, 5 khung sau đầu mới quay theo; camera zoom-in `1.36x` + khoanh nét đứt đỏ đúng lúc mắt đang mở liếc. |
| `s6_clue2` | `29.01–34.86s` | Kính bước tới im lặng nhìn chằm chằm. Tếu chớp mắt liên tục, mồ hôi lấm tấm đầy khả nghi. | Trục 180°: Tếu TRÁI (`hasCreamStain=true`), Kính PHẢI; mẩu giấy bánh dưới sàn, chậu hoa góc phải | Kính bước thật sự về phía Tếu rồi nhìn chằm chằm (không bóng đèn nhấp nháy); Tếu chớp mắt liên tục + giọt mồ hôi xanh hiện suốt thời gian badge `MANH MỐI #2: MỒ HÔI`; camera zoom-in `1.34x` vào Tếu. |
| `s7_reveal` | `34.86–40.68s` | Kính chẳng có siêu năng lực đọc suy nghĩ đâu. Kính đẩy gọng kính lên rồi chỉ thẳng vào ngực Tếu. | Kính hướng TRÁI về phía Tếu (giữ trục 180°), không ngôi sao đỏ | Kính lắc tay nhẹ → đẩy kính 1 lần có tia lóe → chỉ thẳng sang trái 1 lần rồi giữ gọn. |
| `s8_proof` | `40.68–46.07s` | Trên chiếc áo trắng tinh vẫn dính nguyên vệt kem vàng, còn mẩu giấy bánh thì rơi ngay dưới chân! | `hasCreamStain=true` nổi bật trên áo trắng + `mẩu giấy bánh` ngay cạnh chân Tếu | Camera zoom-in `1.42x` vào áo trắng (`VỆT KEM VÀNG!`) → pan/zoom `1.36x` xuống chân (`MẨU GIẤY BÁNH!`). |
| `s9_ending` | `46.07–54.51s` | Tếu cúi xuống nhìn áo, giật mình đứng hình, chỉ biết cười trừ ngại ngùng. Cuối cùng hai đứa bắt tay làm hòa, cùng đi mua đĩa bánh mới. | Trục 180°: Tếu TRÁI (`hasCreamStain=true` trọn cảnh), Kính PHẢI; mẩu giấy bánh dưới sàn + chậu hoa góc phải | Đúng 5 nhịp không lặp: (1) cúi nhìn áo → (2) giật mình đứng hình → (3) cười trừ ngại ngùng có giọt mồ hôi → (4) bắt tay đúng 1 lần → (5) cả hai cùng bước đi ra phải kèm bong bóng suy nghĩ đĩa bánh mới. |
