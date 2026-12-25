import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { once } from "node:events";
import {
  prepare, cast, body, solve, person, pencil, swingArms,
  add, ease, smooth, pulse, bell, mix, C, S, pi, tau,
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
  if (shadow) oval(stageX, stageY + 6, 58 * scale, 10 * scale, "rgba(15, 23, 42, 0.22)");
  g.save();
  g.translate(stageX, stageY);
  g.scale(flipX ? -scale : scale, scale);
  const j = solve(p);
  person(D, p, j);
  g.restore();
  return j;
}

function drawPill(D, text, cx, cy, bg, fg, border, fontSize = 35) {
  const { g } = D;
  g.save();
  g.font = `900 ${fontSize}px "Be Vietnam Pro", "Segoe UI", sans-serif`;
  const tw = g.measureText(text).width;
  const pw = tw + 56;
  const ph = fontSize + 34;
  D.box(cx - pw / 2, cy - ph / 2, pw, ph, bg, ph / 2, border, 5);
  g.fillStyle = fg;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, cx, cy + 1);
  g.restore();
}

function drawRiceMound(D, cx, cy, r = 92) {
  // Identical rice mound: exact radius r!
  D.oval(cx, cy + 6, r + 4, r + 4, "rgba(15,23,42,0.14)");
  D.oval(cx, cy, r, r, "#fffbeb", "#d6d3d1", 5);
  D.oval(cx - r * 0.22, cy - r * 0.2, r * 0.42, r * 0.34, "#ffffff");
  // Subtle rice grain flecks
  for (let i = 0; i < 9; i++) {
    const a = i * 0.72;
    const rr = r * 0.52;
    D.oval(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 7, 4, "#e7e5e4");
  }
}

function drawBigPlate(D, cx, cy, plateR = 215, riceR = 92, showGapRing = false) {
  D.oval(cx, cy + 10, plateR + 8, plateR + 8, "rgba(15,23,42,0.22)");
  D.oval(cx, cy, plateR, plateR, "#f8fafc", "#cbd5e1", 7);
  D.oval(cx, cy, plateR * 0.82, plateR * 0.82, "rgba(241,245,249,0.5)", "#e2e8f0", 3);
  if (showGapRing) {
    D.g.save();
    D.g.setLineDash([14, 10]);
    D.oval(cx, cy, (plateR + riceR) / 2, (plateR + riceR) / 2, "rgba(239,68,68,0.14)", "#ef4444", 6);
    D.g.restore();
  }
  drawRiceMound(D, cx, cy, riceR);
}

function drawSmallBowl(D, cx, cy, bowlR = 118, riceR = 92, highlight = false) {
  D.oval(cx, cy + 8, bowlR + 8, bowlR + 8, "rgba(15,23,42,0.24)");
  D.oval(cx, cy, bowlR, bowlR, "#1d4ed8", "#1e3a8a", 7);
  D.oval(cx, cy, bowlR * 0.88, bowlR * 0.88, "#eff6ff", "#60a5fa", 4);
  if (highlight) {
    D.oval(cx, cy, bowlR + 12, bowlR + 12, "rgba(34,197,94,0.14)", "#22c55e", 6);
  }
  drawRiceMound(D, cx, cy, riceR);
}

function drawSideDish(D, cx, cy, r = 68, fill = "#22c55e", rim = "#15803d") {
  D.oval(cx, cy + 5, r + 4, r + 4, "rgba(15,23,42,0.18)");
  D.oval(cx, cy, r, r, "#f8fafc", "#cbd5e1", 5);
  D.oval(cx, cy, r * 0.72, r * 0.72, fill, rim, 4);
}

async function renderClip(sceneId, duration, drawFn) {
  const frames = Math.max(1, Math.round(duration * 30));
  const outWebm = path.join(OUT_CLIPS, `${sceneId}.webm`);
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");
  const D = pencil(ctx, 1);

  const ff = spawn(FFMPEG, [
    "-y", "-hide_banner", "-loglevel", "error",
    "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${W}x${H}`, "-r", "30",
    "-i", "pipe:0",
    "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p",
    "-b:v", "0", "-crf", "27", "-deadline", "realtime", "-cpu-used", "6",
    "-auto-alt-ref", "0", "-an", outWebm,
  ]);
  ff.stderr.on("data", (d) => process.stderr.write(d));

  for (let i = 0; i < frames; i++) {
    const t = i / 30;
    ctx.clearRect(0, 0, W, H);
    drawFn(D, t, duration);
    const buf = Buffer.from(ctx.getImageData(0, 0, W, H).data);
    if (!ff.stdin.write(buf)) await once(ff.stdin, "drain");
  }
  ff.stdin.end();
  await once(ff, "close");
  console.log(`Rendered ${sceneId}.webm (${frames}f, ${duration.toFixed(2)}s)`);
}

const SCENES = {
  sh01_plate_vs_bowl_hook(D, t) {
    // Top-down Vietnamese dinner table: huge white plate on top-left vs small blue bowl on bottom-right — IDENTICAL riceR=92!
    drawSideDish(D, 835, 555, 72, "#4ade80", "#16a34a");
    drawSideDish(D, 255, 1185, 68, "#fb923c", "#ea580c");
    drawBigPlate(D, 365, 735, 225, 92, false);
    drawSmallBowl(D, 735, 1085, 120, 92, true);
    D.label("ĐĨA TO", 365, 995, 34, "#fef08a");
    D.label("BÁT NHỎ", 735, 1245, 34, "#86efac");
    drawPill(D, "CÙNG 1 MUÔI CƠM Y HỆT!", 540, 340, "#7c2d12", "#fef08a", "#fbbf24", 35);
  },

  sh02_teu_hungry_cu(D, t) {
    const teu = body(0, t);
    teu.A = [-72, -145]; teu.B = [72, -145];
    teu.f = { open: 76, brow: 58, mouth: 38, look: 20 };
    drawActor(D, teu, 540, 1460, 1.92, false, false);
    drawPill(D, "SAO LẠI NO NHANH HƠN?!", 540, 340, "#1e3a8a", "#fef08a", "#38bdf8", 35);
  },

  sh03_dinner_table_ws(D, t) {
    // Behind round wooden dining table (y=1220): Co Sau center serving, Chu Tu right, Teu left
    const teu = body(0, t);
    teu.f = { open: 68, smile: 45, look: 35 };
    const coSau = body(5, t);
    coSau.A = [-85, -165 + S(t * 5) * 14]; coSau.B = [85, -165 - S(t * 5) * 14];
    coSau.f = { open: 64, smile: 82, arch: 44 };
    const chuTu = body(4, t);
    chuTu.f = { open: 62, smile: 72, look: -30 };
    drawActor(D, teu, 235, 1345, 1.15, false, false);
    drawActor(D, coSau, 540, 1320, 1.18, false, false);
    drawActor(D, chuTu, 845, 1345, 1.15, true, false);
    // Table dishes on foreground surface
    D.oval(295, 1315, 92, 34, "#f8fafc", "#cbd5e1", 5);
    D.oval(295, 1306, 46, 20, "#fffbeb", "#d6d3d1", 4);
    D.oval(785, 1315, 58, 28, "#1d4ed8", "#1e3a8a", 5);
    D.oval(785, 1304, 46, 20, "#fffbeb", "#d6d3d1", 4);
  },

  sh04_teu_pout_plate(D, t) {
    const teu = body(0, t);
    teu.A = [-62, -135]; teu.B = [72, -160];
    teu.f = { open: 54, brow: 75, mouth: 18, skew: -35, look: 25 };
    drawActor(D, teu, 355, 1390, 1.48, false, false);
    // Big plate in front of Teu looking sparse
    D.oval(690, 1325, 185, 62, "#f8fafc", "#cbd5e1", 6);
    D.oval(690, 1312, 74, 30, "#fffbeb", "#d6d3d1", 4);
    drawPill(D, "SAO ÍT CƠM THẾ?!", 540, 340, "#7f1d1d", "#fef08a", "#ef4444", 36);
  },

  sh05_overlap_proof_ecu(D, t) {
    // Top-down: big plate on left, small bowl on right; after t=1.2s, rice mounds slide to center and overlap 100%!
    const u = smooth(t, 1.0, 2.4);
    drawBigPlate(D, 310, 920, 210, 0, false);
    drawSmallBowl(D, 790, 920, 118, 0, false);
    const rx1 = mix(310, 540, u);
    const rx2 = mix(790, 540, u);
    drawRiceMound(D, rx1, 920, 92);
    if (u < 0.96) drawRiceMound(D, rx2, 920, 92);
    if (u > 0.75) {
      D.g.save();
      D.g.setLineDash([12, 10]);
      D.oval(540, 920, 106, 106, "rgba(34,197,94,0.18)", "#22c55e", 7);
      D.g.restore();
    }
    drawPill(D, u > 0.75 ? "BẰNG NHAU 100%!" : "SO SÁNH 2 PHẦN CƠM...", 540, 340, "#065f46", "#fef08a", "#34d399", 36);
  },

  sh06_delboeuf_illusion_ecu(D, t) {
    // Classic Delboeuf Illusion: 2 IDENTICAL orange/white circles inside big outer ring vs tight outer ring
    D.oval(310, 920, 215, 215, "rgba(248,250,252,0.08)", "#94a3b8", 8);
    D.oval(310, 920, 92, 92, "#fef08a", "#f59e0b", 6);
    D.oval(770, 920, 118, 118, "rgba(56,189,248,0.12)", "#38bdf8", 8);
    D.oval(770, 920, 92, 92, "#fef08a", "#f59e0b", 6);
    // Connecting equal-diameter dashed guide lines top & bottom
    D.g.save();
    D.g.setLineDash([14, 12]);
    D.line([310, 828], [770, 828], "#22c55e", 5);
    D.line([310, 1012], [770, 1012], "#22c55e", 5);
    D.g.restore();
    drawPill(D, "ẢO GIÁC DELBOEUF!", 540, 340, "#1e3a8a", "#fef08a", "#38bdf8", 38);
  },

  sh07_big_plate_gap(D, t) {
    drawBigPlate(D, 540, 940, 275, 108, true);
    drawPill(D, "VIỀN TRỐNG RỘNG: TƯỞNG ÍT!", 540, 340, "#7f1d1d", "#fef08a", "#ef4444", 34);
  },

  sh08_small_bowl_full(D, t) {
    drawSmallBowl(D, 540, 940, 145, 108, true);
    drawPill(D, "BÁT ÔM SÁT: BÁO NO SỚM!", 540, 340, "#065f46", "#fef08a", "#34d399", 35);
  },

  sh09_diet_tip_topdown(D, t) {
    drawSideDish(D, 255, 620, 74, "#4ade80", "#16a34a");
    drawSideDish(D, 825, 620, 74, "#fbbf24", "#d97706");
    drawSmallBowl(D, 540, 960, 148, 114, true);
    // Pair of bamboo chopsticks resting neatly beside bowl
    D.line([740, 780], [785, 1185], "#fde68a", 12);
    D.line([768, 780], [813, 1185], "#fde68a", 12);
    drawPill(D, "MẸO HAY: DÙNG BÁT NHỎ HƠN 1 CỠ!", 540, 340, "#065f46", "#fef08a", "#34d399", 32);
  },

  sh10_teu_happy_full(D, t) {
    const teu = body(0, t);
    teu.A = [-48, -110 + S(t * 7) * 8];
    teu.B = [48, -110 - S(t * 7) * 8];
    teu.f = { open: 28, smile: 95, arch: 65, teeth: 50 };
    drawActor(D, teu, 540, 1400, 1.56, false, false);
    D.oval(540, 1340, 62, 26, "#1d4ed8", "#1e3a8a", 5);
  },

  sh11_chutu_laugh_cu(D, t) {
    const chuTu = body(4, t);
    chuTu.y = -105 + S(t * 14) * 5;
    chuTu.A = [-68, -135]; chuTu.B = [68, -135];
    chuTu.f = { open: 25, smile: 96, arch: 68, teeth: 60 };
    const coSau = body(5, t);
    coSau.f = { open: 40, smile: 92, arch: 55, teeth: 45 };
    drawActor(D, chuTu, 360, 1430, 1.48, false, false);
    drawActor(D, coSau, 720, 1430, 1.48, true, false);
  },

  sh12_family_table_end(D, t) {
    const teu = body(0, t);
    teu.B = [76, -225 + S(t * 7) * 14];
    teu.f = { open: 68, smile: 92, arch: 52, teeth: 45 };
    const coSau = body(5, t);
    coSau.A = [-70, -145]; coSau.B = [70, -145];
    coSau.f = { open: 64, smile: 86, arch: 48 };
    const chuTu = body(4, t);
    chuTu.A = [-76, -225 - S(t * 7) * 14];
    chuTu.f = { open: 62, smile: 88, arch: 50, teeth: 45 };
    drawActor(D, teu, 240, 1360, 1.15, false, false);
    drawActor(D, coSau, 540, 1340, 1.18, false, false);
    drawActor(D, chuTu, 840, 1360, 1.15, true, false);
    D.oval(540, 1320, 72, 28, "#1d4ed8", "#1e3a8a", 5);
    D.oval(540, 1308, 56, 22, "#fffbeb", "#d6d3d1", 4);
  },
};

const filter = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (filter.length && !filter.includes(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP16 CLIPS DONE!");
