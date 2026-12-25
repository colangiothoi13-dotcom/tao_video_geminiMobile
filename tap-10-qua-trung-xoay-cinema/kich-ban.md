# Tập 10 (Bản Đạo Diễn 2,5D — Cinema V2): Xoay 1 vòng biết trứng sống hay chín?

- **Mã bản dựng**: `tap-10-qua-trung-xoay-cinema` (remake nâng cấp theo `PROMPT-DAO-DIEN-BOI-CANH.md`, giữ nguyên 100% bản gốc `videoDauRa/tap-10-qua-trung-xoay.mp4`).
- **Tệp xuất dự kiến**: `videoDauRa/tap-10-qua-trung-xoay-cinema.mp4` + `.srt` (`1080 × 1920`, `30 fps`, ~`51,5s`).
- **Giọng kể**: Tái sử dụng nguyên vẹn 4 bản thu **Gemini `Sulafat`** gốc (`gemini-3.8-flash-tts`, `F0 std 3,37–3,94 st`, `span 9,33–10,18 st`, `atempo ≈ 1,06x`).
- **Dàn diễn viên gốc (`hanh-dong-v3.mjs`, giữ nguyên 100% tạo hình)**:
  - **Chính**: Tếu (`01-Teu.png`), Cô Sáu (`06-Co-Sau.png`).

---

## 1. Soi 3 tập gần nhất & Chống lặp bố cục

- Khác hẳn `EP07 Cinema V2` (hành lang thang máy/cầu thang lạnh xanh trong cao ốc) và `EP09 Cinema V2` (ngoại cảnh phố đi bộ & đèn sân khấu chiều tối), `EP10 Cinema V2` lấy **góc máy đặc tả sát mặt bàn ăn sáng (`Macro Tabletop`)** trong gian bếp nắng nghiêng ấm áp.
- **0 thẻ trắng bo góc treo trên đầu nhân vật.** Toàn bộ sơ đồ quán tính (`khối đặc` vs `lõi lỏng xoay`) được **cắt lớp thẳng bên trong chính quả trứng trên bàn** (`X-ray in-world cutaway`).
- Tận dụng đạo cụ tiền cảnh bếp (`khăn ăn`, `lọ tiêu/tách trà mờ`, `mép khay gỗ`) tạo parallax chiều sâu thật ở tầm thấp ngang mắt quả trứng.

---

## 2. Thiết kế địa điểm từ sự việc (3 câu hỏi bắt buộc)

1. **Khán giả cần nhìn thấy điều gì để hiểu chuyện vừa xảy ra mà không cần đọc chữ?**
   - Hai quả trứng trắng giống hệt đặt trên **mặt bàn gỗ óc chó sát ống kính**; bàn tay Cô Sáu xoay cả hai → ấn giữ đúng 1 giây → nhấc ra: **quả trái nằm im, quả phải tự lắc lư quay tiếp**.
2. **Đặc điểm vật lý nào của địa điểm khiến nhân vật phải di chuyển, gặp khó hoặc phát hiện bất thường?**
   - Mặt bàn ăn sáng hẹp trải nắng nghiêng cùng **bát trứng, thìa gốm và lọ gia vị** khiến Tếu bối rối sợ đập nhầm đổ vỡ cả bàn ăn; chính bề mặt gỗ nhẵn là nơi tạo độ trơn cho thí nghiệm xoay trứng.
3. **Sau hành động, điều gì thay đổi ngay trong khung hình để người xem tự nhận ra kết quả?**
   - Tếu tự tin gõ nứt quả trứng chín sạch sẽ ra đĩa ăn sáng (trứng luộc chín vàng!), cất gọn quả trứng sống vào rổ an toàn — bữa sáng gọn đẹp rạng rỡ.

---

## 3. Bảng Storyboard & Shot List (15 cú máy bám đúng mốc thu `Sulafat` thực tế)

| Cú máy | Đoạn / Mốc gốc | Điều cần thấy | Vị trí, động tác & ánh mắt | Đạo cụ trước → sau | Cỡ cảnh, góc máy & lý do di chuyển | Âm thanh & điểm cắt |
|---|---|---|---|---|---|---|
| `sh01_macro_two_eggs` | `seg1` `0,00–2,80s` | 2 quả trứng giống hệt nằm sát mặt bàn gỗ trong nắng sớm | Cận mặt bàn không thấy thân người; bóng nắng xiên kéo dài qua mặt bàn | 2 trứng đứng yên; mép tách trà tiền cảnh mờ nhẹ | **Đặc tả sát mặt bàn (Macro Tabletop ECU)** + dolly tiến rất nhẹ | *"Hai quả trứng giống hệt nhau, không cần đập vỏ,"* + `pop` |
| `sh02_spin_hook_ots` | `seg1` `2,80–6,74s` | 1 bàn tay vẩy nhẹ làm cả 2 trứng quay tít, dấu `?` bật lên | Góc qua vai Tếu nhìn xuống mặt bàn khi 2 trứng quay tít; nhãn **SỐNG?** / **CHÍN?** nhỏ sát vỏ trứng | 2 trứng từ đứng yên → xoay tròn tạo vệt gió | **OTS qua vai xuống mặt bàn** kích thích tò mò ngay 6s đầu | *"sao chỉ xoay một vòng đã biết ngay quả nào sống, quả nào chín?"* + `whoosh` |
| `sh03_kitchen_mixup_ws` | `seg1` `6,74–12,86s` | Gian bếp sáng ấm: Tếu bưng khay vào rồi vô tình trộn lẫn 2 trứng | Tếu bước từ trái vào (`swingArms("di")`) đặt khay xuống bàn → 2 quả lăn lẫn nhau → Tếu ôm đầu hoảng hốt, tưởng tượng quả trứng sống vỡ tóe vàng trên bàn | Bàn gọn gàng → trứng lăn trộn vị trí; mồ hôi trượt bên má Tếu | **Toàn cảnh bếp pan nhẹ (Kitchen WS)** định vị 2,5D (cửa sổ rèm caro, xoong đồng treo tường, nắng xiên) | *"Tếu lỡ trộn lẫn trứng sống với trứng luộc trên bàn, đứng bối rối sợ đập nhầm..."* + `buzz` |
| `sh04_cosau_spins_ms` | `seg2` `0,00–2,82s` | Cô Sáu bình tĩnh đặt tay xoay tròn cả 2 trứng trên mặt bàn | 3 lớp Z-index chuẩn: Cô Sáu sau bàn (đầu–thân sau mặt bàn, tay trước trên mặt bàn!), Tếu nghiêng người theo dõi từ trái | 2 trứng đứng yên → xoay vù vù dưới ngón Cô Sáu | **Trung cảnh chéo bàn (Diagonal MS)** có góc bàn tiền cảnh | *"Cô Sáu xoay tròn cả hai quả trứng ngay trên mặt bàn,"* + `whoosh` |
| `sh05_finger_stop_ecu` | `seg2` `2,82–6,33s` | Ngón tay chạm nhẹ đỉnh 2 quả trứng giữ đúng 1 giây rồi nhấc lên | Macro hai đầu ngón tay đè nhẹ xuống đỉnh vỏ trứng trắng → dừng khựng (`1s`) → nhấc thẳng lên | Đang quay → dừng khựng hoàn toàn; vòng đếm **1 GIÂY** nhỏ sát đầu ngón | **Đặc tả cực cận (ECU)** khóa máy tĩnh nhấn độ chính xác | *"chạm nhẹ giữ đúng một giây rồi nhấc tay ra ngay."* + `tick` |
| `sh06_left_dead_still` | `seg2` `6,33–9,63s` | Quả bên trái nằm im phăng phắc, quả bên phải bắt đầu rung | Macro lia từ trái (yên tĩnh hoàn toàn, tích xanh vector) sang phải (bắt đầu nhúc nhích!) | Quả trái đứng yên / quả phải chuẩn bị xoay | **Macro lia ngang sát bàn (Tabletop Pan)** dẫn mắt trái → phải | *"Quả bên trái đứng im phăng phắc, còn quả bên phải"* + `ding` |
| `sh07_right_wobble_spin` | `seg2` `9,63–12,56s` | Buông tay xong quả phải tự lắc lư xoay tiếp + Tếu há hốc! | Cận quả phải tự xoay lắc lư có mũi tên cong nhỏ cạnh vỏ, phía sau xa (blur nhẹ) Tếu há miệng trợn mắt | Quả phải tự quay trở lại; biểu cảm sốc cực đại của Tếu | **Trung–cận sâu 2 lớp (Deep Focus CU)** bắt cả vật lạ lẫn phản ứng | *"vừa buông tay lại tự động lắc lư quay tiếp!"* + `whoosh` |
| `sh08_inertia_macro` | `seg3` `0,00–2,84s` | Chuyển cảnh zoom thẳng vào lớp cắt của 2 quả trứng trên bàn | Hai quả trứng phóng to dần để lộ ranh giới vỏ trắng – chuẩn bị nhìn xuyên bên trong | Vỏ trắng bình thường → mờ dần lớp vỏ (X-ray) | **Dolly tiến thẳng vào vật (X-ray Push-in)** không cần thẻ trắng rời | *"Bí mật nằm ở quán tính bên trong vỏ trứng!"* + `chime` |
| `sh09_xray_boiled` | `seg3` `2,84–6,48s` | Trứng chín bên trong là 1 khối đặc vàng–trắng gắn chặt vào vỏ | Cắt lớp lớn ngay giữa màn hình trên nền gỗ ấm: lòng đỏ vàng đặc + lòng trắng liền khối; bàn tay chạm nhẹ → dừng ngay cùng vỏ | Trạng thái chuyển: quay đồng bộ → dừng đồng bộ **0° trượt** | **Đặc tả mặt cắt trong thế giới (In-World Cutaway)** | *"Trứng chín đông thành khối đặc, chạm tay là dừng hẳn ngay."* + `tick` |
| `sh10_xray_raw_liquid` | `seg3` `6,48–9,76s` | Trứng sống bên trong vẫn là chất lỏng vàng–kem trơn trượt | Cắt lớp trứng phải: chất lỏng sóng sánh, giọt lướt qua thành vỏ trong | Mũi tên dòng chảy xanh–cam cuộn bên trong lòng lỏng | **Đặc tả mặt cắt (In-World Cutaway)** tương phản màu sắc trực tiếp | *"Còn trứng sống bên trong vẫn là chất lỏng trơn trượt:"* + `chime` |
| `sh11_xray_raw_drag` | `seg3` `9,76–13,62s` | Vỏ dừng 1s nhưng lõi lỏng vẫn quay → kéo cả vỏ xoay tiếp! | Ngón tay giữ ngoài vỏ dừng khựng; mũi tên trong lõi lỏng **tiếp tục xoay** → nhấc tay, lõi kéo cả vỏ xoay vòng theo! | Vỏ dừng → lõi còn đà → kéo vỏ quay lại | **Đặc tả mặt cắt động (Animated Mechanism ECU)** | *"vỏ dừng nhưng lõi lỏng vẫn quay, kéo cả vỏ xoay tiếp!"* + `whoosh` |
| `sh12_3step_demo_bar` | `seg4` `0,00–4,53s` | Công thức 3 giây thực hiện trực tiếp ngay trên quả trứng thật | 3 nhịp lần lượt sáng lên ngay cạnh quả trứng đang diễn: `1. XOAY` → `2. CHẠM` → `3. NHẤC` | Trứng thật xoay → chạm giữ → nhấc tay đúng 3 giây | **Trung–cận mặt bàn trực diện thấp** dễ nhớ, dễ làm theo ngay | *"Nhớ mẹo ba giây: xoay nhẹ, chạm một tích tắc rồi nhấc tay!"* + `tick` |
| `sh13_verdict_pair` | `seg4` `4,53–8,55s` | Kết quả trực quan cuối cùng: trái chín (im), phải sống (quay) | Tách đôi khung ngang 2 quả trên bàn thật: trái gắn dấu **tích xanh `CHÍN`**, phải lắc lư gắn chấm **vàng `SỐNG`** | Xác nhận 100% đúng cặp trứng từ đầu phim | **Trung–cận cân đối trên mặt bàn gỗ** + dolly nhẹ | *"Đứng im là trứng chín, tự quay tiếp là trứng sống!"* + `sparkle` |
| `sh14_teu_cheer_breakfast` | `seg4` `8,55–12,38s` | Tếu vỗ tay mừng rỡ bên đĩa trứng luộc chín bổ đôi & rổ trứng sống | Tếu đứng trái vỗ tay tươi rói cạnh đĩa trứng chín đã bóc (vàng ươm!); Cô Sáu bên phải chống hông/mỉm cười tự hào | Trứng lẫn lộn đầu phim → đĩa bữa sáng gọn đẹp an toàn! | **Trung cảnh ấm (Warm MS)** ánh nắng tràn cửa sổ | *"Tếu mừng rỡ khen nức nở, hết sợ đập nhầm nữa rồi."* + `sparkle` |
| `sh15_cosau_warm_q` | `seg4` `12,38–14,87s` | Kết ấm: Cô Sáu chống cằm cười nửa miệng + Tếu giơ quả trứng chín | Cô Sáu ở 1/3 phải-gần chống cằm cười tâm đắc, Tếu lùi sau trái giơ tay vẫy vui; câu hỏi nhỏ cao thoáng trên tường nắng | Hộp câu hỏi nhỏ trên nền tường bếp, không che nhân vật | **Depth Two-Shot kết mở** | *"Bạn từng đập nhầm quả trứng sống nào trong bếp chưa?"* + `sparkle` |
