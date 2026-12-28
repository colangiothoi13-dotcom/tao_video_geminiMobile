// cli.mjs
import { createRequire } from "node:module";
import fs from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { parseArgs } from "node:util";
import { once } from "node:events";

// mat.mjs
var cast = [
  {
    name: "Tếu",
    file: "01-Teu",
    eyes: [[455, 373], [593, 360]],
    brows: [[445, 295], [583, 279]],
    mouth: [525, 528, 92, 61],
    angle: -0.085,
    marks: [[552, 264, 619, 296], [411, 278, 474, 315], [555, 333, 630, 387], [418, 345, 492, 398], [430, 494, 621, 574]]
  },
  {
    name: "Kính",
    file: "02-Kinh",
    eyes: [[415, 413], [612, 398]],
    brows: [[413, 291], [604, 268]],
    mouth: [520, 559, 78, 53],
    angle: -0.04,
    marks: [[561, 241, 655, 287], [369, 302, 456, 315], [570, 368, 643, 424], [385, 384, 457, 439], [484, 548, 565, 575]]
  },
  {
    name: "Na",
    file: "03-Na",
    eyes: [[430, 414], [585, 395]],
    brows: [[414, 337], [565, 322]],
    mouth: [529, 528, 84, 56],
    angle: -0.09,
    lashes: true,
    marks: [[533, 299, 616, 342], [373, 330, 451, 360], [546, 367, 628, 426], [383, 383, 473, 443], [488, 494, 614, 567]]
  },
  {
    name: "Tép",
    file: "04-Tep",
    eyes: [[459, 462], [609, 448]],
    brows: [[451, 386], [611, 371]],
    mouth: [530, 606, 84, 61],
    angle: -0.05,
    marks: [[565, 344, 669, 423], [397, 363, 507, 430], [575, 415, 653, 484], [420, 426, 501, 496], [445, 553, 618, 691]]
  },
  {
    name: "Chú Tư",
    file: "05-Chu-Tu",
    eyes: [[439, 372], [596, 365]],
    brows: [[421, 285], [609, 274]],
    mouth: [522, 552, 65, 43],
    angle: -0.02,
    marks: [[558, 253, 660, 304], [368, 263, 470, 320], [553, 345, 642, 384], [396, 352, 487, 389], [468, 516, 579, 552]]
  },
  {
    name: "Cô Sáu",
    file: "06-Co-Sau",
    eyes: [[412, 467], [592, 455]],
    brows: [[412, 391], [556, 390]],
    mouth: [511, 576, 77, 53],
    angle: -0.064,
    lashes: true,
    marks: [[527, 370, 604, 401], [376, 380, 455, 407], [526, 429, 657, 484], [338, 447, 469, 494], [485, 551, 557, 591]]
  }
];
var clamp = (x, a, b) => Math.min(b, Math.max(a, x));
var pose = (open, look, brow, mouth2, smile, extra = {}) => ({
  open,
  look,
  brow,
  mouth: mouth2,
  smile,
  tilt: 0,
  quirk: 0,
  lid: 0,
  arch: 0,
  wink: 0,
  skew: 0,
  teeth: 0,
  round: 0,
  ...extra
});
var originals = [
  pose(62, 0, 15, 48, 72, { teeth: 100, skew: 16 }),
  pose(63, 0, 5, 0, -8, { quirk: 62, skew: 10 }),
  pose(60, 0, 0, 0, 52, { skew: 55, quirk: 24 }),
  pose(66, 0, -35, 95, 65, { tilt: 78 }),
  pose(0, 0, 10, 0, 70, { arch: 100 }),
  pose(43, 55, 0, 0, -23, { lid: 100, skew: 19 })
];
var presets = [
  null,
  pose(63, 0, 0, 0, 8),
  pose(0, 0, 32, 93, 85, { arch: 100, teeth: 30 }),
  pose(44, 65, -10, 0, -26, { lid: 100, quirk: 95, skew: 38, tilt: 25 }),
  pose(100, 0, 95, 98, 0, { round: 100 }),
  pose(71, 0, -67, 43, -64, { tilt: 100, lid: 86, teeth: 100 }),
  pose(59, -14, -14, 0, -92, { tilt: -80 }),
  pose(64, -10, 12, 0, 76, { arch: 84, wink: 100, skew: 33, quirk: 55 }),
  pose(44, -75, 0, 0, 29, { lid: 88, quirk: 64, skew: 84 }),
  pose(88, 41, 17, 38, -68, { tilt: -94, teeth: 100, skew: -17 }),
  pose(33, -30, -41, 0, -8, { lid: 100, skew: -7 }),
  pose(92, 0, 56, 76, 86, { teeth: 27 })
];
function config(i, key) {
  return { ...key ? presets[key] : originals[i], key, original: key === 0 };
}
function clearInk(ctx, marks) {
  const x0 = 310, y0 = 210, W = 400, H = 500;
  const data = ctx.getImageData(x0, y0, W, H), pix = data.data;
  const mask = new Uint8Array(W * H);
  for (const [x1, y1, x2, y2] of marks) {
    for (let y = y1 - y0; y <= y2 - y0; y++) {
      let l = Infinity, r = -1;
      for (let x = x1 - x0; x <= x2 - x0; x++)
        if (pix[(y * W + x) * 4] < 155) {
          l = Math.min(x, l);
          r = x;
        }
      if (r >= l) for (let dy = -4; dy <= 4; dy++) mask.fill(1, (y + dy) * W + l - 4, (y + dy) * W + r + 5);
    }
  }
  const touched = [];
  for (let j = 0; j < mask.length; j++) {
    if (!mask[j]) continue;
    touched.push(j * 4);
    let l = j - 1, r = j + 1, u = j - W, d = j + W;
    while (mask[l]) l--;
    while (mask[r]) r++;
    while (mask[u]) u -= W;
    while (mask[d]) d += W;
    const a = 1 / (j - l), b = 1 / (r - j), c = W / (j - u), e = W / (d - j);
    for (let k = 0; k < 3; k++) pix[j * 4 + k] = (a * pix[l * 4 + k] + b * pix[r * 4 + k] + c * pix[u * 4 + k] + e * pix[d * 4 + k]) / (a + b + c + e);
  }
  for (let pass = 0; pass < 7; pass++) for (const base of touched) {
    for (let j = base; j < base + 3; j++) pix[j] = (pix[j - 4] + pix[j + 4] + pix[j - 4 * W] + pix[j + 4 * W]) * 0.25;
  }
  ctx.putImageData(data, x0, y0);
}
async function prepare(images, loadImage, canvas) {
  await Promise.all(cast.map(async (a, i) => {
    const im = await loadImage(images[i]);
    if (im.width !== 1024 || im.height !== 1536) throw Error("Ảnh không đúng kích thước");
    a.base = canvas(1024, 790);
    const g = a.base.getContext("2d", { willReadFrequently: true });
    g.drawImage(im, 0, 0);
    clearInk(g, a.marks);
    isolate(i, g);
  }));
}
var ink = "#080706";
function line(g, x, y, cx, cy, x2, y2, width) {
  g.beginPath();
  g.moveTo(x, y);
  g.quadraticCurveTo(cx, cy, x2, y2);
  g.lineWidth = width;
  g.stroke();
}
function eye(g, i, side, p, brows, eyes) {
  const a = cast[i], s = side ? 1 : -1;
  const [x, y] = a.eyes[side], [bx, by] = a.brows[side];
  const f = p.open / 100 * (side ? 1 - p.wink / 100 : 1), gaze = p.look * 0.19;
  const h = 42 * f, w = 15 + 9 * f, half = 39 + 5 * p.lid / 100;
  const tilt = p.tilt / 100;
  const maxLift = side && (i === 2 || i === 5) ? 9 : i === 3 ? 13 : 26;
  const brow = by - (p.brow * 0.24 + s * p.quirk * 0.23);
  const lift = clamp(brow, by - maxLift, Math.min(by + (i === 1 ? 10 : 24), y - h - 22));
  const slope = tilt * (i === 1 ? 10 : i === 3 ? 17 : 18) - s * p.quirk * 0.055;
  const arc = 14 - 10 * Math.abs(tilt);
  if (brows) {
    g.save();
    g.translate(bx, lift);
    g.rotate(a.angle);
    line(g, -s * 37, slope, 0, -arc, s * 37, -slope, [13, 13, 11, 24, 23, 10][i]);
    g.restore();
  }
  if (!eyes) return;
  g.save();
  g.translate(x, y + (p.down || 0) * 0.145);
  g.rotate(a.angle);
  const lid = p.lid / 100;
  const upper = h * (1 - lid * 0.9), lower = h * (0.76 + 0.24 * Math.max(lid, clamp((f - 0.76) / 0.12, 0, 1)));
  const crease = -(p.arch + (side ? p.wink * 0.3 : 0)) * 0.23 * (1 - f) ** 2;
  if (f > 0.055) {
    g.save();
    g.beginPath();
    g.rect(-half - 6, -upper, half * 2 + 12, upper + lower);
    g.clip();
    g.beginPath();
    g.ellipse(gaze, 0, w, Math.max(h, 2), 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }
  const ly = lid > 0.5 ? -upper : lower;
  const hasLine = lid > 0.5 || f < 0.88;
  if (hasLine) {
    line(g, -half, ly - crease * 0.4, 0, ly + crease * 1.7, half, ly - crease * 0.4, f < 0.15 ? 13 : 10);
  }
  if (a.lashes) {
    const q = hasLine ? s * (half - 5) : gaze + s * (w - 4), yy = hasLine ? ly - crease * 0.4 : 4;
    line(g, q - s * 5, yy, q + s * 9, yy - 1, q + s * 14, yy - 13, 7);
  }
  g.restore();
}
function mouth(g, i, p) {
  const [x, y, r, h] = cast[i].mouth;
  const opening = p.mouth / 100, smile = p.smile / 100;
  const round = p.round / 100;
  const w = r * (0.78 + 0.22 * Math.abs(smile) + 0.11 * opening - 0.43 * round);
  g.save();
  g.translate(x, y + (i === 4 ? 5 : 0));
  g.rotate(cast[i].angle - p.skew * 4e-3);
  if (opening < 0.045) {
    line(g, -w, -smile * h * 0.28, 0, smile * h * 0.72, w, -smile * h * 0.28, i === 4 ? 10 : 13);
  } else {
    let shape = function() {
      g.beginPath();
      g.moveTo(-w, yEdge - edge);
      g.bezierCurveTo(-reach, topY - round * h * 0.24, reach, topY - round * h * 0.24, w, yEdge - edge);
      g.quadraticCurveTo(w + edge * 0.5, yEdge, w, yEdge + edge);
      g.bezierCurveTo(w * 0.83, lowY * 1.3, -w * 0.83, lowY * 1.3, -w, yEdge + edge);
      g.quadraticCurveTo(-w - edge * 0.5, yEdge, -w, yEdge - edge);
      g.closePath();
    };
    const yEdge = -smile * h * 0.35;
    const topY = -opening * h * 0.73 + smile * h * 0.45;
    const lowY = opening * h * 1.12 + smile * h * 0.28;
    const edge = Math.max(0.8, h * opening * (1 - round) * 0.23);
    const reach = w * (0.9 + round * 0.18);
    shape();
    g.fill();
    g.save();
    g.clip();
    if (opening > 0.25 && p.teeth < 90) {
      g.fillStyle = "#f18280";
      g.beginPath();
      g.ellipse(0, lowY * 0.84, w * 0.57, h * 0.31 * opening, 0, 0, Math.PI * 2);
      g.fill();
    }
    if (p.teeth > 1) {
      const level = topY * 0.72 + (lowY - topY * 0.72) * p.teeth * 0.01;
      const sides = level - h * 0.23;
      g.fillStyle = "#fff";
      g.beginPath();
      g.moveTo(-w - 8, -130);
      g.lineTo(w + 8, -130);
      g.lineTo(w + 8, sides);
      g.quadraticCurveTo(0, level + h * 0.28, -w - 8, sides);
      if (p.teeth > 92) g.rect(-w - 6, -140, 2 * w + 12, 280);
      g.fill();
      g.lineWidth = i === 4 ? 5 : 7;
      for (const q of [-0.63, -0.21, 0.21, 0.63]) {
        g.beginPath();
        g.moveTo(w * q, -85);
        g.lineTo(w * q, level + h * 0.06);
        g.stroke();
      }
    }
    g.restore();
    shape();
    g.lineWidth = i === 4 ? 9 : 12;
    g.stroke();
  }
  g.restore();
}
var geo = [[514, 386, 675], [506, 389, 679], [506, 397, 683], [515, 462, 766], [510, 388, 679], [506, 460, 735]];
function isolate(i, g) {
  const [cx, cy, bottom] = geo[i], pixels = g.getImageData(0, 0, 1024, 790), a = pixels.data;
  for (let y = 0; y < 790; y++) for (let x = 0; x < 1024; x++) {
    const k = (y * 1024 + x) * 4, dx = x - cx, dy = y - cy;
    let edge = bottom - [173e-5, 175e-5, 179e-5, 162e-5, 177e-5, 194e-5][i] * dx * dx;
    if (i === 1 && x > 710 && y > 380 && y < 575) {
      let l = 802 - 188e-5 * dy * dy;
      if (x >= l) {
        a[k + 3] = 0;
        continue;
      }
      if (x >= l - 18) a[k] = a[k + 1] = a[k + 2] = 1;
      else if (y < 490) {
        a[k] = 249;
        a[k + 1] = 185 + Math.round((x - 720) * 0.08);
        a[k + 2] = 132;
      }
    }
    if (i === 5 && x > 392 && x < 463 && y >= 645) {
      if (y < edge - 16) {
        const q = (Math.round(y - 21) * 1024 + 486) * 4;
        for (let b = 0; b < 3; b++) a[k + b] = a[q + b];
      } else a[k] = a[k + 1] = a[k + 2] = 0;
    }
    if (i === 2 && Math.abs(dx) > 135) edge = Math.max(670, edge);
    if (y > bottom - 119 && Math.abs(dx) < (i === 2 ? 390 : 260) && y > edge || y >= bottom || i === 1 && dx > 160 && dy >= 180 && x > cx + Math.sqrt(Math.max(0, 293 * 293 - dy * dy)) + 5) {
      a[k + 3] = 0;
      continue;
    }
    if (i === 1 && x >= 790 && y >= 480 || i === 3 && x > 784 && y > 615 || i === 3 && y > 653 && x > 725) {
      a[k + 3] = 0;
      continue;
    }
    if (dx * dx + dy * dy > 236 * 236 && a[k + 2] > 175) {
      a[k + 3] = Math.round(255 * clamp((252 - a[k + 2]) / 75, 0, 1));
    }
  }
  g.putImageData(pixels, 0, 0);
}
function drawHead(g, i, x, y, rot, face = {}, size = 1) {
  const [cx, cy] = geo[i], p = { ...config(i, 1), smile: 24, quirk: [0, 37, 30, 0, 0, 20][i], tilt: i === 3 ? 42 : 0, skew: i === 2 ? 48 : 0, ...face };
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.scale(0.303 * size, 0.303 * size);
  g.translate(-cx, -cy);
  g.drawImage(cast[i].base, 0, 0);
  g.strokeStyle = g.fillStyle = ink;
  g.lineJoin = g.lineCap = "round";
  g.translate((p.turn || 0) * (i === 1 ? 6 : 23), 0);
  eye(g, i, 0, p, true, true);
  eye(g, i, 1, p, true, true);
  mouth(g, i, p);
  g.restore();
}

// danh-muc.mjs
var groups = ["Di chuyển", "Sinh hoạt", "Thể thao", "Làm việc", "Giao tiếp", "Giải trí", "Phản xạ"];
var list = `
#1
dung|Đứng|90|Trọng tâm dồn sang một chân, vai nhô nhẹ theo hơi thở.
ngoi|Ngồi xuống ghế|96|Dò ghế, hạ hông, đặt tay lên đùi rồi đứng lên.
nam|Nằm nghỉ|96|Nằm nghiêng, gác tay và co chân thư giãn.
quy|Quỳ gối|90|Hạ một gối, ổn định rồi đạp chân đứng dậy.
xom|Ngồi xổm|78|Hông lùi, gối mở và tay đưa ra giữ thăng bằng.
vuon|Vươn vai|96|Đan nhịp thở với hai tay vươn cao và thả lỏng.
cui|Cúi người|84|Mắt đi trước, gập từ hông rồi ngẩng lên.
xoay|Xoay người|96|Đổi hướng nhìn, thu vai xa và xoay gót theo.
kieng|Kiễng chân|72|Nâng gót, giữ mũi chân chạm sàn.
di|Đi bộ|60|Tay và chân đối bên, bàn chân trụ lùi theo mặt đất.
chay|Chạy bộ|48|Hai chu kỳ chạy, chân sau gấp lên và có pha bay.
rut|Chạy nước rút|36|Thân đổ trước, khuỷu đánh mạnh và sải dài.
loco|Nhảy lò cò|54|Một chân giữ co, chân kia nén rồi bật hai lần.
nhay|Bật nhảy|60|Hạ hông lấy đà, bật, co chân rồi chùng gối tiếp đất.
thang|Leo cầu thang|72|Bước lên từng bậc và duỗi chân đẩy thân lên.
leo|Leo núi|96|Tìm mấu bám, kéo thân và đổi chân đạp.
bo|Bò|72|Trọng lượng chuyển giữa bàn tay và đầu gối đối bên.
truon|Trườn|84|Khuỷu kéo, thân sát mặt đất và gối co luân phiên.
boi|Bơi sải|60|Vươn tay, quạt nước, nghiêng mặt lấy hơi.
xedap|Đi xe đạp|60|Tay giữ ghi đông, hai bàn chân bám hai bàn đạp đối nhau.
xemay|Lái xe máy|84|Bám tay lái, nhún qua gờ và nghiêng người nhẹ.
oto|Lái ô tô|96|Hai tay bám vô lăng và đánh lái qua khúc cua.
tau|Đi tàu|108|Ngồi cạnh cửa sổ, nhìn cảnh vật trôi qua.
bus|Đi xe buýt|90|Tay vịn quai, thân đu đưa khi xe hãm.
cheo|Chèo thuyền|78|Cắm mái chèo, ngả lưng kéo rồi nhấc mái lên.
van|Lướt ván|90|Hạ gối, nghiêng ván đón sóng và dang tay cân bằng.
patin|Trượt patin|60|Luân phiên đẩy chân ra ngoài trên bánh lăn.
bang|Trượt băng|90|Lướt một chân, nhấc chân sau và mở tay.
#2
nau|Nấu nướng|90|Giữ nồi, đảo muỗng theo vòng và nhấc thử.
gap|Gắp thức ăn|84|Khép đũa vào miếng thức ăn, đưa lên miệng rồi mở đũa.
xuc|Xúc ăn|90|Muỗng vào bát, nhấc lên và chạm môi khi miệng mở.
nhai|Nhai|60|Hàm và hai má thay nhau phồng nhẹ.
nuot|Nuốt|60|Khép môi, nâng cằm và hạ cổ theo nhịp nuốt.
uong|Uống nước|90|Tay đưa ly lên sát môi, nghiêng ly rồi hạ xuống.
nem|Nếm thử|90|Chạm đầu thìa vào môi, ngừng rồi nhướng mày.
rang|Đánh răng|72|Bàn chải cọ ngang trên hàm răng, bọt lăn tăn.
ruamat|Rửa mặt|84|Chụm tay lấy nước, vỗ lên má và lau xuống.
tam|Tắm|84|Đứng kín sau vách tắm, đưa tay hứng nước.
goi|Gội đầu|72|Xoa hai bên tóc, bọt nổi lên theo vòng tay.
vesinh|Đi vệ sinh|96|Đi vào buồng riêng, cửa khép lại rồi mở ra khi xong.
mong|Cắt móng tay|72|Đưa kềm về đầu tay, bấm từng nhịp nhỏ.
toc|Chải tóc|84|Lược đi từ đỉnh đầu xuống thái dương.
phan|Trang điểm|84|Soi gương, chấm phấn lên má rồi nhìn lại.
thay|Thay quần áo|108|Giơ áo khoác lên, xỏ tay sau bình phong và trở ra.
ngu|Ngủ|120|Nhắm mắt, đầu tựa gối và chăn nhô theo hơi thở.
trua|Ngủ trưa|108|Gục đầu trên tay cạnh bàn trong ánh nắng.
chop|Chợp mắt|90|Mí khép dần, đầu gật xuống rồi tỉnh lại.
ngap|Ngáp|90|Hít vào, che miệng khi hàm mở rồi thở ra.
thosau|Thở sâu|120|Tay trên bụng và lồng ngực, vai nâng rồi hạ chậm.
thien|Ngồi thiền|120|Ngồi xếp chân, tay đặt trên gối và nhắm mắt.
#3
ta|Đẩy tạ|90|Hai tay đẩy thanh tạ từ ngang ngực lên trên rồi hạ.
hitdat|Hít đất|72|Chống hai bàn tay, gập khuỷu và giữ lưng thẳng.
kexao|Kéo xà|90|Tay cố định trên thanh xà, co khuỷu kéo cằm lên.
yoga|Yoga|108|Co một chân tựa vào chân trụ và chắp tay giữ thăng bằng.
aerobic|Tập aerobic|60|Bước tách chân, tay nâng theo nhịp rồi thu về.
marathon|Chạy marathon|60|Giữ sải bền đều, đeo số thi đấu trên áo.
duongdai|Đạp xe đường dài|48|Cúi thấp hơn, đạp nhanh và nhìn về phía trước.
boxing|Boxing|54|Thủ hai tay, đấm thẳng đổi bên rồi rút về.
vo|Võ thuật|72|Chuyển trụ, co gối rồi đá ngang và thu chân.
cung|Bắn cung|96|Giữ cung, kéo dây rồi thả mũi tên về bia.
sung|Bắn súng thể thao|84|Nhắm bia trong sân tập, có một nhịp giật và hạ tay.
lao|Ném lao|90|Ngả người lấy đà, ném và để tay đi theo đà.
bongda|Bóng đá|72|Chân trụ đứng cạnh bóng, chân còn lại sút theo cung.
bongro|Bóng rổ|60|Bàn tay đẩy bóng xuống, bóng nảy và trở lại tay.
chuyen|Bóng chuyền|84|Chùng gối đón bóng rồi bật lên chuyền bằng hai tay.
caulong|Cầu lông|72|Nhìn cầu, đưa vợt lên cao và đánh trả.
tennis|Tennis|78|Xoay vai chuẩn bị, đánh thuận tay và vung qua người.
ban|Bóng bàn|60|Gập gối sát bàn, vợt đánh sau nhịp bóng nảy.
chaygay|Bóng chày|84|Hai tay giữ gậy, xoay hông và đánh trúng bóng tới.
tiepsuc|Bơi tiếp sức|108|Người bơi chạm thành hồ, đồng đội lao xuống nước.
keoco|Kéo co|90|Hai người cùng bám một sợi dây và thay nhau kéo.
#4
doc|Đọc sách|108|Mắt quét trang, tay lật sang trang tiếp.
viet|Viết|90|Giữ tờ giấy và đưa ngòi bút theo từng dòng.
go|Gõ phím|60|Hai cổ tay luân phiên hạ trên bàn phím.
tinh|Tính toán|96|Nhìn máy tính, bấm số và gật đầu khi có kết quả.
nghi|Suy nghĩ|96|Chống cằm, liếc lên và sáng mắt khi nghĩ ra.
code|Lập trình|84|Gõ mã, dừng xem màn hình rồi nhấn chạy.
thietke|Thiết kế|90|Dùng bút cảm ứng kéo các điểm trên bản vẽ.
phantich|Phân tích|96|Lần theo biểu đồ và dừng ở chỗ thay đổi.
nghiencuu|Nghiên cứu|96|Cúi về kính hiển vi, chỉnh núm và quan sát.
giang|Nghe giảng|96|Ngẩng nhìn bảng, gật nhẹ rồi theo dõi tiếp.
ghichep|Ghi chép|105|Nhìn lên nghe, cúi xuống ghi, gạch chân ý chính.
trinhbay|Thuyết trình|108|Chỉ lên bảng rồi mở tay giải thích cho người nghe.
hop|Họp hành|108|Hai người ngồi cùng bàn, thay phiên nói và lắng nghe.
damphan|Đàm phán|120|Đẩy đề nghị sang đối diện và chờ cái gật đầu.
cay|Cày đất|90|Tì sức lên cán cày và đẩy qua luống đất.
caylua|Cấy lúa|90|Giữ bó mạ, cúi xuống cắm từng nhánh xuống ruộng.
trong|Trồng cây|96|Đặt cây con vào hố, vun đất và ngẩng lên.
nuoi|Chăn nuôi|90|Rắc hạt từ giỏ, gà theo mổ thức ăn.
vua|Trộn vữa|90|Ấn xẻng vào máng và lật vữa về phía mình.
gach|Xây gạch|96|Nhấc viên gạch bằng hai tay, đặt lên hàng và chỉnh thẳng.
han|Hàn xì|84|Hạ mặt nạ, đưa mỏ hàn dọc mép kim loại.
sua|Sửa máy móc|84|Gài cờ lê vào ốc, xoay và đổi góc cầm.
vac|Mang vác|72|Ôm thùng sát thân và bước ngắn để giữ cân bằng.
goigoi|Đóng gói|96|Gập hai nắp thùng rồi kéo băng dán qua giữa.
quet|Quét nhà|78|Cầm cán chổi hai tay và gom bụi thành đống.
lau|Lau nhà|90|Đẩy cây lau ra xa rồi kéo về sát chân.
bat|Rửa bát|84|Giữ bát, xoa miếng rửa theo vòng và nghiêng bát.
giat|Giặt giũ|84|Vò áo trong chậu, kéo lên và vắt nước.
#5
noi|Nói chuyện|90|Nhép miệng từng cụm ngắn, tay mở theo từ nhấn.
tham|Thì thầm|90|Nghiêng tới, khum tay bên miệng và nói nhỏ.
het|Hét lên|66|Nén người hít vào, đưa tay lên miệng và bật tiếng.
nghe|Lắng nghe|96|Nghiêng tai, đưa tay lên hứng và gật nhẹ.
cuoi|Cười|72|Mắt cong, miệng mở và hai vai rung lệch nhịp.
khoc|Khóc|90|Mày xệ, nước mắt rơi rồi tay lau má.
nhiu|Nhíu mày|72|Liếc chéo, hạ hai đầu mày và mím môi.
vay|Vẫy tay|72|Nâng khuỷu, cổ tay lắc thành cung rồi hạ.
battay|Bắt tay|96|Hai bàn tay gặp đúng một điểm, lắc đồng bộ rồi buông.
om|Ôm|108|Tiến lại, nghiêng đầu tránh nhau rồi vòng tay qua vai.
hon|Hôn má|96|Ghép má, chu môi, nghiêng đầu rồi lùi lại mỉm cười.
gat|Gật đầu|60|Cằm hạ hai lần, lần thứ hai nhẹ hơn.
lac|Lắc đầu|66|Mắt chuyển trước, đầu xoay từ bên này sang bên kia.
ketban|Kết bạn|90|Chào nhau rồi chạm tay trên cao.
hen|Hẹn hò|108|Chìa bông hoa, người nhận nhìn hoa rồi mỉm cười.
chamsoc|Chăm sóc người thân|108|Đỡ người mệt trên ghế và chườm khăn lên trán.
chambe|Chăm con|108|Bế em bé quấn khăn, nâng đỡ và đung đưa.
thamhoi|Thăm hỏi|96|Ghé thăm, trao giỏ quà và cúi chào.
mua|Mua sắm|96|Xem món hàng trên kệ rồi cho vào giỏ.
banhang|Trao đổi mua bán|108|Hai người chuyển hàng và tiền qua quầy.
giup|Giúp đỡ|108|Nắm tay người đang ngồi và kéo họ đứng dậy.
cai|Tranh luận|108|Hai người thay phiên nêu ý, nhíu mày và ra hiệu.
hoa|Giảng hòa|120|Hạ vai, cúi đầu xin lỗi rồi siết tay nhau.
#6
hat|Hát|96|Đưa mic sát môi, mở miệng theo nốt và lấy hơi.
mua-dieu|Nhảy múa|90|Lắc hông, bước chéo và đổi tay theo nhịp.
dan|Chơi đàn guitar|72|Tay giữ cần đàn, tay kia quạt dây.
piano|Chơi đàn piano|84|Hai tay chuyển qua các phím và nhấn từng hợp âm.
trongnhac|Đánh trống|60|Hai dùi thay nhau chạm mặt trống rồi bật lại.
sao|Thổi sáo|90|Giữ sáo ngang môi, thay vị trí tay và lấy hơi.
ve|Vẽ tranh|108|Đưa cọ từ bảng màu tới giá vẽ, kéo thành nét.
khac|Điêu khắc|90|Giữ đục, gõ búa và làm mảnh đá văng ra.
anh|Chụp ảnh|90|Đưa máy lên, ngắm, chớp sáng và xem lại.
phim|Quay phim|96|Vận hành máy quay trên chân máy và lia theo cảnh.
dien|Diễn xuất|108|Chuyển nét từ ngạc nhiên sang buồn rồi cúi chào.
gom|Làm gốm|108|Hai tay ôm đất trên bàn xoay và vuốt bình lên.
len|Đan len|78|Hai que đan bắt chéo, móc sợi và kéo vòng.
giay|Gấp giấy|108|Gập cạnh, miết nếp rồi nhấc máy bay giấy.
xem|Xem phim|108|Ngồi xem màn hình, bốc bỏng ngô rồi giật mình.
nhac|Nghe nhạc|90|Đeo tai nghe, nhắm mắt và gật theo nhịp.
truyen|Đọc truyện|108|Lật trang truyện, tròn mắt rồi bật cười.
pc|Chơi game PC|72|Bấm phím và rê chuột theo hình di chuyển.
mobile|Chơi game điện thoại|72|Cầm máy ngang, bấm hai bên và nghiêng máy.
co|Chơi board game|108|Chọn quân, nhấc lên rồi đặt sang ô đối diện.
dulich|Đi du lịch|90|Kéo vali, nhìn quanh rồi bước tiếp.
trai|Cắm trại|96|Quỳ cạnh lều, đóng cọc và kéo dây căng.
cau|Câu cá|120|Giữ cần, phao giật và kéo cá khỏi nước.
mang|Lướt mạng xã hội|90|Cầm điện thoại dọc và vuốt nội dung lên.
gau|Tán gẫu|108|Hai người thay nhau kể và cười cùng nhau.
#7
tho|Hít thở|96|Lồng ngực nở chậm, vai và bàn tay theo sau.
tim|Tim đập|60|Biểu tượng tim trên ngực co hai nhịp ngắn rồi nghỉ.
chopmat|Chớp mắt|60|Ép mí, khép kín ở khung 25 rồi mở lại.
tieuhoa|Tiêu hóa|108|Hình minh họa trong bụng chuyển động theo nhịp co bóp.
hatxi|Hắt hơi|78|Ngả đầu lấy hơi, gập nhanh và che bằng khuỷu.
ho|Ho|72|Cúi vào khuỷu tay hai nhịp rồi thở lại.
nac|Nấc cụt|72|Cằm bật lên bất ngờ, thân nhấc theo rồi thả.
mohoi|Toát mồ hôi|90|Mồ hôi hiện ở thái dương, trượt xuống rồi được lau đi.
run|Run vì lạnh|72|Khoanh tay ôm thân, vai rung nhanh và răng va nhẹ.
giatminh|Giật mình|66|Mắt bật mở, tay văng lên rồi thân lùi lại.
#5
chi|Chỉ tay|72|Mắt khóa vào vật, đưa tay về cùng hướng rồi rút lại.
liec|Liếc mắt|60|Mắt liếc trước, đầu theo sau và khóe miệng đổi sau cùng.
nhun|Nhún vai|72|Ngửa tay, nhấc vai và nhướng một mày.
kinh|Chỉnh kính|72|Đưa tay lên thái dương, chỉnh gọng rồi hạ xuống.
#2
nhat|Nhặt vật|96|Nhìn xuống, hạ hông và đưa vật từ sàn lên ngang bụng.
dat|Đặt ly xuống|84|Hạ đáy ly tới mặt bàn, buông tay rồi rút về.
tuoi|Tưới cây|96|Nghiêng bình, dòng nước từ vòi rơi vào chậu.
`;
var group;
var pairs = "battay om hon ketban hen chamsoc thamhoi banhang giup cai hoa gau hop damphan co keoco tiepsuc".split(" ");
var actions = list.trim().split("\n").flatMap((s) => {
  if (s.startsWith("#")) {
    group = +s[1] - 1;
    return [];
  }
  const [id, name, n, beat] = s.split("|");
  return [{ id, name, frames: +n, group, beat, pair: pairs.includes(id) }];
}).sort((a, b) => a.group - b.group);
var byId = Object.fromEntries(actions.map((a) => [a.id, a]));

// ve.mjs
var pi = Math.PI;
var tau = 2 * pi;
var rad = pi / 180;
var C = Math.cos;
var S = Math.sin;
var ink2 = "#151c26";
var paper = "#fffcf1";
var blue = "#458de1";
var mint = "#18a78c";
var gold = "#ffbd38";
var coral = "#f46446";
var purple = "#8861bf";
var steel = "#a6bdc8";
var wood = "#c18952";
var dark = "#303849";
var leaf = "#54a742";
var aqua = "#5ccbe4";
var clamp2 = (x) => Math.max(0, Math.min(1, x));
var mix = (x, y, t) => x + (y - x) * t;
var ease = (x) => {
  x = clamp2(x);
  return x * x * (3 - 2 * x);
};
var smooth = (u, a, b) => ease((u - a) / (b - a));
var pulse = (u, a, b, c, d) => smooth(u, a, b) - smooth(u, c, d);
var bell = (u, t, len) => ease(1 - Math.abs(u - t) / len);
var pos = (A, B, t, h = 0) => [mix(A[0], B[0], t), mix(A[1], B[1], t) - 4 * h * t * (1 - t)];
var add = ([x, y], a, b) => [x + a, y + b];
var ray = ([x, y], a, r) => [x + C(a * rad) * r, y + S(a * rad) * r];
function pencil(g) {
  const fill = (color, b, w) => {
    if (color) {
      g.fillStyle = color;
      g.fill();
    }
    if (b && w) {
      g.strokeStyle = b;
      g.lineWidth = w;
      g.stroke();
    }
  };
  const oval = (x, y, w, h, c, b = null, n = 3, r = 0) => {
    g.beginPath();
    g.ellipse(x, y, Math.abs(w), Math.abs(h), r, 0, tau);
    fill(c, b, n);
  };
  const dot = (x, y, r, c, b = null, n = 3) => oval(x, y, r, r, c, b, n);
  const box = (x, y, w, h, c, r = 4, b = null, n = 3) => {
    g.beginPath();
    g.roundRect(x, y, w, h, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
    fill(c, b, n);
  };
  const line2 = (a, b, c = ink2, n = 4) => {
    g.beginPath();
    g.moveTo(...a);
    g.lineTo(...b);
    fill(null, c, n);
  };
  const path2 = (pts, col, n = 4, c = null, close = false) => {
    g.beginPath();
    g.moveTo(...pts[0]);
    for (let i = 1; i < pts.length; i++) {
      let a = pts[i];
      if (a.length === 2) g.lineTo(...a);
      else if (a.length === 4) g.quadraticCurveTo(...a);
      else g.bezierCurveTo(...a);
    }
    if (close) g.closePath();
    fill(c, col, n);
  };
  const poly = (pts, c, b = null, n = 3) => path2(pts, b, n, c, true);
  const arc = (x, y, r, a, b, c = ink2, w = 4) => {
    g.beginPath();
    g.arc(x, y, r, a * rad, b * rad);
    fill(null, c, w);
  };
  const tr = (x, y, r, fn, s = 1, t = s) => {
    g.save();
    g.translate(x, y);
    g.rotate(r * rad);
    g.scale(s, t);
    fn();
    g.restore();
  };
  const label = (str, x, y, size, c = ink2) => {
    g.save();
    g.fillStyle = c;
    g.font = "bold " + size + 'px "Segoe UI",Arial,sans-serif';
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(str, x, y);
    g.restore();
  };
  const star = (x, y, r, c = gold) => poly(Array.from({ length: 8 }, (_, i) => ray([x, y], i * 45, i % 2 ? r * 0.28 : r)), c);
  const heart = (x, y, r, c = coral) => tr(x, y, 0, () => poly([[0, 12], [-4, 7, -18, -1, -12, -8], [-9, -13, -3, -12, 0, -7], [3, -12, 9, -13, 12, -8], [18, -1, 4, 7, 0, 12]], c), r / 12);
  const notes = (x, y, u) => {
    for (let j = 0; j < 3; j++) {
      let t = (u + j / 3) % 1;
      tr(x + 100 * t, y - 58 * t - 12 * S(t * tau), 20 * t - 10, () => {
        oval(0, 0, 9, 6, purple);
        path2([[7, 0], [7, -24], [17, -19]], purple, 5);
      }, 0.55 + 0.65 * S(pi * t));
    }
  };
  const burst = (x, y, k = 1, c = gold) => {
    if (k > 0.01) for (let j = 0; j < 7; j++) line2(ray([x, y], j * 360 / 7, 14), ray([x, y], j * 360 / 7, 14 + 22 * k), c, 5 * k);
  };
  const rope = (a, b, h, c = wood, w = 5) => path2([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + h, ...b]], c, w);
  return { g, box, line: line2, dot, oval, poly, path: path2, arc, tr, label, star, heart, notes, burst, rope };
}

// xuong.mjs
var hues = ["#fffefd", "#80c0ef", "#fa6685", "#ffcf08", "#46a45b", "#cda4de"];
function body(i, u) {
  const h = S(u * 6.283);
  return {
    i,
    x: 0,
    y: -112,
    lean: 0,
    tilt: 1.8 * h,
    sway: 0,
    breathe: 2.1 * h,
    span: 1,
    turn: 0,
    f: { look: 24, smile: 22 },
    A: null,
    B: null,
    L: [-38, -7],
    R: [38, -7],
    aK: null,
    bK: null,
    aE: null,
    bE: null,
    elbow: [1, -1],
    knee: [-1, 1],
    soles: [-8, 8],
    palms: [true, true],
    arms: [true, true],
    legs: true,
    blink: true
  };
}
function joints(p) {
  const angle = p.lean * rad, c = C(angle), s = S(angle), x = p.x, y = p.y;
  const T = (a, b) => [x + a * c - b * s, y + a * s + b * c];
  const top = -118 - p.breathe, H = T(p.sway, top - 80), w = [52, 44, 54, 52, 65, 49][p.i] * p.span;
  const depth = p.profile ?? 0, shoulder = w * (0.7 - 0.44 * depth), hip = (26 - 21 * depth) * p.span;
  const pull = p.pullBack ?? 0;
  const rear = p.stride ? top - 9 + 31 * pull : top + 8 + 3 * depth;
  return { T, H, w, top, neck: T(0, top), a: T(-shoulder, top + 8 + 8 * depth), b: T(shoulder - 0.88 * w * pull, rear), l: T(-hip, -1), r: T(hip, -1), hip: [x, y] };
}
var gaitAngles = {
  di: [-9, 37, 11, 40],
  chay: [-40, 55, 38, 65],
  rut: [-44, 66, 42, 76],
  marathon: [-35, 51, 35, 61],
  thang: [-22, 38, 22, 47],
  dulich: [-9, 30, 10, 33]
};
function swingArms(p, phase, kind = "di") {
  const [u, du, v, dv] = gaitAngles[kind] || gaitAngles.di;
  p.profile = 1;
  p.span = 0.9;
  p.turn = 0.6;
  p.farArm = kind === "dulich" ? 0 : 1;
  p.behind = [true, true];
  p.stride = kind !== "dulich";
  p.pullBack = p.stride ? Math.max(0, -C(phase)) ** 2 : 0;
  const sh = joints(p);
  for (const side of [-1, 1]) {
    const first = side === -1;
    if (first && kind === "dulich") continue;
    const rear = first ? 0 : p.pullBack;
    const upper = u + side * du * C(phase) + Math.max(0, du - u - 80) * rear;
    const lower = v + side * dv * C(phase - 0.055) - 11 * rear;
    const length = first || !p.stride ? 1 : kind === "rut" ? 0.83 : 0.89;
    const elbow = ray(first ? sh.a : sh.b, 90 - upper, 59 * length);
    p[first ? "aE" : "bE"] = elbow;
    p[first ? "A" : "B"] = ray(elbow, 90 - lower, 53 * length);
  }
}
function solve(p) {
  const j = joints(p);
  const bend = (a, b, side, len, arm) => {
    const x = b[0] - a[0], y = b[1] - a[1], n = Math.hypot(x, y) || 0.01;
    const h = Math.min(len * 0.92, Math.sqrt(Math.max(9, len * len - n * n / 4)));
    if (arm) return [(a[0] + b[0]) / 2 - side * h * (0.74 + 0.18 * Math.abs(y) / n), (a[1] + b[1]) / 2 + h * (0.8 - 0.6 * Math.max(0, y / n))];
    return [(a[0] + b[0]) / 2 + side * h * y / n, (a[1] + b[1]) / 2 - side * h * x / n];
  };
  const A = p.A || add(j.a, -49, 101), B = p.B || add(j.b, 49, 101);
  return {
    ...j,
    A,
    B,
    L: p.L,
    R: p.R,
    aK: p.aK || bend(j.l, p.L, p.knee[0], 56, false),
    bK: p.bK || bend(j.r, p.R, p.knee[1], 56, false),
    aE: p.aE || bend(j.a, A, p.elbow[0], 59, true),
    bE: p.bE || bend(j.b, B, p.elbow[1], 59, true)
  };
}
function person(d, p, j, debug = false, skipHead = false) {
  const { g, tr, path: path2, oval, line: line2, dot } = d;
  const { a, b, l, r, A, B, L, R, aE, bE, aK, bK, H, w, top } = j;
  const c = "#0c0b10";
  function limb(root, mid, t, n = 6.3) {
    const m = pos(root, mid, 0.75), k = pos(mid, t, 0.25);
    path2([root, m, [...mid, ...k], t], c, n);
  }
  function arm(k) {
    if (!p.arms[k]) return;
    const h = k ? B : A;
    limb(k ? b : a, k ? bE : aE, h);
    if (p.palms[k]) dot(...h, 9, c);
  }
  if (p.farArm === 0 || p.farArm === 1) arm(p.farArm);
  if (p.legs) {
    limb(l, aK, L, 6.4);
    limb(r, bK, R, 6.4);
    for (const [q, s, i] of [[L, -1, 0], [R, 1, 1]]) {
      if (!p.noShoes) tr(...q, p.soles[i], () => oval((p.dir || s) * 7, 0, 15.2, 6.8, c));
    }
  }
  tr(p.x, p.y, p.lean, () => {
    const y = top;
    const gradient = g.createLinearGradient(-w, 0, w * 0.32, 0);
    gradient.addColorStop(0, ["#d6d3d7", "#589ad0", "#db4d69", "#eda400", "#368b48", "#ad83c3"][p.i]);
    gradient.addColorStop(1, hues[p.i]);
    path2([[-w * 0.61, y - 17], [w * 0.61, y - 17], [w * 0.87, y + 14, w * 1.19, -25, w * 0.88, -5], [w * 0.72, 14, -w * 0.72, 14, -w * 0.88, -5], [-w * 1.19, -25, -w * 0.87, y + 14, -w * 0.61, y - 17]], c, 5.3, gradient, true);
  });
  if (p.bodyMark) p.bodyMark(j);
  for (let k = 0; k < 2; k++) if (k !== p.farArm && p.behind?.[k]) arm(k);
  if (!skipHead) {
    const roll = p.tilt + p.lean * (p.follow ?? 0.58);
    if (p.paintHead) p.paintHead(d, p, H, roll);
    else drawHead(g, p.i, ...H, roll * rad, { ...p.f, turn: p.turn }, p.headScale || 1);
  }
  for (let k = 0; k < 2; k++) if (k !== p.farArm && !p.behind?.[k]) arm(k);
  if (debug) bones(d, j, p);
}
function bones(d, j, p) {
  for (const chain of [["l", "aK", "L"], ["r", "bK", "R"], ["a", "aE", "A"], ["b", "bE", "B"], ["hip", "neck", "H"], ["a", "b"]]) {
    let q = chain.map((k) => j[k]);
    d.path(q, "#eb4a38", 2);
    for (let pt of q) d.dot(...pt, 4, "#ffed73", "#dc332d", 1.5);
  }
}

// dong-tac.mjs
function drawFrame(g, id, i, frame, opt = {}) {
  const act = byId[id];
  if (!act) throw Error("Không tìm thấy động tác " + id);
  if (!Number.isInteger(i) || i < 0 || i > 5) throw Error("Chỉ số nhân vật từ 0 tới 5");
  const j = opt.partner >= 0 && opt.partner <= 5 && opt.partner !== i ? opt.partner : (i + 1) % 6;
  const n = act.frames, f = (Math.floor(frame) % n + n) % n, u = f / n, r = u * tau, s = S(r), c = C(r), k = 0.5 - 0.5 * c, t = 0.5 - 0.5 * C(2 * r);
  const p = body(i, u), q = body(j, (u + 0.14) % 1), D = pencil(g);
  const { box, line: line2, dot, oval, arc, tr, poly, path: path2, star, heart, label, burst, rope, notes } = D;
  const G = (...args) => pulse(u, ...args), hit = (a2, b2) => bell(u, a2, b2), E = (a2, b2) => ease((u - a2) / (b2 - a2)), K = G(0.05, 0.32, 0.65, 0.96);
  const bg = [], fg = [], back = (fn) => bg.push(fn), front = (fn) => fg.push(fn);
  let scale = 1, dx = 0, dy = 0, hide = false, solo = !act.pair, poseB = 0, shadow = true, hideB = false;
  const F = (args, who = p) => Object.assign(who.f, args);
  const head = () => joints(p).H;
  const hand = (a2, b2) => {
    p.A = a2;
    p.B = b2;
  };
  const arms = (amount = 1) => {
    let ang = 75 - 144 * amount;
    hand(ray(joints(p).a, 180 - ang, 126), ray(joints(p).b, ang, 126));
  };
  const bench = (x = 0) => {
    box(x - 85, -67, 170, 14, wood, 6, ink2);
    for (let a2 of [-60, 60]) line2([x + a2, -53], [x + a2 * 1.15, -4], dark, 9);
  };
  const sit = (v = p, x = 0, y = -72) => {
    v.y = y;
    v.x = x;
    v.L = [x - 60, -7];
    v.R = [x + 60, -7];
    v.aK = [x - 69, y + 7];
    v.bK = [x + 69, y + 7];
    v.A = [x - 58, y - 14];
    v.B = [x + 58, y - 14];
  };
  const desk = (y = -126, x = 30, w = 330) => {
    for (let a2 of [-1, 1]) box(x + a2 * (w / 2 - 24) - 7, y, 14, -y, wood, 3, ink2);
    box(x - w / 2, y, w, 14, "#eac182", 5, ink2);
  };
  const table = (y = -126, x = 30, w = 330) => front(() => desk(y, x, w));
  const cup = (x, y, angle = 0, liquid = aqua) => tr(x, y, angle, () => {
    poly([[-23, -32], [23, -32], [18, 32], [-18, 32]], "#e6f8ff", dark);
    poly([[-19, -12], [19, -12], [15, 28], [-15, 28]], liquid);
    line2([-13, -6], [-11, 17], paper, 3);
    oval(0, -31, 23, 4, paper, dark, 2);
  });
  const food = (x, y) => {
    oval(x, y + 5, 9, 7, coral, ink2);
    dot(x + 5, y, 5, leaf);
  };
  const bowl = (x, y, color = blue) => {
    poly([[x - 48, y], [x + 48, y], [x + 36, y + 47, x - 36, y + 47, x - 48, y]], color, ink2);
    oval(x, y, 48, 10, paper, ink2);
    for (let z = -2; z <= 2; z++) dot(x + z * 13, y - 2 + 3 * C(z * 2), 6, z % 2 ? gold : coral);
  };
  const cart = (x, y, w, h) => {
    box(x - w / 2, y - h / 2, w, h, "#e1ae65", 4, ink2);
    box(x - 7, y - h / 2 + 2, 14, h - 4, "#f5da9b", 0);
    box(x - w / 2 + 9, y, 25, 14, paper, 1);
  };
  const bloom = (x, y) => {
    line2([x, y], [x, y + 53], leaf, 5);
    oval(x + 7, y + 30, 13, 5, leaf, null, 0, -0.6);
    for (let a2 = 0; a2 < 5; a2++) dot(...ray([x, y], a2 * 72, 11), 9, "#f85c81");
    dot(x, y, 7, gold);
  };
  const plant = (x, y, z = 1) => tr(x, y, 0, () => {
    bloom(0, -83);
    poly([[-24, -36], [24, -36], [18, 0], [-18, 0]], coral, ink2);
    box(-28, -45, 56, 12, "#ff9971", 4, ink2);
  }, z);
  function ball(x, y, size = 20, col = gold, kind = "") {
    dot(x, y, size, col, ink2, 3);
    if (kind === "foot") {
      dot(x, y, size * 0.32, dark);
      for (let z = 0; z < 5; z++) dot(...ray([x, y], 72 * z, 0.73 * size), size * 0.19, dark);
    } else if (kind === "basket") {
      arc(x, y, size * 0.92, -60, 75, ink2, 2);
      rope([x, y - size], [x, y + size], 9, ink2, 2);
      line2([x - size, y], [x + size, y], ink2, 2);
      path2([[x - size * 0.5, y - size * 0.85], [x + 6, y, x - size * 0.5, y + size * 0.85]], ink2, 2);
    } else arc(x, y, size * 0.6, 210, 280, "#ffffffab", 3);
  }
  const mug = (x, y) => {
    arc(x + 19, y, 10, -90, 90, dark, 5);
    box(x - 22, y - 23, 44, 43, paper, 8, dark);
    oval(x, y - 21, 20, 5, "#794e36");
  };
  const bar = (x, y, w = 168) => {
    line2([x - w / 2, y], [x + w / 2, y], dark, 8);
    for (let z of [-1, 1]) {
      box(x + z * (w / 2 - 18) - 8, y - 27, 16, 54, blue, 4, dark);
      box(x + z * (w / 2 - 6) - 5, y - 19, 10, 38, dark, 4);
    }
  };
  const breeze = (v = 1) => back(() => {
    for (let a2 = 0; a2 < 5; a2++) {
      let x = -300 + ((1 - u) * v * 218 + a2 * 107) % 218;
      line2([x, -66 - a2 * 46], [x + 20 + a2 * 5, -66 - a2 * 46], "#72a9b680", 4);
    }
  });
  const marks = (x, y, h = 1) => {
    if (h < 0.03) return;
    for (let m = 0; m < 3; m++) line2(ray([x, y], -140 + m * 22, 108), ray([x, y], -140 + m * 22, 108 + 23 * h), coral, 5);
  };
  const zz = (x, y) => {
    for (let m = 0; m < 3; m++) {
      const v = (u + m / 3) % 1;
      label("z", x + 59 * v, y - 45 * v, 14 + 18 * v, blue);
    }
  };
  const walk = (v = 1, running = 0) => {
    const T = u * v % 1, ph = T * tau, a2 = C(ph), m = running ? 67 : 46;
    const foot = (t2) => {
      const z = t2 % 1, b2 = running ? 0.36 : 0.5;
      return z < b2 ? [m * (1 - 2 * z / b2), -7] : [-m * C(pi * (z - b2) / (1 - b2)), -7 - (running ? 60 : 23) * S(pi * (z - b2) / (1 - b2))];
    };
    p.y = -105 + (running ? 13 : 5) * C(2 * ph);
    p.lean = id === "rut" ? 19 : running ? 12 : 4;
    p.tilt = 2 * a2;
    p.L = add(foot(T), -15, 0);
    p.R = add(foot(T + 0.5), 15, 0);
    p.knee = [1, 1];
    p.dir = 1;
    if (id === "vac") {
      p.turn = 0.5;
      p.profile = 0.6;
      p.farArm = 1;
      p.behind = [true, true];
    } else swingArms(p, ph, id);
    F({ look: 77 });
    back(() => {
      for (let z = -2; z <= 3; z++) {
        const x = (z - T) * (running ? 270 : 184);
        if (Math.abs(x) < 317) line2([x, -1], [x + 20, -1], "#719d9f90", 4);
      }
    });
  };
  const sleep = (amount = 1) => {
    F({ open: 55 * (1 - amount), arch: 55, brow: -8, mouth: 5 + 19 * k, smile: 5, round: 70 });
    p.blink = false;
  };
  function inBed(asleep = false) {
    shadow = false;
    p.x = -24;
    p.y = -54 + 2 * s;
    p.lean = -86;
    p.follow = 1;
    p.tilt = 6 + 2 * s;
    p.R = [103, -25];
    p.L = [107, -15];
    p.aK = [30, -28];
    p.bK = [45, -76 - 18 * k];
    p.A = [-156, -75];
    p.B = [-36, -86 + 7 * s];
    p.soles = [-10, -14];
    back(() => {
      box(-320, -39, 495, 38, "#a5c7eb", 16, dark);
      oval(-221, -43, 93, 28, paper, dark);
    });
    if (asleep) {
      sleep();
      front(() => {
        path2([[-138, -32], [-139, -111], [-8, -130 - 8 * k, 136, -77], [145, -34]], ink2, 4, "#819be3", true);
        zz(-280, -169);
      });
    }
  }
  const slip = (x, y, c2 = paper) => {
    poly([[x - 61, y - 13], [x + 41, y - 13], [x + 68, y + 17], [x - 44, y + 17]], c2, ink2, 2);
  };
  const speak = (v, ph = 0) => {
    F({ mouth: 12 + 59 * Math.abs(S(4 * r + ph) * C(r + ph)), smile: 41, teeth: 18 }, v);
    v.tilt += 4 * S(r + ph);
  };
  function pair(dist = 120) {
    p.x = -dist;
    q.x = dist;
    p.L = [-dist - 39, -7];
    p.R = [-dist + 28, -7];
    q.L = [dist - 28, -7];
    q.R = [dist + 39, -7];
    F({ look: 85, turn: 0.8 });
    F({ look: -85, turn: -0.8 }, q);
  }
  const blink = (v, at) => {
    const d = Math.abs(f - at);
    if (v.blink && d <= 2) v.f.open = (v.f.open ?? 63) * [0, 0.36, 0.85][d];
  };
  const wave = (v, b2, phase, amount) => {
    let sh = joints(v), e = add(b2 ? sh.b : sh.a, b2 ? 75 : -75, 40 - 48 * amount), z = amount * (143 + 28 * S(phase));
    v[b2 ? "bE" : "aE"] = e;
    v[b2 ? "B" : "A"] = ray(e, 90 - (b2 ? 1 : -1) * z, 82);
  };
  switch (id) {
    case "dung":
      p.x = s * 5;
      p.lean = -2 * s;
      p.tilt = 2 * s;
      F({ look: 37 * c });
      break;
    case "ngoi": {
      const v = G(0, 0.34, 0.67, 1);
      back(() => bench());
      p.y += 40 * v;
      p.lean = 14 * S(2 * r) ** 2;
      for (const [z, m] of [[-1, "aK"], [1, "bK"]]) p[m] = [z * (40 + 28 * v), -58 - 5 * v];
      hand([-70, -115 + 25 * v], [70, -115 + 25 * v]);
      break;
    }
    case "nam":
      inBed();
      F({ look: 75, open: 44 });
      break;
    case "quy": {
      p.y = -112 + 53 * K;
      p.x = -16 * K;
      p.lean = 7 * K;
      p.L = [-39 - 56 * K, -7];
      p.aK = [-32 - 8 * K, -57 + 49 * K];
      p.R = [38 + 44 * K, -7];
      p.bK = [33 + 38 * K, -61];
      p.B = [75, -105 + 30 * K];
      break;
    }
    case "xom":
      p.y += 68 * k;
      p.lean = 14 * k;
      p.aK = [-39 - 40 * k, -65 + 10 * k];
      p.bK = [39 + 40 * k, -65 + 10 * k];
      p.L = [-50, -7];
      p.R = [50, -7];
      hand([-80 - 39 * k, -113 - 20 * k], [80 + 39 * k, -113 - 20 * k]);
      break;
    case "vuon":
      p.lean = -6 * s * k;
      p.y -= 9 * k;
      arms(k);
      F({ open: 63 * (1 - k), arch: 87, smile: 78 });
      break;
    case "cui":
      p.lean = 56 * K;
      p.x = -36 * K;
      p.y += 22 * K;
      p.tilt = 17 * K;
      p.A = add(joints(p).a, -10, 112);
      p.B = add(joints(p).b, 12, 113);
      F({ down: 90 * G(0, 0.17, 0.66, 0.91), look: 69 });
      dx = -46;
      break;
    case "xoay":
      p.turn = s;
      p.span = 1 - 0.5 * Math.abs(s);
      p.sway = 14 * s;
      p.x = 10 * s;
      p.A = [-79 + 76 * s, -123];
      p.B = [79 + 76 * s, -123];
      p.soles = [-6 + 22 * s, 6 + 22 * s];
      p.farArm = s > 0 ? 1 : 0;
      F({ look: 97 * S(r + 0.23) });
      break;
    case "kieng":
      p.y -= 18 * k;
      p.L[1] -= 13 * k;
      p.R[1] -= 13 * k;
      p.soles = [-7 - 44 * k, 7 + 44 * k];
      arms(0.22 * k);
      F({ down: -65 * k });
      break;
    case "di":
    case "chay":
    case "rut":
    case "marathon":
    case "dulich":
    case "vac": {
      const run = ["chay", "rut", "marathon"].includes(id);
      walk(run ? 2 : 1, run);
      if (id === "rut") {
        F({ tilt: 84, brow: -33, mouth: 52 });
        breeze(2);
      }
      if (id === "marathon") {
        p.bodyMark = ({ hip: [x, y] }) => {
          box(x - 13, y - 77, 51, 33, paper, 6, ink2, 2);
          label("42", x + 13, y - 59, 21, blue);
        };
        F({ mouth: 34, round: 70 });
      }
      if (id === "vac") {
        p.A = [-41, p.y - 55];
        p.B = [87, p.y - 53];
        p.aE = [-70, p.y - 35];
        p.bE = [109, p.y - 44];
        front(() => {
          cart(23, p.y - 50, 132, 80);
          dot(...p.A, 9, ink2);
          dot(...p.B, 9, ink2);
        });
        F({ brow: -33, smile: -20 });
      }
      if (id === "dulich") {
        p.A = [-103, p.y - 27];
        p.aE = [-84, -175];
        F({ look: 80 * c, smile: 65 });
        back(() => {
          line2(p.A, [-158, -74], ink2, 7);
          tr(-161, -58, 17, () => {
            box(-34, -48, 68, 91, gold, 9, ink2);
            for (let a2 of [-19, 18]) {
              line2([a2, -29], [a2, 26], wood, 5);
              dot(a2, 46, 8, dark);
            }
            box(-15, -27, 28, 19, paper, 2, ink2);
          });
        });
      }
      break;
    }
    case "nhay":
    case "loco": {
      let z = id === "nhay" ? u : u * 2 % 1, flight = clamp2((z - 0.23) / 0.51), h = 4 * flight * (1 - flight), bend = bell(z, 0.18, 0.18) + bell(z, 0.8, 0.16);
      let l = id === "loco";
      p.lean = 9 * bend;
      p.y += 26 * bend - h * (l ? 46 : 91);
      p.R = [39 + 18 * h, -7 - h * (l ? 53 : 94)];
      p.L = l ? [-65, p.y + 45] : [-40 - 18 * h, -7 - h * 94];
      p.knee = [-1, 1];
      arms(0.15 + 0.57 * h - 0.15 * bend);
      F({ smile: 35 + 48 * h, mouth: 48 * h });
      scale = 0.9;
      break;
    }
    case "thang":
    case "leo": {
      let climb = id === "leo";
      const count = climb ? 2 : 4, cycle = u * count, leg = (z) => {
        const a2 = cycle + z, m = Math.floor(a2 / 2) * 2 + 1 - z, b2 = ease(a2 % 2 - 1), jump = S(pi * b2);
        return [m - 1 - cycle + 2 * b2, jump];
      };
      const stair = (z) => {
        let [a2, h] = leg(z);
        return [60 * a2 + 60, -7 - 38 * (a2 + 1) - 26 * h];
      };
      p.y = -142 + 6 * C(cycle * tau);
      p.lean = 10;
      p.knee = [1, 1];
      p.dir = 1;
      p.L = stair(0);
      p.R = stair(1);
      if (!climb) {
        swingArms(p, cycle * pi, "thang");
        F({ look: 73 });
      }
      if (climb) {
        p.y = -107 - 16 * s;
        p.lean = 4 * s;
        p.L = [-69, -12 - 37 * (1 + c)];
        p.R = [69, -12 - 37 * (1 - c)];
        p.A = [-120, -237 + 55 * c];
        p.B = [121, -237 - 55 * c];
        F({ down: -85, look: 80 * s });
        back(() => {
          poly([[-264, 15], [-202, -416], [-105, -450], [124, -433], [234, -342], [250, 15]], "#c9bdac");
          for (let a2 of [p.A, p.B, p.L, p.R, [-158, -109], [162, -374], [-48, -390]]) oval(a2[0], a2[1] + 9, 22, 10, "#958474", dark);
        });
      } else back(() => {
        for (let a2 = -5; a2 <= 6; a2++) {
          let m = a2 - cycle % 1;
          box(m * 60 - 30, -38 * m, 61, 260 + 38 * m, "#b8d7d7", 0, dark);
          line2([m * 60 - 30, -38 * m], [m * 60 + 30, -38 * m], mint, 6);
        }
      });
      scale = 0.94;
      dy = -10;
      break;
    }
    case "bo":
    case "truon":
    case "hitdat":
    case "boi":
    case "tiepsuc": {
      const swim = id === "boi" || id === "tiepsuc", pu = id === "hitdat", crawl = id === "bo", relay = id === "tiepsuc";
      p.x = -84;
      p.y = pu ? -93 + 34 * k : crawl ? -105 + 4 * c : swim ? -84 : -44;
      p.lean = pu ? 71 + 9 * k : crawl ? 82 : 90;
      p.follow = 0.18;
      p.tilt = swim ? 9 * s : -9;
      p.dir = -1;
      p.farArm = 0;
      p.behind = [true, true];
      p.turn = 0.45;
      p.profile = 0.62;
      p.L = [-194, -7];
      p.R = [-156, -9];
      p.A = [-1, -7];
      p.B = [92, -7];
      p.elbow = [1, 1];
      p.aE = [-29, -53 + 25 * k];
      p.bE = [23, -48 + 20 * k];
      p.aK = [-142, p.y * 0.54];
      p.bK = [-105, p.y * 0.54];
      if (pu) {
        p.headScale = 0.93;
        p.sway = -11;
        p.A = [-15, -7];
        p.aE = [-36, -58 + 31 * k];
        p.bE = [35, -52 + 18 * k];
      }
      if (crawl || id === "truon") {
        p.aK = [-91 + 33 * s, -11];
        p.bK = [-63 - 35 * s, -12];
        p.L = [-153 + 33 * s, -16];
        p.R = [-121 - 35 * s, -13];
        if (crawl) {
          p.headScale = 0.91;
          p.sway = -18;
          p.A = [92 + 33 * s, -25 - 13 * Math.max(0, c)];
          p.B = [19 - 21 * s, -8 - 13 * Math.max(0, -c)];
          p.aE = [38 + 18 * s, -53 - 9 * c];
          p.bE = [-6 - 13 * s, -49 + 3 * c];
        } else {
          p.y = -62;
          p.lean = 84;
          p.sway = -48;
          p.headScale = 0.86;
          p.A = [136 + 39 * s, -21 - 6 * Math.max(0, c)];
          p.B = [53 - 19 * s, -8 - 7 * Math.max(0, -c)];
          p.aE = [69 + 27 * s, -30];
          p.bE = [-4 - 14 * s, -18];
        }
        breeze();
      }
      if (swim) {
        let water = function(y, height, fill) {
          box(-464, y, 972, height, fill);
          for (let z = 0; z < 14; z++) arc(-510 + z * 79 + 79 * (1 - u), y - 18, 45, 30, 150, "#c7fbff", 5);
        };
        p.headScale = 0.89;
        p.sway = -15;
        p.y = (relay ? -51 : -126) + 9 * s;
        p.A = [37 + 193 * c, p.y + 137 * s];
        p.B = [37 - 193 * c, p.y - 137 * s];
        p.aE = [28 + 91 * c + 21 * s, p.y + 75 * s - 32 * c];
        p.bE = [28 - 91 * c - 21 * s, p.y - 75 * s + 32 * c];
        p.L = [-193, p.y + 33 * S(2 * r)];
        p.R = [-198, p.y - 33 * S(2 * r)];
        p.aK = p.bK = null;
        front(() => water(relay ? -34 : -110, 222, "#2caed195"));
        if (relay) {
          dx = -38;
          scale = 0.81;
          poseB = G(0.46, 0.8, 0.83, 1);
          let v = poseB;
          p.x -= 168 * (1 - G(0.03, 0.47, 0.5, 0.99));
          for (const pt of [p.A, p.B, p.aE, p.bE, p.L, p.R]) pt[0] += p.x + 84;
          const reach = 40 * v * s;
          p.A[1] -= reach;
          p.aE[1] -= 0.6 * reach;
          p.B[1] += reach;
          p.bE[1] += 0.6 * reach;
          q.x = 295 - 271 * v;
          q.y = -264 + 23 * v - 30 * S(pi * v);
          q.lean = -18 - 69 * v;
          q.follow = 0.38;
          q.A = [194 - 492 * v, -373 + 102 * v];
          q.B = [221 - 505 * v, -345 + 108 * v];
          q.aE = [167 - 368 * v, -338 + 69 * v];
          q.bE = [225 - 420 * v, -316 + 88 * v];
          q.L = [274 - 124 * v, -186 - 33 * v];
          q.R = [339 - 135 * v, -186 - 55 * v];
          q.farArm = 1;
          q.behind = [true, true];
          q.headScale = 0.83;
          back(() => {
            water(-204, 370, "#61c5dc52");
            box(245, -179, 165, 141, steel, 7, ink2);
          });
          F({ look: -76 }, q);
        }
      }
      shadow = false;
      dy = relay ? -24 : -93;
      break;
    }
    case "xedap":
    case "duongdai":
    case "xemay": {
      const motor = id === "xemay", low = id === "duongdai";
      p.x = -37;
      p.lean = low ? 26 : 15;
      p.y = -132 + 3 * S(r * 2);
      p.B = [109, -172];
      p.A = [80, -170];
      p.dir = 1;
      p.turn = 0.7;
      F({ look: 93 });
      p.knee = [1, 1];
      p.farArm = 1;
      p.profile = 0.68;
      p.behind = [true, true];
      p.aE = [16 + (low ? 10 : 0), -183];
      p.bE = [61 + (low ? 8 : 0), -209];
      p.L = ray([-4, -64], 360 * u, motor ? 0 : 33);
      p.R = ray([-4, -64], 360 * u + 180, motor ? 0 : 33);
      if (motor) {
        p.L = [30, -41];
        p.R = [44, -42];
        p.y += 4 * s;
        p.tilt = 6 * s;
      }
      back(() => {
        for (let x of [-119, 132]) {
          dot(x, -54, 51, "#f9f9ee", dark, motor ? 17 : 9);
          for (let z = 0; z < 10; z++) line2([x, -54], ray([x, -54], z * 36 + u * 720, 44), steel, 2);
          dot(x, -54, 8, ink2);
        }
        path2([[-119, -54], [-34, -121], [-4, -64], [-119, -54]], mint, 9);
        path2([[-34, -117], [100, -121], [-4, -64]], mint, 10);
        path2([[132, -54], [92, -174], [117, -174]], dark, 9);
        if (motor) {
          box(-129, -111, 170, 65, coral, 29, ink2);
          box(-97, -126, 108, 19, dark, 9);
          path2([[5, -41], [89, -42], [95, -160]], coral, 27);
          dot(109, -145, 15, gold, ink2);
        }
        box(-68, -127, 64, 12, dark);
        dot(-4, -64, 19, steel, dark);
        for (let h of [p.L, p.R]) {
          line2([-4, -64], h, dark, 6);
          line2(add(h, -13, 6), add(h, 13, 6), dark, 5);
        }
        if (low) poly([[-295, -63], [-191, -257], [-39, -71]], "#709fa349");
      });
      breeze(2);
      break;
    }
    case "oto": {
      sit();
      p.legs = false;
      p.lean = 4 * s;
      p.tilt = 5 * s;
      const center = [67, -122];
      p.A = ray(center, 192 + s * 28, 47);
      p.B = ray(center, -12 + s * 28, 47);
      back(() => {
        box(-197, -192, 334, 170, blue, 40, ink2);
        box(-97, -200, 52, 135, dark, 11);
        path2([[-178, -107], [-138, -267], [-103, -365, 96, -365, 154, -252], [198, -126]], dark, 10);
      });
      p.arms = [true, true];
      front(() => {
        dot(...center, 48, null, dark, 9);
        line2(p.A, p.B, dark, 9);
        dot(...center, 12, dark);
        dot(...p.A, 10, ink2);
        dot(...p.B, 10, ink2);
        box(-215, -108, 447, 85, coral, 26, ink2);
        box(180, -95, 47, 23, gold, 10, dark);
        for (let a2 of [-131, 144]) {
          dot(a2, -39, 39, dark);
          dot(a2, -39, 20, steel);
          line2([a2, -39], ray([a2, -39], u * 720, 16), paper);
        }
      });
      breeze();
      break;
    }
    case "bus":
    case "tau": {
      back(() => {
        box(-275, -423, 550, 423, "#9eadbc", 18, dark);
        box(-243, -392, 486, 267, "#aff0f2", 14, dark);
        g.save();
        g.clip();
        for (let z = -1; z < 6; z++) {
          let a2 = z * 100 - 190 - 100 * u;
          box(a2, -247 + 39 * C(2 * r + z), 86, 210, "#70afb2");
          for (let n2 = 0; n2 < 3; n2++) box(a2 + 7 + n2 * 24, -182, 16, 36, paper, 1);
        }
        g.restore();
        box(-265, -126, 530, 120, "#bdd1d8");
      });
      if (id === "tau") {
        sit();
        back(() => {
          bench();
          box(-100, -213, 66, 152, purple, 16, ink2);
        });
        p.tilt = -6 * s;
        F({ look: 93 * c, turn: c });
      } else {
        p.x = 16 * s;
        p.lean = 7 * s;
        p.B = [124, -322];
        F({ look: 84, down: -25 });
        back(() => {
          line2([122, -416], [122, -363], dark, 7);
          poly([[122, -367], [97, -322], [145, -322]], null, wood, 10);
        });
      }
      break;
    }
    case "cheo":
    case "van": {
      const boat = id === "cheo";
      p.y = -131 + 9 * s;
      p.L = [-82, -50];
      p.R = [82, -50];
      p.lean = 12 * s;
      p.knee = [-1, 1];
      p.tilt = -10 * s;
      if (boat) {
        const o = [110 + 28 * s, -151 + 15 * c], a2 = 83 + 32 * s;
        p.B = ray(o, a2 + 180, 54);
        p.A = ray(o, a2, 34);
        p.farArm = 1;
        p.profile = 0.66;
        p.turn = 0.5;
        p.behind = [true, true];
        p.aE = [13 + 49 * s, -153 + 11 * c];
        p.bE = [70 + 45 * s, -175 + 14 * c];
        front(() => {
          poly([[-274, -104], [265, -104], [183, -23], [-191, -23]], wood, ink2);
          line2([-267, -94], [248, -94], gold, 8);
          tr(...o, a2, () => {
            line2([-68, 0], [144, 0], dark, 8);
            box(112, -19, 69, 38, coral, 9, ink2);
          });
          for (const h of [p.A, p.B]) dot(...h, 9, ink2);
        });
      } else {
        p.A = [-156, -191 + 43 * c];
        p.B = [156, -191 - 43 * c];
        p.L[1] += 16 * s;
        p.R[1] -= 16 * s;
        back(() => tr(0, -41, -11 * s, () => oval(0, 0, 202, 19, gold, dark)));
      }
      front(() => {
        for (let z = 0; z < 10; z++) oval(-409 + z * 90 - 90 * u, 12, 79, 37 + 9 * C(r + z), "#32b2d4bd");
      });
      break;
    }
    case "patin":
    case "bang": {
      p.x = 40 * s;
      p.lean = 9 * s;
      p.y = -126 + 9 * c * c;
      p.L = [-61 + 56 * s, -21 - 34 * Math.max(s, 0)];
      p.R = [61 + 56 * s, -21 - 34 * Math.max(-s, 0)];
      arms(0.46 + 0.11 * c);
      F({ look: 88 });
      p.soles = [0, 0];
      front(() => {
        for (const h of [p.L, p.R]) {
          let a2 = add(h, -18, 8), b2 = add(h, 18, 8);
          line2(a2, b2, dark, 6);
          if (id === "patin") {
            dot(a2[0] + 3, a2[1] + 5, 7, coral, dark);
            dot(b2[0] - 4, b2[1] + 5, 7, coral, dark);
          } else path2([a2, add(a2, 2, 8), add(b2, 6, 8), add(b2, 10, 4)], steel, 5);
        }
      });
      breeze();
      break;
    }
    case "nau": {
      p.A = [-92, -146];
      p.B = [62 * c, -192 + 12 * s];
      p.lean = 3 * c;
      F({ down: 91, look: 59 * c });
      table(-99);
      front(() => {
        line2([-120, -139], [120, -139], ink2, 9);
        box(-84, -156, 168, 55, coral, 14, ink2);
        oval(0, -155, 84, 14, paper, dark);
        oval(0, -155, 76, 11, gold);
        line2(p.B, [39 * c, -152 + 7 * s], wood, 9);
        oval(39 * c, -152 + 7 * s, 13, 6, wood);
        for (let z = 0; z < 3; z++) rope([-40 + 35 * z, -176], [-44 + 40 * z + 11 * s, -208], 7, "#739db0a0", 4);
      });
      break;
    }
    case "xuc":
    case "gap":
    case "nem": {
      const chop = id === "gap", taste = id === "nem", amount = G(0.15, 0.47, 0.59, 0.88), dip = hit(0.11, 0.12), tip = pos([43, -138 + 9 * dip], [5, -261], amount, 17), a2 = 40 + 5 * amount;
      p.A = [-55, -126];
      p.B = ray(tip, a2, 82);
      p.tilt = -6 * amount;
      p.aE = [-95, -158];
      F({ look: 66 - 43 * amount, down: 80 - 57 * amount, mouth: (taste ? 29 : 73) * G(0.33, 0.45, 0.53, 0.62), smile: taste ? 72 * hit(0.79, 0.21) : 25, quirk: taste ? 80 * hit(0.77, 0.2) : 0 });
      table(-93);
      front(() => {
        bowl(19, -126);
        if (chop) {
          for (let z of [-1, 1]) line2(add(tip, 0, z * (4 + 9 * (1 - amount))), add(p.B, 13, 8 + z * 4), wood, 5);
        } else {
          line2(tip, p.B, steel, 7);
          oval(...tip, 18, 6, steel, dark, 2);
        }
        if (u > 0.105 && u < 0.52) food(...add(tip, 0, -6));
        dot(...p.B, 9, ink2);
      });
      break;
    }
    case "nhai":
      F({ mouth: 8 + 35 * S(r * 3) ** 2, teeth: 72, smile: 37 });
      p.tilt = 2.3 * S(r * 3);
      front(() => {
        for (let z of [-1, 1]) oval(...add(head(), z * 55, 26), 11 + 6 * z * S(3 * r), 8, "#f49d7d99");
      });
      break;
    case "nuot":
      p.tilt = -12 * hit(0.39, 0.3);
      p.B = [46, -201 + 16 * k];
      F({ open: 62 * (1 - hit(0.46, 0.2)), smile: 26 - 52 * k, mouth: 36 * hit(0.18, 0.13) });
      front(() => {
        let z = hit(0.55, 0.16);
        if (z > 0) oval(0, -223 + 50 * E(0.39, 0.71), 14 * z, 8 * z, "#ce8c5366");
      });
      break;
    case "uong":
    case "dat": {
      const drink = id === "uong", a2 = drink ? G(0.05, 0.38, 0.64, 0.96) : 1 - E(0.12, 0.57), angle = drink ? -52 * G(0.3, 0.48, 0.57, 0.72) : -9 * a2;
      const center = pos([128, -160], drink ? [33, -237] : [80, -207], a2, 12);
      p.B = add(center, 16, 9);
      p.A = [-72, -133];
      F({ round: 70, mouth: 40 * G(0.26, 0.4, 0.61, 0.69) * (drink ? 1 : 0), look: 57, down: 36 });
      p.tilt = -8 * a2;
      if (!drink) p.B = pos(p.B, [61, -122], E(0.62, 0.86));
      table(-128, 92, 253);
      front(() => {
        cup(...center, angle);
        dot(...p.B, 9, ink2);
        if (!drink && u > 0.52 && u < 0.67) burst(129, -128, 0.35);
      });
      break;
    }
    case "rang":
    case "ruamat":
    case "goi":
    case "tam": {
      const wash = id === "ruamat", sh = id === "tam", brush = id === "rang";
      p.A = [-90, -132];
      F({ open: brush ? 52 : 6, arch: 74, mouth: brush ? 48 : 10, teeth: 100, smile: 57 });
      if (brush) {
        p.B = [68 + 19 * S(5 * r), -232 + 5 * c];
        front(() => {
          line2(p.B, add(p.B, -68, -26), mint, 9);
          box(p.B[0] - 83, p.B[1] - 38, 29, 12, paper, 2, dark, 1);
        });
      } else if (sh) {
        arms(0.28 + 0.13 * s);
        back(() => {
          path2([[136, 0], [136, -432], [136, -458, 81, -458], [21, -458], [21, -430]], dark, 8);
          oval(21, -430, 45, 12, steel, ink2);
        });
        front(() => {
          for (let a2 = 0; a2 < 32; a2++) {
            let y = -418 + 360 * ((a2 * 0.237 + u * 2) % 1);
            line2([a2 * 4 - 46, y], [a2 * 4 - 49, y + 13], "#489ec69e", 3);
          }
          box(-169, -237, 346, 247, "#8cdacc", 13, dark);
          for (let a2 = -144; a2 < 160; a2 += 40) line2([a2, -220], [a2, -10], "#53afa5", 5);
        });
      } else {
        let y = wash ? -129 - 144 * t : -336 - 33 * S(r * 3);
        hand([-60 - 17 * s, y], [60 + 17 * s, y]);
        p.tilt = 6 * s;
      }
      if (!sh) front(() => {
        for (let m = 0; m < 10; m++) {
          let x = 29 * C(m * 5 + r), y = 17 * S(6 * m + r);
          dot(x * (brush ? 1 : 2), y + (brush ? -253 : wash ? p.A[1] : -387), 5 + m % 7, "#e7faffc7", "#7fc7e5", 1.6);
        }
      });
      break;
    }
    case "vesinh":
    case "thay": {
      let wc = id === "vesinh", close = G(0.08, 0.29, 0.72, 0.94), move = G(0, 0.22, 0.8, 1);
      p.x = -202 + 202 * move;
      p.L = [p.x - 39, -7];
      p.R = [p.x + 39, -7 - 22 * Math.abs(S(pi * move))];
      p.B = [p.x + 115, -152 - 45 * move];
      p.A = [p.x - 76, -124 - 114 * move];
      if (!wc && u > 0.5) p.bodyMark = ({ T }) => {
        tr(...T(0, -55), 0, () => {
          box(-46, -65, 92, 122, mint, 20, ink2);
          line2([0, -56], [0, 55], gold, 5);
        });
      };
      back(() => {
        box(-127, -435, 256, 435, "#b6d4df", 10, dark);
        if (wc) {
          box(-47, -128, 96, 123, paper, 22, dark);
          oval(0, -83, 62, 15, steel, dark);
        }
      });
      front(() => {
        const x = 123 - 251 * close;
        box(x, -435, 256, 435, wc ? "#a7d8cd" : "#e8a8b1", 9, dark);
        box(x + 85, -387, 86, 49, paper, 8, dark);
        label(wc ? "WC" : "•••", x + 128, -360, 26);
        dot(x + 30, -153, 10, gold, dark);
      });
      break;
    }
    case "mong":
    case "toc":
    case "phan": {
      let nail = id === "mong", comb = id === "toc";
      p.A = nail ? [-16, -151] : comb ? [-57, -141] : [-107, -201];
      p.B = nail ? [18, -142 - 7 * S(4 * r)] : comb ? [69 + 28 * s, -363 + 53 * s] : [57 + 6 * S(4 * r), -277 + 5 * C(4 * r)];
      p.tilt = comb ? 10 * s : 4;
      F({ look: nail ? 0 : comb ? 70 : -89, down: nail ? 98 : 15, smile: 29 });
      front(() => {
        if (nail) {
          line2(p.A, p.B, steel, 9);
          line2(add(p.A, 1, -6), add(p.B, 0, -8 - 6 * C(4 * r)), dark, 5);
          if (C(4 * r) < -0.7) star(-20, -166, 9);
        } else if (comb) tr(...p.B, 23, () => {
          box(-48, -10, 88, 16, coral, 6, dark);
          for (let a2 = -43; a2 < 8; a2 += 8) line2([a2, 3], [a2, 18], dark, 4);
        });
        else {
          line2(p.A, [-113, -257], dark, 7);
          oval(-112, -263, 30, 42, "#d7f7fc", purple, 7);
          dot(...p.B, 14, "#fa93a2", dark);
        }
      });
      break;
    }
    case "ngu":
      inBed(true);
      break;
    case "trua":
    case "chop": {
      const nap = id === "trua";
      sit();
      back(() => bench());
      if (nap) {
        p.lean = 44;
        p.tilt = 10;
        hand([67, -148], [138, -145]);
        table(-137, 112, 253);
        sleep();
        front(() => {
          zz(187, -301);
          dot(-141, -334, 37, gold);
          for (let j2 = 0; j2 < 8; j2++) line2(ray([-141, -334], j2 * 45, 47), ray([-141, -334], j2 * 45, 57), gold, 5);
        });
      } else {
        let z = G(0.06, 0.47, 0.68, 0.76);
        p.lean = 24 * z;
        p.tilt = 14 * z;
        sleep(z);
        if (u > 0.7 && u < 0.84) front(() => marks(...head()));
      }
      break;
    }
    case "ngap":
      p.tilt = -14 * K;
      p.B = pos([91, -121], [8, -244], K, 25);
      F({ open: 70 * (1 - K), round: 100, mouth: 100 * K, smile: 0, arch: 73 });
      break;
    case "thosau":
    case "tho":
    case "thien": {
      const deep = id === "thosau", zen = id === "thien";
      p.breathe = (deep ? 15 : 7) * k;
      p.tilt = -5 * k;
      F({ open: zen || deep ? 0 : 59, arch: 50, smile: 39, round: 79, mouth: deep ? 23 * hit(0.76, 0.17) : 0 });
      if (deep) hand([-8, -192 - 13 * k], [23, -146 - 7 * k]);
      if (zen) {
        p.y = -34;
        p.L = [37, -23];
        p.R = [-37, -23];
        p.aK = [-99, -33];
        p.bK = [99, -33];
        hand([-84, -45], [84, -45]);
        back(() => oval(0, -8, 155, 21, purple));
        dy = -38;
      }
      break;
    }
    case "ta": {
      const a2 = G(0.1, 0.43, 0.62, 0.97);
      p.y += 12 * (1 - a2);
      hand([-124, -181 - 133 * a2], [124, -181 - 133 * a2]);
      p.aE = [-100, -134 - 116 * a2];
      p.bE = [100, -134 - 116 * a2];
      F({ open: 64 - 54 * a2, brow: -42, mouth: 43, teeth: 95, smile: -29 });
      front(() => {
        for (let h of [p.A, p.B]) bar(...h, 69);
      });
      break;
    }
    case "kexao": {
      p.y = -140 - 72 * k;
      p.A = [-105, -338];
      p.B = [105, -338];
      p.L = [-22, -29 - 78 * k];
      p.R = [21, -29 - 78 * k];
      p.knee = [1, 1];
      F({ mouth: 47 * k, teeth: 97, tilt: 65, down: -72 });
      scale = 0.9;
      back(() => {
        for (let x of [-159, 159]) box(x - 8, -364, 16, 369, steel, 6, ink2);
        line2([-163, -340], [164, -340], dark, 12);
      });
      break;
    }
    case "yoga":
      p.x = -14 * K;
      p.L = [-26, -7];
      p.R = [5 + 20 * (1 - K), -7 - 95 * K];
      p.bK = [32 + 40 * K, -58 - 36 * K];
      hand([-10, -183 - 20 * K], [10, -183 - 20 * K]);
      F({ open: 60 * (1 - K), arch: 65 });
      break;
    case "aerobic":
    case "mua-dieu": {
      if (id === "aerobic") {
        p.L = [-38 - 69 * t, -7 - 13 * Math.abs(S(r * 2))];
        p.R = [38 + 69 * t, p.L[1]];
        arms(t);
        p.y += 26 * t - 11 * Math.abs(S(r * 2));
      } else {
        p.x = 31 * s;
        p.lean = -15 * s;
        p.y += 13 * t;
        p.L = [-48 - 30 * s, -7 - 35 * Math.max(0, c)];
        p.R = [48 - 30 * s, -7 - 35 * Math.max(0, -c)];
        hand([-119, -207 + 95 * s], [119, -207 - 95 * s]);
        back(() => notes(127, -307, u));
      }
      F({ mouth: 49, smile: 90 });
      break;
    }
    case "boxing":
    case "vo": {
      let a2 = hit(0.36, 0.21), b2 = hit(0.69, 0.21), kick = id === "vo";
      p.x = 13 * a2;
      p.lean = 11 * a2 - 11 * b2;
      F({ tilt: 89, look: 94, brow: -38, smile: -34 });
      p.L = [-62, -7];
      p.R = kick ? [63 + 118 * b2, -7 - 142 * b2] : [62, -7];
      if (kick) p.bK = [67 + 13 * b2, -66 - 104 * hit(0.64, 0.32)];
      p.turn = 0.51;
      p.profile = 0.48;
      p.farArm = 1;
      p.behind = [true, true];
      hand([-59 + (kick ? 0 : 241 * b2), -191 - 36 * b2], [76 + 127 * a2, -200 - 19 * a2]);
      if (!kick) {
        const block = G(0.485, 0.6, 0.78, 0.88);
        p.B[1] += 53 * block;
        p.aE = [-89 + 168 * b2, -147 - 76 * b2];
        p.bE = [75 + 51 * a2, -143 - 74 * a2 + 21 * block];
      }
      front(() => {
        if (!kick) for (let h of [p.A, p.B]) {
          dot(...h, 24, coral, ink2);
          box(h[0] - 15, h[1] + 15, 31, 14, paper, 3, ink2);
        }
        if (a2 > 0.85) burst(236, -248, hit(0.36, 0.08));
        if (kick && b2 > 0.8) burst(203, -167, hit(0.69, 0.085));
      });
      break;
    }
    case "cung":
    case "sung":
    case "lao": {
      const bow = id === "cung", th = id === "lao", a2 = G(0.04, 0.37, 0.71, 0.98), fire = E(0.48, 0.8), recoil = hit(0.5, 0.08);
      p.lean = th ? -13 * a2 + 33 * hit(0.57, 0.17) : -5 * recoil;
      F({ look: 96, open: 48, wink: th ? 0 : 95 * a2, brow: -28, tilt: 56 });
      p.L = [-74, -7];
      p.R = [67, -7];
      p.A = [13 - 55 * a2 * (bow ? 1 : 0), -120 - 80 * a2];
      p.B = [98 + 47 * a2, -141 - 65 * a2];
      dx = -52;
      if (th) {
        const release = E(0.33, 0.54);
        p.profile = 0.68;
        p.turn = 0.68;
        p.farArm = 0;
        p.behind = [true, true];
        p.A = [80 + 44 * a2 - 46 * release, -158 - 14 * a2];
        p.B = [-101 + 252 * release, -192 - 25 * a2];
        p.aE = [51 + 30 * a2, -142 - 18 * a2];
        p.bE = [-71 + 162 * release, -159 - 27 * a2];
      }
      back(() => {
        if (!th) {
          line2([298, -133], [298, -5], wood, 10);
          for (let j2 = 4; j2 > 0; j2--) dot(298, -204, 16 * j2, j2 % 2 ? coral : paper, dark, 2);
        }
      });
      front(() => {
        if (bow) {
          const [x, y] = p.B;
          path2([[x - 44, y - 81], [x + 47, y, x - 44, y + 81]], wood, 9);
          path2([[x - 44, y - 81], u < 0.48 ? p.A : [x - 26, y], [x - 44, y + 81]], dark, 2);
        } else if (!th) {
          tr(...p.A, -4 * recoil, () => {
            box(0, -18, 171, 18, steel, 3, ink2);
            box(-4, -12, 62, 24, wood, 4, ink2);
            box(64, -28, 43, 10, dark);
            if (recoil > 0.6) burst(182, -12, 0.6);
          });
        }
        const pt = th ? pos([p.B[0], p.B[1]], [534, -102], fire, 116) : [mix(bow ? p.B[0] + 16 : p.A[0] + 174, 287, fire), mix(p.B[1] - 6, -204, fire)];
        if (th || bow && u < 0.83) tr(...pt, th ? -11 + 24 * fire : 0, () => {
          line2([th ? -151 : -109, 0], [th ? 131 : 0, 0], wood, 5);
          poly([[th ? 151 : 18, 0], [th ? 122 : -5, -7], [th ? 122 : -5, 7]], dark);
        });
        if (!th && fire > 0.92 && u < 0.89) burst(277, -205, 0.7);
      });
      break;
    }
    case "bongda":
    case "bongro":
    case "chuyen": {
      const kick = id === "bongda", basket = id === "bongro", a2 = G(0.21, 0.43, 0.53, 0.84), fly = E(0.4, 0.89);
      let ballAt;
      if (kick) {
        p.lean = -15 * a2;
        p.L = [-42, -7];
        p.R = [41 - 78 * hit(0.19, 0.15) + 91 * a2, -7 - 55 * a2];
        p.bK = [32 + 50 * a2, -62 - 25 * a2];
        arms(0.2 + 0.3 * a2);
        ballAt = pos([141, -29], [446, -26], fly, 180);
      } else if (basket) {
        let z = 2 * u % 1, y = -29 - 124 * (2 * z - 1) ** 2;
        ballAt = [109, y];
        p.B = [106, -133 - 46 * C(2 * r)];
        p.lean = 6;
        F({ down: 76 });
      } else {
        let t2 = hit(0.5, 0.28);
        p.y += 22 * t2 - 26 * hit(0.69, 0.18);
        p.lean = 7 * t2;
        hand([70, -149 - 45 * t2], [102, -167 - 33 * t2]);
        p.aE = [-17 + 22 * t2, -121 - 33 * t2];
        p.bE = [89, -189 - 11 * t2];
        p.farArm = 1;
        p.profile = 0.6;
        p.turn = 0.5;
        p.behind = [true, true];
        ballAt = u < 0.5 ? pos([276, -464], [103, -230], 2 * u, 21) : pos([103, -230], [294, -422], 2 * u - 1, 118);
        F({ down: -70 });
      }
      F({ look: 97, mouth: 18 + 29 * a2 });
      front(() => ball(...ballAt, basket ? 26 : 28, kick ? paper : basket ? coral : gold, kick ? "foot" : basket ? "basket" : "volley"));
      break;
    }
    case "caulong":
    case "tennis":
    case "ban":
    case "chaygay": {
      const small = id === "ban", bad = id === "caulong", bat = id === "chaygay", a2 = G(0.25, 0.49, 0.55, 0.91);
      p.lean = -8 + 19 * a2;
      p.B = [78 + 40 * a2, small ? -159 : bad ? -237 : -169];
      p.A = bat ? add(p.B, -17, 4) : [-100, -152];
      F({ look: 96, down: bad ? -91 : 22, tilt: 37 });
      if (bat) p.B[0] += 26 * (1 - a2);
      const rot = bad ? -91 + 60 * a2 : bat ? -88 + 70 * a2 : -96 + 69 * a2, end = ray(p.B, rot, small ? 55 : bad ? 116 : bat ? 135 : 111), contact = add(end, bad ? 19 : 25, -4);
      if (bat) {
        p.A = ray(p.B, rot + 180, 26);
        p.farArm = 1;
        p.profile = 0.6;
        p.turn = 0.5;
        p.aE = [1 + 18 * a2, -139];
        p.bE = [71 + 11 * a2, -193];
      }
      if (small) table(-151, 238, 190);
      front(() => {
        tr(...p.B, rot, () => {
          line2([bat ? -31 : -13, 0], [small ? 45 : 95, 0], dark, 9);
          if (bat) line2([46, 0], [149, 0], wood, 18);
          else if (small) oval(55, 0, 27, 23, coral, dark);
          else {
            oval(111, 0, 51, 33, "#aff1f355", mint, 6);
            for (let j2 = -2; j2 <= 2; j2++) {
              line2([71, j2 * 9], [151, j2 * 9], dark, 1.4);
              line2([111 + j2 * 13, -24], [111 + j2 * 13, 24], dark, 1.4);
            }
          }
        });
        if (bat) for (let h of [p.A, p.B]) dot(...h, 9, ink2);
        const b2 = pos(contact, small ? [351, -179] : [379, -324], Math.abs(2 * u - 1), u < 0.5 ? 10 : 72);
        if (bad) poly([b2, add(b2, 29, -18), add(b2, 32, 3)], paper, dark);
        ball(...b2, bad ? 7 : small ? 10 : 15, bat ? paper : gold);
        if (u > 0.47 && u < 0.55) burst(...contact, 0.65);
      });
      break;
    }
    case "keoco": {
      pair(178 + 22 * s);
      p.lean = -19 + 4 * s;
      q.lean = 19 + 4 * s;
      p.y = q.y = -92;
      p.L[0] -= 58;
      q.R[0] += 58;
      p.A = [-140 + 32 * s, -151];
      p.B = [-70 + 32 * s, -152];
      q.A = [75 + 32 * s, -152];
      q.B = [143 + 32 * s, -151];
      for (let v of [p, q]) F({ mouth: 49, teeth: 97, tilt: 73, smile: -49 }, v);
      front(() => {
        line2([-249 + 32 * s, -150], [243 + 32 * s, -150], wood, 10);
        box(32 * s - 4, -160, 12, 48, coral, 1);
        for (let h of [p.A, p.B, q.A, q.B]) dot(...h, 10, ink2);
      });
      break;
    }
    case "doc":
    case "truyen": {
      const comic = id === "truyen", page = G(0.22, 0.47, 0.62, 0.88);
      hand([-85, -145], [85 - 105 * page, -144 - 61 * S(pi * page)]);
      p.tilt = 6 * s;
      F({ down: 75, look: 74 * s, open: comic ? 65 + 34 * hit(0.61, 0.17) : 56, smile: comic ? 97 * k : 16, mouth: comic ? 75 * hit(0.78, 0.18) : 0 });
      front(() => {
        for (let z of [-1, 1]) tr(0, -137, z * -9, () => {
          box(z < 0 ? -91 : 0, -58, 91, 88, comic ? purple : mint, 6, dark);
          box(z < 0 ? -86 : 3, -56, 83, 79, paper, 3);
          if (comic) {
            dot(42 * z, -25, 19, gold);
            star(z * 38, -24, 13, coral);
          }
          for (let j2 = comic ? 3 : 0; j2 < 5; j2++) line2([z * 16, -44 + 14 * j2], [z * 68, -44 + 14 * j2], steel, 3);
        });
        if (page > 0) poly([[0, -193], [82 - 161 * page, -219], [82 - 161 * page, -145], [0, -110]], paper, dark, 2);
        dot(...p.A, 9, ink2);
        dot(...p.B, 9, ink2);
      });
      break;
    }
    case "viet":
    case "ghichep":
    case "tinh":
    case "thietke":
    case "ve": {
      const write = id === "viet", notesOn = id === "ghichep", math = id === "tinh", art = id === "ve", design = id === "thietke";
      const progress = notesOn ? E(0.26, 0.91) : u, tip = art ? [171 + 45 * c, -189 + 35 * s] : math ? [27 + 23 * Math.round(C(4 * r)), -134 + 11 * Math.round(S(r))] : [progress * 103 - 46, -137 - 7 * S(6 * r)];
      if (notesOn) {
        p.lean = 8 * k;
        F({ down: 155 * k - 60, look: 65 * (1 - k) });
      } else F({ look: art ? 89 : 30, down: art ? 30 : 80 });
      p.A = [-63, -129];
      p.B = add(tip, math ? 0 : 13, math ? 0 : -27);
      p.tilt = 3 * S(2 * r);
      if (notesOn && u < 0.2) p.B = [5, -188];
      if (!art) table(-115, 0);
      front(() => {
        if (art) {
          for (let z of [-1, 1]) line2([178, -327], [178 + z * 93, -6], wood, 10);
          box(101, -292, 158, 159, paper, 4, dark);
          dot(204, -248, 23, gold);
          oval(172, -168, 60, 21, mint);
          arc(170, -190, 39, 0, Math.max(1, u * 360), purple, 7);
          oval(-64, -137, 51, 20, wood, dark);
          for (let j2 = -1; j2 < 2; j2++) dot(j2 * 23 - 68, -137, 8, [coral, mint, blue][j2 + 1]);
        } else if (math) {
          box(-37, -199, 118, 84, dark, 8);
          box(-26, -193, 96, 27, "#b1e5be", 3);
          label(Math.floor(283 * u), 22, -180, 17);
          for (let j2 = 0; j2 < 12; j2++) box(-19 + j2 % 4 * 23, -162 + Math.floor(j2 / 4) * 14, 18, 10, j2 % 4 === 3 ? gold : paper, 2);
        } else if (design) {
          box(-75, -195, 164, 82, dark, 6);
          box(-69, -189, 152, 70, "#e7f1f3", 3);
          poly([[-43, -136], [3, -179], [44, -132], tip], mint, blue);
          dot(...tip, 6, paper, ink2);
        } else {
          slip(0, -138);
          for (let j2 = 0; j2 < 3; j2++) line2([-38, -145 + j2 * 8], [-38 + 81 * progress, -145 + j2 * 8], blue, 2);
        }
        if (!math) {
          const point = notesOn && u < 0.2 ? add(p.B, -19, 19) : tip;
          line2(point, add(p.B, 11, -21), art ? wood : gold, 7);
          dot(...point, art ? 7 : 3, art ? purple : ink2);
        }
        dot(...p.B, 9, ink2);
      });
      break;
    }
    case "go":
    case "code":
    case "pc": {
      const game = id === "pc", coding = id === "code";
      const speed = game ? 4 : 7;
      hand([-69 + 12 * s, -142 - 8 * S(speed * r)], [game ? 132 + 16 * c : 26 + 10 * c, -142 + 9 * S(speed * r)]);
      p.lean = game ? 9 + 3 * s : 4;
      F({ look: 71, down: 32, mouth: game ? 40 * t : 0, tilt: game ? 70 : 10 });
      back(() => {
        box(118, -286, 165, 111, dark, 8);
        box(124, -280, 153, 96, "#224559");
        box(187, -178, 24, 44, steel, 3, dark);
        if (game) {
          box(126, -219, 149, 29, mint);
          ball(143 + 110 * u, -229 - 31 * Math.abs(S(2 * r)), 9, gold);
        } else for (let a2 = 0; a2 < 6; a2++) line2([136 + 12 * (a2 % 2), -262 + 12 * a2], [172 + 40 * Math.abs(S(a2 * 17 + r)), -262 + 12 * a2], coding ? [coral, mint, gold][a2 % 3] : paper, 5);
      });
      table(-122, 38, 481);
      front(() => {
        box(-119, -144, 195, 24, steel, 6, dark);
        for (let j2 = 0; j2 < 15; j2++) box(-109 + 12 * j2, -140, 9, 13, paper, 1);
        oval(game ? p.B[0] : 120, -132, 18, 11, paper, ink2);
        dot(...p.A, 9, ink2);
        dot(...p.B, 9, ink2);
      });
      break;
    }
    case "nghi":
    case "liec":
    case "kinh": {
      const think = id === "nghi", fix = id === "kinh", v = fix ? G(0.1, 0.31, 0.58, 0.85) : K, th = G(0.16, 0.23, 0.75, 0.83);
      p.tilt = (fix ? -3 : 8) * v;
      p.turn = th * 0.68;
      p.sway = 7 * th;
      if (think || fix) {
        p.A = [-47, -127];
        p.B = pos([78, -125], fix ? [72, -299 - 9 * hit(0.46, 0.13)] : [19, -236], v, 12);
      }
      F({ look: think ? -67 * v : 88 * G(0.09, 0.12, 0.7, 0.73), down: think ? -87 * v : 0, quirk: 75 * th, smile: think ? 82 * hit(0.77, 0.21) : 54 - 69 * G(0.26, 0.4, 0.69, 0.92) });
      if (fix && i !== 1) front(() => {
        const h = head();
        tr(...h, p.tilt, () => {
          let y = 7 - 8 * hit(0.45, 0.17);
          for (const x of [-30, 30]) dot(x, y, 28, null, ink2, 4);
          line2([-3, y], [3, y], ink2, 3);
          line2([56, y], [76, y], ink2, 4);
        });
      });
      if (think) front(() => {
        let e = G(0.54, 0.68, 0.86, 0.96);
        if (e) tr(123, -336, 9, () => {
          dot(0, 0, 30, gold, dark);
          box(-13, 23, 26, 20, steel, 5, dark);
          burst(0, -3, 1);
        }, e);
      });
      break;
    }
    case "phantich":
    case "giang":
    case "trinhbay": {
      const lecture = id === "giang", talk = id === "trinhbay";
      dx = -74;
      if (lecture) {
        sit();
        back(() => bench());
        p.tilt = 6 * S(2 * r);
      }
      const dest = [151 + 105 * k, -276 - 41 * k + 22 * S(2 * r)];
      F({ look: 91 * c, down: -27 });
      if (!lecture) {
        p.B = pos([75, -185], dest, 0.31);
        if (talk) {
          wave(p, false, r, 0.3 + 0.19 * s);
          speak(p);
        }
      }
      back(() => {
        for (let z of [138, 303]) line2([z, -213], [z, -6], wood, 8);
        box(104, -376, 240, 183, dark, 9, wood, 7);
        for (let h = 0; h < 5; h++) box(124 + h * 41, -228 - h * 24, 22, 22 + h * 24, [mint, aqua, coral, gold, blue][h], 3);
        path2([[129, -279], [176, -300], [209, -291], [256, -332], [311, -353]], paper, 4);
      });
      if (!lecture) front(() => {
        line2(p.B, dest, wood, 5);
        dot(...dest, 7, coral);
        dot(...p.B, 10, ink2);
      });
      break;
    }
    case "nghiencuu": {
      table(-103, 56, 359);
      p.lean = 18 + 11 * k;
      p.tilt = 6;
      F({ look: 89, down: 84, wink: 98 * k });
      p.A = [18, -119];
      p.B = [154, -158 + 7 * s];
      front(() => {
        box(95, -120, 143, 18, dark);
        path2([[163, -121], [251, -193, 169, -231]], dark, 16);
        tr(155, -220, -28, () => {
          box(-17, -51, 34, 97, steel, 4, dark);
          box(-22, -57, 44, 18, dark);
        });
        box(114, -147, 92, 9, paper, 1, dark);
        dot(189, -174, 15, gold, dark);
        line2([189, -174], ray([189, -174], 180 * k, 12), dark, 4);
      });
      break;
    }
    case "hop":
    case "damphan":
    case "co":
    case "gau": {
      const meeting = id === "hop", deal = id === "damphan", board = id === "co";
      const a2 = G(0.12, 0.59, 0.7, 0.94);
      pair(145);
      sit(p, -145);
      sit(q, 145);
      back(() => {
        bench(-145);
        bench(145);
      });
      table(-120, 0, 277);
      p.B = [-47 + 70 * a2, -136 - 18 * S(a2 * pi)];
      q.A = [58, -137 - 8 * c];
      F({ down: board ? 86 : 6 });
      F({ down: board ? 86 : 0 }, q);
      if (!board) {
        const v = u < 0.5 ? p : q;
        speak(v);
        let receiver = v === p ? q : p;
        receiver.tilt += 6 * S(3 * r);
        if (!deal) {
          v[v === p ? "B" : "A"] = [v === p ? -46 : 46, -172 + 47 * s];
          if (!meeting) {
            F({ smile: 74, arch: 66, open: 67 - 60 * t }, receiver);
          }
        }
      }
      front(() => {
        if (board) {
          box(-91, -143, 182, 24, "#d6ae7c", 3, dark);
          for (let j2 = 0; j2 < 8; j2++) box(-85 + 21 * j2, -141, 20, 18, j2 % 2 ? wood : paper, 1);
          dot(65, -154, 12, dark);
          dot(-42 + 72 * a2, -148 - 21 * S(pi * a2), 11, coral, dark);
        } else if (deal) slip(-42 + 78 * a2, -135);
        else {
          mug(-69, -144);
          mug(69, -144);
          if (meeting) slip(0, -132);
        }
      });
      break;
    }
    case "cay":
    case "quet":
    case "lau":
    case "vua": {
      const plow = id === "cay", sweep = id === "quet", paint = id === "vua";
      const x = 129 + 62 * c, y = paint ? -47 : -16;
      p.lean = 11 + 6 * c;
      p.y += 7 * c;
      F({ down: 86, look: 86 });
      p.L = [-56, -7];
      p.R = [65, -7];
      const top = [14 + 27 * c, -207 + 10 * s], tip = [x, y];
      hand(pos(top, tip, 0.16), pos(top, tip, 0.46));
      p.turn = 0.44;
      p.aE = [-62 + 23 * c, -155 + 11 * s];
      p.bE = [87 + 14 * c, -177 + 5 * s];
      front(() => {
        line2(top, tip, wood, 9);
        if (sweep || plow) {
          poly([[x - 12, y - 32], [x + 11, y - 28], [x + 47, y + 14], [x - 23, y + 14]], plow ? steel : gold, ink2);
          if (sweep) for (let j2 = 0; j2 < 5; j2++) line2([x - 14 + 11 * j2, y + 11], [x - 5 + 7 * j2, y - 18], wood, 2);
        } else if (paint) {
          oval(x, y, 20, 26, steel, dark);
          box(29, -49, 208, 49, steel, 6, dark);
          oval(130, -51, 104, 10, "#a08f85", dark);
        } else {
          box(x - 47, y, 100, 14, mint, 6, dark);
          for (let j2 = 0; j2 < 7; j2++) line2([x + j2 * 13 - 36, y + 5], [x + j2 * 13 - 34, y + 15], steel, 5);
        }
        for (let h of [p.A, p.B]) dot(...h, 9, ink2);
      });
      if (plow || sweep) back(() => {
        for (let j2 = 0; j2 < 16; j2++) oval(95 + j2 * 10 - 41 * k, 1 - S(13 * j2) * 4, plow ? 18 : 3, plow ? 7 : 3, wood);
      });
      break;
    }
    case "caylua":
    case "trong":
    case "nuoi":
    case "nhat": {
      const feed = id === "nuoi", rice = id === "caylua", pick = id === "nhat", v = G(0.03, 0.38, 0.46, 0.89);
      p.lean = (feed ? 11 : 35) * v;
      p.y += v * (feed ? 9 : 61);
      p.aK = [-59, -59];
      p.bK = [65, -61];
      p.B = pos([56, -144], [104, feed ? -147 : -25], v);
      p.A = [-64, -126 + 22 * v];
      F({ look: 90, down: 92 });
      front(() => {
        if (feed) {
          bowl(-55, -140, gold);
          for (let h = 0; h < 7; h++) {
            let t2 = clamp2((u - 0.22 - h * 0.022) * 2.5);
            if (t2 > 0) dot(99 + 120 * t2 + h * 6, -141 + 131 * t2 * t2, 4, gold, ink2, 1);
          }
          tr(258, -47, -15 * t, () => {
            line2([-14, 12], [-14, 44], wood, 4);
            line2([18, 12], [18, 44], wood, 4);
            oval(0, 0, 41, 32, paper, dark);
            dot(-32, -22 + 40 * t, 20, paper, dark);
            dot(-26, -42 + 40 * t, 7, coral);
            dot(-36, -25 + 40 * t, 3, ink2);
            poly([[-49, -28 + 40 * t], [-63, -21 + 40 * t], [-49, -14 + 40 * t]], gold, dark, 2);
          });
        } else if (pick) {
          let b2 = u < 0.4 ? [104, -14] : add(p.B, 0, 8);
          ball(...b2, 14, coral);
        } else {
          oval(109, -2, 78, 11, wood);
          let pt = u < 0.44 ? p.B : [104, -24];
          if (rice) {
            for (let a2 of [pt, p.A]) for (let b2 = -2; b2 <= 2; b2++) line2(add(a2, 0, 17), add(a2, b2 * 10, -31 - Math.abs(b2) * 5), leaf, 4);
          } else bloom(pt[0], pt[1] - 34);
        }
      });
      break;
    }
    case "gach":
    case "goigoi": {
      const brick = id === "gach", v = G(0.14, 0.52, 0.65, 0.98), obj = pos([-45, -148], [144, -122], v, 38);
      p.lean = 12 * v;
      if (brick) {
        p.A = add(obj, -39, 0);
        p.B = add(obj, 39, 0);
      } else {
        p.A = [-58 + 55 * k, -151];
        p.B = [68 - 39 * k, -146];
      }
      F({ down: 79, look: 58 });
      front(() => {
        if (brick) {
          for (let j2 = 0; j2 < 3; j2++) for (let l = 0; l < 2; l++) box(59 + l * 95 + 15 * (j2 % 2), -33 - j2 * 34, 90, 31, coral, 4, dark);
          let h = u > 0.56 ? [144, -119] : obj;
          box(h[0] - 45, h[1] - 16, 92, 33, coral, 4, dark);
        } else {
          cart(0, -83, 161, 114);
          for (let z of [-1, 1]) line2([78 * z, -143], ray([78 * z, -143], z < 0 ? -75 * (1 - k) : 180 + 75 * (1 - k), 78), wood, 10);
          line2([-5, -143], [-5, -143 + 91 * E(0.45, 0.77)], gold, 13);
        }
      });
      break;
    }
    case "sua":
    case "han": {
      const weld = id === "han", anchor = [115, -160];
      table(-98, 100, 305);
      p.lean = 7 * k;
      p.tilt = 9;
      F({ down: 91, look: 87 });
      p.B = weld ? add(anchor, -19 + 40 * s, -27) : ray(anchor, -136 + 80 * k, 68);
      p.A = [-14, -122];
      front(() => {
        box(42, -173, 184, 73, steel, 7, dark);
        if (weld) {
          const h = head();
          tr(...h, 0, () => {
            box(-76, -77, 150, 151, dark, 29, ink2);
            box(-54, -27, 108, 43, mint, 6, steel);
            line2([-30, 0], [0, -21], paper, 6);
          });
          const tip = add(p.B, 22, 23);
          line2(p.B, tip, dark, 12);
          burst(...tip, 0.35 + 0.6 * Math.abs(S(r * 5)));
          dot(...tip, 9, paper);
        } else {
          dot(...anchor, 23, blue, dark);
          line2(anchor, p.B, dark, 14);
          dot(...anchor, 13, steel, ink2);
          dot(...p.B, 9, ink2);
        }
      });
      break;
    }
    case "bat":
    case "giat": {
      const wash = id === "giat";
      p.lean = 6 + 4 * t;
      F({ down: 88 });
      p.A = [-54 + 18 * s, -130 - (wash ? 44 * k : 0)];
      p.B = [22 + 26 * S(3 * r), -131 + (wash ? -32 * k : 15 * C(3 * r))];
      table(-70);
      front(() => {
        bowl(0, -105, aqua);
        if (wash) {
          poly([p.A, p.B, add(p.B, 14, 53), add(p.A, -8, 47)], purple, dark);
        } else {
          oval(-3, -140, 68, 38, paper, ink2);
          oval(-3, -140, 45, 26, null, steel);
          box(p.B[0] - 21, p.B[1] - 9, 42, 19, gold, 5, dark);
        }
        for (let j2 = 0; j2 < 8; j2++) dot(-60 + j2 * 15, -146 - 17 * C(8 * j2 + r), 5 + j2 % 4, "#e0faffb0", aqua, 1);
      });
      break;
    }
    case "tuoi": {
      const z = G(0.12, 0.38, 0.66, 0.92), a2 = -20 + 51 * z;
      p.lean = 10 * z;
      F({ look: 91, down: 87 });
      p.B = [79 + 24 * z, -141 - 19 * z];
      const base = add(p.B, 32, 7);
      front(() => {
        plant(240, 0, 1.18);
        tr(...base, a2, () => {
          arc(-29, 0, 22, 66, 287, wood, 8);
          poly([[28, -1], [91, -59], [94, -44], [32, 24]], mint, dark);
          box(-29, -39, 66, 73, mint, 8, dark);
          line2([80, -62], [105, -36], dark, 9);
        });
        dot(...p.B, 8, ink2);
        if (z > 0.5) {
          const h = ray(base, a2 - 29, 107);
          for (let d = 0; d < 11; d++) {
            let b2 = (d / 11 + u * 3) % 1;
            dot(...pos(h, [235 + 13 * S(d * 7), -55], b2, 9), 3.7, blue);
          }
        }
      });
      break;
    }
    case "noi":
    case "tham":
    case "het":
    case "nghe":
    case "cuoi":
    case "khoc":
    case "nhiu":
    case "vay":
    case "gat":
    case "lac":
    case "chi":
    case "nhun":
    case "hat":
    case "dien": {
      if (id === "noi") {
        speak(p);
        p.B = [100 + 25 * s, -156 - 39 * c];
        p.A = [-78, -123 - 28 * t];
      }
      if (id === "tham") {
        speak(p);
        p.lean = 10 * K;
        p.B = add(head(), 47, 64);
        F({ mouth: 11 + 22 * t, open: 39, look: 65, round: 67 });
      }
      if (id === "het") {
        p.lean = 13 * K;
        p.y += 19 * hit(0.16, 0.15);
        p.tilt = -8 * K;
        let h = head();
        hand(pos([-80, -118], add(h, -60, 34), K), pos([80, -118], add(h, 60, 34), K));
        F({ mouth: 92 * K, open: 65 - 54 * K, tilt: 76, round: 67, smile: -28 });
        front(() => {
          if (K > 0.6) for (let z of [-1, 1]) for (let n2 = 1; n2 <= 3; n2++) arc(h[0] + 65 * z, h[1] + 31, 25 + 22 * n2 + 4 * s, z === 1 ? -29 : 151, z === 1 ? 29 : 209, coral, 4);
        });
      }
      if (id === "nghe") {
        p.tilt = -12 * K;
        p.B = pos([85, -112], [90, -292], K, 20);
        F({ look: 89, quirk: 84 * K });
      }
      if (id === "cuoi") {
        p.breathe += 6 * C(4 * r);
        p.lean = 7 * s;
        p.tilt = -12 * k;
        hand([-22, -152], [31, -158]);
        F({ smile: 100, mouth: 68 + 28 * S(4 * r), arch: 98, open: 0, teeth: 30 });
        front(() => marks(...head(), t));
      }
      if (id === "khoc") {
        p.lean = 5 * t;
        p.breathe += 5 * S(4 * r);
        p.B = pos([71, -120], [39, -296], hit(0.67, 0.24), 24);
        F({ smile: -95, mouth: 26 + 16 * t, tilt: -100, open: 43, arch: 6 });
        front(() => {
          for (let z of [-1, 1]) {
            let v = (2 * u + z * 0.12 + 1) % 1;
            const h = add(head(), 31 * z, 7 + 74 * v);
            oval(...h, 4, 8, aqua);
          }
        });
      }
      if (id === "nhiu") {
        F({ look: 74 * s, tilt: 92 * K, brow: -73 * K, smile: -46 * K, open: 62 - 29 * K, lid: 74 * K });
        p.tilt = -6 * K;
        p.A = [-54, -136];
      }
      if (id === "vay") {
        wave(p, true, 3 * r, K);
        p.tilt = 7 * s;
        F({ smile: 82, mouth: 31 * K, teeth: 99 });
      }
      if (id === "gat") {
        const z = hit(0.28, 0.18) + 0.7 * hit(0.68, 0.14);
        p.lean = 7 * z;
        p.tilt = 6 * z;
        p.breathe -= 13 * z;
        F({ down: 98 * z, open: 66 - 43 * z });
      }
      if (id === "lac") {
        const a2 = S(2 * r) * Math.sqrt(k);
        p.turn = a2;
        p.sway = 15 * a2;
        p.tilt = 5 * a2;
        F({ look: 96 * S(2 * r + 0.4), smile: -46, tilt: 51 });
      }
      if (id === "chi") {
        p.lean = 6 * K;
        p.B = pos([80, -110], [180, -221], K, 28);
        p.bE = pos([94, -163], [116, -212], K);
        F({ look: 96 * G(0, 0.13, 0.72, 0.9), brow: 42 });
        front(() => star(225, -225, 25, coral));
      }
      if (id === "nhun") {
        p.breathe += 15 * K;
        hand([-92 - 43 * K, -116 - 87 * K], [92 + 43 * K, -116 - 87 * K]);
        p.tilt = -9 * K;
        F({ quirk: 99 * K, smile: -36 * K, brow: 31 * K });
      }
      if (id === "hat") {
        p.lean = 7 * s;
        p.tilt = -9 * c;
        p.B = add(head(), 26, 100);
        p.A = [-88 - 48 * k, -140 - 82 * k];
        F({ open: 60 - 60 * k, arch: 95, mouth: 46 + 37 * S(3 * r), smile: 63, round: 65 * t });
        front(() => {
          let top = add(p.B, -22, -35);
          line2(p.B, top, dark, 15);
          dot(...top, 15, steel, dark);
          notes(134, -285, u);
        });
      }
      if (id === "dien") {
        let h = hit(0.3, 0.21), j2 = hit(0.57, 0.18);
        p.lean = 37 * hit(0.83, 0.16);
        p.tilt = -5 * h + 7 * j2;
        arms(0.27 + h * 0.5);
        F({ open: 68 + 29 * h - 51 * j2, brow: 66 * h - 22 * j2, tilt: -85 * j2, round: 91 * h, mouth: 85 * h, smile: 57 - 132 * j2 });
      }
      break;
    }
    case "battay":
    case "om":
    case "hon":
    case "ketban":
    case "hen":
    case "chamsoc":
    case "thamhoi":
    case "banhang":
    case "giup":
    case "cai":
    case "hoa": {
      const hug = id === "om", kiss = id === "hon", hello = id === "ketban", care = id === "chamsoc", help = id === "giup", argue = id === "cai", makeup = id === "hoa";
      const v = makeup ? G(0.32, 0.58, 0.74, 0.96) : K;
      pair(137 - (hug ? 59 : kiss ? 45 : 23) * v);
      const z = 11 * S(3 * r);
      if (hug || kiss) {
        p.tilt = -11 * v;
        q.tilt = 12 * v;
        p.lean = kiss ? -1 * v : -4 * v;
        q.lean = kiss ? 1 * v : 4 * v;
        if (kiss) {
          p.sway = 16 * v;
          F({ round: 97, mouth: 22 * v, smile: 18, open: 64 - 61 * v });
          F({ open: 63 - 60 * v, smile: 83, arch: 97 }, q);
        } else {
          for (const b2 of [p, q]) F({ open: 65 - 65 * v, arch: 94, smile: 84 }, b2);
        }
        p.B = pos([p.x + 69, -111], [kiss ? 49 : 95, -174], v);
        q.A = pos([q.x - 69, -111], [kiss ? -45 : -95, -155], v);
        front(() => {
          if (v > 0.5) {
            line2(joints(p).b, p.B, ink2, 7);
            dot(...p.B, 10, ink2);
            heart(0, -402 - 16 * t, 23 * v);
          }
        });
      } else if (hello || makeup || id === "battay") {
        const target = [0, hello ? -281 : -157 + z];
        p.B = pos([p.x + 71, -118], target, v);
        q.A = pos([q.x - 71, -118], target, v);
        if (hello) {
          F({ smile: 89, mouth: 46 * v });
          front(() => {
            if (hit(0.35, 0.13)) burst(...target, hit(0.35, 0.13));
          });
        }
        if (makeup) {
          for (let v2 of [p, q]) F({ smile: -49 + 119 * k, tilt: 52 * (1 - k), down: 80 * hit(0.21, 0.17) }, v2);
          p.lean = 11 * hit(0.21, 0.17);
          q.lean = -p.lean;
        }
      } else if (care) {
        sit(q, 131);
        back(() => bench(131));
        q.tilt = -9 + 3 * c;
        F({ smile: -42, open: 22 }, q);
        p.lean = 9 * v;
        p.B = pos([-62, -138], [53, -293], v, 22);
        front(() => {
          box(p.B[0] - 8, p.B[1] - 14, 68, 26, aqua, 8, ink2);
          if (v > 0.6) heart(1, -377, 18);
        });
      } else if (help) {
        const lift = G(0.23, 0.63, 0.81, 1);
        q.y = -56 - 56 * lift;
        q.lean = -16 * (1 - lift);
        p.lean = 11 - 19 * lift;
        p.B = q.A = [-15 * lift, -108 - 79 * lift];
        q.bK = [191, -52];
        q.aK = [52, -57];
        q.R = [189, -7];
        q.L = [59, -7];
        F({ smile: 72 * lift }, q);
      } else if (argue) {
        let a2 = S(r);
        p.lean = 6 * a2;
        q.lean = 6 * a2;
        let b2 = a2 > 0 ? p : q;
        speak(b2);
        for (const v2 of [p, q]) F({ tilt: 88, brow: -33, smile: -41 }, v2);
        p.B = [-34, -164 - 62 * a2];
        q.A = [37, -164 + 62 * a2];
      } else {
        const shop = id === "banhang", flower = id === "hen";
        const x = 64 * (E(0.18, 0.7) - 0.5);
        p.B = [x - 20, -153 + 7 * c];
        q.A = [x + 23, -153 + 7 * c];
        p.tilt = 5 * s;
        q.tilt = -4 * k;
        if (shop) table(-110, 0, 276);
        front(() => {
          if (flower) {
            bloom(x, -205);
            if (v > 0.55) heart(0, -410, 23 * v);
          } else {
            cart(x, -151, 76, 56);
            if (shop) box(54 - 111 * k, -210, 46, 23, leaf, 3, ink2);
            else {
              arc(x, -181, 23, 180, 360, wood, 6);
              line2([x, -175], [x, -124], coral, 10);
            }
          }
        });
      }
      break;
    }
    case "chambe": {
      p.x = 17 * s;
      p.lean = -6 * s;
      p.tilt = 12 + 5 * s;
      F({ down: 80, smile: 73 });
      p.A = [-49 + 9 * s, -164 + 7 * s];
      p.B = [49 + 9 * s, -128 + 7 * s];
      front(() => tr(6 * s, -145 + 7 * s, 24 + 6 * s, () => {
        oval(0, 0, 82, 34, aqua, dark);
        dot(-49, -7, 33, "#ffbf8d", ink2);
        arc(-59, -8, 5, 0, 180, ink2, 2);
        arc(-38, -8, 5, 0, 180, ink2, 2);
        line2([4, -31], [38, 27], paper, 5);
      }));
      break;
    }
    case "mua": {
      let a2 = G(0.07, 0.31, 0.36, 0.83);
      p.lean = 11 * a2;
      p.A = [-112, -137];
      p.B = pos([146, -199], [-57, -129], E(0.28, 0.72), 32);
      F({ look: 85 * c, down: 62 * k });
      back(() => {
        box(135, -183, 155, 13, wood, 4, dark);
        line2([265, -180], [265, -6], wood, 10);
        for (let z = 0; z < 3; z++) ball(207 + 30 * z, -202, 14, leaf);
      });
      front(() => {
        if (u < 0.82) ball(...p.B, 17, coral);
        box(-127, -136, 112, 65, gold, 16, ink2);
        arc(-71, -135, 41, 180, 360, wood, 6);
      });
      break;
    }
    case "dan":
    case "piano":
    case "trongnhac":
    case "sao": {
      p.tilt = 5 * S(2 * r);
      p.lean = 3 * s;
      F({ smile: 54, open: 45 });
      if (id === "dan") {
        p.A = [-37, -160 + 19 * S(4 * r)];
        p.B = [92 + 24 * c, -192 - 8 * c];
        front(() => {
          line2([-20, -158], [160, -213], wood, 23);
          oval(-44, -151, 57, 48, wood, dark);
          dot(-6, -165, 35, wood, dark);
          dot(-32, -153, 17, dark);
          for (let a2 = -3; a2 <= 3; a2 += 3) line2([-66, -141 + a2], [163, -211 + a2], paper, 1.5);
          dot(...p.A, 11, ink2);
          dot(...p.B, 10, ink2);
        });
      }
      if (id === "piano") {
        p.A = [-62 + 22 * s, -147 + 8 * C(6 * r)];
        p.B = [52 + 25 * c, -147 - 8 * C(6 * r)];
        front(() => {
          for (let a2 of [-110, 110]) line2([a2, -125], [a2 * 0.7, -4], dark, 9);
          box(-150, -168, 300, 57, dark);
          for (let a2 = 0; a2 < 19; a2++) {
            let x = -141 + a2 * 15;
            box(x, -163, 14, 42, paper, 1);
            if (a2 % 7 !== 2 && a2 % 7 !== 6) box(x + 9, -163, 8, 23, ink2, 1);
          }
          dot(...p.A, 10, ink2);
          dot(...p.B, 10, ink2);
        });
      }
      if (id === "trongnhac") {
        p.A = [-83, -194 + 20 * S(3 * r)];
        p.B = [83, -194 - 20 * S(3 * r)];
        front(() => {
          for (let h of [p.A, p.B]) {
            let z = Math.sign(h[0]), pt = [34 * z, -158 - 41 * (1 - z * S(3 * r))];
            box(z * 69 - 63, -151, 125, 88, coral, 13, dark);
            oval(z * 69, -153, 62, 15, paper, dark);
            line2(h, pt, wood, 6);
            dot(...pt, 8, gold, ink2);
          }
        });
      }
      if (id === "sao") {
        p.B = [108, -237 + 6 * s];
        p.A = [35, -251 + 2 * s];
        F({ round: 99, mouth: 15 });
        front(() => {
          line2([4, -259], [159, -224 + 9 * s], wood, 13);
          for (let a2 = 1; a2 < 6; a2++) dot(a2 * 24, -260 + a2 * (5.5 + 1.4 * s), 3, dark);
          dot(...p.A, 10, ink2);
          dot(...p.B, 10, ink2);
        });
      }
      front(() => notes(121, -300, u));
      break;
    }
    case "khac":
    case "gom":
    case "len":
    case "giay": {
      p.lean = 4 + 2 * s;
      F({ down: 84, look: 48 });
      table(-92);
      if (id === "khac") {
        p.A = [-13, -184];
        p.B = ray([15, -189], -55 + 100 * t, 77);
        front(() => {
          poly([[7, -94], [2, -153], [46, -186], [106, -172], [129, -95]], steel, ink2);
          line2([-21, -201], [47, -154], ink2, 7);
          const h = add(p.B, -46, -30 - 62 * (1 - t));
          line2(p.B, h, wood, 9);
          tr(...h, -28, () => box(-25, -12, 50, 24, steel, 2, dark));
          if (t > 0.84) burst(36, -161, t * 0.64);
        });
      }
      if (id === "gom") {
        p.A = [-39, -138 - 31 * k];
        p.B = [42, -138 - 31 * k];
        front(() => {
          oval(0, -102, 83, 16, dark);
          path2([[-33, -104], [-80, -167, -18, -147 - 38 * k, -39, -169 - 37 * k], [39, -169 - 37 * k], [18, -147 - 38 * k, 80, -167, 33, -104]], ink2, 3, wood, true);
          oval(0, -169 - 37 * k, 39, 9, "#825334", ink2);
          oval(25 * s, -137, 6, 13, "#ffdaa5");
        });
      }
      if (id === "len") {
        p.A = [-60 + 15 * s, -143];
        p.B = [57 + 14 * c, -139];
        front(() => {
          box(-39, -144, 81, 52, purple, 9, dark);
          for (let j2 = 0; j2 < 5; j2++) line2([-33 + 16 * j2, -139], [-33 + 16 * j2, -98], "#c393d9", 4);
          line2(p.A, [24 + 19 * s, -194], wood, 6);
          line2(p.B, [-25 - 16 * c, -201], wood, 6);
          dot(129, -117, 23, purple, dark);
          rope([129, -107], [34, -109], 13, purple, 4);
        });
      }
      if (id === "giay") {
        p.A = [-68 + 56 * k, -117];
        p.B = [76 - 54 * k, -119 - 71 * G(0.38, 0.68, 0.84, 1)];
        front(() => {
          let z = E(0.1, 0.55);
          tr(0, p.B[1], -12 * k, () => {
            poly([[-74, -44], [89, -17 * z], [-71, 30], [38 * z - 79, -7]], paper, dark);
            line2([-43, -7], [90, -17 * z], blue, 3);
          });
        });
      }
      break;
    }
    case "anh":
    case "phim": {
      let photo = id === "anh", a2 = G(0.12, 0.39, 0.55, 0.85), x = photo ? 21 : 135 + 18 * s, y = photo ? -157 - 147 * a2 : -242;
      p.tilt = 5 * k;
      F({ wink: photo ? 92 * a2 : 0, look: 80 });
      hand([x - 47, y + 11], [x + 48, y + 7]);
      if (!photo) {
        p.profile = 0.8;
        p.turn = 0.62;
        p.farArm = 1;
        p.behind = [true, true];
        p.A = [x - 56, y + 31];
        p.aE = [9 + 8 * s, -150];
        p.bE = [92 + 15 * s, -237];
        back(() => {
          for (let z of [-1, 0, 1]) line2([x, y], [119 + 89 * z, -3], dark, 8);
        });
      }
      front(() => {
        box(x - 55, y - 37, 110, 74, dark, 10, ink2);
        box(x - 22, y - 46, 44, 20, dark);
        if (photo) {
          dot(x, y, 29, steel, ink2);
          dot(x, y, 22, blue, ink2);
          dot(x + 8, y - 4, 6, paper);
          let h = hit(0.5, 0.038);
          if (h) star(x + 47, y - 32, 51 * h, gold);
        } else {
          poly([[x + 44, y - 12], [x + 93, y - 35], [x + 93, y + 35], [x + 44, y + 12]], dark, ink2);
          dot(x - 31, y - 15, 5, coral);
          box(x - 21, y - 19, 55, 38, steel);
        }
        dot(...p.A, 9, ink2);
        dot(...p.B, 9, ink2);
      });
      break;
    }
    case "xem":
    case "nhac":
    case "mobile":
    case "mang": {
      let movie = id === "xem", music = id === "nhac", social = id === "mang";
      sit();
      back(() => bench());
      if (movie) {
        dx = -68;
        p.tilt = 3 * s;
        p.lean = -9 * hit(0.78, 0.12);
        F({ look: 97, open: 61 + 39 * hit(0.78, 0.16), mouth: 48 * hit(0.78, 0.15), round: 85 });
        p.B = pos([34, -125], [4, -222], hit(0.35, 0.23), 14);
        back(() => {
          box(154, -306, 178, 130, dark, 8, ink2);
          box(164, -295, 158, 106, "#90dfea");
          poly([[165, -190], [206, -245], [260, -192], [290, -226], [321, -191]], mint);
          dot(203 + 68 * u, -266, 18, gold);
          line2([238, -175], [238, -123], dark, 14);
          box(177, -134, 116, 15, dark);
        });
        front(() => {
          box(-71, -134, 95, 62, coral, 7, dark);
          for (let j2 = 0; j2 < 9; j2++) dot(-62 + j2 * 10, -138 + 3 * C(j2 * 2), 9, gold);
        });
      } else if (music) {
        p.tilt = 11 * S(2 * r);
        p.B = [94, -267];
        p.A = [-77, -163];
        F({ open: 0, arch: 80, smile: 89 });
        front(() => {
          let h = head();
          tr(...h, p.tilt, () => {
            arc(0, 0, 97, 180, 361, dark, 11);
            for (let a2 of [-1, 1]) box(a2 * 92 - 15, -17, 31, 68, purple, 11, dark);
          });
          notes(115, -289, u);
        });
      } else {
        p.tilt = social ? 6 : 11 * s;
        F({ look: 12, down: 79 });
        hand([-44, -143 + 8 * s], [47, -146 - (social ? 49 * k : 10 * s)]);
        front(() => tr(0, -157, social ? 0 : -11 * s, () => {
          box(-55, -34, 110, 68, dark, 9);
          box(-48, -26, 96, 52, blue);
          if (social) {
            box(-35, -37, 70, 88, dark, 7);
            box(-30, -29, 60, 74, paper);
            for (let j2 = 0; j2 < 3; j2++) box(-23, -24 + (j2 * 21 + 63 * (1 - u)) % 63, 45, 8, [mint, gold, coral][j2]);
          } else {
            dot(25 * s, -12 * t, 10, gold);
            line2([-42, 17], [40, 17], paper, 4);
          }
        }));
      }
      break;
    }
    case "trai":
    case "cau": {
      let camp = id === "trai";
      dx = -61;
      F({ look: 95, down: camp ? 75 : 25 });
      if (camp) {
        p.y = -61;
        p.aK = [-54, -12];
        p.L = [-118, -7];
        p.R = [87, -7];
        p.lean = 21;
        p.A = [56, -88];
        p.B = [135, -116 + 38 * C(3 * r)];
        back(() => {
          poly([[119, -3], [223, -234], [343, -3]], gold, ink2);
          poly([[168, -3], [223, -172], [279, -3]], mint, dark);
          line2([222, -219], [94, -8], wood, 4);
        });
        front(() => {
          line2([94, -66], [94, -3], dark, 7);
          let h = [101, -110 + 37 * C(3 * r)];
          line2(p.B, h, wood, 9);
          box(h[0] - 25, h[1] - 9, 46, 18, steel, 2, ink2);
        });
      } else {
        let v = G(0.33, 0.61, 0.76, 0.98);
        sit();
        back(() => {
          bench();
          oval(237, 0, 190, 25, aqua);
        });
        p.lean = 4 - 18 * v;
        p.B = [103 - 57 * v, -125 - 63 * v];
        p.A = [28 - 60 * v, -111 - 14 * v];
        let end = [300 - 115 * v, -187 - 145 * v], fish = [293 - 103 * v, -4 - 171 * v + 4 * S(7 * r)];
        front(() => {
          path2([p.A, [151, -278 - 115 * v, ...end]], wood, 7);
          line2(end, fish, dark, 2);
          dot(...fish, 7, coral, dark);
          if (v > 0.15) tr(...fish, 9 * s, () => {
            oval(0, 27, 18, 32, gold, dark);
            poly([[0, 55], [13, 79], [-17, 74]], coral, dark);
            dot(6, 12, 3, dark);
          });
        });
      }
      break;
    }
    case "tim":
    case "tieuhoa":
    case "chopmat":
    case "hatxi":
    case "ho":
    case "nac":
    case "mohoi":
    case "run":
    case "giatminh": {
      if (id === "tim") {
        const b2 = hit(0.19, 0.075) + 0.62 * hit(0.32, 0.08) + hit(0.69, 0.075) + 0.62 * hit(0.82, 0.08);
        p.breathe += 3 * b2;
        p.B = [40, -170];
        front(() => heart(7, -189, 17 + 9 * b2));
      }
      if (id === "tieuhoa") {
        p.A = [-27, -145];
        p.B = [24, -132];
        p.lean = 2 * s;
        front(() => {
          box(-29, -198, 57, 68, "#ffedce", 18, wood);
          path2([[1, -190], [14, -173, -23, -173, -13, -162], [4, -153, 22, -170, 15, -143], [-5, -143]], coral, 7);
          dot(9 * S(2.5 * r), -188 + 48 * u, 6, gold, dark);
        });
      }
      if (id === "chopmat") {
        p.blink = false;
        F({ open: [63, 30, 0, 24, 55, 71][f - 23] ?? 63, look: 49 * G(0.25, 0.32, 0.64, 0.77) });
      }
      if (id === "hatxi" || id === "ho") {
        const sneeze = id === "hatxi", b2 = sneeze ? hit(0.52, 0.13) : hit(0.35, 0.11) + 0.87 * hit(0.64, 0.13);
        p.lean = 22 * b2 - (sneeze ? 11 * hit(0.37, 0.26) : 0);
        p.y += 18 * b2;
        p.tilt = 11 * b2;
        p.B = pos([78, -114], add(head(), -20, 60), K);
        p.bE = add(p.B, 72, 0);
        F({ mouth: 70 * b2 + 11, round: 100, open: 65 * (1 - b2), tilt: 55, smile: -27 });
        front(() => {
          if (b2 > 0.5) marks(...head(), b2);
        });
      }
      if (id === "nac") {
        let b2 = hit(0.29, 0.055) + hit(0.72, 0.06);
        p.y -= 18 * b2;
        p.tilt = -8 * b2;
        F({ mouth: 90 * b2, open: 58 + 41 * b2, round: 98 });
        front(() => marks(...head(), b2));
      }
      if (id === "mohoi") {
        let a2 = G(0.43, 0.61, 0.7, 0.91);
        p.B = pos([84, -110], [73 - 41 * hit(0.71, 0.15), -367], a2, 22);
        F({ smile: -49, open: 37, brow: 42 });
        front(() => {
          let z = G(0.07, 0.24, 0.57, 0.72);
          if (z) oval(66, -341 + 70 * u, 8 * z, 14 * z, aqua, blue, 2);
        });
      }
      if (id === "run") {
        p.x = 4 * S(13 * r);
        p.breathe += 6 + 3 * C(11 * r);
        p.tilt = 3 * S(12 * r);
        hand([42 + p.x, -189], [-42 + p.x, -171]);
        F({ mouth: 34 + 11 * S(14 * r), smile: -61, teeth: 99, tilt: -65 });
        back(() => {
          for (let z of [-1, 1]) star(133 * z, -280 + 43 * s, 21, aqua);
        });
      }
      if (id === "giatminh") {
        let a2 = G(0.17, 0.25, 0.47, 0.98), b2 = hit(0.28, 0.14);
        p.x = -15 * a2;
        p.lean = -9 * a2;
        p.y -= 45 * b2;
        p.L[1] -= 52 * b2;
        p.R[1] -= 54 * b2;
        arms(0.68 * a2);
        F({ open: 61 + 39 * G(0.13, 0.19, 0.54, 0.77), brow: 89 * a2, round: 95, mouth: 85 * a2, smile: -14 });
        front(() => marks(...head(), a2));
        scale = 0.91;
      }
      break;
    }
    default:
      throw Error("Chưa định nghĩa " + id);
  }
  blink(p, Math.floor(0.73 * n));
  blink(q, Math.floor(0.38 * n));
  if (opt.face) F(opt.face);
  if (id === "kinh") p.bE = [136, -178 - 39 * K];
  // The optional head director runs after choreography, before any layers are painted.
  // This keeps the original draw order for hands in front of the face and for props.
  if (opt.directHead) {
    const timing = { id, frame: f, frames: n, flip: !!opt.flip, pair: !solo };
    opt.directHead(p, timing, false);
    if (!solo) opt.directHead(q, timing, true);
  }
  const a = solve(p), b = solo ? null : solve(q);
  if (scale < 0.1) throw Error("Tỉ lệ sai");
  const flip = opt.flip ? -1 : 1, zoom = (opt.zoom || 1) * scale;
  const project = (pt) => [400 + (dx + pt[0]) * zoom * flip, 508 + (dy + pt[1]) * zoom];
  if (g) {
    g.save();
    g.lineCap = "round";
    g.lineJoin = "round";
    g.translate(400, 508);
    g.scale(flip * zoom, zoom);
    g.translate(dx, dy);
    const show = opt.props !== false;
    if (shadow && show) {
      for (const v of solo ? [p] : [p, q]) oval(v.x, 0, 98, 12, "#27485522");
    }
    if (show) for (const fn of bg) fn();
    if (!hide) person(D, p, a);
    if (!solo && !hideB) person(D, q, b);
    if (show) for (const fn of fg) fn();
    if (opt.debug) {
      bones(D, a, p);
      if (b) bones(D, b, q);
    }
    g.restore();
  }
  function data(v, z) {
    let o = {};
    for (const point of ["H", "neck", "hip", "a", "aE", "A", "b", "bE", "B", "l", "aK", "L", "r", "bK", "R"]) o[point] = project(z[point]).map((v2) => Math.round(v2 * 100) / 100);
    const depth = v.farArm == null ? {} : { farArm: v.farArm ? "B" : "A" };
    return { character: v.i, points: o, face: { ...v.f, turn: v.turn, ...(v.headYaw == null ? {} : { yaw: v.headYaw * flip }) }, roll: v.tilt + v.lean * (v.follow ?? 0.58), ...depth };
  }
  return { id, frame: f, fps: 30, actor: data(p, a), partner: b ? data(q, b) : null };
}

// san-khau.mjs
var fps2 = 30;
function paintStage(g, theme, u = 0) {
  const { box, line: line2, oval, dot, path: path2, poly } = pencil(g);
  if (theme === "clear") return;
  if (theme === "white") {
    box(-8, -8, 816, 596, "white", 0);
    return;
  }
  if (theme === "out") {
    let sky = g.createLinearGradient(0, 0, 0, 500);
    sky.addColorStop(0, "#8ad6e5");
    sky.addColorStop(1, "#fff6d5");
    box(-20, -20, 840, 630, sky, 0);
    dot(642, 122, 67, "#fff6bc");
    for (let i = 0; i < 3; i++) {
      let x = 104 + 250 * i + 11 * Math.sin(u * 2 * pi + i), y = 90 + 41 * (i % 2);
      box(x - 52, y, 117, 16, "#fffbea", 8);
      oval(x, y, 32, 18, "#fffbea");
      oval(x - 21, y + 2, 22, 12, "#fffbea");
    }
    path2([[-6, 353], [150, 172, 324, 317], [510, 372, 610, 262], [689, 185, 821, 217], [819, 512], [-8, 453]], null, 0, "#8bcbc3", true);
    path2([[-7, 318], [175, 300, 440, 405], [682, 296, 824, 330], [822, 513], [-8, 524]], null, 0, "#69b592", true);
    for (let z of [-1, 1]) for (let j = 0; j < 8; j++) oval(400 + z * (300 + 18 * j), 442, 63, 54 + 30 * Math.sin(j * 8), "#368a75");
    oval(400, 600, 810, 175, "#cacd80");
    oval(400, 621, 740, 174, "#f2d59e");
    for (let j = 0; j < 29; j++) {
      const x = j * 139 % 800, y = 472 + j * 37 % 113;
      line2([x, y], [x + 14, y], "#d3aa6c60", 3);
    }
    return;
  }
  const grad = g.createLinearGradient(0, 0, 710, 480);
  grad.addColorStop(0, "#f6f6eb");
  grad.addColorStop(0.68, "#edf5ed");
  grad.addColorStop(1, "#dcece6");
  box(-10, -10, 820, 600, grad, 0);
  for (let x = 0; x <= 800; x += 32) for (let y = 0; y < 570; y += 32) dot(x, y, 1.1, "#54766732");
  line2([-5, 509], [805, 509], "#6d978636", 1.5);
  for (let i = 0; i < 31; i++) line2([i * 27, 510], [i * 27, i % 5 ? 514 : 518], "#527a6844", 1);
}
function render(canvas, choice, f, options = {}) {
  const { width: w, height: h } = canvas;
  const g = canvas.getContext("2d");
  g.save();
  g.clearRect(0, 0, w, h);
  g.imageSmoothingQuality = "high";
  g.scale(w / 800, h / 580);
  paintStage(g, options.theme || "grid", f / byId[choice.id].frames);
  const result = drawFrame(g, choice.id, choice.i, f, { partner: choice.j, flip: choice.flip, props: choice.props, debug: options.debug, face: options.face, directHead: options.directHead });
  g.restore();
  return result;
}
var packet = (entry) => ({ id: entry.id, i: entry.i, j: entry.j, flip: !!entry.flip, props: entry.props !== false });
function motionData(entries) {
  return { version: 1, fps: fps2, width: 800, height: 580, origin: "top-left", clips: entries.map((a) => {
    const act = byId[a.id];
    return { ...packet(a), name: act.name, beat: act.beat, frames: Array.from({ length: act.frames }, (_, f) => drawFrame(null, a.id, a.i, f, { partner: a.j, flip: a.flip, props: a.props })) };
  }) };
}

// cli.mjs
async function runCommand() {
  const { values: v } = parseArgs({ options: { id: { type: "string" }, actor: { type: "string", default: "0" }, partner: { type: "string" }, list: { type: "boolean" }, out: { type: "string" }, mp4: { type: "boolean" }, sequence: { type: "string" }, theme: { type: "string" }, flip: { type: "boolean" }, frame: { type: "string" }, json: { type: "boolean" } } });
  if (v.list) {
    console.log(actions.map((a) => [a.id, a.name, a.frames, groups[a.group]].join("	")).join("\n"));
    process.exit(0);
  }
  const aindex = Number(v.actor);
  const parts = v.sequence ? JSON.parse(fs.readFileSync(v.sequence, "utf8")) : [{ id: v.id || "di", i: aindex, j: v.partner != null ? Number(v.partner) : (aindex + 1) % 6, flip: v.flip }];
  if (!Array.isArray(parts) || !parts.length) throw Error("Chuỗi trống");
  for (let el of parts) {
    if (!Object.hasOwn(byId, el.id) || !Number.isInteger(el.i) || !cast[el.i]) throw Error("Kiểm tra id và i của từng cảnh.");
    if (el.j == null) el.j = (el.i + 1) % 6;
    if (!Number.isInteger(el.j) || !cast[el.j] || el.i === el.j && byId[el.id].pair) throw Error("Chọn bạn diễn khác vai chính.");
  }
  const out = path.resolve(v.out || "dong-tac-" + Date.now());
  if (fs.existsSync(out) && fs.readdirSync(out).length) throw Error("Chọn --out là thư mục mới hoặc trống.");
  const single = v.frame != null;
  if (single && (parts.length !== 1 || !Number.isInteger(+v.frame) || +v.frame < 0 || +v.frame >= byId[parts[0].id].frames || v.mp4 || v.json)) throw Error("Dùng --frame với một động tác trong đúng khoảng khung, chỉ xuất PNG.");
  if (v.json) {
    fs.mkdirSync(out, { recursive: true });
    fs.writeFileSync(path.join(out, "khop.json"), JSON.stringify(motionData(parts)), { flag: "wx" });
    console.log(out);
    process.exit(0);
  }
  const { createCanvas, loadImage } = createRequire(import.meta.url)("@napi-rs/canvas");
  const base = fileURLToPath(new URL(".", import.meta.url));
  await prepare(cast.map((a) => {
    const file = a.file + ".png";
    const found = [base, path.join(base, "Dan-nguoi-que"), process.cwd(), path.join(process.cwd(), "Dan-nguoi-que")].map((d) => path.join(d, file)).find((f) => fs.existsSync(f));
    if (!found) throw Error("Thiếu ảnh " + file);
    return found;
  }), loadImage, createCanvas);
  let count = 0, encoder, done;
  const theme = v.theme || (v.mp4 ? "grid" : "clear");
  if (!["white", "out", "grid", "clear"].includes(theme) || v.mp4 && theme === "clear") throw Error("Chọn grid, out, white hoặc clear. MP4 cần nền đục.");
  const ff = process.env.FFMPEG || "ffmpeg";
  if (v.mp4 && spawnSync(ff, ["-version"], { stdio: "ignore", windowsHide: true }).status !== 0) throw Error("Thiếu FFmpeg. Bỏ --mp4 để xuất chuỗi PNG.");
  fs.mkdirSync(out, { recursive: true });
  const w = 1200, h = 870, canvas = createCanvas(w, h);
  if (v.mp4) {
    encoder = spawn(ff, ["-hide_banner", "-loglevel", "error", "-n", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", w + "x" + h, "-r", "30", "-i", "pipe:0", "-an", "-c:v", "libx264", "-threads", "4", "-preset", "fast", "-crf", "16", "-pix_fmt", "yuv420p", "-movflags", "+faststart", path.join(out, "chuyen-dong.mp4")], { stdio: ["pipe", "ignore", "inherit"], windowsHide: true });
    done = once(encoder, "close");
    encoder.stdin.on("error", (e) => console.error(e.message));
  }
  for (const el of parts) for (let f = single ? +v.frame : 0; f < (single ? +v.frame + 1 : byId[el.id].frames); f++) {
    render(canvas, el, f, { theme });
    if (v.mp4) {
      let d = canvas.getContext("2d").getImageData(0, 0, w, h).data;
      if (!encoder.stdin.write(Buffer.from(d.buffer, d.byteOffset, d.byteLength))) await once(encoder.stdin, "drain");
    } else fs.writeFileSync(path.join(out, "f" + String(single ? f : count).padStart(5, "0") + ".png"), canvas.toBuffer("image/png"), { flag: "wx" });
    count++;
  }
  if (v.mp4) {
    encoder.stdin.end();
    if ((await done)[0] !== 0) throw Error("Xuất video thất bại.");
  }
  console.log(count + " khung / 30 fps • " + out);
}
if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) await runCommand();
export {
  C,
  S,
  actions,
  add,
  aqua,
  bell,
  blue,
  body,
  bones,
  byId,
  cast,
  clamp2 as clamp,
  config,
  coral,
  dark,
  drawFrame,
  drawHead,
  ease,
  gold,
  groups,
  ink2 as ink,
  joints,
  leaf,
  mint,
  mix,
  motionData,
  packet,
  paintStage,
  paper,
  pencil,
  person,
  pi,
  pos,
  prepare,
  pulse,
  purple,
  rad,
  ray,
  render,
  smooth,
  solve,
  steel,
  swingArms,
  tau,
  wood
};
