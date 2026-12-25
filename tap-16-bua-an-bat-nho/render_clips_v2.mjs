import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { once } from "node:events";
import {
  prepare, cast, body, solve, pencil, C, S,
} from "../hanh-dong-v3.mjs";
import {
  faceSide, drawSide, grip, armTo, camera, frameHands, easeIn, between,
} from "../lib_ep_v3/goc-nghieng-tay.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const require = createRequire(path.join(ROOT, "package.json"));
const { createCanvas, loadImage, GlobalFonts } = require("@napi-rs/canvas");
GlobalFonts.registerFromPath(path.join(ROOT, "tap-01-noi-doi-cinema", "hf-project", "assets", "fonts", "BeVietnamPro-ExtraBold.ttf"), "Viet");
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
const mix = (a, b, u) => a + (b - a) * Math.max(0, Math.min(1, u));

function actor(i, t, yaw, lean = 0, tilt = 0, f = {}) {
  const p = faceSide(body(i, t * 0.25), yaw);
  Object.assign(p, {
    lean, tilt, breathe: 1.1 * S(t * 2.8),
    f: { smile: 22, open: 66, look: Math.sign(yaw || 1) * 44, ...f },
  });
  return p;
}

function label(d, x, y, text, size, color = "#1c1917") {
  const g = d.g;
  g.save();
  g.fillStyle = color;
  g.font = `${size}px Viet, "Segoe UI", sans-serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, x, y);
  g.restore();
}

function drawBigPlate(d, x, y, hasRice = true, s = 1) {
  d.tr(x, y, 0, () => {
    d.oval(0, 4, 48, 12, "rgba(28,25,23,0.22)");
    d.oval(0, 0, 46, 13, "#f8fafc", "#475569", 2.2);
    d.oval(0, -1, 34, 8.5, "#e2e8f0", "#94a3b8", 1.2);
    if (hasRice) {
      d.path([[-22, -1], [-18, -14, 18, -14, 22, -1]], "#e2e8f0", 1.4, "#ffffff", true);
    }
  }, s);
}

function drawSmallBowl(d, x, y, riceLevel = 1.0, s = 1) {
  d.tr(x, y, 0, () => {
    d.oval(0, 8, 22, 6, "rgba(28,25,23,0.22)");
    d.path([[-24, -12], [-18, 8, 18, 8, 24, -12]], "#0284c7", 2, "#f8fafc", true);
    d.oval(0, -12, 24, 6.5, "#e0f2fe", "#0284c7", 2);
    if (riceLevel > 0.05) {
      const h = 18 * riceLevel;
      d.path([[-22, -12], [-16, -12 - h, 16, -12 - h, 22, -12]], "#cbd5e1", 1.4, "#ffffff", true);
    }
  }, s);
}

function drawTable(d, y = -118) {
  d.box(-540, y, 1080, 260, "#b45309", 0);
  d.line([-540, y], [540, y], "#78350f", 2.5);
}

const SCENES = {
  sh01_plate_vs_bowl_hook(d, t, dur) {
    const teu = actor(0, t, 46, 8, 8, { open: 58, smile: -44, brow: -18, look: 52, down: 86 });
    teu.x = -58;
    camera(d, { x: 0, y: -190, scale: 3.1 }, { x: 18, y: -175, scale: 3.65 }, easeIn(t, 0.3, dur - 0.3), () => {
      drawSide(d, teu);
      drawTable(d, -118);
      drawBigPlate(d, 48, -116, true, 1.12);
    });
  },

  sh02_dinner_table_ws(d, t) {
    const chu = actor(4, t, 52, 0, 2 * S(t * 9), { open: 32, arch: 95, smile: 86, look: 58 });
    const coSau = actor(5, t, -54, 4, 0, { open: 62, smile: 72, look: -58, down: 68 });
    const teu = actor(0, t, -42, 4, 4, { open: 60, smile: -34, look: -48, down: 72 });
    camera(d, { x: 0, y: -195, scale: 2.15 }, { x: 0, y: -194, scale: 2.25 }, easeIn(t, 0.2, 3.0), () => {
      d.tr(-150, 0, 0, () => drawSide(d, chu), 0.96);
      d.tr(0, 0, 0, () => drawSide(d, coSau), 0.96);
      d.tr(150, 0, 0, () => drawSide(d, teu), 0.96);
      drawTable(d, -118);
      drawBigPlate(d, 74, -116, true, 0.92);
    });
  },

  // Shot 3: Close-up camera() + frameHands() of Cô Sáu scooping exact same rice from big plate into small blue-rimmed bowl!
  sh03_scoop_to_bowl_cu(d, t, dur) {
    const z = easeIn(t, 0.2, 1.0);
    const scoop = easeIn(t, 0.9, Math.min(dur - 0.6, 3.2));
    const coSau = actor(5, t, 54, 6, 6, { open: 62, smile: 76, look: 62, down: 84 });
    coSau.x = -76;
    const jc = solve(coSau);

    const ladlePos = between([-4, -138], [86, -152], scoop);
    const hHoldBowl = grip([86 - 24, -124], { kind: "hold", angle: 12, size: 0.9, close: 1 });
    const hLadle = grip([ladlePos[0] - 12, ladlePos[1] - 14], { kind: "pinch", angle: 18, size: 0.94, close: 1 });

    const wide = { x: 24, y: -196, scale: 3.1 };
    const tight = frameHands([[-42, -168], [116, -98]], { margin: 18 });
    camera(d, wide, tight, z, () => {
      armTo(d, jc.b, hHoldBowl, { far: true, elbow: [jc.b[0] + 54, jc.b[1] + 24] });
      drawSide(d, coSau, jc, { hideArms: [0, 1] });
      drawTable(d, -118);
      drawBigPlate(d, -4, -116, scoop < 0.75, 0.92);
      hHoldBowl.back(d);
      drawSmallBowl(d, 86, -116, scoop, 1.0);
      hHoldBowl.front(d);
      hLadle.back(d);
      // Ladle carrying exact scoop of rice
      d.line([ladlePos[0] - 24, ladlePos[1] - 20], [ladlePos[0] + 2, ladlePos[1]], "#78350f", 3.5);
      d.oval(ladlePos[0] + 4, ladlePos[1], 12, 6, "#ffffff", "#64748b", 1.8);
      armTo(d, jc.a, hLadle, { elbow: [jc.a[0] + 18, jc.a[1] + 32] });
      hLadle.front(d);
    });
  },

  sh04_teu_amazed_bowl(d, t) {
    const teu = actor(0, t, 42, 6, -4, { open: 96, brow: 68, mouth: 56, smile: 22, look: 52, down: 78 });
    teu.x = -56;
    camera(d, { x: 0, y: -190, scale: 3.15 }, { x: 16, y: -180, scale: 3.65 }, easeIn(t, 0.2, 2.5), () => {
      drawSide(d, teu);
      drawTable(d, -118);
      drawSmallBowl(d, 48, -116, 1.15, 1.25);
    });
  },

  sh05_overlap_proof_ecu(d, t) {
    const move = easeIn(t, 0.5, 2.2);
    // Top-down identical white rice circle placed on big plate vs small bowl!
    const lx = 310, rx = 770;
    d.oval(lx, 960, 175, 175, "#f8fafc", "#475569", 7);
    d.oval(lx, 960, 86, 86, "#ffffff", "#cbd5e1", 5);
    d.oval(rx, 960, 108, 108, "#e0f2fe", "#0284c7", 7);
    d.oval(rx, 960, 86, 86, "#ffffff", "#cbd5e1", 5);
    if (move > 0.2) {
      d.g.save(); d.g.setLineDash([12, 8]);
      d.line([lx, 874], [rx, 874], "#ef4444", 6);
      d.line([lx, 1046], [rx, 1046], "#ef4444", 6);
      d.g.restore();
    }
    label(d, 540, 580, "BẰNG NHAU 100%!", 38, "#fef08a");
    label(d, lx, 1210, "ĐĨA TO", 32, "#f8fafc");
    label(d, rx, 1210, "BÁT NHỎ", 32, "#7dd3fc");
  },

  sh06_big_plate_gap(d) {
    d.oval(540, 960, 260, 260, "#f8fafc", "#475569", 8);
    d.oval(540, 960, 96, 96, "#ffffff", "#94a3b8", 6);
    label(d, 540, 960, "CƠM", 30, "#334155");
    d.g.save(); d.g.setLineDash([14, 10]);
    d.oval(540, 960, 185, 185, "rgba(0,0,0,0)", "#ef4444", 7);
    d.g.restore();
    label(d, 540, 560, "VÀNH TRẮNG RỘNG → THẤY ÍT!", 32, "#fca5a5");
  },

  sh07_small_bowl_full(d) {
    d.oval(540, 960, 138, 138, "#e0f2fe", "#0284c7", 9);
    d.oval(540, 960, 118, 118, "#ffffff", "#cbd5e1", 5);
    label(d, 540, 960, "ĐẦY ẮP!", 30, "#0369a1");
    label(d, 540, 560, "VIỀN SÁT MÉP → THẤY NHIỀU!", 32, "#86efac");
  },

  sh08_teu_happy_full(d, t, dur) {
    const teu = actor(0, t, 28, 0, 2, { open: 18, arch: 95, smile: 96, teeth: 45, blush: 0.45 });
    camera(d, { x: 0, y: -195, scale: 3.1 }, { x: 0, y: -192, scale: 3.35 }, easeIn(t, 0.2, dur - 0.3), () => {
      d.tr(-26, 0, 0, () => {
        const jt = solve(teu);
        drawSide(d, teu, jt, { hideArms: [0] });
        const pat = 6 * S(t * 10);
        const hp = grip([8, -142 + pat], { kind: "open", angle: 120, size: 0.94 });
        armTo(d, jt.a, hp, { elbow: [jt.a[0] + 24, jt.a[1] + 28] });
        hp.draw(d);
      });
      drawTable(d, -118);
      drawSmallBowl(d, 68, -116, 0.0, 1.05);
    });
  },

  sh09_family_table_end(d, t, dur) {
    const chu = actor(4, t, 46, 0, 3 * S(t * 14), { open: 20, arch: 95, smile: 96, mouth: 32, look: 52 });
    chu.y = -105 + 3.2 * S(t * 14);
    const coSau = actor(5, t, -48, 0, 0, { open: 58, smile: 88, arch: 48, look: -52 });
    const teu = actor(0, t, 0, 0, 0, { open: 24, arch: 95, smile: 92 });
    camera(d, { x: 0, y: -196, scale: 2.22 }, { x: 0, y: -194, scale: 2.12 }, easeIn(t, 0.3, dur - 0.2), () => {
      d.tr(-150, 0, 0, () => drawSide(d, chu), 0.96);
      d.tr(0, 0, 0, () => drawSide(d, teu), 0.96);
      d.tr(150, 0, 0, () => {
        const jc = solve(coSau);
        drawSide(d, coSau, jc, { hideArms: [1] });
        const hp = grip([-38, -148], { kind: "hold", angle: 165, flip: true, size: 0.9, close: 1 });
        hp.back(d);
        drawBigPlate(d, -42, -158, false, 0.56);
        armTo(d, jc.b, hp, { bend: -1, elbow: [jc.b[0] - 18, jc.b[1] + 34] });
        hp.front(d);
      }, 0.96);
      drawTable(d, -118);
      drawSmallBowl(d, 0, -116, 0.0, 0.90);
    });
  },
};

async function renderClip(sceneId, duration, drawFn) {
  const frames = Math.max(1, Math.round(duration * 30));
  const outWebm = path.join(OUT_CLIPS, `${sceneId}.webm`);
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");
  const d = pencil(ctx);

  const ff = spawn(FFMPEG, [
    "-y", "-hide_banner", "-loglevel", "error",
    "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${W}x${H}`, "-r", "30",
    "-i", "pipe:0",
    "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p",
    "-b:v", "0", "-crf", "27", "-deadline", "realtime", "-cpu-used", "6",
    "-auto-alt-ref", "0", "-an", outWebm,
  ]);
  ff.stderr.on("data", (ch) => process.stderr.write(ch));

  for (let i = 0; i < frames; i++) {
    const t = i / 30;
    ctx.clearRect(0, 0, W, H);
    drawFn(d, t, duration);
    const buf = Buffer.from(ctx.getImageData(0, 0, W, H).data);
    if (!ff.stdin.write(buf)) await once(ff.stdin, "drain");
  }
  ff.stdin.end();
  await once(ff, "close");
  console.log(`Rendered ${sceneId}.webm (${frames}f, ${duration.toFixed(2)}s)`);
}

const ONLY = new Set(process.argv.slice(2));
for (const sc of TIMINGS.scenes) {
  if (ONLY.size && !ONLY.has(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP16-V2 CLIPS DONE!");
