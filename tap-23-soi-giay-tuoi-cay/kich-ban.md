# Tập 23: Dải giấy ăn tự tưới cây của Chú Tư (`tap-23-soi-giay-tuoi-cay`)

- **Tóm tắt 1 câu**: Trước chuyến đi chơi ba ngày, Na lo chậu cây nhỏ bị héo nên Chú Tư chỉ cần kê cốc nước lên viên gạch và gác một dải giấy ăn xoắn — nước tự leo ngược qua miệng cốc rồi nhỏ từng giọt nuôi cây xanh mướt suốt ba ngày.
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: `Na` (`03-Na.png`), `Chú Tư` (`05-Chu-Tu.png` — áp dụng bản chỉnh chuẩn `chuTuFace` & `chuTuHair`).

---

## 1. Đối chiếu 3 tập gần nhất trong `videoDauRa/` (`tap-20`, `tap-21`, `tap-22`)
Đã xem trực tiếp contact sheet và lời kể của 3 tập gần nhất:
- `tap-20-hang-cho-sieu-thi`: Tếu + Na, 3 làn thu ngân siêu thị góc cao, hài tăng tiến đổi hàng (80,3s).
- `tap-21-tieng-vang-phong-trong`: Tếu + Tép + Kính, phòng trọ bê tông trống → phòng ấm, tiếng vang âm học (65,4s).
- `tap-22-cua-so-xe-buyt`: Tếu + Kính + Chú Tư, nội thất xe buýt dừng đèn đỏ, ảo giác Vection (65,5s).
- **Tránh lặp trong `tap-23`**:
  - **Đổi hẳn dàn diễn viên chính**: Không dùng Tếu (đã đóng chính 3 tập liền); dùng cặp mới **Na + Chú Tư**.
  - **Đổi hẳn địa điểm & ánh sáng**: Ngoại cảnh **sân hiên vườn cây nắng sớm** (bàn gỗ đóng chậu, hàng rào gỗ, chậu cây xanh, nắng xiên vàng ấm, lá tiền cảnh bên trái) — khác hoàn toàn siêu thị, phòng trọ kín và xe buýt.
  - **Đổi hẳn cách kể & ngôn ngữ hình ảnh**: Chuyện đời thường có vấn đề thực tế (đi vắng 3 ngày sợ cây héo) → giải pháp bằng thao tác tay trực quan (`pinch`, `hold`, `point`) với góc nhìn nghiêng `-90°..+90°` (`faceSide`/`drawSide`) và camera đặc tả bám tay (`camera`/`frameHands`). Không mở bằng 2 câu hỏi, không kết bằng lời khuyên hay câu hỏi tương tác.

---

## 2. Bốn câu hỏi nhân vật & diễn biến
1. **Nhân vật muốn làm gì ngay lúc này? Vì sao họ chọn cách đó?** Na chuẩn bị đi chơi 3 ngày với lớp và muốn giữ chậu húng quế nhỏ không bị khô héo mà không phải phiền hàng xóm mở khóa vào nhà. Chú Tư chọn mẹo cốc nước + dải giấy ăn vì vật liệu có sẵn ngay trên bàn, gọn và tự chạy suốt vài ngày.
2. **Khán giả dễ đoán điều gì khi nhìn cảnh đầu?** Nghĩ rằng giấy ăn mềm oặt chẳng thể tự đưa nước vượt lên miệng cốc cao để chảy sang chậu cây.
3. **Chi tiết nào khiến họ thay đổi dự đoán?** Khoảnh khắc đầu dải giấy vừa chạm mặt nước, vệt ẩm màu xanh lam lập tức bò ngược lên cao, vượt hẳn qua miệng cốc rồi chảy dọc xuống nhỏ từng giọt trong veo vào đất chậu cây.
4. **Hành động cuối cùng nào cho thấy nhân vật đã hiểu?** Ba ngày sau Na đeo ba-lô về sân, thấy cốc nước đã vơi một nửa còn chậu cây xanh mướt bật chồi non; Na ôm chậu cười rạng rỡ quay sang cảm ơn, còn Chú Tư nhấp trà cười rung vai mãn nguyện.

---

## 3. Ba câu hỏi thiết kế địa điểm 2,5D
1. **Khán giả cần nhìn thấy điều gì mà không cần đọc chữ?** Na đeo ba-lô đứng lo cạnh chậu cây, Chú Tư kê cốc nước đầy lên viên gạch đỏ cao hơn chậu rồi xoắn tờ giấy ăn gác nối hai bên, vệt nước bò ngược qua miệng cốc nhỏ giọt xuống đất, và 3 ngày sau cốc vơi nửa còn cây tươi rói.
2. **Đặc điểm vật lý nào của địa điểm khiến nhân vật tương tác?** Mặt bàn gỗ sân vườn có sẵn viên gạch kê, chậu cây đất nung, cốc nước và hộp giấy ăn — buộc Chú Tư phải kê gạch tạo chênh lệch độ cao và dùng hai bàn tay xoắn giấy, gác bấc chính xác vào mặt nước.
3. **Sau hành động, điều gì thay đổi ngay trong khung hình?** Tờ giấy trắng khô biến thành dải bấc xoắn ẩm dần màu xanh lam qua miệng cốc; đất khô sáng màu đậm dần khi nước nhỏ giọt; và sau 3 ngày mực nước trong cốc tụt xuống một nửa còn chậu cây mọc thêm lá non.

---

## 4. Kiểm chứng kiến thức & Điều kiện áp dụng
- **Hiện tượng mao dẫn (Capillary action)**: Các khe rỗng siêu nhỏ giữa sợi xenlulozơ trong giấy ăn/vải cotton tạo lực bám dính (adhesion) giữa nước và sợi giấy lớn hơn lực hút nội phân tử nước (cohesion), kéo nước leo ngược trọng lực vượt qua miệng cốc.
  - Nguồn: USGS Water Science School, *Capillary Action and Water* (`https://www.usgs.gov/special-topics/water-science-school/science/capillary-action-and-water`).
- **Điều kiện áp dụng (đưa trực tiếp vào lời & hình)**:
  1. Dây bấc phải là vật liệu thấm hút tốt (giấy ăn dày xoắn chặt hoặc sợi vải cotton — không dùng sợi ni-lông không thấm nước).
  2. Đầu dây phải ngập trong nước và **đặt cốc nước cao hơn mặt đất chậu cây** để sau khi nước vượt qua miệng cốc, trọng lực cùng độ hút ẩm của đất giúp nước nhỏ đều xuống rễ suốt vài ngày.
  - Nguồn: University Extension / RHS *Wick Watering for Potted Plants*.

---

## 5. Cổng Kiểm Duyệt Kịch Bản Bắt Buộc (Vai người xem khó tính — TRƯỚC KHI THU GIỌNG)
1. **Đọc riêng lời kể**: Tự nhiên như kể cho bạn bè, không mở bằng 2 câu hỏi, không có cụm giáo trình (*"vật lý chứng minh rồi"*, *"vì vậy lần sau"*), không lặp lại tình huống cũ.
2. **Chỉ nhìn chuỗi hành động (tắt tiếng, ẩn chữ)**: Rõ ràng từng nhịp: Na lo đi vắng → Chú Tư kê gạch đặt cốc nước → kẹp & xoắn tờ giấy ăn → gác nối từ mặt nước sang đất → Na chỉ tay nghi ngờ → nước tự leo ngược qua miệng cốc nhỏ giọt → phóng đại khe sợi giấy → 3 ngày sau cốc vơi nửa, cây bật lá non → hai chú cháu cười vui.
3. **Đối chiếu hình–lời & không bật mí sớm**: Cốc nước đặt trên viên gạch cao hơn mặt đất chậu từ ngay cú 2; không treo nhãn `"MAO DẪN!"` ở cú 4–6 để khán giả tự nhìn thấy vệt nước leo lên trước khi sơ đồ cú 7 xuất hiện.
4. **Thử một lời giải khác**: Nếu khán giả tưởng nước chảy chỉ vì cốc đặt cao hơn → cú 6 cho thấy rõ nước phải **leo ngược lên trên** qua thành cốc cao hơn mực nước trước khi chảy xuống, tách bạch vai trò của mao dẫn (kéo vượt miệng cốc) và chênh cao độ (giúp chảy đều sang đất).
5. **Thử bỏ câu cuối**: Đã bỏ hoàn toàn lời khuyên và câu hỏi tương tác; dừng đúng ở nụ cười rung vai bên tách trà của Chú Tư sau khi Na về thấy cây xanh mướt.

---

## 6. Lời kể hoàn chỉnh (Single Source of Truth — 4 đoạn thu giọng liền mạch)

- **Đoạn 1 (`seg1_lo_lang` — nhẹ nhàng, đồng cảm)**:
  - `sh01_na_worried_plant_ms` *(Khán giả biết thêm: Na sắp đi chơi 3 ngày và lo chậu cây nhỏ bị héo)*: "Sắp đi chơi ba ngày với lớp, Na cứ đứng tần ngần bên chậu húng quế nhỏ vì sợ về nhà cây héo mất."
  - `sh02_chutu_turns_brick_ws` *(Khán giả biết thêm: Chú Tư xuất hiện, kê viên gạch rồi đặt cốc nước cao hơn chậu cây)*: "Thấy vậy, Chú Tư quay sang mỉm cười, lấy một viên gạch kê cao rồi đặt cốc nước đầy ngay cạnh chậu."
- **Đoạn 2 (`seg2_thao_tac` — sinh động, tò mò)**:
  - `sh03_pinch_twist_paper_cu` *(Khán giả biết thêm: Chú Tư xoắn chặt tờ giấy ăn thành dải dây)*: "Chú kẹp một tờ giấy ăn trắng, dùng hai tay xoắn gọn thành một dải dây dài."
  - `sh04_place_wick_ecu` *(Khán giả biết thêm: Gác một đầu dây chạm nước trong cốc, đầu kia chạm đất chậu)*: "Rồi chú nhúng một đầu giấy vào cốc nước, còn đầu kia đặt nhẹ xuống lớp đất trong chậu."
  - `sh05_na_skeptical_ots` *(Khán giả biết thêm: Na nghi ngờ vì giấy không có máy bơm để đưa nước vượt miệng cốc)*: "Na nhíu mày chỉ vào dải giấy khô: đâu có máy bơm đâu, sao nước leo ngược qua miệng cốc được?"
- **Đoạn 3 (`seg3_giaima` — bất ngờ rồi giải thích rõ ràng, gần gũi)**:
  - `sh06_water_climbs_ecu` *(Khán giả biết thêm: Vệt nước ẩm tự bò ngược qua miệng cốc rồi nhỏ giọt xuống đất)*: "Chưa kịp nói dứt câu, vệt nước đã tự bò ngược lên thành cốc, trườn sang bên kia rồi nhỏ giọt xuống đất."
  - `sh07_capillary_fiber_ecu` *(Khán giả biết thêm: Cơ chế mao dẫn trong khe sợi giấy + điều kiện cốc cao hơn chậu & dùng giấy/vải thấm)*: "Trong giấy ăn có hàng nghìn khe sợi siêu nhỏ hút nước leo lên nhờ hiện tượng mao dẫn; nhờ đặt cốc cao hơn chậu và dùng giấy thấm, nước cứ chảy đều nuôi rễ suốt mấy ngày."
- **Đoạn 4 (`seg4_ket` — vui vẻ, ấm áp)**:
  - `sh08_three_days_later_ms` *(Khán giả biết thêm: 3 ngày sau Na về thấy cốc vơi nửa, cây xanh mướt bật lá non)*: "Ba ngày sau, Na đeo ba-lô về tới sân: cốc nước vơi một nửa, còn chậu cây xanh mướt bật thêm lá non."
  - `sh09_chutu_laughs_end` *(Khán giả biết thêm: Callback kết ấm áp giữa Na và Chú Tư)*: "Na cười rạng rỡ quay sang cảm ơn, còn Chú Tư nhấp ngụm trà, cười rung cả vai đầy khoái chí."

---

## 7. Storyboard & Shot List (9 cú máy — cập nhật mốc giây thực sau khi đo TTS)
| Cú máy | Điều cần thấy (Khán giả biết thêm gì?) | Góc nhìn (`faceSide`), ánh mắt & thao tác tay (`grip`/`armTo`) | Đạo cụ trước → sau | Cỡ cảnh, góc máy & chuyển động | Âm thanh & điểm cắt |
|---|---|---|---|---|---|
| `sh01_na_worried_plant_ms` | Na lo lắng nhìn chậu húng quế nhỏ bên cạnh ba-lô du lịch trên sân hiên nắng sớm | Na `faceSide` quay mượt `-38° → +42° → -28°`, ánh mắt liếc từ cây sang ba-lô rồi lại nhìn cây | Chậu cây nhỏ + ba-lô xanh đặt trên ghế gỗ bên cạnh | **MS 2.5D** có tán lá tiền cảnh trái parallax, dolly nhẹ | Câu 1 + tiếng chim hót sớm |
| `sh02_chutu_turns_brick_ws` | Chú Tư quay đầu sang Na, kê viên gạch đỏ rồi đặt cốc nước đầy lên cao hơn chậu cây | Chú Tư `faceSide` quay mượt `-68° → +52°` (đúng quy tắc tóc mai/ria mép); hai tay `hold` đưa tới → chạm cốc → đặt lên gạch → thả tay | Bàn trống cạnh chậu → có viên gạch đỏ + cốc nước đầy cao hơn chậu | **WS 2.5D** định vị cả hai chú cháu trên hiên gỗ, pan nhẹ | Câu 2 + tiếng đặt cốc *cạch* |
| `sh03_pinch_twist_paper_cu` | Hai tay Chú Tư kẹp tờ giấy ăn và xoắn thành dải dây dài | `camera()` + `frameHands()` cận hai tay Chú Tư: tay trái `hold`, tay phải `pinch` (`close: 0→1`) xoắn giấy theo chuyển động đồng bộ | Tờ giấy ăn vuông trắng → dải dây giấy xoắn gọn | **CU / Macro bàn tay** (`camera` tiến từ trung cảnh vào cận tay) | Câu 3 + tiếng sột soạt giấy |
| `sh04_place_wick_ecu` | Tay trái giữ cốc, tay phải kẹp đầu dây giấy nhúng ngập nước rồi gác đầu kia xuống đất chậu và thả tay | `camera()` + `frameHands()` bám sát bàn tay: `hold` giữ cốc, `pinch` đặt đầu giấy chạm nước → thả tay (`close: 1→0`) | Cốc nước & chậu tách rời → nối liền bởi dải giấy trắng | **ECU đặc tả tiếp xúc** bám từ miệng cốc sang chậu cây | Câu 4 + tiếng *tõm* nhẹ |
| `sh05_na_skeptical_ots` | Na nhíu mày nghiêng người chỉ ngón trỏ vào dải giấy khô | Na `faceSide` `-52°`, mắt liếc xuống dải giấy, tay phải `point` chỉ đúng giữa dải giấy | Dải giấy còn khô trắng vắt ngang giữa cốc và chậu | **OTS / CU** từ góc nghiêng thấy rõ biểu cảm mày-mắt Na | Câu 5 + `pop` nhẹ |
| `sh06_water_climbs_ecu` | Không nhãn bật mí: vệt ẩm xanh lam bò ngược lên thành cốc, vượt đỉnh sang chậu rồi nhỏ 1 giọt nước xuống đất | Máy tĩnh đặc tả dải giấy & miệng cốc (có góc vai/mắt Na mở to phía nền hậu cảnh mờ nhẹ) | Dải giấy trắng khô → vệt ẩm xanh bò lên vượt đỉnh → 1 giọt rơi làm sẫm đất | **ECU tĩnh có chủ đích** rồi tilt nhẹ theo giọt nước rơi | Câu 6 + tiếng giọt nước *tõm!* |
| `sh07_capillary_fiber_ecu` | Phóng đại cắt lớp khe sợi xenlulozơ ngay trên dải giấy ẩm + mũi tên chênh cao cốc > chậu | Vòng kính lúp gắn trực tiếp trên đoạn giấy vượt miệng cốc, mũi tên nước leo lên trong khe sợi | Dải giấy ẩm → lộ các khe sợi kéo giọt nước leo lên (`MAO DẪN`) | **ECU sơ đồ gắn sát vật** (không nền bảng trắng) | Câu 7 + `sparkle` |
| `sh08_three_days_later_ms` | Nắng chiều 3 ngày sau: Na đeo ba-lô bước tới bàn (`applyV3Gait` + `faceSide`), cốc vơi nửa, cây bật chồi non xanh mướt | Na đi từ trái sang (`swingArms("di")` + `faceSide(+62°, {feet:false})`), dừng lại cúi nhìn, mắt sáng rực | Cốc đầy → cốc vơi nửa; chậu cây nhỏ → thêm chồi non xanh mướt & hoa nhỏ | **MS tracking** theo bước chân Na có lá tiền cảnh lướt nhanh | Câu 8 + `chime` |
| `sh09_chutu_laughs_end` | Na cười rạng rỡ quay sang Chú Tư; Chú Tư nhấc tách trà cười rung vai mãn nguyện | Na quay đầu `+48° → -42°`; Chú Tư `faceSide` `-54° → 0°` (mắt cười cong, ria mép đồng bộ), tay `hold` nâng tách trà bốc khói | Tách trà đặt bàn → Chú Tư nâng tách trà nhấp nhẹ, cười rung vai | **MS ấm áp** dolly-out nhẹ khép lại sân vườn nắng chiều | Câu 9 + tiếng cười/nhạc kết ấm |
