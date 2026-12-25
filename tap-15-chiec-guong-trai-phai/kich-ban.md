# Tập 15: Tấm nhựa trong suốt và bí mật chiếc gương (`tap-15-chiec-guong-trai-phai`)

- **Tóm tắt 1 câu**: Na thắc mắc vì sao bóng mình trong gương vẫy tay ngược bên nhưng đầu chẳng lộn ngược, nên Kính cầm tấm nhựa trong suốt ghi chữ `"NA"` hướng vào gương để chứng minh gương chỉ lật chiều trước–sau.
- **Diễn viên gốc (`hanh-dong-v3.mjs` + `lib_ep_v3/goc-nghieng-tay.mjs`)**: `Na` (`03-Na.png`), `Kính` (`02-Kinh.png`).

## 1. Đối chiếu chống lặp (Bỏ hoàn toàn khuôn cũ 12 cú / 2 câu hỏi mở đầu / câu hỏi cuối)
- **Không gian 2,5D**: Phòng thử đồ ấm áp với gương đứng vòm đồng thau đặt chếch phải, rèm nhung đỏ đô tiền cảnh trái và sàn gạch caro phối cảnh.
- **Cổng kiểm duyệt kịch bản (5 câu hỏi)**:
  1. Lời kể tự nhiên, không mở bằng 2 câu hỏi, không có cụm giáo trình hay câu hỏi cuối.
  2. Chuỗi hành động rõ ràng khi tắt tiếng: Na vẫy tay phải vòng đỏ → ảnh gương vẫy bên kia → Kính giơ tấm mica `"NA"` trong suốt (vẫn đọc xuôi) → lật ngang bìa đục (ngược) → lật dọc bìa đục (lộn đầu) → Na nháy mắt với chính mình.
  3. Khớp hình–lời 100%, không dán nhãn bật mí sớm ở 4 cú đầu.
  4. Tách biệt nguyên nhân bằng thực nghiệm đối chứng (tấm trong suốt không cần xoay ↔ bìa đục bị người tự xoay ngang/dọc).
  5. Kết bằng hành động cất tấm nhựa và nháy mắt trước gương.

## 2. Nguồn kiểm chứng
- Richard Feynman, *The Feynman Lectures on Physics* / Veritasium & Wikipedia (*Mirror image — Front–back reversal*): Gương phẳng phản xạ trục pháp tuyến (trước–sau / trục Z), không tự đảo trái–phải hay trên–dưới.

## 3. Lời kể Single Source of Truth (`ep15_spec.py`, `62,45s`, 9 cú máy)
Xem trực tiếp mảng `SEGMENTS` trong [ep15_spec.py](file:///d:/video/Hoi-nguoi-que-Antigravity/tap-15-chiec-guong-trai-phai/ep15_spec.py) (100% khớp 25 dòng phụ đề, đã sửa `"Chiếc"` → `"Trước"` khớp đúng bản thu `seg3`).
