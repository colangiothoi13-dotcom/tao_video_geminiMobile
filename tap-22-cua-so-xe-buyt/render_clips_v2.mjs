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
  faceSide, drawSide, grip, armTo, camera, easeIn,
} from "../lib_ep_v3/goc-nghieng-tay.mjs";
import { shots } from "../mau-goc-nghieng-tay/canh.mjs";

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

function drawHandstraps(d) {
  for (const x of [240, 540, 840]) {
    d.line([x, 286], [x, 385], "#334155", 8);
    d.oval(x, 412, 26, 26, "rgba(0,0,0,0)", "#facc15", 8);
  }
}

function drawRedBusOutside(d, offsetX) {
  const { g } = d;
  g.save();
  g.beginPath();
  g.rect(88, 398, 904, 604);
  g.clip();
  d.box(88, 860, 904, 142, "#94a3b8", 0);
  d.box(740, 620, 26, 240, "#78350f", 4);
  d.oval(753, 580, 95, 95, "#22c55e", "#15803d", 5);
  d.box(240, 480, 18, 380, "#334155", 4);
  d.box(212, 470, 74, 130, "#0f172a", 12, "#475569", 4);
  d.oval(249, 505, 18, 18, "#ef4444");
  d.oval(249, 558, 18, 18, "#334155");
  const bx = 110 + offsetX;
  d.box(bx, 430, 960, 520, "#dc2626", 24, "#7f1d1d", 8);
  d.box(bx + 15, 760, 930, 44, "#facc15", 8);
  for (let i = 0; i < 4; i++) {
    d.box(bx + 55 + i * 225, 495, 180, 210, "#bae6fd", 14, "#1e293b", 6);
  }
  g.restore();
}

function drawBusSeat(d, cx, cy) {
  d.box(cx - 110, cy - 190, 220, 210, "#0284c7", 24, "#0369a1", 7);
  d.box(cx - 125, cy - 25, 250, 58, "#0369a1", 16, "#0c4a6e", 6);
}

function drawPill(d, text, cx, cy, bg, fg, border, fontSize = 31) {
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
  sh01_teu_panic_bus_hook(d, t) {
    drawRedBusOutside(d, t * 145);
    drawHandstraps(d);
    drawBusSeat(d, 360, 1290);
    drawBusSeat(d, 720, 1290);
    const sh = S(t * 28) * 4;
    const teu = actor(0, t, 54, 4, 2, { open: 96, brow: 78, mouth: 66, smile: -34, look: 62 });
    const kinh = actor(1, t, -54, 0, -2, { open: 68, brow: 30, look: -58 });
    d.tr(360 + sh, 1340, 0, () => {
      const jt = solve(teu);
      drawSide(d, teu, jt, { hideArms: [0, 1] });
      const hl = grip([-52, -135], { kind: "hold", angle: 16, size: 0.94, close: 1 });
      const hr = grip([52, -135], { kind: "hold", angle: 164, flip: true, size: 0.94, close: 1 });
      armTo(d, jt.a, hl, { elbow: [jt.a[0] - 18, jt.a[1] + 38] });
      hl.draw(d);
      armTo(d, jt.b, hr, { elbow: [jt.b[0] + 18, jt.b[1] + 38] });
      hr.draw(d);
    }, 1.24);
    d.tr(720, 1340, 0, () => drawSide(d, kinh), 1.24);
  },

  sh02_chutu_calm_water(d, t) {
    drawRedBusOutside(d, 180 + t * 120);
    drawHandstraps(d);
    drawBusSeat(d, 540, 1290);
    const sip = easeIn(t, 0.8, 2.2);
    const chuTu = actor(4, t, -42, 0, -4 * sip, { open: 35, smile: 78, arch: 65, look: -45 });
    d.tr(540, 1345, 0, () => {
      const jc = solve(chuTu);
      drawSide(d, chuTu, jc, { hideArms: [1] });
      const by = mix(-145, -184, sip);
      const hb = grip([-44, by], { kind: "hold", angle: 172, flip: true, size: 0.92, close: 1 });
      hb.back(d);
      d.box(-56, by - 22, 24, 44, "#38bdf8", 5, "#0369a1", 2.2);
      d.box(-51, by - 27, 14, 7, "#0284c7", 2);
      armTo(d, jc.b, hb, { bend: -1, elbow: [jc.b[0] - 18, jc.b[1] + 38] });
      hb.front(d);
    }, 1.35);
  },

  sh03_window_red_bus_pov(d, t) {
    drawRedBusOutside(d, -120 + t * 175);
    drawHandstraps(d);
  },

  // Shot 4: Directly use gold-standard shots[22] (Kính pushing glasses with index finger & pointing out window)!
  sh04_kinh_points_tree(d, t) {
    const sc = TIMINGS.scenes.find((s) => s.id === "sh04_kinh_points_tree");
    shots[22](d, sc.start + t);
  },

  sh05_static_landmarks_ws(d) {
    d.box(195, 580, 32, 540, "#334155", 6);
    d.box(150, 540, 120, 220, "#0f172a", 18, "#475569", 6);
    d.oval(210, 600, 32, 32, "#ef4444");
    d.oval(210, 695, 32, 32, "#334155");
    d.box(780, 740, 42, 380, "#78350f", 6);
    d.oval(801, 675, 145, 145, "#22c55e", "#15803d", 7);
    d.box(140, 1290, 800, 32, "#f8fafc", 8, "#cbd5e1", 4);
    d.label("VẠCH DỪNG: ĐỨNG IM!", 540, 1215, 36, "#fef08a");
  },

  sh06_vection_illusion_ecu(d, t) {
    d.box(260, 760, 175, 420, "#0d9488", 24, "#5eead4", 7);
    d.label("XE MÌNH", 347, 945, 28, "#ffffff");
    d.label("0 km/h", 347, 995, 30, "#fef08a");
    const ry = mix(860, 610, (t * 0.45) % 1);
    d.box(645, ry, 175, 420, "#dc2626", 24, "#fca5a5", 7);
    d.label("XE BÊN", 732, ry + 185, 28, "#ffffff");
    d.line([732, ry - 18], [732, ry - 98], "#22c55e", 14);
    d.path([[706, ry - 68], [732, ry - 106], [758, ry - 68]], "#22c55e", 12);
    drawPill(d, "ẢO GIÁC TỰ CHUYỂN ĐỘNG (VECTION)", 540, 420, "#1e3a8a", "#fef08a", "#38bdf8", 30);
  },

  sh07_brain_flip_ecu(d) {
    d.box(260, 760, 175, 420, "#0d9488", 24, "#5eead4", 7);
    d.label("XE MÌNH", 347, 965, 28, "#ffffff");
    d.g.save();
    d.g.setLineDash([14, 10]);
    d.line([347, 1195], [347, 1320], "#ef4444", 14);
    d.g.restore();
    d.path([[322, 1290], [347, 1328], [372, 1290]], "#ef4444", 12);
    d.label("TƯỞNG LÙI!", 347, 1385, 30, "#fca5a5");
    d.box(645, 680, 175, 420, "#dc2626", 24, "#fca5a5", 7);
    d.label("XE ĐỎ", 732, 885, 28, "#ffffff");
    d.label("TIẾN LÊN", 732, 935, 26, "#fde047");
    drawPill(d, "NÃO SUY NGƯỢC CHIỀU CHUYỂN ĐỘNG!", 540, 420, "#7f1d1d", "#fef08a", "#ef4444", 31);
  },

  sh08_ear_vs_eye_cu(d) {
    d.box(125, 740, 365, 360, "rgba(239,68,68,0.18)", 26, "#ef4444", 6);
    d.label("ĐÔI MẮT", 307, 840, 36, "#fca5a5");
    d.label("THẤY TRÔI!", 307, 960, 40, "#fef08a");
    d.box(590, 740, 365, 360, "rgba(34,197,94,0.18)", 26, "#22c55e", 6);
    d.label("TAI TRONG", 772, 840, 36, "#86efac");
    d.label("ĐỨNG YÊN!", 772, 960, 40, "#fef08a");
    drawPill(d, "NÃO TẠM TIN ĐÔI MẮT TRƯỚC!", 540, 420, "#1e3a8a", "#fef08a", "#38bdf8", 32);
  },

  sh09_red_bus_leaves(d, t, dur) {
    drawRedBusOutside(d, mix(320, 1150, easeIn(t, 0.2, Math.max(2.0, dur * 0.72))));
    drawHandstraps(d);
    drawBusSeat(d, 540, 1290);
    const teu = actor(0, t, -34 + 34 * easeIn(t, 1.5, 3.5), 0, 0, { open: 72, brow: 24, mouth: 18, look: -32 });
    d.tr(540, 1340, 0, () => drawSide(d, teu), 1.28);
  },

  sh10_teu_stretch_cover(d, t) {
    drawRedBusOutside(d, 1200);
    drawHandstraps(d);
    drawBusSeat(d, 540, 1290);
    const u = easeIn(t, 0.5, 1.8);
    const teu = actor(0, t, 12 * S(t * 2), 0, 2, {
      open: 44, smile: 78, arch: 40, teeth: 40, blush: 0.72,
    });
    d.tr(540, 1345, 0, () => {
      const jt = solve(teu);
      drawSide(d, teu, jt, { hideArms: [0, 1] });
      const hy = mix(-135, -264, u);
      const hl = grip([-56, hy], { kind: "open", angle: -70, size: 0.94 });
      const hr = grip([56, hy], { kind: "open", angle: 250, flip: true, size: 0.94 });
      armTo(d, jt.a, hl, { elbow: [jt.a[0] - 24, mix(jt.a[1] + 34, jt.a[1] - 10, u)] });
      hl.draw(d);
      armTo(d, jt.b, hr, { elbow: [jt.b[0] + 24, mix(jt.b[1] + 34, jt.b[1] - 10, u)] });
      hr.draw(d);
    }, 1.38);
  },

  sh11_bus_laugh_end(d, t) {
    drawRedBusOutside(d, 1200);
    drawHandstraps(d);
    drawBusSeat(d, 250, 1290);
    drawBusSeat(d, 540, 1290);
    drawBusSeat(d, 830, 1290);
    const chuTu = actor(4, t, 48, 0, 3 * S(t * 14), { open: 28, smile: 96, arch: 95, teeth: 55, look: 52 });
    chuTu.y = -105 + 4 * S(t * 14);
    const teu = actor(0, t, 0, 0, 0, { open: 45, smile: 72, arch: 40, blush: 0.45 });
    const kinh = actor(1, t, -48, 0, 2 * S(t * 10), { open: 38, smile: 92, arch: 54, teeth: 45, look: -52 });
    d.tr(250, 1345, 0, () => drawSide(d, chuTu), 1.15);
    d.tr(540, 1345, 0, () => {
      const jt = solve(teu);
      drawSide(d, teu, jt, { hideArms: [0, 1] });
      const hl = grip([-46, -246], { kind: "open", angle: -70, size: 0.9 });
      const hr = grip([46, -246], { kind: "open", angle: 250, flip: true, size: 0.9 });
      armTo(d, jt.a, hl, { elbow: [jt.a[0] - 20, jt.a[1] - 8] });
      hl.draw(d);
      armTo(d, jt.b, hr, { elbow: [jt.b[0] + 20, jt.b[1] - 8] });
      hr.draw(d);
    }, 1.18);
    d.tr(830, 1345, 0, () => drawSide(d, kinh), 1.15);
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

for (const sc of TIMINGS.scenes) {
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP22-V2 CLIPS DONE!");
