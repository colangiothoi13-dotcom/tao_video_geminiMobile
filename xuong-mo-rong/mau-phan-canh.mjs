// Editable scene presets. The same data feeds the studio menu and the handoff.
import {actors,byId,clean,frameCount,getPlace,moves} from '../lib_ep_v3/xuong-mo-rong.mjs'

const entries=[
 ['vuon',6,'press',121,'arc','Mây gọi mưa','Đưa ngón tới nút, giữ cận lúc chạm, rồi lùi ra cho thấy cả hai luống cây được tưới.',{x:-58,shot:'auto',prop:'plant',px:-192}],
 ['ga',8,'battay',48,'arc','Gặp nhau ở sân ga','Giữ hai người cùng khung khi bàn tay gặp nhau. Để khoảng trống phía trên cho biển sân ga.',{partner:7,size:107,strength:41,seed:5}],
 ['ca',2,'anh',49,'dolly','Tấm ảnh dưới nước','Đặt máy ảnh ngang mắt. Giữ nhịp sau chớp sáng để đọc phản ứng của Na giữa hai luồng bọt.',{x:-28}],
 ['banh',0,'nem',44,'static','Thử vị trước mẻ bánh','Để lò bánh ở sau vai. Giữ khung cho đến khi Tếu hạ thìa và nhướng mày.',{x:35,gaze:30}],
 ['cho',1,'banhang',55,'out','Chốt đơn chợ tối','Cho thấy cả món hàng lẫn người nhận trong ánh đèn giấy. Giữ cả hai bàn tay trong khung.',{partner:5,size:97}],
 ['thu',7,'goigoi',65,'slide','Kiện cuối trước giờ gửi','Để băng chuyền đi sau Bắp. Dõi theo mép thùng đến khi hai nắp khép và băng dán được kéo qua.',{x:-14}],
 ['rap',3,'giatminh',20,'static','Giật mình ở rạp','Để màn chiếu phía trên vai. Giữ nguyên máy khi Tép bật người lùi, rồi đợi đến lúc hạ tay.',{x:46,size:96}],
 ['gio',4,'nghe',47,'dolly','Tiếng tích tắc','Chú Tư ghé tai khi quả lắc chạy. Để chuyển động của đồng hồ làm mốc cho cái gật đầu.',{x:-43,gaze:30}],
 ['sen',5,'thien',36,'static','Một phút bên sen','Cô Sáu ngồi thiền ở cuối cầu gỗ. Giữ máy tĩnh để thấy nhịp thở, gợn nước và lá lay.',{size:105}],
 ['bien',1,'chay',16,'slide','Sải bước ven biển','Giữ chân trụ và chân rời đất cùng trong hình. Đặt khoảng trống về phía chạy.',{x:-38,gaze:90,strength:46}],
 ['rung',3,'trai',48,'out','Cọc lều cuối cùng','Mở rộng khung để thấy lều, cọc và tay cùng lúc. Theo dõi tay đến khi dây được kéo căng.',{x:-33,size:87}],
 ['doi',2,'mua-dieu',30,'rise','Đón nắng đồi chè','Chừa khoảng trống hai bên vai Na cho tay vung theo nhịp. Đưa máy lên nhẹ để lộ các lớp đồi.',{size:96}],
 ['lang',7,'xedap',24,'slide','Đạp xe qua làng','Giữ trọn hai bánh xe trong khung. Theo nhịp bàn đạp, tránh để cột tiền cảnh che mặt.',{x:0,size:92,strength:48,fg:false}],
 ['pho',6,'giup',54,'arc','Một tay kéo bạn dậy','Giữ điểm nắm trong khung khi Mây kéo Tép đứng lên. Chờ người được giúp tự giữ thăng bằng.',{partner:3,size:100}],
 ['tram',0,'vay',35,'static','Vẫy xe ở trạm','Đặt Tếu lệch về một phía, để cổ tay nổi rõ trước khoảng trống dưới mái trạm.',{x:-49,gaze:30}],
 ['bep',5,'nau',41,'dolly','Nồi súp của Cô Sáu','Giữ miệng nồi trong hình để thấy vòng đảo của thìa. Dừng lại sau nhịp nhấc thìa.',{x:-12}],
 ['lop',8,'giay',87,'static','Máy bay bằng giấy','Để mặt bàn ngay dưới tay Dâu. Thấy được cả nếp gấp lẫn hình chiếc máy bay khi nhấc lên.',{x:-18}],
 ['khach',4,'co',56,'arc','Nước cờ trong phòng khách','Giữ bàn chơi ở giữa hai người. Đợi quân cờ chạm ô mới trước khi chuyển sang phản ứng.',{partner:3,size:96}],
 ['sach',1,'doc',71,'dolly','Đọc đến trang cuối','Giữ mắt kính và trang sách trong cùng khung. Theo nhịp mắt quét qua trang trước khi lật.',{x:22}],
 ['studio',8,'cup',89,'static','Điểm tựa ở quai cốc','Đưa tay tới quai, khép ngón rồi nhấc. Khung cận giữ rõ cả quai cốc và cổ tay trước khi đặt xuống.',{x:-58,shot:'auto'}],
 ['sao',2,'chi',37,'out','Một điểm trên trời','Cho mắt dẫn trước ngón trỏ. Mở khung để lộ khoảng trời ở phía Na đang chỉ.',{x:-62,gaze:30}]
]
export const presets=entries.map(([id,actor,action,frame,cam,title,note,extra],index)=>{
  const place=getPlace(id),a=byId[action],number=String(index+1).padStart(2,'0')
  const config=clean({id,actor,partner:(actor+1)%actors.length,action,cam,light:place.light,x:0,ratio:'9:16',
    prop:'none',strength:32,shot:'wide',seed:29+index*13,...extra})
  return {number,title,note,location:place.name,cast:[actors[actor],...(a?.pair?[actors[config.partner]]:[])],
    move:a?.name??(action==='press'?'Bấm nút':'Nâng cốc'),camera:moves[cam],frames:frameCount(config),
    file:number+'-'+id+'-'+action+'.json',config:{...config,frame}}
})
