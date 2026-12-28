---
name: hoi-nguoi-que-video-pipeline
description: >-
  End-to-end 9:16 30fps production, mandatory critical-viewer script review gate,
  2.5D cinematic staging, dynamic camera directing, hanh-dong-v3.mjs animation,
  multi-angle head turns & articulated hands (lib_ep_v3/goc-nghieng-tay.mjs),
  expressive Vietnamese Sulafat TTS, HyperFrames rendering, and strict visual &
  logic QA workflow for Hội Người Que. Use whenever reviewing scripts before TTS,
  staging scenes, building 2.5D parallax/lighting, rendering clips, assembling
  HyperFrames, or QA-checking an episode in this project.
---

# Quy trình Dựng Phim 2,5D, Kiểm Duyệt Kịch Bản, Đạo Diễn Camera & Tự Kiểm Tra QA Hội Người Que

Áp dụng cùng `PROMPT-QUY-TAC-KICH-BAN.md`, `PROMPT-DAO-DIEN-BOI-CANH.md`, `PROMPT-GOC-NGHIENG-CAN-TAY.md`, `PROMPT-LAM-TAP-TIEP-THEO.md` và `QUY-TAC-MUSE-V2.md` cho mọi tập dọc 9:16 (`1080 × 1920`, `30 fps`).

## Công cụ cục bộ trong dự án
- **FFmpeg / FFprobe**: `.tools/ffbin/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe` và `@ffprobe-installer/win32-x64/ffprobe.exe` (truyền qua `HYPERFRAMES_FFMPEG_PATH` và `HYPERFRAMES_FFPROBE_PATH`).
- **Đóng gói YouTube (tùy chọn tham khảo, không để ép khuôn lời kể)**: `.tools/yt-script/title.py`, `.tools/yt-script/hookscore.py`.
- **Bộ dựng dùng chung V3**:
  - `hanh-dong-v3.mjs`: khung xương & chuyển động 6 nhân vật gốc (bản sửa tay `swingArms`/`farArm`).
  - `lib_ep_v3/goc-nghieng-tay.mjs`: thư viện góc nhìn nhân vật `-90°..+90°` (`faceSide`, `drawSide`, `angledHead`, `glassesPoint`), bản chỉnh sửa riêng cho Chú Tư (`chuTuFace`, `chuTuHair`), bàn tay có ngón & khớp tay (`grip`, `armTo`) và camera cận thao tác (`camera`, `frameHands`, `easeIn`, `between`). Tham chiếu mẫu chuẩn tại `mau-goc-nghieng-tay/` (`Chu-Tu-5-goc.png`, `Chu-Tu-quay-dau.mp4`, `goc-nhin-6-nhan-vat.png`, `Goc-nghieng-va-can-tay-18-22.mp4`, `canh.mjs`).
  - `lib_ep_v3/xuong-nen.mjs`: Xưởng nền 2,5D (`render`, `preset`, 6 lớp `far → midbg → floor → mid → fg → light`, `sprite`, `shadow`, `point`, `block`, 7 chế độ máy & 4 thời điểm) — dùng trực tiếp để đặt nhân vật và đạo cụ cùng hệ tọa độ phối cảnh 2,5D; tự viết code mở rộng nền mới khi cần, không dùng nguyên xi cùng một nền cho nhiều tập. Tham chiếu `PROMPT-XUONG-NEN.md` và `xuong-nen/Bo-nen.jpg`.
  - `lib_ep_v3/sulafat_tts.py`: thu giọng `Sulafat` theo các đoạn cảm xúc, đo F0/RMS, ghép SFX/BGM/SRT.
  - `lib_ep_v3/hf_builder.py`: dựng HyperFrames hỗ trợ sân khấu full-frame `1080 × 1920`, 5 lớp chiều sâu 2,5D + ánh sáng + chế độ soi sạch không chữ.
- **Phông phụ đề**: `BeVietnamPro-ExtraBold.ttf`.

---

## Bước 1 — Chốt Kịch Bản, Bối Cảnh & CỔNG KIỂM DUYỆT KỊCH BẢN BẮT BUỘC (`hoi-nguoi-que-viral-story`)
1. Thực hiện trọn vẹn skill `hoi-nguoi-que-viral-story` và đọc đồng thời `PROMPT-QUY-TAC-KICH-BAN.md` + `PROMPT-DAO-DIEN-BOI-CANH.md`.
2. Soi **lời kể lẫn hình ảnh thực tế** của **3 tập gần nhất trong `videoDauRa/`**; ghi rõ cả **cách kể** lẫn **bố cục cũ** cần tránh vào `kich-ban.md`.
3. **CỔNG CHẶN BẮT BUỘC (KHÔNG ĐƯỢC BỎ QUA TRƯỚC KHI TẠO GIỌNG VÀ DỰNG HÌNH)**:
   - Tự đóng vai **người xem khó tính** kiểm duyệt toàn bộ `kich-ban.md`:
     - Nhân vật có mục tiêu, động cơ, suy nghĩ và hành động dẫn tới kết quả chưa?
     - Thử bỏ nguyên nhân đã nêu: kết quả còn xảy ra không? Các sự việc nối nhau đã tách đúng nguyên nhân chưa?
     - Kiến thức thực tế & điều kiện áp dụng đã kiểm chứng, lưu nguồn vào `kich-ban.md` và đưa điều kiện cần thiết vào lời/hình chưa?
     - Lời dẫn đã tự nhiên như kể cho bạn bè chưa (không câu nối giáo trình, không lặp lại tình huống nếu không có thông tin mới, không mặc định kết bằng lời khuyên hay câu hỏi tương tác)?
     - Từng câu có khớp 100% với hình dự định dựng không, và có nhãn nào bật mí trước khi khán giả kịp tự quan sát không?
   - **Chỉ được gọi bước thu giọng TTS và viết mã dựng khi đã sửa sạch mọi lỗi logic/lặp và chốt lời kể Single Source of Truth** (`assert " ".join(subs) == text`).

---

## Bước 2 — Giọng Kể Có Hồn & Đo Thời Gian Làm Mốc Dựng
1. **Viết liền mạch trước, chia đoạn thu âm sau**:
   - Giọng kể ưu tiên là Gemini `Sulafat` (`lib_ep_v3/sulafat_tts.py`). Chia lời đã duyệt thành các đoạn cảm xúc liền mạch (thường 3–5 đoạn tùy câu chuyện; 4 đoạn là cách thu âm để giữ ngữ điệu tự nhiên, **không phải khuôn chia 4 khúc kịch bản cứng**).
   - Chỉ dẫn phong cách thật ngắn (`≤ 6–8 từ`, tránh từ mô phỏng tiếng động để không bị đọc lọt vào audio). Dùng cùng 1 model cho toàn tập để đồng nhất chất giọng; chỉ rơi về `gTTS` khi hết hoàn toàn hạn mức API.
2. **Đo & nghe kiểm tra bản thu ngay lập tức**:
   - Kiểm tra độ biến thiên cao độ (`F0 std ≥ 2,2 st`, `span ≥ 5,0 st`), nghe trực tiếp toàn bộ WAV xác nhận 0 từ chỉ dẫn lọt vào, 0 lỗi phát âm, khớp 100% từng từ.
   - **Không ép thời lượng về mốc cứng 52 giây**: Thời lượng video đi theo nhịp tự nhiên của câu chuyện (ngắn gọn thì kết gọn; cần thêm diễn biến thì cho dài hơn — 60–120s hoặc hơn). Chỉ chỉnh `atempo` nhẹ tự nhiên (`1,00–1,12x`, giữ nguyên cao độ) nếu giọng gốc hơi chậm; không nén tốc độ bất thường chỉ để nhét vừa khung 52s.
   - Xuất đồng thời `voice_full.wav`, `timings.json`, `<ma-tap>.srt` và `master_audio.wav` (nhạc nền hạ nhỏ không lấn lời + SFX đặt đúng khung xảy ra hành động, chủ động chừa khoảng nghỉ ngắn ở chỗ bất ngờ để tiếng động tự kể).
3. **Hoàn thiện bảng Storyboard & Shot List trong `kich-ban.md`** theo mốc thời gian thực vừa đo trước khi viết mã dựng. **Số cú máy đi theo diễn biến câu chuyện** (không mặc định 12 cú máy; một câu kể có thể đi qua nhiều cú máy hoặc một hành động câm có thể đứng riêng một cú máy).

---

## Bước 3 — Dựng Hoạt Ảnh V3 & Không Gian 2,5D Có Chiều Sâu

### 3A. Quy tắc bất biến về 6 nhân vật, `hanh-dong-v3.mjs` & `lib_ep_v3/goc-nghieng-tay.mjs`
- Giữ nguyên `hanh-dong.mjs` và 6 ảnh gốc trong `Dan-nguoi-que/`.
- Nhập trực tiếp `prepare, cast, drawFrame, body, joints, solve, person, pencil, swingArms` từ `../hanh-dong-v3.mjs` và `faceSide, drawSide, grip, armTo, camera, frameHands, glassesPoint, easeIn, between` từ `../lib_ep_v3/goc-nghieng-tay.mjs`. Không dùng `_engine_bridge.mjs` cũ, không tái sử dụng clip cũ, không dùng mù quáng `--props true` khi có đạo cụ thừa hoặc animation lặp.
- Khi tự dựng dáng `di`, `chay`, `rut`, `marathon`, `thang`: đặt thân & chân trước → gọi `swingArms(p, phase, kind)` → gọi `faceSide(p, yaw, {feet: false})` cùng chiều di chuyển (nếu nhìn chếch/nghiêng) → gọi `solve(p)`. Giữ đúng thứ tự lớp `farArm` (tay xa sau áo) → thân áo → tay gần → đầu kể cả khi lật ngang (`flipX`).
- **Góc nhìn nhân vật 5 góc & quay đầu liên tục (`faceSide()`, `drawSide()`)**:
  - Áp dụng cho cả 6 nhân vật: hỗ trợ chính diện (`person`), chếch trái/phải (`35–60°` khi cần đọc cả mắt lẫn hành động), nghiêng trái/phải (`75–90°` khi cần thấy hướng đẩy/kéo/nhìn/chỉ) và quay đầu liên tục từ `-90°` đến `+90°` (`yaw` dương nhìn phải màn hình, âm nhìn trái).
  - Mắt, chân mày, miệng, tóc, kính, mũ và ria mép tự đổi vị trí theo góc quay; bộ phận phía xa thu nhỏ và khuất dần theo phối cảnh. Khi nhân vật nhìn sang người khác hoặc thao tác với đồ vật, chỉnh `p.f.look` / `p.f.down` hướng đúng mục tiêu — **không để nhân vật luôn nhìn thẳng vào màn hình**.
  - **Quy tắc riêng của Chú Tư** (đã chỉnh chuẩn trong `lib_ep_v3/goc-nghieng-tay.mjs`, đối chiếu `mau-goc-nghieng-tay/Chu-Tu-5-goc.png` & `Chu-Tu-quay-dau.mp4`): tóc mai ôm theo đường cong của đầu; góc chếch vẫn thấy một phần tóc mai phía xa; góc nghiêng hoàn toàn chỉ thấy tóc mai phía gần; chân mày không chạm tóc hoặc viền đầu; mắt, ria mép và miệng xoay đồng bộ trên cùng trục mặt; miệng luôn cân đối bên dưới ria mép; ria mép không xuyên ra ngoài khuôn mặt; giữ đúng tạo hình khi cười, nói chuyện, ngạc nhiên, nhắm mắt và quay đầu.
- **Chuyển động bàn tay có ngón & khớp tay (`grip()`, `armTo()`)**:
  - Dùng `drawSide(d, p, j, {hideArms: [0] | [1] | [0,1]})` để ẩn cánh tay mặc định tại vai `j.a` / `j.b`, rồi vẽ lại bằng `armTo(d, shoulder, hand, {bend, elbow, len, width, far})` và `grip([x, y], {kind, angle, size, flip, close})` (tọa độ truyền vào `grip` là **điểm tiếp xúc**, không phải cổ tay).
  - 6 kiểu bàn tay có sẵn: `hold` (cầm, giữ đồ vật), `cap` (nắm và vặn nắp), `pinch` (kẹp bằng ngón tay), `point` (chỉ bằng ngón trỏ), `press` (ấn, đẩy/tì đồ vật), `open` (mở bàn tay). Khi cần hành động mới, mở rộng thư viện bằng code và giữ đúng phong cách tạo hình hiện tại (nét đen bo tròn, không phá vỡ style gốc).
  - **Quy trình bắt buộc cho mọi thao tác tay quan trọng**: **Đưa tay tới → tiếp xúc → khép ngón (`close: 0→1`) → tác động lực → đồ vật thay đổi → thả tay → phản ứng của nhân vật**. Trước khi chạm, các ngón mở; khi đã nắm, điểm tiếp xúc đi cùng vật tới lúc thả; tay giữ đứng vững khi tay kia xoay/kéo.
  - Thứ tự lớp khi cầm vật: vẽ `tay.back(d)` → vẽ vật → vẽ `tay.front(d)` để ngón ôm qua mép vật; khi chỉ hoặc tì lên bề mặt, gọi `tay.draw(d)`. Tuyệt đối **không để đồ vật tự di chuyển khi tay chưa chạm vào**, không để bàn tay xuyên vật thể, chồng lên nhau, tách khỏi cổ tay hoặc lộ bàn tay cũ.
- **Camera cận thao tác (`camera()`, `frameHands()`)**:
  - Chủ động thiết kế chuỗi góc máy cho thao tác tay quan trọng: **góc trung** thấy nhân vật chuẩn bị → **tiến gần hoặc cắt sang cảnh cận** → **cảnh đặc tả** thấy rõ ngón tay và điểm tiếp xúc → **bám theo** chuyển động tay và đồ vật → **giữ hình đủ lâu** để người xem nhận ra kết quả → **chuyển sang biểu cảm/phản ứng** khi phù hợp.
  - Tính khung cận bằng `frameHands(points, {margin, safeWidth, safeHeight})` phủ trọn cổ tay, ngón đang tác động, chỗ chạm và vị trí cuối của vật; dùng chung một phép biến đổi `camera(d, wide, tight, k, draw, aim)` cho nhân vật, tay và vật để vẽ lại bằng vector ở full-res mỗi khung. Dùng góc nhìn từ trên xuống nếu bàn tay che chữ hay che vật; đặt phụ đề ngoài vùng thao tác.
- **Diễn xuất có hồn & lệch nhịp**: Cho mắt liếc về mục tiêu trước 2–4 khung rồi đầu mới quay và tay mới với tới; có lấy đà (anticipation) trước động tác mạnh và dừng êm; để bàn chân bám mặt đất ở pha chống, tay chạm khít vật, bóng tiếp xúc dính sàn; dùng `p.bodyMark` khóa vết bẩn/dấu hiệu trên thân áo xuyên suốt cảnh.

### 3B. Đạo diễn bố cục, môi trường 2,5D, tính nhất quán logic và chuyển động nhân vật
- **Tự do khỏi sân khấu cố định**: Dùng chế độ full-frame `1080 × 1920` (`stage_mode="full"` trong `hf_builder.py`) để tự do dựng mọi góc máy: góc thấp sát lan can/bàn, góc cao nhìn xuống, đặc tả cận đạo cụ (`ECU`), cận mặt (`CU`), góc qua vai (`OTS`), góc nhìn nhân vật (`POV`), toàn cảnh (`WS`) và tracking shot.
- **Tính tọa độ, tỉ lệ và góc nhìn riêng cho từng cú máy**: Không sao chép nguyên cặp tọa độ `(240, 840)`, đường chân trời phẳng cố định (`wainscot 960 / floor 1210 / cửa sổ góc phải`), hay kiểu đặt vật chính giữa kèm nhãn pill treo ở `y=400` từ tập trước. Thay đổi cao độ đường chân trời, dùng bố cục bất đối xứng 1/3, góc nghiêng/trên cao/sát sàn và cho nhân vật di chuyển thật qua nhiều vùng của không gian rồi tương tác trực tiếp với vật thể khiến trạng thái vật thay đổi rõ ràng.
- **Khớp tuyệt đối hình dựng với lời giải & không bật mí sớm**:
  - Mọi chi tiết thị giác (đường chạy của nhân vật, màu đèn tín hiệu, cánh cửa mở hay đóng, vị trí hình dán, đại lượng đo trong sơ đồ) phải **nhất quán 100% với nguyên nhân đã kiểm duyệt** — tuyệt đối không để hình mâu thuẫn với lời giải.
  - **Không dán nhãn chữ bật mí kết luận sớm** khi khán giả có thể tự nhận ra qua hình ảnh và âm thanh (vạt áo nhỏ nước, vũng nước, tiếng vắt khăn, cánh cửa trượt tách khỏi hình dán...).
- **Khóa trục nhìn & hướng di chuyển (Continuity thực thụ)**: Bảo toàn hướng nhìn (eyeline match), hướng chuyển động qua điểm cắt, trạng thái đạo cụ (vết bẩn, vật đã mở/đổ/quay) và hướng nguồn sáng giữa các cú máy — không đánh đồng trục 180° với việc ghim nhân vật đứng im hai mép màn hình.
- **Kiến trúc 5 lớp chiều sâu 2,5D + Ánh sáng thật**:
  1. `far` (hậu cảnh xa: bầu trời, phố xa, tường sâu — tương phản thấp hơn, trượt chậm nhất `~0,25–0,4x`).
  2. `midbg` (kiến trúc trung cảnh: cửa sổ, cầu thang, hàng cây, kệ tủ, ánh sáng chiếu xiên — trượt `~0,6–0,75x`).
  3. `floor` (mặt sàn/đường/mặt bàn phối cảnh + bóng đổ tiếp xúc đúng hướng sáng).
  4. `mid` (vùng hành động chính: nhân vật V3, nhân vật phụ/người qua đường, đạo cụ tương tác tách lớp Z-index chuẩn painter's order — vật sau nhân vật vẽ trước, cánh tay với qua mặt bàn vẽ lớp trên cùng).
  5. `fg` (tiền cảnh gần máy quay: cạnh bàn, lan can, khung cửa, tán lá, vai nhân vật ở góc OTS — hơi tối/mờ nhẹ và trượt nhanh nhất `~1,3–1,6x` khi máy pan/tracking/dolly) + lớp `light` (nguồn sáng chính có lý do như cửa sổ/đèn trần/nắng sớm, độ sáng-tương phản dẫn mắt về điểm hành động).
- **Sơ đồ minh họa (chỉ khi thật sự cần)**: Gắn trực tiếp vào vật đang được quan sát trong cú đặc tả (ví dụ mặt cắt ngay trên quả trứng đang xoay, so sánh 2 miếng vải cùng cỡ trong 1 giây vs cả quãng đường) rồi cắt trở lại hành động thật. Không chừa khoảng trống trên đầu 2 nhân vật để thay slide trắng liên tiếp.

---

## Bước 4 — Đạo Diễn Camera & Dựng HyperFrames (9:16, 30 fps)
1. Mỗi cú máy trong Shot List là 1 sub-composition trong `hf-project/compositions/` (độ dài và số lượng cú máy linh hoạt theo diễn biến câu chuyện — không bó cứng 12 cú máy hay các cảnh dài đều nhau).
2. **Chuyển động máy có mục đích kể chuyện**:
   - **Tracking / Pan ngang**: Di chuyển các lớp `far`, `midbg`, `mid`, `fg` với vận tốc khác nhau theo độ sâu (parallax thật).
   - **Dolly tiến / lùi**: Thay đổi tỉ lệ riêng theo chiều sâu (`fg` giãn mạnh nhất, `mid` vừa, `far` ít nhất) thay vì zoom phẳng cả ảnh.
   - **Máy tĩnh có chủ đích**: Giữ máy yên đúng lúc cần khán giả đọc nét mặt nhỏ, ánh mắt liếc hoặc chuyển động tinh tế của vật.
   - **Cắt cảnh đa dạng**: Phối hợp linh hoạt Toàn cảnh → Trung cảnh → OTS/POV → Đặc tả đạo cụ → Cận mặt phản ứng theo nhịp câu chuyện.
3. **Phụ đề & Vùng an toàn**:
   - Phụ đề `Be Vietnam Pro ExtraBold` (64–72 px, trắng viền đen đậm) đặt ở vùng trống ổn định (~`78–83%` chiều cao, hoặc dịch linh hoạt theo từng cú máy nếu hành động ở sát sàn/bàn) sao cho **không bao giờ che mặt, tay hay manh mối**.
   - Nếu dùng nhãn ngắn/vòng khoanh, chỉ hiện đúng lúc giải thích hoặc chỉ điểm — không treo sẵn làm lộ đáp án trước khi khán giả kịp nhìn hình.
4. Chạy `npx -y hyperframes check --json` đảm bảo **0 error** trước khi render MP4.

---

## Bước 5 — Cổng Tự Kiểm Tra QA Bắt Buộc (BẮT BUỘC TRƯỚC KHI BÀN GIAO)

### 5A. Pre-check & Đối chiếu chống lặp TRƯỚC KHI render toàn tập
1. **Soi clip V3 & đối chiếu logic hình–lời**: Trích ảnh từ các clip `.webm` tại khung tay đi ngang hông & đổi chân (`swingArms`), điểm tay chạm đạo cụ, góc đặc tả, tư thế tay gần mặt, lớp tiền cảnh `fg` và **các mốc chứng minh nguyên nhân–kết quả** — xem trực tiếp bằng `read_file`. Nếu hình dựng mâu thuẫn với lời giải hoặc có nhãn bật mí quá sớm → sửa ngay trước khi render MP4.
2. **Soi đối chiếu với 3 tập gần nhất**: Ghép hoặc mở song song khung **mở đầu, hành động chính và kết quả** của tập mới với 3 tập gần nhất trong `videoDauRa/`. Nếu có cảm giác lặp cách kể hoặc chỉ đổi nhân vật, màu nền và nội dung chữ mà bố cục/góc máy vẫn giống nhau → **thiết kế lại góc nhìn hoặc cách nhân vật dùng địa điểm ngay trong mã dựng** trước khi render MP4.
3. **Kiểm tra kể chuyện không tiếng – không chữ**: Xuất nhanh ảnh tĩnh/clip thử của các cú máy then chốt ở chế độ ẩn phụ đề & ẩn lớp chữ/thẻ (`hide_text=True` trong `hf_builder.py` hoặc soi trực tiếp trên bản dựng không chữ). Tự kiểm: *tắt tiếng và ẩn chữ, có nhận ra nhân vật ở đâu, muốn gì, đang làm gì và điều gì vừa thay đổi không?* Thiếu bằng chứng hình ảnh → bổ sung/dựng lại cú máy đó rồi mới bật lại đủ lời, chữ, âm thanh để render MP4 chính thức.

### 5B. Kiểm tra toàn diện trên MP4 thật
1. **Kỹ thuật (`ffprobe`)**: `1080 × 1920`, `30/1 fps`, `nb_frames ≈ duration × 30`, có audio AAC stereo 48 kHz.
2. **Contact sheet 2 fps toàn phim**:
   ```powershell
   & $ff -y -hide_banner -loglevel error -i <mp4> -vf "fps=2,scale=270:480,tile=6x6:padding=4:margin=4:color=black" "<qa_dir>\contact_sheet_2fps_%02d.png"
   ```
   Soi **từng tấm** bằng `read_file` ở `MediaResolution: "high"`.
3. **Soi 60 khung liên tiếp ở 30 fps quanh thao tác tay quan trọng, chuyển động quay đầu & biểu cảm chính**:
   ```powershell
   & $ff -y -hide_banner -loglevel error -ss <t_start> -i <mp4> -frames:v 60 -vf "scale=180:320,tile=10x6:padding=2:margin=2:color=black" "<qa_dir>\expr_60f_30fps.png"
   ```
   Soi khuôn mặt ở các góc trung gian (`-90°..+90°`), tóc (đặc biệt tóc mai Chú Tư), mắt, chân mày, ria mép, khóe môi, độ lệch nhịp mắt–đầu–tay, cổ tay–khớp khuỷu, ngón khép chạm đúng điểm tiếp xúc, vật chỉ chuyển động sau khi chạm, chân trụ không trượt và lớp `farArm` mượt qua đủ 2 giây 30 fps.
4. **Ảnh full-res (`1080 × 1920`)**: Trích tại các mốc rủi ro cao (góc mặt trung gian, khoảnh khắc ngón khép/tiếp xúc tay–đạo cụ/vật đổi trạng thái/tay rời đi, tương tác bàn, góc OTS/ECU, mốc chứng minh logic, tiền cảnh parallax, chuyển phụ đề, kết phim) và soi ở độ phân giải cao.
5. **Nghe toàn bộ đường tiếng MP4**: Đối chiếu 100% từng từ với phụ đề gắn hình và file `.srt`, đảm bảo giọng kể tự nhiên, rõ, không lấn SFX/BGM, không hiện chữ sớm/trễ.

### 5C. Bảng 12 tiêu chí bắt buộc (Đủ 12/12 mới được báo ĐẠT & chép vào `videoDauRa/`)
- [ ] **Không lặp 3 tập gần nhất (cả cách kể lẫn hình ảnh)**: Soi cạnh 3 tập gần nhất trong `videoDauRa/` xác nhận cách mở/triển khai/kết thúc, bối cảnh, cỡ cảnh và vị trí nhân vật khác biệt rõ rệt; không lặp khuôn cũ.
- [ ] **Logic nguyên nhân – kết quả khớp 100% & không bật mí sớm**: Hình dựng (đường đi, đèn, đạo cụ, sơ đồ) nhất quán tuyệt đối với lời giải và điều kiện áp dụng đã kiểm chứng; không dán nhãn bật mí trước khi khán giả kịp tự quan sát; không lặp cảnh vô ích.
- [ ] **Hiểu chuyện khi tắt tiếng & ẩn chữ**: Khung hành động chính cho thấy rõ địa điểm, mục tiêu/việc nhân vật làm và sự thay đổi của vật thể/kết quả.
- [ ] **Chiều sâu 2,5D, ánh sáng & parallax thật**: Có tiền cảnh–trung cảnh–hậu cảnh, nguồn sáng nhất quán, bóng tiếp xúc đúng chỗ, parallax đúng tỉ lệ độ sâu khi máy chuyển động.
- [ ] **Đa dạng cỡ cảnh & ngôn ngữ camera**: Có tối thiểu 4 cỡ cảnh/góc máy phù hợp câu chuyện (WS, MS, CU, ECU, OTS, POV, thấp/cao, tracking/dolly/pan) có mục đích kể rõ ràng.
- [ ] **Nhân vật sống trong không gian, góc nghiêng & bàn tay V3 sạch**: Dùng `faceSide()`/`drawSide()` cho góc chếch/nghiêng & quay đầu mượt `-90°..+90°` (đúng quy tắc riêng Chú Tư), ánh mắt hướng đúng mục tiêu; dùng `grip()`/`armTo()` đi đủ 7 nhịp thao tác tay (tới → chạm → khép ngón → lực → vật đổi → thả → phản ứng); `swingArms` & `farArm` sạch 100%, không loop lặp hành động 1 lần.
- [ ] **Đạo cụ, tiếp xúc tay–vật & Z-index sạch**: Không thừa prop preset, không xuyên vật thể/bàn, cổ tay không đứt, không lộ tay cũ, tay không trượt/vắt ngang mặt, vật không tự chạy trước khi tay chạm, đồ rơi không đè chân.
- [ ] **Continuity 100%**: Khóa trục nhìn/hướng di chuyển, trạng thái đạo cụ, vết bẩn (`p.bodyMark`) và hướng sáng xuyên suốt các góc cắt.
- [ ] **Biểu cảm, góc mặt trung gian & 60 khung 30 fps mượt**: Soi bảng 60 khung quanh thao tác tay, quay đầu và biểu cảm chính xác nhận khuôn mặt các góc trung gian (tóc, mắt, chân mày, ria mép, miệng) và mắt–đầu–tay chuyển mượt, chân không trượt, tiếp xúc tay–vật chuẩn.
- [ ] **Sơ đồ minh họa đúng chỗ (nếu dùng)**: Chỉ dùng cho cơ chế khó thấy, đo đúng đại lượng cần so sánh, gắn sát vật quan sát rồi trở về hành động thật.
- [ ] **Voice = Phụ đề 100% & không che hình**: Khớp từng từ, văn phong tự nhiên, đúng nhịp vào câu, không đè mặt/tay/manh mối.
- [ ] **Nhịp biến đổi có ý nghĩa ≤ 2 giây**: Trên contact sheet 2 fps, mỗi ≤ 2 giây đều có biến đổi thị giác mang nghĩa (không có 4 ô tĩnh giống nhau).

**Hồ sơ bàn giao (`nhat-ky-tap.md`) & Google Drive**: Khi đạt 12/12, chép MP4 + SRT vào `videoDauRa/`, ghi vào `nhat-ky-tap.md` đầy đủ thông số kỹ thuật, kết quả đối chiếu 3 tập gần nhất (cả cách kể lẫn hình ảnh), và **chỉ rõ 1 mốc thời gian cụ thể nơi bối cảnh trực tiếp giúp kể chuyện** kèm mô tả điều nhìn thấy trên phim thật. Sau đó **mặc định tải tệp MP4 mới lên Google Drive** thư mục `Hoi-Nguoi-Que` (`1rYL7P8ByRm4VU2r2NQAQgdmycFqJunda`) và chia sẻ quyền xem (`--role reader --notify=false`) cho `colangiothoi2k5@gmail.com` (không bật `--type anyone` trừ khi người dùng yêu cầu). Chỉ xác nhận những bước đã thực sự thực hiện.
