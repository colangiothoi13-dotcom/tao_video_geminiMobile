import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { once } from "node:events";
import {
  prepare, cast, body, solve, person, pencil,
  pos, ease, smooth, pulse, mix, C, S, pi, tau,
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

function drawOutlinedQ(D, x, y, size = 128) {
  const { g } = D;
  g.save();
  g.font = `800 ${size}px "Segoe UI", sans-serif`;
  g.textAlign = "center"; g.textBaseline = "middle";
  g.lineWidth = Math.max(8, size * 0.14); g.strokeStyle = "#181512"; g.strokeText("?", x, y);
  g.fillStyle = "#ffde4d"; g.fillText("?", x, y); g.restore();
}

function drawTeaCounter(D, tx = 540, ty = 1175, w = 680) {
  const { box } = D;
  box(tx - w * 0.42, ty + 28, 36, 255, "#6b4226", 6, "#2c1a0e", 6);
  box(tx + w * 0.42 - 36, ty + 28, 36, 255, "#6b4226", 6, "#2c1a0e", 6);
  box(tx - w * 0.5, ty - 24, w, 58, "#b07d52", 10, "#3b2314", 7);
}

function drawGlassCup(D, x, y, s = 1, thick = true, cracked = false, liquid = 0.78, spoon = false, steam = 0) {
  const { tr, box, oval, path: pth, line } = D;
  tr(x, y, 0, () => {
    const w = thick ? 72 : 56;
    const h = 118;
    const wall = thick ? 14 : 4;
    // Glass body
    box(-w, -h, w * 2, h, "rgba(224,242,254,0.62)", 10, "#0c4a6e", wall);
    // Amber hot tea inside
    if (liquid > 0.05) {
      const lh = Math.round((h - 18) * liquid);
      box(-w + wall / 2, -lh - 4, (w - wall / 2) * 2, lh, "rgba(245,158,11,0.82)", 4);
    }
    // Metal spoon resting inside!
    if (spoon) {
      line([28, -h - 68], [-22, -16], "#cbd5e1", 12);
      oval(-22, -16, 16, 10, "#e2e8f0", "#475569", 3);
    }
    // Zigzag crack on thick glass
    if (cracked) {
      pth([[-8, -h + 8], [16, -h + 38], [-14, -h + 68], [14, -22]], "#0f172a", 6);
      pth([[16, -h + 38], [46, -h + 52]], "#0f172a", 4.5);
    }
    // Rising steam curls
    if (steam > 0.02) {
      for (let i = -1; i <= 1; i++) {
        const sy = -h - 24 - ((steam * 70 + (i + 1) * 22) % 65);
        pth([[i * 24, sy], [i * 24 - 10, sy - 18], [i * 24 + 8, sy - 34]], "rgba(255,255,255,0.8)", 5);
      }
    }
  }, s);
}

function drawRedKettle(D, x, y, s = 1, rot = 0.45, pouring = false) {
  const { tr, box, dot, path: pth } = D;
  tr(x, y, rot, () => {
    box(-74, -56, 148, 112, "#dc2626", 32, "#450a0a", 7);
    pth([[68, -10], [134, -46], [134, -22], [72, 22]], "#450a0a", 6, "#ef4444", true);
    pth([[-68, -28], [-108, -28], [-108, 28], [-68, 28]], "#1e293b", 12);
    dot(0, -64, 16, "#1e293b");
    if (pouring) {
      D.line([134, -34], [190, 120], "rgba(251,191,36,0.9)", 16);
    }
  }, s);
}

function drawShot(sid, D, t, dur) {
  const { g, box, dot, oval, line, path: pth, label, tr } = D;
  const u = t;

  if (sid === "sh01_kettle_crack_ecu") {
    drawGlassCup(D, 540, 1220, 1.85, true, t >= 1.15, Math.min(0.8, 0.2 + t * 0.45), false, t);
    drawRedKettle(D, 325, 760, 1.35, 0.42, t < 1.8);
    if (t >= 1.15) label("RẮC!", 765, 920, 62, "#dc2626");
    return;
  }

  if (sid === "sh02_thin_intact_ms") {
    drawTeaCounter(D, 540, 1185, 680);
    drawGlassCup(D, 360, 1160, 1.18, true, true, 0.55, false, t);
    drawGlassCup(D, 720, 1160, 1.18, false, false, 0.85, false, t);
    if (t > 0.65) {
      const k = ease(Math.min(1, (t - 0.65) / 0.28));
      tr(540, 780, 0, () => drawOutlinedQ(D, 0, 0, 146), k);
    }
    return;
  }

  if (sid === "sh03_chutu_picks_thick") {
    const chuTu = body(4, u * 1.2);
    chuTu.B = [82, -210]; chuTu.f = { open: 66, arch: 44, smile: 80, teeth: 32 };
    drawActor(D, chuTu, 455, 1390, 1.54, false, true);
    drawGlassCup(D, 625, 1085, 0.92, true, false, 0, false, 0);
    return;
  }

  if (sid === "sh04_cosau_suspect_ots") {
    const coSau = body(5, u * 1.1);
    coSau.A = [-66, -135]; coSau.B = [66, -135]; coSau.aE = [-98, -165]; coSau.bE = [98, -165];
    coSau.f = { open: 58, arch: 28, smile: 32, skew: 38, look: -42 };
    drawActor(D, coSau, 540, 1525, 2.22, false, true);
    return;
  }

  if (sid === "sh05_boil_steam_ecu") {
    drawRedKettle(D, 540, 1080, 1.95, 0, false);
    for (let i = -1; i <= 1; i++) {
      const sy = 900 - ((t * 140 + (i + 1) * 40) % 140);
      pth([[540 + i * 70, sy], [520 + i * 70, sy - 40], [560 + i * 70, sy - 75]], "rgba(255,255,255,0.85)", 10);
    }
    label("100°C!", 540, 560, 62, "#dc2626");
    return;
  }

  if (sid === "sh06_pour_both_ms") {
    const chuTu = body(4, u * 1.1);
    chuTu.f = { open: 64, smile: 62, look: 25 };
    drawActor(D, chuTu, 175, 1365, 1.32, false, true);
    drawTeaCounter(D, 625, 1185, 620);
    drawGlassCup(D, 495, 1160, 1.0, true, false, Math.min(0.85, t * 0.45), false, t);
    drawGlassCup(D, 765, 1160, 1.0, false, false, Math.min(0.85, Math.max(0, t - 1.2) * 0.6), false, t);
    drawRedKettle(D, t < 1.5 ? 360 : 630, 885, 0.90, 0.42, true);
    return;
  }

  if (sid === "sh07_crack_explosion_ecu") {
    const cr = t >= 1.25;
    drawGlassCup(D, 360, 1210, 1.48, true, cr, 0.72, false, t);
    drawGlassCup(D, 745, 1210, 1.48, false, false, 0.85, false, t);
    if (cr) {
      label("RẮC!", 360, 815, 62, "#dc2626");
      drawVectorCheck(D, 745, 815, 36, "#16a34a", 12);
    }
    return;
  }

  if (sid === "sh08_thin_calm_cu") {
    drawGlassCup(D, 540, 1220, 1.85, false, false, 0.86, false, t);
    box(345, 585, 390, 82, "#16a34a", 41, "#14532d", 6);
    drawVectorCheck(D, 405, 626, 18, "#ffffff", 7);
    label("NGUYÊN VẸN!", 575, 626, 36, "#ffffff");
    return;
  }

  if (sid === "sh09_glass_wall_zoom") {
    label("THÀNH CỐC DÀY: DẪN NHIỆT KÉM", 540, 380, 42, "#fef08a");
    box(385, 620, 310, 640, "rgba(186,230,253,0.72)", 22, "#38bdf8", 8);
    label("TRONG", 240, 940, 38, "#fb923c");
    label("NGOÀI", 840, 940, 38, "#60a5fa");
    return;
  }

  if (sid === "sh10_inner_hot_expand") {
    label("TRONG NÓNG → GIÃN NỞ!", 540, 380, 46, "#fb923c");
    box(375, 620, 165, 640, "#ef4444", 12, "#7f1d1d", 6);
    box(540, 620, 165, 640, "#38bdf8", 12, "#0c4a6e", 6);
    // Outward red expansion arrows
    const ex = 24 * S(t * 5);
    line([360, 820], [260 - ex, 820], "#f97316", 16);
    line([360, 1060], [260 - ex, 1060], "#f97316", 16);
    label("100°C", 458, 940, 40, "#ffffff");
    label("25°C", 622, 940, 40, "#0f172a");
    return;
  }

  if (sid === "sh11_outer_cold_crack") {
    label("NGOÀI LẠNH → TỰ XÉ NỨT!", 540, 380, 44, "#f87171");
    box(340, 620, 165, 640, "#ef4444", 12, "#7f1d1d", 6);
    box(575, 620, 165, 640, "#38bdf8", 12, "#0c4a6e", 6);
    pth([[540, 630], [508, 820], [568, 980], [520, 1245]], "#fef08a", 16);
    return;
  }

  if (sid === "sh12_thin_even_heat") {
    label("CỐC MỎNG: NÓNG ĐỀU 2 MẶT!", 540, 380, 44, "#4ade80");
    box(465, 620, 150, 640, "#f97316", 20, "#fef08a", 8);
    box(395, 898, 290, 84, "#7c2d12", 42, "#fef08a", 5);
    label("NÓNG ĐỀU", 540, 940, 34, "#ffffff");
    box(345, 1345, 390, 80, "#16a34a", 40, "#dcfce7", 6);
    drawVectorCheck(D, 405, 1385, 18, "#ffffff", 7);
    label("KHÔNG VỠ!", 565, 1385, 36, "#ffffff");
    return;
  }

  if (sid === "sh13_spoon_hack_ecu") {
    const drop = ease(Math.min(1, t / 1.4));
    drawGlassCup(D, 540, 1215, 1.85, true, false, Math.min(0.84, Math.max(0, t - 2.1) * 0.4), drop > 0.85, t > 2.1 ? t : 0);
    // Draw silver spoon shaft dipping cleanly inside the glass
    const syTop = mix(520, 865, drop);
    const syBot = mix(690, 1175, drop);
    line([582, syTop], [520, syBot], "#cbd5e1", 18);
    oval(516, syBot, 22, 14, "#e2e8f0", "#64748b", 4);
    if (t > 2.1 && t < 4.5) drawRedKettle(D, 330, 770, 1.25, 0.42, true);
    box(300, 465, 480, 82, "#0284c7", 41, "#e0f2fe", 6);
    label("MẸO: THẢ THÌA INOX!", 540, 506, 38, "#ffffff");
    return;
  }

  if (sid === "sh14_chutu_laugh_cu") {
    const bob = S(t * 15) * 9;
    const chuTu = body(4, u * 1.4);
    chuTu.y = -105 + bob; chuTu.A = [-62, -135 + bob]; chuTu.B = [62, -135 + bob];
    chuTu.f = { open: 18, arch: 54, smile: 96, teeth: 58, mouth: 46 };
    drawActor(D, chuTu, 540, 1525, 2.24, false, true);
    return;
  }

  if (sid === "sh15_clink_tea_end") {
    const cl = smooth(t, 0.5, 1.15) * (1 - smooth(t, 1.8, 2.5));
    const chuTu = body(4, u * 1.2);
    chuTu.B = pos([56, -124], [108, -182], cl, 8);
    chuTu.f = { open: 64, arch: 48, smile: 88, teeth: 42 };
    drawActor(D, chuTu, 315, 1390, 1.48, false, true);

    const coSau = body(5, u * 1.2);
    coSau.B = pos([56, -124], [108, -182], cl, 8);
    coSau.f = { open: 62, arch: 48, smile: 88, teeth: 42 };
    drawActor(D, coSau, 765, 1390, 1.48, true, true);

    drawGlassCup(D, mix(415, 500, cl), 1125, 0.58, true, false, 0.85, true, t);
    drawGlassCup(D, mix(665, 580, cl), 1125, 0.58, true, false, 0.85, true, t);
    if (cl > 0.7) {
      tr(540, 1015, 0, () => { line([-22, 0], [22, 0], "#fef08a", 6); line([0, -22], [0, 22], "#fef08a", 6); }, 1.2);
    }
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
console.log("ALL EP03 CINEMA V2 CLIPS RENDERED!");
