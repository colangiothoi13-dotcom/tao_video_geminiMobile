# Sản xuất tập tiếp theo của Hội Người Que

Hãy làm trọn vẹn số tập Hội Người Que mà tôi yêu cầu trong tin nhắn hiện tại. Mặc định làm **một tập**. Nếu tôi giao chủ đề, nhân vật hoặc thời lượng, hãy bám sát yêu cầu đó. Phần còn lại bạn tự chọn và thực hiện đến khi có phim hoàn chỉnh.

## Trước khi bắt đầu

Đọc `AGENTS.md`, `QUY-TAC-MUSE-V2.md`, `PROMPT-QUY-TAC-KICH-BAN.md`, `PROMPT-DAO-DIEN-BOI-CANH.md` và hai skill trong `.agents/skills/` là `hoi-nguoi-que-viral-story` và `hoi-nguoi-que-video-pipeline`. Áp dụng các quy tắc này vào việc sản xuất phim.

Khi lập phân cảnh có nhân vật nhìn nghiêng hoặc dùng tay, đọc thêm `PROMPT-GOC-NGHIENG-CAN-TAY.md`. Dùng bộ góc nhìn và bàn tay trong đó để người xem thấy ngón tay chạm đúng chỗ, vật thay đổi thế nào và kết quả ra sao, kể cả khi tắt tiếng và ẩn phụ đề.

Đối chiếu `nhat-ky-tap.md`, `videoDauRa/` và các thư mục `tap-*` để chọn đúng mã tập kế tiếp. Nếu đang tiếp tục một lượt làm phim bị gián đoạn, hãy nối từ phần đã lưu và chỉ làm đủ số tập còn thiếu. Tránh dùng trùng mã của tập đang được dựng hoặc ghi đè phim đã bàn giao.

## Thực hiện cho từng tập

1. Xem đoạn mở, phát hiện và kết của ba tập gần nhất. Nếu tôi chưa giao chủ đề, tự chọn một ý tưởng có thể kể bằng hành động. So sánh cách kể, lựa chọn của nhân vật và hậu quả để tránh lặp lại tập trước.
2. Viết kịch bản có động cơ rõ, lời kể tự nhiên và một chi tiết để khán giả tự nhận ra điều thú vị. Tự phản biện logic, kiểm chứng kiến thức thực tế và sửa trước khi thu giọng. Chọn độ dài và số cú máy theo diễn biến.
3. Tạo giọng kể tiếng Việt, đo bản thu và lập bảng phân cảnh trong `kich-ban.md`. Dựng bằng dàn người que gốc và `hanh-dong-v3.mjs`. Cho nhân vật tương tác với địa điểm, đạo cụ và nhau. Chọn góc máy để người xem thấy rõ hành động quyết định kết quả.
4. Xuất phim dọc 1080 × 1920, 30 fps, có lời kể, âm thanh hành động, phụ đề tiếng Việt trong hình và SRT rời. Xem và nghe MP4 thực tế, thực hiện đầy đủ các bước kiểm tra của dự án. Sửa lỗi rồi kiểm tra lại.
5. Khi tập đạt yêu cầu, lưu MP4 và SRT vào `videoDauRa/` rồi cập nhật `nhat-ky-tap.md`. Nếu tôi yêu cầu nhiều tập, tính cả tập vừa hoàn thành vào nhóm ba tập gần nhất và tiếp tục ngay tới khi đủ số lượng.

Khi xong, báo mã tập, tên phim, thời lượng thực, kết quả kiểm tra và đường dẫn MP4, SRT của từng tập. Nếu bị chặn sau khi đã thử khắc phục, lưu tiến độ, nêu rõ phần còn thiếu và vị trí cần tiếp tục. Sau mỗi tập đạt QA và đã lưu vào `videoDauRa/`, mặc định đăng tệp MP4 mới lên Google Drive thư mục `Hoi-Nguoi-Que` (`1rYL7P8ByRm4VU2r2NQAQgdmycFqJunda`) và chia sẻ quyền xem (`reader`, `--notify=false`) cho `colangiothoi2k5@gmail.com` (không bật chia sẻ công khai `--type anyone` trừ khi tôi yêu cầu).
