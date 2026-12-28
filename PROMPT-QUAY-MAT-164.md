# Quay mặt khi diễn · Hội Người Que

Áp dụng cho sáu người que gốc ở 30 fps. Xem trước bằng `Dong-tac-164-quay-mat.html` và `mau-quay-mat-164/Sau-nguoi-quay-mat.mp4`. Bản HTML cũ là bản đối chiếu. Tệp chính cho mã dựng mới là `lib_ep_v3/quay-mat-164.mjs`. Nó gọi lại thư viện `hanh-dong-v3.mjs` và đầu nghiêng từ `lib_ep_v3/goc-nghieng-tay.mjs`. Không vẽ thêm đầu thứ hai.

## Hướng mắt phải có lý do

- Đi, chạy, chạy nước rút, marathon, leo cầu thang, đạp xe và các chuyển động ngang phải nhìn về đường đi. Khi nghe gọi, liếc trước, xoay đầu, dừng đủ để đọc phản ứng, rồi nhìn lại đường. Không ngoái theo từng sải chân. Khi nhân vật đang chạy mà chỉ đầu xoay, giữ nguyên pha đánh tay, chân trụ và tay khuất.
- Khi có hai người nói chuyện, đặt hai hướng nhìn gặp nhau. Khi nhìn xuống đạo cụ, phối hợp `face.down` và độ nghiêng đầu. Lúc muốn đổi cả hướng chạy, chuyển trọng tâm và đặt chân trụ trước khi đổi hướng thân. Không đổi `flip` hay dấu `yaw` đột ngột trong một khung.
- Cả 164 động tác đều nhận lệnh hướng mặt. Chế độ tự nhiên dùng góc riêng cho 53 động tác cần hướng nhìn. Các động tác còn lại giữ cách diễn vốn có nếu chưa chỉ định. Không bắt người đang ăn, uống, ngáp, ngủ hoặc nhìn xuống trang sách quay ra khán giả. Khi ép góc ở cảnh tiếp xúc, kiểm tra lại đúng điểm miệng, gọng kính hoặc vật đang cầm.
- Mã vai từ 0 đến 5 lần lượt là Tếu, Kính, Na, Tép, Chú Tư và Cô Sáu. Bộ góc là hình vẽ 2D có che khuất từ −90° đến +90°, không có mặt sau đầu. Giới hạn tư thế theo hướng vai. Cần nhìn hẳn ra sau thì xoay cả thân hoặc cắt sang góc máy khác.

## Dùng kho động tác có sẵn

```js
import {drawFrame, prepare, cast} from './lib_ep_v3/quay-mat-164.mjs';
import {loadImage, createCanvas} from '@napi-rs/canvas';

// Khởi tạo một lần khi làm việc từ thư mục dự án.
await prepare(cast.map(c => 'Dan-nguoi-que/' + c.file + '.png'), loadImage, createCanvas);

export function naChay(g, f) {
  // f là khung tính từ đầu cảnh. Nhịp chân tự lặp, đầu chỉ ngoái một lần.
  return drawFrame(g, 'chay', 2, f, {
    props: false, flip: false,
    gaze: [[0,71],[24,71],[43,3],[55,3],[75,71],[119,71]]
  });
}
```

- Với mã đặt trong `tap-*/render_clips_v2.mjs` đổi đường dẫn import thành `../lib_ep_v3/quay-mat-164.mjs`. Dùng khung gốc 800 × 580, điểm đặt chân quanh (400, 508). Khi ghép Xưởng nền, biến đổi cả nhóm theo cùng điểm neo, chỉ vẽ một bóng tiếp đất.
- `gaze: 'auto'` nhìn theo hành động. `'front'` nhìn thẳng. `'glance'` ngoái một lần mỗi chu kỳ mẫu để xem thử. `'legacy'` đối chiếu bản gốc. Một số là góc cố định. Mảng `[[khung,góc],…]` đặt mốc tăng dần và tự làm mềm, mắt dẫn hai khung. `partnerGaze` điều khiển vai phụ. Nếu nhịp chân lấy theo một bộ đếm khác, đặt `gazeFrame` bằng khung thực trong cảnh.
- Góc dương nhìn phải, âm nhìn trái trước lật. Khi `flip:true`, toàn cảnh kể cả hướng mắt được lật một lần. Trường `actor.face.yaw` xuất góc sau lật nếu đang dùng đầu nghiêng. Dữ liệu khớp chính diện nguyên bản có thể không có trường này.
- Với JSON từ xưởng, dùng `render(canvas, entry, f, {theme:'clear'})` hoặc `drawFrame(g,entry.id,entry.i,f,{...entry,partner:entry.j})`. Tránh dùng lệnh CLI cũ để đọc góc mới.

## Cảnh dựng tay riêng

```js
import {body, solve, followTrack} from './lib_ep_v3/quay-mat-164.mjs';
import {faceSide, drawSide} from './lib_ep_v3/goc-nghieng-tay.mjs';

export function phanUng(d, f) {
  const p = faceSide(body(3, f / 90), 44);
  p.f = {...p.f, brow: 18, smile: -12};
  followTrack(p, [[0,44],[18,44],[27,14],[36,51],[45,26],[55,44]], f);
  drawSide(d, p, solve(p));
}
```

Giữ nguyên tay vẽ bằng `grip` và `armTo`, ẩn đúng cánh tay cũ trong `drawSide`. Gọi `followTrack` sau bước dựng thân và biểu cảm, trước `solve` và vẽ. Nếu dùng `swingArms`, không gọi lại `faceSide` chỉ để đổi góc đầu. Có thể gọi `turnHead(p, góc, {look})` thay cho mảng khi đã có đường cong riêng. Với cảnh dựng tay, tự đặt nhịp chớp, nhíu mày và độ mở miệng vì `body()` riêng lẻ không có nhịp chớp tự động của `drawFrame`.

## Kiểm tra trước khi giao

Xem 60 khung quanh lần quay trong MP4. Soi tóc mai và ria Chú Tư, gọng kính, lưỡi trai Tép, kẹp sao Na và búi tóc Cô Sáu lúc qua 0°. Theo dõi tay xa khuất đúng lúc, bàn tay gần không trượt khỏi vật, chân giữ mặt đất. Không dùng chuyển động camera để thay cho diễn xuất. Không xác nhận cảnh đã diễn chỉ vì mã có tên hành động đó.
