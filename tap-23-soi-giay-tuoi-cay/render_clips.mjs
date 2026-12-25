import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { once } from "node:events";
import {
  prepare, cast, body, solve, pencil, swingArms,
  add, C, S, pi, tau,
} from "../hanh-dong-v3.mjs";
import {
  faceSide, drawSide, grip, armTo, camera, frameHands, easeIn, between,
} from "../lib_ep_v3/goc-nghieng-tay.mjs";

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
const INK = "#1c1917";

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
  g.font = `900 ${size}px "Be Vietnam Pro", "Segoe UI", sans-serif`;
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
    breathe: 1.2 * S(t * 2.8),
    f: { smile: 26, open: 66, look: Math.sign(yaw || 1) * 42, ...f },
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

// ---------- SHARED GARDEN PATIO PROPS (V3 LOCAL UNITS) ----------
function drawWoodBench(d, y = -118) {
  d.box(-520, y, 1040, 22, grad(d, y, 22, "#d99b66", "#b57442"), 5, "#5c341d", 2.2);
  d.box(-520, y + 22, 1040, 260, grad(d, y + 22, 160, "#c28450", "#8c532b"), 0);
  d.line([-520, y + 22], [520, y + 22], "#6b3e22", 2);
  for (let i = 0; i < 6; i++) {
    const gy = y + 34 + i * 22;
    d.line([-480, gy], [480, gy], "rgba(92,52,29,0.22)", 1.3);
  }
}

function drawRedBrick(d, x, y, s = 1) {
  d.tr(x, y, 0, () => {
    d.oval(0, 14, 46, 6, "rgba(41,24,14,0.28)");
    d.box(-40, -14, 80, 28, "#c2410c", 4, "#431407", 2.2);
    d.box(-38, -14, 76, 8, "#ea580c", 3);
    d.line([-22, -4], [22, -4], "#7c2d12", 1.4);
    d.line([-12, 5], [26, 5], "#7c2d12", 1.2);
  }, s);
}

function drawWaterGlass(d, x, y, fillLevel = 0.84, s = 1) {
  // x,y is bottom center of glass
  d.tr(x, y, 0, () => {
    d.oval(0, 2, 24, 5, "rgba(28,25,23,0.22)");
    // Glass body silhouette
    d.poly([[-22, -62], [22, -62], [17, 0], [-17, 0]], "rgba(224,242,254,0.58)", "#334155", 2.2);
    // Water fill
    const wh = 52 * fillLevel;
    const wy = -4 - wh;
    const topW = 16.5 + 4.3 * (wh / 52);
    d.poly([[-topW, wy], [topW, wy], [15.5, -3], [-15.5, -3]], "#38bdf8");
    d.oval(0, wy, topW, 4.2, "#7dd3fc", "#0284c7", 1.3);
    // Glass rim & highlight
    d.oval(0, -62, 22, 5.2, "rgba(240,249,255,0.45)", "#1e293b", 2);
    d.line([-14, -52], [-11, -10], "rgba(255,255,255,0.72)", 2.4);
  }, s);
}

function drawBasilPot(d, x, y, lush = false, wetSoil = 0, s = 1) {
  // x,y is bottom center of terracotta pot
  d.tr(x, y, 0, () => {
    d.oval(0, 2, 32, 6, "rgba(28,25,23,0.25)");
    // Pot body
    d.poly([[-28, -44], [28, -44], [20, 0], [-20, 0]], "#c25938", "#5c2617", 2.2);
    d.box(-31, -52, 62, 11, "#d96b43", 3, "#5c2617", 2.2);
    // Soil ellipse
    const soilColor = wetSoil > 0.5 ? "#3f2718" : "#6b442a";
    d.oval(0, -52, 26, 5.5, soilColor, "#3f2718", 1.4);
    if (wetSoil > 0.1) {
      d.oval(-4, -52, 14 * Math.min(1, wetSoil), 3.4 * Math.min(1, wetSoil), "#29180e");
    }
    // Stems & leaves
    d.path([[0, -53], [-3, -72, -6, -86]], "#15803d", 3.4);
    d.path([[0, -53], [5, -70, 9, -82]], "#16a34a", 3.2);
    d.oval(-14, -76, 12, 7.5, "#22c55e", "#14532d", 1.8, -0.35);
    d.oval(14, -73, 12, 7.5, "#16a34a", "#14532d", 1.8, 0.35);
    d.oval(-3, -91, 11, 7.2, "#4ade80", "#14532d", 1.8, -0.1);
    if (lush) {
      d.path([[0, -53], [-12, -68, -22, -78]], "#15803d", 2.8);
      d.path([[0, -53], [14, -67, 23, -77]], "#15803d", 2.8);
      d.oval(-25, -83, 12, 7.5, "#4ade80", "#14532d", 1.8, -0.45);
      d.oval(25, -82, 12, 7.5, "#22c55e", "#14532d", 1.8, 0.45);
      d.oval(9, -98, 10, 6.5, "#86efac", "#14532d", 1.8, 0.25);
      // Tiny white-yellow blossom
      d.dot(9, -104, 4.2, "#fef08a", "#ca8a04", 1.2);
      d.dot(-14, -95, 3.6, "#fef08a", "#ca8a04", 1.1);
    }
  }, s);
}

function drawBackpack(d, x, y, s = 1) {
  d.tr(x, y, 0, () => {
    d.box(-26, -56, 52, 56, "#2563eb", 12, "#1e3a8a", 2.4);
    d.box(-19, -28, 38, 22, "#60a5fa", 7, "#1e3a8a", 2);
    d.path([[-12, -56], [-12, -67, 12, -67, 12, -56]], "#1e3a8a", 3.4);
    d.box(-12, -23, 24, 4, "#fde047", 2);
  }, s);
}

function drawTeacup(d, x, y, steamT = 0, s = 1) {
  d.tr(x, y, 0, () => {
    d.oval(0, 2, 18, 4, "rgba(28,25,23,0.22)");
    d.path([[13, -18], [22, -18, 22, -7, 13, -7]], "#78350f", 3);
    d.box(-14, -22, 28, 22, "#fef3c7", 6, "#78350f", 2);
    d.oval(0, -21, 13, 3.2, "#b45309", "#78350f", 1.2);
    for (let k = 0; k < 2; k++) {
      const f = (steamT * 0.7 + k * 0.5) % 1;
      d.g.save();
      d.g.globalAlpha = 0.65 * S(pi * f);
      const sx = -4 + k * 8;
      d.path([[sx, -26 - 22 * f], [sx + 4, -33 - 22 * f, sx - 3, -38 - 22 * f, sx, -44 - 22 * f]], "#ffffff", 1.8);
      d.g.restore();
    }
  }, s);
}

// Draw twisted paper wick bridging glass (gx,gy_rim) to pot soil (px,py_soil)
// wetProgress in [0, 1] animates blue moisture climbing UP out of glass, over crest, and down to pot
function drawWickBridge(d, gx, gyWater, gxRim, gyRim, pxSoil, pySoil, wetProgress = 0) {
  const pts = [];
  const N = 40;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    let x, y;
    if (u < 0.38) {
      // Climbing UP inside glass from water surface to rim
      const k = u / 0.38;
      x = between([gx, gyWater], [gxRim, gyRim], k)[0];
      y = between([gx, gyWater], [gxRim, gyRim], k)[1] - 6 * S(pi * k);
    } else {
      // Arching from rim down into terracotta pot soil
      const k = (u - 0.38) / 0.62;
      const p0 = [gxRim, gyRim];
      const p1 = [(gxRim + pxSoil) * 0.52, gyRim - 14];
      const p2 = [pxSoil, pySoil];
      x = (1 - k) * (1 - k) * p0[0] + 2 * (1 - k) * k * p1[0] + k * k * p2[0];
      y = (1 - k) * (1 - k) * p0[1] + 2 * (1 - k) * k * p1[1] + k * k * p2[1];
    }
    pts.push([x, y]);
  }
  // Base dry white twisted paper outline & core
  d.path(pts, "#64748b", 10.5);
  d.path(pts, "#f8fafc", 7.2);
  // Subtle twist lines
  for (let i = 2; i < N; i += 4) {
    d.line([pts[i][0] - 2.5, pts[i][1] - 2], [pts[i][0] + 2.5, pts[i][1] + 2], "#cbd5e1", 1.1);
  }
  // Wet moisture trail climbing up & over
  if (wetProgress > 0.01) {
    const count = Math.max(2, Math.floor(wetProgress * N));
    const wetPts = pts.slice(0, count + 1);
    d.path(wetPts, "#0284c7", 8.2);
    d.path(wetPts, "#7dd3fc", 4.6);
  }
  return pts;
}

// ---------- 9 SCENE DRAW FUNCTIONS ----------

// Shot 1: Na worried beside basil pot & travel backpack on morning patio
function sh01(d, t, dur) {
  const look1 = easeIn(t, 0.4, 1.3);
  const look2 = easeIn(t, 2.2, 3.2);
  const look3 = easeIn(t, 3.9, 4.8);
  const yaw = -36 + 78 * look1 - 74 * look2 + 12 * look3;
  const eyeLook = (look1 < 0.8 ? 55 : look2 < 0.8 ? -65 : 40);
  const p = actor(2, t, yaw, -4 * look2, -4 + 6 * look1 - 8 * look2, {
    open: 72 * blink(t, 2.0),
    smile: -26,
    brow: 36,
    tilt: -22,
    look: eyeLook,
    down: 68,
  });
  const j = solve(p);
  const wide = { x: 20, y: -195, scale: 3.15 };
  const tight = { x: 18, y: -205, scale: 3.45 };
  camera(d, wide, tight, easeIn(t, 0.3, dur - 0.3), () => {
    drawSide(d, p, j);
    drawWoodBench(d, -118);
    drawBasilPot(d, -58, -118, false, 0, 1.05);
    drawBackpack(d, 108, -118, 1.05);
  });
}

// Shot 2: Chú Tư turns head (-68° -> +52°), places red brick & full water glass higher than pot
function sh02(d, t, dur) {
  const turn = easeIn(t, 0.35, 1.45);
  const yaw = -68 + 120 * turn; // smooth turn across front using Chu Tu's upgraded rig
  const reachGlass = easeIn(t, 1.55, 2.35);
  const liftGlass = easeIn(t, 2.45, 3.55);
  const release = easeIn(t, 3.85, 4.55);

  const chu = actor(4, t, yaw, 4 * liftGlass, 4 * liftGlass, {
    open: 64 * blink(t, 1.1) * (1 - 0.7 * easeIn(t, 0.7, 1.3) * (1 - easeIn(t, 1.5, 2.0))),
    smile: 76,
    look: turn < 0.25 ? 45 : 62,
    down: 45 + 32 * reachGlass,
  });
  chu.x = -76;
  const jc = solve(chu);

  const na = actor(2, t, -54, -2, -3, {
    open: 78 * blink(t, 2.8),
    smile: 10,
    look: -62,
    down: 54,
  });
  na.x = 126;
  const jn = solve(na);

  // Glass starts at (-15, -118) on table, lifted onto brick at (12, -146)
  const brickX = 14, brickY = -132;
  const gx = between([-26, -118], [brickX, brickY - 14], liftGlass)[0];
  const gy = between([-26, -118], [brickX, brickY - 14], liftGlass)[1] - 28 * S(pi * liftGlass);

  const handSpot = between(
    between([jc.a[0] + 18, jc.a[1] + 54], [gx - 18, gy - 26], reachGlass),
    [jc.a[0] + 24, jc.a[1] + 45],
    release
  );
  const handR = grip(handSpot, { kind: "hold", angle: -8 + 14 * liftGlass, size: 0.94, close: reachGlass - release });
  const farSpot = between(
    between([jc.b[0] + 26, jc.b[1] + 46], [gx + 18, gy - 24], reachGlass),
    [jc.b[0] + 18, jc.b[1] + 42],
    release
  );
  const handF = grip(farSpot, { kind: "hold", angle: 168, flip: true, size: 0.86, close: reachGlass - release });

  camera(d, { x: 24, y: -200, scale: 2.75 }, { x: 18, y: -185, scale: 3.1 }, easeIn(t, 1.4, dur - 0.4), () => {
    armTo(d, jc.b, handF, { far: true, elbow: [jc.b[0] + 28, jc.b[1] + 22] });
    drawSide(d, chu, jc, { hideArms: [0, 1] });
    drawSide(d, na, jn);
    drawWoodBench(d, -118);
    drawRedBrick(d, brickX, brickY, 1.0);
    handF.back(d);
    handR.back(d);
    drawWaterGlass(d, gx, gy, 0.86, 1.0);
    handF.front(d);
    armTo(d, jc.a, handR, { elbow: [jc.a[0] + 10, jc.a[1] + 42] });
    handR.front(d);
    drawBasilPot(d, 86, -118, false, 0, 1.0);
  });
}

// Shot 3: Camera close-up (camera + frameHands) of Chú Tư pinching & twisting white paper towel into wick
function sh03(d, t, dur) {
  const z = easeIn(t, 0.25, 1.15) - 0.35 * easeIn(t, dur - 0.9, dur - 0.15);
  const reach = easeIn(t, 0.15, 0.85);
  const twist = easeIn(t, 1.25, Math.min(dur - 0.95, 3.2));
  const chu = actor(4, t, 56, 8, 7, { open: 62 * blink(t, 1.6), smile: 68, look: 60, down: 82 });
  chu.x = -34;
  const jc = solve(chu);

  const cx = 62, cy = -156;
  const halfLen = 28 + 26 * twist; // stretches as it twists into a longer strip
  const rotW = 10 * S(twist * 4 * pi);
  const leftContact = between([12, -162], [cx - halfLen + 4, cy + 2], reach);
  const rightContact = between([110, -168], [cx + halfLen - 4, cy - 2 + rotW * 0.35], reach);

  const hL = grip(leftContact, { kind: "hold", angle: 12, size: 0.96, close: reach });
  const hR = grip(rightContact, { kind: "pinch", angle: 174 + rotW, flip: true, size: 0.98, close: reach });

  const wide = { x: 28, y: -206, scale: 3.3 };
  const tight = frameHands([[cx - 64, cy - 38], [cx + 66, cy + 38]], { margin: 22 });

  camera(d, wide, tight, z, () => {
    armTo(d, jc.b, hR, { far: true, elbow: [jc.b[0] + 58, jc.b[1] + 18] });
    drawSide(d, chu, jc, { hideArms: [0, 1] });
    drawWoodBench(d, -118);
    hL.back(d);
    hR.back(d);
    // Paper towel morphing from wide folded rectangle -> tight twisted rope
    const thick = 26 - 18.5 * twist;
    d.tr(cx, cy, 0, () => {
      d.box(-halfLen, -thick / 2, halfLen * 2, thick, "#f8fafc", Math.min(10, thick * 0.45), "#64748b", 2.2);
      const stripes = 5 + Math.floor(twist * 5);
      for (let k = 0; k < stripes; k++) {
        const sx = -halfLen + 8 + (k / stripes) * (halfLen * 2 - 16);
        d.line([sx, -thick * 0.42], [sx + 7 * twist, thick * 0.42], "#cbd5e1", 1.5);
      }
    });
    hR.front(d);
    armTo(d, jc.a, hL, { elbow: [jc.a[0] + 6, jc.a[1] + 44] });
    hL.front(d);
  });
}

// Shot 4: ECU hand places one end of paper wick into water glass & other end into pot soil, then releases
function sh04(d, t, dur) {
  const z = easeIn(t, 0.2, 0.95) - 0.3 * easeIn(t, dur - 0.85, dur - 0.15);
  const dip = easeIn(t, 0.9, 2.35);
  const rel = easeIn(t, 2.65, 3.45);
  const chu = actor(4, t, 64, 9, 8, { open: 62 * blink(t, 1.5), smile: 64, look: 68, down: 86 });
  chu.x = -62;
  const jc = solve(chu);

  const brickX = 28, brickY = -132;
  const glassX = brickX, glassY = brickY - 14; // bottom at -146, rim at -208
  const potX = 104, potY = -118;               // soil at -170

  // Left hand steadies glass
  const holdGlass = grip([glassX - 20, glassY - 26], { kind: "hold", angle: 8, size: 0.92, close: 1 - 0.7 * rel });
  // Right hand pinches wick & lowers it onto glass rim -> pot soil, then opens & retreats
  const wickDropY = -52 * (1 - dip);
  const pinchPos = between(
    [glassX + 34, glassY - 68 + wickDropY],
    [glassX + 54, glassY - 102],
    rel
  );
  const pinchHand = grip(pinchPos, { kind: "pinch", angle: 162, flip: true, size: 0.94, close: 1 - rel });

  const wide = { x: 24, y: -206, scale: 3.15 };
  const tight = frameHands([[glassX - 38, glassY - 82], [potX + 34, potY - 24]], { margin: 18 });

  camera(d, wide, tight, z, () => {
    armTo(d, jc.b, pinchHand, { far: true, elbow: [jc.b[0] + 62, jc.b[1] + 10] });
    drawSide(d, chu, jc, { hideArms: [0, 1] });
    drawWoodBench(d, -118);
    drawRedBrick(d, brickX, brickY, 1.0);
    holdGlass.back(d);
    drawWaterGlass(d, glassX, glassY, 0.86, 1.0);
    drawBasilPot(d, potX, potY, false, 0, 1.0);
    pinchHand.back(d);
    // Paper wick moves strictly with hand until dip === 1, then stays bridged
    const wetStart = easeIn(t, 2.55, dur);
    drawWickBridge(
      d,
      glassX + 2, glassY - 38 + wickDropY,
      glassX + 18, glassY - 62 + wickDropY,
      potX - 6, potY - 52 + wickDropY,
      0.16 * wetStart
    );
    pinchHand.front(d);
    armTo(d, jc.a, holdGlass, { elbow: [jc.a[0] + 14, jc.a[1] + 42] });
    holdGlass.front(d);
  });
}

// Shot 5: Na skeptical OTS/CU pointing index finger (grip 'point') at dry paper wick
function sh05(d, t, dur) {
  const reach = easeIn(t, 0.45, 1.35);
  const na = actor(2, t, -56, 6 * reach, -6, {
    open: 74 * blink(t, 1.9),
    smile: -18,
    brow: 24,
    tilt: 32,
    look: -66,
    down: 76,
  });
  na.x = 76;
  const jn = solve(na);

  const brickX = -62, brickY = -132;
  const glassX = brickX, glassY = brickY - 14;
  const potX = 16, potY = -118;

  const pt = between([jn.a[0] - 26, jn.a[1] + 44], [glassX + 32, glassY - 78], reach);
  const pointHand = grip(pt, { kind: "point", angle: 168, flip: true, size: 0.98 });

  camera(d, { x: 18, y: -206, scale: 3.35 }, { x: 10, y: -202, scale: 3.7 }, easeIn(t, 0.2, dur - 0.2), () => {
    drawSide(d, na, jn, { hideArms: [0] });
    drawWoodBench(d, -118);
    drawRedBrick(d, brickX, brickY, 1.0);
    drawWaterGlass(d, glassX, glassY, 0.86, 1.0);
    drawBasilPot(d, potX, potY, false, 0, 1.0);
    drawWickBridge(d, glassX + 2, glassY - 38, glassX + 18, glassY - 62, potX - 6, potY - 52, 0.14);
    armTo(d, jn.a, pointHand, { bend: -1, elbow: [jn.a[0] - 26, jn.a[1] + 42] });
    pointHand.draw(d);
  });
}

// Shot 6: Static ECU — NO spoiler labels! Blue water visibly climbs UP paper wick over rim and drips into soil
function sh06(d, t, dur) {
  const climb = easeIn(t, 0.35, Math.min(dur * 0.72, 3.6));
  const dropPhase = easeIn(t, Math.min(dur * 0.65, 3.1), Math.min(dur * 0.92, 4.6));
  const soilWet = easeIn(t, Math.min(dur * 0.78, 3.9), dur - 0.1);

  const brickX = -40, brickY = -132;
  const glassX = brickX, glassY = brickY - 14;
  const potX = 48, potY = -118;

  // Na reacting with wide amazed eyes in background
  const na = actor(2, t, -42, 4, -4, {
    open: 96,
    brow: 62 * climb,
    mouth: 50 * easeIn(t, 1.6, 2.5),
    smile: 10,
    look: -54,
    down: 74,
  });
  na.x = 104;
  na.y = -118;

  const camStart = { x: 2, y: -186, scale: 5.5 };
  const camEnd = { x: 14, y: -178, scale: 6.1 };
  camera(d, camStart, camEnd, easeIn(t, 0.5, dur - 0.3), () => {
    d.g.save();
    d.g.globalAlpha = 0.88;
    drawSide(d, na);
    d.g.restore();
    drawWoodBench(d, -118);
    drawRedBrick(d, brickX, brickY, 1.0);
    drawWaterGlass(d, glassX, glassY, 0.86 - 0.04 * climb, 1.0);
    drawBasilPot(d, potX, potY, false, soilWet, 1.0);
    drawWickBridge(d, glassX + 2, glassY - 38, glassX + 18, glassY - 62, potX - 6, potY - 52, 0.14 + 0.86 * climb);

    // Falling clear blue water droplet onto soil
    if (dropPhase > 0.02 && dropPhase < 0.98) {
      const dx = potX - 8;
      const dy = between([potX - 8, potY - 68], [potX - 8, potY - 52], dropPhase)[1];
      d.path([[dx, dy - 7], [dx - 5, dy + 1, dx - 3, dy + 6, dx, dy + 6], [dx + 3, dy + 6, dx + 5, dy + 1, dx, dy - 7]], "#0284c7", 1.4, "#38bdf8", true);
    }
    if (soilWet > 0.15) {
      const rr = 6 + 10 * soilWet;
      d.oval(potX - 8, potY - 52, rr, rr * 0.25, null, "#38bdf8", 1.5);
    }
  });
}

// Shot 7: ECU magnifying lens attached right on the wet paper wick showing capillary fiber channels + height difference
function sh07(d, t, dur) {
  const brickX = -42, brickY = -132;
  const glassX = brickX, glassY = brickY - 14;
  const potX = 50, potY = -118;
  const pop = easeIn(t, 0.35, 1.05);
  const flow = (t * 0.9) % 1;

  camera(d, { x: 4, y: -195, scale: 5.0 }, { x: 4, y: -198, scale: 5.35 }, easeIn(t, 0.2, dur - 0.2), () => {
    drawWoodBench(d, -118);
    drawRedBrick(d, brickX, brickY, 1.0);
    drawWaterGlass(d, glassX, glassY, 0.82, 1.0);
    drawBasilPot(d, potX, potY, false, 0.9, 1.0);
    drawWickBridge(d, glassX + 2, glassY - 38, glassX + 18, glassY - 62, potX - 6, potY - 52, 1.0);

    // Height comparison dashed guide (glass higher than pot)
    d.g.save();
    d.g.setLineDash([4, 4]);
    d.line([glassX - 24, glassY - 48], [potX + 26, glassY - 48], "#0369a1", 1.6);
    d.line([potX - 30, potY - 52], [potX + 26, potY - 52], "#15803d", 1.6);
    d.g.restore();
    // Vertical height arrow on right
    d.line([potX + 22, glassY - 48], [potX + 22, potY - 52], "#0f172a", 2);
    d.poly([[potX + 22, potY - 51], [potX + 18, potY - 58], [potX + 26, potY - 58]], "#0f172a");

    // Magnifying lens right above the climbing section of the wick
    const lx = glassX + 24, ly = glassY - 102, lr = 36 * pop;
    if (pop > 0.05) {
      d.line([glassX + 12, glassY - 56], [lx - 10, ly + lr * 0.7], "#1e293b", 2.4);
      d.oval(lx, ly, lr, lr, "#eff6ff", "#1e293b", 3.2);
      d.g.save();
      d.g.beginPath();
      d.g.arc(lx, ly, Math.max(1, lr - 2), 0, tau);
      d.g.clip();
      // 3 microscopic cellulose fiber walls + blue water droplets climbing UP
      for (let c = -1; c <= 1; c++) {
        const fx = lx + c * 15;
        d.box(fx - 3, ly - 38, 6, 76, "#e2e8f0", 2, "#94a3b8", 1.1);
      }
      for (let ch = 0; ch < 2; ch++) {
        const cx = lx - 7.5 + ch * 15;
        for (let k = 0; k < 3; k++) {
          const u = (flow + k / 3 + ch * 0.18) % 1;
          const dy = ly + 30 - u * 60;
          d.dot(cx, dy, 3.8, "#0284c7");
        }
        // Upward capillary arrow
        d.line([cx, ly + 16], [cx, ly - 16], "#0369a1", 2);
        d.poly([[cx, ly - 20], [cx - 4, ly - 12], [cx + 4, ly - 12]], "#0369a1");
      }
      d.g.restore();
      d.box(lx - 34, ly - lr - 20, 68, 17, "rgba(255,255,255,0.92)", 8, "#0f172a", 1.6);
      label(d, lx, ly - lr - 11, "MAO DẪN", 10.5, "#0f172a");
    }
  });
}

// Shot 8: 3 days later (afternoon) — Na wearing backpack walks in (applyV3Gait + faceSide) and sees half-empty glass & lush plant
function sh08(d, t, dur) {
  const walkU = easeIn(t, 0.15, 2.35);
  const stopU = easeIn(t, 2.25, 2.75);
  const p = body(2, t * 0.25);
  if (walkU < 0.99) {
    applyV3Gait(p, t * 5.2, "di");
    faceSide(p, 62, { feet: false });
  } else {
    faceSide(p, 52);
    p.lean = 6 * stopU;
    p.tilt = 4 * stopU;
  }
  p.x = between([-145, 0], [-42, 0], walkU)[0];
  p.f = {
    open: 78 * blink(t, 1.5) + 12 * stopU,
    smile: 36 + 52 * stopU,
    brow: 34 * stopU,
    look: 64,
    down: 38 + 38 * stopU,
  };
  const j = solve(p);

  const brickX = 36, brickY = -132;
  const glassX = brickX, glassY = brickY - 14;
  const potX = 110, potY = -118;

  camera(d, { x: -30, y: -195, scale: 2.95 }, { x: 26, y: -190, scale: 3.25 }, easeIn(t, 0.2, dur - 0.3), () => {
    // Draw backpack strapped behind Na's back (clearly peeking behind shoulder)
    drawBackpack(d, p.x - 36, j.H[1] + 156, 0.78);
    drawSide(d, p, j);
    drawWoodBench(d, -118);
    drawRedBrick(d, brickX, brickY, 1.0);
    // Water is now HALF-EMPTY (0.42) — visible proof!
    drawWaterGlass(d, glassX, glassY, 0.42, 1.0);
    // Basil pot is now LUSH with new sprouts & blossoms!
    drawBasilPot(d, potX, potY, true, 0.85, 1.05);
    drawWickBridge(d, glassX + 2, glassY - 22, glassX + 18, glassY - 62, potX - 6, potY - 52, 1.0);
  });
}

// Shot 9: Warm callback ending — Na turns happily toward Chú Tư; Chú Tư turns (-54° -> 0°), lifts steaming teacup & laughs shaking shoulders
function sh09(d, t, dur) {
  const naTurn = easeIn(t, 0.3, 1.35);
  const chuTurn = easeIn(t, 0.9, 2.2);
  const sip = easeIn(t, 1.2, 2.4);
  const laugh = easeIn(t, 2.0, 2.8);

  // Na is on the LEFT (-86), Chú Tư is on the RIGHT (+84): positive yaw looks RIGHT toward Chú Tư!
  const na = actor(2, t, 28 + 34 * naTurn, 3 * naTurn, 4 * naTurn, {
    open: 76 * blink(t, 1.8),
    smile: 94,
    mouth: 28 * naTurn,
    blush: 0.48 * naTurn,
    look: 64,
    down: 12,
  });
  na.x = -88;
  const jn = solve(na);

  // Chú Tư smooth head turn from -56° -> -12° with joyful squinting laugh & shoulder shake
  const chuYaw = -56 + 44 * chuTurn;
  const chu = actor(4, t, chuYaw, -2, 3 * S(t * 14) * laugh, {
    open: 62 * (1 - laugh),
    arch: 95,
    smile: 94,
    mouth: 36 * laugh,
    look: -48 * (1 - chuTurn),
    down: 12,
  });
  chu.x = 92;
  chu.y = -105 + 3.2 * S(t * 15) * laugh;
  const jc = solve(chu);

  // Chú Tư's right hand lifts steaming teacup cleanly in front of his green shirt (away from plant)
  const cupPos = between([108, -120], [chu.x + 8, -166], sip);
  const cupHand = grip([cupPos[0] + 14, cupPos[1] - 10], { kind: "hold", angle: 172, flip: true, size: 0.88, close: 0.95 });

  camera(d, { x: 0, y: -206, scale: 2.95 }, { x: 0, y: -202, scale: 2.72 }, easeIn(t, 0.4, dur - 0.3), () => {
    drawSide(d, na, jn);
    drawSide(d, chu, jc, { hideArms: [1] });
    drawWoodBench(d, -118);
    drawRedBrick(d, -26, -132, 0.88);
    drawWaterGlass(d, -26, -144, 0.42, 0.88);
    drawBasilPot(d, 30, -118, true, 0.85, 0.92);
    drawWickBridge(d, -24, -162, -10, -198, 24, -164, 1.0);
    cupHand.back(d);
    drawTeacup(d, cupPos[0], cupPos[1], t, 0.95);
    armTo(d, jc.b, cupHand, { bend: 1, elbow: [jc.b[0] + 24, jc.b[1] + 44] });
    cupHand.front(d);
  });
}

const SCENES = {
  sh01_na_worried_plant_ms: sh01,
  sh02_chutu_turns_brick_ws: sh02,
  sh03_pinch_twist_paper_cu: sh03,
  sh04_place_wick_ecu: sh04,
  sh05_na_skeptical_ots: sh05,
  sh06_water_climbs_ecu: sh06,
  sh07_capillary_fiber_ecu: sh07,
  sh08_three_days_later_ms: sh08,
  sh09_chutu_laughs_end: sh09,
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
console.log("ALL EP23 CLIPS DONE!");
