# Tập 13 (Bản Dựng Lại V2) — `tap-13-mua-chay-hay-di-v2`: Mưa tạt rát mặt, sao Tép vẫn khô hơn Na?

- **Tóm gọn một câu**: Tép chạy vào hiên kêu mưa tạt rát mặt, nhưng khi Na đi bộ tới sau thì vắt khăn ướt sũng lần thứ hai — vì trên cùng quãng đường từ cột đèn đến mái hiên dưới trời mưa đều rơi thẳng, thời gian đứng ngoài mưa mới quyết định lượng nước dội lên vai.
- **Nhân vật (`hanh-dong-v3.mjs`)**: `Tép` (`04-Tep.png`), `Na` (`03-Na.png`), `Cô Sáu` (`06-Co-Sau.png`).
- **Thể loại & Nhịp**: Hai cách làm có kết quả trái ngược (**9 cú máy**, ~**42–46 giây** — bám sát hoàn toàn lời kể & phạm vi khoa học trong `NHAN-XET-KICH-BAN-12-13.md`).

---

## 1. Đối chiếu bản `EP13` cũ & 3 tập gần nhất (`tap-21`, `tap-22`, `tap-12-v2`)
- **Sửa sạch mọi điểm yếu của `EP13` cũ**:
  - Bỏ 2 câu hỏi mở đầu → vào thẳng cảnh Tép chạy vào hiên kêu mưa tạt rát mặt, Cô Sáu đưa khăn, và tiếng nước chảy *tong tong* sau lưng!
  - Bỏ nhãn bật mí `"NA ƯỚT SŨNG!"` / `"TÉP KHÔ HƠN!"` → để khán giả tự nghe tiếng nước nhỏ và thấy vạt áo Na sẫm ướt!
  - Sửa sơ đồ so sánh: minh họa rõ **hai miếng vải bằng nhau đặt trước ngực** trong **1 giây** (Tép lao xa hơn nên hứng nhiều giọt hơn trong 1 giây đó!) rồi tiếp tục so sánh **suốt cả đoạn đường từ cột đèn đến mái hiên** (Tép vào hiên ngừng hứng trên vai, Na vẫn đi dưới mưa hứng thêm từng giây!).
  - Nêu rõ phạm vi áp dụng (mô hình mưa đều rơi thẳng của Jacques Treiner; nghiên cứu Franco Bocci về gió/tư thế).
  - Bỏ lời khuyên giáo điều và câu hỏi cuối → kết đắt bằng chính chiếc khăn: Tép lau mặt một cái là xong, quay sang bên Na đang vắt chiếc khăn lần thứ hai!

---

## 2. Nguồn kiểm chứng & Điều kiện áp dụng
- **Nguồn**:
  - Jacques Treiner (El País, 2024): *¿Para mojarnos menos bajo la lluvia es mejor caminar o correr?* (`https://elpais.com/ciencia/2024-10-01/para-mojarnos-menos-bajo-la-lluvia-es-mejor-caminar-o-correr.html`).
  - Franco Bocci (2012): *Whether or not to run in the rain*, *European Journal of Physics* (`https://legacy-www.math.harvard.edu/archive/21a_fall_12/exhibits/rain/bocci.pdf`).
- **Phạm vi**: Đưa rõ điều kiện **"trời mưa đều, hạt rơi thẳng xuống"** và **"hai miếng vải bằng nhau trước ngực"** trực tiếp vào lời kể và hình.

---

## 3. Lời kể liền mạch & Kiểm duyệt từng đoạn (*Khán giả vừa biết thêm gì?*)
1. `sh01_tep_enters_awning_hook`: *"Tép vừa chạy vào hiên đã kêu mưa tạt rát cả mặt. Cô Sáu vội đưa khăn. Đúng lúc ấy, phía sau có tiếng nước chảy tong tong."* — *Biết thêm gì?* Vào thẳng hành động + chi tiết tiếng nước gây tò mò không cần câu hỏi.
2. `sh02_na_arrives_dripping`: *"Là Na. Cô nàng đi bộ vì cứ tưởng đi chậm sẽ đỡ ướt."* — *Biết thêm gì?* Động cơ hợp lý của Na (tự quan sát vạt áo nhỏ giọt, không nhãn bật mí sớm).
3. `sh03_na_half_right_cu`: *"Thật ra, Na đoán đúng một nửa."* — *Biết thêm gì?* Bước ngoặt thừa nhận góc nhìn của Na trước khi phân tích.
4. `sh04_one_second_compare`: *"Thử nhìn đúng một giây thôi. Trời mưa đều, hạt rơi thẳng xuống. Trong một giây ấy, Tép lao xa hơn, nên trước ngực cũng hứng nhiều giọt hơn."* — *Biết thêm gì?* Điều kiện mưa đều rơi thẳng + đại lượng đo trong *1 giây*.
5. `sh05_lamp_to_awning_path`: *"Nhưng cả hai cùng đi từ cột đèn đến mái hiên. Tép đã tới nơi thì Na vẫn còn đi dưới mưa."* — *Biết thêm gì?* Điểm xuất phát & đích cố định (cột đèn → mái hiên) + chênh lệch thời gian.
6. `sh06_chest_cloth_total`: *"Tính cả đoạn đường, hai miếng vải bằng nhau trước ngực hứng lượng nước gần như nhau."* — *Biết thêm gì?* So sánh tổng lượng nước trước ngực trên cả quãng đường.
7. `sh07_shoulder_rain_seconds`: *"Còn trên vai Na, mưa vẫn cứ rơi thêm từng giây."* — *Biết thêm gì?* Nguyên nhân thật khiến Na ướt hơn hẳn (Tép đã vào hiên ngừng đếm giọt trên vai).
8. `sh08_tep_one_wipe_ms`: *"Tép lau mặt một cái là xong."* — *Biết thêm gì?* Kết quả trực quan bằng chính chiếc khăn.
9. `sh09_na_wrings_towel_end`: *"Quay sang bên, Na đang vắt chiếc khăn lần thứ hai!"* — *Biết thêm gì?* Callback tiếng nước chảy đầu phim — kết gọn và duyên.

---

## 4. Cổng Kiểm Duyệt Kịch Bản (Người xem khó tính — ĐẠT TRƯỚC TTS)
1. **Đọc riêng lời kể**: Súc tích, có nhịp, 0 câu nối giáo trình, 0 lời khuyên/câu hỏi cuối.
2. **Chỉ nhìn chuỗi hành động**: Tép chạy vào hiên lau mặt → Na đi bộ nhỏ giọt → 1 giây (Tép hứng nhiều hơn) vs cả đường cột đèn → mái hiên (ngực ngang nhau, vai Na hứng thêm) → Na vắt khăn lần 2.
3. **Khớp hình – lời & không bật mí sớm**: Không nhãn `"NA ƯỚT SŨNG!"` ở `sh02`; dùng cùng một cột đèn và mái hiên ở `sh05`.
4. **Phép thử bỏ nguyên nhân**: Nêu rõ điều kiện trời mưa đều rơi thẳng.
5. **Thử bỏ câu cuối**: Câu `sh09` (Na vắt khăn lần 2) là cú chốt hoàn hảo không thể cắt.
