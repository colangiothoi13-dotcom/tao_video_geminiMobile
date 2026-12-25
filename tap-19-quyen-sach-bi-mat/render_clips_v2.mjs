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
    breathe: 1.15 * S(t * 2.8),
    f: { smile: 26, open: 65, look: Math.sign(yaw || 1) * 48, ...f },
  });
  return p;
}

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

function mapleLeaf(d, x, y, r = 9, rot = 16) {
  d.tr(x, y, rot, () => {
    d.poly(
      [
        [-0.8, 0.2], [-1, -0.3], [-0.53, -0.28], [-0.48, -0.65], [-0.24, -0.48],
        [0, -1], [0.27, -0.47], [0.62, -0.63], [0.53, -0.26], [1, -0.28],
        [0.7, 0.28], [0.8, 0.47], [0.1, 0.48], [0, 0.59], [-0.7, 0.45],
      ],
      "#c94a27", "#8e3626", 0.09
    );
    d.line([0, 0.9], [0, -0.54], "#ffcf65", 0.09);
  }, r);
}

function drawTeaTable(d, y = -124) {
  d.box(-640, y, 1280, 450, grad(d, y, 200, "#cb8757", "#954333"), 0);
  d.line([-630, y], [630, y], "#713922", 2.2);
}

function drawRecipeBook(d, x, y, showLeaf = true, opened = false, s = 1) {
  d.tr(x, y, 0, () => {
    d.oval(0, 14, 48, 7, "rgba(57,26,34,0.28)");
    if (!opened) {
      d.box(-38, -16, 76, 30, "#84452b", 4, "#3a2531", 2.2);
      d.box(-34, -14, 68, 22, "#ffedbd", 2, "#c29f63", 1.2);
      label(d, 0, -3, "PHỞ", 10, "#65392c");
      if (showLeaf) mapleLeaf(d, 34, -4, 9.5, 28);
    } else {
      d.box(-54, -22, 108, 44, "#84452b", 4, "#3a2531", 2.2);
      d.box(-50, -20, 100, 38, "#ffedbd", 2, "#c29f63", 1.2);
      d.line([0, -20], [0, 18], "#ac7e55", 1.4);
      label(d, -25, -8, "PHỞ", 8.5, "#65392c");
      label(d, 25, -8, "BÍ QUYẾT", 7.2, "#65392c");
      for (let i = 0; i < 3; i++) {
        d.line([-42, 2 + i * 5], [-10, 2 + i * 5], "#c69c68", 1.3);
        d.line([10, 2 + i * 5], [42, 2 + i * 5], "#c69c68", 1.3);
      }
    }
  }, s);
}

function drawJuiceGlass(d, x, y, s = 1) {
  d.tr(x, y, 0, () => {
    d.poly([[-12, -34], [12, -34], [9, 0], [-9, 0]], "#fde68a", "#92400e", 1.8);
    d.poly([[-10, -24], [10, -24], [8, -2], [-8, -2]], "#f97316");
    d.oval(0, -24, 10, 2.5, "#fb923c");
  }, s);
}

// Shot 1: Chú Tư freezes spotting upside-down recipe book with red maple leaf peeking out
function sh01(d, t, dur) {
  const freeze = easeIn(t, 0.5, 1.5);
  const chu = actor(4, t, 56, 6 * freeze, 6 * freeze, {
    open: 86 * blink(t, 2.1),
    brow: 54 * freeze,
    smile: -18 * freeze,
    mouth: 28 * freeze,
    look: 68,
    down: 76,
  });
  chu.x = -56;
  const jc = solve(chu);
  camera(d, { x: 8, y: -206, scale: 3.15 }, { x: 34, y: -152, scale: 5.2 }, easeIn(t, 2.5, dur - 0.4), () => {
    drawSide(d, chu, jc);
    drawTeaTable(d, -124);
    drawRecipeBook(d, 56, -130, true, false, 1.15);
  });
}

// Shot 2: Two suspects — Tếu holding orange juice (clean white shirt), Kính wiping glasses (red maple leaf on blue sleeve!)
function sh02(d, t, dur) {
  const teu = actor(0, t, 46, 0, 2 * S(t * 2), { open: 68 * blink(t, 1.8), smile: 44, look: 52, down: 35 });
  teu.x = -108;
  const ju = solve(teu);
  const hJuice = grip([teu.x + 36, -152], { kind: "hold", angle: 8, size: 0.9, close: 1 });

  const kinh = actor(1, t, -54, 4, -4, { open: 64 * blink(t, 2.5), smile: 12, look: -58, down: 68 });
  kinh.x = 108;
  const jk = solve(kinh);
  const wipe = 5 * S(t * 9);
  const hCloth = grip([kinh.x - 36 + wipe, -156], { kind: "pinch", angle: 170, flip: true, size: 0.88, close: 1 });

  camera(d, { x: 0, y: -204, scale: 2.55 }, { x: 4, y: -198, scale: 2.72 }, easeIn(t, 0.3, dur - 0.3), () => {
    drawSide(d, teu, ju, { hideArms: [0] });
    drawSide(d, kinh, jk, { hideArms: [1] });
    // Locked red maple leaf clue on Kính's blue sleeve/chest!
    mapleLeaf(d, kinh.x - 16, -168, 6.2, -24);
    drawTeaTable(d, -124);
    drawRecipeBook(d, -4, -130, true, false, 0.92);
    hJuice.back(d);
    drawJuiceGlass(d, teu.x + 38, -136, 1.0);
    armTo(d, ju.a, hJuice, { elbow: [ju.a[0] + 10, ju.a[1] + 40] });
    hJuice.front(d);
    hCloth.back(d);
    d.box(kinh.x - 46 + wipe, -166, 18, 14, "#f8fafc", 3, "#64748b", 1.2);
    armTo(d, jk.b, hCloth, { bend: -1, elbow: [jk.b[0] - 12, jk.b[1] + 42] });
    hCloth.front(d);
  });
}

// Shot 3: Balcony window — red maple leaves blowing outside closed glass door
function sh03(d, t, dur) {
  camera(d, { x: 0, y: -200, scale: 3.1 }, { x: 16, y: -200, scale: 3.35 }, easeIn(t, 0.2, dur - 0.2), () => {
    // Closed glass balcony door frame
    d.box(-128, -360, 256, 236, "rgba(186,230,253,0.42)", 6, "#5c341d", 5);
    d.line([0, -360], [0, -124], "#5c341d", 5);
    // Falling red maple leaves outside glass
    for (let i = 0; i < 8; i++) {
      const f = (t * 0.35 + i * 0.14) % 1;
      const lx = -100 + ((i * 47 + t * 28) % 200);
      const ly = -345 + f * 210;
      mapleLeaf(d, lx, ly, 7.5 + (i % 3) * 1.6, i * 40 + t * 55);
    }
    // Glass shine lines showing window is sealed shut
    d.line([-95, -330], [-45, -240], "rgba(255,255,255,0.55)", 4);
    d.line([30, -320], [85, -220], "rgba(255,255,255,0.55)", 4);
    drawTeaTable(d, -124);
    drawRecipeBook(d, 68, -130, true, false, 0.9);
  });
}

// Shot 4: Tếu waves hand (open) defending himself — clean white shirt!
function sh04(d, t, dur) {
  const wave = 10 * S(t * 14);
  const teu = actor(0, t, 42, -2, 3 * S(t * 7), { open: 74 * blink(t, 1.5), brow: 38, smile: -8, mouth: 32 * (0.5 + 0.5 * S(t * 9)), look: 52, down: 18 });
  teu.x = -12;
  const ju = solve(teu);
  const hWave = grip([teu.x + 56 + wave, -198], { kind: "open", angle: -24 + wave, size: 1.0 });
  const hJuice = grip([teu.x - 42, -148], { kind: "hold", angle: 170, flip: true, size: 0.9, close: 1 });

  camera(d, { x: 0, y: -210, scale: 3.45 }, { x: 0, y: -210, scale: 3.7 }, easeIn(t, 0.2, dur - 0.2), () => {
    drawSide(d, teu, ju, { hideArms: [0, 1] });
    drawTeaTable(d, -124);
    hJuice.back(d);
    drawJuiceGlass(d, teu.x - 44, -132, 1.0);
    armTo(d, ju.b, hJuice, { far: true, bend: -1, elbow: [ju.b[0] - 26, ju.b[1] + 42] });
    hJuice.front(d);
    armTo(d, ju.a, hWave, { elbow: [ju.a[0] + 24, ju.a[1] + 32] });
    hWave.draw(d);
  });
}

// Shot 5: Na strolls cleanly (`applyV3Gait` + `faceSide`), scanning from Tếu to Kính
function sh05(d, t, dur) {
  const walkU = easeIn(t, 0.1, 2.8);
  const na = body(2, t * 0.25);
  if (walkU < 0.99) {
    applyV3Gait(na, t * 4.8, "di");
    faceSide(na, 64, { feet: false });
  } else {
    faceSide(na, 56);
    na.lean = 6;
  }
  na.x = between([-148, 0], [-98, 0], walkU)[0];
  na.f = { open: 70 * blink(t, 1.9), smile: 18, brow: 16, look: 70, down: 46 };
  const jn = solve(na);

  const kinh = actor(1, t, -58, 0, -2, { open: 68 * blink(t, 2.7), smile: 8, look: -62, down: 42 });
  kinh.x = 122;
  const jk = solve(kinh);

  camera(d, { x: -18, y: -206, scale: 2.7 }, { x: 18, y: -200, scale: 2.95 }, easeIn(t, 0.3, dur - 0.3), () => {
    drawSide(d, na, jn);
    drawSide(d, kinh, jk);
    mapleLeaf(d, kinh.x - 16, -168, 6.2, -24);
    drawTeaTable(d, -124);
  });
}

// Shot 6: ECU — Tếu's clean white sleeve vs Kính's blue sleeve with the red maple leaf!
function sh06(d, t, dur) {
  const z = easeIn(t, 1.8, 3.6);
  const teu = actor(0, t, 46, 0, 0, { open: 68, smile: 38, look: 52, down: 28 });
  teu.x = -86;
  const ju = solve(teu);
  const kinh = actor(1, t, -54, 4, -4, { open: 72, smile: -6, look: -56, down: 68 });
  kinh.x = 68;
  const jk = solve(kinh);

  const wide = { x: -8, y: -190, scale: 3.1 };
  const tight = { x: kinh.x - 16, y: -168, scale: 7.4 };
  camera(d, wide, tight, z, () => {
    drawSide(d, teu, ju);
    drawSide(d, kinh, jk);
    mapleLeaf(d, kinh.x - 16, -168, 6.6, -24);
    if (z > 0.7) {
      d.oval(kinh.x - 16, -168, 13, 13, null, "#dc2626", 2.2);
    }
    drawTeaTable(d, -124);
  });
}

// Shot 7: Kính freezes wiping glasses, looks down at sleeve and blushes bright red
function sh07(d, t, dur) {
  const lookDown = easeIn(t, 0.5, 1.4);
  const blush = easeIn(t, 1.4, 2.4);
  const kinh = actor(1, t, -46 + 10 * lookDown, 6 * lookDown, 12 * lookDown, {
    open: 92,
    brow: 54 * lookDown,
    smile: -34 * blush,
    mouth: 24 * blush,
    blush: 0.9 * blush,
    look: -36,
    down: 35 + 60 * lookDown,
  });
  kinh.x = 0;
  const jk = solve(kinh);
  const hFreeze = grip([kinh.x - 36, -162], { kind: "pinch", angle: 170, flip: true, size: 0.94, close: 1 });

  camera(d, { x: 0, y: -220, scale: 3.8 }, { x: 0, y: -225, scale: 4.3 }, easeIn(t, 0.3, dur - 0.3), () => {
    drawSide(d, kinh, jk, { hideArms: [1] });
    mapleLeaf(d, kinh.x - 16, -168, 6.4, -24);
    armTo(d, jk.b, hFreeze, { bend: -1, elbow: [jk.b[0] - 12, jk.b[1] + 40] });
    hFreeze.draw(d);
  });
}

// Shot 8: Kính confesses shyly with sheepish open hands & steam pho bowl thought
function sh08(d, t, dur) {
  const kinh = actor(1, t, -48, 4, 5, { open: 62 * blink(t, 2.2), smile: 18, blush: 0.55, look: -52, down: 42 });
  kinh.x = 104;
  const jk = solve(kinh);
  const chu = actor(4, t, 52, 0, 2, { open: 66 * blink(t, 1.6), smile: 62, look: 58, down: 24 });
  chu.x = -104;
  const jc = solve(chu);

  camera(d, { x: 0, y: -255, scale: 2.38 }, { x: 0, y: -248, scale: 2.52 }, easeIn(t, 0.3, dur - 0.3), () => {
    drawSide(d, chu, jc);
    drawSide(d, kinh, jk);
    mapleLeaf(d, kinh.x - 16, -168, 6.0, -24);
    drawTeaTable(d, -124);
    drawRecipeBook(d, -4, -130, true, false, 0.95);
    // Thought bubble of steaming pho bowl cleanly ABOVE Kính's head & hairs!
    d.oval(104, -445, 42, 26, "rgba(255,251,235,0.96)", "#78350f", 2.2);
    d.path([[88, -444], [92, -428, 116, -428, 120, -444]], "#395759", 1.8, "#83c1bb", true);
    d.oval(104, -444, 16, 4.2, "#d68336", "#515148", 1.2);
  });
}

// Shot 9: Directly use gold-standard shots[19] from mau-goc-nghieng-tay/canh.mjs!
function sh09(d, t) {
  const sc = TIMINGS.scenes.find((s) => s.id === "sh09_chutu_laugh_ms");
  shots[19](d, sc.start + t);
}

// Shot 10: Warm tea-room ending — Chú Tư laughing with open recipe book, Kính smiling happily, Na winking
function sh10(d, t, dur) {
  const chu = actor(4, t, 46 - 40 * easeIn(t, 0.5, 2.2), 0, 2.5 * S(t * 10), {
    open: 15,
    arch: 95,
    smile: 94,
    mouth: 32,
    look: 18,
    down: 18,
  });
  chu.x = -128;
  const jc = solve(chu);

  const kinh = actor(1, t, -48, 2, -2, { open: 76 * blink(t, 1.9), smile: 86, look: -56, down: 32 });
  kinh.x = 128;
  const jk = solve(kinh);

  const na = actor(2, t, -18, 0, 2, { open: 70, wink: 100 * easeIn(t, 1.4, 2.0), smile: 88, look: 0, down: 12 });
  na.x = 0;
  na.y = -118;

  camera(d, { x: 0, y: -215, scale: 2.38 }, { x: 0, y: -206, scale: 2.22 }, easeIn(t, 0.3, dur - 0.3), () => {
    drawSide(d, na);
    drawSide(d, chu, jc);
    drawSide(d, kinh, jk);
    drawTeaTable(d, -124);
    drawRecipeBook(d, 0, -132, false, true, 1.05);
    mapleLeaf(d, -84, -108, 7.5, -18);
  });
}

const SCENES = {
  sh01_notebook_clue_hook: sh01,
  sh02_two_suspects_ws: sh02,
  sh03_balcony_wind_ms: sh03,
  sh04_teu_alibi_cu: sh04,
  sh05_na_inspect_ots: sh05,
  sh06_sleeve_leaf_ecu: sh06,
  sh07_kinh_blush_cu: sh07,
  sh08_kinh_confess_ms: sh08,
  sh09_chutu_laugh_ms: sh09,
  sh10_tea_room_end: sh10,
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
console.log("ALL EP19-V2 CLIPS DONE!");
