# Tập 11 (Bản Đạo Diễn 2,5D — Cinema V2): Chạy chậm vẫn thắng đua 2 vòng hồ?

- **Mã bản dựng**: `tap-11-chay-bo-nhanh-cham-cinema` (remake nâng cấp theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `videoDauRa/tap-11-chay-bo-nhanh-cham.mp4`).
- **Tệp xuất dự kiến**: `videoDauRa/tap-11-chay-bo-nhanh-cham-cinema.mp4` + `.srt` (`1080 × 1920`, `30 fps`, ~`52,0s`).
- **Giọng kể**: Tái sử dụng nguyên vẹn 4 bản thu **Gemini `Sulafat`** gốc (`gemini-3.8-flash-tts`, `F0 std 3,42–4,18 st`, `span 8,59–10,93 st`, `atempo ≈ 1,18x` gọn nhịp).
- **Dàn diễn viên gốc (`hanh-dong-v3.mjs`, giữ nguyên 100% tạo hình)**:
  - **Chính**: Na (`03-Na.png` — `swingArms("rut")` nước rút), Chú Tư (`05-Chu-Tu.png` — `swingArms("marathon")` chạy bền & cười rung vai).

---

## 1. Soi 3 tập gần nhất & Chống lặp bố cục

- Khác hẳn `EP07 Cinema` (trong cao ốc lạnh xanh), `EP09 Cinema` (phố đi bộ / đèn sân khấu chiều tối), và `EP10 Cinema` (macro mặt bàn bếp óc chó), `EP11 Cinema V2` bùng mở **đường chạy ven hồ sáng bình minh 2,5D** với **cú máy thấp sau dây đích, tracking ngang tốc độ cao (`1.6x` parallax cọc tiêu/liễu rủ), và sơ đồ năng lượng vẽ trực tiếp lên mặt làn chạy cao su đỏ (AR sports overlay)** — **0 thẻ trắng bo góc**.

---

## 2. Thiết kế địa điểm từ sự việc (3 câu hỏi bắt buộc)

1. **Khán giả cần nhìn thấy điều gì để hiểu chuyện vừa xảy ra mà không cần đọc chữ?**
   - Thấy Na nghiêng người chạy nước rút hết cỡ vòng 1 (`swingArms("rut")`, pin đỏ tụt nhanh) rồi kiệt sức cúi chống gối vòng 2, đúng lúc Chú Tư chạy bền đều nhịp (`swingArms("marathon")`) nhẹ nhàng vượt mặt xé băng đích đỏ.
2. **Đặc điểm vật lý nào của địa điểm khiến nhân vật phải hành động & đổi chiến thuật?**
   - **2 làn chạy cao su đỏ ven hồ dài có vạch `VÒNG 1 / VÒNG 2` và băng đích đỏ**, buộc 2 nhân vật di chuyển liên tục trong cùng khung hình và dễ dàng chiếu trực tiếp đường cong năng lượng lên chính mặt sân.
3. **Sau hành động, điều gì thay đổi ngay trong khung hình để người xem tự nhận ra kết quả?**
   - Băng đích đỏ bị Chú Tư xé tung phía trước trong khi pin năng lượng vẫn xanh rực; ở đoạn kết sáng hôm sau, cả Na và Chú Tư cùng chạy đều vai sát vai dưới nắng bình minh.

---

## 3. Bảng Storyboard & Shot List (16 cú máy bám đúng mốc thu `Sulafat` thực tế)

| Cú máy | Đoạn / Mốc gốc | Điều cần thấy | Vị trí, động tác & ánh mắt | Đạo cụ trước → sau | Cỡ cảnh, góc máy & lý do di chuyển | Âm thanh & điểm cắt |
|---|---|---|---|---|---|---|
| `sh01_finish_paradox_low` | `seg1` `0,00–4,80s` | Nghịch lý vạch đích: Na xa tít, Chú Tư băng đích! | Góc thấp ngay sau băng đích đỏ: Na nhỏ xa phía sau, Chú Tư phía trước vươn ngực | Băng đích đỏ căng ngang → sẵn sàng bị xé | **Góc thấp sau đích (Low Finish MS)** + dolly tiến nhẹ | *"Đua hai vòng hồ: Na bứt tốc bỏ xa ngay từ vạch xuất phát,"* + `ding` |
| `sh02_chu_tu_cruises_ms` | `seg1` `4,80–8,78s` | Chú Tư chạy chậm đều ung dung về đích trước | Chú Tư giữ nhịp `marathon`, mặt thư thái; dấu `?` vàng bật ngay cạnh cọc `ĐÍCH` | Dây đích bị xé tung; cọc tiêu ven đường lướt nhanh | **Trung cảnh tracking ven hồ (Lake MS)** | *"nhưng sao Chú Tư chạy chậm rì lại ung dung về đích trước?"* + `pop` |
| `sh03_lap1_na_sprint_track` | `seg1` `8,78–12,68s` | Vòng 1: Na nước rút hết ga (`swingArms("rut")`) | Na nghiêng `19°` phóng như tên bắn, dải gió kéo dài + pin tụt đỏ nhanh sát người | Cọc tiêu `fg` vụt qua cực nhanh `1.6x`; vệt bụi đỏ sau gót | **Tracking ngang tốc độ cao (High-Speed Track)** | *"Vòng một, Na bung hết sức chạy nước rút như tên bắn,"* + `whoosh` |
| `sh04_lap1_chu_tu_steady` | `seg1` `12,68–15,92s` | Chú Tư giữ nhịp chạy bền đều tăm tắp | Chú Tư `swingArms("marathon")` thong thả mỉm cười, pin xanh giữ vững `70%` | Cành liễu tiền cảnh trôi êm dịu | **Tracking êm (Smooth Track MS)** đối lập hẳn `sh03` | *"còn Chú Tư giữ nhịp chạy bền đều tăm tắp ngay phía sau."* + `tick` |
| `sh05_battery_zero_ecu` | `seg2` `0,00–3,75s` | Vòng 2: pin Na tụt thẳng về `0%`! | Cận mặt Na thở hồng hộc, mồ hôi rơi dày, cột pin cạnh vai đỏ chót nhấp về `0%` | Pin vàng → đỏ → cạn rỗng `0%` | **Cận tracking (CU)** nhấn cú sập nguồn thể lực | *"Vừa sang vòng hai, pin thể lực của Na tụt thẳng về không,"* + `buzz` |
| `sh06_lap2_overtake_ws` | `seg2` `3,75–8,27s` | Cú vượt mặt kinh điển: Na đứng khựng, Chú Tư lướt qua! | Na gập người chống gối làn trong; Chú Tư lướt êm ở làn ngoài vượt thẳng qua | Dấu khoảng cách đổi vị trí `NA -> CHÚ TƯ` | **Toàn cảnh tracking ngang (Overtake WS)** | *"Na thở dốc đứng khựng, để Chú Tư nhẹ nhàng lướt qua về đích!"* + `whoosh` |
| `sh07_speed_myth_cu` | `seg2` `8,27–11,25s` | Phá vỡ lầm tưởng: nhanh từ đầu chưa chắc nhanh cả chặng | Nhìn dọc vạch xuất phát xuống mặt đường: mũi tên đỏ bốc nhanh nhưng tắt ngấm giữa đường | Kẻ vạch trực tiếp lên mặt sân cao su | **Góc cao nhìn dọc làn chạy (High Track Angle)** | *"Tưởng chạy càng nhanh từ đầu sẽ càng lợi thời gian,"* + `pop` |
| `sh08_finish_joy_ms` | `seg2` `11,25–14,56s` | Chú Tư giơ tay xé băng đích đỏ mừng rỡ | Chú Tư cắt dải băng đỏ làm đôi, nở nụ cười rạng rỡ dưới nắng bình minh | Dải đích liền → đứt bay phấp phới 2 bên | **Trung cảnh đích đến (Finish Hero MS)** | *"nhưng ai giữ nhịp chậm lúc đầu lại về đích nhanh hơn hẳn!"* + `ding` |
| `sh09_track_ar_burn` | `seg3` `0,00–3,25s` | Đồ thị AR trên mặt đường: đốt sạch năng lượng nhanh | Góc nhìn xuống làn đỏ: đường lửa đỏ vọt đỉnh vòng 1 rồi lao dốc `0%` | Nét đồ thị vẽ thẳng trên làn chạy (không thẻ trắng!) | **Góc cao mặt sân (AR Track Overlay)** | *"Chạy quá sức ngay từ đầu sẽ đốt sạch năng lượng nhanh,"* + `chime` |
| `sh10_na_heavy_legs_cu` | `seg3` `3,25–7,34s` | Hậu quả cơ thể: chân nặng như chì, tim đập dồn, hụt hơi | Cận Na ôm ngực thở gấp, tim đỏ đập mạnh cạnh ngực + quả tạ xám nhỏ sát cổ chân | Khói hơi thở + giọt mồ hôi rơi | **Trung–cận (CU)** biến sinh lý vô hình thành hình ảnh trực quan | *"khiến chân nặng như chì, tim đập dồn và hụt hơi rất sớm!"* + `buzz` |
| `sh11_negative_split_ar` | `seg3` `7,34–10,82s` | Chiến thuật `NEGATIVE SPLIT` trực tiếp trên mặt sân | Làn xanh sáng đều `70%` qua nửa đầu → vút xanh lá bứt tốc mạnh ở nửa sau | Vẽ thẳng lên đường chạy ven hồ | **Góc cao mặt sân (AR Track Overlay)** | *"Cách của Chú Tư gọi là chiến thuật tăng tốc nửa sau:"* + `chime` |
| `sh12_kick_surge_track` | `seg3` `10,82–14,27s` | Chú Tư giữ `70%` rồi bứt phá mạnh nửa sau | Tracking thấp: Chú Tư tăng nhịp từ `marathon` sang bứt tốc mạnh mẽ trong nắng vàng | Vệt tia sáng nắng sớm kéo dài sau lưng | **Low Track MS** đầy năng lượng | *"nửa đầu giữ bảy mươi phần trăm sức, rồi bứt phá mạnh ở nửa sau!"* + `whoosh` |
| `sh13_three_steps_lane` | `seg4` `0,00–4,81s` | 3 mẹo gắn thẳng thành 3 vạch làn: `CHẬM -> THỞ -> BỨT PHÁ` | 3 vạch sơn nổi sáng tuần tự dưới bước chân 2 nhân vật chạy qua | Vạch làn `1 -> 2 -> 3` sáng dần theo lời kể | **Toàn cảnh góc thấp (Lane Sequence WS)** | *"Nhớ ba mẹo chạy bền: mở màn chậm, thở đều theo từng bước chân,"* + `tick` |
| `sh14_duo_jog_sunrise` | `seg4` `4,81–8,95s` | Cả hai chạy đều cùng nhau qua bình minh ven hồ | Na và Chú Tư cùng giữ `marathon` cười tươi dưới tán liễu rủ lướt ngang | Bầu trời vàng rực rỡ phản chiếu mặt hồ | **Tracking đôi ấm áp (Sunrise Duo Track)** | *"rồi bung sức ở đoạn cuối, làm việc đường dài cũng y hệt!"* + `sparkle` |
| `sh15_chu_tu_laugh_cu` | `seg4` `8,95–12,94s` | Chú Tư cười rung vai khà khà rủ Na chạy lại sáng mai | Cận mặt Chú Tư rung vai cười khà khà thương hiệu, vẫy tay rủ Na | Không lặp loop; giữ chuyển động vai cười tự nhiên | **Cận mặt máy tĩnh (Static CU)** | *"Chú Tư cười khà khà rủ Na sáng mai chạy lại cùng nhau."* + `sparkle` |
| `sh16_lakeside_wave_end` | `seg4` `12,94–16,64s` | Kết mở ven hồ: Chú Tư gần trái, Na sau phải cùng vẫy tay | Depth two-shot dưới mặt trời mọc; hộp câu hỏi nhỏ gọn cao thoáng trên bầu trời | Không che mặt/tay nhân vật | **Depth Two-Shot kết ấm** | *"Bạn thuộc kiểu bung hết ga từ đầu hay giữ sức chạy bền?"* + `sparkle` |
