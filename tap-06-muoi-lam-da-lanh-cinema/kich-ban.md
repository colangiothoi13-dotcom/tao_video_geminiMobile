# Tập 06 (Bản Đạo Diễn 2,5D — Cinema V2): Rắc muối vào đá, lạnh sâu sau 2 phút?

- **Mã bản dựng**: `tap-06-muoi-lam-da-lanh-cinema` (remake nâng cấp theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `videoDauRa/tap-06-muoi-lam-da-lanh.mp4`).
- **Tệp xuất dự kiến**: `videoDauRa/tap-06-muoi-lam-da-lanh-cinema.mp4` + `.srt` (`1080 × 1920`, `30 fps`, ~`54,0s`).
- **Giọng kể**: Tái sử dụng nguyên vẹn 4 bản thu **Gemini `Sulafat`** gốc (`gemini-3.1-flash-tts-preview`, `F0 std 4,08–4,85 st`, `atempo ≈ 1,14x`).
- **Dàn diễn viên gốc (`hanh-dong-v3.mjs`, giữ nguyên 100% tạo hình)**:
  - **Chính**: Chú Tư (`05-Chu-Tu.png`), Tép (`04-Tep.png`).

---

## 1. Soi 3 tập gần nhất & Chống lặp bố cục

- Khác hẳn `EP08 Cinema` (hành lang trời mưa lạnh xám), `EP10 Cinema` (macro mặt bàn gỗ ăn sáng + X-ray trứng), và `EP11 Cinema` (đường chạy bình minh ven hồ), `EP06 Cinema V2` bung **không khí sân hè nắng gắt `38°C` → chuyển ngoặt X-ray tinh thể băng xanh tuyết `-10°C` ngay bên trong xô đá thủy tinh!**
- **0 thẻ trắng bo góc.** Mọi số liệu (`0°C` vs `-10°C`, tinh thể muối ép đá tan hút nhiệt) vẽ **trực tiếp bên trong thành xô đá / nhiệt kế gắn sát lon nước**.

---

## 2. Thiết kế địa điểm từ sự việc (3 câu hỏi bắt buộc)

1. **Khán giả cần nhìn thấy điều gì để hiểu chuyện vừa xảy ra mà không cần đọc chữ?**
   - Thấy lon nước ngọt **đóng băng tuyết trắng xóa** chỉ sau 2 phút nằm trong xô đá pha muối; thấy nhiệt kế cắm thẳng vào xô đá tụt vạch xanh xuống **`-10°C`**.
2. **Đặc điểm vật lý nào của địa điểm khiến nhân vật phải di chuyển & tương tác?**
   - Trưa nắng chói `38°C` trên sân lát gạch nung khiến Tép chạy vù tới quầy gỗ (`swingArms("chay")`) ôm lon nước ấm đổ mồ hôi; **xô đá trong suốt** trên quầy cho phép nhìn xuyên toàn bộ đá – muối – lon nước.
3. **Sau hành động, điều gì thay đổi ngay trong khung hình?**
   - Lon nước từ đỏ ấm xìu bốc hơi nóng → phủ đầy tuyết sương trắng lấp lánh lạnh buốt; Tép uống 1 ngụm sảng khoái, vai Chú Tư rung lên bật cười khà khà!

---

## 3. Bảng Storyboard & Shot List (15 cú máy bám đúng mốc thu `Sulafat` thực tế)

| Cú máy | Đoạn / Mốc gốc | Điều cần thấy | Cỡ cảnh, góc máy & lý do | Âm thanh & điểm cắt |
|---|---|---|---|---|
| `sh01_bucket_salt_ecu` | `seg1` `0,00–2,66s` | Thìa muối trắng đổ thẳng vào xô đá trong suốt dưới nắng gắt | **Macro ECU xô đá** | *"Đổ muối vào xô đá tưởng làm đá tan hết,"* + `pop` |
| `sh02_frost_can_reveal` | `seg1` `2,66–7,22s` | Nhấc lon nước ngọt phủ sương băng trắng xóa, dấu `?` bật lên | **Low Hero CU** | *"ai ngờ lon nước ngọt đóng lạnh buốt sau hai phút. Sao vô lý vậy?"* + `sparkle` |
| `sh03_tep_hot_run_track` | `seg1` `7,22–13,87s` | Sân hè nắng `38°C`: Tép **`swingArms("chay")`** chạy vù tới quầy gỗ cầm lon nước ấm | **Side Track WS → Quầy MS** | *"Trưa nắng chang chang, Tép chạy vù tới quầy nước của Chú Tư..."* + `whoosh` |
| `sh04_chutu_drops_salt` | `seg2` `0,00–4,77s` | Chú Tư thả lon vào xô đá rồi rắc 2 thìa muối trắng (3 lớp Z-index) | **Diagonal Counter MS** | *"Chú Tư thả lon vào xô nước đá, rồi rắc thẳng hai thìa muối trắng vào."* + `tick/tick` |
| `sh05_tep_shock_cu` | `seg2` `4,77–8,46s` | Tép tròn mắt há hốc tưởng chú làm hỏng xô đá! | **Static CU phản ứng** | *"Tép tròn mắt tưởng chú làm hỏng mất xô đá rồi!"* + `pop` |
| `sh06_two_min_lift` | `seg2` `8,46–10,37s` | Vòng đồng hồ `2 PHÚT` quay nhanh, tay Chú Tư nhấc lon lên | **Macro ECU trên miệng xô** | *"Nhưng chỉ hai phút sau, Chú Tư nhấc lon lên,"* + `ding` |
| `sh07_frost_hand_ecu` | `seg2` `10,37–15,36s` | Vỏ lon sương tuyết trắng xóa phả hơi lạnh xanh buốt tay! | **Macro Frost ECU** | *"vỏ lon phủ đầy sương trắng, lạnh buốt cả bàn tay!"* + `sparkle` |
| `sh08_ice_zero_xray` | `seg3` `0,00–5,18s` | Zoom thẳng vào trong xô đá: nhiệt kế đứng ở `0°C` | **In-World X-Ray Push-in** | *"Bí mật nằm ở điểm đóng băng. Đá thường chỉ lạnh khoảng không độ,"* + `pop` |
| `sh09_salt_melts_xray` | `seg3` `5,18–9,75s` | Hạt muối trắng phá vỡ liên kết tinh thể ép đá tan chảy! | **Micro Crystal X-Ray ECU** | *"nhưng muối ép đá tan chảy ngay cả khi trời cực lạnh."* + `chime` |
| `sh10_heat_suck_xray` | `seg3` `9,75–13,36s` | Mũi tên nhiệt đỏ từ lon nước bị đá hút mạnh vào xung quanh | **Thermal Flow X-Ray ECU** | *"Muốn tan ra, đá phải hút mạnh nhiệt xung quanh,"* + `whoosh` |
| `sh11_minus10_thermo` | `seg3` `13,36–17,30s` | Cột thủy ngân tụt vút xuống **`-10°C`**, băng kết đầy quanh lon! | **Macro Thermometer Drop** | *"kéo nhiệt độ tụt xuống âm mười độ và làm lạnh lon siêu nhanh!"* + `chime` |
| `sh12_picnic_tip_ws` | `seg4` `0,00–3,00s` | Bối cảnh sân hè/dã ngoại: thùng đá mini + lon nước ngọt | **Elevated Patio MS** | *"Lần sau muốn ướp lạnh nước cấp tốc khi đi dã ngoại,"* + `tick` |
| `sh13_formula_pour` | `seg4` `3,00–7,00s` | Đổ đá + 2 thìa muối trực tiếp vào thùng → lóe tuyết lạnh ngay | **Close Prop Action** | *"cứ đổ nước đá rồi rắc thêm hai thìa muối là lạnh ngay!"* + `sparkle` |
| `sh14_chutu_laugh_sip` | `seg4` `7,00–12,25s` | Tép uống sảng khoái lạnh buốt; vai Chú Tư rung lên cười khà khà | **Warm Two-Shot MS** | *"Tép uống một ngụm sảng khoái, vai Chú Tư rung lên bật cười khà khà."* + `ding` |
| `sh15_summer_wave_end` | `seg4` `12,25–14,75s` | Depth two-shot sân hè: Tép giơ lon lạnh gần trái, Chú Tư cười sau phải | **Depth Two-Shot kết ấm** | *"Bạn đã bao giờ thử mẹo ướp muối này chưa?"* + `sparkle` |
