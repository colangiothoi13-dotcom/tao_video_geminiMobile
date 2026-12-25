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
  p.lean = 5;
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

function drawStrawberryCone(d, cx, cy, s = 1) {
  d.tr(cx, cy, 0, () => {
    d.path([[-28, 12], [28, 12], [0, 86], [-28, 12]], "#92400e", 5, "#f59e0b", true);
    d.oval(-16, -6, 26, 24, "#f472b6", "#be185d", 4);
    d.oval(16, -6, 26, 24, "#f472b6", "#be185d", 4);
    d.oval(0, -32, 30, 28, "#fb7185", "#be123c", 4);
    d.oval(0, -64, 14, 14, "#ef4444", "#7f1d1d", 3);
  }, s);
}

function drawStorefront(d, doorOpenFrac = 1.0, highlightDecal = false) {
  d.label("SIÊU THỊ", 540, 275, 62, "#fef08a");
  d.box(170, 420, 480, 890, "#1e293b", 6, "#0f172a", 8);
  d.box(210, 560, 400, 620, "#334155", 8);
  d.box(250, 640, 320, 120, "#e2e8f0", 8);
  d.box(250, 820, 320, 120, "#cbd5e1", 8);
  const slide = doorOpenFrac * 185;
  d.box(170 - slide * 0.45, 428, 236 - slide * 0.45, 876, "rgba(186,230,253,0.45)", 4, "#0284c7", 6);
  d.box(414 + slide * 0.9, 428, 236 - slide * 0.45, 876, "rgba(186,230,253,0.45)", 4, "#0284c7", 6);
  d.box(660, 420, 330, 890, "rgba(186,230,253,0.52)", 6, "#0369a1", 8);
  d.line([690, 540], [820, 440], "rgba(255,255,255,0.65)", 12);
  d.line([710, 600], [860, 470], "rgba(255,255,255,0.35)", 7);
  d.box(715, 725, 220, 260, "rgba(255,251,235,0.92)", 22, highlightDecal ? "#ef4444" : "#f43f5e", highlightDecal ? 9 : 6);
  drawStrawberryCone(d, 825, 855, 1.35);
}

const SCENES = {
  sh01_door_open_bonk_hook(d, t) {
    drawStorefront(d, 1.0, false);
    const hit = t > 1.2;
    const tx = hit ? 810 : mix(590, 810, easeIn(t, 0, 1.2));
    const teu = body(0, t * 0.25);
    if (!hit) {
      applyV3Gait(teu, t * 9.5, "chay");
      faceSide(teu, 72, { feet: false });
      teu.f = { open: 78, smile: 84, look: 72 };
      drawActorAt(d, teu, tx, 1370, 1.22);
    } else {
      faceSide(teu, 64);
      teu.lean = 10;
      teu.f = { open: 18, brow: 92, mouth: 48, smile: -42, look: 60 };
      d.tr(tx, 1370, 0, () => {
        const jt = solve(teu);
        drawSide(d, teu, jt, { hideArms: [0, 1] });
        const hl = grip([48, -196], { kind: "press", angle: -10, size: 0.96, close: 0.8 });
        const hr = grip([54, -156], { kind: "press", angle: -8, size: 0.96, close: 0.8 });
        armTo(d, jt.a, hl, { elbow: [jt.a[0] + 18, jt.a[1] + 22] });
        hl.draw(d);
        armTo(d, jt.b, hr, { far: true, elbow: [jt.b[0] + 22, jt.b[1] + 30] });
        hr.draw(d);
      }, 1.22);
      d.label("BỐP!", 810, 665, 56, "#ef4444");
    }
  },

  sh02_rub_forehead_na_pass(d, t, dur) {
    drawStorefront(d, 1.0, false);
    const u = easeIn(t, 0.1, Math.max(2.0, dur * 0.82));
    const na = body(2, t * 0.25);
    if (u < 0.96) { applyV3Gait(na, t * 6.5, "di"); faceSide(na, 32, { feet: false }); }
    else faceSide(na, 24);
    na.f = { open: 60, smile: 74, look: 30 };
    drawActorAt(d, na, mix(240, 410, u), mix(1385, 1300, u), mix(1.18, 0.94, u));

    const teu = actor(0, t, -54, 0, -2, { open: 72, brow: 65, mouth: 28, look: -58 });
    d.tr(815, 1375, 0, () => {
      const jt = solve(teu);
      drawSide(d, teu, jt, { hideArms: [1] });
      const hr = grip([-26, -242], { kind: "press", angle: -155, flip: true, size: 0.9, close: 0.85 });
      armTo(d, jt.b, hr, { bend: -1, elbow: [jt.b[0] - 28, jt.b[1] + 6] });
      hr.draw(d);
    }, 1.22);
    d.oval(815, 1025, 16, 12, "#fb7185", "#be123c", 3);
  },

  sh03_teu_sees_icecream_pov(d, t) {
    drawStorefront(d, 0.0, false);
    const teu = body(0, t * 0.25);
    applyV3Gait(teu, t * 9.0, "chay");
    faceSide(teu, 72, { feet: false });
    teu.f = { open: 84, smile: 92, teeth: 55, look: 72 };
    drawActorAt(d, teu, mix(160, 560, easeIn(t, 0, 3.5)), 1390, 1.24);
  },

  sh04_kinh_signals_look(d, t) {
    drawStorefront(d, 0.0, false);
    const kinh = actor(1, t, 56, 0, 0, { open: 62, smile: 72, look: 64 });
    const teu = actor(0, t, 42, 0, 0, { open: 74, brow: 48, look: 52 });
    d.tr(355, 1380, 0, () => {
      const jk = solve(kinh);
      drawSide(d, kinh, jk, { hideArms: [0] });
      const hp = grip([78, -206], { kind: "point", angle: -12, size: 0.94 });
      armTo(d, jk.a, hp, { elbow: [jk.a[0] + 22, jk.a[1] + 24] });
      hp.draw(d);
    }, 1.24);
    drawActorAt(d, teu, 640, 1380, 1.24);
  },

  sh05_na_exits_door_slides(d, t) {
    const openU = easeIn(t, 0.4, 2.2);
    drawStorefront(d, openU, false);
    const na = body(2, t * 0.25);
    applyV3Gait(na, t * 6.5, "di");
    faceSide(na, 14, { feet: false });
    na.f = { open: 60, smile: 80 };
    drawActorAt(d, na, 410, mix(1285, 1410, openU), mix(0.92, 1.20, openU));
    const teu = actor(0, t, -54, 0, -2, { open: 94, brow: 45, mouth: 48, look: -58 });
    drawActorAt(d, teu, 815, 1380, 1.22);
  },

  sh06_fixed_glass_reveal(d, t) {
    drawStorefront(d, 1.0, true);
    d.box(305, 480, 210, 62, "#065f46", 31, "#22c55e", 5);
    d.label("LỐI VÀO", 410, 512, 34, "#86efac");
    d.box(685, 642, 280, 58, "#991b1b", 29, "#ef4444", 5);
    d.label("KÍNH CỐ ĐỊNH", 825, 672, 28, "#fef08a");
    const teu = actor(0, t, -20 + 62 * easeIn(t, 0.5, 1.8), 0, 2, { open: 48, smile: 62, brow: 42, look: 20 });
    d.tr(640, 1385, 0, () => {
      const jt = solve(teu);
      drawSide(d, teu, jt, { hideArms: [0] });
      const hs = grip([34, -246], { kind: "open", angle: -135, size: 0.9 });
      armTo(d, jt.a, hs, { elbow: [jt.a[0] + 26, jt.a[1] - 12] });
      hs.draw(d);
    }, 1.20);
  },

  sh07_teu_grope_exit_ms(d, t, dur) {
    drawStorefront(d, 1.0, false);
    const u = easeIn(t, 0.1, Math.max(2.0, dur * 0.85));
    const tx = mix(410, 565, u);
    const teu = body(0, t * 0.25);
    if (u < 0.96) { applyV3Gait(teu, t * 5.0, "di"); faceSide(teu, 62, { feet: false }); }
    else faceSide(teu, 58);
    teu.f = { open: 68, brow: 48, look: 62 };
    d.tr(tx, 1395, 0, () => {
      const jt = solve(teu);
      drawSide(d, teu, jt, { hideArms: [0, 1] });
      const hCone = grip([-46, -158], { kind: "hold", angle: 165, flip: true, size: 0.92, close: 1 });
      const hGrope = grip([78 + 14 * S(t * 9), -188 + 10 * C(t * 9)], { kind: "open", angle: -4, size: 0.96 });
      hCone.back(d);
      drawStrawberryCone(d, -48, -178, 0.56);
      armTo(d, jt.a, hCone, { far: true, bend: -1, elbow: [jt.a[0] - 20, jt.a[1] + 38] });
      hCone.front(d);
      armTo(d, jt.b, hGrope, { elbow: [jt.b[0] + 24, jt.b[1] + 22] });
      hGrope.draw(d);
    }, 1.26);
  },

  sh08_kinh_follows_grope_end(d, t) {
    drawStorefront(d, 1.0, false);
    const teu = actor(0, t, 56, 0, 0, { open: 64, smile: 72, look: 58 });
    const kinh = actor(1, t, 56, 0, 0, { open: 58, smile: 84, arch: 44, look: 58 });
    d.tr(345, 1390, 0, () => {
      const jk = solve(kinh);
      drawSide(d, kinh, jk, { hideArms: [1] });
      const hg = grip([78 + 14 * S(t * 8 + 1), -188 + 10 * C(t * 8 + 1)], { kind: "open", angle: -4, size: 0.94 });
      armTo(d, jk.b, hg, { elbow: [jk.b[0] + 24, jk.b[1] + 22] });
      hg.draw(d);
    }, 1.24);
    d.tr(665, 1390, 0, () => {
      const jt = solve(teu);
      drawSide(d, teu, jt, { hideArms: [0, 1] });
      const hCone = grip([-46, -158], { kind: "hold", angle: 165, flip: true, size: 0.92, close: 1 });
      const hGrope = grip([78 + 14 * S(t * 8), -188 + 10 * C(t * 8)], { kind: "open", angle: -4, size: 0.94 });
      hCone.back(d);
      drawStrawberryCone(d, -48, -178, 0.56);
      armTo(d, jt.a, hCone, { far: true, bend: -1, elbow: [jt.a[0] - 20, jt.a[1] + 38] });
      hCone.front(d);
      armTo(d, jt.b, hGrope, { elbow: [jt.b[0] + 24, jt.b[1] + 22] });
      hGrope.draw(d);
    }, 1.24);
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
console.log("ALL EP12-V2 CLIPS DONE!");
