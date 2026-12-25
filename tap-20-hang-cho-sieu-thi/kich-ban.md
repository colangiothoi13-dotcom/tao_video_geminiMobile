# Tập 20 — `tap-20-hang-cho-sieu-thi`: Sao hàng bên cạnh lúc nào cũng đi nhanh hơn?

- **Tóm gọn một câu**: Đang vội về xem bóng đá, Tếu sốt ruột nhảy qua nhảy lại giữa ba hàng thu ngân, cuối cùng vẫn kẹt cứng trong khi Na đứng yên một hàng đã xách túi đi ra trước.
- **Nhân vật (`hanh-dong-v3.mjs`)**: `Tếu` (`01-Teu.png`), `Na` (`03-Na.png`), cùng `Tép`, `Kính`, `Chú Tư` làm khách xếp hàng.
- **Thể loại & Nhịp**: Hai cách làm khác kết quả + hài lặp có nâng cấp (**13 cú máy**, ~**56–62 giây** — dài hơn để đủ 3 lần đổi hàng tạo nhịp hài tự nhiên).

---

## 1. Đối chiếu 3 tập gần nhất (`EP13`, `tap-18`, `tap-19`)
- **3 tập trước**: `EP13` (mưa chạy hay đi), `tap-18` (bếp sáng vặn nắp lọ mứt, 9 cú ~47s), `tap-19` (trinh thám phòng trà lá phong, 10 cú ~48s).
- **Cách `tap-20` khác hẳn**:
  - Mở bằng tiếng *BÍP!* máy quét mã vạch và cú liếc đồng hồ vội vã của Tếu ở quầy thanh toán; hai nhân vật xuất phát cùng hàng nhưng chọn hai cách xử lý trái ngược (nhảy hàng liên tục vs đứng yên).
  - Bối cảnh **khu thu ngân 3 làn nhìn từ góc cao chếch xuống** (băng chuyền xanh–cam–vàng đánh số `1`, `2`, `3`, giỏ hàng đầy ắp, giá kẹo tiền cảnh dưới) — hoàn toàn khác bếp, phòng trà, đường mưa.
  - Kết bằng cảnh hài trực quan (Tếu ngoái lại thấy Na đã xách túi qua cửa vẫy tay chào), KHÔNG lời khuyên giáo điều và KHÔNG câu hỏi tương tác cuối.

---

## 2. Bốn câu hỏi nhân vật & Ba câu hỏi địa điểm
- **4 câu hỏi nhân vật**:
  1. *Muốn gì & vì sao?* Tếu đang vội về xem trận bóng sắp đá nên thấy hàng bên nhích lên là lập tức đổi hàng; Na thấy cả 3 hàng dài ngang nhau nên đứng yên một chỗ.
  2. *Khán giả dễ đoán gì?* Tưởng đổi sang hàng đang chạy nhanh sẽ về sớm hơn.
  3. *Chi tiết nào đảo dự đoán?* Cứ Tếu vừa bước sang hàng mới là hàng cũ chạy vèo vèo, còn hàng mới khựng lại — hóa ra khi có 3 hàng tương đương, xác suất hàng mình đứng nhanh nhất chỉ là 1/3!
  4. *Hành động cuối?* Lần đổi thứ 3 Tếu kẹt sau xe hàng chất núi, ngoái đầu thấy Na đã thanh toán xong vẫy tay đi ra.
- **3 câu hỏi địa điểm**:
  1. *Cần thấy gì không cần chữ?* 3 làn thu ngân đánh số `1-2-3`, Tếu kéo giỏ chạy qua chạy lại giữa các làn trong khi Na đứng yên làn 1 dần tiến lên đầu.
  2. *Đặc điểm vật lý của quầy thu ngân?* 3 băng chuyền song song khiến ta luôn nhìn thấy rõ tốc độ của 2 làn bên cạnh ngay sát mắt.
  3. *Điều gì thay đổi trong khung hình?* Tếu liên tục tụt về cuối hàng mới, còn Na từ giữa hàng 1 tiến thẳng qua cổng thanh toán.

---

## 3. Kiểm chứng khoa học & Điều kiện áp dụng
- **Nguồn kiểm chứng**:
  - Donald A. Redelmeier & Robert J. Tibshirani (1999), *"Why cars in the next lane seem to go faster"*, *Nature*, 401, 35 (`https://www.nature.com/articles/43366`).
  - Xác suất cơ bản: Với 3 hàng có độ dài và tốc độ trung bình tương đương (ngẫu nhiên ngang nhau), xác suất để hàng bạn chọn là hàng nhanh nhất chỉ là **1/3 (33,3%)**; có tới **2/3 (66,7%)** khả năng ít nhất một trong hai hàng kia chạy nhanh hơn.
- **Điều kiện áp dụng (đưa vào lời kể)**: Đúng khi các hàng dài và chạy ngẫu nhiên ngang nhau (không tính trường hợp một quầy gặp sự cố máy móc rõ rệt từ đầu).

---

## 4. Lời kể liền mạch & Kiểm duyệt từng đoạn (*Khán giả vừa biết thêm gì?*)
1. `sh01_beep_watch_hook`: *"Bíp! Trận bóng sắp giao bóng tới nơi rồi mà hàng thanh toán số một của Tếu bỗng đứng im phăng phắc."* — *Biết thêm gì?* Mục tiêu vội vã của Tếu + trở ngại hàng đứng im.
2. `sh02_lane2_moves_ots`: *"Liếc sang hàng số hai, thấy khách vừa nhích lên hai bước, Tếu lập tức xách giỏ nhảy phắt sang. Còn Na đứng ngay sau Tếu thì cứ giữ nguyên chỗ cũ."* — *Biết thêm gì?* Hai lựa chọn trái ngược từ cùng một điểm xuất phát.
3. `sh03_lane2_stuck_ms`: *"Tếu vừa đứng yên ở hàng hai thì hàng một bỗng chạy vèo vèo, còn bác đứng trước Tếu lại lôi ra cả xấp phiếu giảm giá tìm mãi chưa xong!"* — *Biết thêm gì?* Lần đổi đầu phản tác dụng.
4. `sh04_lane3_switch_ms`: *"Sốt ruột quá, Tếu lại lách sang hàng số ba. Ai dè vừa tới nơi thì cuộn giấy in hóa đơn ở quầy ba hết sạch, nhân viên phải thay cuộn mới!"* — *Biết thêm gì?* Lần đổi thứ 2 nâng cấp tình huống hài (thêm biến cố mới, không lặp y hệt lần 1).
5. `sh05_teu_sweat_cu`: *"Tếu vò đầu bứt tai: lẽ nào cả cái siêu thị này đang rủ nhau trêu mình?"* — *Biết thêm gì?* Tâm lý ức chế cực quen của người xếp hàng.
6. `sh06_three_lanes_prob`: *"Thật ra chẳng ai trêu Tếu cả. Khi ba hàng dài ngang nhau và tốc độ ngẫu nhiên như nhau, khả năng hàng bạn đứng nhanh nhất chỉ có một phần ba thôi."* — *Biết thêm gì?* Điều kiện áp dụng + xác suất 1/3.
7. `sh07_two_thirds_faster`: *"Nghĩa là tới hai phần ba thời gian, kiểu gì cũng có ít nhất một hàng bên cạnh nhích nhanh hơn hàng mình đang đứng!"* — *Biết thêm gì?* Tại sao cảm giác "hàng kia nhanh hơn" xảy ra thường xuyên đến thế.
8. `sh08_brain_bias_cu`: *"Chưa hết, lúc hàng mình chạy êm thì ta mải xếp đồ lên băng chuyền nên quên mất. Chỉ lúc đứng chờ sốt ruột, mắt ta mới dán chặt sang hàng bên cạnh."* — *Biết thêm gì?* Thiên kiến quan sát (observational bias) từ nghiên cứu trên *Nature*.
9. `sh09_switch_cost_top`: *"Mỗi lần nhảy hàng, Tếu lại tự đẩy mình về tận đuôi hàng mới, bỏ phí luôn quãng thời gian đã chờ ở hàng cũ."* — *Biết thêm gì?* Chi phí thực tế của việc đổi hàng liên tục.
10. `sh10_na_pays_ms`: *"Trong lúc đó, hàng số một của Na cứ túc tắc nhích từng bước một rồi tới lượt thanh toán ngon lành."* — *Biết thêm gì?* Kết quả của việc giữ nguyên hàng.
11. `sh11_teu_giant_cart_ms`: *"Tếu vẫn chưa bỏ cuộc, nhảy tiếp lần ba... và đứng gọn sau một chiếc xe hàng chất cao như núi!"* — *Biết thêm gì?* Cú chốt hài lần 3.
12. `sh12_na_waves_exit`: *"Ngoái đầu nhìn ra cửa, Na đã xách hai túi đồ tươi rói vẫy tay chào từ ngoài lối ra."* — *Biết thêm gì?* Đối lập trực quan trả lời trọn câu chuyện.
13. `sh13_teu_sigh_end`: *"Tếu thở dài ôm giỏ: hóa ra ở siêu thị, càng vội nhảy hàng lại càng về sau!"* — *Biết thêm gì?* Câu kết tự nhiên, không lời khuyên giáo trình hay câu hỏi tương tác.

---

## 5. Cổng Kiểm Duyệt Kịch Bản (Người xem khó tính — ĐẠT TRƯỚC TTS)
1. **Đọc riêng lời kể**: Tự nhiên, hài hước, nhịp tăng tiến qua 3 lần đổi hàng (phiếu giảm giá → hết giấy hóa đơn → xe hàng chất núi), không lặp vô nghĩa.
2. **Chỉ nhìn chuỗi hành động**: Thấy rõ 3 làn thu ngân, Tếu nhảy qua lại tụt đuôi, Na đứng yên làn 1 đi ra trước.
3. **Khớp hình – lời & không bật mí sớm**: Chỉ hiện tỉ lệ `1/3 vs 2/3` đúng lúc giải thích ở `sh06–sh07`, không treo nhãn sẵn từ đầu.
4. **Phép thử bỏ nguyên nhân**: Nêu rõ điều kiện "3 hàng dài ngang nhau và tốc độ ngẫu nhiên tương đương" để không khẳng định quá mức.
5. **Thử bỏ câu hỏi tương tác cuối**: Bỏ hoàn toàn câu hỏi cuối, dừng gọn ở cảnh Tếu thở dài nhìn Na đi ra.
