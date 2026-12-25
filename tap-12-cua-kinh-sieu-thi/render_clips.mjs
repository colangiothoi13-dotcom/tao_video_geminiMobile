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

function applyV3Gait(p, phase, kind = "di") {
  const running = kind === "chay" || kind === "rut";
  const T = ((phase / tau) % 1 + 1) % 1;
  const a2 = C(phase);
  const m = running ? 67 : 46;
  const foot = (t2) => {
    const z = t2 % 1;
    const b2 = running ? 0.36 : 0.5;
    return z < b2
      ? [m * (1 - (2 * z) / b2), -7]
      : [-m * C((pi * (z - b2)) / (1 - b2)), -7 - (running ? 60 : 23) * S((pi * (z - b2)) / (1 - b2))];
  };
  p.y = -105 + (running ? 13 : 5) * C(2 * phase);
  p.lean = running ? 13 : 4;
  p.tilt = 2 * a2;
  p.L = add(foot(T), -15, 0);
  p.R = add(foot(T + 0.5), 15, 0);
  p.knee = [1, 1];
  p.dir = 1;
  swingArms(p, phase, kind);
}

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

function drawSweatDrop(D, x, y, slide = 0, scale = 1.0) {
  const { tr, path: pth, dot } = D;
  tr(x, y + slide * 24, 0, () => {
    pth([[0, -16], [12, 2, 10, 14, 0, 16], [-10, 14, -12, 2, 0, -16]], "#181512", 3.5, "#67d2f0", true);
    dot(-3, 4, 3.2, "#ffffff");
  }, scale);
}

// Supermarket glass entrance: side fixed glass + center sliding doors + overhead IR sensor + welcome mat!
function drawSupermarketDoor(D, openFrac = 0, sensorActive = false, showCone = false, highlightSide = false) {
  const { g, box, path: pth, oval, label } = D;
  // Interior ice-cream freezer visible through doorway
  box(110, 560, 860, 755, "#fef9c3", 0, "#0f172a", 8);
  // Colorful store shelves inside
  box(150, 740, 220, 42, "#fb7185", 6, "#881337", 4);
  box(150, 845, 220, 42, "#38bdf8", 6, "#0c4a6e", 4);
  // Ice-cream freezer on right inside
  box(665, 920, 260, 190, "#f8fafc", 14, "#0284c7", 6);
  box(690, 945, 70, 54, "#f472b6", 8);
  box(775, 945, 70, 54, "#facc15", 8);
  box(855, 945, 50, 54, "#4ade80", 8);
  label("KEM", 795, 1060, 32, "#0284c7");

  // Left & Right fixed glass walls
  box(110, 560, 175, 755, "rgba(186,230,253,0.42)", 0, "#334155", 8);
  box(795, 560, 175, 755, highlightSide ? "rgba(254,202,202,0.55)" : "rgba(186,230,253,0.42)", 0, highlightSide ? "#dc2626" : "#334155", 8);
  // Diagonal glass reflection streaks on fixed right panel
  pth([[825, 640], [935, 760]], "rgba(255,255,255,0.62)", 14);
  pth([[845, 725], [925, 815]], "rgba(255,255,255,0.42)", 9);

  // Center sliding doors (slide outward by openFrac * 210px)
  const slide = openFrac * 215;
  box(285 - slide, 560, 255, 755, "rgba(186,230,253,0.52)", 0, "#0f766e", 8);
  box(540 + slide, 560, 255, 755, "rgba(186,230,253,0.52)", 0, "#0f766e", 8);
  // Reflection on sliding doors
  pth([[320 - slide, 645], [415 - slide, 760]], "rgba(255,255,255,0.55)", 12);
  pth([[585 + slide, 645], [680 + slide, 760]], "rgba(255,255,255,0.55)", 12);

  // Outer aluminum frame
  box(96, 520, 888, 44, "#1e293b", 8, "#020617", 6);
  // Black IR motion sensor box mounted center top of frame
  box(430, 492, 220, 56, "#0f172a", 14, "#334155", 5);
  oval(540, 520, 14, 14, sensorActive ? "#22c55e" : "#ef4444", "#ffffff", 3);

  // Perspective black welcome mat centered in front of sliding doors
  pth([[310, 1320], [770, 1320], [835, 1425], [245, 1425]], "#0f172a", 6, "#1e293b", true);

  // Optional sensor detection cone!
  if (showCone) {
    g.save();
    g.beginPath();
    g.moveTo(540, 545);
    g.lineTo(275, 1415);
    g.lineTo(805, 1415);
    g.closePath();
    g.fillStyle = sensorActive ? "rgba(34, 197, 94, 0.24)" : "rgba(56, 189, 248, 0.22)";
    g.fill();
    g.setLineDash([16, 12]);
    g.strokeStyle = sensorActive ? "#16a34a" : "#0284c7";
    g.lineWidth = 6;
    g.stroke();
    g.restore();
  }
}

function drawIceCream(D, x, y, col = "#f472b6", s = 1) {
  const { tr, box, path: pth } = D;
  tr(x, y, 0, () => {
    box(-7, 20, 14, 42, "#d97706", 5, "#78350f", 3);
    box(-26, -34, 52, 58, col, 22, "#1e293b", 4);
    pth([[-12, -18], [-12, 8]], "rgba(255,255,255,0.45)", 6);
  }, s);
}

function drawImpactStars(D, cx, cy, a) {
  if (a <= 0.02) return;
  const { g, line, label } = D;
  g.save();
  g.globalAlpha = a;
  for (let k = 0; k < 8; k++) {
    const ang = (k / 8) * Math.PI * 2;
    line([cx + Math.cos(ang) * 44, cy + Math.sin(ang) * 44], [cx + Math.cos(ang) * 105, cy + Math.sin(ang) * 105], "#ef4444", 10);
  }
  label("BỐP!", cx, cy - 235, 64, "#dc2626");
  g.restore();
}

function drawPill(D, txt, cx, cy, bg = "#0f172a", fg = "#fef08a", border = "#fef08a", size = 34) {
  const { box, label } = D;
  const w = Math.max(220, txt.length * (size * 0.62) + 52);
  box(cx - w / 2, cy - size * 0.85, w, size * 1.7, bg, 999, border, 5);
  label(txt, cx, cy + 4, size, fg);
}

function renderClip(sceneId, dur, drawFn) {
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");
  const fps = 30;
  const frames = Math.max(1, Math.round(dur * fps));
  const outPath = path.join(OUT_CLIPS, `${sceneId}.webm`);

  return new Promise((resolve, reject) => {
    const ff = spawn(FFMPEG, [
      "-y", "-hide_banner", "-loglevel", "error",
      "-f", "rawvideo", "-pix_fmt", "rgba",
      "-s", `${W}x${H}`, "-r", String(fps), "-i", "-",
      "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p",
      "-b:v", "0", "-crf", "27", "-deadline", "realtime", "-cpu-used", "6", "-auto-alt-ref", "0", "-an",
      outPath,
    ]);
    ff.on("error", reject);
    ff.stderr.on("data", (d) => process.stderr.write(d));
    const done = new Promise((res) => ff.on("close", res));

    (async () => {
      for (let i = 0; i < frames; i++) {
        const t = i / fps;
        ctx.clearRect(0, 0, W, H);
        const D = pencil(ctx);
        drawFn(D, t, dur);
        const buf = canvas.data();
        if (!ff.stdin.write(buf)) await once(ff.stdin, "drain");
      }
      ff.stdin.end();
      const rc = await done;
      if (rc !== 0) reject(new Error(`${sceneId} ffmpeg rc=${rc}`));
      else {
        console.log(`Rendered ${sceneId}.webm (${frames}f, ${dur.toFixed(3)}s)`);
        resolve();
      }
    })().catch(reject);
  });
}

const SCENES = {
  // 01: Hook — Na passes smoothly through open center, then Tếu slams right side glass!
  sh01_door_bonk_hook(D, t) {
    const open = pulse(t, 0.1, 0.5, 1.35, 1.75);
    const bonk = smooth(t, 1.95, 2.15);
    drawSupermarketDoor(D, open, open > 0.2, false, bonk > 0.3);
    if (t < 1.65) {
      const na = body(2, t);
      applyV3Gait(na, t * 6.0, "di");
      na.f = { open: 64, smile: 62 };
      drawActor(D, na, mix(460, 540, t / 1.65), mix(1390, 1280, t / 1.65), mix(1.08, 0.85, t / 1.65), false, true);
    }
    const teu = body(0, t);
    const tx = t < 2.0 ? mix(180, 845, ease(Math.min(1, t / 2.0))) : 845 - Math.sin((t - 2.0) * 14) * 18 * Math.exp(-(t - 2.0) * 3);
    if (t < 2.0) {
      applyV3Gait(teu, t * 11.0, "chay");
      teu.f = { open: 78, smile: 55 };
    } else {
      teu.lean = -16;
      teu.A = [42, -235]; teu.B = [48, -190];
      teu.f = { open: 100, brow: -52, mouth: 80, smile: -48 };
    }
    drawActor(D, teu, tx, 1395, 1.18, false, true);
    if (t >= 2.0) drawImpactStars(D, 875, 1085, Math.exp(-(t - 2.0) * 1.4));
  },

  // 02: OTS behind Kính looking at Tếu rubbing forehead beside glass
  sh02_question_ots(D, t) {
    drawSupermarketDoor(D, 0, false, false, true);
    const teu = body(0, t);
    teu.A = [26, -270];
    teu.f = { open: 72, brow: -40, smile: -35, mouth: 25 };
    drawActor(D, teu, 815, 1385, 1.18, true, true);
    // Kính foreground-left OTS pushing glasses!
    const kinh = body(1, t);
    kinh.A = [32, -250];
    kinh.f = { open: 62, smile: 15, skew: 24 };
    drawActor(D, kinh, 205, 1590, 2.15, false, false);
  },

  // 03: Na strolls center mat -> sensor turns GREEN -> doors glide wide open!
  sh03_na_smooth_pass(D, t) {
    const open = smooth(t, 0.75, 1.55);
    drawSupermarketDoor(D, open, t > 0.6, true, false);
    const na = body(2, t);
    applyV3Gait(na, t * 5.6, "di");
    na.f = { open: 64, smile: 68 };
    const u = ease(Math.min(1, t / 3.2));
    drawActor(D, na, mix(360, 540, u), mix(1425, 1265, u), mix(1.22, 0.88, u), false, true);
  },

  // 04: Tếu spots ice-cream freezer inside & sprints along far right edge!
  sh04_teu_icecream_dash(D, t) {
    drawSupermarketDoor(D, 0, false, false, true);
    const teu = body(0, t);
    applyV3Gait(teu, t * 11.5, "chay");
    teu.f = { open: 84, look: 55, smile: 72, arch: 45 };
    drawActor(D, teu, mix(260, 845, smooth(t, 0.1, 3.2)), 1400, 1.20, false, true);
  },

  // 05: Macro Impact ECU — Tếu's face pressed against reflective glass!
  sh05_glass_bonk_ecu(D, t) {
    const recoil = Math.sin(t * 16) * 14 * Math.exp(-t * 2.6);
    const teu = body(0, t);
    teu.A = [-74, -220]; teu.B = [74, -220];
    teu.f = { open: 100, brow: -55, mouth: 85, smile: -50 };
    drawActor(D, teu, 540 + recoil, 1525, 2.24, false, false);
    // Translucent glass pane right in front of face
    D.box(140, 420, 800, 1080, "rgba(186,230,253,0.28)", 16, "#0284c7", 8);
    D.path([[240, 520], [520, 810]], "rgba(255,255,255,0.52)", 18);
    drawImpactStars(D, 540, 825, 0.95);
  },

  // 06: Low Angle looking up as Kính pushes glasses & points at overhead black sensor!
  sh06_kinh_points_sensor(D, t) {
    drawSupermarketDoor(D, 0, false, false, false);
    const kinh = body(1, t);
    const pt = smooth(t, 0.65, 1.35);
    kinh.B = [mix(56, 78, pt), mix(-130, -295, pt)];
    kinh.f = { open: 64, look: 10, smile: 38, skew: 22 };
    drawActor(D, kinh, 345, 1410, 1.32, false, true);
    // Dashed red callout circle right around the overhead sensor!
    if (pt > 0.3) {
      D.g.save();
      D.g.setLineDash([14, 10]);
      D.oval(540, 520, 145, 58, null, "#ef4444", 8);
      D.g.restore();
    }
  },

  // 07: In-world Sensor Cone view — clear green cone shining straight onto center welcome mat!
  sh07_sensor_cone_ecu(D, t) {
    const pulseOn = (Math.floor(t * 2.5) % 2) === 0;
    drawSupermarketDoor(D, 0.35, true, true, false);
    drawPill(D, "VÙNG CẢM BIẾN", 540, 960, "#065f46", "#d1fae5", "#34d399", 36);
    if (pulseOn) {
      D.oval(540, 520, 24, 24, "rgba(34,197,94,0.45)");
    }
  },

  // 08: High Top-Down POV — Welcome mat center (GREEN) vs Tếu running outside on right glass (RED)!
  sh08_outside_zone_top(D, t) {
    // Glass track line across top of mat
    D.box(80, 585, 920, 26, "#0f172a", 6);
    D.box(260, 580, 560, 36, "#0284c7", 8);
    // Green semicircle detection zone right in front of sliding doors
    D.oval(540, 860, 265, 215, "rgba(34,197,94,0.34)", "#16a34a", 8);
    D.label("VÙNG QUÉT", 540, 860, 38, "#065f46");
    // Red out-of-zone box on far right!
    D.g.save();
    D.g.setLineDash([14, 10]);
    D.box(805, 645, 220, 420, "rgba(239,68,68,0.22)", 18, "#dc2626", 8);
    D.g.restore();
    D.label("NGOÀI TẦM!", 915, 725, 28, "#991b1b");
    // Tếu walking straight into red side zone!
    const teu = body(0, t);
    teu.f = { open: 84, brow: -35, smile: -25 };
    drawActor(D, teu, 895, mix(1240, 995, smooth(t, 0.2, 2.2)), 0.92, true, true);
  },

  // 09: Tip — Chú Tư demonstrates stepping straight onto center mat -> doors open!
  sh09_center_mat_tip(D, t) {
    const open = smooth(t, 0.8, 1.65);
    drawSupermarketDoor(D, open, t > 0.65, true, false);
    const chuTu = body(4, t);
    applyV3Gait(chuTu, t * 5.2, "di");
    chuTu.f = { open: 64, smile: 72, arch: 40 };
    drawActor(D, chuTu, 540, mix(1425, 1300, smooth(t, 0, 2.8)), mix(1.18, 0.96, smooth(t, 0, 2.8)), false, true);
    drawPill(D, "BƯỚC GIỮA THẢM!", 540, 385, "#065f46", "#fef08a", "#34d399", 36);
  },

  // 10: Reaction CU — Tếu scratches behind head sheepishly + sweat drop
  sh10_teu_rub_head_cu(D, t) {
    drawSupermarketDoor(D, 0, false, false, false);
    const teu = body(0, t);
    teu.A = [-24, -285 + S(t * 14) * 8];
    teu.behind = [true, false];
    teu.f = { open: 56, brow: -22, smile: 38, arch: 42 };
    drawActor(D, teu, 540, 1525, 2.15, false, false);
    drawSweatDrop(D, 745, 765, (t * 0.9) % 1, 1.45);
  },

  // 11: Depth Walk-In — Tếu & Kính walk together straight through center open doors!
  sh11_walk_in_together(D, t) {
    const open = smooth(t, 0.2, 0.95);
    drawSupermarketDoor(D, open, true, true, false);
    const u = smooth(t, 0, 2.4);
    const teu = body(0, t);
    const kinh = body(1, t);
    applyV3Gait(teu, t * 6.0, "di");
    applyV3Gait(kinh, t * 6.0 + 1.4, "di");
    teu.f = { open: 68, smile: 80, arch: 45 };
    kinh.f = { open: 64, smile: 72 };
    drawActor(D, teu, mix(400, 440, u), mix(1435, 1280, u), mix(1.20, 0.90, u), false, true);
    drawActor(D, kinh, mix(680, 640, u), mix(1435, 1280, u), mix(1.20, 0.90, u), true, true);
  },

  // 12: Warm Asymmetric Interior Finale — holding ice-cream pops smiling!
  sh12_icecream_end(D, t) {
    // Ice-cream freezer in background left, well clear of Tếu!
    D.box(45, 975, 255, 230, "#f8fafc", 18, "#0284c7", 6);
    D.label("KEM MÁT", 172, 1090, 30, "#0284c7");
    const teu = body(0, t);
    teu.B = [82, -210 + S(t * 6) * 10];
    teu.f = { open: 68, smile: 88, arch: 55, teeth: 45 };
    const kinh = body(1, t);
    kinh.B = [82, -210 - S(t * 6) * 10];
    kinh.f = { open: 64, smile: 78 };
    drawActor(D, teu, 445, 1410, 1.40, false, true);
    drawActor(D, kinh, 805, 1385, 1.30, true, true);
    drawIceCream(D, 570, 1110 + S(t * 6) * 10, "#f472b6", 1.15);
    drawIceCream(D, 685, 1110 - S(t * 6) * 10, "#38bdf8", 1.10);
  },
};

const filter = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (filter.length && !filter.includes(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP12 CLIPS DONE!");
