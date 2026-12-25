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
const INK = "#241b25";
const blink = (t, b) => 1 - easeIn(t, b - 0.08, b) * easeIn(-t, -b - 0.11, -b);

function grad(d, y, h, a, b) {
  const fill = d.g.createLinearGradient(0, y, 0, y + h);
  fill.addColorStop(0, a);
  fill.addColorStop(1, b);
  return fill;
}

function label(d, x, y, text, size, color = INK) {
  const g = d.g;
  g.save();
  g.fillStyle = color;
  g.font = `${size}px Viet`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, x, y);
  g.restore();
}

function actor(i, t, yaw, lean = 0, tilt = 0, f = {}) {
  const p = faceSide(body(i, t * 0.25), yaw);
  Object.assign(p, {
    lean,
    tilt,
    breathe: 1.15 * S(t * 3),
    f: { smile: 26, open: 65, look: Math.sign(yaw || 1) * 48, ...f },
  });
  return p;
}

function drawWood(d, y = -124) {
  d.box(-640, y, 1280, 450, grad(d, y, 200, "#edb97b", "#ce834c"), 0);
  d.line([-630, y], [630, y], "#9a5539", 2.2);
  for (let i = 0; i < 6; i++) {
    const h = y + 14 + i * 20;
    d.line([-600, h], [600, h], "rgba(128,62,42,0.18)", 1.2);
  }
}

function drawJar(d, x, y, lidOffY = 0, lidRot = 0, s = 1) {
  d.tr(x, y, 0, () => {
    d.oval(0, 34, 34, 6, "rgba(105,43,36,0.28)");
    d.box(-21, -35, 42, 16, "#d1edec", 4, "#493238", 2.4);
    d.box(-28, -27, 56, 61, "#e1eeec", 10, INK, 2.6);
    d.box(-24, -20, 48, 49, grad(d, -20, 47, "#f45558", "#ad1738"), 7, "#8b263c", 1);
    d.box(-20, -11, 40, 30, "#fff5d9", 8, "#b32e46", 1);
    d.path([[0, 14], [-11, 6, -7, -4, 0, -1], [7, -5, 11, 6, 0, 14]], "#aa2537", 1, "#ed4350", true);
    d.tr(0, -37 + lidOffY, lidRot, () => {
      d.box(-26, -7, 52, 15, grad(d, -7, 15, "#ffec82", "#e09a13"), 3, "#612f1d", 2.1);
      d.oval(0, -6, 25, 3.8, "#ffd358", "#80481e", 1.4);
      d.dot(-6, 1, 3.2, "#c2422e", "#fff3a8", 0.8);
    });
  }, s);
}

function drawToast(d, x, y, jamProg = 0, s = 1) {
  d.tr(x, y, 0, () => {
    d.oval(0, 5, 52, 11, "rgba(106,49,31,0.25)");
    d.oval(0, 0, 50, 11, "#fff8de", "#486776", 1.8);
    d.box(-30, -14, 60, 14, "#ffda83", 4, "#b07a3c", 1.8);
    if (jamProg > 0.02) {
      const w = 48 * Math.min(1, jamProg);
      d.box(-24, -13, w, 9, "#e11d48", 3, "#881337", 1.2);
    }
  }, s);
}

function drawBowl(d, x, y, t, s = 1) {
  d.tr(x, y, 0, () => {
    d.oval(0, 0, 40, 8, "#87d2eb", "#334e5f", 2);
    d.path([[-42, 0], [-34, 30, -20, 30, 0, 30], [20, 30, 34, 30, 42, 0], [18, 9, -18, 9, -42, 0]], "#2b4a69", 2, "#fff7e4", true);
    d.path([[-38, 8], [-15, 16, 15, 16, 38, 8]], "#458db7", 2.6);
    for (let k = 0; k < 3; k++) {
      const f = (t * 0.6 + k / 3) % 1;
      d.g.save();
      d.g.globalAlpha = 0.7 * S(pi * f);
      const sx = (k - 1) * 18;
      d.path([[sx, -4 - 36 * f], [sx + 5, -14 - 36 * f, sx - 4, -22 - 36 * f, sx, -30 - 36 * f]], "#fffef4", 1.8);
      d.g.restore();
    }
  }, s);
}

// Shot 1: Tép straining red-faced trying to twist stuck strawberry jam lid
function sh01(d, t, dur) {
  const shake = 2.6 * S(t * 28);
  const tep = actor(3, t, 54, 8 + 0.5 * shake, 6 + shake, {
    open: 18,
    brow: -28,
    tilt: 38,
    smile: -42,
    mouth: 22,
    blush: 0.72,
    look: 64,
    down: 76,
  });
  tep.x = -24;
  const jt = solve(tep);
  const jx = 68, jy = -158;
  const hHold = grip([jx - 22, jy + 8], { kind: "hold", angle: 12, size: 0.96, close: 1 });
  const hCap = grip([jx - 6 + 3 * S(t * 26), jy - 40], { kind: "cap", angle: -4 + 6 * S(t * 26), size: 1.02, close: 1 });

  camera(d, { x: 20, y: -215, scale: 3.3 }, { x: 42, y: -180, scale: 4.5 }, easeIn(t, 0.3, dur - 0.3), () => {
    armTo(d, jt.b, hCap, { far: true, elbow: [jt.b[0] + 44, jt.b[1] + 6] });
    drawSide(d, tep, jt, { hideArms: [0, 1] });
    drawWood(d, -124);
    drawToast(d, -72, -110, 0, 1.0);
    hHold.back(d);
    hCap.back(d);
    drawJar(d, jx, jy, 0, 0, 1.0);
    hCap.front(d);
    armTo(d, jt.a, hHold, { elbow: [jt.a[0] + 10, jt.a[1] + 44] });
    hHold.front(d);
  });
}

// Shot 2: Tép slumps aside, Tếu steps in and twists lid until shoulders shake — still stuck!
function sh02(d, t, dur) {
  const swap = easeIn(t, 0.6, 1.8);
  const strain = easeIn(t, 2.0, 2.6);
  const shake = 3.2 * S(t * 26) * strain;

  const tep = actor(3, t, 46, -4, -6, { open: 42, smile: -46, blush: 0.45, look: 55, down: 52 });
  tep.x = between([-42, 0], [-118, 0], swap)[0];
  const jt = solve(tep);

  const teu = actor(0, t, -54 + 4 * S(t * 10) * strain, 8 * strain, -6 + shake, {
    open: 72 * (1 - 0.72 * strain),
    brow: -24 * strain,
    tilt: 32 * strain,
    smile: 42 - 86 * strain,
    mouth: 28 * strain,
    blush: 0.65 * strain,
    look: -64,
    down: 76,
  });
  teu.x = between([132, 0], [54, 0], swap)[0];
  const ju = solve(teu);

  const jx = -12, jy = -158;
  const hHold = grip([jx + 22, jy + 8], { kind: "hold", angle: 168, flip: true, size: 0.96, close: swap });
  const hCap = grip([jx + 4 - 3 * S(t * 24) * strain, jy - 40], { kind: "cap", angle: 184 - 6 * S(t * 24) * strain, flip: true, size: 1.02, close: swap });

  camera(d, { x: 0, y: -210, scale: 2.95 }, { x: 8, y: -190, scale: 3.55 }, easeIn(t, 1.6, dur - 0.3), () => {
    drawSide(d, tep, jt);
    armTo(d, ju.a, hCap, { far: true, bend: -1, elbow: [ju.a[0] - 42, ju.a[1] + 6] });
    drawSide(d, teu, ju, { hideArms: [0, 1] });
    drawWood(d, -124);
    hHold.back(d);
    hCap.back(d);
    drawJar(d, jx, jy, 0, 0, 1.0);
    hCap.front(d);
    armTo(d, ju.b, hHold, { bend: -1, elbow: [ju.b[0] - 10, ju.b[1] + 44] });
    hHold.front(d);
  });
}

// Shot 3 & Shot 4: Directly use gold-standard shots[18] from mau-goc-nghieng-tay/canh.mjs!
function sh03(d, t) {
  const sc = TIMINGS.scenes.find((s) => s.id === "sh03_cosau_warm_bowl");
  shots[18](d, sc.start + t);
}
function sh04(d, t) {
  const sc = TIMINGS.scenes.find((s) => s.id === "sh04_pop_open_ecu");
  shots[18](d, sc.start + t);
}

// Shot 5: Macro ECU — metal lid expands faster than glass neck
function sh05(d, t, dur) {
  const exp = easeIn(t, 1.0, 4.2);
  camera(d, { x: 0, y: -176, scale: 6.2 }, { x: 0, y: -178, scale: 6.8 }, easeIn(t, 0.2, dur - 0.2), () => {
    drawWood(d, -124);
    // Glass jar neck (barely expands)
    d.box(-26, -182, 52, 58, "#d1edec", 6, "#334155", 2.4);
    d.box(-21, -158, 42, 34, "#e11d48", 4);
    // Metal lid expanding outward symmetrically
    const dx = 9 * exp;
    d.box(-31 - dx, -206, 62 + 2 * dx, 24, grad(d, -206, 24, "#ffec82", "#e09a13"), 4, "#612f1d", 2.2);
    // Expansion arrows
    if (exp > 0.1) {
      d.line([-36 - dx, -194], [-54 - dx, -194], "#dc2626", 3);
      d.poly([[-58 - dx, -194], [-49 - dx, -200], [-49 - dx, -188]], "#dc2626");
      d.line([36 + dx, -194], [54 + dx, -194], "#dc2626", 3);
      d.poly([[58 + dx, -194], [49 + dx, -200], [49 + dx, -188]], "#dc2626");
    }
    d.box(-69, -242, 138, 20, "rgba(255,255,255,0.92)", 9, "#991b1b", 1.8);
    label(d, 0, -232, "NẮP KIM LOẠI GIÃN NHANH", 7.4, "#991b1b");
  });
}

// Shot 6: Warm steam melts dried sugar + safety comparison (warm water OK vs boiling water NO)
function sh06(d, t, dur) {
  const melt = easeIn(t, 0.5, 3.0);
  const warn = easeIn(t, 3.6, 4.4);
  camera(d, { x: 0, y: -176, scale: 5.2 }, { x: 0, y: -178, scale: 5.5 }, easeIn(t, 0.2, dur - 0.2), () => {
    drawWood(d, -124);
    drawJar(d, 0, -158, -6 * melt, 0, 1.0);
    // Warm steam softening sticky sugar ring
    for (let k = -2; k <= 2; k++) {
      const f = (t * 0.8 + (k + 2) * 0.2) % 1;
      d.g.save();
      d.g.globalAlpha = 0.7 * S(pi * f);
      d.path([[k * 12, -180 - 28 * f], [k * 12 + 4, -190 - 28 * f, k * 12 - 4, -200 - 28 * f]], "#fef08a", 2);
      d.g.restore();
    }
    if (warn > 0.05) {
      d.g.save();
      d.g.globalAlpha = warn;
      d.box(-88, -248, 82, 26, "#dcfce7", 8, "#15803d", 2);
      label(d, -47, -235, "NƯỚC ẤM: OK", 8.0, "#15803d");
      d.box(6, -248, 82, 26, "#fee2e2", 8, "#b91c1c", 2);
      label(d, 47, -235, "NƯỚC SÔI: TRÁNH", 7.2, "#b91c1c");
      d.g.restore();
    }
  });
}

// Shot 7: Camera close-up (camera + frameHands) of Cô Sáu calmly spreading jam on crisp toast
function sh07(d, t, dur) {
  const z = easeIn(t, 0.2, 1.0) - 0.3 * easeIn(t, dur - 0.8, dur - 0.1);
  const spread = easeIn(t, 0.9, Math.min(dur - 0.6, 3.0));
  const cosau = actor(5, t, 52, 7, 6, { open: 64 * blink(t, 1.4), smile: 84, look: 62, down: 82 });
  cosau.x = -38;
  const jc = solve(cosau);

  const tx = 58, ty = -124;
  const holdToast = grip([tx - 32, ty - 6], { kind: "hold", angle: 12, size: 0.92, close: 1 });
  const knifeX = between([tx - 20, ty - 18], [tx + 24, ty - 18], spread)[0];
  const knifeHand = grip([knifeX + 18, ty - 24], { kind: "pinch", angle: 168, flip: true, size: 0.92, close: 1 });

  const wide = { x: 24, y: -206, scale: 3.3 };
  const tight = frameHands([[tx - 46, ty - 42], [tx + 52, ty + 14]], { margin: 20 });

  camera(d, wide, tight, z, () => {
    armTo(d, jc.b, knifeHand, { far: true, elbow: [jc.b[0] + 54, jc.b[1] + 18] });
    drawSide(d, cosau, jc, { hideArms: [0, 1] });
    drawWood(d, -124);
    holdToast.back(d);
    drawToast(d, tx, ty, spread, 1.15);
    knifeHand.back(d);
    // Butter knife gliding across toast
    d.box(knifeX - 18, ty - 22, 26, 6, "#cbd5e1", 2, "#475569", 1.3);
    d.box(knifeX + 6, ty - 23, 18, 8, "#78350f", 2, "#451a03", 1.3);
    knifeHand.front(d);
    armTo(d, jc.a, holdToast, { elbow: [jc.a[0] + 10, jc.a[1] + 44] });
    holdToast.front(d);
  });
}

// Shot 8: Tép & Tếu staring down at their trembling open hands (well spaced so heads never touch!)
function sh08(d, t, dur) {
  const tr = 2.6 * S(t * 36);
  const tep = actor(3, t, 36, 3, 6, { open: 78 * blink(t, 1.8), smile: -28, mouth: 24, look: 52, down: 84 });
  tep.x = -114;
  const jt = solve(tep);
  const teu = actor(0, t, -36, -3, -6, { open: 82 * blink(t, 2.3), smile: -24, mouth: 28, look: -52, down: 84 });
  teu.x = 114;
  const ju = solve(teu);

  const hTep = grip([tep.x + 36 + tr, -148], { kind: "open", angle: -18, size: 0.94 });
  const hTeu = grip([teu.x - 36 - tr, -148], { kind: "open", angle: 198, flip: true, size: 0.94 });

  camera(d, { x: 0, y: -206, scale: 2.55 }, { x: 0, y: -198, scale: 2.75 }, easeIn(t, 0.2, dur - 0.2), () => {
    drawSide(d, tep, jt, { hideArms: [0] });
    drawSide(d, teu, ju, { hideArms: [1] });
    drawWood(d, -124);
    armTo(d, jt.a, hTep, { elbow: [jt.a[0] + 10, jt.a[1] + 42] });
    hTep.draw(d);
    armTo(d, ju.b, hTeu, { bend: -1, elbow: [ju.b[0] - 10, ju.b[1] + 42] });
    hTeu.draw(d);
  });
}

// Shot 9: Warm kitchen callback — Cô Sáu smiling with jammed toast beside warm water bowl
function sh09(d, t, dur) {
  const turn = easeIn(t, 0.3, 1.4);
  const cosau = actor(5, t, -42 + 38 * turn, 0, 2 * S(t * 3), { open: 66 * blink(t, 1.5), smile: 88, look: 0, down: 18 });
  cosau.x = 0;
  const jc = solve(cosau);
  const hToast = grip([cosau.x + 42, -162], { kind: "hold", angle: 165, flip: true, size: 0.9, close: 0.95 });

  camera(d, { x: 0, y: -210, scale: 3.15 }, { x: 0, y: -206, scale: 2.9 }, easeIn(t, 0.3, dur - 0.2), () => {
    drawSide(d, cosau, jc, { hideArms: [1] });
    drawWood(d, -124);
    drawBowl(d, -74, -138, t, 0.95);
    drawJar(d, 74, -158, -12, -10, 0.85);
    hToast.back(d);
    drawToast(d, cosau.x + 34, -162, 1.0, 0.78);
    armTo(d, jc.b, hToast, { elbow: [jc.b[0] + 22, jc.b[1] + 42] });
    hToast.front(d);
  });
}

const SCENES = {
  sh01_tep_strain_hook: sh01,
  sh02_teu_brag_fail: sh02,
  sh03_cosau_warm_bowl: sh03,
  sh04_pop_open_ecu: sh04,
  sh05_metal_glass_ecu: sh05,
  sh06_sugar_melt_ecu: sh06,
  sh07_jam_spread_ms: sh07,
  sh08_hands_shake_cu: sh08,
  sh09_kitchen_callback_end: sh09,
};

async function renderClip(sid, drawFn) {
  const sc = TIMINGS.scenes.find((s) => s.id === sid);
  const dur = sc.duration;
  const totalFrames = Math.max(1, Math.round(dur * 30));
  const outPath = path.join(OUT_CLIPS, `${sid}.webm`);
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");
  const d = pencil(ctx);

  const ff = spawn(
    FFMPEG,
    [
      "-y", "-hide_banner", "-loglevel", "error",
      "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${W}x${H}`, "-r", "30", "-i", "pipe:0",
      "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p",
      "-b:v", "0", "-crf", "27", "-deadline", "realtime", "-cpu-used", "6", "-auto-alt-ref", "0",
      "-an", outPath,
    ],
    { stdio: ["pipe", "inherit", "inherit"] }
  );

  for (let f = 0; f < totalFrames; f++) {
    const t = f / 30;
    ctx.clearRect(0, 0, W, H);
    drawFn(d, t, dur);
    const buf = Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer);
    if (!ff.stdin.write(buf)) await once(ff.stdin, "drain");
  }
  ff.stdin.end();
  await once(ff, "close");
  console.log(`Rendered ${sid}.webm (${totalFrames}f, ${dur.toFixed(2)}s)`);
}

const only = process.argv.slice(2);
for (const [sid, fn] of Object.entries(SCENES)) {
  if (only.length && !only.includes(sid)) continue;
  await renderClip(sid, fn);
}
console.log("ALL EP18-V2 CLIPS DONE!");
