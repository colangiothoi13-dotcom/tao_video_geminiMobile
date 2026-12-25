import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { once } from "node:events";
import {
  prepare, cast, body, solve, pencil, C, S, pi,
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

function drawBench(d, y = -118) {
  d.box(-540, y, 1080, 22, "#d97706", 4, "#78350f", 2.2);
  d.box(-540, y + 22, 1080, 260, "#92400e", 0);
}

function drawTwoCups(d, x, y, rot = 0, s = 1) {
  d.tr(x, y, rot, () => {
    // Two tapered paper cups taped base-to-base!
    d.poly([[-34, -18], [0, -10], [0, 10], [-34, 18]], "#e2e8f0", "#334155", 2);
    d.poly([[0, -10], [34, -18], [34, 18], [0, 10]], "#e2e8f0", "#334155", 2);
    d.box(-4, -12, 8, 24, "#facc15", 2, "#b45309", 1.2);
  }, s);
}

const SCENES = {
  sh01_train_curve_hook(d, t) {
    const trainX = mix(-140, 24, easeIn(t, 0, 3.2));
    const tep = actor(3, t, 54, 4, -4, { open: 84, brow: 42, mouth: 28, look: 62, down: 24 });
    camera(d, { x: 0, y: -195, scale: 2.9 }, { x: 14, y: -200, scale: 3.15 }, easeIn(t, 0.3, 3.0), () => {
      // Train locomotive curving smoothly along rail behind platform
      d.box(trainX - 80, -255, 220, 108, "#dc2626", 14, "#7f1d1d", 3.5);
      d.box(trainX + 68, -238, 58, 54, "#bae6fd", 8, "#1e293b", 2.5);
      // Plain lever — NO steering wheel!
      d.line([trainX + 102, -196], [trainX + 108, -214], "#1e293b", 3);
      d.box(-540, -148, 1080, 12, "#475569", 0);
      d.tr(-92, 0, 0, () => drawSide(d, tep), 0.96);
    });
  },

  sh02_station_platform_ws(d, t) {
    const tep = actor(3, t, 56, 4, 0, { open: 78, brow: 44, look: 62 });
    const kinh = actor(1, t, -56, 0, 0, { open: 64, smile: 72, look: -58 });
    camera(d, { x: 0, y: -195, scale: 2.35 }, { x: 0, y: -194, scale: 2.45 }, easeIn(t, 0.2, 2.5), () => {
      d.tr(-105, 0, 0, () => {
        const jt = solve(tep);
        drawSide(d, tep, jt, { hideArms: [0] });
        const hp = grip([54, -158], { kind: "pinch", angle: 8, size: 0.92, close: 1 });
        armTo(d, jt.a, hp, { elbow: [jt.a[0] + 20, jt.a[1] + 28] });
        hp.draw(d);
      }, 0.96);
      d.tr(105, 0, 0, () => drawSide(d, kinh), 0.96);
      drawBench(d, -118);
    });
  },

  // Shot 3: Close-up camera() + frameHands() of Kính pushing taped paper cups forward along station bench!
  sh03_two_cups_tape_cu(d, t, dur) {
    const z = easeIn(t, 0.2, 1.0);
    const push = easeIn(t, 0.9, Math.min(dur - 0.5, 2.8));
    const kinh = actor(1, t, 54, 6, 4, { open: 64, smile: 76, look: 62, down: 82 });
    kinh.x = -76;
    const jk = solve(kinh);
    const cx = between([6, -134], [96, -134], push)[0];
    const handPos = between([-8, -142], [cx - 28, -138], Math.min(1, push * 1.4));
    const hPush = grip(handPos, { kind: "press", angle: -8, size: 0.96, close: 1 });
    const wide = { x: 18, y: -190, scale: 3.1 };
    const tight = frameHands([[-28, -168], [128, -98]], { margin: 18 });
    camera(d, wide, tight, z, () => {
      drawSide(d, kinh, jk, { hideArms: [0] });
      drawBench(d, -118);
      drawTwoCups(d, cx, -134, push * 180, 1.0);
      armTo(d, jk.a, hPush, { elbow: [jk.a[0] + 22, jk.a[1] + 32] });
      hPush.draw(d);
    });
  },

  sh04_cups_curve_self(d, t) {
    const u = (t * 0.55) % 1;
    const cx = mix(240, 840, u);
    const cy = 960 + 85 * S(u * 2 * pi);
    // Two wooden rails representing track
    d.line([140, 855], [940, 855], "#94a3b8", 12);
    d.line([140, 1065], [940, 1065], "#94a3b8", 12);
    drawTwoCups(d, cx, cy, u * 360, 2.25);
    label(d, 540, 560, "LỆCH BÊN → TỰ BẺ VỀ GIỮA!", 32, "#fef08a");
  },

  sh05_conical_wheel_reveal(d) {
    // Axle + conical wheels facing viewer
    d.box(240, 910, 600, 32, "#94a3b8", 8, "#e2e8f0", 5);
    d.poly([[230, 790], [320, 825], [320, 1025], [230, 1060]], "#38bdf8", "#e0f2fe", 6);
    d.poly([[850, 790], [760, 825], [760, 1025], [850, 1060]], "#38bdf8", "#e0f2fe", 6);
    label(d, 540, 560, "BÁNH XE HÌNH NÓN VÁT!", 34, "#7dd3fc");
    label(d, 275, 1140, "TRONG TO", 24, "#fde047");
    label(d, 805, 1140, "TRONG TO", 24, "#fde047");
  },

  sh06_curve_shift_ecu(d, t) {
    const shift = 46 * easeIn(t, 0.4, 2.2);
    d.box(280 + shift, 910, 520, 30, "#94a3b8", 8, "#e2e8f0", 5);
    d.poly([[270 + shift, 790], [350 + shift, 825], [350 + shift, 1025], [270 + shift, 1060]], "#38bdf8", "#e0f2fe", 6);
    d.poly([[810 + shift, 790], [730 + shift, 825], [730 + shift, 1025], [810 + shift, 1060]], "#facc15", "#fef08a", 6);
    // Steel rails
    d.box(285, 1070, 54, 42, "#cbd5e1", 6);
    d.box(720, 1070, 54, 42, "#cbd5e1", 6);
    label(d, 540, 560, "BÁNH NGOÀI CHẠY VÒNG LỚN HƠN!", 31, "#fde047");
  },

  sh07_flange_safety_ecu(d) {
    d.box(280, 910, 520, 30, "#94a3b8", 8, "#e2e8f0", 5);
    d.poly([[270, 790], [350, 825], [350, 1025], [270, 1060]], "#38bdf8", "#e0f2fe", 6);
    // Inner safety flange highlighted red
    d.box(348, 800, 18, 250, "#ef4444", 5, "#fecaca", 4);
    d.poly([[810, 790], [730, 825], [730, 1025], [810, 1060]], "#38bdf8", "#e0f2fe", 6);
    d.box(714, 800, 18, 250, "#ef4444", 5, "#fecaca", 4);
    label(d, 540, 560, "GỜ THÉP: GIỮ AN TOÀN KHI CUA GẤP", 29, "#fca5a5");
  },

  sh08_tep_amazed_cu(d, t) {
    const push = 16 * S(t * 4);
    const tep = actor(3, t, 46, 4, 2, { open: 84, smile: 94, teeth: 45, look: 52, down: 68 });
    tep.x = -56;
    camera(d, { x: 0, y: -195, scale: 3.15 }, { x: 14, y: -182, scale: 3.45 }, easeIn(t, 0.2, 2.5), () => {
      const jt = solve(tep);
      drawSide(d, tep, jt, { hideArms: [0] });
      drawBench(d, -118);
      drawTwoCups(d, 48 + push, -134, push * 4, 1.0);
      const hp = grip([22 + push, -138], { kind: "press", angle: -8, size: 0.94 });
      armTo(d, jt.a, hp, { elbow: [jt.a[0] + 18, jt.a[1] + 32] });
      hp.draw(d);
    });
  },

  sh09_station_wave_end(d, t, dur) {
    const tep = actor(3, t, 48, 0, 2, { open: 68, smile: 92, arch: 48, look: 52 });
    const kinh = actor(1, t, -48, 0, 0, { open: 64, smile: 86, arch: 44, look: -52 });
    camera(d, { x: 0, y: -195, scale: 2.32 }, { x: 0, y: -192, scale: 2.22 }, easeIn(t, 0.3, dur - 0.2), () => {
      d.tr(-108, 0, 0, () => drawSide(d, tep), 0.96);
      d.tr(108, 0, 0, () => {
        const jk = solve(kinh);
        drawSide(d, kinh, jk, { hideArms: [1] });
        const hg = grip([-26, -242], { kind: "point", angle: -155, flip: true, size: 0.88 });
        armTo(d, jk.b, hg, { bend: -1, elbow: [jk.b[0] - 28, jk.b[1] + 6] });
        hg.draw(d);
      }, 0.96);
      drawBench(d, -118);
      drawTwoCups(d, 0, -134, t * 40, 0.95);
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
console.log("ALL EP17-V2 CLIPS DONE!");
