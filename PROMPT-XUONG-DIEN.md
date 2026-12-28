# Xưởng diễn 2.5D · Hội Người Que

Mở [Cảnh mẫu](Xuong-dien-2.5D.html#canh-mau) để chọn một trong [21 phân cảnh](Bo-9-nhan-vat/Bang-21-phan-canh.jpg) đã ghép sẵn nhân vật và bối cảnh. Muốn giới thiệu trọn bộ cho Anti, chọn **Chép prompt cho Anti** trong mục **Cảnh mẫu**, rồi dán vào cuộc trò chuyện của dự án. Muốn gửi riêng cấu hình đang chỉnh, dùng **Chép cho Anti** ở thanh trên. Tất cả mã hành động và đường dẫn nằm trong [Danh mục cho Anti](Bo-9-nhan-vat/Danh-muc-Anti.json).

Mở [Xuong-dien-2.5D.html](Xuong-dien-2.5D.html) bằng Edge. Bản này chạy ngay cả khi mất mạng. Muốn thử nhanh, bấm **Bấm nút** để xem từ đầu, rồi chọn **Bắp → Nâng cốc → Cận bàn tay**. Phím ← và → lùi hoặc tiến đúng một khung ở 30 fps.

[Xem 3 đoạn diễn thử](xuong-mo-rong/Hai-khach-moi.mp4) · [Mây và Bắp qua 5 góc](xuong-mo-rong/May-va-Bap-5-goc.png) · [Xem 8 địa điểm](xuong-mo-rong/8-boi-canh.jpg)

[Xem Dâu qua 5 góc](xuong-mo-rong/Dau-5-goc.png) · [Mở thư viện 9 người](Bo-9-nhan-vat/Xem-9-nhan-vat.html) · [Cả 9 cùng diễn](Bo-9-nhan-vat/Xem-9-nhan-vat-164-dong-tac-va-2-tuong-tac.mp4) · [Xem nhanh](Bo-9-nhan-vat/Xem-nhanh-9-nguoi-que.mp4) · [11 biểu cảm](Bo-9-nhan-vat/Xem-11-bieu-cam-9-nhan-vat.mp4)

Trong **Cả 9 cùng diễn**, mỗi người diễn trọn một lượt của từng động tác. Tìm theo tên hoặc số thứ tự. Mục 001–164 theo danh mục V3, mục 165 và 166 lần lượt là bấm nút và nâng cốc. Trong **Xem nhanh**, mỗi ô diễn một động tác khác nhau. Năm ô cuối trình diễn thêm biểu cảm. Ở cả ba video, Dâu luôn ở ô số 9. Mở danh sách **Cả 9 người** để phóng riêng từng ô.

## Prompt dán vào Antigravity

> Làm việc trong dự án Hội Người Que. Đọc AGENTS.md cùng các quy tắc dựng tập đang áp dụng và PROMPT-XUONG-DIEN.md. Dùng nhân vật gốc của dự án. Giữ nguyên sáu vai chính. Ba khách mời Mây, Bắp, Dâu có mã lần lượt là 6, 7, 8. Dùng lib_ep_v3/khach-moi.mjs để vẽ cả chín người. Nếu có JSON đi kèm thì dựng đúng cấu hình bằng lib_ep_v3/xuong-mo-rong.mjs. Nếu không có JSON thì tự chọn nhân vật và địa điểm phù hợp với vấn đề của cảnh.
>
> Trước khi dựng, viết một câu mô tả điều người xem nhìn thấy thay đổi trong khung hình. Chọn nơi có vật gây ra thay đổi đó. Chẳng hạn, ở bưu điện, kiện hàng che khuất địa chỉ, người đưa thư nhấc kiện lên và thấy nhãn bị gập. Dùng chi tiết địa điểm làm bằng chứng. Nếu đổi nền khác mà câu chuyện vẫn y hệt, hãy thêm một sự kiện chỉ xảy ra ở nơi đã chọn. Đối chiếu với ba tập gần nhất để tránh lặp lại cách mở đầu, góc máy và đạo cụ.
>
> Dùng các lớp xa, kiến trúc, sàn, diễn viên, tiền cảnh và ánh sáng. Đặt bóng dưới chân và đồ vật. Cho máy đi theo chủ thể khi có lý do. Khi thao tác quyết định câu chuyện, cho mắt nhìn tới trước, tay đến sau, ngón khép, vật mới di chuyển. Đưa vào cận cảnh đủ thấy cổ tay, ngón, điểm chạm và kết quả. Hai người cùng nắm phải dùng chung một điểm tiếp xúc đến khi buông. Sau đó cho thấy phản ứng. Kiểm tra chuyển động không tiếng và không chữ trước khi ghép lời.
>
> Với thao tác chưa có sẵn, tự viết chuyển động theo hình dạng của đạo cụ bằng grip, armTo và drawSide trong lib_ep_v3/goc-nghieng-tay.mjs. Hai cảnh bấm nút và nâng cốc dùng để học cách đồng bộ. Chọn hành động phù hợp từng tập, tránh mang cùng một bục nút bấm vào mọi nơi. Nếu cần dựng tập hoàn chỉnh, giữ quy trình thoại, âm thanh, phụ đề và kiểm tra của dự án. Bản xem thử trong xưởng chỉ là lớp hình.

## Chọn vai

Sáu vai chính đã đủ tạo sự quen thuộc. Chỉ thêm một vai khi vai ấy đem lại một cách hành động mới. Mỗi cảnh ngắn có thể bắt đầu với một người làm và một người phản ứng. Vai thứ ba nên có thông tin riêng hoặc tác động đến kết quả.

| Mã | Vai | Cách dùng thử |
| --- | --- | --- |
| 0–5 | Tếu, Kính, Na, Tép, Chú Tư, Cô Sáu | Dàn chính có sẵn, giữ cùng thứ tự |
| 6 | Mây | Thích mày mò, quan sát dấu hiệu, kiểm tra đồ vật. Băng đô, búi tóc nâu và áo yếm xanh |
| 7 | Bắp | Chuyển hàng, chạy đua với thời gian, hay phát hiện điều lạ giữa đường. Tóc xoăn, áo cam và túi thư |
| 8 | Dâu | Nhanh nhẹn, hay nhìn kỹ trước khi thử. Hai búi tóc, kẹp lá xanh, má tàn nhang và áo đỏ có túi |

Ba khách mời dùng chung xương, nhịp, hướng mắt và tín hiệu biểu cảm của V3 qua [khach-moi.mjs](lib_ep_v3/khach-moi.mjs). Vẽ khuôn mặt bằng nét vector quay liên tục qua góc chính diện. Mí và độ cong mày của khách mời được quy đổi sang độ mở mắt và độ nâng mày. Hình dáng mắt, tóc và áo có khác biệt giữa từng vai. Chỉ dùng mã 6, 7, 8 trong bộ mở rộng, vì hàm gốc trong hanh-dong-v3.mjs nhận 0–5. Dùng `actor:8` để chọn Dâu làm vai chính hoặc `partner:8` để chọn Dâu làm bạn diễn.

## Xem và đổi cảnh

1. Chọn nền ở cột trái. Chọn người ở cột phải, sau đó chọn **Bấm nút**, **Nâng cốc** hoặc **164 động tác**. Các động tác đôi có thêm ô chọn bạn diễn.
2. Trong **Toàn cảnh**, kéo ngang người hoặc đạo cụ để dịch sang bên. Kéo lên để đưa ra xa và kéo xuống để tới gần. Cụm người và bục/cốc di chuyển cùng nhau để tay luôn với tới. Có thể chỉnh chính xác trong **Vị trí và chiều sâu**.
3. **Tự động** nối hiệu ứng nền mới với nút bấm ở F50. Với cảnh khác, nền mới hoạt động sẵn. **Bật** và **Tắt** ép trạng thái bất kể diễn viên đang làm gì. Có thể bấm trực tiếp nút đỏ trong hình để thử trạng thái. Trên 13 nền cũ, thiết bị bổ sung là đèn đứng, ẩn khi không cần ở chế độ tự động.
4. Đạo cụ tự do gồm chậu hoa, va li hoặc bưu kiện. Một cảnh có một đạo cụ tự do trong giao diện. Nhà cửa và các vật trang trí khác được vẽ theo từng địa điểm. Muốn đổi cấu trúc kiến trúc hãy sửa hàm tương ứng ở [bo-canh.mjs](xuong-mo-rong/bo-canh.mjs).
5. Chọn **Chỉ nền** để ẩn diễn viên và bộ đạo cụ đi cùng. Chọn **Ẩn đạo cụ** nếu muốn dọn cả vật tự do. Chọn sớm, trưa, chiều hoặc tối, chỉnh tiền cảnh, hạt sáng, độ di máy, cỡ người và khung 9:16, 16:9 hoặc 1:1.
6. **Lưu JSON** lưu thông số và khung đang xem, sau đó dùng **Mở JSON** để tiếp tục. **Chép cho Anti** chép cả lời giao việc lẫn JSON. **Xuất hình** xuất PNG tại khung hiện tại hoặc MP4 30 fps từ đầu đến cuối một lượt diễn. Phim xuất ở đây không có âm thanh hay phụ đề.

| Nền mới | Mã | Khi kích hoạt | Chi tiết có thể viết thành chuyện |
| --- | --- | --- | --- |
| Nhà kính | vuon | Vòi tưới phun thành tia | Một chậu ở góc vẫn khô |
| Ga trên cao | ga | Đèn đổi màu, tàu đi vào ga | Hành lý ở phía bên kia vạch |
| Đường hầm thủy cung | ca | Bọt khí nổi lên hai bên | Vật chìm còn bọt nổi |
| Lò bánh mì | banh | Lò sáng và bánh nở | Hai mẻ bánh nở khác nhau |
| Chợ đèn giấy | cho | Hai dãy đèn sáng lên | Màu món đồ đổi khi thắp đèn |
| Bưu điện | thu | Băng chuyền cuốn các kiện hàng | Một kiện che mất nhãn kiện khác |
| Rạp phim sân thượng | rap | Máy chiếu tạo hình trên màn | Một vật chắn chùm sáng |
| Tiệm đồng hồ | gio | Bánh răng, kim, quả lắc chuyển động | Kim đứng dù quả lắc còn chạy |

Cột cuối là gợi ý để viết tiếp. Xưởng hiện thực hiệu ứng ở cột thứ ba. Khi dựng câu chuyện, cần thêm những đạo cụ riêng của kịch bản.

## Mốc tay và camera

- **Nút bấm** dài 180 khung. Chạm ở F42, ấn tới F50, giữ tới F64, nhả về vị trí cũ ở F74. Đèn báo sáng từ F50. Kiểm tra trước và sau F50 để thấy hệ quả.
- **Cốc** dài 180 khung. Ngón chạm quai F42, khép ở F53, bắt đầu nhấc từ F55, giữ cao ở F79–99. Cốc trở lại mặt bàn F122, tay mở và rời quai sau F135. Lòng bàn tay phía sau, quai ở giữa, các ngón ôm phía trước. Mã vẽ ở [can-tay.mjs](xuong-mo-rong/can-tay.mjs).
- **164 động tác** có các chế độ toàn cảnh, cận hai tay của vai đang chọn, bám tay A hoặc tay B. A và B là hai nhánh xương của cùng một người. Với bắt tay, bám B của người diễn chính. Chọn toàn cảnh trước để xác định đúng bên sau khi lật hướng.
- Đã thêm nét ngón cho 14 động tác gồm đứng, đi, chạy, nước rút, lên cầu thang, marathon, vẫy, chỉ, nói, nhún vai, bắt tay, giảng hòa, giúp đỡ và kết bạn. Khi di chuyển nghiêng, tay gần được thêm ngón, tay xa vẫn vẽ sau thân như V3. Các thao tác còn lại giữ cách vẽ tay cũ. Bám camera vào một cổ tay không tự tạo tư thế cầm vật mới.
- Khi người di chuyển nhanh, xem khung liền nhau ở 30 fps. Nếu tay che mặt hoặc máy bám làm rung hình, đổi sang góc rộng, hoặc dựng góc cận riêng giữ khung quanh cả quỹ đạo vật.

## Những gì quan sát được từ Rick’s Clips

Đối chiếu [bảng khung hình cục bộ](../Ricks-Clips-Soi-540-khung.html) và [số đo](../Ricks-Clips-540-khung.csv). Đây là nhận xét từ hình đã xuất. Tệp dựng và phần mềm của kênh chưa được xác nhận.

- [The Strangest Tree of World War I, giây 6](https://www.youtube.com/watch?v=uvpU0esVoKc&t=6s). Trong đoạn 6,000–7,967 giây, thùng gần lệch trái khoảng 100 px còn cây xa lệch 36,9 px theo cùng thước đo. Máy trượt để lộ cây ở cuối câu. Hãy bố trí lớp gần, trung, xa bằng khoảng cách riêng. Tỉ lệ 2,7 lần chỉ mô tả đoạn này.
- [The Pink Prison Cell Experiment, giây 33](https://www.youtube.com/watch?v=HxqtHI62otM&t=33s). Ở 34,800 giây đầu và vai đã chúi xuống nhưng tay vẫn gặp nhau. Đến 35,100 giây hai tay tách rõ. Điểm chạm được giữ xuyên suốt lúc dồn lực. Người đứng sau có phản ứng riêng.
- [Why the Second Draw Always Wins, giây 22](https://www.youtube.com/watch?v=LC8hYwUZ-kU&t=22s). Máy đi cùng người chạy, cột ở sát máy đi qua nhanh, người xa nhỏ hơn. Có nhịp khép mắt bốn khung ngay giữa bước chạy. Ở [giây 43](https://www.youtube.com/watch?v=LC8hYwUZ-kU&t=43s) hình tròn trong mắt dẫn sang khung tròn của cảnh sau.
- [The Spike Effect, giây 13](https://www.youtube.com/watch?v=fRiuArwaa5E&t=13s). Bánh xe, mặt đường và thân xe tạo đường dẫn mắt. Khi máy tiến, mặt người và hốc bánh lớn lên cùng nhau. Nên để vật giải thích nằm ngay trong không gian đang kể, giữ lại ít nhất một vật quen thuộc khi vào cận.

## Dùng từ mã nguồn

Chạy từ thư mục Hoi-nguoi-que-Antigravity. Lưu JSON cạnh tệp HTML hoặc truyền đường dẫn đầy đủ. Lệnh xuất Node dùng bộ canvas và FFmpeg có sẵn trong dự án, giữ nguyên tệp đích nếu tên đã tồn tại.

```powershell
node xuong-mo-rong/xuat.mjs hoi-que-vuon-press.json thu-vuon.mp4
node xuong-mo-rong/test.mjs --full
node xuong-mo-rong/build.mjs
```

Ví dụ dùng trong tệp .mjs đặt tại gốc dự án. Gọi render theo số nguyên khung. Hàm vẽ toàn bộ khung lên canvas có tỉ lệ đã chọn.

```js
import {createCanvas} from '@napi-rs/canvas'
import {defaults,render,frameCount,ratios} from './lib_ep_v3/xuong-mo-rong.mjs'
const p = {...defaults('ca'), actor:8, partner:6, action:'cup', shot:'auto'}
const canvas = createCanvas(...ratios[p.ratio])
const g = canvas.getContext('2d')
for (let f = 0; f < frameCount(p); f++) {
  const info = render(g,p,f)
  // Đưa canvas vào bộ mã hóa 30 fps của tập ở đây.
}
```

Để vẽ riêng người trên lớp sẵn có, gọi `drawFrame(g,'chay',6,f,{gaze:'glance',partner:7})` từ `lib_ep_v3/khach-moi.mjs`. Khung nội bộ 800 × 580, mốc chân (400, 508). Với đoạn quay đầu riêng, truyền `gaze:[[0,0],[12,62],[30,62],[47,0]]` cho hàm này. Dùng `g=null` để lấy tọa độ mà không vẽ.

Bộ kiểm tra đối chiếu dữ liệu xương và mặt của ba khách mời với V3 trên 42.489 khung, thử mọi cặp vai khác nhau của 17 động tác đôi, các mã biểu cảm ở năm góc và một số khung của 21 nền với ba tỉ lệ. Đó là kiểm tra tự động. Khi dựng tập vẫn cần xem lại chính cảnh có đạo cụ, nhất là các góc tự đặt, vị trí kéo thả và các góc cận.
