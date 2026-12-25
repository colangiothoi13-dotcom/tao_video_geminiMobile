import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { once } from "node:events";
import {
  prepare, cast, body, solve, person, pencil, swingArms,
  pos, add, ease, smooth, pulse, bell, mix, C, S, pi, tau,
} from "../hanh-dong-v3.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const require = createRequire(path.join(ROOT, "package.json"));
const { createCanvas, loadImage } = require("@napi-rs/canvas");
const FFMPEG = path.join(ROOT, ".tools", "ffbin", "node_modules", "@ffmpeg-installer", "win32-x64", "ffmpeg.exe");

await prepare(
  cast.map((a) => path.join(ROOT, "Dan-nguoi-que", a.file + ".png")),
  loadImage,
  createCanvas
);

const TIMINGS = JSON.parse(fs.readFileSync(path.join(__dirname, "timings.json"), "utf8"));
const OUT_CLIPS = path.join(__dirname, "hf-project", "assets", "clips");
fs.mkdirSync(OUT_CLIPS, { recursive: true });

const W = 1080;
const H = 1920;

function drawActor(D, p, stageX, stageY, scale = 1.24, flipX = false, shadow = true) {
  const { g, oval } = D;
  if (shadow) oval(stageX, stageY + 6, 58 * scale, 10 * scale, "rgba(15, 23, 42, 0.20)");
  g.save();
  g.translate(stageX, stageY);
  g.scale(flipX ? -scale : scale, scale);
  const j = solve(p);
  person(D, p, j);
  g.restore();
  return j;
}

function drawVectorCheck(D, x, y, r = 18, col = "#16a34a", w = 7) {
  D.path([[x - r, y + 2], [x - r * 0.25, y + r * 0.78], [x + r * 1.05, y - r * 0.78]], col, w);
}

function drawVectorX(D, x, y, r = 20, col = "#dc2626", w = 8) {
  D.line([x - r, y - r], [x + r, y + r], col, w);
  D.line([x + r, y - r], [x - r, y + r], col, w);
}

function drawVectorHeart(D, x, y, s = 1, col = "#f43f5e") {
  const { g } = D;
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = col; g.strokeStyle = "#881337"; g.lineWidth = 4.5;
  g.beginPath();
  g.moveTo(0, 26); g.bezierCurveTo(-40, 2, -46, -28, -20, -34);
  g.bezierCurveTo(-6, -38, 0, -24, 0, -18); g.bezierCurveTo(0, -24, 6, -38, 20, -34);
  g.bezierCurveTo(46, -28, 40, 2, 0, 26); g.closePath(); g.fill(); g.stroke(); g.restore();
}

function drawOutlinedQ(D, x, y, size = 128) {
  const { g } = D;
  g.save();
  g.font = `800 ${size}px "Segoe UI", sans-serif`;
  g.textAlign = "center"; g.textBaseline = "middle";
  g.lineWidth = Math.max(8, size * 0.14); g.strokeStyle = "#181512"; g.strokeText("?", x, y);
  g.fillStyle = "#ffde4d"; g.fillText("?", x, y); g.restore();
}

function drawCafeTable(D, tx = 540, ty = 1175, w = 620) {
  const { box } = D;
  box(tx - w * 0.40, ty + 28, 34, 250, "#6b4226", 6, "#2c1a0e", 6);
  box(tx + w * 0.40 - 34, ty + 28, 34, 250, "#6b4226", 6, "#2c1a0e", 6);
  box(tx - w * 0.5, ty - 24, w, 58, "#b07d52", 10, "#3b2314", 7);
}

function drawMilkTea(D, x, y, s = 1) {
  const { tr, box, dot, path: pth } = D;
  tr(x, y, 0, () => {
    D.line([8, -42], [18, -96], "#f59e0b", 12); // straw
    pth([[-34, -46], [34, -46], [26, 48], [-26, 48]], "#451a03", 5, "#fde68a", true);
    pth([[-38, -56], [38, -56], [38, -40], [-38, -40]], "#451a03", 4.5, "#ffffff", true);
    for (let i = 0; i < 4; i++) dot(-14 + i * 10, 34 - (i % 2) * 6, 5.5, "#1e1b18");
  }, s);
}

function drawGiftBox(D, x, y, s = 1) {
  const { tr, box, oval } = D;
  tr(x, y, 0, () => {
    box(-54, -48, 108, 96, "#fbbf24", 10, "#78350f", 6);
    box(-12, -48, 24, 96, "#dc2626", 2);
    box(-54, -10, 108, 20, "#dc2626", 2);
    oval(-16, -58, 20, 12, "#ef4444", "#7f1d1d", 4);
    oval(16, -58, 20, 12, "#ef4444", "#7f1d1d", 4);
  }, s);
}

function drawRedPen(D, x, y, s = 1, rot = -0.18) {
  const { tr, box, path: pth } = D;
  tr(x, y, rot, () => {
    box(-74, -12, 126, 24, "#dc2626", 6, "#450a0a", 4.5);
    box(-52, -12, 18, 24, "#facc15", 2);
    pth([[52, -12], [86, 0], [52, 12]], "#450a0a", 4.5, "#fef3c7", true);
  }, s);
}

function drawShot(sid, D, t, dur) {
  const { g, box, dot, oval, line, path: pth, label, tr } = D;
  const u = t;

  if (sid === "sh01_milktea_reject_ots") {
    const na = body(2, u * 1.2);
    na.A = [-42, -145]; na.B = [42, -145];
    na.f = { open: 62, arch: -24, smile: -28, look: -48 };
    drawActor(D, na, 695, 1345, 1.48, true, true);
    drawCafeTable(D, 560, 1175, 580);
    const cupX = mix(330, 520, ease(Math.min(1, t / 1.4)));
    drawMilkTea(D, cupX, 1098, 1.05);
    drawVectorX(D, cupX, 1015, 36, "#dc2626", 11);
    // Tếu foreground-left OTS shoulder
    g.save();
    g.fillStyle = "#f8fafc"; g.strokeStyle = "#181512"; g.lineWidth = 10;
    g.beginPath(); g.moveTo(-60, 2000); g.quadraticCurveTo(-20, 1360, 205, 1350); g.quadraticCurveTo(360, 1360, 340, 2000); g.closePath(); g.fill(); g.stroke();
    dot(155, 1245, 152, "#f5d0a9", "#181512", 10);
    pth([[135, 1094], [122, 1052]], "#181512", 8); pth([[158, 1090], [160, 1044]], "#181512", 8); pth([[182, 1096], [202, 1056]], "#181512", 8);
    g.restore();
    return;
  }

  if (sid === "sh02_redpen_flip_cu") {
    drawRedPen(D, 540, 1070, 2.25, -0.06);
    drawVectorHeart(D, 795, 825, 1.25 + 0.12 * S(t * 7));
    box(365, 692, 350, 86, "#991b1b", 43, "#fef08a", 6);
    label("BÚT ĐỎ!", 540, 735, 48, "#ffffff");
    return;
  }

  if (sid === "sh03_cafe_question_ws") {
    drawMilkTea(D, 285, 1090, 1.12);
    drawVectorX(D, 285, 920, 34, "#dc2626", 10);
    drawRedPen(D, 795, 1095, 1.35, -0.15);
    drawVectorCheck(D, 795, 920, 32, "#16a34a", 10);
    drawCafeTable(D, 540, 1175, 760);
    drawOutlinedQ(D, 540, 790, 148);
    return;
  }

  if (sid === "sh04_last_week_gifts") {
    const teu = body(0, u * 1.1);
    teu.B = [66, -145]; teu.f = { open: 68, arch: 28, smile: 62, look: 35 };
    drawActor(D, teu, 190, 1365, 1.36, false, true);
    const na = body(2, u * 1.2);
    na.A = [-62, -185]; na.B = [54, -135]; na.f = { open: 72, arch: -24, smile: -28, look: -40 };
    drawActor(D, na, 860 + smooth(t, 1.0, 2.0) * 32, 1365, 1.36, true, true);
    drawCafeTable(D, 535, 1175, 520);
    drawGiftBox(D, 455, 1102, 0.85);
    drawMilkTea(D, 615, 1098, 0.86);
    return;
  }

  if (sid === "sh05_clean_table_ask") {
    const teu = body(0, u * 1.2);
    teu.A = [-24, -155]; teu.B = [24, -155]; teu.lean = 8;
    teu.f = { open: 68, arch: 28, smile: 62, look: 40 };
    drawActor(D, teu, 205, 1365, 1.38, false, true);
    const na = body(2, u * 1.1);
    na.f = { open: 64, arch: 18, smile: 32, look: -35 };
    drawActor(D, na, 855, 1365, 1.38, true, true);
    drawCafeTable(D, 535, 1175, 510);
    drawRedPen(D, 650, 1138, 0.72, -0.05);
    return;
  }

  if (sid === "sh06_pen_request_cu") {
    drawRedPen(D, 615, 1065, 1.85, -0.08);
    // Pointing hand from left gesturing politely toward the red pen
    const px = mix(240, 415, ease(Math.min(1, t / 0.9)));
    box(px - 220, 1030, 220, 46, "#f5d0a9", 23, "#181512", 7);
    box(330, 695, 420, 86, "#1e293b", 43, "#fef08a", 6);
    label("MƯỢN BÚT?", 540, 738, 46, "#fef08a");
    return;
  }

  if (sid === "sh07_redpen_handoff_ecu") {
    const px = mix(720, 390, ease(Math.min(1, t / 1.4)));
    drawRedPen(D, px, 1065, 2.05, -0.06);
    drawVectorHeart(D, 540, 820, 1.1 + 0.15 * S(t * 7));
    return;
  }

  if (sid === "sh08_warm_chat_ms") {
    const teu = body(0, u * 1.3);
    teu.B = [66, -155]; teu.f = { open: 66, arch: 48, smile: 86, teeth: 42, look: 25 };
    drawActor(D, teu, 255, 1365, 1.38, false, true);
    const na = body(2, u * 1.4);
    na.f = { open: 66, arch: 50, smile: 90, teeth: 48, mouth: 24, look: -25 };
    drawActor(D, na, 805, 1365, 1.38, true, true);
    drawCafeTable(D, 535, 1175, 520);
    // Cute vector chat bubbles floating cleanly between them!
    oval(435, 810, 62, 36, "#ffffff", "#16a34a", 5);
    oval(645, 765, 68, 38, "#fef3c7", "#d97706", 5);
    drawVectorHeart(D, 540, 705, 0.85);
    return;
  }

  if (sid === "sh09_ben_franklin_cu") {
    // Framed portrait mounted directly on sage café wall with glasses & side hair!
    box(335, 510, 410, 470, "#fef3c7", 14, "#78350f", 14);
    oval(452, 705, 34, 52, "#64748b", "#334155", 5);
    oval(628, 705, 34, 52, "#64748b", "#334155", 5);
    dot(540, 695, 86, "#fde68a", "#78350f", 6);
    oval(506, 688, 26, 20, "#ffffff", "#1e293b", 5);
    oval(574, 688, 26, 20, "#ffffff", "#1e293b", 5);
    line([532, 688], [548, 688], "#1e293b", 5);
    pth([[515, 742], [540, 756], [565, 742]], "#78350f", 5);
    box(445, 795, 190, 140, "#475569", 36, "#1e293b", 6);
    box(290, 1018, 500, 76, "#1e293b", 38, "#fef08a", 5);
    label("BEN FRANKLIN", 540, 1056, 44, "#fef08a");
    box(335, 1106, 410, 56, "#15803d", 28, "#dcfce7", 4);
    label("HIỆU ỨNG TÂM LÝ", 540, 1134, 30, "#ffffff");
    return;
  }

  if (sid === "sh10_gift_debt_visual") {
    drawGiftBox(D, 365, 1050, 1.45);
    pth([[495, 1050], [590, 1050]], "#991b1b", 12);
    pth([[562, 1024], [596, 1050], [562, 1076]], "#991b1b", 12);
    pth([[640, 910], [820, 910], [820, 1070], [730, 1165], [640, 1070]], "#7f1d1d", 8, "#dc2626", true);
    label("ĐỀ PHÒNG", 730, 1030, 30, "#ffffff");
    box(225, 678, 630, 84, "#991b1b", 42, "#fee2e2", 6);
    label("NHẬN QUÀ DỄ MẮC NỢ", 540, 720, 40, "#ffffff");
    return;
  }

  if (sid === "sh11_small_favor_flip") {
    drawRedPen(D, 365, 1065, 1.75, -0.14);
    drawVectorHeart(D, 725, 1055, 2.0 + 0.15 * S(t * 7));
    box(280, 678, 520, 84, "#15803d", 42, "#dcfce7", 6);
    label("GIÚP VIỆC NHỎ", 540, 720, 42, "#ffffff");
    return;
  }

  if (sid === "sh12_brain_likes_cu") {
    const na = body(2, u * 1.1);
    na.tilt = pulse(t, 0.4, 0.8, 1.2, 1.6) * 8;
    na.f = { open: 64, arch: 50, smile: 90, teeth: 46, look: 10 };
    drawActor(D, na, 540, 1525, 2.22, false, true);
    drawVectorHeart(D, 795, 760, 1.25);
    return;
  }

  if (sid === "sh13_skip_big_gift") {
    drawGiftBox(D, 540, 1045, 1.75);
    drawVectorX(D, 540, 1045, 155, "#dc2626", 20);
    box(225, 653, 630, 84, "#991b1b", 42, "#fee2e2", 6);
    label("ĐỪNG TẶNG QUÀ LỚN!", 540, 695, 42, "#ffffff");
    return;
  }

  if (sid === "sh14_ten_sec_pen_ecu") {
    drawRedPen(D, 540, 1075, 2.15, -0.08);
    box(385, 680, 310, 82, "#16a34a", 41, "#14532d", 6);
    drawVectorCheck(D, 445, 721, 18, "#ffffff", 7);
    label("10 GIÂY!", 575, 721, 38, "#ffffff");
    return;
  }

  if (sid === "sh15_return_pen_smirk") {
    const teu = body(0, u * 1.2);
    teu.B = [72, -162]; teu.f = { open: 64, arch: 48, smile: 86, skew: 26, look: 35 };
    drawActor(D, teu, 225, 1365, 1.38, false, true);
    const na = body(2, u * 1.3);
    na.A = [-66, -135]; na.B = [66, -135]; na.aE = [-98, -165]; na.bE = [98, -165];
    na.f = { open: 60, arch: 50, smile: 86, skew: 38, look: -25 };
    drawActor(D, na, 835, 1365, 1.38, true, true);
    drawCafeTable(D, 535, 1175, 520);
    drawRedPen(D, mix(410, 650, ease(Math.min(1, t / 1.8))), 1138, 0.85, -0.04);
    return;
  }

  if (sid === "sh16_cafe_duo_end") {
    const na = body(2, u * 1.2);
    na.A = [-64, -135]; na.B = [64, -135]; na.f = { open: 62, arch: 48, smile: 86, teeth: 34, look: -25 };
    drawActor(D, na, 785, 1345, 1.24, true, true);
    const teu = body(0, u * 1.3);
    const tw = smooth(t, 0.2, 0.75);
    teu.A = [-56, -124];
    teu.B = tw > 0.02 ? pos([56, -124], [94 + 12 * S(t * 8), -248], tw, 10) : [56, -124];
    if (tw > 0.02) teu.bE = pos([86, -165], [90, -184], tw);
    teu.f = { open: 66, arch: 50, smile: 88, teeth: 48, mouth: 22, look: 16 };
    drawActor(D, teu, 315, 1465, 1.62, false, true);
    return;
  }
}

async function encodeShot(sc) {
  const sid = sc.id;
  const totalFrames = Math.max(1, Math.ceil(sc.duration * 30));
  const outWebm = path.join(OUT_CLIPS, `${sid}.webm`);
  const canvas = createCanvas(W, H);
  const g = canvas.getContext("2d");
  const D = pencil(g);
  const enc = spawn(
    FFMPEG,
    ["-y","-hide_banner","-loglevel","error","-f","rawvideo","-pix_fmt","rgba","-s",`${W}x${H}`,"-r","30","-i","pipe:0","-c:v","libvpx-vp9","-pix_fmt","yuva420p","-b:v","0","-crf","27","-deadline","realtime","-cpu-used","6","-auto-alt-ref","0","-an",outWebm],
    { stdio: ["pipe","ignore","inherit"], windowsHide: true }
  );
  const done = once(enc, "close");
  for (let f = 0; f < totalFrames; f++) {
    g.clearRect(0, 0, W, H);
    g.lineCap = "round"; g.lineJoin = "round";
    drawShot(sid, D, f / 30, sc.duration);
    const raw = g.getImageData(0, 0, W, H).data;
    if (!enc.stdin.write(Buffer.from(raw.buffer, raw.byteOffset, raw.byteLength))) await once(enc.stdin, "drain");
  }
  enc.stdin.end();
  const [code] = await done;
  if (code !== 0) throw new Error(`FFmpeg failed for ${sid}`);
  console.log(`Rendered ${sid}.webm (${totalFrames}f / ${sc.duration.toFixed(2)}s, ${Math.round(fs.statSync(outWebm).size / 1024)} KB)`);
}

const onlyArgs = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (onlyArgs.length && !onlyArgs.includes(sc.id)) continue;
  await encodeShot(sc);
}
console.log("ALL EP05 CINEMA V2 CLIPS RENDERED!");
