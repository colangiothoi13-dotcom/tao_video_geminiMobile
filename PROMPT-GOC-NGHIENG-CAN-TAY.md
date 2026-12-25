# Hội Người Que • Góc nghiêng và cận bàn tay

**Mục tiêu cho từng cảnh có thao tác quan trọng** — Khi tắt tiếng và ẩn phụ đề, người xem vẫn nhận ra ai đang làm gì, tay chạm vào đâu và vật thay đổi ra sao. Khi làm tập mới, hãy dựng trực tiếp bằng `hanh-dong-v3.mjs` cùng `lib_ep_v3/goc-nghieng-tay.mjs`. Giữ dàn người que gốc, nét đen bo tròn, phục trang và tỉ lệ của từng nhân vật.

## Chọn góc và động tác

- Khi lập bảng phân cảnh trong `kich-ban.md`, ghi rõ hướng nhìn, tay nào giữ, tay nào thao tác, điểm tiếp xúc, lúc vật bắt đầu chuyển động và chi tiết chứng minh kết quả. Lấy mốc thời gian theo giọng thật.
- Dùng góc chếch khoảng 35–60° khi cần đọc cả mắt lẫn hành động. Nghiêng 75–90° khi cần thấy hướng đẩy, kéo, nhìn hoặc chỉ. Giữ hướng trái/phải nhất quán khi cắt. Cho mắt tìm mục tiêu trước, sau đó đầu, vai và khuỷu cùng hướng về vật.
- Chọn dáng tay theo lực tác dụng. `hold` ôm vật, `cap` bám nắp, `pinch` kẹp giấy, `point` dùng ngón trỏ, `press` tì bàn tay, `open` mở tay. Trước khi chạm, các ngón còn mở. Khi đã nắm, điểm tiếp xúc đi cùng vật đến lúc nhả. Cho tay giữ đứng vững khi tay kia xoay hoặc kéo.
- Đưa máy tới gần trước khi chi tiết nhỏ nhất diễn ra. Giữ trong hình phần cổ tay cần thiết, ngón đang tác động, chỗ chạm và phần vật sẽ thay đổi. Tính cả vị trí cuối của vật. Khi kết quả đã rõ, mới cắt hoặc lùi máy để thấy phản ứng. Dùng góc nhìn từ trên xuống nếu bàn tay che chữ hay che vật.
- Tùy diễn biến, có thể cắt thẳng vào tay hoặc giữ một cú máy liên tục. Khi đã thấy rõ động tác ở trung cảnh, giữ cỡ cảnh đó. Vẽ lại bằng vector mỗi khung, để phụ đề ngoài vùng thao tác. Căn tiếng chạm, tiếng bật hoặc sột soạt đúng với hình.

## Tham khảo trong dự án

Mở `mau-goc-nghieng-tay/xem-thu.html` ở thư mục gốc của bản mẫu để xem bản gốc và bản dựng cạnh nhau. Bấm tên thao tác để dừng ở điểm cần soi. Xem bảng `mau-goc-nghieng-tay/goc-nhin-6-nhan-vat.png` để kiểm tra hướng mặt. Mã năm cảnh ở `mau-goc-nghieng-tay/canh.mjs`. Các hàm `shots[maTap](d,t)` dùng giây của tập nguồn.

| Tập | Giây trong bản mẫu | Giây nguồn | Điều cần nhìn thấy |
|---|---|---|---|
| 18 | 0–10,30 | 10,80–21,10 | Cô Sáu nhúng phần nắp, tay dưới giữ lọ, tay trên xoay. Chấm đỏ di chuyển và nắp tách hẳn khỏi miệng lọ. |
| 19 | 10,30–16,10 | 55,90–61,70 | Chú Tư giữ sổ, kẹp góc trang, lật qua gáy và để lộ trang nước dùng. |
| 20 | 16,10–20,40 | 16,40–20,70 | Tay giữ xấp phiếu. Ngón cái và ngón trỏ tay kia rút tờ 10% để lộ tờ 15%. |
| 21 | 20,40–23,07 | 33,10–35,77 | Hai bàn tay Tép tì lên thảm. Cuộn nhỏ dần, phần đã trải dài ra. |
| 22 | 23,07–27,77 | 20,40–25,10 | Ngón trỏ của Kính chạm và nâng gọng, rời gọng rồi chỉ về phía cửa sổ. |

## Cách ghép với V3

Trong tệp dựng nằm ngay trong thư mục của một tập, sau bước `prepare` của V3, truyền `d = pencil(ctx)` vào hàm vẽ. Đây là ví dụ Tếu dùng ngón trỏ nhấn nút trong hai giây. `t` ở ví dụ này là giây tính từ đầu cú máy. Vẽ bối cảnh trước và phụ đề sau.

```js
import {body, solve} from '../hanh-dong-v3.mjs'
import {faceSide, drawSide, grip, armTo, camera, frameHands, easeIn, between}
  from '../lib_ep_v3/goc-nghieng-tay.mjs'

export function nhanNut(d, t) {
  const p = faceSide(body(0, t), 50 + 32 * easeIn(t, 0, .52))
  p.f = {look: 72, down: 58, open: 72, smile: 8}
  const j = solve(p)
  const den = easeIn(t, .22, .80)
  const rut = easeIn(t, 1.16, 1.68)
  const lun = easeIn(t, .80, .99) - easeIn(t, 1.16, 1.39)
  const nut = [108 + 6 * lun, -182]
  const dauNgon = between([48, -146], nut, den - rut)
  const tay = grip(dauNgon, {kind: 'point', angle: -6, size: .96})
  const can = frameHands([[38,-160], [115,-182], [138,-214]], {margin: 18})
  const zoom = easeIn(t, .12, .72) - easeIn(t, 1.38, 1.96)
  camera(d, {x: 43, y: -225, scale: 3.5}, can, zoom, () => {
    drawSide(d, p, j, {hideArms: [0]})
    d.box(119, -229, 28, 73, '#265466', 5)
    d.dot(132, -213, 6, t >= .98 ? '#92ff8d' : '#768b94')
    d.box(nut[0], nut[1] - 10, 15, 20, '#f4ab41', 4, '#332430', 1.5)
    armTo(d, j.a, tay)
    tay.draw(d)
  })
}
```

- `faceSide(p, yaw)` dùng độ. Số dương nhìn sang phải màn hình, số âm sang trái. Dùng `person` của V3 khi chính diện. Với cảnh đi hay chạy, gọi `faceSide` sau `swingArms`, cùng chiều di chuyển. Dùng `{feet:false}` làm đối số thứ ba để giữ chân đã đặt riêng.
- `hideArms:[0]` ẩn tay ở vai `j.a`, `[1]` ở vai `j.b`, `[0,1]` ẩn cả hai để vẽ lại. Vẽ cánh tay xa sau thân theo chiều sâu. Kiểm tra vị trí khuỷu và chân khi đổi hướng. Nếu vật quá xa tầm với, cho nhân vật bước hoặc nghiêng tới.
- `grip([x,y], options)` nhận **điểm chạm**. Điều chỉnh `angle` theo độ, `size` theo tỉ lệ, `flip` để lật bàn tay và `close` từ 0 tới 1 để khép ngón. Khi cầm vật, vẽ `tay.back(d)`, tiếp theo là vật, sau cùng `tay.front(d)` để ngón ôm qua mép. Khi chỉ hoặc tì tay lên bề mặt, dùng `tay.draw(d)`.
- Tính khung cận bằng `frameHands` từ các vị trí biên của cả động tác. Dùng chung một phép biến đổi `camera` cho nhân vật, tay và vật. Giữ mức phóng ổn định trong lúc chạm. Khi cần bám vật đang chạy, di chuyển tâm theo quỹ đạo đã làm mượt.

## Kiểm tra trước khi giao

Xem động tác ở cỡ điện thoại, ẩn chữ và tắt tiếng. Soi 60 khung liên tiếp ở 30 fps quanh điểm chạm, rồi xem ảnh đủ độ phân giải ở lúc ngón khép, vật đổi trạng thái và tay rời đi. Sửa nếu cổ tay đứt, bàn tay cũ còn lộ, khuỷu xuyên thân, tay trượt khỏi vật, vật tự chạy trước khi chạm hoặc chữ che mất kết quả. Mở lại tiếng và phụ đề trong MP4 đã xuất để kiểm tra đúng nhịp. Thực hiện các bước QA còn lại trong `AGENTS.md`.

Muốn dựng lại riêng bản mẫu, chạy từ thư mục dự án bằng `node mau-goc-nghieng-tay/dung-mau.mjs render`. Lệnh dùng các bản thu có sẵn của tập 18–22 và chỉ ghi MP4, SRT trong thư mục mẫu.
