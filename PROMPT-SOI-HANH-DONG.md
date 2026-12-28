# Anti tự kiểm tra phim trước khi giao

Đọc trước lúc dựng và đối chiếu lại trên MP4 đã xuất. Các ví dụ có bằng chứng ở `soi-phim/BAO-CAO.md` và `Soi-phim-01-33.html`. Áp dụng cho tập mới. Giữ nguyên phim đã bàn giao.

## 1. Viết ra việc khán giả thực sự nhìn thấy

Tách từng câu thành các động từ làm thay đổi câu chuyện. Ở mỗi động từ ghi thời gian lời, chủ thể, điểm nhìn, vật, trạng thái trước, khoảnh khắc tiếp xúc, trạng thái sau và phản ứng. Nếu một hành động chủ chốt chưa thể dựng được thì đổi cách kể trước khi thu giọng. Khi lời kể có hai việc nối tiếp, dành hai nhịp cho hình. Cho phép lược một động tác phụ khi khán giả vẫn hiểu rõ quan hệ nhân quả.

Ví dụ cho một cú máy 2 giây ở 30 fps, tùy nhịp thật mà co giãn.

| Khung | Hình cần đọc được |
|---|---|
| 0–7 | Mắt liếc sang vật rồi đầu quay theo. Khán giả nhận ra trạng thái ban đầu. |
| 8–17 | Vai dẫn cánh tay tới, bàn tay mở, vật đứng yên. |
| 18–25 | Ngón chạm rồi khép đúng mép. Khóa điểm cầm trong hệ tọa độ của vật. |
| 26–42 | Vật và tay đi cùng nhau, vật đổi trạng thái rõ trong hình. |
| 43–50 | Vật có điểm tựa mới hoặc có quán tính sau buông. Ngón mở, tay rút. |
| 51–59 | Cho thấy kết quả và phản ứng. Giữ điểm nhìn đủ lâu để đọc. |

Đừng dùng lịch khung này cho mọi cảnh. Chọn theo các từ được nhấn trong âm thanh thật. Ghi khung bắt đầu, khung chạm, khung đổi và khung rời theo thời gian của MP4. Một câu như “bóc vỏ rồi thả lại” cần thấy vỏ tách ra trước lần thả thứ hai. Nếu chỉ kể “với quả đã bóc”, có thể cắt thẳng tới quả đã bóc.

## 2. Kiểm tra mặt, tay, chân, đạo cụ và góc máy

- Dùng `PROMPT-QUAY-MAT-164.md`. Không để nhân vật chạy ngang nhìn khán giả suốt cảnh. Với tư thế riêng, lập mốc cho mắt, góc đầu, nghiêng đầu, chớp mắt và biểu cảm theo nguyên nhân. Khi lắc đầu phải đọc được hai lần đổi hướng. Soi cả khung đi qua 0° để tóc và mũ không đổi bên đột ngột.
- Chỉ giữ một bộ tay. Khi dùng tay chi tiết, ẩn đúng tay cũ, nối vai, khuỷu, cổ tay, ngón. Giữ nguyên vật trong tay trừ khi đã đặt xuống hoặc trao đi. Đừng tắt lớp vợt đúng lúc hai nhân vật đập tay. Dùng tay trống.
- Cận tay cần thấy cả mục tiêu, ngón và thay đổi. Nếu hình cần chứng minh nước vào miệng, phải có đầu ống nối tới miệng, hoặc cắt sang cận miệng đúng nhịp. Kiểm tra viền đầu hai người, gọng kính và mép đạo cụ trong toàn cú máy. Che khuất có chủ ý cần cho người xem thấy thông tin chính trước hoặc sau đó.
- Kiểm tra ba điểm mốc khi đổi vị trí trong không gian. Ví dụ dùng lều, lửa và chân người. Nếu kể người đổi chỗ, diễn cảnh nhấc ghế, di chuyển, hạ ghế, rồi cho khói đổi hướng. Trong `lib_ep_v3/xuong-nen.mjs`, hàm `render` đặt lại biến đổi bằng `resetTransform()`. Lật canvas bên ngoài trước khi gọi hàm đó sẽ mất tác dụng. Đổi tọa độ ngay trong cảnh, giữ trục máy và kiểm tra hình đầu cuối. Nếu chỉ cần góc máy đối diện, có thể vẽ cả cảnh lên canvas phụ trước rồi lật lúc ghép, giữ chữ đúng chiều.
- So sánh ba tập vừa làm. Khi đã có bãi biển, bến sen, rừng, thư viện, hãy giải thích ngay trên vật, trong mặt cắt, hình phản chiếu, bản phác hoặc bối cảnh đang diễn. Tránh lặp sàn lưới, khối đỏ, cầu cam và hai thẻ so sánh cho các chủ đề khác nhau. Chỉ giữ một chuyển động máy có mục đích mỗi nhịp. Lúc cần nhìn tay chạm, lấy nét đúng tay, không để tiền cảnh che hoặc máy trôi khỏi điểm chạm.
- Không đếm chuyển động của nền, zoom hay bụi sáng là chuyển động diễn xuất. Ở hai đầu cú máy, kiểm tra cả vị trí nhân vật so với mốc nền và vị trí của từng bộ phận so với chính nhân vật.

## 3. Kiểm tra tiếng và phụ đề

- Khi tiếng là bằng chứng, để người xem nghe được điều nhân vật nghe. Ví dụ cùng một câu trong phòng vang và phòng đã lót thảm, hoặc cùng lời nói trực tiếp và phát lại. Chừa một khoảng cho âm thanh đó giữa lời dẫn. Chỉ dùng âm thanh tự tạo hay đã được phép dùng.
- Chia phụ đề theo nhịp nói và ý nghĩa. Ưu tiên 1–2 dòng, nếu có đoạn dày chữ thì chia ở ranh giới cụm từ và canh lại audio. Xem trên kích thước màn hình điện thoại. Kiểm tra tên riêng, dấu, từ xuống dòng và lời đọc thực.
- Khi hình làm xong trước câu mô tả, căn lại điểm tiếp xúc hoặc thời gian câu. Dẫn trước có chủ ý được giữ nếu tạo ra câu hỏi và còn đủ hình để xem lời giải.

## 4. Ghi bằng chứng trước khi đánh dấu hoàn tất

Trong QA của tập mới, ghi mốc MP4 và ảnh cho các hành động chủ chốt. Với mỗi cú máy, trả lời cụ thể “Ai chạm vào đâu, vật đã thay đổi vào khung nào, điều gì chứng minh?”. Xem chậm 60 khung quanh thời điểm rủi ro và khung gốc ở độ phân giải đầy đủ. Tắt tiếng, che phụ đề để đọc hành động, sau đó bật tiếng đối chiếu. Nếu thiếu bằng chứng, ghi mục cụ thể cần sửa, dựng lại phần liên quan và xem lại bản mới. Không ghi “khớp 100%” chỉ từ tên hàm, ảnh tĩnh hoặc bảng phụ đề.
