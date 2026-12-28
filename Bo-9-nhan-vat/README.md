# Bộ 9 nhân vật cho Antigravity

Khi có yêu cầu làm tập mới, chọn vai theo câu chuyện trong cả 9 người. Giữ nguyên dấu hiệu nhận diện và giọng đã có. Các mã bắt đầu từ 0.

## Lần đầu dùng cả bộ cũ và bộ mới

Mở thư mục dự án `Hoi-nguoi-que-Antigravity` trong Anti. Mở [prompt tiếp nhận](../PROMPT-ANTI-HOC-TAI-NGUYEN.txt) để chép vào khung trò chuyện. Cũng có thể mở [Xưởng diễn](../Xuong-dien-2.5D.html#canh-mau) và chọn **Cảnh mẫu → Chép prompt cho Anti**. Nút **Chép cho Anti** ở thanh trên gửi cấu hình một cảnh qua bộ nhớ tạm. Cả hai nút đều để người dùng tự dán vào Anti.

Mốc tham chiếu cho những phiên sau là tệp hướng dẫn và dữ liệu trong dự án. Khi chuyển máy, cần mang theo các thư mục mã nguồn, ảnh, phông chữ và công cụ liên quan. Tệp ZIP cũ có trước bộ này.

## Các phân cảnh có thể chỉnh sửa

- [Ảnh tổng hợp](Bang-21-phan-canh.jpg) · [Video dọc 21 chương](21-phan-canh-9-nhan-vat.mp4) · [21 tệp cảnh](Canh/) · [Danh mục cho Anti](Danh-muc-Anti.json).
- Mỗi cảnh là một đoạn diễn độc lập, dài một chu kỳ động tác. Trong Xưởng diễn, chọn **Cảnh mẫu**, bấm vào ảnh, xem từ khung gợi ý hoặc kéo thanh thời gian về 0. Đổi vai, thời điểm, góc mặt, cỡ hình hoặc nền tùy câu chuyện. Lưu thành tệp JSON mới để giữ mẫu gốc.
- [01 · Nhà kính](Canh/01-vuon-press.json) có cận tay Mây bấm nút và toàn cảnh vòi tưới. [02 · Ga trên cao](Canh/02-ga-battay.json) cho thấy Dâu và Bắp bắt tay. [20 · Sàn mô hình](Canh/20-studio-cup.json) có cận ngón tay Dâu khép quanh quai cốc. Chú ý thời điểm bàn tay và vật tiếp xúc khi xem chậm.
- [Video 21 nền](Xem-21-boi-canh-2.5D.mp4) và [16 ví dụ cận tay](Xem-16-dong-tac-can-tay.mp4) là các mẫu tham khảo trước đây. Có 14 ví dụ cận tay thuộc bộ 164 động tác, hai tương tác còn lại là `press` và `cup`.
- [Xưởng nền](../Xuong-nen-2.5D.html) dùng để thiết kế lớp xa gần và chuyển cảnh. Xưởng diễn có 13 nền cũ và 8 nền với hiệu ứng riêng. Đọc [hướng dẫn nền](../PROMPT-XUONG-NEN.md), [hướng mặt](../PROMPT-QUAY-MAT-164.md), [tay và góc nghiêng](../PROMPT-GOC-NGHIENG-CAN-TAY.md), [kiểm tra chuyển động](../PROMPT-SOI-HANH-DONG.md).

Trong `Danh-muc-Anti.json`, `scenes[].file` tính từ thư mục này. `first` và `last` là hai mốc khung trong video tổng hợp, tính cả hai đầu. `preview` và trường `frame` trong JSON mẫu là khung gợi ý tính riêng từ đầu cảnh. Để dựng trọn cảnh, chạy `f` từ 0 đến `frameCount(p) - 1` ở 30 fps. Với động tác đơn, bỏ qua mã bạn diễn dự phòng mà Xưởng diễn lưu trong JSON. Mã biểu cảm 0 để nhân vật diễn theo động tác. Mã 1–11 là các lựa chọn cụ thể.

Lệnh `node xuong-mo-rong/goi-phan-canh.mjs` chạy từ gốc dự án, kiểm tra danh mục, khớp xương và một số khung bằng bộ nhớ, giữ nguyên toàn bộ tệp nguồn. Lệnh này không thay thế việc xem lại các đoạn phim khi sản xuất tập mới.

## Chọn vai

| Mã | Nhân vật |
| --- | --- |
| 0–5 | Tếu, Kính, Na, Tép, Chú Tư, Cô Sáu, theo thứ tự |
| 6 | Mây, áo yếm xanh và băng đô |
| 7 | Bắp, tóc xoăn, áo cam và túi thư |
| 8 | Dâu, hai búi tóc, kẹp lá xanh và áo đỏ có túi |

## Xem mẫu

- [Thư viện 3 video](Xem-9-nhan-vat.html) có tìm kiếm và xem riêng từng người. Dâu nằm ở ô thứ 9. Chọn **Cả 9 người → Ô 9 · Dâu** để xem riêng.
- [Cả 9 cùng diễn](Xem-9-nhan-vat-164-dong-tac-va-2-tuong-tac.mp4) gồm 164 động tác V3 và hai tương tác riêng là bấm nút, nâng cốc. [Bản xem nhanh](Xem-nhanh-9-nguoi-que.mp4) đổi người theo từng động tác. [11 biểu cảm](Xem-11-bieu-cam-9-nhan-vat.mp4) dùng cùng thứ tự nhân vật.
- [Năm góc mặt của Dâu](../xuong-mo-rong/Dau-5-goc.png) giúp kiểm tra tóc, chân mày và hướng mặt.
- Mở [Xưởng diễn 2.5D](../Xuong-dien-2.5D.html), chọn **Mở JSON** rồi chọn [Dâu bắt tay Bắp](Dau-bat-tay-Bap.json). Cảnh mở ở khung 48 tại ga trên cao. Có thể đổi vai, hướng mặt, máy quay và nền.

## Dựng cảnh

Dùng [bộ mở rộng](../lib_ep_v3/khach-moi.mjs) cho cả vai chính và bạn diễn. Bộ này điều khiển V3 bên dưới. Mã 6–8 chỉ có trong lớp mở rộng. Ví dụ từ một tệp trong thư mục tập con của dự án, với `g` là ngữ cảnh Canvas 2D và `f` là số khung hình ở 30 fps.

```js
import {drawFrame} from '../lib_ep_v3/khach-moi.mjs'
drawFrame(g, 'battay', 8, f, {partner: 7, gaze: 'auto'})
```

Với JSON của xưởng hoặc tương tác `press` và `cup`, dùng `render(g, cauHinh, f)` và `frameCount(cauHinh)` từ [xuong-mo-rong.mjs](../lib_ep_v3/xuong-mo-rong.mjs). Xem [hướng dẫn chi tiết](../PROMPT-XUONG-DIEN.md). Các video này là bản xem thử không tiếng. Khi dựng tập, vẽ lại theo từng cảnh và làm thoại, phụ đề, âm thanh theo quy trình dự án.

Bộ tài nguyên này dùng cho các lần giao việc tiếp theo. Việc nhận bộ mẫu không khởi động quy trình sản xuất hay đăng phim.
