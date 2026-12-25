# Hội Người Que trong Google Antigravity

Mở thư mục chứa tệp này làm dự án cục bộ. Trong cuộc trò chuyện của dự án, bạn có thể gửi câu sau.

> Đọc BAT-DAU.md và chạy bài thử 5,6 giây. Dùng đúng ảnh Tếu và Kính. Tạo video mới, đối chiếu với mẫu rồi gửi mình đường dẫn và kết quả kiểm tra bằng tiếng Việt.

## Dựng chuyển động từ bản đã sửa tay

Trong dự án này dùng `hanh-dong-v3.mjs` cho cả sáu nhân vật. Tệp `hanh-dong.mjs` được lưu nguyên để đối chiếu với các tập đã dựng. Mở lại `Dong-tac-nguoi-que.html` để kiểm tra trực quan. Chọn Tép, mã 010, dừng ở khung 22 rồi xem lần lượt từng khung 15–45. Thử thêm 011, 012 và 015 với cả hai hướng.

```sh
node hanh-dong-v3.mjs --id di --actor 3 --frame 22 --out thu-tay-tep
node hanh-dong-v3.mjs --id thang --actor 5 --flip --json --out thu-tay-co-sau
```

Từ mã dựng trong thư mục tập, nhập trực tiếp `import { prepare, cast, drawFrame, body, solve, person, swingArms } from '../hanh-dong-v3.mjs'`. Sau khi nạp sáu ảnh với prepare, dùng drawFrame cho chuyển động có sẵn. Khi tự đặt chân, gọi swingArms(p, phase, kind) sau khi đặt thân và trước solve(p). Tham số phase tính bằng radian từ 0 đến 2π cho mỗi chu kỳ hai bước, bắt đầu lúc chân L ở trước. Dùng kind là di, chay, rut, marathon hoặc thang. Giữ thứ tự tay xa, thân áo, tay gần, đầu khi lật. Với JSON, farArm xác định bên khuất. Khi dựng lại động tác, tạo khung mới để tránh dùng nhầm clip cũ.

## Bài thử cho Antigravity

Khi người dùng yêu cầu chạy bài thử, làm việc từ thư mục chứa tài liệu này. Giữ nguyên ảnh gốc, mã dựng và video mẫu. Mỗi lệnh xuất bên dưới cần thư mục mới hoặc trống. Nếu đã chạy trước đó, chọn tên mới và báo đường dẫn thực tế.

1. Đọc `canh.json`. Trong `danh-muc.json` có 164 động tác. Đối chiếu hai mã `vay` và `battay`. Dùng Node.js 18 trở lên. Chạy thử dữ liệu trước, chỉ cần Node.js.

   ```sh
   node hanh-dong-v3.mjs --sequence canh.json --json --out thu-khop
   ```

2. Kiểm tra `thu-khop/khop.json`. Đoạn đầu có 72 khung Tếu vẫy tay. Đoạn sau có 96 khung Tếu bắt tay Kính. Tại khung 48 của đoạn sau, kiểm tra tọa độ `actor.points.B` trùng với `partner.points.A`.

3. Kiểm tra môi trường trước khi dựng ảnh và video.

   ```sh
   node -p "require.resolve('@napi-rs/canvas')"
   ffmpeg -version
   ```

   PNG và MP4 dùng `@napi-rs/canvas` phiên bản 0.1.100. Khi thiếu thư viện và được phép cài trong dự án, chạy `npm install --no-audit --no-fund` tại đây. MP4 cần FFmpeg hỗ trợ H.264 qua libx264. Dùng lệnh `ffmpeg` trong PATH hoặc biến môi trường `FFMPEG` trỏ đến tệp thực thi có sẵn. Tôn trọng quyền của dự án. Nếu thiếu công cụ, ghi rõ công cụ và kết quả đã kiểm tra.

4. Dựng hai động tác bằng mã có sẵn.

   ```sh
   node hanh-dong-v3.mjs --sequence canh.json --theme out --mp4 --out thu-phim
   ```

   Nếu chỉ thiếu FFmpeg, vẫn có thể kết xuất chuỗi PNG nền trong.

   ```sh
   node hanh-dong-v3.mjs --sequence canh.json --out thu-png
   ```

5. Kiểm tra tệp mới trên đĩa. MP4 cần có 168 khung, 30 fps, 5,6 giây, 1200 × 870. Xem hình ở giây 1,2 và 4,0 để kiểm tra vẫy tay và hai bàn tay gặp nhau. Dùng `mau/chuyen-dong.mp4` làm mẫu so sánh. Báo đúng đường dẫn tệp vừa dựng và các điểm chưa kiểm tra được.

## Dùng cho cảnh khác

Mở `Dong-tac-nguoi-que.html` trong Edge để xem và thử vai. Để xuất nhiều cảnh, dùng **Thêm vào chuỗi** rồi **Xuất chuỗi → Lệnh cho Muse**. Tệp JSON này dùng được trực tiếp với tham số `--sequence` của Antigravity. Giữ tệp mẫu riêng.

| Chỉ số | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Vai | Tếu | Kính | Na | Tép | Chú Tư | Cô Sáu |

Mỗi phần tử JSON chứa `id` là mã động tác, `i` là vai chính, `j` là bạn diễn. Với cảnh hai người, chọn hai chỉ số khác nhau. Dùng `flip` để lật ngang và `props` để hiện đạo cụ. Ví dụ Na tưới cây rồi Tép giật mình.

```json
[{"id":"tuoi","i":2,"j":3,"props":true},{"id":"giatminh","i":3,"j":2,"props":true}]
```

## Khi người dùng yêu cầu làm phim

Thư viện dựng động tác 2D không tiếng và nối bằng cắt thẳng. Khi làm tập hoàn chỉnh, áp dụng các mục sản xuất trong `QUY-TAC-MUSE-V2.md` cho kịch bản, nhịp kể, bố cục dọc, chuyển động máy, giọng Việt, phụ đề và hiệu ứng âm thanh. Giữ sáu ảnh gốc trong `Dan-nguoi-que`. Dùng chuỗi PNG khi cần ghép nền. Xem và nghe bản xuất trước khi báo hoàn tất. Bài thử không yêu cầu đăng tải, gửi tệp, thay đổi lịch hay tạo tác vụ định kỳ.
