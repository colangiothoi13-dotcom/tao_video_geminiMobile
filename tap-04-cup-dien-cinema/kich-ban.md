# Tập 04 (Bản Đạo Diễn 2,5D — Cinema V2): Mất điện tối om, Kính phá án 3 giây?

- **Mã bản dựng**: `tap-04-cup-dien-cinema` (remake nâng cấp theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `videoDauRa/tap-04-cup-dien.mp4`).
- **Tệp xuất dự kiến**: `videoDauRa/tap-04-cup-dien-cinema.mp4` + `.srt` (`1080 × 1920`, `30 fps`, `47,89s`, `1437 khung`).
- **Giọng kể**: Tái sử dụng nguyên vẹn `tap-04-cup-dien/master_audio.wav` và các mốc thời gian gốc `tap-04-cup-dien/timings.json` (khớp 100% từng từ với 32 dòng phụ đề và tiếng gạt cầu dao, đếm ngược `3-2-1`).
- **Dàn diễn viên gốc (`hanh-dong-v3.mjs`, giữ nguyên 100% tạo hình)**:
  - **Chính**: Kính (`02-Kinh.png` — thám tử cầm đèn pin), Tép (`04-Tep.png`), Na (`03-Na.png`), Tếu (`01-Teu.png`).

---

## 1. Soi 3 tập gần nhất & Chống lặp bố cục

- Hoàn toàn khác biệt so với `EP08 Cinema` (hành lang gạch sáng trời mưa), `EP06 Cinema` (quầy đá sân hè nắng rực), và `EP05 Cinema` (quán cà phê xanh sage học bài): `EP04 Cinema V2` là **tập duy nhất diễn ra trong bóng tối mất điện hoàn toàn (`Blackout Flashlight Mystery`)**, chỉ có duy nhất **1 nón ánh sáng đèn pin** quét qua từng nghi phạm trong đêm trước khi **cầu dao bật `ON` đánh bật toàn bộ căn phòng sang vàng ấm** ở cao trào vạch mặt! **0 thẻ trắng bo góc treo trên đầu nhân vật.**

---

## 2. Thiết kế địa điểm từ sự việc (3 câu hỏi bắt buộc)

1. **Khán giả cần nhìn thấy điều gì để hiểu chuyện vừa xảy ra mà không cần đọc chữ?**
   - Căn phòng tối om mất điện, hộp tiền trên bàn gỗ mở trống trơn; Kính lia chùm đèn pin vào Tếu đang ngủ ngáp, Na cầm sách đã gấp, và Tép giơ máy sấy tóc đổ mồ hôi. Ở cao trào, đèn trần bật sáng bừng lộ ngay túi tiền vàng giấu sau lưng Tép cùng ổ cắm điện mất điện trên tường.
2. **Đặc điểm vật lý nào của địa điểm khiến nhân vật gặp khó hoặc lộ sơ hở?**
   - **Hệ thống điện tắt hoàn toàn** (`0V` trên ổ cắm tường + đèn trần tối đen) bóc trần ngay lời khai vô lý *"cháu đang bật máy sấy tóc"*, đồng thời bóng tối ban đầu tạo vỏ bọc để Tép giấu túi tiền sau lưng cho tới khi ánh sáng bật lên.
3. **Sau hành động, điều gì thay đổi ngay trong khung hình?**
   - Phòng từ **xanh đen tối mịt → vàng ấm sáng bừng** (`sh13`), hộp tiền từ **trống trơn → đầy ắp trên bàn** (`sh15`), và Tép từ né tránh sang gãi sau gáy cười trừ.

---

## 3. Bảng Storyboard & Shot List (16 cú máy khớp chính xác `master_audio.wav` gốc)

| Cú máy | Mốc thời gian | Điều cần thấy | Vị trí, động tác & ánh mắt | Cỡ cảnh, góc máy & lý do | Âm thanh & điểm cắt |
|---|---|---|---|---|---|
| `sh01_blackout_box_macro` | `0,000–3,737s` | Chớp sét ngoài cửa sổ → đèn pin rọi thẳng hộp tiền trống trơn trên bàn gỗ | Bàn gỗ trung tâm trong bóng tối, nắp hộp tiền mở toang trống rỗng | **Macro ECU** + ánh đèn pin lia vào | *"Cả nhà mất điện tối om, hộp tiền trên bàn bỗng trống trơn."* + `power_out` |
| `sh02_kinh_flashlight_ots` | `3,737–7,168s` | Qua vai Kính cầm đèn pin quét qua 3 bóng nghi phạm trong tối | Tiền cảnh vai & tay Kính bên phải; chùm sáng quét trái → phải qua Tếu, Na, Tép | **Góc qua vai (OTS)** | *"Chỉ nghe vài câu khai, Kính lập tức chỉ ra thủ phạm!"* |
| `sh03_teu_beam_sweep` | `7,168–11,000s` | Chùm đèn pin dừng đúng chỗ Tếu đang ngáp dài trên sofa | Tếu ngồi ngả, 1 tay che miệng ngáp, mắt nheo buồn ngủ | **Trung cảnh chùm sáng (Beam MS)** | *"Đèn pin vừa rọi tới, Tếu ngáp dài khai đang ngủ khò,"* |
| `sh04_teu_dark_cu` | `11,000–13,623s` | Cận Tếu dụi mắt giữa bóng tối yên ắng | Tếu xua tay ngái ngủ, chữ `Zzz` mờ bay nhẹ | **Cận mặt (Dark CU)** | *"cúp điện tối quá nên chẳng nghe thấy gì."* |
| `sh05_na_sofa_beam` | `13,623–16,789s` | Đèn pin lia sang Na chống hông cạnh chồng sách | Na đứng/ngồi bình tĩnh, tay kia giữ quyển sách mở dở | **Trung cảnh góc chéo (Angled MS)** | *"Na bình tĩnh chống hông: mình đang đọc sách trên ghế,"* |
| `sh06_na_book_close` | `16,789–19,643s` | Cận đôi tay Na gấp quyển sách lại gọn gàng | Cuốn sách từ mở → khép hẳn dưới chùm sáng đèn pin | **Đặc tả đạo cụ (Book ECU)** | *"tối thui nên đành gấp sách lại ngồi chờ có điện."* |
| `sh07_tep_beam_nervous` | `19,643–22,800s` | Đèn pin bật rọi Tép giật mình, tay phải giơ máy sấy tóc | Tép đứng hơi nghiêng giấu tay trái ra sau lưng, mồ hôi lấm tấm | **Trung cảnh đèn pin (Beam MS)** | *"Tép vội thanh minh: lúc đó cháu đang bật máy sấy tóc,"* |
| `sh08_tep_sweat_cu` | `22,800–24,673s` | Cận mặt Tép lo lắng phẩy máy sấy, mắt liếc ngang | Mắt Tép liếc sang bên trước khi đầu rung nhẹ, giọt mồ hôi rơi | **Cận mặt chột dạ (CU)** | *"ồn quá chẳng biết gì đâu!"* |
| `sh09_challenge_3panel` | `24,673–27,027s` | Góc cao nhìn 3 vòng sáng: `TẾU` (`Zzz`), `NA` (sách gấp), `TÉP` (máy sấy) | Ba hình tròn đèn pin rọi thẳng xuống từng nghi phạm | **High Detective Angle** | *"Bạn có ba giây: ai đang nói dối?"* |
| `sh10_countdown_321` | `27,027–30,077s` | Đếm ngược `3 - 2 - 1!` giật nhịp chính xác theo tiếng đọc | Chữ số khổng lồ **`3` → `2` → `1`** đập ngay giữa khung đen căng thẳng | **Tension Zoom Cut** | *"Ba, hai, một!"* (`27,15 / 28,30 / 29,43`) |
| `sh11_kinh_point_tep` | `30,077–32,854s` | Kính đẩy kính lóe sáng rồi chĩa thẳng đèn pin vào Tép | Tiền cảnh vai Kính (`ting!`); Tép khựng người lùi nhẹ | **OTS phá án** | *"Chính là Tép! Cả nhà đang mất điện tối om,"* + `glasses_ting` |
| `sh12_dryer_outlet_ecu` | `32,854–35,366s` | Đặc tả ổ cắm tường + phích máy sấy bị gạch đỏ **`0V`** | Dây điện cắm vào ổ trống tối đèn, tia sét gạch chéo đỏ nhấp nháy | **In-world Evidence ECU** | *"lấy đâu ra điện mà bật máy sấy tóc chứ?"* |
| `sh13_lights_on_reveal` | `35,366–38,664s` | Đèn trần phòng khách bùng sáng vàng ấm tức thì! | Cầu dao nhảy `ON`, bóng tối xanh đen tan biến toàn khung lộ 4 người | **Toàn cảnh biến đổi ánh sáng (Light-Flip WS)** | *"Vừa dứt câu, đèn cả phòng bất ngờ bật sáng bừng,"* + `switch_on` |
| `sh14_money_bag_busted` | `38,664–41,297s` | Góc chéo sau lưng lộ rõ túi tiền vàng giấu sau áo Tép | Vòng nét đứt đỏ khoanh sát túi tiền vàng `TIỀN` trên sàn/sau lưng Tép | **Low 3/4 Back Reveal** | *"lộ ngay túi tiền vàng giấu sau lưng Tép!"* |
| `sh15_tep_returns_box` | `41,297–44,868s` | Tép gãi sau gáy cười trừ, đặt hộp tiền đầy lại giữa bàn gỗ (3 lớp Z-index) | Tay phải Tép vòng sau gáy (`behind:[false,true]`), sau đó đặt hộp tiền lên bàn | **Action MS 3-layer** | *"Tép đành gãi đầu cười trừ, trả lại hộp tiền lên bàn."* |
| `sh16_warm_ending` | `44,868–47,894s` | Cả 4 nhân vật cười ấm áp dưới ánh đèn vàng phòng khách | Kính đẩy kính mỉm cười, Na & Tếu vẫy vui, Tép ngại ngùng; câu hỏi trên tường trống | **Warm Depth Group WS** | *"Bạn có đoán đúng trước khi hết ba giây không?"* |
