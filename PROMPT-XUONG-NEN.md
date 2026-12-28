# Xưởng nền 2.5D của Hội Người Que

[Mở xưởng](Xuong-nen-2.5D.html) · [Xem cả 15 mẫu](xuong-nen/Xem-thu-15-nen.mp4) · [Xem bảng hình](xuong-nen/Bo-nen.jpg) · [Bộ PNG và JSON](xuong-nen/Bo-13-nen-PNG.zip)

## Chọn và chỉnh bằng chuột

1. Mở `Xuong-nen-2.5D.html` bằng Edge hoặc Chrome. Tệp này có thể chạy độc lập và không cần máy chủ. Mở **Thư viện nền** để tìm theo tên, đồ vật hoặc nhóm. Chọn một hình sẽ nạp thiết lập gợi ý của nền đó. Dùng Hoàn tác nếu muốn lấy lại các chỉnh sửa vừa rồi.
2. Trong **Máy quay**, kéo trên hình để dịch máy và lăn chuột để thu phóng. Đặt ánh sáng, chuyển động, hướng, biên độ, đường chân trời, độ sâu tương đối và thời lượng 1–60 giây. Kéo thanh thời gian hoặc dùng phím ← → để soi từng khung. Đồng hồ hiển thị giây và khung trong giây. Tốc độ xem và lặp lại chỉ áp dụng cho bản xem thử.
3. Trong **Lớp nền**, chọn lớp rồi kéo để dời, cuộn để đổi cỡ, bấm mắt để ẩn hoặc hiện. Giảm Z để đưa lớp gần máy, tăng để lùi ra xa. Chạy thử **Trượt ngang** để nhìn độ trượt. Nút đặt lại lớp sẽ đưa lớp đó về vị trí ban đầu. Khi dịch xa, kiểm tra cả đầu và cuối cú máy để tránh hở mép. Ô caro biểu thị vùng trong suốt. Bật lại hậu cảnh trước khi xuất MP4 vì MP4 không giữ độ trong suốt.
4. Trong **Nhân vật**, chọn một trong sáu người que, kéo ngang và dọc để đặt chân lên sàn, lăn chuột để đổi cỡ. Dùng góc mặt từ −90° đến 90°. Đây là nhân vật thử bố cục có chớp mắt và nhịp thở. Dùng hoạt cảnh V3 cho tập phim.
5. Với **Quét qua cảnh** hoặc **Chia đôi cảnh**, chọn hai địa điểm trong bảng máy quay. Đảo chiều máy cũng đảo hướng quét. Hai cảnh dùng chung ánh sáng. Dùng nút vùng an toàn để kiểm tra chỗ đặt phụ đề. Vạch chỉ dẫn không xuất vào phim.
6. Bấm **Mã cho Anti → Sao chép** và dán vào chat của Antigravity khi mở dự án này. Hoặc lưu JSON, đưa tệp đó cho Anti. Nút **Mở** đọc lại JSON. Xưởng tự nhớ cấu hình gần nhất trong trình duyệt khi được phép. Hãy lưu JSON riêng cho từng phương án muốn giữ.
7. **Xuất nền** tạo PNG ở khung đang xem, ZIP gồm các lớp PNG đang bật cùng JSON, hoặc MP4 H.264 ở 30 fps. Video nền sạch không có âm thanh hay phụ đề. Nhân vật thử chỉ có trong PNG, ZIP hoặc MP4 khi đánh dấu kèm nhân vật. JSON luôn giữ tùy chọn thử nhân vật.

## Dùng cho tập mới trong Antigravity

Làm theo quy tắc dự án và bảng phân cảnh. Khi nhận cấu hình, lưu nó trong thư mục tập, dùng đúng mã nền, màu, máy, thời lượng và vị trí lớp. Nếu chưa có chỉ định, lựa chọn địa điểm theo hành động và điều kiện ánh sáng của kịch bản. Dùng các nền làm điểm xuất phát, thêm đạo cụ có vai trò cụ thể hoặc vẽ riêng nếu cần. So sánh với ba tập trước. Không ép mọi tập dùng chung một phòng hoặc cùng một đường máy.

| Nhóm | Mã dựng |
|---|---|
| Thiên nhiên | `sen` bến sen · `bien` bờ biển · `rung` rừng thông · `doi` đồi chè |
| Phố làng | `pho` phố đèn lồng · `lang` đường làng · `tram` trạm xe buýt |
| Nội thất | `bep` bếp nhà · `lop` lớp học · `khach` phòng khách · `sach` thư viện |
| Giải thích | `studio` sàn mô hình · `sao` đài thiên văn |
| Chuyển cảnh | `wipe` quét qua cây · `split` chia đôi · đặt mã hai nơi ở `first` và `second` |

Bảy chế độ máy gồm `static` tĩnh, `slide` trượt ngang, `rise` trượt dọc, `dolly` tiến, `out` lùi, `arc` vòng cung nhỏ và `rack` chuyển nét. Bốn thời điểm gồm `morning`, `noon`, `sunset`, `night`. `seed` điều khiển biến thể chi tiết, giữ nguyên trong cùng bối cảnh. Kích thước Full HD lần lượt là 1080 × 1920, 1920 × 1080 hoặc 1080 × 1080. Khung ngang và dọc có vùng nhìn khác nhau.

## Gắn người que và đạo cụ vào đúng chiều sâu

Ví dụ cho tệp .mjs ngay trong thư mục một tập. Dùng Canvas của tập phim sau khi đã khởi tạo V3. Thay cấu hình mẫu bằng JSON do người dựng chọn. Gọi lại từng khung với thời gian cục bộ theo giây tính từ đầu cú máy.

```js
import {render as veNen, preset} from '../lib_ep_v3/xuong-nen.mjs'
import {pencil,body,solve} from '../hanh-dong-v3.mjs'
import {faceSide,drawSide} from '../lib_ep_v3/goc-nghieng-tay.mjs'

const cauHinh = {...preset('sen'), actor: 4, ax: -30, az: 0, yaw: 45, size: 100}

export function veKhung(ctx, frame) {
  const t = frame / 30
  veNen(ctx, cauHinh, t, {
    actor({g,p,sprite,shadow}) {
      if (p.actor < 0) return
      const heSo = (p.ratio === '16:9' ? .77 : .89) * p.size / 100
      const nguoi = faceSide(body(p.actor,t*.37),p.yaw)
      nguoi.f = {open: 65, smile: 47, look: 35}
      shadow(p.ax,p.az,59*heSo)
      sprite(p.ax,p.az,()=>drawSide(pencil(g),nguoi,solve(nguoi)),heSo)
    }
  })
}
```

- Thứ tự vẽ là `far → midbg → floor → mid → fg → light`. Hàm `actor` chạy trong lớp `mid`, sau các đạo cụ nền và trước tiền cảnh. Nếu ẩn lớp này, nhân vật cũng bị ẩn. Với cảnh đôi, hàm chạy theo từng vùng cắt và nhận `id` của địa điểm đang vẽ. Tính mọi chuyển động theo thời gian để hai vùng khớp nhau.
- Bắt buộc dùng `g` được truyền vào hàm khi vẽ nhân vật, kể cả khi chuyển nét. `point(x,y,z)` cho tọa độ `x,y` và tỉ lệ `s` trên khung. Gốc ở tâm sàn. X tăng về bên phải, Y tăng lên trên, Z dương đi xa. `sprite(x,z,fn,scale,y)` đặt hình ở độ cao y. `shadow(x,z,r)` vẽ bóng chân. `block(x,y,z,w,h,d,color)` vẽ khối hộp có đáy ở y. Dùng chung phép chiếu cho đạo cụ, tay và người. Đặt đồ có tương tác trong mã tập để kiểm soát ngón tay và thứ tự che khuất.
- Đây là cảnh 2.5D. Một số thành phần vẽ trên mặt phẳng, một số dùng hình học phối cảnh. Góc vòng cung được giới hạn để tránh lộ cạnh của hình phẳng. Kiểm tra chỗ tiếp đất và vị trí người tránh lọt vào vật, mép nước hoặc đồ nội thất. Dùng `{only:'fg'}` hoặc tên lớp khác để xuất riêng. Đặt phụ đề sau khi hoàn tất cả sáu lớp.
- Phim hoàn chỉnh giữ lời kể, âm thanh hành động và phụ đề theo quy trình của dự án. Nền thử không phải một tập phim.

## Xuất bằng Node nếu trình duyệt thiếu bộ mã hóa

Chạy từ gốc dự án. Tham số thứ nhất nhận mã nền hoặc đường dẫn đến JSON. Chọn tên đích chưa tồn tại. Lệnh dưới xuất nền sạch, bỏ nhân vật thử.

```powershell
node xuong-nen/xuat.mjs sen xuong-nen/ben-sen.mp4
node xuong-nen/xuat.mjs pho xuong-nen/pho.png 2.5
node xuong-nen/xuat.mjs "duong-dan-den-cau-hinh.json" xuong-nen/nen-cua-toi.mp4
```

Dùng Node 18 trở lên với `@napi-rs/canvas` của dự án và FFmpeg trong `.tools/ffbin` hoặc đặt biến môi trường `FFMPEG`. Không cần cài công cụ lập trình khi mở bản HTML đóng gói.
