# Nhật ký các tập Hội Người Que

## Tập 01 (V3 — Final) — `tap-01-noi-doi`
- **Tên tập**: Sao Kính nhìn 1 cái đã biết Tếu nói dối?
- **Chữ thumbnail (`yt-package`, 100/100)**: `LỘ RỒI!`
- **Diễn viên**: Tếu (`01-Teu.png`), Kính (`02-Kinh.png`) — giữ nguyên 100% tạo hình gốc.
- **Thời lượng thực**: `54,87 giây` (`1646 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `20,3 MB`).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-01-noi-doi.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-01-noi-doi.srt`
  - Video trong thư mục tập: `tap-01-noi-doi/tap-01-noi-doi.mp4`
  - Dự án HyperFrames V3: `tap-01-noi-doi/hf-project/index.html`
  - Frame xác nhận V3: `tap-01-noi-doi/qa_v3/f_008.png`, `f_014.png`, `f_032.png`, `f_049.png`, `f_050_9.png`, `f_054.png`
- **Kết quả kiểm tra V3**: **ĐẠT (5/5 lỗi nhỏ đã xử lý triệt để)**
  1. Chậu hoa lùi về hậu cảnh sát chân tường (`y = 856`), nhân vật bước phía trước (`y = 920`) không đi xuyên chậu hoa (`0:54`).
  2. Tách 3 lớp painter's order (nhân vật phía sau bàn → bàn gỗ & đĩa bánh → cánh tay với + bánh/đĩa trên mặt bàn) ở `0:08` & `0:14`, dịch mẩu giấy bánh cách mũi giày ~30 px.
  3. Tay phải Tếu ở `0:49` vòng ra gãi sau gáy (`behind: [false, true]`) kèm mồ hôi trên trán, không vắt ngang mặt.
  4. Góc trung gần (`scale 1.13`) ở `s6_clue2` & `s9_ending` loại bỏ cảm giác bàn bốc hơi.
  5. Phụ đề `top: 82.4%` + nhấc trục Y lúc zoom `0:32` không đè mẩu giấy bánh; câu *"Cuối cùng hai đứa bắt tay làm hòa,"* đồng bộ cả audio lẫn SRT tại `0:50.765`.
- **Lỗi còn lại**: Không có.


## Tập 02 — `tap-02-dem-buoc`
- **Tên tập**: Sao Tép chạy 30 phút máy vẫn báo 0 bước?
- **Chữ thumbnail (`yt-package`, 100/100)**: `HỎNG RỒI?`
- **Diễn viên**: Tép (`04-Tep.png`), Na (`03-Na.png`) — giữ nguyên 100% tạo hình gốc.
- **Bối cảnh**: Đường chạy bộ công viên chiều nắng 2,5D parallax (mới hoàn toàn so với Tập 01).
- **Thời lượng thực**: `54,23 giây` (`1627 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `18,1 MB`).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-02-dem-buoc.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-02-dem-buoc.srt`
  - Kịch bản & dự án HyperFrames: `tap-02-dem-buoc/kich-ban.md`, `tap-02-dem-buoc/hf-project/index.html`
  - Contact sheet 2 fps & ảnh QA full-res: `tap-02-dem-buoc/qa/contact_sheet_2fps_01..03.png`, `s_004_v2.png`, `s_024_v2.png`, `s_025_v2.png`, `s_031.png`, `s_036.png`, `s_044.png`, `s_049.png`, `s_052.png`
- **Kết quả tự kiểm tra QA (8/8 tiêu chí)**: **ĐẠT**
  - Đã tự phát hiện & sửa sạch trước khi bàn giao: căn lại ghế đá công viên giữa nền hậu cảnh, kéo tay Na chạm đúng cổ tay Tép ở cảnh bóc miếng dán/bấm nguồn, đổi hướng chạy kết tránh cắt mặt Na, và nâng khoảng cách thẻ đồng hồ/badge ở `0:24` + dấu `?` ở `0:04`.
  - Voice khớp phụ đề 100% từng chữ (Single Source of Truth), 13 SFX đúng nhịp, zoom động rõ nét ở Manh mối #1, Manh mối #2, bóc miếng dán & bật nguồn, khóa trục 180° (Tép trái – Na phải), không loop lặp, không lỗi Z-index/đè chữ.
- **Lỗi còn lại**: Không có.


## Tập 03 — `tap-03-coc-thuy-tinh`
- **Tên tập**: Sao nước 100°C làm vỡ cốc dày (còn cốc mỏng lại không sao)?
- **Chữ thumbnail (`yt-package`)**: `PHẢN TRỰC GIÁC!`
- **Diễn viên**: Chú Tư (`05-Chu-Tu.png`, bên TRÁI), Cô Sáu (`06-Co-Sau.png`, bên PHẢI) — giữ nguyên 100% tạo hình gốc (đủ trọn bộ 6 nhân vật qua 3 tập!).
- **Bối cảnh**: Bếp trà sáng ấm cúng 2,5D có parallax (tường gạch bếp, đèn thả trần, kệ hũ trà, quầy gỗ 3 lớp Z-index).
- **Thời lượng thực**: `53,17 giây` (`1595 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `19,0 MB`).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-03-coc-thuy-tinh.mp4` (bản gTTS gốc) & `videoDauRa/tap-03-coc-thuy-tinh-sulafat.mp4` (bản giọng kể có hồn Gemini `Sulafat` — 4 đoạn cảm xúc, F0 std `3,17–4,35` nửa cung, `atempo 0.95x–1.16x`, khớp 100% phụ đề & 12 SFX)
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-03-coc-thuy-tinh.srt`
  - Kịch bản & dự án HyperFrames: `tap-03-coc-thuy-tinh/kich-ban.md`, `tap-03-coc-thuy-tinh/hf-project/index.html`
  - Contact sheet 2 fps & 7 ảnh QA full-res: `tap-03-coc-thuy-tinh/qa/contact_sheet_2fps_01..03.png`, `f_002.png`, `f_013.png`, `f_019.png`, `f_029.png`, `f_035.png`, `f_042.png`, `f_049.png`
- **Kết quả tự kiểm tra QA (8/8 tiêu chí)**: **ĐẠT**
  - Pre-check WebM đã tự bắt và sửa sạch trước khi render MP4: thay ký tự `✗/✓` lỗi font bằng biểu tượng vector sắc nét, tách chữ `NÓNG/LẠNH` rõ khỏi đường nứt, và căn khít đầu vòi ấm nước đỏ với dòng nước sôi rót vào giữa miệng cốc.
  - Contact sheet 2 fps + 7 ảnh full-res + nghe toàn bộ 53,17 giây audio xác nhận sạch 100%: 3 lớp Z-index sau quầy bếp mượt mà, khóa trục 180° (Chú Tư trái – Cô Sáu phải), sơ đồ giãn nở nhiệt + mẹo thìa kim loại rõ ràng, vai Chú Tư rung trước khi bật cười, cụng ly đúng 1 lần, voice khớp phụ đề 100% từng từ, không chạm chữ hay vật thể.
- **Lỗi còn lại**: Không có.


## Tập 04 — `tap-04-cup-dien`
- **Tên tập**: Mất điện tối om, Kính phá án 3 giây?
- **Chữ thumbnail (`yt-package`, 100/100)**: `AI LỘ?`
- **Diễn viên**: Kính (`02-Kinh.png`, bên PHẢI) phá án cùng 3 nghi phạm Tếu (`01-Teu.png`), Na (`03-Na.png`), Tép (`04-Tep.png`, bên TRÁI) — giữ nguyên 100% tạo hình gốc.
- **Bối cảnh**: Phòng tối cúp điện ban đêm 2,5D (chớp sét + chùm đèn pin rọi từng nghi phạm) chuyển ngoặt sang phòng đèn bật sáng rực ở cao trào `s7_busted`.
- **Cấu trúc giữ chân**: Áp dụng trọn bộ skill `hoi-nguoi-que-viral-story` (Hook nghịch lý + khung 5 nhịp + thử thách đếm ngược 3-2-1 tương tác + nhịp biến đổi thị giác ≤ 2 giây).
- **Thời lượng thực**: `47,90 giây` (`1437 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `16,3 MB`).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-04-cup-dien.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-04-cup-dien.srt`
  - Kịch bản & dự án HyperFrames: `tap-04-cup-dien/kich-ban.md`, `tap-04-cup-dien/hf-project/index.html`
  - Contact sheet 2 fps & ảnh QA full-res: `tap-04-cup-dien/qa/contact_sheet_2fps_01..03.png`, `f_002_v2.png`, `f_005_5.png`, `f_010.png`, `f_022_v2.png`, `f_027_4_v2.png`, `f_033_5.png`, `f_038_8_v2.png`, `f_042_5.png`, `f_043_5.png`, `f_046_2_v2.png`
- **Kết quả tự kiểm tra QA (9/9 tiêu chí)**: **ĐẠT**
  - Pre-check WebM đã tự bắt và sửa triệt để trước khi render MP4: giấu tay Tép thật ra sau áo giữ túi tiền vàng ở `s7_busted`, gỡ chồng tóc Kính–Na ở `s8_ending` để đối xứng gương với `s1_hook`, thêm bước tiến + tay vẫy tự nhiên và động tác Kính chỉ tay ở nửa sau `s1_hook`.
  - Soi full-res vòng 1 phát hiện và vá sạch khe nền tối 34 px sau đầu gối Tép khi sàn zoom `1.32x` ở `0:38.8`, căn giữa chuẩn toàn bộ badge và thêm nhịp phóng vòng khoanh túi tiền; render lại bản cuối và xác nhận sạch trên cả 3 tấm contact sheet `2 fps`, 5 mốc full-res V2 và nghe trọn vẹn `47,90 giây` audio (khớp 100% từng từ, tiếng gạt cầu dao khớp đèn bật sáng, tiếng đếm ngược 3-2-1 đúng nhịp, không quá 2 giây tĩnh hình).
- **Lỗi còn lại**: Không có.


## Tập 05 — `tap-05-ben-franklin`
- **Tên tập**: Nhờ 1 việc nhỏ, người lạ tự quý bạn? (*Hiệu ứng Ben Franklin*)
- **Chữ thumbnail (`yt-package`, 100/100)**: `MẸO HAY!`
- **Diễn viên**: Tếu (`01-Teu.png`, bên TRÁI), Na (`03-Na.png`, bên PHẢI) — cặp đôi hoàn toàn mới chưa từng ghép trong Tập 01–04, giữ nguyên 100% tạo hình gốc.
- **Bối cảnh**: Góc quán cà phê học bài sáng ấm 2,5D (tường xanh sage dịu mắt, kệ sách gỗ, cửa kính nắng nhìn ra tán cây, duy nhất 1 bàn cà phê gỗ 2 chân cố định 3 lớp Z-index).
- **Giọng kể**: **Gemini `Sulafat`** (`gemini-2.5-flash-preview-tts`), thu **4 đoạn cảm xúc liền mạch** làm mốc dựng phim từ đầu (`atempo 1.05x` nhẹ, F0 std `3,30–4,41` nửa cung, biên độ `8,21–11,19` nửa cung, không lẫn 1 từ chỉ dẫn).
- **Thời lượng thực**: `55,23 giây` (`1657 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `17,1 MB`).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-05-ben-franklin.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-05-ben-franklin.srt`
  - Kịch bản & dự án HyperFrames: `tap-05-ben-franklin/kich-ban.md`, `tap-05-ben-franklin/hf-project/index.html`
  - Contact sheet 2 fps & 10 ảnh QA full-res: `tap-05-ben-franklin/qa/contact_sheet_2fps_01..04.png`, `f_002.png`, `f_005_8.png`, `f_010_5.png`, `f_016_3.png`, `f_021_5.png`, `f_028.png`, `f_035.png`, `f_043.png`, `f_047_5.png`, `f_053.png`
- **Kết quả tự kiểm tra QA (9/9 tiêu chí)**: **ĐẠT ngay lượt render đầu tiên**
  - Soi đủ 10 ảnh pre-check, 4 tấm contact sheet `2 fps`, 10 ảnh full-res và nghe trọn `55,23 giây` audio: 3 lớp Z-index qua mặt bàn cà phê sạch tuyệt đối, khóa trục 180° (Tếu trái – Na phải), continuity cây bút đỏ xuyên suốt 6 cảnh, thẻ so sánh 2D vector không lỗi font, 0 khe hở nền khi zoom, giọng `Sulafat` giàu ngữ điệu khớp 100% từng từ với 32 dòng phụ đề & 13 SFX, nhịp biến đổi thị giác ≤ 2 giây xuyên suốt.
- **Lỗi còn lại**: Không có.


## Tập 06 — `tap-06-muoi-lam-da-lanh`
- **Tên tập**: Rắc muối vào đá, lạnh sâu sau 2 phút?
- **Chữ thumbnail (`yt-package`, 100/100)**: `THỬ NGAY!`
- **Diễn viên**: Chú Tư (`05-Chu-Tu.png`, bên TRÁI), Tép (`04-Tep.png`, bên PHẢI) — cặp đôi mới, dựng trực tiếp bằng `hanh-dong-v3.mjs` (gồm `swingArms(p, phase, "chay")` & lớp `farArm`).
- **Bối cảnh**: Sân hè nắng rực / Quầy nước giải khát ngoài trời 2,5D (mái hiên kẻ sọc xanh-trắng, hàng rào trắng, quầy gỗ 3 lớp Z-index + xô đá trong suốt).
- **Giọng kể**: Gemini `Sulafat` 4 đoạn cảm xúc liền mạch (`F0 std 4,08–4,85` nửa cung, `span 10,35–13,95` nửa cung, `atempo 1.15x`).
- **Thời lượng thực**: `54,53 giây` (`1636 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `17,1 MB`).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-06-muoi-lam-da-lanh.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-06-muoi-lam-da-lanh.srt`
  - Kịch bản & dự án HyperFrames: `tap-06-muoi-lam-da-lanh/kich-ban.md`, `tap-06-muoi-lam-da-lanh/hf-project/index.html`
  - Contact sheet 2 fps & 10 ảnh QA full-res: `tap-06-muoi-lam-da-lanh/qa/contact_sheet_2fps_01..04.png`, `f_001_5.png` … `f_052_5.png`
- **Kết quả tự kiểm tra QA (9/9 tiêu chí)**: **ĐẠT**
  - Pre-check WebM soi cả khung Tép chạy `swingArms` lúc tay đi ngang hông & đổi chân (tay xa luồn sạch sau áo vàng), tự phát hiện & chỉnh sạch chữ *"LẠNH SIÊU NHANH!"* tránh chạm bầu nhiệt kế ở `s6_science_2` trước khi render MP4.
  - Soi đủ 4 tấm contact sheet `2 fps`, 10 ảnh full-res và nghe trọn `54,53 giây` MP4: 3 lớp Z-index qua quầy sạch đẹp, Chú Tư rung vai trước khi bật cười khà khà, giọng `Sulafat` khớp phụ đề 100% từng chữ + 12 SFX đúng nhịp, nhịp biến đổi thị giác ≤ 2 giây.
- **Lỗi còn lại**: Không có.


## Tập 07 — `tap-07-cau-thang-thang-may`
- **Tên tập**: Leo 4 tầng lại nhanh hơn thang máy?
- **Chữ thumbnail (`yt-package`, 100/100)**: `SỐC CHƯA!`
- **Diễn viên**: Kính (`02-Kinh.png`, bên TRÁI), Cô Sáu (`06-Co-Sau.png`, bên PHẢI) — cặp đôi mới, dựng trực tiếp bằng `hanh-dong-v3.mjs` (trình diễn `swingArms(p, phase, "thang")` leo bậc cầu thang và `di` chuẩn lớp `farArm`).
- **Bối cảnh**: Sảnh chung cư hiện đại + Thang máy cửa thép có màn LED đỏ + Cầu thang bộ gỗ 2,5D.
- **Giọng kể**: Gemini `Sulafat` 4 đoạn cảm xúc liền mạch (`F0 std 3,93–4,41` nửa cung, `span 10,49–12,00` nửa cung, `atempo 1.14x`).
- **Thời lượng thực**: `53,57 giây` (`1607 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `17,6 MB`).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-07-cau-thang-thang-may.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-07-cau-thang-thang-may.srt`
  - Kịch bản & dự án HyperFrames: `tap-07-cau-thang-thang-may/kich-ban.md`, `tap-07-cau-thang-thang-may/hf-project/index.html`
  - Contact sheet 2 fps & ảnh QA full-res: `tap-07-cau-thang-thang-may/qa/contact_sheet_2fps_01..03.png`, `f_005_v2.png`, `f_018_2_v2.png`, `f_029_v2.png`, `f_036_5_v2.png`, `f_043_v2.png`
- **Kết quả tự kiểm tra QA (9/9 tiêu chí)**: **ĐẠT**
  - Pre-check nhấc 2 đồng hồ bấm giờ thoát đỉnh đầu/búi tóc; QA full-res vòng 1 phát hiện & sửa sạch bậc thang thừa sát phụ đề (`s1`, `s3`) và ẩn biển LED/cầu thang sau 3 thẻ giải thích (`s5`, `s6`, `s7`), render lại bản V2 và soi xác nhận sạch 100% cùng trọn `53,57 giây` đường tiếng `Sulafat` + 12 SFX.
- **Lỗi còn lại**: Không có.


## Tập 08 — `tap-08-dau-giay-troi-mua`
- **Tên tập**: Trời mưa to, Na phá án trong 3 giây?
- **Chữ thumbnail (`yt-package`, 100/100)**: `LỘ NGAY!`
- **Diễn viên**: Na (`03-Na.png`, bên PHẢI — thám tử) phá án cùng 2 nghi phạm Chú Tư (`05-Chu-Tu.png`) và Tếu (`01-Teu.png`, bên TRÁI) — dựng trực tiếp bằng `hanh-dong-v3.mjs` (trình diễn `swingArms(p, phase, "di")` chuẩn lớp `farArm` cho Chú Tư & Tếu).
- **Bối cảnh**: Hành lang trời mưa 2,5D (cửa sổ kính mưa rơi chéo, đồng hồ treo tường tròn, tủ gỗ hành lang 3 lớp Z-index + hộp bánh quy đỏ + vũng nước mưa dính bùn dưới giày Tếu).
- **Giọng kể**: Gemini `Sulafat` 4 đoạn cảm xúc liền mạch đồng nhất giọng miền Bắc (`F0 std 3,38–4,53` nửa cung, `span 9,39–12,37` nửa cung, `atempo 1.12x`).
- **Thời lượng thực**: `52,03 giây` (`1561 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `16,8 MB`).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-08-dau-giay-troi-mua.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-08-dau-giay-troi-mua.srt`
  - Kịch bản & dự án HyperFrames: `tap-08-dau-giay-troi-mua/kich-ban.md`, `tap-08-dau-giay-troi-mua/hf-project/index.html`
  - Contact sheet 2 fps & ảnh QA full-res V2: `tap-08-dau-giay-troi-mua/qa/contact_sheet_2fps_01..03.png`, `f_004_2_v2.png`, `f_022_2_v2.png`, `f_028_5_v2.png`, `f_034_5_v2.png`, `f_040_5_v2_scratch.png`, `f_043_1_v2_return.png`, `f_049_5_v2_wave.png`
- **Kết quả tự kiểm tra QA (9/9 tiêu chí)**: **ĐẠT**
  - Pre-check nới rộng ô lời khai ở bảng đếm ngược `s4_countdown` và xác nhận dáng bước `swingArms("di")` tay xa luồn sau áo sạch 100%; QA full-res vòng 1 phát hiện & sửa sạch 3 tiểu tiết ở bản V2: thay cột treo áo bằng đồng hồ treo tường tròn, mở nền sạch cho 5 cảnh thẻ, đẩy vòng đỏ thoát hẳn phụ đề (~90 px) ở `s5/s6` và đồng bộ chính xác nhịp gãi đầu (`0:40.5`) → trả bánh (`0:43.1`) ở `s7`. Đã soi đủ 3 tấm contact sheet `2 fps`, 7 ảnh full-res V2 và nghe trọn vẹn `52,03 giây` âm thanh (khớp 100% 31 dòng phụ đề + nhịp đếm `Ba - hai - một` chuẩn từng mili-giây).
- **Lỗi còn lại**: Không có.


## Tập 09 — `tap-09-hieu-ung-spotlight`
- **Tên tập**: Áo bẩn ra phố, sao 0 ai để ý bạn? (*Hiệu ứng Ánh Đèn Sân Khấu*)
- **Chữ thumbnail (`yt-package`, 100/100)**: `HẾT NGẠI!`
- **Diễn viên**: Tép (`04-Tep.png`, bên TRÁI — vết cà phê cố định 100% qua `p.bodyMark`), Kính (`02-Kinh.png`, bên PHẢI) — cặp đôi mới, dựng trực tiếp bằng `hanh-dong-v3.mjs` (trình diễn `swingArms("chay")` của Tép ở `s2` và `swingArms("di")` lật ngang `flipX=true` của Kính ở `s3`, cộng bước đi tự tin của Tép ở `s7`).
- **Bối cảnh**: Phố đi bộ chiều nắng 2,5D (trời xanh mây trắng, dãy cửa tiệm mái hiên kẻ sọc và cây xanh tầm thấp không đè thẻ 2D, vỉa hè ấm).
- **Giọng kể**: Gemini `Sulafat` (`gemini-3.8-flash-tts`) 4 đoạn cảm xúc liền mạch đồng nhất 100% chất giọng ấm áp (`F0 std 3,63–4,00` nửa cung, `span 9,50–10,93` nửa cung, `atempo 1.14x`).
- **Thời lượng thực**: `51,53 giây` (`1546 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `18,9 MB`).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-09-hieu-ung-spotlight.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-09-hieu-ung-spotlight.srt`
  - Kịch bản & dự án HyperFrames: `tap-09-hieu-ung-spotlight/kich-ban.md`, `tap-09-hieu-ung-spotlight/hf-project/index.html`
  - Contact sheet 2 fps & ảnh QA full-res: `tap-09-hieu-ung-spotlight/qa/contact_sheet_2fps_01..03.png`, `f_003_8_hook.png` … `f_049_5_wave.png`, `f_042_2_v2_stroll.png`, `f_043_4_v2_stroll2.png`
- **Kết quả tự kiểm tra QA (9/9 tiêu chí)**: **ĐẠT**
  - Pre-check chỉnh rộng lề chữ thẻ `s4_paradox`, `s7_tip` và nâng tay đẩy kính `s8_ending` đúng gọng kính, đồng thời kiểm tra sạch lớp `farArm` ở cả dáng chạy Tép lẫn dáng đi lật ngang của Kính; vòng QA contact sheet 2 fps tự bắt đoạn đứng tĩnh ở `s7_tip` và bổ sung bước đi tự tin `swingArms("di")` khớp từng lời *"bước đi tự tin giữa nắng chiều."* ở bản V2, soi xác nhận sạch 100% trên cả 3 contact sheet 2 fps, 13 ảnh full-res và trọn `51,53 giây` đường tiếng khớp 100% 32 dòng phụ đề + 12 SFX.
- **Lỗi còn lại**: Không có.


## Tập 10 — `tap-10-qua-trung-xoay`
- **Tên tập**: Xoay 1 vòng biết trứng sống hay chín?
- **Chữ thumbnail (`yt-package`, 100/100)**: `SIÊU DỄ!`
- **Diễn viên**: Tếu (`01-Teu.png`, bên TRÁI), Cô Sáu (`06-Co-Sau.png`, bên PHẢI) — cặp đôi mới, dựng trực tiếp bằng `hanh-dong-v3.mjs` (trình diễn `swingArms("di")` ở `s2_mixup` + bàn ăn sáng 3 lớp Z-index ở `s3_spin_test` + 2 sơ đồ mặt cắt quán tính động).
- **Bối cảnh**: Phòng ăn sáng ấm áp 2,5D (tường kem nắng, cửa sổ rèm caro, đĩa trang trí tường, 1 bàn ăn gỗ 2 chân 3 lớp cố định với 2 quả trứng giống hệt nhau).
- **Giọng kể**: Gemini `Sulafat` (`gemini-3.8-flash-tts`) 4 đoạn cảm xúc liền mạch đồng nhất 100% chất giọng ấm áp (`F0 std 3,37–3,94` nửa cung, `span 9,33–10,18` nửa cung, `atempo 1.07x`).
- **Thời lượng thực**: `51,53 giây` (`1546 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `15,6 MB`).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-10-qua-trung-xoay.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-10-qua-trung-xoay.srt`
  - Kịch bản & dự án HyperFrames: `tap-10-qua-trung-xoay/kich-ban.md`, `tap-10-qua-trung-xoay/hf-project/index.html`
  - Contact sheet 2 fps & 11 ảnh QA full-res: `tap-10-qua-trung-xoay/qa/contact_sheet_2fps_01..03.png`, `f_003_6_hook.png` … `f_048_8_ending.png`
- **Kết quả tự kiểm tra QA (9/9 tiêu chí)**: **ĐẠT ngay lượt render đầu tiên**
  - Pre-check xác nhận sạch dáng đi `swingArms("di")` tay xa sau áo Tếu, tách 3 lớp mặt bàn khi Cô Sáu xoay → chạm dừng → nhấc tay và bổ sung hiệu ứng sáng nổi từng bước `1. XOAY → 2. CHẠM → 3. NHẤC` ở `s7_tip`. Soi đủ 3 tấm contact sheet `2 fps`, 11 ảnh full-res và nghe trọn vẹn `51,53 giây` đường tiếng khớp 100% 32 dòng phụ đề + 12 SFX, không chồng chữ hay tĩnh hình > 2 giây.
- **Lỗi còn lại**: Không có.


## Tập 11 — `tap-11-chay-bo-nhanh-cham`
- **Tên tập**: Chạy chậm vẫn thắng đua 2 vòng hồ? (*Chiến thuật Negative Split*)
- **Chữ thumbnail (`yt-package`, 100/100)**: `SỐC QUÁ!`
- **Diễn viên**: Na (`03-Na.png`, bên TRÁI — chạy nước rút `swingArms("rut")`), Chú Tư (`05-Chu-Tu.png`, bên PHẢI — chạy bền `swingArms("marathon")` & rung vai cười khà khà) — cặp đôi mới, dựng trực tiếp bằng `hanh-dong-v3.mjs`.
- **Bối cảnh**: Đường chạy ven hồ sáng bình minh 2,5D (bầu trời bình minh, mặt trời vàng, mặt hồ xanh lấp lánh, rặng đồi xanh tầm thấp, đường chạy cao su đỏ vạch trắng chuyển động).
- **Giọng kể**: Gemini `Sulafat` (`gemini-3.8-flash-tts`) 4 đoạn cảm xúc liền mạch đồng nhất 100% chất giọng (`F0 std 3,42–4,18` nửa cung, `span 8,59–10,93` nửa cung, `atempo 1.15x`).
- **Thời lượng thực**: `54,50 giây` (`1635 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `19,0 MB`).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-11-chay-bo-nhanh-cham.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-11-chay-bo-nhanh-cham.srt`
  - Kịch bản & dự án HyperFrames: `tap-11-chay-bo-nhanh-cham/kich-ban.md`, `tap-11-chay-bo-nhanh-cham/hf-project/index.html`
  - Contact sheet 2 fps & ảnh QA full-res: `tap-11-chay-bo-nhanh-cham/qa/contact_sheet_2fps_01..04.png`, `f_004_0_hook.png` … `f_051_5_wave.png`, `f_044_5_v2.png`
- **Kết quả tự kiểm tra QA (9/9 tiêu chí)**: **ĐẠT**
  - Pre-check xác nhận sạch lớp `farArm` cho cả 2 chế độ chạy song song `swingArms("rut")` (Na) & `swingArms("marathon")` (Chú Tư) dưới `flipX=true`, nâng rộng hộp pin thoát đỉnh đầu & đẩy cọc `"ĐÍCH"` thoát tóc Chú Tư; QA full-res vòng 1 tự bắt & sửa sạch 1 dấu gạch ngang rơi dòng ở phụ đề `0:44.5` (`f_044_5_v2.png`). Đã soi đủ 4 tấm contact sheet `2 fps`, 12 ảnh full-res và nghe trọn vẹn `54,50 giây` đường tiếng khớp 100% 32 dòng phụ đề + 12 SFX.
- **Lỗi còn lại**: Không có.


## Tập 07 (Bản Đạo Diễn 2,5D — Cinema V2) — `tap-07-cau-thang-thang-may-cinema`
- **Tên tập**: Leo 4 tầng lại nhanh hơn thang máy? *(Làm lại theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `tap-07-cau-thang-thang-may.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Kính (`02-Kinh.png`), Cô Sáu (`06-Co-Sau.png`), cùng quần chúng `Tếu` (`01-Teu.png`), `Tép` (`04-Tep.png`), `Na` (`03-Na.png`) tạo sảnh chờ & cabin đông đúc.
- **Cấu trúc hình ảnh mới**: Full-frame `1080 × 1920` (`stage_mode="full"`), **15 cú máy đa góc** (góc thấp `MS`, toàn cảnh sảnh có cột đá tiền cảnh parallax, `ECU` nút gọi, tracking thấp xuyên lan can thép, nội thất cabin `T1→T2→T3`, góc qua vai **`OTS`** từ trong cabin mở ra tầng `T4`, `CU` đồng hồ `+1p15`, mặt cắt dọc tòa nhà 4 tầng, `ECU` khe cửa `+20s`, leo đôi `swingArms("thang")`, `CU` đẩy kính tĩnh và khung kết 2 lớp chiều sâu). **0 thẻ trắng bo góc treo trên đầu nhân vật.**
- **Đối chiếu 3 tập gần nhất (`EP09`, `EP10`, `EP11`) & bản gốc `EP07`**: Đã xem trực tiếp bảng so sánh `compare_vs_ep09_10_11.png` và `compare_old_vs_cinema.png` — hoàn toàn xóa bỏ bố cục "2 nhân vật hai bên + bảng trắng trên + chữ dưới", thay đổi rõ rệt cỡ cảnh, chiều sâu 2,5D và ánh sáng lạnh (thang máy) ↔ ấm (cầu thang bộ).
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**:
  - `0:13.6 – 0:16.2` (`sh05_stair_track_low`): Cô Sáu bước đều từng bậc qua biển tường `T2` sau lan can thép tiền cảnh trượt nhanh trong nắng vàng.
  - `0:19.8 – 0:24.1` (`sh07_door_open_ots`): Máy đặt sau vai Kính trong khoang thang máy tối lạnh; khi hai cánh cửa thép tách rộng, ánh nắng ấm của chiếu nghỉ `T4` ùa vào lộ ngay Cô Sáu đã vẫy tay chờ sẵn — hiểu trọn nghịch lý không cần đọc chữ.
- **Giọng kể**: Tái sử dụng nguyên vẹn 4 bản thu Gemini `Sulafat` (`gemini-3.1-flash-tts-preview`, `F0 std 3,93–4,41 st`, `atempo = 1,14x`) + 20 SFX đặt đúng điểm hành động.
- **Thời lượng thực**: `53,57 giây` (`1607 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `25,8 MB`).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-07-cau-thang-thang-may-cinema.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-07-cau-thang-thang-may-cinema.srt`
  - Storyboard 15 cú máy & dự án HyperFrames: `tap-07-cau-thang-thang-may-cinema/kich-ban.md`, `tap-07-cau-thang-thang-may-cinema/hf-project/index.html`
  - Bằng chứng QA: `tap-07-cau-thang-thang-may-cinema/qa/compare_vs_ep09_10_11.png`, `compare_old_vs_cinema.png`, `contact_sheet_v2_01..03.png`, `expr_60f_30fps_sh14.png`, `motion_60f_30fps_sh05.png`, `v2_6key_strip.png`, `v2_s02..v2_s15.png`
- **Kết quả tự kiểm tra QA (11/11 tiêu chí)**: **ĐẠT**
  - Pre-check vòng 1 & V2 sửa sạch 11 lỗi nhỏ (icon vector thay `□`, độ dốc bậc `60×38` khớp `applyV3Stairs`, chiếu nghỉ `T4`, ngón tay chạm đúng nút `▲` & gọng kính, nhãn `DƯỚI 5 TẦNG` trên mái tòa nhà); QA full-res vòng 1 sửa tiếp 4 chi tiết (khối tay vịn + song sắt xoay chung không nhô đầu, bỏ thanh chéo thừa ở `sh02`, cột `fg` đặc 100% ở `sh03`, khuỷu tay chống cằm tự nhiên của Cô Sáu ở `sh15`). Soi đủ 3 contact sheet 2 fps, 2 bảng 60 khung 30 fps (`sh05`, `sh14`), bảng so sánh 3 tập gần nhất & bản gốc, ảnh full-res V2, dải 6 khung then chốt và nghe trọn `53,57s` đường tiếng MP4 khớp 100% 32 dòng phụ đề.
- **Lỗi còn lại**: Không có.


## Tập 09 (Bản Đạo Diễn 2,5D — Cinema V2) — `tap-09-hieu-ung-spotlight-cinema`
- **Tên tập**: Áo bẩn ra phố, sao 0 ai để ý bạn? *(Làm lại theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `tap-09-hieu-ung-spotlight.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Tép (`04-Tep.png` — khóa vết cà phê trên áo vàng 100% qua `p.bodyMark`), Kính (`02-Kinh.png`), cùng quần chúng `Chú Tư`, `Cô Sáu`, `Tếu`, `Na` tạo phố đi bộ & thí nghiệm Cornell đông đúc.
- **Cấu trúc hình ảnh mới**: Full-frame `1080 × 1920` (`stage_mode="full"`), **16 cú máy đa góc** (đèn sân khấu rọi thấp `ECU`, nghịch lý phố đông `High WS`, tracking chạy hoảng `swingArms("chay")` qua cột đèn parallax, **OTS mũ đỏ ngược**, cutaway lớp học Cornell 12 sinh viên vẽ thẳng **`50%` vs `< 25%`** lên bảng phấn xanh, **ECU bộ não + kính lúp chiếu thẳng lên áo**, **OTS lật xe buýt `BUS 08`**, toàn cảnh đêm 4 chùm đèn cá nhân, tắt đèn hít sâu nắng vàng, tracking dạo phố `swingArms("di")`, `CU` Kính đẩy gọng kính đúng 1 lần, và kết 2 lớp chiều sâu hoàng hôn). **0 thẻ trắng bo góc treo trên đầu nhân vật.**
- **Đối chiếu 3 tập gần nhất (`EP07 Cinema`, `EP10`, `EP11`) & bản gốc `EP09`**: Đã xem trực tiếp `compare_vs_3recent.png` và `compare_old_vs_cinema.png` — hoàn toàn xóa bỏ khuôn "2 nhân vật hai bên + thẻ trắng trên + phụ đề dưới", chuyển bối cảnh sang ngoại cảnh phố đi bộ nắng chiều ↔ đèn sân khấu tối xanh tím ↔ lớp học Cornell.
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**:
  - `0:30.7 – 0:33.3` (`sh11_ots_bus_reveal`): Góc qua vai Tép (mũ đỏ ngược + vệt cà phê cạnh áo) nhìn về phía `Na` đang quay lại — đúng lúc **xe buýt xanh–vàng `BUS 08` lăn vào ngay giữa khung đường phía sau** kèm bong bóng xe buýt trên đầu `Na`, giải mã trọn vẹn rằng `Na` nhìn xe chứ không hề soi áo Tép.
- **Giọng kể**: Tái sử dụng nguyên vẹn 4 bản thu Gemini `Sulafat` (`gemini-3.8-flash-tts`, `F0 std 3,63–4,00 st`, `atempo = 1,14x`) + 18 SFX đồng bộ.
- **Thời lượng thực**: `51,53 giây` (`1546 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `26,6 MB` / `27,875,149` bytes).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-09-hieu-ung-spotlight-cinema.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-09-hieu-ung-spotlight-cinema.srt`
  - Storyboard 16 cú máy & dự án HyperFrames: `tap-09-hieu-ung-spotlight-cinema/kich-ban.md`, `tap-09-hieu-ung-spotlight-cinema/hf-project/index.html`
  - Bằng chứng QA: `tap-09-hieu-ung-spotlight-cinema/qa/contact_sheet_2fps_01..03.png`, `expr_60f_30fps_sh15.png`, `motion_60f_30fps_sh03.png`, `compare_old_vs_cinema.png`, `compare_vs_3recent.png`, `full_s07_v2.png`, `full_s08_v2.png`, `sh14_v2_strip.png`, `mp4_audio.mp3`
- **Kết quả tự kiểm tra QA (11/11 tiêu chí)**: **ĐẠT**
  - Pre-check V1 bắt & sửa triệt để 9 lỗi (`pulse()` 5 tham số làm mất đầu Kính ở `sh15`, thêm mũ đỏ ngược Tép ở `sh04/sh11`, kéo rõ `BUS 08` & nâng bóng suy nghĩ của `Na`, dời nhãn `"TỰ PHÓNG TO!"` khỏi mặt Tép, hiện rõ đèn tắt ở `sh13`, tách người đi bộ `sh02/sh03/sh16`). Full-res V1 bắt & sửa tiếp 2 tiểu tiết (khóa chữ bảng phấn `sh07`/`sh08` nằm gọn trong khung xanh khi zoom và tăng tốc cột đèn `sh14` vút qua trong `1,55s`), soi xác nhận sạch 100% trên cả 3 contact sheet 2 fps, 2 bảng 60 khung 30 fps (`sh03`, `sh15`), 8 ảnh full-res và nghe trọn `51,53s` đường tiếng MP4 khớp 100% 32 dòng phụ đề.
- **Lỗi còn lại**: Không có.


## Tập 10 (Bản Đạo Diễn 2,5D — Cinema V2) — `tap-10-qua-trung-xoay-cinema`
- **Tên tập**: Xoay 1 vòng biết trứng sống hay chín? *(Làm lại theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `tap-10-qua-trung-xoay.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Tếu (`01-Teu.png` — gồm dáng đi `swingArms("di")` & 3 sợi tóc đặc trưng ở góc `OTS`), Cô Sáu (`06-Co-Sau.png`).
- **Cấu trúc hình ảnh mới**: Full-frame `1080 × 1920` (`stage_mode="full"`), **15 cú máy macro mặt bàn ăn sáng** (`Macro Tabletop ECU`, `OTS` qua vai Tếu nhìn 2 trứng xoay, toàn cảnh bếp nắng nghiêng xoong đồng, 3 lớp Z-index bàn ăn sáng, đặc tả 2 ngón tay giữ `1s`, pan trái–phải, tiêu điểm sâu trứng tự quay + Tếu há hốc, **mặt cắt X-ray ngay trong vỏ trứng** `khối đặc` vs `lõi lỏng cuộn quán tính kéo vỏ`, demo sống `1. XOAY → 2. CHẠM → 3. NHẤC`, đĩa trứng chín bổ đôi & rổ trứng sống, và kết 2 lớp chiều sâu). **0 thẻ trắng bo góc.**
- **Đối chiếu 3 tập gần nhất (`EP07 Cinema`, `EP09 Cinema`, `EP11`) & bản gốc `EP10`**: Đã xem trực tiếp `compare_vs_3recent.png` và `compare_old_vs_cinema.png` — hoàn toàn xóa bỏ khuôn "2 nhân vật hai bên + thẻ trắng trên + phụ đề dưới", chuyển sang thế giới đặc tả ngang mặt bàn gỗ óc chó & cắt lớp X-ray quán tính.
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**:
  - `0:33.3 – 0:37.2` (`sh11_xray_raw_drag`): Bên trong cắt lớp X-ray của chính quả trứng sống, ngón tay ấn giữ dừng hẳn lớp vỏ ngoài nhưng **mũi tên dòng chất lỏng & lòng đỏ cam bên trong vẫn tiếp tục cuộn xoay**, rồi ngay khi nhấc tay ra chính dòng lỏng ấy kéo cả vỏ trứng xoay vòng trở lại.
- **Giọng kể**: Tái sử dụng nguyên vẹn 4 bản thu Gemini `Sulafat` (`gemini-3.8-flash-tts`, `F0 std 3,37–3,94 st`, `atempo = 1,07x`) + 17 SFX đồng bộ.
- **Thời lượng thực**: `51,53 giây` (`1546 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `15,7 MB` / `16,466,504` bytes).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-10-qua-trung-xoay-cinema.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-10-qua-trung-xoay-cinema.srt`
  - Storyboard 15 cú máy & dự án HyperFrames: `tap-10-qua-trung-xoay-cinema/kich-ban.md`, `tap-10-qua-trung-xoay-cinema/hf-project/index.html`
  - Bằng chứng QA: `tap-10-qua-trung-xoay-cinema/qa/contact_sheet_2fps_01..03.png`, `motion_60f_30fps_sh11.png`, `compare_old_vs_cinema.png`, `compare_vs_3recent.png`, `full_s04_v2.png`, `full_s15.png`, `mp4_audio.mp3`
- **Kết quả tự kiểm tra QA (11/11 tiêu chí)**: **ĐẠT**
  - Pre-check V1 bắt & sửa triệt để 5 lỗi (xoay ngón tay chéo bên hông tránh che tiêu đề `sh09/11/12`, tách Tếu ra khỏi bàn `sh04/14`, nâng bóng suy nghĩ `sh03`, thêm 3 sợi tóc Tếu ở `sh02`, đổi Cô Sáu sang tư thế chống hông tự tin `sh15`); QA full-res vòng 1 hạ thấp thêm đường cong cánh tay Cô Sáu ở `sh04` xuống dưới cằm (`full_s04_v2.png`). Soi đủ 3 contact sheet 2 fps, 60 khung 30 fps (`sh11`), ảnh so sánh 3 tập gần nhất & bản gốc, và nghe trọn `51,53s` đường tiếng MP4 khớp 100% 32 dòng phụ đề.
- **Lỗi còn lại**: Không có.


## Tập 11 (Bản Đạo Diễn 2,5D — Cinema V2) — `tap-11-chay-bo-nhanh-cham-cinema`
- **Tên tập**: Chạy chậm vẫn thắng đua 2 vòng hồ? *(Làm lại theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `tap-11-chay-bo-nhanh-cham.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Na (`03-Na.png` — nước rút `swingArms("rut")` nghiêng `19°`), Chú Tư (`05-Chu-Tu.png` — chạy bền `swingArms("marathon")` & cười rung vai khà khà).
- **Cấu trúc hình ảnh mới**: Full-frame `1080 × 1920` (`stage_mode="full"`), **16 cú máy bình minh ven hồ** (góc thấp sau dây đích đỏ `ĐÍCH`, tracking tốc độ cao `1.6x` parallax cọc tiêu/cành liễu, **đối chiếu pin năng lượng ngay trên đầu vận động viên**, cú vượt mặt vòng 2 hai làn tách lớp chiều sâu, **đồ thị AR vẽ thẳng lên mặt sân cao su đỏ (`ĐỐT SỨC SỚM` & `NEGATIVE SPLIT`)**, cận Na ôm ngực tim đập + tạ `"NẶNG"` sát cổ chân, dải 3 bước `1. CHẬM → 2. THỞ ĐỀU → 3. BỨT PHÁ`, chạy đôi đón bình minh, `CU` Chú Tư cười rung vai và kết 2 lớp chiều sâu). **0 thẻ trắng bo góc.**
- **Đối chiếu 3 tập gần nhất (`EP07 Cinema`, `EP09 Cinema`, `EP10 Cinema`) & bản gốc `EP11`**: Đã xem trực tiếp `compare_vs_3recent.png` và `compare_old_vs_cinema.png` — cả 4 bản Cinema sở hữu thế giới, góc máy, ánh sáng và cách kể trực quan hoàn toàn khác biệt.
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**:
  - `0:07.6 – 0:11.0` (`sh03_lap1_na_sprint_track`) & `0:17.3 – 0:21.3` (`sh06_lap2_overtake_ws`): Cọc tiêu ven đường chạy lao vút ở tiền cảnh tôn tốc độ nước rút của Na vòng 1; sang vòng 2 trên chính hai làn cao su đỏ ấy, pin Na tụt đỏ `0%` cúi chống gối đúng lúc Chú Tư lướt êm ở làn ngoài vượt thẳng qua đích.
- **Giọng kể**: Tái sử dụng nguyên vẹn 4 bản thu Gemini `Sulafat` (`gemini-3.8-flash-tts`, `F0 std 3,42–4,18 st`, `atempo = 1,15x`) + 17 SFX đồng bộ.
- **Thời lượng thực**: `54,50 giây` (`1635 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `20,8 MB` / `21,853,750` bytes).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-11-chay-bo-nhanh-cham-cinema.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-11-chay-bo-nhanh-cham-cinema.srt`
  - Storyboard 16 cú máy & dự án HyperFrames: `tap-11-chay-bo-nhanh-cham-cinema/kich-ban.md`, `tap-11-chay-bo-nhanh-cham-cinema/hf-project/index.html`
  - Bằng chứng QA: `tap-11-chay-bo-nhanh-cham-cinema/qa/contact_sheet_2fps_01..03.png`, `motion_60f_30fps_sh03.png`, `expr_60f_30fps_sh15.png`, `compare_old_vs_cinema.png`, `compare_vs_3recent.png`, `mp4_audio.mp3`
- **Kết quả tự kiểm tra QA (11/11 tiêu chí)**: **ĐẠT**
  - Pre-check V1 bắt & sửa triệt để 4 lỗi (nâng thanh pin kèm nền tối đọc rõ thoát hẳn đầu nhân vật trên `sh01–sh06/sh12`, nâng biển `ĐÍCH` ở `sh01/sh08`, tách `"CẠN 0%!"` khỏi đường đồ thị `sh09`, nới rộng tạ `"NẶNG"` & tách tim `sh10`). Soi đủ 3 contact sheet 2 fps, 2 bảng 60 khung 30 fps (`sh03`, `sh15`), ảnh so sánh 3 tập gần nhất & bản gốc, và nghe trọn `54,50s` đường tiếng MP4 khớp 100% 32 dòng phụ đề.
- **Lỗi còn lại**: Không có.


## Tập 08 (Bản Đạo Diễn 2,5D — Cinema V2) — `tap-08-dau-giay-troi-mua-cinema`
- **Tên tập**: Trời mưa to, Na phá án trong 3 giây? *(Làm lại theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `tap-08-dau-giay-troi-mua.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Na (`03-Na.png`), Chú Tư (`05-Chu-Tu.png`), Tếu (`01-Teu.png`).
- **Cấu trúc hình ảnh mới**: Full-frame `1080 × 1920` (`stage_mode="full"`), **16 cú máy trinh thám hành lang mưa** (pan cửa sổ mưa → hộp bánh đỏ trống trên tủ, `CU` Na liếc soi sàn, `swingArms("di")` Chú Tư giày khô, `Low Shoe CU`, **`High Evidence POV`** dấu giày ướt vs khô, đếm ngược `3-2-1`, **`KHÔ CONG!` vs `ƯỚT SŨNG BÙN!`** kèm vòng nét đứt đỏ, **góc cao vết chân bùn `CỬA → BÁNH`**, đặc tả ô xanh ướt nhỏ giọt, 3 nhịp gãi sau gáy của Tếu, trả hộp bánh đỏ lên tủ, `CU` Na chống hông cười nửa miệng và kết trời hửng nắng). **0 thẻ trắng bo góc.**
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**: `0:31.1 – 0:34.1` (`sh11_door_trail_ws`) — góc cao trên mặt sàn gạch hành lang cho thấy trực tiếp chuỗi dấu giày bùn nâu nối từ thảm `CỬA` tới tận tủ `BÁNH`.
- **Thời lượng thực**: `52,03 giây` (`1561 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `14,7 MB` / `15,386,760` bytes).
- **Đường dẫn**: `videoDauRa/tap-08-dau-giay-troi-mua-cinema.mp4`, `videoDauRa/tap-08-dau-giay-troi-mua-cinema.srt`.
- **Kết quả tự kiểm tra QA (11/11 tiêu chí)**: **ĐẠT** (pre-check đã sửa `KHÔ CONG!`/`ƯỚT SŨNG BÙN!` cao thoát đầu, vẽ ô cong thật `sh12`, tách tủ bánh khỏi Tếu `sh16`; đã soi đủ 3 contact sheet 2 fps, 60 khung 30 fps `sh13`, ảnh so sánh và nghe trọn `52,03s` đường tiếng khớp 100% 31 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 06 (Bản Đạo Diễn 2,5D — Cinema V2) — `tap-06-muoi-lam-da-lanh-cinema`
- **Tên tập**: Rắc muối vào đá, lạnh sâu sau 2 phút? *(Làm lại theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `tap-06-muoi-lam-da-lanh.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Chú Tư (`05-Chu-Tu.png`), Tép (`04-Tep.png` — chạy `swingArms("chay")` sạch `farArm`).
- **Cấu trúc hình ảnh mới**: Full-frame `1080 × 1920` (`stage_mode="full"`), **15 cú máy sân hè giải khát + mặt cắt nhiệt độ xanh sâu** (macro rắc muối vào xô đá, đặc tả lon nước phủ sương xanh `"LẠNH!"`, Tép chạy `38°C!`, quầy gỗ 3 lớp Z-index rắc 2 thìa muối, phản ứng hoảng hốt, nhấc lon `SAU 2 PHÚT`, đặc tả `"LẠNH BUỐT!"`, **chuỗi cắt lớp nhiệt học nền xanh đậm `0°C` → muối phá đá → hút nhiệt quanh lon `"ẤM"` → nhiệt kế tụt `-2°C → -10°C`**, mẹo dã ngoại `ĐÁ + 2 THÌA MUỐI`, Tép uống sảng khoái và Chú Tư chống hông cười khà khà). **0 thẻ trắng bo góc.**
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**: `0:24.8 – 0:38.5` (`sh08`–`sh11`) — toàn khung sân nắng hè chuyển thẳng sang không gian nhiệt học xanh lạnh giúp nhìn thấy trực tiếp nhiệt kế hạ từ `0°C` xuống `-10°C` và các mũi tên hút nhiệt rời khỏi lon đỏ `"ẤM"` trước khi trở lại quầy nước.
- **Thời lượng thực**: `54,43 giây` (`1633 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `13,5 MB` / `14,132,563` bytes).
- **Đường dẫn**: `videoDauRa/tap-06-muoi-lam-da-lanh-cinema.mp4`, `videoDauRa/tap-06-muoi-lam-da-lanh-cinema.srt`.
- **Kết quả tự kiểm tra QA (11/11 tiêu chí)**: **ĐẠT** (pre-check đã chỉnh Tép sang trái `185` ở `sh04`, thêm pill xanh `"LẠNH BUỐT!"` ở `sh07`, căn lon nước sát bàn tay Tép ở `sh14`; đã soi đủ 3 contact sheet 2 fps, 60 khung 30 fps `sh03`, ảnh full-res `sh04/sh14`, ảnh so sánh `compare_old_vs_cinema.png` và nghe trọn `54,43s` đường tiếng khớp 100% 32 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 05 (Bản Đạo Diễn 2,5D — Cinema V2) — `tap-05-ben-franklin-cinema`
- **Tên tập**: Nhờ 1 việc nhỏ, người lạ tự quý bạn? *(Làm lại theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `tap-05-ben-franklin.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Tếu (`01-Teu.png` — gồm dáng `OTS` tiền cảnh 3 sợi tóc), Na (`03-Na.png`).
- **Cấu trúc hình ảnh mới**: Full-frame `1080 × 1920` (`stage_mode="full"`), **16 cú máy quán cà phê xanh sage học bài** (`OTS` ly trà sữa bị gạch `X`, macro bút đỏ, toàn cảnh `?` có lá cây tiền cảnh, bàn gỗ 3 lớp Z-index `quà bánh ↔ nhờ bút đỏ`, đặc tả tay nhờ bút & trao bút tim bay, trò chuyện bong bóng, **chân dung đóng khung Ben Franklin đeo kính treo trực tiếp trên tường**, ẩn dụ khiên `"ĐỀ PHÒNG"` vs bút đỏ `"GIÚP VIỆC NHỎ"`, `CU` Na cười, `ĐỪNG TẶNG QUÀ LỚN!` vs `10 GIÂY!`, trả bút cười đắc ý và kết 2 lớp chiều sâu). **0 thẻ trắng bo góc.**
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**: `0:00.0 – 0:03.2` (`sh01_milktea_reject_ots`) & `0:24.8 – 0:28.3` (`sh09_ben_franklin_cu`) — góc `OTS` qua vai Tếu tại bàn cà phê lộ rõ ly trà sữa bị từ chối bằng dấu `X`, rồi khung tranh Ben Franklin gắn thẳng lên tường quán sage giải mã tâm lý học trước khi cắt về hành động thật.
- **Thời lượng thực**: `54,00 giây` (`1620 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `11,4 MB` / `11,977,214` bytes).
- **Đường dẫn**: `videoDauRa/tap-05-ben-franklin-cinema.mp4`, `videoDauRa/tap-05-ben-franklin-cinema.srt`.
- **Kết quả tự kiểm tra QA (11/11 tiêu chí)**: **ĐẠT** (pre-check bắt & sửa sạch dấu `X` trên trán Na ở `sh01`, thêm nền tối pill rõ nét cho các nhãn trên tường xanh, thêm kính/tóc cho chân dung Ben Franklin `sh09`, kéo Tếu cân đối mép bàn `sh04/05`; đã soi đủ 3 contact sheet 2 fps, 60 khung 30 fps `sh15`, ảnh full-res `sh01/sh09`, ảnh so sánh `compare_old_vs_cinema.png` và nghe trọn `54,00s` đường tiếng khớp 100% 33 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 03 (Bản Đạo Diễn 2,5D — Cinema V2) — `tap-03-coc-thuy-tinh-cinema`
- **Tên tập**: Sao nước 100°C làm vỡ cốc dày (còn cốc mỏng lại không sao)? *(Làm lại theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `tap-03-coc-thuy-tinh.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Chú Tư (`05-Chu-Tu.png`), Cô Sáu (`06-Co-Sau.png`).
- **Cấu trúc hình ảnh mới**: Full-frame `1080 × 1920` (`stage_mode="full"`), **15 cú máy bếp trà nắng ấm + mặt cắt nhiệt học thành cốc** (macro rót nước sôi nứt `RẮC!`, đối chiếu cốc dày vỡ ↔ cốc mỏng nguyên vẹn `?`, Chú Tư chọn cốc dày, `CU` Cô Sáu chống hông nghi ngờ, ấm sôi `100°C!`, quầy gỗ 3 lớp Z-index rót 2 cốc, **chuỗi cắt lớp thành cốc nền xanh đậm `TRONG/NGOÀI` → `100°C/25°C` giãn nở lệch → xé nứt chính giữa → cốc mỏng `NÓNG ĐỀU`**, mẹo thả thìa inox ngập lòng cốc rồi rót, Chú Tư cười rung vai và cụng ly trà nóng). **0 thẻ trắng bo góc.**
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**: `0:24.8 – 0:38.6` (`sh09`–`sh12`) — chuyển sang cắt lớp nhiệt học thành cốc cho thấy trực quan mặt trong đỏ `100°C` giãn nở trước trong khi mặt ngoài xanh `25°C` còn lạnh cứng khiến cốc tự nứt toác, đối lập dải cam `"NÓNG ĐỀU"` của cốc mỏng.
- **Thời lượng thực**: `53,03 giây` (`1591 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `9,0 MB` / `9,431,797` bytes).
- **Đường dẫn**: `videoDauRa/tap-03-coc-thuy-tinh-cinema.mp4`, `videoDauRa/tap-03-coc-thuy-tinh-cinema.srt`.
- **Kết quả tự kiểm tra QA (11/11 tiêu chí)**: **ĐẠT** (pre-check đã chỉnh `sh06` tách ấm khỏi má Chú Tư và căn dòng nước vào cốc trái, thêm pill nâu cho `"NÓNG ĐỀU"` ở `sh12`, vẽ thìa inox ngập vào lòng cốc ở `sh13`; đã soi đủ 3 contact sheet 2 fps, 60 khung 30 fps `sh14`, ảnh full-res `sh06/sh13/sh15`, ảnh so sánh `compare_old_vs_cinema.png` và nghe trọn `53,03s` đường tiếng khớp 100% 31 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 04 (Bản Đạo Diễn 2,5D — Cinema V2) — `tap-04-cup-dien-cinema`
- **Tên tập**: Mất điện tối om, Kính phá án 3 giây? *(Làm lại theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `tap-04-cup-dien.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Kính (`02-Kinh.png`), Tếu (`01-Teu.png`), Na (`03-Na.png`), Tép (`04-Tep.png`).
- **Cấu trúc hình ảnh mới**: Full-frame `1080 × 1920` (`stage_mode="full"`), **16 cú máy trinh thám cúp điện đèn pin** (macro hộp tiền trống trong bóng tối, `OTS` Kính lia đèn pin qua đủ 3 nghi phạm, đèn pin rọi từng người ngáp/đọc sách/gấp sách/máy sấy, góc cao 3 chùm đèn thử thách, đếm ngược **`3-2-1`** khớp từng tiếng nói, `OTS` chỉ thẳng Tép, **đặc tả ổ cắm `MẤT ĐIỆN — 0V!` gạch chéo đỏ**, **bật đèn sáng bừng chuyển hẳn xanh đen sang vàng ấm**, lộ túi tiền vàng nét đứt đỏ sau lưng Tép, Tép gãi sau gáy đặt trả hộp tiền lên bàn và kết ấm 4 người). **0 thẻ trắng bo góc.**
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**: `0:35.4 – 0:38.7` (`sh13_lights_on_reveal`) — đúng tiếng gạt cầu dao, bóng tối xanh đen toàn phòng bừng sáng sang vàng ấm tức thì, giải phóng bằng chứng thị giác và dẫn thẳng vào túi tiền vàng ở `sh14`.
- **Thời lượng thực**: `47,90 giây` (`1437 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `14,5 MB` / `15,231,613` bytes).
- **Đường dẫn**: `videoDauRa/tap-04-cup-dien-cinema.mp4`, `videoDauRa/tap-04-cup-dien-cinema.srt`.
- **Kết quả tự kiểm tra QA (11/11 tiêu chí)**: **ĐẠT** (pre-check đã đẩy 3 nghi phạm sang phải ở `sh02` lộ đủ Tếu/Na/Tép, thu gọn bàn `290px` ở `sh13/sh16` không chạm chân, hạ hộp tiền gọn gàng khi Tép gãi gáy ở `sh15`; đã soi đủ 3 contact sheet 2 fps, 60 khung 30 fps `sh15`, ảnh full-res `sh02/sh13/sh16`, ảnh so sánh `compare_old_vs_cinema.png` và nghe trọn `47,90s` đường tiếng khớp 100% 32 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 02 (Bản Đạo Diễn 2,5D — Cinema V2) — `tap-02-dem-buoc-cinema`
- **Tên tập**: Sao Tép chạy 30 phút máy vẫn báo 0 bước? *(Làm lại theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `tap-02-dem-buoc.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Tép (`04-Tep.png` — chạy `swingArms("chay")` sạch `farArm`), Na (`03-Na.png`), cùng `Chú Tư` dạo nền công viên.
- **Cấu trúc hình ảnh mới**: Full-frame `1080 × 1920` (`stage_mode="full"`), **15 cú máy công viên nắng chiều 2,5D + macro đồng hồ thông minh** (tracking chạy có bụi cây tiền cảnh trượt parallax, đặc tả đồng hồ `0 BƯỚC`, hồi tưởng `30 PHÚT TRƯỚC`, Tép giật đồng hồ chạy mất, tracking chạy dài qua Chú Tư & ghế đá, dừng kiểm tra số `0`, nhảy lắc mạnh, `OTS` Na chỉ mặt kính, bóc nilon chéo sang phải, **tách đôi `MÀN HÌNH ĐEN` ↔ `SỐ 0 IN SẴN!`**, nhấn nút nguồn bật sáng xanh `0 SẴN SÀNG`, Tép gãi sau gáy cười trừ, và chạy kết bộ đếm nhảy trực tiếp `1 → 13 BƯỚC!`). **0 thẻ trắng bo góc.**
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**: `0:36.7 – 0:40.5` (`sh12_printed_zero_reveal`) — đặt tách đôi chiếc đồng hồ màn hình đen lì cạnh miếng nilon trong suốt mang số `0 IN SẴN`, giải thích trọn nghịch lý không cần khung thẻ chữ.
- **Thời lượng thực**: `54,23 giây` (`1627 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `17,0 MB` / `17,837,700` bytes).
- **Đường dẫn**: `videoDauRa/tap-02-dem-buoc-cinema.mp4`, `videoDauRa/tap-02-dem-buoc-cinema.srt`.
- **Kết quả tự kiểm tra QA (11/11 tiêu chí)**: **ĐẠT** (pre-check đã tách miếng dán khỏi màn hình `sh11/sh12`, dời giọt mồ hôi ra ngoài thái dương ở `sh14`; đã soi đủ 3 contact sheet 2 fps, 60 khung 30 fps `sh05`, ảnh full-res `sh12/sh14`, ảnh so sánh `compare_old_vs_cinema.png` và nghe trọn `54,23s` đường tiếng khớp 100% 31 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 01 (Bản Đạo Diễn 2,5D — Cinema V2) — `tap-01-noi-doi-cinema`
- **Tên tập**: Sao Kính nhìn 1 cái đã biết Tếu nói dối? *(Làm lại theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `tap-01-noi-doi.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Tếu (`01-Teu.png` — khóa **vệt kem vàng `p.bodyMark`** 100% sau khi ăn vụng & ở cảnh mở đầu hiện tại), Kính (`02-Kinh.png`).
- **Cấu trúc hình ảnh mới**: Full-frame `1080 × 1920` (`stage_mode="full"`), **15 cú máy phòng khách nắng sớm 3 lớp Z-index** (`OTS` mở đầu qua vai Kính cạnh đĩa trống, `CU` đẩy kính lóe sáng, hồi tưởng `5 PHÚT TRƯỚC` 3 lớp sau bàn gỗ đặt bánh → tưới chậu cây góc phải → ăn vụng khóa `bodyMark` + rơi giấy bánh, sốc đĩa trống, cười gượng, **`CU` Manh mối #1 mắt mở liếc ngang trước rồi đầu xoay theo**, bước tới nhìn chằm chằm, **`CU` Manh mối #2 mồ hôi**, đẩy kính chỉ thẳng ngực Tếu, **đặc tả vệt kem vàng + đặc tả mẩu giấy bánh**, 3 nhịp gãi sau gáy, bắt tay 1 lần rồi cả hai bước sang trái `"ĐI MUA BÁNH MỚI!"` tránh chậu cây). **0 thẻ trắng bo góc.**
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**: `0:08.9 – 0:11.0` (`sh04_kinh_water_plant`) & `0:50.5 – 0:54.8` (`sh15_handshake_walkout`) — góc cửa sổ nắng sớm bên phải tạo lý do Kính quay lưng tưới chậu cây để Tếu ăn vụng; cuối phim hai đứa rẽ hẳn sang trái rời khung nên không chạm chậu cây hậu cảnh.
- **Thời lượng thực**: `54,87 giây` (`1646 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `17,1 MB` / `17,903,148` bytes).
- **Đường dẫn**: `videoDauRa/tap-01-noi-doi-cinema.mp4`, `videoDauRa/tap-01-noi-doi-cinema.srt`.
- **Kết quả tự kiểm tra QA (11/11 tiêu chí)**: **ĐẠT** (pre-check đã đẩy chậu cây sang `965`, sửa hướng tay chỉ/bắt tay của Kính dưới `flipX` ở `sh11/sh15`, tách giọt mồ hôi ra ngoài thái dương ở `sh10`, nâng pill `"VẾT KEM VÀNG!"` lên `y=325` ở `sh12`; đã soi đủ 3 contact sheet 2 fps, 60 khung 30 fps `sh08`, ảnh full-res `sh10/sh11/sh12/sh15`, ảnh so sánh `compare_old_vs_cinema.png` và nghe trọn `54,87s` đường tiếng khớp 100% 36 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 12 — `tap-12-cua-kinh-sieu-thi`
- **Tên tập**: Sao cửa siêu thị tự mở mà Tếu lại đâm sầm?
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Tếu (`01-Teu.png`), Kính (`02-Kinh.png`), Na (`03-Na.png`), Chú Tư (`05-Chu-Tu.png`) — dựng trực tiếp qua `hanh-dong-v3.mjs` (`applyV3Gait` sạch `farArm`).
- **Bối cảnh 2,5D & Ngôn ngữ camera**: Mặt tiền siêu thị ban ngày tươi sáng với mái hiên xanh-vàng `"SIÊU THỊ"`, cửa kính trượt đôi có vệt phản chiếu, cảm biến hồng ngoại đỉnh khung cửa phát vùng quét hình nón xanh, góc cao top-down chiếu thẳng xuống thảm chào (`VÙNG QUÉT` vs `NGOÀI TẦM!`), xe đẩy siêu thị đỏ ở lớp tiền cảnh parallax, và sảnh tủ `"KEM MÁT"` trong nhà ở cú kết. **0 thẻ trắng bo góc.**
- **Đối chiếu 3 tập gần nhất (`EP09 Cinema`, `EP10 Cinema`, `EP11 Cinema`)**: Thay thế hoàn toàn bối cảnh phố chiều, mặt bàn ăn sáng và đường chạy ven hồ bằng mặt tiền siêu thị kính trượt hiện đại + góc nhìn top-down cảm biến.
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**: `0:31.5 – 0:36.2` (`sh08_side_glass_blindspot`) — góc cao top-down trực tiếp trên lối vào cho thấy hình tròn xanh `"VÙNG QUÉT"` nằm gọn giữa thảm chào, còn Tếu lao lệch hẳn sang vách kính cố định bên phải trong khung nét đứt đỏ `"NGOÀI TẦM!"`, tự giải thích lý do cửa không mở mà không cần chữ dài.
- **Giọng kể**: Gemini `Sulafat` (`gemini-3.1-flash-tts-preview`) 4 đoạn cảm xúc liền mạch (`F0 std 3,75–4,83 st`, `atempo = 1,14x`) + 11 SFX đồng bộ.
- **Thời lượng thực**: `52,03 giây` (`1561 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `15,3 MB` / `16,002,913` bytes).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-12-cua-kinh-sieu-thi.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-12-cua-kinh-sieu-thi.srt`
  - Storyboard 12 cú máy & dự án HyperFrames: `tap-12-cua-kinh-sieu-thi/kich-ban.md`, `tap-12-cua-kinh-sieu-thi/hf-project/index.html`
  - Bằng chứng QA: `tap-12-cua-kinh-sieu-thi/qa/contact_sheet_2fps_01..03.png`, `motion_60f_30fps_sh04.png`, `full_s05.png`, `full_s08.png`, `full_s11.png`, `full_s12.png`, `mp4_audio.mp3`
- **Kết quả tự kiểm tra QA (11/11 tiêu chí)**: **ĐẠT**
  - Pre-check sửa 3 lỗi (đẩy `"BỐP!"` lên trên trán Tếu ở `sh05`, nới khoảng cách giữa Tếu & Kính ở `sh11`, dời tủ `"KEM MÁT"` thoát tay Tếu ở `sh12`). Đã soi đủ 3 contact sheet 2 fps, 60 khung liên tiếp 30 fps (`motion_60f_30fps_sh04.png`), 4 ảnh full-res và nghe trọn `52,03s` đường tiếng MP4 khớp 100% 31 dòng phụ đề.
- **Lỗi còn lại**: Không có.


## Tập 13 — `tap-13-mua-chay-hay-di`
- **Tên tập**: Trời mưa không ô: Chạy nhanh hay đi bộ ít ướt hơn?
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Tép (`04-Tep.png` — chạy nước rút `swingArms("rut")`), Na (`03-Na.png` — đi bộ `swingArms("di")`), Cô Sáu (`06-Co-Sau.png` — OTS & trao khăn khô).
- **Bối cảnh 2,5D & Ngôn ngữ camera**: Đường phố mưa hoàng hôn 2,5D có ánh đèn đường vàng mờ, hạt mưa xiên toàn khung, cột đèn tiền cảnh trượt parallax tốc độ cao khi tracking Tép chạy, mái hiên sọc cam-kem ấm áp, góc qua vai OTS Cô Sáu nhìn vũng nước đọng dưới chân Na vs Tép khô ráo, và 2 sơ đồ vật lý cắt lớp (`MƯA TẠT TRƯỚC = BẰNG NHAU` và `CHẠY: 3 GIÂY` vs `ĐI BỘ: 12 GIÂY`). **0 thẻ trắng bo góc.**
- **Đối chiếu 3 tập gần nhất (`EP10 Cinema`, `EP11 Cinema`, `EP12`)**: Hoàn toàn khác biệt về không gian (đường phố mưa tối ấm thay vì bếp sáng, hồ bình minh hay siêu thị kính ban ngày) và cặp diễn viên chính (`Tép + Na + Cô Sáu`).
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**: `0:15.2 – 0:19.7` (`sh05_awning_compare_ots`) — đặt máy qua vai Cô Sáu dưới mái hiên sọc ấm nhìn ra: Na đứng nhỏ giọt tạo vũng nước xanh dưới chân (`NA ƯỚT SŨNG!`) đối lập ngay cạnh Tép đứng khô ráo (`TÉP KHÔ HƠN!`), kể trọn kết quả nghịch lý không cần lời thoại.
- **Giọng kể**: Gemini `Sulafat` (`gemini-3.1-flash-tts-preview`) 4 đoạn cảm xúc liền mạch (`F0 std 3,65–4,56 st`, `atempo = 1,15x`) + 11 SFX đồng bộ.
- **Thời lượng thực**: `52,43 giây` (`1573 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `18,8 MB` / `19,702,882` bytes).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-13-mua-chay-hay-di.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-13-mua-chay-hay-di.srt`
  - Storyboard 12 cú máy & dự án HyperFrames: `tap-13-mua-chay-hay-di/kich-ban.md`, `tap-13-mua-chay-hay-di/hf-project/index.html`
  - Bằng chứng QA: `tap-13-mua-chay-hay-di/qa/contact_sheet_2fps_01..03.png`, `motion_60f_30fps_sh03.png`, `full_s05.png`, `full_s07.png`, `full_s10.png`, `full_s12.png`, `mp4_audio.mp3`
- **Kết quả tự kiểm tra QA (11/11 tiêu chí)**: **ĐẠT ngay lượt render đầu tiên**
  - Pre-check `hyperframes check --json` đạt `0 error`, `6/6 contrast`; đã soi đủ 3 contact sheet 2 fps, 60 khung liên tiếp 30 fps (`motion_60f_30fps_sh03.png` xác nhận dáng chạy `swingArms("rut")` và cột đèn parallax mượt), 4 ảnh full-res và nghe trọn `52,43s` đường tiếng MP4 khớp 100% 30 dòng phụ đề.
- **Lỗi còn lại**: Không có.


## Tập 18 — `tap-18-mo-nap-lo-mut`
- **Tên tập**: Nắp lọ mứt kẹt cứng và cú xoay của Cô Sáu
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Tép (`04-Tep.png`), Tếu (`01-Teu.png`), Cô Sáu (`06-Co-Sau.png`).
- **Cách kể & Cấu trúc mới (9 cú máy — không khuôn 52s/12 cú)**: Mở thẳng bằng cảnh Tép gồng đỏ mặt vặn nắp lọ mứt dâu cạnh lát bánh mì nướng sắp nguội (không mở bằng câu hỏi) → Tếu xắn tay thử sức cũng thua → Cô Sáu úp phần nắp sắt vào bát nước ấm → bật *TÁCH!* → giải thích giãn nở nhiệt kim loại vs thủy tinh & cảnh báo an toàn tránh nước sôi gây sốc nhiệt → kết bằng cảnh Cô Sáu phết mứt ăn bánh ngon lành còn hai cậu nhìn tay run bần bật (không lời khuyên giáo điều, không câu hỏi tương tác).
- **Đối chiếu 3 tập gần nhất (`EP11 Cinema`, `EP12`, `EP13`)**: Khác hoàn toàn cả về cấu trúc kể chuyện (bỏ mở 2 câu hỏi + kết hỏi) lẫn không gian (quầy bếp gỗ sáng sớm có tia nắng xiên và mép tủ lạnh tiền cảnh trái).
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**: `0:10.9 – 0:16.4` (`sh03_cosau_warm_bowl`) — trên chính quầy bếp gỗ có bát nước ấm bốc hơi, Cô Sáu đặt úp phần nắp kim loại lọ mứt dâu vào bát nước mà không dán nhãn bật mí sớm, rồi sang `0:16.5` nắp bật *TÁCH!* tự kể trọn bước ngoặt.
- **Nguồn kiểm chứng**: Engineering ToolBox (*Linear Thermal Expansion Coefficients*) & American Chemical Society (*Why Hot Water Loosens a Stuck Jar Lid*), nêu rõ điều kiện dùng nước ấm vừa tay, tránh nước sôi đột ngột vào lọ lạnh.
- **Giọng kể**: Gemini `Sulafat` 4 đoạn cảm xúc liền mạch (`F0 std 3,37–4,34 st`, `atempo = 1,15x`) + 9 SFX.
- **Thời lượng thực**: `47,77 giây` (`1433 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `11,8 MB` / `12,407,608` bytes).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-18-mo-nap-lo-mut.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-18-mo-nap-lo-mut.srt`
  - Kịch bản & phản biện: `tap-18-mo-nap-lo-mut/kich-ban.md`
  - Bằng chứng QA: `tap-18-mo-nap-lo-mut/qa/contact_sheet_2fps_01..03.png`, `motion_60f_30fps_sh01.png`, `full_s03.png`, `full_s04.png`, `full_s05.png`, `full_s09.png`, `mp4_audio.mp3`
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (pre-check `hyperframes check --json` đạt `0 error`, `5/5 contrast`; đã soi đủ 3 contact sheet 2 fps, 60 khung 30 fps `sh01`, 4 ảnh full-res và nghe trọn `47,77s` đường tiếng khớp 100% 23 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 19 — `tap-19-quyen-sach-bi-mat`
- **Tên tập**: Ai đã đọc trộm cuốn sổ của Chú Tư?
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Chú Tư (`05-Chu-Tu.png`), Na (`03-Na.png` — `applyV3Gait`), Tếu (`01-Teu.png`), Kính (`02-Kinh.png` — khóa mảnh lá phong đỏ qua `p.bodyMark`).
- **Cách kể & Cấu trúc mới (10 cú máy trinh thám gài manh mối sớm — 67,5s)**: Không mở bằng câu hỏi, không giảng khoa học, không lời khuyên hay câu hỏi cuối. Gài ngay góc lá phong đỏ kẹp trong cuốn sổ công thức nấu phở bị đặt ngược từ giây 1 và khóa mảnh lá phong đỏ trên áo Kính từ cú 2 (`p.bodyMark`) để khán giả tinh mắt tự đoán trước khi Na chỉ ra ở cú 6. Kết ấm áp khi Chú Tư bật cười mở rộng trang `"PHỞ | BÍ QUYẾT"` chia sẻ cùng Kính.
- **Đối chiếu 3 tập gần nhất (`EP12`, `EP13`, `tap-18`)**: Khác hoàn toàn về thể loại (trinh thám suy luận thay vì giải thích vật lý/bếp núc) và không gian (phòng trà gỗ cổ điển có cửa ban công mùa thu lá phong rơi và rèm sáo trúc tiền cảnh phải).
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**: `0:09.4 – 0:16.6` (`sh02_two_suspects_ws`) & `0:35.4 – 0:43.4` (`sh06_sleeve_leaf_ecu`) — ngay trong phòng trà có cửa ban công thu bên trái, Tếu đứng sát bàn cầm nước cam sạch bong trong khi trên áo xanh của Kính đã lộ sẵn mảnh lá phong đỏ khớp y hệt chiếc lá kẹp trong sổ mà không cần nhãn chữ bật mí sớm.
- **Giọng kể**: Gemini `Sulafat` 4 đoạn cảm xúc liền mạch (`F0 std 3,15–4,14 st`, `atempo = 1,15x`) + 10 SFX.
- **Thời lượng thực**: `67,50 giây` (`2025 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `19,9 MB` / `20,894,246` bytes).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-19-quyen-sach-bi-mat.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-19-quyen-sach-bi-mat.srt`
  - Kịch bản & phản biện: `tap-19-quyen-sach-bi-mat/kich-ban.md`
  - Bằng chứng QA: `tap-19-quyen-sach-bi-mat/qa/contact_sheet_2fps_01..04.png`, `motion_60f_30fps_sh05.png`, `full_s02.png`, `full_s06.png`, `full_s09.png`, `full_s10.png`, `mp4_audio.mp3`
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (pre-check `hyperframes check --json` đạt `0 error`, `5/5 contrast`; đã soi đủ 4 contact sheet 2 fps, 60 khung 30 fps `sh05` dáng đi Na sạch `farArm`, 4 ảnh full-res và nghe trọn `67,50s` đường tiếng khớp 100% 28 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 20 — `tap-20-hang-cho-sieu-thi`
- **Tên tập**: Sao hàng bên cạnh lúc nào cũng đi nhanh hơn?
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Tếu (`01-Teu.png` — chạy đổi hàng `applyV3Gait`), Na (`03-Na.png`), cùng Tép, Kính, Chú Tư làm khách xếp hàng.
- **Cách kể & Cấu trúc mới (13 cú máy, 80,3s — phá khuôn 52s/12 cú)**: Mở bằng tiếng *Bíp!* máy quét và sự sốt ruột vội về xem bóng đá của Tếu → hai cách xử lý trái ngược (Tếu nhảy hàng 3 lần qua 3 biến cố nâng cấp: phiếu giảm giá → hết giấy in hóa đơn → xe hàng chất núi; Na giữ nguyên hàng 1) → giải thích xác suất `1/3` vs `2/3` kèm điều kiện áp dụng và thiên kiến quan sát → kết bằng cảnh Na xách hai túi đồ vẫy tay chào từ lối ra còn Tếu thở dài ôm giỏ (không lời khuyên giáo điều, không câu hỏi cuối).
- **Đối chiếu 3 tập gần nhất (`EP13`, `tap-18`, `tap-19`)**: Khác hoàn toàn về cấu trúc (hài tăng tiến 3 lần đổi hàng, thời lượng dài tự nhiên 80,3s) và không gian (góc cao nhìn xuống 3 làn thu ngân siêu thị xanh–vàng–hồng đánh số `1-2-3`).
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**: `0:13.0 – 0:28.1` (`sh03–sh04`) & `1:04.6 – 1:14.8` (`sh11–sh12`) — trên chính sơ đồ 3 làn thu ngân `1-2-3`, khán giả thấy trực tiếp Na đứng yên làn 1 dần tiến lên chữ `"XONG!"`, trong khi Tếu liên tục chạy ngang tụt về cuối làn mới và kẹt sau xe hàng chất núi.
- **Nguồn kiểm chứng**: Redelmeier & Tibshirani (1999), *"Why cars in the next lane seem to go faster"*, *Nature* 401, 35 — nêu rõ điều kiện 3 hàng dài và chạy ngẫu nhiên ngang nhau.
- **Giọng kể**: Gemini `Sulafat` (`gemini-3.8-flash-tts`) đồng nhất 4 đoạn cảm xúc (`F0 std 3,22–4,06 st`, `atempo = 1,15x`) + 13 SFX.
- **Thời lượng thực**: `80,33 giây` (`2410 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `18,5 MB` / `19,449,353` bytes).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-20-hang-cho-sieu-thi.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-20-hang-cho-sieu-thi.srt`
  - Kịch bản & phản biện: `tap-20-hang-cho-sieu-thi/kich-ban.md`
  - Bằng chứng QA: `tap-20-hang-cho-sieu-thi/qa/contact_sheet_2fps_01..05.png`, `motion_60f_30fps_sh02.png`, `full_s07.png`, `full_s10.png`, `full_s11.png`, `full_s13.png`, `mp4_audio.mp3`
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (pre-check sửa sạch 2 tiểu tiết: đổi nhãn 2 ô đỏ ở `sh07` thành `1/3 + 1/3` kèm gạch `"CỘNG LẠI = 2/3!"` sáng rõ và đẩy nhãn `"XONG!"` thoát ngực Na lên quầy `1`; đã soi đủ 5 contact sheet 2 fps, 60 khung 30 fps `sh02`, 4 ảnh full-res và nghe trọn `80,33s` đường tiếng khớp 100% 33 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 21 — `tap-21-tieng-vang-phong-trong`
- **Tên tập**: Phòng mới dọn đồ, sao nói một câu mà vang ầm ĩ?
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Tếu (`01-Teu.png`), Tép (`04-Tep.png` — `applyV3Gait`), Kính (`02-Kinh.png` — `applyV3Gait`).
- **Cách kể & Cấu trúc mới (10 cú máy, 65,4s)**: Mở thẳng bằng tiếng *"A-lô! Tép ơi!"* dội vòng trong căn phòng bê tông trống lạnh khiến Tếu giật mình ngó tìm quanh thùng các-tông (không mở bằng câu hỏi) → Tép & Kính khiêng thảm cuộn tròn và rèm cửa bước vào → giải mã phản xạ sóng âm trên tường cứng phẳng vs hấp thụ âm trên vật liệu mềm xốp → căn phòng biến đổi trực tiếp thành không gian ấm áp → Tếu thử hét *"A-lô!"* lần nữa nhưng im ru, tẽn tò gãi đầu trong tiếng cười của hai bạn (không lời khuyên giáo điều, không câu hỏi cuối).
- **Đối chiếu 3 tập gần nhất (`tap-18`, `tap-19`, `tap-20`)**: Khác hoàn toàn về cách kể (hiểu lầm hài + biến đổi trực tiếp chính bối cảnh phòng từ lạnh trống sang ấm êm) và không gian (phòng trọ bê tông xám lạnh chuyển sang phòng khách vàng ấm có rèm đỏ, thảm dày, ghế sofa xanh).
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**: `0:00.0 – 0:07.6` (`sh01_alo_echo_hook`) ↔ `0:33.3 – 0:40.1` (`sh06_rug_curtain_setup`) — chính sự biến đổi của căn phòng từ trống trơn toàn tường bê tông vang vòng sóng âm sang có thảm dày, rèm cửa và ghế nệm trực tiếp giải thích vì sao tiếng vang tắt hẳn.
- **Nguồn kiểm chứng**: Engineering ToolBox (*Absorption Coefficients of Common Building Materials*) & ISO 3382 (*Reverberation time*) — nêu rõ điều kiện phòng kín nhiều bề mặt cứng phẳng.
- **Giọng kể**: Gemini `Sulafat` 4 đoạn cảm xúc liền mạch (`F0 std 2,81–4,47 st`, `atempo = 1,15x`) + 10 SFX.
- **Thời lượng thực**: `65,43 giây` (`1963 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `19,2 MB` / `20,086,014` bytes).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-21-tieng-vang-phong-trong.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-21-tieng-vang-phong-trong.srt`
  - Kịch bản & phản biện: `tap-21-tieng-vang-phong-trong/kich-ban.md`
  - Bằng chứng QA: `tap-21-tieng-vang-phong-trong/qa/contact_sheet_2fps_01..04.png`, `motion_60f_30fps_sh03.png`, `full_s01.png`, `full_s04.png`, `full_s07.png`, `full_s10.png`, `mp4_audio.mp3`
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (pre-check `hyperframes check --json` đạt `0 error`, `5/5 contrast`; đã soi đủ 4 contact sheet 2 fps, 60 khung 30 fps `sh03`, 4 ảnh full-res và nghe trọn `65,43s` đường tiếng khớp 100% 25 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 22 — `tap-22-cua-so-xe-buyt`
- **Tên tập**: Ngồi trên xe buýt dừng đèn đỏ, sao Tếu tưởng xe mình đang trôi lùi?
- **Diễn viên gốc (`hanh-dong-v3.mjs`)**: Tếu (`01-Teu.png`), Kính (`02-Kinh.png`), Chú Tư (`05-Chu-Tu.png`).
- **Cách kể & Cấu trúc mới (11 cú máy, 65,5s)**: Mở thẳng bằng tiếng hét *"Á! Kính ơi, xe mình đang trôi lùi kìa!"* của Tếu khi bám chặt ghế xe buýt đang dừng đèn đỏ (không mở bằng câu hỏi) → Chú Tư hàng ghế trước vẫn thản nhiên nhấp ngụm nước, tay nắm treo đứng im → POV cửa sổ thấy thân xe buýt đỏ trượt sát kính → Kính chỉ sang cột đèn đỏ & vạch dừng đứng im → giải mã ảo giác tự chuyển động (Vection: mắt thấy trôi vs tai trong đứng yên) → xe đỏ đi khuất lộ vỉa hè đứng yên, Tếu đỏ mặt vờ giơ tay vươn vai tập thể dục trong tiếng cười của Kính và Chú Tư (không lời khuyên giáo điều, không câu hỏi cuối).
- **Đối chiếu 3 tập gần nhất (`tap-19`, `tap-20`, `tap-21`)**: Khác hoàn toàn về cách kể (ảo giác thị giác đời thường kết bằng cú chống chế hài hước) và không gian (nội thất xe buýt màu xanh–kem có tay nắm vàng đứng yên, khung cửa sổ rộng thấy xe buýt đỏ trượt qua và vỉa hè ngoài trời).
- **Mốc thời gian nơi bối cảnh trực tiếp giúp kể chuyện**: `0:07.1 – 0:20.5` (`sh02–sh03`) & `0:46.4 – 0:53.4` (`sh09_red_bus_leaves`) — ngay trong khung cửa sổ xe buýt, 3 tay nắm treo đứng im phăng phắc trong khi thân xe buýt đỏ trượt kín mặt kính, rồi khi xe đỏ chạy khuất hẳn lộ ra cột đèn đỏ và cây xanh đứng yên chứng minh xe chưa hề nhúc nhích.
- **Nguồn kiểm chứng**: Dichgans & Brandt (1978), *Visual-vestibular interaction*; Palmisano et al. (2015), *Future challenges for vection research*, *Frontiers in Psychology* — nêu rõ điều kiện vật lớn chiếm gần trọn trường nhìn di chuyển chậm.
- **Giọng kể**: Gemini `Sulafat` 4 đoạn cảm xúc liền mạch (`F0 std 3,00–4,52 st`, `atempo = 1,15x`) + 11 SFX.
- **Thời lượng thực**: `65,53 giây` (`1966 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `12,4 MB` / `13,001,985` bytes).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-22-cua-so-xe-buyt.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-22-cua-so-xe-buyt.srt`
  - Kịch bản & phản biện: `tap-22-cua-so-xe-buyt/kich-ban.md`
  - Bằng chứng QA: `tap-22-cua-so-xe-buyt/qa/contact_sheet_2fps_01..04.png`, `motion_60f_30fps_sh01.png`, `full_s03.png`, `full_s05.png`, `full_s07.png`, `full_s11.png`, `mp4_audio.mp3`
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (pre-check `hyperframes check --json` đạt `0 error`, `5/5 contrast`; đã soi đủ 4 contact sheet 2 fps, 60 khung 30 fps `sh01`, 4 ảnh full-res và nghe trọn `65,53s` đường tiếng khớp 100% 30 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 23 — `tap-23-soi-giay-tuoi-cay`
- **Tên tập**: Dải giấy ăn tự tưới cây của Chú Tư
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Na (`03-Na.png` — quay đầu mượt `faceSide`, chỉ ngón trỏ `point`, đi bộ đeo ba-lô `applyV3Gait` + `faceSide`), Chú Tư (`05-Chu-Tu.png` — áp dụng bản chỉnh chuẩn `chuTuFace`/`chuTuHair` quay mượt `-68° → +52°` và `-56° → -12°`, hai tay có ngón `hold`/`pinch` tương tác cốc nước, giấy ăn, tách trà).
- **Cách kể & Cấu trúc mới (9 cú máy, 59,2s — áp dụng trọn bộ góc nghiêng & cận bàn tay mới)**: Mở thẳng bằng cảnh Na lo lắng bên chậu húng quế nhỏ trước chuyến đi chơi 3 ngày (không mở bằng 2 câu hỏi) → Chú Tư quay đầu, kê viên gạch đỏ và đặt cốc nước cao hơn chậu → cận bàn tay (`camera()` + `frameHands()`) kẹp và xoắn giấy ăn thành dải dây → đặc tả tay giữ cốc và nhúng đầu giấy chạm nước rồi gác sang chậu → Na nhíu mày chỉ ngón trỏ nghi ngờ → đặc tả tĩnh (không nhãn bật mí) vệt nước xanh lam tự bò ngược qua miệng cốc nhỏ giọt xuống đất → kính lúp cắt lớp `MAO DẪN` gắn thẳng trên dải giấy kèm vạch chênh cao độ → nắng chiều 3 ngày sau Na về thấy cốc vơi một nửa và cây bật chồi non → kết ấm áp Chú Tư nhấp trà cười rung vai (không lời khuyên giáo điều, không câu hỏi tương tác).
- **Đối chiếu 3 tập gần nhất (`tap-20`, `tap-21`, `tap-22`)**: Đổi hoàn toàn dàn nhân vật chính (rời khỏi Tếu sang cặp mới **Na + Chú Tư**), đổi hẳn bối cảnh sang **sân hiên vườn cây ngoài trời nắng sớm → nắng chiều** (khác siêu thị, phòng trọ kín và xe buýt), và lần đầu áp dụng đầy đủ thư viện `lib_ep_v3/goc-nghieng-tay.mjs` cho góc quay đầu `-90°..+90°` + camera đặc tả bàn tay có ngón.
- **Mốc thời gian nơi bối cảnh & bàn tay trực tiếp giúp kể chuyện**: `0:13.8 – 0:23.4` (`sh03–sh04`, Chú Tư xoắn giấy ăn rồi giữ cốc đặt dải giấy chạm nước và đất) và `0:29.2 – 0:34.3` (`sh06_water_climbs_ecu`, không chữ bật mí — vệt nước xanh tự bò ngược qua miệng cốc trên viên gạch rồi nhỏ giọt làm sẫm đất chậu cây trong khi Na tròn mắt phía sau).
- **Nguồn kiểm chứng**: USGS Water Science School (*Capillary Action and Water*) & University Extension/RHS (*Wick Watering for Potted Plants*) — nêu rõ điều kiện đặt cốc nước cao hơn chậu và dùng giấy/vải thấm hút.
- **Giọng kể**: Gemini `Sulafat` 4 đoạn cảm xúc liền mạch (`F0 std 3,45–3,86 st`, `span 8,69–10,04 st`, `atempo = 1,15x`) + 9 SFX.
- **Thời lượng thực**: `59,17 giây` (`1775 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `27,0 MB` / `28,349,964` bytes).
- **Đường dẫn**:
  - Video đầu ra (`videoDauRa`): `videoDauRa/tap-23-soi-giay-tuoi-cay.mp4`
  - Phụ đề SRT đầu ra (`videoDauRa`): `videoDauRa/tap-23-soi-giay-tuoi-cay.srt`
  - Kịch bản, phản biện & storyboard: `tap-23-soi-giay-tuoi-cay/kich-ban.md`
  - Bằng chứng QA: `tap-23-soi-giay-tuoi-cay/qa/contact_sheet_2fps_01..04.png`, `turn_60f_30fps_sh02.png`, `hands_60f_30fps_sh04.png`, `full_s02_chutu_turn.png`, `full_s04_wick_contact.png`, `full_s05_na_point.png`, `full_s07_capillary.png`, `full_s09_end.png`, `mp4_audio.mp3`
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT**
  - Pre-check `hyperframes check --json` đạt `0 error`, `4/4 contrast`; soi lưới 9 cú máy tự bắt và sửa sạch 4 tiểu tiết (`sh05` nâng ngón trỏ Na thoát tán lá, `sh07` thêm nhãn trắng viền đậm cho `MAO DẪN`, `sh08` đẩy ba-lô lộ rõ sau vai Na, `sh09` đảo hướng quay đầu Na về phía Chú Tư và tách tách trà khỏi chậu cây) trước khi render MP4. Đã soi đủ 4 contact sheet 2 fps, 2 bảng 60 khung 30 fps (`turn_60f_30fps_sh02.png` xác nhận quay đầu Chú Tư chuẩn tóc mai–chân mày–ria mép–miệng; `hands_60f_30fps_sh04.png` xác nhận tay `hold`/`pinch` tiếp xúc chặt cốc và giấy), 5 ảnh full-res `1080 × 1920` và nghe trọn `59,17s` đường tiếng MP4 khớp 100% 28 dòng phụ đề.
- **Lỗi còn lại**: Không có.


## Tập 18 (Bản Nâng Cấp Góc Nghiêng & Cận Bàn Tay — V2) — `tap-18-mo-nap-lo-mut-v2`
- **Tên tập**: Nắp lọ mứt kẹt cứng và cú xoay của Cô Sáu *(Giữ nguyên bản gốc `tap-18-mo-nap-lo-mut.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Tép (`04-Tep.png`), Tếu (`01-Teu.png`), Cô Sáu (`06-Co-Sau.png` — tích hợp thẳng cảnh mẫu chuẩn `shots[18]` cho cú úp nắp vào bát nước ấm & xoay bật *TÁCH!*).
- **Thời lượng thực**: `47,77 giây` (`1433 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `20,2 MB`).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-18-mo-nap-lo-mut-v2.mp4`
  - Phụ đề: `videoDauRa/tap-18-mo-nap-lo-mut-v2.srt`
  - Bằng chứng QA: `tap-18-mo-nap-lo-mut/qa_v2/` (`contact_sheet_2fps_01..03.png`, `hands_60f_30fps_sh04.png`, `full_s01/s03/s04/s05_v4/s06_v3/s07/s08_v3/s09.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (tự bắt & sửa sạch đường dẫn font `BeVietnamPro-ExtraBold.ttf` xóa hết `□` tiếng Việt, nới rộng khung nhãn `NẮP KIM LOẠI GIÃN NHANH` ở `sh05`, giãn khoảng cách Tép–Tếu ở `sh08`; nghe trọn `47,77s` khớp 100% 23 phụ đề; 60 khung 30 fps `sh04` mượt tay `cap`/`hold`).
- **Lỗi còn lại**: Không có.


## Tập 20 (Bản Nâng Cấp Góc Nghiêng & Cận Bàn Tay — V2) — `tap-20-hang-cho-sieu-thi-v2`
- **Tên tập**: Sao hàng bên cạnh lúc nào cũng đi nhanh hơn? *(Giữ nguyên bản gốc `tap-20-hang-cho-sieu-thi.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Tếu (`01-Teu.png`), Na (`03-Na.png`), Tép (`04-Tep.png`), Kính (`02-Kinh.png`), Chú Tư (`05-Chu-Tu.png` — tích hợp thẳng cảnh mẫu chuẩn `shots[20]` khi rút phiếu giảm giá `10%` lộ `15%`).
- **Thời lượng thực**: `80,33 giây` (`2410 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `18,7 MB`).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-20-hang-cho-sieu-thi-v2.mp4`
  - Phụ đề: `videoDauRa/tap-20-hang-cho-sieu-thi-v2.srt`
  - Bằng chứng QA: `tap-20-hang-cho-sieu-thi/qa_v2/` (`contact_sheet_2fps_01..05.png`, `hands_60f_30fps_sh03.png`, `full_s01/s03/s07/s10/s13.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (font tiếng Việt sắc nét 100%, 0 ký tự `□`; `hands_60f_30fps_sh03.png` xác nhận Chú Tư đúng quy tắc tóc mai/ria mép/chân mày và ngón `pinch`/`hold` rút phiếu mượt; nghe trọn `80,33s` khớp 100% 33 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 19 (Bản Nâng Cấp Góc Nghiêng & Cận Bàn Tay — V2) — `tap-19-quyen-sach-bi-mat-v2`
- **Tên tập**: Ai đã đọc trộm cuốn sổ của Chú Tư? *(Giữ nguyên bản gốc `tap-19-quyen-sach-bi-mat.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Chú Tư (`05-Chu-Tu.png` — đúng chuẩn tóc mai/chân mày/ria mép/miệng), Na (`03-Na.png`), Tếu (`01-Teu.png`), Kính (`02-Kinh.png` — mảnh lá phong đỏ cố định trên áo qua `p.bodyMark`, tích hợp cảnh mẫu `shots[19]` lật trang sách).
- **Thời lượng thực**: `67,50 giây` (`2025 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `26,5 MB` / `27,837,143` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-19-quyen-sach-bi-mat-v2.mp4`
  - Phụ đề: `videoDauRa/tap-19-quyen-sach-bi-mat-v2.srt`
  - Bằng chứng QA: `tap-19-quyen-sach-bi-mat/qa_v2/` (`contact_sheet_2fps_01..04.png`, `hands_60f_30fps_sh09.png`, `full_s01/s02/s05_v3/s08_v3/s09/s10_v2.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (tự bắt & sửa sạch đường dẫn font `BeVietnamPro-ExtraBold.ttf` xóa hết `□` tiếng Việt ở `PHỞ`/`BÍ QUYẾT`/`NƯỚC DÙNG`, nới khoảng cách `sh02`/`sh05`/`sh10`, nâng bóng suy nghĩ bát phở ở `sh08` thoát hẳn 3 sợi tóc Kính; `hands_60f_30fps_sh09.png` mượt lật sách; nghe trọn `67,50s` khớp 100% 28 phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 22 (Bản Nâng Cấp Góc Nghiêng & Cận Bàn Tay — V2) — `tap-22-cua-so-xe-buyt-v2`
- **Tên tập**: Ngồi trên xe buýt dừng đèn đỏ, sao Tếu tưởng xe mình đang trôi lùi? *(Giữ nguyên bản gốc `tap-22-cua-so-xe-buyt.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Tếu (`01-Teu.png`), Kính (`02-Kinh.png` — tích hợp thẳng cảnh mẫu chuẩn `shots[22]` đẩy gọng kính & chỉ tay ra cửa sổ), Chú Tư (`05-Chu-Tu.png` — đúng chuẩn tóc mai/chân mày/ria mép/miệng khi cầm ly nước).
- **Thời lượng thực**: `65,53 giây` (`1966 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `12,5 MB` / `13,139,362` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-22-cua-so-xe-buyt-v2.mp4`
  - Phụ đề: `videoDauRa/tap-22-cua-so-xe-buyt-v2.srt`
  - Bằng chứng QA: `tap-22-cua-so-xe-buyt/qa_v2/` (`contact_sheet_2fps_01..04.png`, `hands_60f_30fps_sh04.png`, `full_s01/s02/s04/s10/s11.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (font tiếng Việt sắc nét 100%, 0 ký tự `□`; `hands_60f_30fps_sh04.png` xác nhận ngón tay Kính đẩy gọng kính và chỉ tay mượt; 3 nhân vật ngồi gọn tách biệt trên 3 ghế xanh; nghe trọn `65,53s` khớp 100% 30 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 21 (Bản Nâng Cấp Góc Nghiêng & Cận Bàn Tay — V2) — `tap-21-tieng-vang-phong-trong-v2`
- **Tên tập**: Phòng mới dọn đồ, sao nói một câu mà vang ầm ĩ? *(Giữ nguyên bản gốc `tap-21-tieng-vang-phong-trong.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Tếu (`01-Teu.png`), Tép (`04-Tep.png` — tích hợp thẳng cảnh mẫu chuẩn `shots[21]` ấn và trải cuộn thảm đỏ), Kính (`02-Kinh.png`).
- **Thời lượng thực**: `65,43 giây` (`1963 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `18,6 MB` / `19,541,349` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-21-tieng-vang-phong-trong-v2.mp4`
  - Phụ đề: `videoDauRa/tap-21-tieng-vang-phong-trong-v2.srt`
  - Bằng chứng QA: `tap-21-tieng-vang-phong-trong/qa_v2/` (`contact_sheet_2fps_01..04.png`, `hands_60f_30fps_sh06.png`, `full_s01/s03_v2/s06/s09_v2/s10.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (tự bắt & sửa sạch 2 lỗi hình ảnh sau lần render đầu: nới khoảng cách Tép–Kính lên `285px` kèm kéo dài cuộn thảm ở `sh03_tep_kinh_enter` và dời nhãn `A-LÔ!` lên hẳn trên đỉnh đầu Tếu ở `sh09_teu_test_alo_cu`; `hands_60f_30fps_sh06.png` mượt trải thảm; nghe trọn `65,43s` khớp 100% 25 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 12 (Bản Nâng Cấp Góc Nghiêng & Cận Bàn Tay — V2) — `tap-12-cua-kinh-sieu-thi-v2`
- **Tên tập**: Cửa siêu thị mở toang, sao Tếu vẫn đâm sầm vào kính? *(Giữ nguyên bản gốc `tap-12-cua-kinh-sieu-thi.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Tếu (`01-Teu.png` — quay nghiêng chạy đâm kính, xoa trán, cầm kem dâu bằng tay có ngón), Na (`03-Na.png`), Kính (`02-Kinh.png` — chỉ ngón trỏ và dò đường cùng Tếu).
- **Thời lượng thực**: `45,10 giây` (`1353 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `10,4 MB` / `10,923,629` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-12-cua-kinh-sieu-thi-v2.mp4`
  - Phụ đề: `videoDauRa/tap-12-cua-kinh-sieu-thi-v2.srt`
  - Bằng chứng QA: `tap-12-cua-kinh-sieu-thi-v2/qa_v2/` (`contact_sheet_2fps_01..03.png`, `hands_60f_30fps_sh07.png`, `full_s01/s02/s05/s06_v2/s07_v2/s08_v2.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (tự bắt & sửa sạch 2 lỗi hình ảnh sau lần render đầu: thêm nền pill xanh/đỏ rõ nét cho `LỐI VÀO` và `KÍNH CỐ ĐỊNH` ở `sh06_fixed_glass_reveal`, đổi vai `jt.a ↔ jt.b` gỡ sạch thế tay chữ X khi cầm kem dâu & dò đường ở `sh07`/`sh08`; nghe trọn `45,10s` khớp 100% 18 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 13 (Bản Nâng Cấp Góc Nghiêng & Cận Bàn Tay — V2) — `tap-13-mua-chay-hay-di-v2`
- **Tên tập**: Trời mưa: chạy hay đi bộ ướt hơn? *(Giữ nguyên bản gốc `tap-13-mua-chay-hay-di.mp4`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Tép (`04-Tep.png` — chạy `swingArms("chay")`, lau mặt 1 lần), Cô Sáu (`06-Co-Sau.png` — đưa khăn bằng tay có ngón), Na (`03-Na.png` — đi bộ nhỏ giọt vào vũng nước, vắt khăn 2 lần).
- **Thời lượng thực**: `45,13 giây` (`1354 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `8,2 MB` / `8,616,796` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-13-mua-chay-hay-di-v2.mp4`
  - Phụ đề: `videoDauRa/tap-13-mua-chay-hay-di-v2.srt`
  - Bằng chứng QA: `tap-13-mua-chay-hay-di-v2/qa_v2/` (`contact_sheet_2fps_01..03.png`, `hands_60f_30fps_sh09.png`, `full_s01/s02/s04/s06/s09_v2.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (3 biểu đồ trực quan `1 GIÂY`, `CẢ ĐƯỜNG`, `TRÊN VAI` sắc nét 0 lỗi font `□`; tự bắt & sửa sạch lỗi đan chéo vai `jn.a ↔ jn.b` ở `sh09_na_wrings_towel_end` để 2 tay Na ôm gọn 2 đầu khăn vàng vắt nước; nghe trọn `45,13s` khớp 100% 18 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 14 (Bản Mới Góc Nghiêng & Cận Bàn Tay) — `tap-14-ong-hut-nuoc`
- **Tên tập**: Sao Tếu hút đỏ cả tai mà nước mía vẫn nằm im?
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Tếu (`01-Teu.png`), Cô Sáu (`06-Co-Sau.png` — camera cận `frameHands()` giữ chặt ly nước mía `hold` và bịt khít lỗ kim bằng ngón trỏ `point` cho nước vọt thẳng lên).
- **Thời lượng thực**: `54,90 giây` (`1647 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `9,0 MB` / `9,466,694` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-14-ong-hut-nuoc.mp4`
  - Phụ đề: `videoDauRa/tap-14-ong-hut-nuoc.srt`
  - Bằng chứng QA: `tap-14-ong-hut-nuoc/qa_v2/` (`contact_sheet_2fps_01..04.png`, `hands_60f_30fps_sh03_clean.png`, `full_s01_v2/s02/s03_v2/s04_v2/s09.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (sửa `d.restore() → d.g.restore()`; tự bắt & sửa sạch 2 tiểu tiết sau lần render đầu: dời nhãn `RỘT... RỘT!` lên hẳn trên đỉnh đầu Tếu ở `sh01`, dịch tay giữ ly `holdCup` ôm sát thân ly ở `sh03`/`sh04`; dải 60 khung 30fps `sh03` xác nhận thao tác ngón bịt lỗ mượt; 3 biểu đồ áp suất khí quyển sắc nét; nghe trọn `54,90s` khớp 100% 23 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 16 (Bản Mới Góc Nghiêng & Cận Bàn Tay) — `tap-16-bua-an-bat-nho`
- **Tên tập**: Cùng một lượng cơm, sao đổi sang bát nhỏ lại thấy đầy ắp? *(Ảo giác Delboeuf)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Tếu (`01-Teu.png` — xụ mặt đĩa to → tròn mắt bát nhỏ → vỗ bụng no căng), Chú Tư (`05-Chu-Tu.png` — đúng chuẩn tóc mai/chân mày/ria mép/miệng), Cô Sáu (`06-Co-Sau.png` — camera cận `frameHands()` xúc cơm `pinch`/`hold` từ đĩa to sang bát nhỏ).
- **Thời lượng thực**: `56,07 giây` (`1682 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `14,4 MB` / `15,121,723` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-16-bua-an-bat-nho.mp4`
  - Phụ đề: `videoDauRa/tap-16-bua-an-bat-nho.srt`
  - Bằng chứng QA: `tap-16-bua-an-bat-nho/qa_v2/` (`contact_sheet_2fps_01..04.png`, `hands_60f_30fps_sh03.png`, `full_s01/s02_v2/s03/s05/s08_v2/s09_v2.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (tự bắt & sửa triệt để 3 lỗi sau lần render đầu: bọc `camera()` cho `sh08_teu_happy_full` để hiện rõ Tếu vỗ bụng cạnh bát rỗng, nới khoảng cách 3 nhân vật `-150/0/+150` ở `sh02` và `sh09`; dải 60 khung 30fps `sh03` xúc cơm mượt; 3 biểu đồ Delboeuf sắc nét; nghe trọn `56,07s` khớp 100% 21 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 17 (Bản Mới Góc Nghiêng & Cận Bàn Tay) — `tap-17-banh-xe-tau-hoa`
- **Tên tập**: Tàu hỏa không có vô-lăng, sao vẫn tự ôm cua êm ru?
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Tép (`04-Tep.png`), Kính (`02-Kinh.png` — camera cận `frameHands()` đẩy cặp cốc giấy dán đáy hình nón `press` trên ghế ga).
- **Thời lượng thực**: `53,80 giây` (`1614 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `12,9 MB` / `13,507,051` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-17-banh-xe-tau-hoa.mp4`
  - Phụ đề: `videoDauRa/tap-17-banh-xe-tau-hoa.srt`
  - Bằng chứng QA: `tap-17-banh-xe-tau-hoa/qa_v2/` (`contact_sheet_2fps_01..03.png`, `hands_60f_30fps_sh03.png`, `full_s01/s02_v2/s03/s05/s06/s09_v2.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (tự bắt & sửa sạch khoảng cách Tép–Kính ở `sh02` (`-105/+105`) và `sh09` (`-108/+108`) kèm nâng tay Kính gần cằm/gọng kính; dải 60 khung 30fps `sh03` đẩy cặp cốc giấy mượt; 3 biểu đồ bánh xe hình nón vát & gờ thép an toàn sắc nét; nghe trọn `53,80s` khớp 100% 23 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 15 (Bản Mới Góc Nghiêng & Cận Bàn Tay) — `tap-15-chiec-guong-trai-phai`
- **Tên tập**: Chiếc gương không đảo trái phải — nó chỉ lật trước sau!
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Na (`03-Na.png` — giơ tay, nháy mắt với bóng gương), Kính (`02-Kinh.png` — cầm tấm nhựa trong suốt `NA` & lật ngang/dọc tấm bìa `NA ↔ ИA` bằng tay kẹp `pinch`).
- **Thời lượng thực**: `62,47 giây` (`1874 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `19,1 MB` / `20,027,035` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-15-chiec-guong-trai-phai.mp4`
  - Phụ đề: `videoDauRa/tap-15-chiec-guong-trai-phai.srt`
  - Bằng chứng QA: `tap-15-chiec-guong-trai-phai/qa_v2/` (`contact_sheet_2fps_01..04.png`, `hands_60f_30fps_sh05.png`, `full_s01/s03_v2/s04/s05/s06/s09_v2.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (tự bắt & sửa sạch lỗi Kính đứng sát/bị tóc Na che ở `sh03` và `sh09` bằng cách nới rộng khung `scale: 1.78–1.82` và tách tọa độ Kính `-198`, Na `+14`, gương `+178`; dải 60 khung 30fps `sh05` lật bìa `NA → ИA` mượt; biểu đồ trục trước–sau & găng tay lộn trái sắc nét; nghe trọn `62,47s` khớp 100% 25 dòng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 24 — `tap-24-chiec-thia-am-va-lanh`
- **Tên tập**: Hai chiếc thìa cùng phòng, sao thìa inox lạnh buốt? *(Tốc độ dẫn nhiệt)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Tép (`04-Tep.png`), Cô Sáu (`06-Co-Sau.png`).
- **So sánh 3 tập gần nhất (`tap-21`, `tap-22`, `tap-23`)**:
  - Cách kể: Từ phản ứng giật mình sáng mùa đông so sánh trực tiếp 2 cảm giác xúc giác khác nhau (thìa inox vs thìa gỗ) → kiểm chứng bằng nhiệt kế `22°C` → giải thích tốc độ dẫn nhiệt kèm điều kiện `< 37°C` → chọn thìa gỗ khuấy cháo nóng.
  - Bối cảnh/hình ảnh: Gian bếp sáng mùa đông cửa sổ xanh lạnh, quầy đá sáng và bảng sơ đồ dòng nhiệt đỏ-cam; không lặp phòng trống (`tap-21`), xe buýt (`tap-22`), hiên vườn mao dẫn (`tap-23`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:01.5` (`sh01`) — cửa sổ bếp sương lạnh xanh phía sau Tép cùng hai chiếc thìa đặt ngang trên quầy đá ngay lập tức đặt giả thiết cùng nhiệt độ phòng mát hơn tay.
- **Thời lượng thực**: `50,67 giây` (`1520 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `12,8 MB` / `13,379,949` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-24-chiec-thia-am-va-lanh.mp4`
  - Phụ đề: `videoDauRa/tap-24-chiec-thia-am-va-lanh.srt`
  - Bằng chứng QA: `tap-24-chiec-thia-am-va-lanh/qa_v2/` (`contact_sheet_2fps_01..03.png`, `hands_60f_30fps_sh02_v2.png`, `full_s01_v2/s02_v2/s03/s04_v2/s05_v2/s06_v2/s07_v2.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (đã tự bắt & sửa sạch 4 lỗi: xóa cửa sổ canvas trùng với cửa sổ CSS ở `sh01`, tách tay trái chạm thìa inox / tay phải chạm thìa gỗ hết bắt chéo ở `sh02`, rút mũi tên dừng trên nhãn `THÌA INOX · 22°C` + thay ký tự `→` thiếu glyph ở `sh04/s05/s06`, sửa góc nghiêng thìa gỗ `-62°` ở `sh07`). Giọng Gemini `Sulafat` (`gemini-3.8-flash-tts`) khớp 100% 21 dòng phụ đề.
- **Lỗi còn lại**: Không có.


## Tập 25 — `tap-25-to-giay-can-nuoc`
- **Tên tập**: Úp ngược cốc nước đầy bằng tờ bìa mỏng *(Áp suất khí quyển & viền kín nước)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Kính (`02-Kinh.png`), Tếu (`01-Teu.png`).
- **So sánh 3 tập gần nhất (`tap-22`, `tap-23`, `tap-24`)**:
  - Cách kể: Trò cá cược vui ngay bên bồn rửa → màn úp ngược lật tay `180°` giữ nguyên 0 giọt → giải thích áp suất khí quyển & điều kiện kín khí → Tếu ngứa tay chọc góc bìa gây đổ ào & Kính đưa khăn sạch.
  - Bối cảnh/hình ảnh: Khu bồn rửa tường gạch xanh ngọc với vòi nước inox và chậu thoát nước trực tiếp; không lặp xe buýt (`tap-22`), vườn cây (`tap-23`), gian bếp sáng (`tap-24`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:41.5` (`sh07`) — chậu bồn rửa và vòi nước phía sau đón trọn cột nước đổ ào khi Tếu chọc bung tờ bìa, giải thích vì sao Kính chọn đứng ngay bên bồn rửa từ cảnh đầu.
- **Thời lượng thực**: `52,03 giây` (`1561 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `15,0 MB` / `15,724,709` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-25-to-giay-can-nuoc.mp4`
  - Phụ đề: `videoDauRa/tap-25-to-giay-can-nuoc.srt`
  - Bằng chứng QA: `tap-25-to-giay-can-nuoc/qa_v2/` (`contact_sheet_2fps_01..03.png`, `hands_60f_30fps_sh02.png`, `full_s01/s02/s03/s06/s07.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (precheck bắt và sửa sạch lỗi truyền `pi` rad thay vì `180` độ vào `d.tr()`, hết bắt chéo tay & cắt đầu Kính ở `sh02`, nới khoảng cách đầu Kính–Tếu ở `sh03`, căn ngón trỏ Tếu chạm đúng góc tờ bìa dưới đáy cốc ở `sh06`). Giọng Gemini `Sulafat` khớp 100% 22 dòng phụ đề.
- **Lỗi còn lại**: Không có.


## Tập 26 — `tap-26-qua-cam-noi-chim`
- **Tên tập**: Quả cam còn vỏ nổi phềnh, bóc vỏ ra lại chìm nghỉm? *(Khối lượng riêng & túi khí trong vỏ xốp)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Na (`03-Na.png`), Chú Tư (`05-Chu-Tu.png` — đúng chuẩn `chuTuFace`/`chuTuHair` quay mượt `-68° → -34°`).
- **So sánh 3 tập gần nhất (`tap-23`, `tap-24`, `tap-25`)**:
  - Cách kể: Nghịch lý thả vật nặng lại nổi / bóc nhẹ lại chìm → Chú Tư kẹp miếng vỏ xốp cho Na nhìn kỹ → sơ đồ áo phao túi khí & `< 1 g/cm³` vs `> 1 g/cm³` → Na tự kiểm chứng bằng chiếc thuyền vỏ cam → Chú Tư chia múi cam cười rung vai.
  - Bối cảnh/hình ảnh: Hiên gỗ sân vườn chiều nắng vàng cam ấm áp với bể kính trong suốt ngang tầm mắt; không lặp bàn gỗ mao dẫn (`tap-23`), gian bếp sáng (`tap-24`), bồn rửa xanh ngọc (`tap-25`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:13.5` (`sh02`) — bể kính trong suốt đặt ngang tầm mắt cho thấy rõ quả cam bóc vỏ chìm hẳn chạm đáy bể ngay bên cạnh Na, đối lập trực tiếp với cảnh cam nguyên vỏ nổi ở `00:02.5`.
- **Thời lượng thực**: `52,03 giây` (`1561 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `11,1 MB` / `11,599,723` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-26-qua-cam-noi-chim.mp4`
  - Phụ đề: `videoDauRa/tap-26-qua-cam-noi-chim.srt`
  - Bằng chứng QA: `tap-26-qua-cam-noi-chim/qa_v2/` (`contact_sheet_2fps_01..03.png`, `hands_60f_30fps_sh03.png`, `full_s01/s02/s03/s05/s07.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (sửa khung cận `sh03` để trọn mặt Chú Tư, tách lớp Z-index `sh07` để tay đưa múi cam ở trên bể kính, thay glyph `→` thành `=` ở `sh05`). Dải 60 khung 30fps `sh03` xác nhận Chú Tư quay đầu mượt, tóc mai ôm đường cong, chân mày cách tóc, ria mép–mắt–miệng đồng bộ & kẹp vỏ sạch. Giọng Gemini `Sulafat` khớp 100% 16 dòng phụ đề.
- **Lỗi còn lại**: Không có.


## Tập 27 — `tap-27-qua-bong-ban-bep`
- **Tên tập**: Quả bóng bàn bị giẫm bẹp, ngâm nước nóng tự phồng? *(Định luật Charles / giãn nở khí)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Tếu (`01-Teu.png`), Tép (`04-Tep.png`).
- **So sánh 3 tập gần nhất (`tap-24`, `tap-25`, `tap-26`)**:
  - Cách kể: Sự cố chơi bóng thực tế (lùi bước giẫm bẹp bóng) → ngâm bát nước nóng → chứng kiến bóng phồng bật `"BỤP!"` → giải thích hạt khí chạy nhanh giãn nở & 2 điều kiện bắt buộc (kín không nứt, nước nóng vừa) → thả thử độ nảy `"TÁCH! TÁCH!"` rồi đập tay đánh tiếp.
  - Bối cảnh/hình ảnh: Sân bóng bàn ngoài trời ráng chiều hoàng hôn tím–hồng–cam với bàn xanh kẻ vạch trắng và lưới đen; không lặp bếp (`tap-24`), bồn rửa (`tap-25`), hiên gỗ bể kính (`tap-26`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:03.5` (`sh01`) — mặt sân bóng bàn tối màu chiều muộn cùng đôi vợt đỏ–xanh và quả bóng trắng lõm sâu ngay sát gót chân Tếu làm rõ ngay tình huống lùi cứu bóng giẫm bẹp quả bóng duy nhất.
- **Thời lượng thực**: `52,40 giây` (`1572 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `12,8 MB` / `13,381,493` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-27-qua-bong-ban-bep.mp4`
  - Phụ đề: `videoDauRa/tap-27-qua-bong-ban-bep.srt`
  - Bằng chứng QA: `tap-27-qua-bong-ban-bep/qa_v2/` (`contact_sheet_2fps_01..03.png`, `hands_60f_30fps_sh02.png`, `full_s01/s02/s03/s04/s07.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (sửa góc vợt `±20°/±18°`, sửa bát nước nóng cong khớp không lộ khối vuông ở `sh02`, phóng đúng tỷ lệ bát nước & bóng ở `sh03`, đẩy bán kính hạt khí ngoài nhãn `KHÍ NÓNG` ở `sh04`). Giọng Gemini `Sulafat` khớp 100% 19 dòng phụ đề.
- **Lỗi còn lại**: Không có.


## Tập 28 — `tap-28-dong-xu-bien-mat`
- **Tên tập**: Đổ nước vào cốc, đồng xu nằm dưới đáy bỗng biến mất? *(Khúc xạ & phản xạ toàn phần TIR)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Kính (`02-Kinh.png`), Na (`03-Na.png`), Cô Sáu cameo (`06-Co-Sau.png`).
- **So sánh 3 tập gần nhất (`tap-25`, `tap-26`, `tap-27`)**:
  - Cách kể: Trò ảo thuật quán cà phê buổi tối → đổ nước làm xu biến mất từ góc ngang → chuyển góc nhìn thẳng từ trên xuống (`POV`) loại trừ gian lận → sơ đồ tia sáng thẳng vs phản xạ toàn phần (`TIR`) → Na kéo xu kiểm tra và mời Cô Sáu xem ảo thuật.
  - Bối cảnh/hình ảnh: Quán cà phê góc phố tối ấm với cửa kính bokeh đèn đường và ánh đèn thả vàng hắt xuống bàn gỗ sồi tối; không lặp bồn rửa (`tap-25`), hiên gỗ chiều (`tap-26`), sân bóng bàn hoàng hôn (`tap-27`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:22.0` (`sh03`) — mặt bàn gỗ sồi tối nhìn thẳng từ trên xuống (`POV` miệng cốc) khiến đồng xu vàng bóng hiện rực rỡ tương phản hẳn với cảnh nhìn ngang ở `00:12.0`.
- **Thời lượng thực**: `56,13 giây` (`1684 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `11,6 MB` / `12,170,024` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-28-dong-xu-bien-mat.mp4`
  - Phụ đề: `videoDauRa/tap-28-dong-xu-bien-mat.srt`
  - Bằng chứng QA: `tap-28-dong-xu-bien-mat/qa_v2/` (`contact_sheet_2fps_01..04.png`, `hands_60f_30fps_sh02.png`, `full_s01/s02/s03/s05/s07.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (sửa góc nghiêng bình nước `42°`, căn dòng nước rót sát miệng bình & không cắt mắt Kính ở `sh02`, dời cốc nước sang khoảng trống giữa Kính–Na ở `sh07`, thay glyph `→` thành `-`/`=`). Ghi chú thu âm: 3 đoạn đầu (`seg1..3`) thu bằng Gemini `Sulafat`, riêng đoạn cuối (`seg4_ket`) dùng fallback `edge-tts vi-VN-HoaiMyNeural` do cả 4 model Gemini TTS free-tier hết hạn mức ngày `10/day`; nghe lại toàn bộ `mp4_audio.mp3` liền mạch và khớp 100% 21 dòng phụ đề.
- **Lỗi còn lại**: Không có.


## Tập 29 — `tap-29-la-sen-khong-uot`
- **Tên tập**: Sao lá sen không bao giờ bị ướt? *(Hiệu ứng lá sen / siêu kỵ nước & góc tiếp xúc > 150°)*
- **Ý tưởng chọn (từ ≥5 phương án nội bộ)**: Chế độ Studio tự động chọn hiện tượng tự nhiên gần gũi tại đầm sen sáng sớm, đối lập giữa khăn vải thấm nước và lá sen sạch bụi.
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Na (`03-Na.png`), Chú Tư (`05-Chu-Tu.png` — đúng chuẩn `chuTuFace`/`chuTuHair`).
- **Xưởng nền 2,5D (`lib_ep_v3/xuong-nen.mjs`)**: `sen` (`morning`) + `studio` (`night`).
- **So sánh 3 tập gần nhất (`tap-26`, `tap-27`, `tap-28`)**:
  - Cách kể: So sánh song song hai bề mặt ngay từ cảnh mở đầu (khăn vải loang ướt vs lá sen vo tròn) → nghiêng lá để nước cuốn bụi → soi vi mô gai sáp & túi khí → nêu điều kiện không trầy xước → kết hài hước đội lá sen làm nón che sương.
  - Bối cảnh/hình ảnh: Cầu gỗ đầm sen buổi sáng (núi xa, thuyền gỗ, hoa sen hồng, tán lá tiền cảnh) kết hợp sơ đồ vi mô `studio night`; khác hẳn hiên gỗ bể kính (`tap-26`), sân bóng bàn hoàng hôn (`tap-27`), quán cà phê tối (`tap-28`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:12.3` (`sh02`) — mặt đầm sen và mạn thuyền phía sau Chú Tư làm rõ vị trí đứng trên cầu gỗ khi chú nghiêng lá thả các giọt nước cuốn bụi rơi thẳng xuống đầm.
- **Thời lượng thực**: `50,23 giây` (`1507 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `34,7 MB` / `36,388,658` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-29-la-sen-khong-uot.mp4`
  - Phụ đề: `videoDauRa/tap-29-la-sen-khong-uot.srt`
  - Bằng chứng QA: `tap-29-la-sen-khong-uot/qa_v2/` (`contact_sheet_2fps_01..03.png`, `hands_60f_30fps_sh02.png`, `full_s01/s02/s04/s06/s07.png`, `cut_check_10s/43s.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (đã sửa thiếu import `C`, thêm giọt nước đổ vào khăn & lá sen ở `sh01`, căn khung cận thắt lưng trở lên & cho bụi lăn cùng giọt nước ở `sh02`, bọc pill đáy `sh04`, nâng mũ lá sen lên `y=-402` ở `sh07`). Giọng thu đồng nhất bằng `edge-tts vi-VN-HoaiMyNeural` (`+4%`) do 4 model Gemini TTS free-tier hết hạn mức ngày `10/day`; khớp 100% 18 dòng phụ đề.
- **Lỗi còn lại**: Không có.


## Tập 30 — `tap-30-cat-uot-cung-hon-cat-kho`
- **Tên tập**: Sao lâu đài cát phải ẩm vừa đủ mới đứng vững? *(Cầu mao dẫn giữa các hạt cát)*
- **Ý tưởng chọn (từ ≥5 phương án nội bộ)**: Chế độ Studio tự động chọn nghịch lý bãi biển ai cũng từng gặp: quá khô sụp, quá ướt tan nhão, chỉ ẩm ~1–5% mới đứng vững.
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Tếu (`01-Teu.png`), Kính (`02-Kinh.png`).
- **Xưởng nền 2,5D (`lib_ep_v3/xuong-nen.mjs`)**: `bien` (`noon`) + `studio` (`noon`).
- **So sánh 3 tập gần nhất (`tap-27`, `tap-28`, `tap-29`)**:
  - Cách kể: Chuỗi thử – sai 3 cấp độ độ ẩm (khô → ẩm vừa → ngập sũng) → giải thích cầu mao dẫn ở từng khe hạt → hợp tác xây lâu đài hai tầng trước khi sóng tới.
  - Bối cảnh/hình ảnh: Bãi biển nắng trưa (hải đăng, dừa, thuyền buồm, ô sọc, sao biển tiền cảnh) kết hợp sơ đồ `studio noon` sáng sạch; khác hẳn sân bóng bàn (`tap-27`), quán cà phê (`tap-28`), đầm sen sáng (`tap-29`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:03.0` (`sh01`) — bãi cát vàng phẳng cùng sóng biển trắng phía sau giải thích ngay vì sao Tếu vừa nhấc xô đỏ là đống cát khô sụp phẳng lì xuống bãi.
- **Thời lượng thực**: `49,47 giây` (`1484 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `25,8 MB` / `27,059,765` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-30-cat-uot-cung-hon-cat-kho.mp4`
  - Phụ đề: `videoDauRa/tap-30-cat-uot-cung-hon-cat-kho.srt`
  - Bằng chứng QA: `tap-30-cat-uot-cung-hon-cat-kho/qa_v2/` (`contact_sheet_2fps_01..03.png`, `hands_60f_30fps_sh02.png`, `full_s01/s02/s04/s05/s07.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (đã căn lại khung cận `sh02`, bọc pill tương phản cao cho `sh04..06`, nâng 6 hạt cát rơi `sh04` lên 65px tránh chạm pill đáy). Giọng thu đồng nhất bằng `edge-tts vi-VN-HoaiMyNeural` (`+4%`) do Gemini TTS hết hạn mức ngày; khớp 100% 18 dòng phụ đề.
- **Lỗi còn lại**: Không có.


## Tập 31 — `tap-31-lua-trai-khong-tan-khoi`
- **Tên tập**: Ngồi đâu quanh lửa trại khói cũng bám theo? *(Hiệu ứng chắn gió & túi áp suất thấp cục bộ)*
- **Ý tưởng chọn (từ ≥5 phương án nội bộ)**: Chế độ Studio tự động chọn tình huống hài cắm trại ban đêm kết hợp cú cắt reverse-shot vật lý.
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Tếu (`01-Teu.png`), Cô Sáu (`06-Co-Sau.png`), Tép (`04-Tep.png`).
- **Xưởng nền 2,5D (`lib_ep_v3/xuong-nen.mjs`)**: `rung` (`night`) + `studio` (`night`).
- **So sánh 3 tập gần nhất (`tap-28`, `tap-29`, `tap-30`)**:
  - Cách kể: Tình huống trớ trêu lặp 2 phía quanh lửa trại (dùng reverse-shot `sh03`) → sơ đồ nhìn từ trên xuống giải thích thân người chắn gió tạo túi áp suất thấp → lùi ra 1 bước hóa giải ngay và kết ấm áp cả hội bên đom đóm.
  - Bối cảnh/hình ảnh: Rừng thông đêm có lều vàng ấm, trăng tròn, đom đóm bay và đúng 1 đống lửa trại rực sáng của Xưởng nền; khác hẳn quán cà phê (`tap-28`), đầm sen sáng (`tap-29`), bãi biển trưa (`tap-30`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:15.0` (`sh03`) — góc máy đảo ngược quanh lều trại và đống lửa duy nhất cho thấy rõ dù Tếu đổi sang phía đối diện, cột khói vẫn bẻ cong quặt thẳng về mặt cậu.
- **Thời lượng thực**: `46,03 giây` (`1381 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `23,3 MB` / `24,406,466` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-31-lua-trai-khong-tan-khoi.mp4`
  - Phụ đề: `videoDauRa/tap-31-lua-trai-khong-tan-khoi.srt`
  - Bằng chứng QA: `tap-31-lua-trai-khong-tan-khoi/qa_v2/` (`contact_sheet_2fps_01..03.png`, `hands_60f_30fps_sh02.png`, `full_s01/s02/s03/s05/s07.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (đã phát hiện & xóa đống lửa vẽ trùng ở nền `rung`, dùng thẳng lửa trại có sẵn ở `(158,-12)` + reverse-shot `sh03`, vẽ rõ dấu X đỏ ở `sh04`, nhấc chữ `"ÁP SUẤT THẤP"` lên trên bầu dục `sh05`, nới khoảng cách `tep/coSau/teu` ở `sh06/sh07`). Giọng thu đồng nhất bằng `edge-tts vi-VN-HoaiMyNeural` (`+4%`) do Gemini TTS hết hạn mức ngày; khớp 100% 18 dòng phụ đề.
- **Lỗi còn lại**: Không có.


## Tập 32 — `tap-32-hieu-ung-zeigarnik-nhac-tai`
- **Tên tập**: Sao bài hát dở dang cứ lặp mãi trong đầu? *(Hiệu ứng Zeigarnik / vòng lặp trí nhớ ngắn hạn)*
- **Ý tưởng chọn (từ ≥5 phương án nội bộ)**: Chế độ Studio tự động chọn chủ đề tâm lý học đời thường tại thư viện tối, giải quyết bằng thao tác nhỏ dễ nhớ (nghe nốt 30s cuối).
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Na (`03-Na.png`), Kính (`02-Kinh.png`).
- **Xưởng nền 2,5D (`lib_ep_v3/xuong-nen.mjs`)**: `sach` (`night`, camera `rack` focus) + `studio` (`night`).
- **So sánh 3 tập gần nhất (`tap-29`, `tap-30`, `tap-31`)**:
  - Cách kể: Từ nỗi bực quen thuộc (tắt nhạc giữa điệp khúc → bị earworm quay vòng) → ẩn dụ tab mở / vòng tròn thiếu nốt kết → mẹo nghe nốt đoạn cuối để đóng vòng lặp và học êm ru.
  - Bối cảnh/hình ảnh: Thư viện đêm ánh đèn bàn vàng ấm, kệ sách sâu nhiều lớp với hiệu ứng `rack focus` và tiền cảnh sách/lọ bút; khác hẳn đầm sen (`tap-29`), bãi biển (`tap-30`), rừng thông cắm trại (`tap-31`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:00.6` (`sh01`) — không gian thư viện đêm tĩnh lặng với ánh đèn chụp phía trên giải thích ngay vì sao Na vội tháo tai nghe giữa điệp khúc để cố ôn bài.
- **Thời lượng thực**: `41,80 giây` (`1254 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `19,5 MB` / `20,481,551` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-32-hieu-ung-zeigarnik-nhac-tai.mp4`
  - Phụ đề: `videoDauRa/tap-32-hieu-ung-zeigarnik-nhac-tai.srt`
  - Bằng chứng QA: `tap-32-hieu-ung-zeigarnik-nhac-tai/qa_v2/` (`contact_sheet_2fps_01..03.png`, `hands_60f_30fps_sh02.png`, `full_s01/s02/s04/s06/s07.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (đã sửa tai nghe từ vị trí lệch miệng lên khớp tai `y=-282, s=2.85` rồi trượt mượt xuống cổ `y=-188, s=1.45` ở `sh01`, nâng quỹ đạo nốt nhạc lên `y=-335`, bọc pill đáy `sh05`). Giọng thu đồng nhất bằng `edge-tts vi-VN-HoaiMyNeural` (`+4%`, phát âm `"Zeigarnik"` kiểu phiên âm Việt `"dây-gan-ri-ki"`) do Gemini TTS hết hạn mức ngày; khớp 100% 15 dòng phụ đề.
- **Lỗi còn lại**: Không có.


## Tập 33 — `tap-33-den-long-bay-len-troi`
- **Tên tập**: Sao đèn trời không có cánh quạt vẫn bay vút? *(Giãn nở nhiệt & lực đẩy nổi Ác-si-mét)*
- **Ý tưởng chọn (từ ≥5 phương án nội bộ)**: Chế độ Studio tự động chọn hiện tượng giàu hình ảnh trên phố cổ đèn lồng hoàng hôn → đêm, lồng ghép lưu ý an toàn phòng cháy tự nhiên.
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: Tép (`04-Tep.png`), Chú Tư (`05-Chu-Tu.png` — đúng chuẩn `chuTuFace`/`chuTuHair`), Cô Sáu (`06-Co-Sau.png`).
- **Xưởng nền 2,5D (`lib_ep_v3/xuong-nen.mjs`)**: `pho` (`sunset` & `night`) + `sao` (`night`).
- **So sánh 3 tập gần nhất (`tap-30`, `tap-31`, `tap-32`)**:
  - Cách kể: Từ đèn giấy rủ mềm tưởng thiếu gió → Chú Tư sưởi ấm kéo đèn bay ngược lên tay Tép → giải thích hạt khí giãn nở & lực đẩy Ác-si-mét → nhắc ngắn gọn điều kiện an toàn phòng cháy → thả đèn lấp lánh trên bầu trời đêm.
  - Bối cảnh/hình ảnh: Phố cổ treo đèn lồng chuyển sắc từ hoàng hôn ấm (`sunset`) sang đêm sao xanh chàm (`night`) kết hợp nền sơ đồ `sao night`; khác hẳn bãi biển (`tap-30`), rừng thông (`tap-31`), thư viện đêm (`tap-32`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:40.0` (`sh07`) — nền phố đèn lồng đêm sao xanh chàm (`pho night`) tương phản ấm áp với ba chiếc đèn trời vàng rực từ từ bay cao phía trên đầu Tép, Chú Tư và Cô Sáu.
- **Thời lượng thực**: `43,73 giây` (`1312 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `30,3 MB` / `31,821,322` bytes).
- **Đường dẫn**:
  - Video: `videoDauRa/tap-33-den-long-bay-len-troi.mp4`
  - Phụ đề: `videoDauRa/tap-33-den-long-bay-len-troi.srt`
  - Bằng chứng QA: `tap-33-den-long-bay-len-troi/qa_v2/` (`contact_sheet_2fps_01..03.png`, `hands_60f_30fps_sh02.png`, `full_s01/s02/s03/s05/s07.png`, `mp4_audio.mp3`).
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (đã nới khoảng cách 3 nhân vật ở `sh01` `hs=0.72` và `sh07` `hs=0.70`, chuyển nền kết `sh07` từ không gian `sao` có hành tinh sang phố đêm đầy sao `pho night` hợp bối cảnh, bọc pill đáy `sh04/sh05`). Giọng thu đồng nhất bằng `edge-tts vi-VN-HoaiMyNeural` (`+4%`) do Gemini TTS hết hạn mức ngày; khớp 100% 15 dòng phụ đề.
- **Lỗi còn lại**: Không có.

## Tập 44 — `tap-44-phao-hoa-giao-thua-cham-tieng`
- **Tên tập**: Pháo hoa Giao thừa bừng sáng trước, sao nổ sau? *(Chênh lệch tốc độ ánh sáng vs âm thanh)*
- **Khóa dịp lễ (`PROMPT-TAP-DIP-LE.md`)**: `DIP_LE | khoa=tet-duong-2027 | ngay=2027-01-01 | phat=2026-12-26 | tap=44 | trang_thai=da-xong | nguon=https://bamgio.com/lich-nghi-tet-duong-lich-2027` (1 tập lễ duy nhất trong cửa sổ 0–7 ngày).
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `goc-nghieng-tay.mjs` + `quay-mat-164.mjs`)**: Tếu (`01-Teu.png`), Na (`03-Na.png`), Chú Tư (`05-Chu-Tu.png` — đúng chuẩn `chuTuFace`/`chuTuHair` + `followTrack`).
- **Xưởng nền 2,5D (`lib_ep_v3/xuong-nen.mjs`)**: `pho` (`night`) — **0 dùng `preset("studio")`**, giải thích ngay trên bầu trời đêm bằng thước khoảng cách `~1 km` và sóng âm loang dần.
- **So sánh 3 tập gần nhất (`tap-35`, `tap-36`, `tap-37`)**:
  - Cách kể: Mở bằng khoảnh khắc đếm ngược `00:00` + chớp sáng pháo hoa → im lặng thật → tiếng nổ *ĐÙNG!* dội tới (dùng âm thanh làm bằng chứng trực tiếp) → đo khoảng cách ~1 km ngay trên trời đêm → lần 2 đếm nhịp khớp tiếng nổ.
  - Bối cảnh/hình ảnh: Phố đêm Tết Dương lịch 2027 đầy pháo hoa & đèn lồng; khác hẳn trạm buýt hoàng hôn (`tap-35`), đồi cỏ ban ngày (`tap-36`), phòng khách (`tap-37`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:00.55 – 00:02.05` (`sh01`) — chớp pháo hoa bừng sáng trên nền trời phố đêm, khoảng lặng 1,5 giây rồi mới dội tiếng `firework_boom.wav` khiến khán giả tự cảm nhận độ trễ bằng tai trước khi nghe lời giải.
- **Kiểm tra động từ trên MP4 (`PROMPT-SOI-HANH-DONG.md`)**: `sh01` ngước nhìn/chờ tiếng nổ khớp audio delay; `sh03` Chú Tư `followTrack` quay đầu mượt qua `0°` (`turn_hand_60f_30fps_sh03.png` trích ở `14.34s`, tóc mai ôm cong, chân mày sạch, ria mép/mắt/miệng đồng bộ, ngón chỉ pháo hoa tách rõ khỏi má).
- **Thời lượng thực**: `48,00 giây` (`1440 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `37,65 MB` / `37,651,998` bytes).
- **Giọng kể**: `gTTS/vi` đồng nhất 4 đoạn cảm xúc (`atempo=1.04x`, do Gemini TTS/`edge-tts` rớt kết nối), khớp 100% 15 dòng phụ đề + 8 SFX (2× `firework_boom.wav`).
- **Đường dẫn**: `videoDauRa/tap-44-phao-hoa-giao-thua-cham-tieng.mp4`, `videoDauRa/tap-44-phao-hoa-giao-thua-cham-tieng.srt`.
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (đã sửa ngón chỉ `sh03` khỏi má Chú Tư và nâng nhãn `"Âm thanh ~343 m/s"` lên trên cung sóng âm `sh04`).
- **Lỗi còn lại**: Không có.


## Tập 45 — `tap-45-trai-chuoi-chin-cung-tao`
- **Tên tập**: Sao chuối xanh bỏ chung táo trong túi giấy lại chín nhanh gấp bội? *(Khí ethylene `C2H4` tự nhiên)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `goc-nghieng-tay.mjs`)**: Cô Sáu (`06-Co-Sau.png`), Tép (`04-Tep.png`).
- **Xưởng nền 2,5D (`lib_ep_v3/xuong-nen.mjs`)**: `bep` (`morning` → `noon`) — **0 dùng `preset("studio")`**.
- **So sánh 3 tập gần nhất (`tap-36`, `tap-37`, `tap-44`)**:
  - Cách kể: Thử nghiệm đối chứng tại nhà bếp (chuối lẻ ngoài bàn vs chuối + táo trong túi giấy) → qua 1 đêm lộ kết quả rõ ràng → mặt cắt túi giấy minh họa khí `C2H4` → lưu ý điều kiện dùng túi giấy thoáng hơi thay ni-lông kín.
  - Bối cảnh/hình ảnh: Căn bếp gỗ ấm sáng cửa sổ nhìn ra vườn cây; khác hẳn đồi cỏ (`tap-36`), phòng khách (`tap-37`), phố đêm Tết (`tap-44`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:13.0 – 00:19.9` (`sh03`) — `SÁNG HÔM SAU` ngay trong gian bếp quen thuộc đặt song song kết quả `Ngoài túi: xanh cứng` vs `Trong túi: vàng ươm!` phía trên Cô Sáu và Tép.
- **Kiểm tra động từ trên MP4 (`PROMPT-SOI-HANH-DONG.md`)**: `sh01` Cô Sáu cầm chuối xanh với ngón `grip` sạch; `sh02` Tép cầm táo đỏ thả vào túi giấy trên quầy bếp (`turn_hand_60f_30fps_sh02.png` ở `6.07s`, cổ tay liền mạch, không chồng tay); `sh06` Tép cầm chuối vàng chín sạch đẹp.
- **Thời lượng thực**: `46,00 giây` (`1380 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `23,29 MB` / `23,290,235` bytes).
- **Giọng kể**: `gTTS/vi` đồng nhất 4 đoạn cảm xúc (`atempo=1.12x`), khớp 100% 12 dòng phụ đề + 6 SFX.
- **Đường dẫn**: `videoDauRa/tap-45-trai-chuoi-chin-cung-tao.mp4`, `videoDauRa/tap-45-trai-chuoi-chin-cung-tao.srt`.
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (pre-check đã nâng thẻ so sánh `sh03` khỏi búi tóc Cô Sáu và nâng túi giấy `sh05` khỏi nhãn `"Túi giấy: thoáng ẩm"`).
- **Lỗi còn lại**: Không có.


## Tập 46 — `tap-46-bong-bay-dinh-len-tran`
- **Tên tập**: Bóng bay cọ tóc vài giây sao dán chặt lên tường không rơi? *(Tĩnh điện & phân cực cảm ứng)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `goc-nghieng-tay.mjs`)**: Na (`03-Na.png`), Kính (`02-Kinh.png`).
- **Xưởng nền 2,5D (`lib_ep_v3/xuong-nen.mjs`)**: `khach` (`morning`) — **0 dùng `preset("studio")`**.
- **So sánh 3 tập gần nhất (`tap-37`, `tap-44`, `tap-45`)**:
  - Cách kể: Sự cố hết băng dính trang trí phòng → bóng rơi thẳng xuống sàn → thử cọ nhẹ lên tóc Na → thả hai tay bóng bám lơ lửng → kính lúp điểm chạm điện tích `(-)/(+)` → điều kiện trời khô vs nồm ẩm → kết 2 quả bóng vàng + đỏ bên cửa sổ.
  - Bối cảnh/hình ảnh: Phòng khách sáng rèm xanh, giá sách, sofa và chậu hoa tiền cảnh; khác hẳn phố đêm (`tap-44`) và nhà bếp (`tap-45`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:11.0 – 00:16.0` (`sh03`) — sau khi buông cả hai tay ngay trong phòng khách, quả bóng đỏ vẫn bám chặt lơ lửng bên tường phải đối lập hoàn toàn với cú rơi tự do ở `sh01`.
- **Kiểm tra động từ trên MP4 (`PROMPT-SOI-HANH-DONG.md`)**: `sh01` Kính thả tay bóng rơi thẳng xuống; `sh02` Kính đưa tay cọ bóng đỏ qua lại trên đỉnh tóc Na (`turn_hand_60f_30fps_sh02.png` ở `5.93s`, cổ tay & biểu cảm Na/Kính mượt 60 khung); `sh03` Kính hạ hai tay bóng vẫn dính tường.
- **Thời lượng thực**: `38,73 giây` (`1162 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `21,64 MB` / `21,643,284` bytes).
- **Giọng kể**: `edge-tts/vi-VN-HoaiMyNeural` đồng nhất 4 đoạn cảm xúc (`atempo=1.00x`), khớp 100% 13 dòng phụ đề + 6 SFX.
- **Đường dẫn**: `videoDauRa/tap-46-bong-bay-dinh-len-tran.mp4`, `videoDauRa/tap-46-bong-bay-dinh-len-tran.srt`.
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (pre-check đã kéo Kính đứng gần hơn `tr(88)` và nâng quả bóng sát đỉnh tóc Na ở `sh02`).
- **Lỗi còn lại**: Không có.


## Tập 47 — `tap-47-day-giay-tu-tuot-khi-chay`
- **Tên tập**: Sao dây giày buộc kỹ vẫn tự bung phăng khi chạy? *(2 lực phối hợp UC Berkeley 2017)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `goc-nghieng-tay.mjs` + `quay-mat-164.mjs`)**: Tếu (`01-Teu.png` — chạy ngang mượt bằng `drawFrame('chay')` kèm `gaze` liếc quay nhìn Tép!), Tép (`04-Tep.png`).
- **Xưởng nền 2,5D (`lib_ep_v3/xuong-nen.mjs`)**: `doi` (`morning`) — **0 dùng `preset("studio")`**.
- **So sánh 3 tập gần nhất (`tap-44`, `tap-45`, `tap-46`)**:
  - Cách kể: Chạy sải dài trên đồi cỏ sáng → Tép gọi từ phía sau, Tếu ngoái lại thấy dây bung → cutaway 2 lực (`~7G` dậm đất + quán tính vung chân) → so sánh nút lệch dọc vs nút vuông ngang → Tếu phóng tiếp chắc nịch.
  - Bối cảnh/hình ảnh: Ngoại cảnh đồi cỏ đường mòn đất nắng sớm có chim bay, tán cây và bụi hoa tiền cảnh; khác hẳn phố đêm (`tap-44`), gian bếp (`tap-45`), phòng khách (`tap-46`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:02.0 – 00:04.0` (`sh01`) — trên đường mòn đồi cỏ, Tếu chạy ngang `drawFrame('chay')` và liếc đầu quay lại (`gaze`) về phía Tép đang vẫy gọi, mở tự nhiên câu hỏi vì sao dây giày bung khi chạy.
- **Kiểm tra động từ trên MP4 (`PROMPT-SOI-HANH-DONG.md`)**: `sh01` `turn_hand_60f_30fps_sh01.png` (`2.0–4.0s`) xác nhận dáng chạy `drawFrame('chay')` + `gaze` chuyển mượt giữa góc nghiêng `+71°` và liếc sau `-18°`, chân tay sạch không trượt; `sh02` khung inset giày bung phăng bên phải tách hẳn khỏi chân Tếu và cao trên vùng phụ đề; `sh05` Tếu chạy thoát sạch khỏi khung.
- **Thời lượng thực**: `45,10 giây` (`1353 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `22,81 MB` / `22,805,943` bytes).
- **Giọng kể**: `gTTS/vi` đồng nhất 4 đoạn cảm xúc (`atempo=1.07x`), khớp 100% 12 dòng phụ đề + 5 SFX.
- **Đường dẫn**: `videoDauRa/tap-47-day-giay-tu-tuot-khi-chay.mp4`, `videoDauRa/tap-47-day-giay-tu-tuot-khi-chay.srt`.
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (pre-check đã chuyển giày `sh02` từ đè bụng/đầu gối sang ô inset trắng rõ nét bên phải trên vùng phụ đề).
- **Lỗi còn lại**: Không có.


## Tập 48 — `tap-48-uong-nuoc-da-buot-tran`
- **Tên tập**: Uống nước đá vào miệng mà sao nhói tận trán? *(Dây thần kinh sinh ba / Brain Freeze)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `goc-nghieng-tay.mjs` + `quay-mat-164.mjs`)**: Tếu (`01-Teu.png`), Chú Tư (`05-Chu-Tu.png` — bản chỉnh chuẩn `chuTuFace`/`chuTuHair` + `followTrack`).
- **Xưởng nền 2,5D (`lib_ep_v3/xuong-nen.mjs`)**: `pho` (`noon`) — **0 dùng `preset("studio")`**.
- **So sánh 3 tập gần nhất (`tap-45`, `tap-46`, `tap-47`)**:
  - Cách kể: Húp ngụm đá bào giữa trưa nắng gắt → 2 giây sau ôm trán nhăn mặt → sơ đồ dây thần kinh sinh ba nổi ngay trên nền phố trưa → Chú Tư quay sang chỉ mẹo ấn lưỡi ấm lên vòm miệng → Tếu nhấp từng ngụm nhỏ cùng Chú Tư.
  - Bối cảnh/hình ảnh: Phố cổ trưa nắng giàn hoa giấy & đèn lồng ấm; khác hẳn nhà bếp (`tap-45`), phòng khách (`tap-46`), đồi cỏ sáng (`tap-47`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:05.6 – 00:13.8` (`sh02`) — giữa phố trưa nắng gắt đầy hoa giấy, Tếu nhăn mặt ôm trán kèm tia chớp xanh trên trán tạo ngay nghịch lý thị giác *uống ở miệng nhưng đau ở đầu*.
- **Kiểm tra động từ trên MP4 (`PROMPT-SOI-HANH-DONG.md`)**: `sh01` Tếu cầm ly đá bào ống hút đỏ bằng ngón `grip` sạch; `sh02` tay Tếu chạm đúng thái dương/trán khi nhăn mặt; `sh04` `turn_hand_60f_30fps_sh04.png` (`26.29–28.29s`) xác nhận Chú Tư quay đầu mượt bằng `followTrack` qua `0°` (tóc mai ôm cong, chân mày sạch, mắt–ria mép–miệng đồng bộ); `sh05` Tếu cầm ly đá bào nhấp nhỏ bên Chú Tư.
- **Thời lượng thực**: `40,53 giây` (`1216 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `32,63 MB` / `32,631,851` bytes).
- **Giọng kể**: `gTTS/vi` đồng nhất 4 đoạn cảm xúc (`atempo=1.00x`), khớp 100% 11 dòng phụ đề + 5 SFX.
- **Đường dẫn**: `videoDauRa/tap-48-uong-nuoc-da-buot-tran.mp4`, `videoDauRa/tap-48-uong-nuoc-da-buot-tran.srt`.
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (pre-check đã đẩy bầu đầu `sh03` sang trái `x=445` và bọc 3 nhãn dark-pill tương phản cao hoàn toàn ngoài viền đầu).
- **Lỗi còn lại**: Không có.


## Tập 49 — `tap-49-tay-ngam-nuoc-nhan-nheo`
- **Tên tập**: Ngâm tay nước lâu sao đầu ngón nhăn nheo? *(Co mạch giao cảm tạo rãnh thoát nước)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `goc-nghieng-tay.mjs` + `quay-mat-164.mjs`)**: Tép (`04-Tep.png`), Na (`03-Na.png`).
- **Xưởng nền 2,5D (`lib_ep_v3/xuong-nen.mjs`)**: `sen` (`morning`) — **0 dùng `preset("studio")`**.
- **So sánh 3 tập gần nhất (`tap-46`, `tap-47`, `tap-48`)**:
  - Cách kể: Trò nhặt bi ướt hụt tay bên bến sen → ngón tay nhăn kẹp phát dính ngay → cutaway mạch máu co nhỏ & rãnh thoát nước như gai lốp xe → điều kiện dây thần kinh ngón còn nguyên vẹn → thi vớt sạch bi.
  - Bối cảnh/hình ảnh: Bến gỗ đầm sen sáng hồng; khác hẳn phòng khách (`tap-46`), đồi cỏ (`tap-47`), phố trưa (`tap-48`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:01.0 – 00:06.0` (`sh01`) — chậu nước cùng viên bi xanh đặt ngay giữa bến gỗ đầm sen sáng thể hiện trực tiếp cảnh nhặt bi trơn trượt.
- **Kiểm tra động từ trên MP4 (`PROMPT-SOI-HANH-DONG.md`)**: `sh02` `turn_hand_60f_30fps_sh02.png` (`6.77–8.77s`) xác nhận Tép kẹp viên bi xanh mượt bằng `grip` `pinch`, tách rõ khoảng cách với ô inset `BÁM CHẮC!`; `sh03` mạch đỏ co lại tạo rãnh thoát nước, chữ `= rãnh` không lỗi font.
- **Thời lượng thực**: `44,07 giây` (`1322 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `27,07 MB` / `27,074,126` bytes).
- **Giọng kể**: `gTTS/vi@1.06x` đồng nhất 4 đoạn (`atempo=1.00x`, do `edge-tts` rớt kết nối `1006`), khớp 100% 12 dòng phụ đề + 5 SFX.
- **Đường dẫn**: `videoDauRa/tap-49-tay-ngam-nuoc-nhan-nheo.mp4`, `videoDauRa/tap-49-tay-ngam-nuoc-nhan-nheo.srt`.
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (pre-check đã đưa chậu nước vào `sprite()`, nới margin ô inset `sh02`, đổi `→` sang `=`).
- **Lỗi còn lại**: Không có.


## Tập 50 — `tap-50-co-tu-cung-minh-khong-buon`
- **Tên tập**: Sao người khác cù cười sặc sụa, tự cù lại không buồn? *(Tiểu não & Efference Copy)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `goc-nghieng-tay.mjs` + `quay-mat-164.mjs`)**: Tếu (`01-Teu.png`), Kính (`02-Kinh.png`).
- **Xưởng nền 2,5D (`lib_ep_v3/xuong-nen.mjs`)**: `lop` (`morning`) — **0 dùng `preset("studio")`**.
- **So sánh 3 tập gần nhất (`tap-47`, `tap-48`, `tap-49`)**:
  - Cách kể: Tình huống đối đáp hài giờ ra chơi → Tếu tự cù mặt tỉnh bơ `0% BUỒN CƯỜI!` → cutaway tiểu não bắn bản sao lệnh `"Tay mình đấy!"` → điều kiện trễ >0,2s qua tay máy → Tếu đòi cù lại Kính.
  - Bối cảnh/hình ảnh: Lớp học sáng bảng phấn xanh; khác hẳn đồi cỏ (`tap-47`), phố trưa (`tap-48`), bến sen (`tap-49`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:05.4 – 00:11.2` (`sh02`) — trước bảng phấn xanh lớp học, Tếu tự chọc vào sườn với nét mặt hoàn toàn tỉnh bơ đối lập hẳn tiếng cười `HA HA HA!!` ở `sh01`.
- **Kiểm tra động từ trên MP4 (`PROMPT-SOI-HANH-DONG.md`)**: `sh01` tay Kính vươn chạm sườn Tếu cười tít; `sh02` `turn_hand_60f_30fps_sh02.png` (`5.94–7.94s`) xác nhận tay Tếu tự chạm sườn mượt 60 khung, cổ tay liền mạch.
- **Thời lượng thực**: `40,50 giây` (`1215 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `12,09 MB` / `12,085,315` bytes).
- **Giọng kể**: `gTTS/vi@1.06x` đồng nhất 4 đoạn (`atempo=1.00x`), khớp 100% 11 dòng phụ đề + 5 SFX.
- **Đường dẫn**: `videoDauRa/tap-50-co-tu-cung-minh-khong-buon.mp4`, `videoDauRa/tap-50-co-tu-cung-minh-khong-buon.srt`.
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** ngay lượt render đầu tiên.
- **Lỗi còn lại**: Không có.


## Tập 51 — `tap-51-cat-hanh-tay-chay-nuoc-mat`
- **Tên tập**: Sao cắt hành tây cay xè chảy nước mắt? *(Khí `syn-propanethial-S-oxide`)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `goc-nghieng-tay.mjs` + `quay-mat-164.mjs`)**: Chú Tư (`05-Chu-Tu.png` — đúng chuẩn `chuTuFace`/`chuTuHair` + `followTrack`), Cô Sáu (`06-Co-Sau.png`).
- **Xưởng nền 2,5D (`lib_ep_v3/xuong-nen.mjs`)**: `lang` (`morning`) — **0 dùng `preset("studio")`**.
- **So sánh 3 tập gần nhất (`tap-48`, `tap-49`, `tap-50`)**:
  - Cách kể: Thái hành trên hiên làng → nước mắt giàn giụa hài hước → cutaway dao phá tế bào sinh khí bay lên tuyến lệ → 3 mẹo thực tế (ướp lạnh, dao sắc, quạt gió) → Chú Tư thái củ lạnh êm ru quay sang cười hiền.
  - Bối cảnh/hình ảnh: Đường làng cổng ngói lũy tre sáng sớm; khác hẳn phố trưa (`tap-48`), bến sen (`tap-49`), lớp học (`tap-50`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:00.5 – 00:06.2` (`sh01`) — bàn gỗ thái hành tây đặt ngay trước cổng ngói đường làng thoáng gió, nơi Chú Tư vừa hạ dao đã thấy hơi cay bay lên.
- **Kiểm tra động từ trên MP4 (`PROMPT-SOI-HANH-DONG.md`)**: `sh01` dao đặc sắc thái đúng củ hành trên bàn gỗ; `sh02` giọt lệ xanh sạch ngay dưới mắt Chú Tư; `sh05` `turn_hand_60f_30fps_sh05.png` (`37.60–39.60s`) xác nhận Chú Tư `followTrack` quay đầu qua `0°` mượt, tóc mai ôm cong, ria mép/mắt/miệng đồng bộ khi cầm lát hành lạnh.
- **Thời lượng thực**: `45,10 giây` (`1353 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `21,77 MB` / `21,767,537` bytes).
- **Giọng kể**: `gTTS/vi@1.06x` đồng nhất 4 đoạn (`atempo=1.02x`), khớp 100% 12 dòng phụ đề + 5 SFX.
- **Đường dẫn**: `videoDauRa/tap-51-cat-hanh-tay-chay-nuoc-mat.mp4`, `videoDauRa/tap-51-cat-hanh-tay-chay-nuoc-mat.srt`.
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (pre-check đã đưa bàn hành vào `sprite()`, nâng giọt lệ `y=-268`, đổi `→` sang `=` và dùng `d.poly` lấp đầy lưỡi dao).
- **Lỗi còn lại**: Không có.


## Tập 52 — `tap-52-hat-xi-nham-mat-vang-nhan-cau`
- **Tên tập**: Hắt xì sao mắt tự nhắm, có thật mở mắt sẽ văng nhãn cầu? *(Phản xạ thân não & 6 cơ ngoại nhãn)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `goc-nghieng-tay.mjs` + `quay-mat-164.mjs`)**: Tếu (`01-Teu.png` + `followTrack`), Na (`03-Na.png`).
- **Xưởng nền 2,5D (`lib_ep_v3/xuong-nen.mjs`)**: `tram` (`sunset`) — **0 dùng `preset("studio")`**.
- **So sánh 3 tập gần nhất (`tap-49`, `tap-50`, `tap-51`)**:
  - Cách kể: Gió bụi thổi qua trạm buýt → hắt xì nhắm mắt → lo lắng hỏi tin đồn văng nhãn cầu → cutaway phản xạ thân não → bác bỏ tin đồn bằng 6 cơ ngoại nhãn (`HOÀN TOÀN SAI!`) → thói quen che khuỷu tay lịch sự.
  - Bối cảnh/hình ảnh: Trạm xe buýt hoàng hôn cam tím có xe buýt chạy qua; khác hẳn bến sen (`tap-49`), lớp học (`tap-50`), đường làng (`tap-51`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:01.6 – 00:03.6` (`sh01`) — ngay tại trạm buýt chiều gió bụi, Tếu giơ khuỷu tay che mặt hắt xì mắt nhắm tịt trong khi xe buýt lăn qua phía sau.
- **Kiểm tra động từ trên MP4 (`PROMPT-SOI-HANH-DONG.md`)**: `sh01/05` tay nâng cao che trước miệng/cằm rõ ràng; `sh02` `turn_hand_60f_30fps_sh02.png` (`8.59–10.59s`) xác nhận Tếu `followTrack` quay đầu mượt hỏi Na không lỗi nét mặt.
- **Thời lượng thực**: `45,13 giây` (`1354 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `15,96 MB` / `15,963,356` bytes).
- **Giọng kể**: `gTTS/vi@1.06x` đồng nhất 4 đoạn (`atempo=1.04x`), khớp 100% 12 dòng phụ đề + 5 SFX.
- **Đường dẫn**: `videoDauRa/tap-52-hat-xi-nham-mat-vang-nhan-cau.mp4`, `videoDauRa/tap-52-hat-xi-nham-mat-vang-nhan-cau.srt`.
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (pre-check đã nâng tay che khuỷu `y=-242` ở `sh01/05`).
- **Lỗi còn lại**: Không có.


## Tập 53 — `tap-53-nuoc-bien-man-song-khong-man`
- **Tên tập**: Sông ngọt đổ ra biển triệu năm, sao biển vẫn mặn chát? *(Phong hóa đá & bốc hơi giữ muối)*
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `goc-nghieng-tay.mjs` + `quay-mat-164.mjs`)**: Chú Tư (`05-Chu-Tu.png` — đúng chuẩn `chuTuFace`/`chuTuHair` + `followTrack`), Tép (`04-Tep.png` — dạo biển bằng `drawFrame('di', 3)`).
- **Xưởng nền 2,5D (`lib_ep_v3/xuong-nen.mjs`)**: `bien` (`sunset`) — **0 dùng `preset("studio")`**.
- **So sánh 3 tập gần nhất (`tap-50`, `tap-51`, `tap-52`)**:
  - Cách kể: Nghịch sóng nếm trúng nước biển nhăn mặt `"MẶN CHÁT!!"` → quay hỏi Chú Tư → cutaway vòng tuần hoàn mưa CO2 bào mòn đá → nắng chỉ bốc hơi H2O bỏ lại muối → đối chiếu ~3,5% vs Biển Chết ~30–34% → thong thả dạo biển hoàng hôn.
  - Bối cảnh/hình ảnh: Bờ biển cát vàng hoàng hôn có hải đăng, dừa, dù sọc, sao biển; khác hẳn lớp học (`tap-50`), đường làng (`tap-51`), trạm buýt (`tap-52`).
- **Mốc thời gian bối cảnh trực tiếp kể chuyện**: `00:37.8 – 00:45.0` (`sh05`) — khung cảnh bờ biển hoàng hôn ấm áp với hải đăng sáng đèn khi Tép bước đi tự nhiên (`drawFrame('di', 3)`) cạnh Chú Tư.
- **Kiểm tra động từ trên MP4 (`PROMPT-SOI-HANH-DONG.md`)**: `sh01` Tép chấm giọt nước biển đưa lên miệng nhăn mặt; `sh02` `turn_hand_60f_30fps_sh02.png` (`7.39–9.39s`) xác nhận Chú Tư `followTrack` quay qua `0°` mượt, tóc mai/chân mày/ria mép/miệng sạch; `sh03` vạch bay hơi nằm gọn dưới `Bốc hơi CHỈ H2O`; `sh05` dáng đi `drawFrame('di', 3)` mượt.
- **Thời lượng thực**: `45,10 giây` (`1353 khung @ 30 fps`, `1080 × 1920`, H.264 + AAC stereo 48 kHz, `20,39 MB` / `20,387,820` bytes).
- **Giọng kể**: `gTTS/vi@1.06x` đồng nhất 4 đoạn (`atempo=1.15x`), khớp 100% 11 dòng phụ đề + 5 SFX.
- **Đường dẫn**: `videoDauRa/tap-53-nuoc-bien-man-song-khong-man.mp4`, `videoDauRa/tap-53-nuoc-bien-man-song-khong-man.srt`.
- **Kết quả tự kiểm tra QA (12/12 tiêu chí)**: **ĐẠT** (pre-check đã đổi `CO₂`/`H₂O` sang `CO2`/`H2O`, lấp đầy núi bằng `d.poly`, nâng `Bốc hơi CHỈ H2O` lên `y=560`).
- **Lỗi còn lại**: Không có.
