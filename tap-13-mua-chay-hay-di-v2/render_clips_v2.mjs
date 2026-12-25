import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { once } from "node:events";
import {
  prepare, cast, body, solve, pencil, swingArms, add, C, S, pi, tau,
} from "../hanh-dong-v3.mjs";
import {
  faceSide, drawSide, grip, armTo, camera, frameHands, easeIn,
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

function applyV3Gait(p, phase, kind = "di") {
  const T = ((phase / tau) % 1 + 1) % 1;
  const a2 = C(phase);
  const foot = (t2) => {
    const z = t2 % 1;
    return z < 0.5
      ? [44 * (1 - 4 * z), -7]
      : [-44 * C((pi * (z - 0.5)) / 0.5), -7 - 22 * S((pi * (z - 0.5)) / 0.5)];
  };
  p.y = -105 + 4.5 * C(2 * phase);
  p.lean = kind === "rut" ? 14 : 4;
  p.tilt = 2 * a2;
  p.L = add(foot(T), -14, 0);
  p.R = add(foot(T + 0.5), 14, 0);
  p.knee = [1, 1];
  p.dir = 1;
  swingArms(p, phase, kind);
}

function actor(i, t, yaw, lean = 0, tilt = 0, f = {}) {
  const p = faceSide(body(i, t * 0.25), yaw);
  Object.assign(p, {
    lean, tilt, breathe: 1.1 * S(t * 2.8),
    f: { smile: 22, open: 66, look: Math.sign(yaw || 1) * 44, ...f },
  });
  return p;
}

function drawActorAt(d, p, stageX, stageY, scale = 1.22, shadow = true) {
  if (shadow) d.oval(stageX, stageY + 6, 56 * scale, 9 * scale, "rgba(15, 23, 42, 0.22)");
  d.tr(stageX, stageY, 0, () => drawSide(d, p), scale);
}

function drawVerticalRain(d, t, minX = 40, maxX = 1040, minY = 230, maxY = 1360, count = 24) {
  for (let i = 0; i < count; i++) {
    const rx = minX + ((i * 97) % (maxX - minX));
    const ry = minY + (((i * 173) + t * 520) % (maxY - minY));
    d.line([rx, ry], [rx, ry + 32], "rgba(125,211,252,0.58)", 4);
  }
}

function drawPill(d, text, cx, cy, bg, fg, border, fontSize = 30) {
  const { g } = d;
  g.save();
  g.font = `900 ${fontSize}px Viet, "Be Vietnam Pro", sans-serif`;
  const tw = g.measureText(text).width;
  const pw = tw + 52;
  const ph = fontSize + 32;
  d.box(cx - pw / 2, cy - ph / 2, pw, ph, bg, ph / 2, border, 5);
  g.fillStyle = fg;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, cx, cy + 1);
  g.restore();
}

const SCENES = {
  sh01_tep_enters_awning_hook(d, t) {
    const u = easeIn(t, 0, 1.4);
    const tep = body(3, t * 0.25);
    if (u < 0.96) { applyV3Gait(tep, t * 11, "rut"); faceSide(tep, 72, { feet: false }); }
    else faceSide(tep, 52);
    tep.f = { open: 72, brow: 58, mouth: 38, look: 58 };

    const coSau = actor(5, t, -54, 4, 0, { open: 60, smile: 76, look: -58 });
    drawActorAt(d, tep, mix(140, 385, u), 1385, 1.24);
    d.tr(765, 1385, 0, () => {
      const jc = solve(coSau);
      drawSide(d, coSau, jc, { hideArms: [1] });
      const hTowel = grip([-92, -162], { kind: "hold", angle: 168, flip: true, size: 0.94, close: 1 });
      hTowel.back(d);
      d.box(-128, -176, 62, 34, "#38bdf8", 8, "#0284c7", 3);
      armTo(d, jc.b, hTowel, { bend: -1, elbow: [jc.b[0] - 28, jc.b[1] + 24] });
      hTowel.front(d);
    }, 1.24);
  },

  sh02_na_arrives_dripping(d, t) {
    const na = actor(2, t, 46, 0, 2, { open: 64, brow: 42, mouth: 22, look: 52 });
    const tep = actor(3, t, -52, 0, 0, { open: 74, look: -58 });
    drawActorAt(d, na, 380, 1385, 1.24);
    drawActorAt(d, tep, 735, 1385, 1.22);
    d.oval(380, 1396, 86, 18, "rgba(56,189,248,0.42)", "#38bdf8", 4);
    for (let i = 0; i < 3; i++) {
      const dy = 1230 + ((t * 180 + i * 52) % 155);
      d.oval(355 + i * 25, dy, 6, 10, "#38bdf8");
    }
  },

  sh03_na_half_right_cu(d, t, dur) {
    const na = actor(2, t, -20 + 40 * easeIn(t, 0.3, 1.6), 0, 2, { open: 68, brow: 40, smile: 45, skew: 22 });
    camera(d, { x: 0, y: -215, scale: 3.7 }, { x: 0, y: -220, scale: 4.05 }, easeIn(t, 0.2, dur - 0.2), () => {
      drawSide(d, na);
    });
  },

  sh04_one_second_compare(d, t) {
    const u = Math.min(1, t / 2.4);
    d.label("TRONG 1 GIÂY (MƯA RƠI THẲNG)", 540, 460, 32, "#bae6fd");
    d.label("TÉP (CHẠY)", 165, 690, 26, "#fde047");
    const tx = mix(295, 865, u);
    d.box(295, 640, tx - 295, 100, "rgba(250,204,21,0.18)", 10, "#facc15", 4);
    d.box(tx, 640, 24, 100, "#facc15", 6, "#a16207", 4);
    for (let i = 0; i < 7; i++) {
      const dx = 325 + i * 76;
      if (dx < tx) d.oval(dx, 690, 9, 14, "#38bdf8");
    }
    d.label("NA (ĐI BỘ)", 165, 960, 26, "#f472b6");
    const nx = mix(295, 485, u);
    d.box(295, 910, nx - 295, 100, "rgba(244,114,182,0.18)", 10, "#f472b6", 4);
    d.box(nx, 910, 24, 100, "#f472b6", 6, "#9d174d", 4);
    for (let i = 0; i < 2; i++) {
      const dx = 340 + i * 76;
      if (dx < nx) d.oval(dx, 960, 9, 14, "#38bdf8");
    }
    drawPill(d, "1 GIÂY: TÉP HỨNG NHIỀU GIỌT HƠN!", 540, 350, "#1e3a8a", "#fef08a", "#38bdf8", 32);
  },

  sh05_lamp_to_awning_path(d, t, dur) {
    drawVerticalRain(d, t, 140, 820, 240, 1320, 22);
    d.box(138, 520, 24, 800, "#475569", 6);
    d.oval(150, 510, 44, 24, "#fef08a");
    d.label("CỘT ĐÈN", 150, 445, 26, "#fef08a");
    d.box(805, 520, 250, 62, "#b45309", 10, "#78350f", 5);
    d.label("MÁI HIÊN", 930, 465, 26, "#fde68a");

    const u = easeIn(t, 0.1, Math.max(2.2, dur * 0.85));
    const tepX = mix(200, 905, Math.min(1, u * 1.9));
    const naX = mix(200, 560, u);
    const tep = body(3, t * 0.25);
    if (u * 1.9 < 0.98) { applyV3Gait(tep, t * 11, "rut"); faceSide(tep, 74, { feet: false }); }
    else faceSide(tep, -48);
    const na = body(2, t * 0.25);
    applyV3Gait(na, t * 5.2, "di");
    faceSide(na, 64, { feet: false });
    drawActorAt(d, tep, tepX, 1370, 1.05);
    drawActorAt(d, na, naX, 1370, 1.05);
  },

  sh06_chest_cloth_total(d, t) {
    const u = Math.min(1, t / 2.2);
    d.label("CẢ QUÃNG ĐƯỜNG (CỘT ĐÈN - MÁI HIÊN)", 540, 460, 28, "#bae6fd");
    d.label("TÉP", 150, 690, 28, "#fde047");
    const tx = mix(250, 880, Math.min(1, u * 1.8));
    d.box(250, 640, tx - 250, 100, "rgba(250,204,21,0.20)", 10, "#facc15", 5);
    d.box(tx, 640, 24, 100, "#facc15", 6, "#a16207", 4);
    d.label("NA", 150, 960, 28, "#f472b6");
    const nx = mix(250, 880, u);
    d.box(250, 910, nx - 250, 100, "rgba(244,114,182,0.20)", 10, "#f472b6", 5);
    d.box(nx, 910, 24, 100, "#f472b6", 6, "#9d174d", 4);
    drawPill(d, "TRƯỚC NGỰC CẢ ĐƯỜNG: GẦN NHƯ NHAU!", 540, 350, "#065f46", "#fef08a", "#34d399", 30);
  },

  sh07_shoulder_rain_seconds(d, t) {
    d.box(95, 560, 415, 590, "rgba(34,197,94,0.14)", 26, "#22c55e", 6);
    d.label("VAI TÉP: ĐÃ VÀO HIÊN", 302, 635, 26, "#86efac");
    d.oval(302, 995, 68, 68, "#facc15", "#0f172a", 6);
    d.label("NGỪNG MƯA!", 302, 815, 30, "#86efac");
    d.box(570, 560, 415, 590, "rgba(239,68,68,0.14)", 26, "#ef4444", 6);
    d.label("VAI NA: VẪN DƯỚI MƯA", 777, 635, 26, "#fca5a5");
    d.oval(777, 995, 68, 68, "#f472b6", "#0f172a", 6);
    for (let i = 0; i < 6; i++) {
      const dy = 690 + ((t * 320 + i * 62) % 280);
      d.line([650 + i * 50, dy], [650 + i * 50, dy + 34], "#38bdf8", 7);
    }
    drawPill(d, "TRÊN VAI NA: RƠI THÊM TỪNG GIÂY!", 540, 350, "#7f1d1d", "#fef08a", "#ef4444", 32);
  },

  sh08_tep_one_wipe_ms(d, t) {
    const tep = actor(3, t, 32, 0, 2, { open: 35, smile: 94, arch: 58, teeth: 45 });
    d.tr(540, 1405, 0, () => {
      const jt = solve(tep);
      drawSide(d, tep, jt, { hideArms: [0] });
      const wx = 26 + 10 * S(t * 9);
      const hw = grip([wx, -214], { kind: "hold", angle: -18, size: 0.96, close: 1 });
      hw.back(d);
      d.box(wx - 22, -228, 46, 28, "#38bdf8", 7, "#0284c7", 2.2);
      armTo(d, jt.a, hw, { elbow: [jt.a[0] + 24, jt.a[1] + 10] });
      hw.front(d);
    }, 1.44);
  },

  // Shot 9: Na wringing twisted yellow towel with articulated hands pouring water streams while Tép & Cô Sáu smile
  sh09_na_wrings_towel_end(d, t) {
    const twist = 6 * S(t * 14);
    const tep = actor(3, t, 48, 0, 2, { open: 35, smile: 92, arch: 55, teeth: 45, look: 52 });
    const coSau = actor(5, t, 36, 0, 0, { open: 42, smile: 88, arch: 48, look: 48 });
    const na = actor(2, t, -48, 6, -4, { open: 34, smile: 72, brow: 38, look: -56, down: 76 });
    drawActorAt(d, tep, 235, 1385, 1.18);
    drawActorAt(d, coSau, 515, 1375, 1.18);
    d.tr(805, 1385, 0, () => {
      const jn = solve(na);
      drawSide(d, na, jn, { hideArms: [0, 1] });
      const hl = grip([-38 + twist * 0.5, -158], { kind: "hold", angle: 12 + twist, size: 0.92, close: 1 });
      const hr = grip([18 - twist * 0.5, -158], { kind: "hold", angle: 168 - twist, flip: true, size: 0.92, close: 1 });
      hl.back(d);
      hr.back(d);
      d.box(-46, -170, 72, 24, "#facc15", 9, "#a16207", 2.4);
      armTo(d, jn.a, hl, { far: true, bend: -1, elbow: [jn.a[0] - 18, jn.a[1] + 40] });
      hl.front(d);
      armTo(d, jn.b, hr, { elbow: [jn.b[0] + 18, jn.b[1] + 40] });
      hr.front(d);
    }, 1.24);
    d.oval(790, 1396, 92, 18, "rgba(56,189,248,0.48)", "#38bdf8", 4);
    for (let i = 0; i < 4; i++) {
      const dy = 1225 + ((t * 240 + i * 44) % 165);
      d.oval(768 + i * 16, dy, 6, 12, "#38bdf8");
    }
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
console.log("ALL EP13-V2 CLIPS DONE!");
