# Tập 12 (Bản Dựng Lại V2) — `tap-12-cua-kinh-sieu-thi-v2`: Cửa siêu thị mở toang mà Tếu vẫn đâm sầm!

- **Tóm gọn một câu**: Cửa trượt siêu thị mở toang cho Na đi qua, còn Tếu cắm đầu lao thẳng vào hình dán cây kem dâu to tướng trên tấm vách kính cố định bên cạnh.
- **Nhân vật (`hanh-dong-v3.mjs`)**: `Tếu` (`01-Teu.png`), `Na` (`03-Na.png`), `Kính` (`02-Kinh.png`).
- **Thể loại & Nhịp**: Hiểu lầm hài hước gọn sắc (**8 cú máy**, ~**34–38 giây** — bám sát lời kể đề xuất trong `NHAN-XET-KICH-BAN-12-13.md`, KHÔNG lặp khuôn 52s/12 cú, KHÔNG mở bằng 2 câu hỏi, KHÔNG lời khuyên hay câu hỏi cuối).

---

## 1. Đối chiếu 3 tập gần nhất (`tap-20`, `tap-21`, `tap-22`) & Bản cũ `EP12`
- **Khác biệt so với bản `EP12` cũ**: Sửa triệt để lỗi lẫn lộn nguyên nhân cảm biến vs vách cố định; cửa giữa **đã mở toang** khi Tếu đâm vào vách bên; gài **hình dán cây kem dâu** ngay trên vách kính bên phải từ cú 1; bỏ lặp cú va vô ích, bỏ từ sai nghĩa `"đâm hụt"`, bỏ câu hỏi cuối để thay bằng hành động hài Tếu cầm kem một tay + tay kia quờ quờ dò kính, Kính lặng lẽ dò theo!
- **Khác biệt so với 3 tập gần nhất (`tap-20` thu ngân, `tap-21` phòng trống, `tap-22` xe buýt)**: Bối cảnh mặt tiền siêu thị kính nắng trưa, nhịp siêu gọn 8 cú (~35s), hài trực quan 100% không cần sơ đồ kỹ thuật!

---

## 2. Bốn câu hỏi nhân vật & Ba câu hỏi địa điểm
- **4 câu hỏi nhân vật**:
  1. *Muốn gì & vì sao?* Tếu mê kem dâu, từ bên kia đường đã thấy cây kem dâu to tướng nên dán mắt chạy thẳng tới đó.
  2. *Khán giả dễ đoán gì?* Tưởng cửa siêu thị bị hỏng hoặc Tếu chạy lệch cảm biến.
  3. *Chi tiết nào đảo dự đoán?* Khi Na bước ra, hai cánh cửa giữa trượt tách sang hai bên — riêng cây kem dâu vẫn đứng im phăng phắc ngay trước trán Tếu (hóa ra là hình dán trên tấm kính cố định!).
  4. *Hành động cuối?* Lúc đi ra, Tếu cầm chắc cây kem dâu trong một tay, tay kia cứ quờ quờ dò kính phía trước; Kính lặng lẽ giơ tay dò theo!
- **3 câu hỏi địa điểm**:
  1. *Cần thấy gì không cần chữ?* Hai cánh cửa kính giữa mở rộng, vách kính cố định bên phải có dán poster cây kem dâu hồng to tướng, Na đi qua lối mở bình thường trong khi Tếu đâm thẳng vào cây kem dâu.
  2. *Đặc điểm vật lý của mặt tiền siêu thị?* Kính trong suốt liền mạch giữa cửa trượt và vách cố định + hình dán quảng cáo nổi bật trên vách cố định khiến mắt Tếu chỉ bám theo cây kem.
  3. *Điều gì thay đổi trong khung hình?* Cánh cửa giữa trượt mở sang hai bên trong khi hình dán kem dâu trên vách bên giữ nguyên vị trí — tự phơi bày sự thật không cần giảng giải.

---

## 3. Lời kể liền mạch & Kiểm duyệt từng đoạn (*Khán giả vừa biết thêm gì?*)
1. `sh01_door_open_bonk_hook`: *"Cửa siêu thị mở toang. Tếu vẫn đâm sầm vào kính!"* — *Biết thêm gì?* Nghịch lý đập thẳng vào mắt: cửa đã mở mà Tếu vẫn đâm kính.
2. `sh02_rub_forehead_na_pass`: *"Cậu xoa trán, nhìn Na đi vào ngon lành. Ủa, sao cùng một cái cửa mà chỉ mình Tếu bị u đầu?"* — *Biết thêm gì?* Câu hỏi tự nhiên từ góc nhìn Tếu khi thấy Na đi qua dễ dàng.
3. `sh03_teu_sees_icecream_pov`: *"Lúc nãy, từ bên kia đường, Tếu đã trông thấy một cây kem dâu to tướng. Mắt cứ dán vào cây kem, chân thì nhắm thẳng hướng đó mà chạy."* — *Biết thêm gì?* Động cơ và điểm nhìn của Tếu (thêm thông tin mới, không lặp cú va).
4. `sh04_kinh_signals_look`: *"Kính ra hiệu cho Tếu nhìn kỹ cây kem thêm lần nữa."* — *Biết thêm gì?* Kính dẫn mắt Tếu (và khán giả) kiểm tra lại bằng hình ảnh.
5. `sh05_na_exits_door_slides`: *"Na bước ra. Hai cánh cửa trượt sang hai bên. Riêng cây kem vẫn nằm nguyên ngay trước trán Tếu."* — *Biết thêm gì?* Cú lật trực quan: cửa di chuyển, hình kem đứng yên!
6. `sh06_fixed_glass_reveal`: *"Hóa ra hình cây kem được dán trên tấm kính cố định. Lối vào ở ngay bên cạnh."* — *Biết thêm gì?* Lời giải gọn 2 câu khớp 100% hình dựng.
7. `sh07_teu_grope_exit_ms`: *"Lúc đi ra, Tếu cầm chắc cây kem dâu trong một tay. Tay kia cứ quờ quờ phía trước."* — *Biết thêm gì?* Hành động hài chứng tỏ Tếu đã bị ám ảnh bởi kính.
8. `sh08_kinh_follows_grope_end`: *"Kính đứng bên cạnh cũng lặng lẽ giơ tay dò đường theo ông bạn."* — *Biết thêm gì?* Cú chốt duyên dáng của Kính, kết ngay khi khán giả cười.

---

## 4. Cổng Kiểm Duyệt Kịch Bản (Người xem khó tính — ĐẠT TRƯỚC TTS)
1. **Đọc riêng lời kể**: Ngắn gọn, duyên dáng, 0 văn phong giáo trình, 0 lời khuyên/câu hỏi cuối.
2. **Chỉ nhìn chuỗi hành động**: Cửa mở toang + Tếu đâm vách có hình kem → Na đi ra cửa trượt tách trong khi hình kem đứng im → Tếu cầm kem thật dò kính đi ra, Kính dò theo.
3. **Khớp hình – lời & không bật mí sớm**: Hình dán cây kem dâu có mặt liên tục trên vách phải từ `sh01` → `sh08`; không dán nhãn `"VÁCH KÍNH CỐ ĐỊNH!"` trước `sh06`.
4. **Phép thử bỏ nguyên nhân**: Nếu bỏ hình dán cây kem dâu trên vách cố định (hoặc dán nó lên cánh cửa trượt), Tếu sẽ không chạy nhầm vào vách bên → nguyên nhân khớp 100%.
5. **Thử bỏ câu cuối**: Giữ `sh08` (Kính lặng lẽ dò theo) làm cú chốt hình ảnh cực đắt.
