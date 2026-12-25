# Hướng Dẫn Chạy Dự Án Hội Người Que Trên Cloud & Điều Khiển Từ Điện Thoại (Redmi Note 8)

Tài liệu này giúp bạn đưa dự án **Hội Người Que** lên **Antigravity Web (`antigravity.google`)** để chạy bằng **Remote Agent** trên máy chủ Linux của Google — **tắt máy tính cá nhân vẫn chạy được**, và có thể nhắn lệnh trực tiếp từ **Redmi Note 8** (không phải tải Node, Python, FFmpeg hay HyperFrames về điện thoại).

---

## 1. Bản đồ cấu trúc dự án (Mỗi file làm gì?)

> Phần này viết rõ để cả bạn lẫn Gemini / Antigravity Remote Agent đọc là hiểu ngay toàn bộ hệ thống và không làm hỏng tài nguyên gốc.

### A. Luật bất biến & quy trình sản xuất (Agent PHẢI đọc trước khi làm)
- `AGENTS.md`: Luật gốc bất biến của dự án — cấm sửa tài nguyên gốc, bắt buộc kiểm duyệt kịch bản, dựng bối cảnh 2,5D, dùng góc nghiêng & cận bàn tay, QA 12/12 và tự đăng Google Drive (`Hoi-Nguoi-Que`, ID `1rYL7P8ByRm4VU2r2NQAQgdmycFqJunda`, chia sẻ `reader` cho `colangiothoi2k5@gmail.com`).
- `PROMPT-QUY-TAC-KICH-BAN.md`: Quy tắc biên kịch sáng tạo — chống lặp công thức, nhân vật có động cơ, kiểm tra logic nguyên nhân–kết quả, kiểm chứng kiến thức kèm nguồn.
- `PROMPT-DAO-DIEN-BOI-CANH.md`: Quy tắc đạo diễn bối cảnh 2,5D (tiền cảnh – trung cảnh – hậu cảnh, parallax, ánh sáng) và đa dạng góc máy (WS, MS, CU, ECU, POV, OTS).
- `PROMPT-GOC-NGHIENG-CAN-TAY.md`: Quy tắc xoay đầu `-90°..+90°` cho cả 6 nhân vật, quy tắc riêng Chú Tư, 6 kiểu bàn tay có ngón (`hold`, `cap`, `pinch`, `point`, `press`, `open`) và camera cận thao tác.
- `PROMPT-LAM-TAP-TIEP-THEO.md`: Checklist tổng hợp từ lúc chọn chủ đề đến lúc xuất MP4, QA 12/12, ghi nhật ký và đẩy Google Drive.
- `QUY-TAC-MUSE-V2.md` & `BAT-DAU.md`: Tài liệu nền tảng về 164 động tác, 6 nhân vật và quy chuẩn V2.
- `.agents/skills/hoi-nguoi-que-viral-story/SKILL.md`: Skill biên kịch, kiểm duyệt 5 câu hỏi người xem khó tính và lập Storyboard/Shot List.
- `.agents/skills/hoi-nguoi-que-video-pipeline/SKILL.md`: Skill dựng phim 9:16 `30 fps`, thu giọng `Sulafat`, ghép HyperFrames và cổng QA 12/12.

### B. Tài nguyên gốc & thư viện dựng phim (TUYỆT ĐỐI KHÔNG SỬA ẢNH GỐC)
- `Dan-nguoi-que/` (`01-Teu.png` .. `06-Co-Sau.png`): Tạo hình gốc 6 nhân vật (`Tếu`, `Kính`, `Na`, `Tép`, `Chú Tư`, `Cô Sáu`). **Bất biến 100%.**
- `hanh-dong-v3.mjs`: Khung xương và chuyển động 6 nhân vật bản V3 (đã sửa lỗi tay `swingArms`/`farArm`). Mọi tập mới bắt buộc import từ đây (không sửa `hanh-dong.mjs` cũ).
- `lib_ep_v3/goc-nghieng-tay.mjs`: Thư viện xoay mặt 5 góc & liên tục (`faceSide`, `drawSide`, bản chuẩn `chuTuFace`/`chuTuHair`), bàn tay có ngón (`grip`, `armTo`) và camera cận thao tác (`camera`, `frameHands`, `easeIn`, `between`).
- `mau-goc-nghieng-tay/`: Ảnh & video mẫu chuẩn tham chiếu (`Chu-Tu-5-goc.png`, `goc-nhin-6-nhan-vat.png`, `canh.mjs`).
- `lib_ep_v3/sulafat_tts.py`: Bộ thu giọng tiếng Việt Gemini `Sulafat` theo các đoạn cảm xúc, đo cao độ `F0`, tự ghép SFX/BGM và xuất `timings.json`, `.srt`, `master_audio.wav`. *(Đã hỗ trợ tự nhận diện `ffmpeg` trên cả Windows lẫn Linux Cloud.)*
- `lib_ep_v3/hf_builder.py`: Tự động sinh dự án HyperFrames `1080 × 1920` `30 fps` từ `timings.json`, nền CSS 2,5D và các clip `.webm`.
- `tap-01-noi-doi-cinema/hf-project/assets/fonts/BeVietnamPro-ExtraBold.ttf`: Phông chữ tiếng Việt chuẩn cho phụ đề & nhãn trong video.

### C. Lịch sử sản xuất & cấu hình chạy Cloud
- `nhat-ky-tap.md`: Nhật ký toàn bộ các tập đã làm (hiện đã tới `tap-28`). Agent đọc 3 tập cuối ở đây để biết số tập tiếp theo và tránh lặp chủ đề/bối cảnh/cách kể.
- `tap-XX-<ten-tap>/`: Mỗi tập nằm trong 1 thư mục riêng gồm `kich-ban.md`, `epXX_spec.py`, `render_clips_v2.mjs` (làm mẫu chuẩn có thể xem `tap-25-to-giay-can-nuoc/` hoặc `tap-26-qua-cam-noi-chim/`).
- `package.json`: Khai báo thư viện Node (`@napi-rs/canvas`).
- `.gitignore`: Loại trừ các file nặng/tạm (`.mp4`, `.webm`, `.wav`, `node_modules/`, `qa_v2/`) khi đẩy lên GitHub nhưng giữ nguyên ảnh gốc, phông chữ và code.
- `.agents/environment.json` & `scripts/setup_cloud.sh`: Script tự động cài `ffmpeg`, `@napi-rs/canvas`, `hyperframes`, `google-genai`, `edge-tts` trên máy chủ Linux cloud của Antigravity.

---

## 2. Cách cài đặt & chạy từ điện thoại Redmi Note 8 (4 bước)

> Yêu cầu: Tài khoản có gói **Google AI Pro** hoặc **Google AI Ultra** (để dùng Remote Agents / Cloud Automations trên `antigravity.google`).

1. **Đẩy dự án lên GitHub** *(làm 1 lần trên máy tính Windows)*:
   - Tạo 1 repo mới trên GitHub (chọn **Private** cho riêng tư), ví dụ `hoi-nguoi-que-antigravity`.
   - Mở PowerShell tại thư mục `d:\video\Hoi-nguoi-que-Antigravity`, chạy:
     ```powershell
     git init
     git add .
     git commit -m "Init Hoi Nguoi Que cloud-ready repo"
     git branch -M main
     git remote add origin https://github.com/<ten-github-cua-ban>/hoi-nguoi-que-antigravity.git
     git push -u origin main
     ```
   - Nhờ có `.gitignore`, dung lượng đẩy lên rất nhẹ (chỉ gồm code, tài nguyên gốc và phông chữ).

2. **Kết nối repo trên Antigravity Web (`antigravity.google`)**:
   - Mở **Chrome** trên Redmi Note 8 (nếu giao diện chật thì bật *"Trang web cho máy tính"* ở menu 3 chấm).
   - Đăng nhập `antigravity.google` → chọn repo GitHub vừa tạo.
   - Antigravity sẽ tự đọc `.agents/environment.json` và chạy `scripts/setup_cloud.sh` để cài môi trường trên cloud.

3. **Cài khóa API & Google Drive (chỉ làm 1 lần)**:
   - Vào **Project Settings → Environment / Network Secrets**, thêm biến môi trường:
     - `GEMINI_API_KEY` = khóa Gemini API của bạn (tuyệt đối không lưu khóa này vào GitHub).
   - Bật & đăng nhập plugin **Google Drive** bằng tài khoản `nhitrahehehe@gmail.com` để agent tự đẩy MP4 vào thư mục `Hoi-Nguoi-Que` (`1rYL7P8ByRm4VU2r2NQAQgdmycFqJunda`).

4. **Nhắn lệnh trên Redmi Note 8 & xem video trên Google Drive**:
   - Dán một trong các prompt mẫu bên dưới vào khung chat trên `antigravity.google`.
   - Bạn có thể tắt máy tính, khóa màn hình điện thoại; làm xong agent sẽ tự đẩy MP4 lên Google Drive để bạn mở xem ngay trên app Drive của Redmi Note 8.

---

## 3. Bộ Prompt mẫu sẵn để copy-paste

### Prompt 1 — Tạo 2 tập mới hoàn chỉnh (khuyên dùng mỗi lượt)
```text
Hãy đọc kỹ AGENTS.md, HUONG-DAN-CHAY-CLOUD-DIEN-THOAI.md, PROMPT-LAM-TAP-TIEP-THEO.md và 3 tập gần nhất trong nhat-ky-tap.md.

Sản xuất hoàn chỉnh 2 tập Hội Người Que mới nối tiếp số tập hiện tại:
1. Chọn 2 chủ đề đời thường/khoa học thú vị khác hẳn 3 tập gần nhất, xoay vòng cặp diễn viên và thiết kế bối cảnh 2,5D riêng.
2. Viết kich-ban.md (có kiểm chứng nguồn + phản biện 5 câu người xem khó tính) và epXX_spec.py (Single Source of Truth).
3. Thu giọng tiếng Việt Gemini Sulafat bằng lib_ep_v3/sulafat_tts.py (nếu Gemini TTS free-tier chạm hạn mức ngày thì tự dùng fallback edge-tts vi-VN-HoaiMyNeural), nghe kiểm chứng từng đoạn khớp 100% phụ đề.
4. Viết render_clips_v2.mjs dùng hanh-dong-v3.mjs và lib_ep_v3/goc-nghieng-tay.mjs (faceSide/drawSide, grip/armTo, camera/frameHands, lưu ý góc d.tr() tính bằng độ, không dùng ký tự mũi tên → thiếu glyph). Nếu chạy trên Linux thì tự lấy ffmpeg từ PATH.
5. Pre-check hình clip trước khi render HyperFrames 1080x1920 30fps (check --json phải 0 error).
6. Chạy đủ QA 12/12 (contact sheet 2fps, dải 60 khung 30fps quanh thao tác tay/quay đầu chính, 5 ảnh full-res, nghe trọn mp4_audio.mp3). Tự sửa và render lại nếu còn bất kỳ lỗi nào.
7. Chép MP4 + SRT vào videoDauRa/, cập nhật nhat-ky-tap.md, rồi tải MP4 lên Google Drive thư mục Hoi-Nguoi-Que (1rYL7P8ByRm4VU2r2NQAQgdmycFqJunda) với quyền xem reader cho colangiothoi2k5@gmail.com (không bật --type anyone).

Tự thực hiện trọn gói không cần hỏi xác nhận giữa chừng.
```

### Prompt 2 — Hẹn lịch chạy tự động mỗi 5 tiếng (khớp chu kỳ reset quota 5h)
Gõ lệnh `/automation` trên `antigravity.google` rồi chọn:
- **Chu kỳ (Cadence)**: Custom cron `CRON_TZ=Asia/Ho_Chi_Minh 0 */5 * * *` (chạy lúc `00:00, 05:00, 10:00, 15:00, 20:00` giờ VN).
- **Nội dung (Prompt)**: Dán nguyên **Prompt 1** ở trên (đổi `2 tập` thành `1 tập` hoặc `2 tập` tùy hạn mức tuần bạn muốn phân bổ).

### Prompt 3 — Sửa riêng 1 tập khi xem trên Drive thấy chưa ưng
```text
Xem lại tập <ma-tap> (ví dụ tap-28-dong-xu-bien-mat). Sửa đúng các điểm sau:
- <mô tả lỗi 1>
- <mô tả lỗi 2>
Chỉ re-render những clip bị ảnh hưởng bằng CLI filter của render_clips_v2.mjs, dựng lại HyperFrames MP4, soi lại ảnh full-res tại đúng mốc đã sửa rồi cập nhật lại tệp MP4 lên Google Drive thư mục 1rYL7P8ByRm4VU2r2NQAQgdmycFqJunda.
```

---

## 4. Lưu ý vận hành 24/7
- **Hạn mức giọng đọc TTS**: Gemini TTS miễn phí giới hạn `10 request/ngày/model`. Nếu chạy tự động nhiều tập/ngày, hãy dùng khóa Gemini trả phí hoặc giữ quy tắc fallback sang `edge-tts` (`vi-VN-HoaiMyNeural`) trong Prompt 1.
- **Hạn mức tuần của Antigravity**: Nên đặt mỗi phiên 5 giờ tạo **1–2 tập** để chạy bền bỉ cả tuần mà không sớm chạm trần tuần.
