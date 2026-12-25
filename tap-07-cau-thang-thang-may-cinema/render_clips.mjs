import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { once } from "node:events";
import {
  prepare, cast, body, solve, person, pencil, swingArms,
  pos, add, ease, smooth, pulse, bell, mix, C, S, pi, tau,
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

// === V3 GAIT & STAIR CONTRACTS (hanh-dong-v3.mjs: body -> swingArms -> solve!) ===
function applyV3Gait(p, phase, kind = "di") {
  const running = kind === "chay" || kind === "rut" || kind === "marathon";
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
  p.lean = kind === "rut" ? 19 : running ? 12 : 4;
  p.tilt = 2 * a2;
  p.L = add(foot(T), -15, 0);
  p.R = add(foot(T + 0.5), 15, 0);
  p.knee = [1, 1];
  p.dir = 1;
  swingArms(p, phase, kind);
}

function applyV3Stairs(p, cycle) {
  const leg = (z) => {
    const a2 = cycle + z;
    const m = Math.floor(a2 / 2) * 2 + 1 - z;
    const b2 = ease((a2 % 2) - 1);
    const jump = S(pi * b2);
    return [m - 1 - cycle + 2 * b2, jump];
  };
  const stair = (z) => {
    const [a2, h] = leg(z);
    return [60 * a2 + 60, -7 - 38 * (a2 + 1) - 26 * h];
  };
  p.y = -142 + 6 * C(cycle * tau);
  p.lean = 10;
  p.knee = [1, 1];
  p.dir = 1;
  p.L = stair(0);
  p.R = stair(1);
  swingArms(p, cycle * pi, "thang");
}

function drawActor(D, p, stageX, stageY, scale = 1.24, flipX = false, shadow = true, extraFront = null) {
  const { g, oval } = D;
  if (shadow) oval(stageX, stageY + 6, 58 * scale, 10 * scale, "rgba(15, 23, 42, 0.20)");
  g.save();
  g.translate(stageX, stageY);
  g.scale(flipX ? -scale : scale, scale);
  const j = solve(p);
  person(D, p, j);
  if (extraFront) extraFront(j);
  g.restore();
  return j;
}

function drawSweatDrop(D, headPos, slide = 0, scale = 1.0, side = -1) {
  const { tr, path: pth, dot } = D;
  const sx = headPos[0] + 64 * side;
  const sy = headPos[1] - 18 + slide * 24;
  tr(sx, sy, 0, () => {
    pth([[0, -16], [12, 2, 10, 14, 0, 16], [-10, 14, -12, 2, 0, -16]], "#181512", 3.5, "#67d2f0", true);
    dot(-3, 4, 3.2, "#ffffff");
  }, scale);
}

function drawVectorCheck(D, x, y, r = 16, col = "#ffffff", w = 6.5) {
  D.path([[x - r, y + 2], [x - r * 0.25, y + r * 0.78], [x + r * 1.05, y - r * 0.78]], col, w);
}

function drawVectorArrowNE(D, x, y, r = 14, col = "#ffffff", w = 5.5) {
  D.line([x - r, y + r], [x + r, y - r], col, w);
  D.path([[x - r * 0.15, y - r], [x + r, y - r], [x + r, y + r * 0.15]], col, w);
}

// === CONCRETE DIAGONAL STAIRCASE (EXACT 60x38 SLOPE MATCHING applyV3Stairs!) ===
function drawDiagonalStairs(D, ox, oy, cycle, stepCount = 10, scale = 1.0, signLabel = null, topLandingAt = null) {
  const { g, box, label } = D;
  g.save();
  g.translate(ox, oy);
  g.scale(scale, scale);

  // Concrete slab underside diagonal shadow matched to 60x38 slope!
  const endK = topLandingAt !== null ? topLandingAt : stepCount + 1;
  g.fillStyle = "#b5a087";
  g.beginPath();
  g.moveTo(-420, 260);
  g.lineTo(endK * 60 + 20, -endK * 38);
  if (topLandingAt !== null) {
    g.lineTo(960, -endK * 38);
  }
  g.lineTo(960, 480);
  g.lineTo(-420, 620);
  g.closePath();
  g.fill();

  const f = ((cycle % 1) + 1) % 1;
  for (let k = -5; k <= stepCount; k++) {
    if (topLandingAt !== null && k >= topLandingAt) continue;
    const sx = (k - f) * 60 + 20;
    const sy = -(k - f + 1) * 38;
    if (sx < -420 || sx > 960) continue;
    box(sx, sy, 68, 42, "#c89b6e", 4, "#181512", 4.5);
    box(sx, sy, 68, 11, "#e8c396", 3, "#181512", 3.5);
  }

  // Optional flat landing slab at top so standing character's feet rest 100% flush!
  if (topLandingAt !== null) {
    const lx = topLandingAt * 60 + 20;
    const ly = -(topLandingAt + 1) * 38;
    box(lx, ly, 560, 44, "#c89b6e", 4, "#181512", 4.5);
    box(lx, ly, 560, 12, "#e8c396", 3, "#181512", 3.5);
  }

  if (signLabel) {
    box(295, -455, 134, 96, "#16a34a", 14, "#14532d", 6);
    label(signLabel, 362, -406, 48, "#ffffff");
  }
  g.restore();
}

function drawWallElevatorButton(D, x, y, lit = false, labelTxt = "▲") {
  const { box, dot, label } = D;
  box(x - 36, y - 62, 72, 124, "#cbd5e1", 12, "#1e293b", 5);
  dot(x, y - 18, 22, lit ? "#fb923c" : "#f1f5f9", lit ? "#c2410c" : "#475569", 4);
  if (lit) {
    dot(x, y - 18, 30, "rgba(251, 146, 60, 0.30)");
  }
  label(labelTxt, x, y - 18, 22, lit ? "#ffffff" : "#334155");
  dot(x, y + 32, 18, "#e2e8f0", "#64748b", 3.5);
  label("▼", x, y + 32, 18, "#475569");
}

function drawLedPanel(D, cx, cy, txt, col = "#ef4444", sc = 1.0) {
  D.tr(cx, cy, 0, () => {
    D.box(-98, -42, 196, 84, "#0f172a", 14, "#334155", 6);
    D.label(txt, 0, 2, 46, col);
  }, sc);
}

function drawWristwatch(D, cx, cy, r = 108, angle = 0, badgeTxt = null) {
  const { g, box, dot, line, label } = D;
  // Leather/rubber strap
  box(cx - 42, cy - r - 66, 84, r * 2 + 132, "#1e293b", 18, "#0f172a", 6);
  // Watch bezel
  dot(cx, cy, r + 14, "#cbd5e1", "#0f172a", 7);
  dot(cx, cy, r, "#fffdf8", "#334155", 5);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * tau - pi / 2;
    line(
      [cx + Math.cos(a) * (r - 18), cy + Math.sin(a) * (r - 18)],
      [cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6)],
      i % 3 === 0 ? "#0f172a" : "#64748b",
      i % 3 === 0 ? 5 : 3
    );
  }
  // Sweeping elapsed red wedge (> 1 full minute!)
  g.save();
  g.fillStyle = "rgba(239, 71, 111, 0.28)";
  g.beginPath();
  g.moveTo(cx, cy);
  g.arc(cx, cy, r - 20, -pi / 2, -pi / 2 + Math.min(tau * 0.99, angle));
  g.closePath();
  g.fill();
  g.restore();

  // Clock hands
  line([cx, cy], [cx + Math.cos(-pi / 2 + angle * 0.12) * (r * 0.45), cy + Math.sin(-pi / 2 + angle * 0.12) * (r * 0.45)], "#0f172a", 8);
  line([cx, cy], [cx + Math.cos(-pi / 2 + angle) * (r * 0.72), cy + Math.sin(-pi / 2 + angle) * (r * 0.72)], "#ef476f", 6);
  dot(cx, cy, 9, "#0f172a");

  if (badgeTxt) {
    box(cx - 82, cy + r + 24, 164, 58, "#ef476f", 16, "#181512", 5);
    label(badgeTxt, cx, cy + r + 54, 34, "#ffffff");
  }
}

function drawCoffeeCup(D, x, y) {
  D.box(x - 14, y - 24, 28, 30, "#ffffff", 5, "#181512", 3.5);
  D.box(x - 14, y - 10, 28, 10, "#9a633b", 2);
  D.box(x - 17, y - 29, 34, 7, "#334155", 3, "#181512", 3);
}

// === FULL-SCREEN 4-FLOOR BUILDING CROSS-SECTION (IN-WORLD ARCHITECTURAL DIAGRAM!) ===
function drawBuildingCutaway(D, t, mode = "stops") {
  const { g, box, dot, label, line, path: pth } = D;
  const bx = 92, bw = 896;
  const floorH = 262;
  const baseY = 1430; // Ground floor T1 slab bottom
  const topY = baseY - floorH * 4;

  // Building outer concrete shell & roof
  box(bx - 18, topY - 46, bw + 36, 48, "#334155", 10, "#0f172a", 6);
  box(bx, topY, bw, floorH * 4, "#f8fafc", 10, "#0f172a", 8);

  // Subtle floor divider slabs T1..T4
  for (let fl = 0; fl < 4; fl++) {
    const sy = baseY - fl * floorH;
    box(bx, sy - 16, bw, 18, "#64748b", 0, "#0f172a", 3);
    // Floor tag painted on left pillar wall
    box(bx + 18, sy - floorH + 22, 76, 52, fl === 3 ? "#16a34a" : "#334155", 10, "#0f172a", 4);
    label(`T${fl + 1}`, bx + 56, sy - floorH + 49, 30, "#ffffff");
  }

  // Highlight green zone < 5 floors in sh11 (title placed CLEANLY ABOVE ROOF so stair never crosses it!)
  if (mode === "race") {
    g.save();
    g.fillStyle = "rgba(22, 163, 74, 0.13)";
    g.fillRect(bx + 460, topY + 12, 424, floorH * 4 - 28);
    g.strokeStyle = "#16a34a";
    g.lineWidth = 6;
    g.setLineDash([16, 10]);
    g.strokeRect(bx + 460, topY + 12, 424, floorH * 4 - 28);
    g.restore();
    box(bx + 218, topY - 126, 460, 62, "#16a34a", 16, "#14532d", 5.5);
    label("DƯỚI 5 TẦNG: LEO THẮNG!", bx + 448, topY - 94, 28, "#ffffff");
  }

  // LEFT SHAFT: ELEVATOR SHAFT
  const shaftX = bx + 135, shaftW = 240;
  box(shaftX, topY + 8, shaftW, floorH * 4 - 22, "#1e293b", 0, "#0f172a", 5);
  // Steel cables
  line([shaftX + 90, topY + 8], [shaftX + 90, baseY - 14], "#475569", 4);
  line([shaftX + 150, topY + 8], [shaftX + 150, baseY - 14], "#475569", 4);

  // RIGHT BAY: ZIGZAG STAIRWELL
  const stX = bx + 480, stW = 370;
  const stPoints = [];
  for (let fl = 0; fl < 4; fl++) {
    const y0 = baseY - 18 - fl * floorH;
    const xL = stX + 22, xR = stX + stW - 22;
    const goesRight = fl % 2 === 0;
    const pA = [goesRight ? xL : xR, y0];
    const pB = [goesRight ? xR : xL, y0 - floorH + 22];
    if (fl === 0) stPoints.push(pA);
    stPoints.push(pB);
    line(pA, pB, "#c89b6e", 20);
    line(pA, pB, "#181512", 4);
  }

  // Animate elevator progress (zips fast, stalls long at T1, T2, T3!) vs Cô Sáu steady climb!
  let elevFloor = 0;
  let stopTag = null;
  let stopFloorIdx = -1;
  if (mode === "stops") {
    // 6.2s shot
    if (t < 1.55) { elevFloor = 0; stopTag = "CHỜ GỌI"; stopFloorIdx = 0; }
    else if (t < 2.25) { elevFloor = mix(0, 1, ease((t - 1.55) / 0.70)); }
    else if (t < 3.65) { elevFloor = 1; stopTag = "+20s ĐÓN"; stopFloorIdx = 1; }
    else if (t < 4.30) { elevFloor = mix(1, 2, ease((t - 3.65) / 0.65)); }
    else { elevFloor = 2; stopTag = "+20s ĐÓN"; stopFloorIdx = 2; }
  } else {
    // sh11 race (5.0s): stairs hit T4 at t=2.2s while elevator lags stuck at T2->T3!
    if (t < 1.2) { elevFloor = 0; stopTag = "CHỜ"; stopFloorIdx = 0; }
    else if (t < 1.75) { elevFloor = mix(0, 1, ease((t - 1.2) / 0.55)); }
    else if (t < 3.1) { elevFloor = 1; stopTag = "DỪNG T2"; stopFloorIdx = 1; }
    else if (t < 3.65) { elevFloor = mix(1, 2, ease((t - 3.1) / 0.55)); }
    else { elevFloor = 2; stopTag = "DỪNG T3"; stopFloorIdx = 2; }
  }

  // Draw cabin
  const cabH = 148;
  const cabY = baseY - 18 - elevFloor * floorH - cabH;
  box(shaftX + 26, cabY, shaftW - 52, cabH, stopTag ? "#fecaca" : "#e0f2fe", 10, stopTag ? "#dc2626" : "#0284c7", 6);
  // Mini Kính head inside cabin
  dot(shaftX + shaftW / 2, cabY + 62, 24, "#f3c497", "#181512", 4);
  line([shaftX + shaftW / 2 - 18, cabY + 58], [shaftX + shaftW / 2 + 18, cabY + 58], "#181512", 4);

  if (stopTag) {
    const pulseR = 1 + 0.08 * S(t * 14);
    D.tr(shaftX + shaftW + 10, cabY + 34, 0, () => {
      box(-74, -28, 148, 56, "#ef476f", 14, "#181512", 4.5);
      label(stopTag, 0, 1, 24, "#ffffff");
    }, pulseR);
  }

  // Draw Cô Sáu's unbroken green climbing path & marker!
  const csProg = mode === "stops"
    ? Math.min(1, t / 5.4)
    : Math.min(1, t / 2.25);
  const segFloat = csProg * 3.0; // travels T1->T2->T3->T4
  const flIdx = Math.min(2, Math.floor(segFloat));
  const flFrac = Math.min(1, segFloat - flIdx);

  // Drawn solid trail
  const trailPts = stPoints.slice(0, flIdx + 1);
  const [xA, yA] = stPoints[flIdx];
  const [xB, yB] = stPoints[flIdx + 1];
  const cx = mix(xA, xB, flFrac), cy = mix(yA, yB, flFrac);
  trailPts.push([cx, cy]);
  if (trailPts.length >= 2) pth(trailPts, "#16a34a", 12);

  // Moving Cô Sáu avatar marker
  dot(cx, cy - 30, 30, "#a67dc4", "#181512", 5);
  dot(cx, cy - 62, 24, "#f3c497", "#181512", 4.5);
  label("S", cx, cy - 28, 22, "#ffffff");

  // Victory banner RIGHT ON T4 floor slab left of Cô Sáu once she arrives (vector check!)
  if (csProg >= 0.99) {
    box(bx + 482, topY + 162, 270, 58, "#16a34a", 14, "#14532d", 5);
    label("TỚI TRƯỚC!", bx + 595, topY + 192, 27, "#ffffff");
    drawVectorCheck(D, bx + 716, topY + 191, 13, "#ffffff", 5.5);
  }
}

// === 15 BESPOKE CINEMATIC FULL-FRAME SHOTS ===
function drawShot(sid, D, t, dur) {
  const u = Math.min(1, Math.max(0, t / dur));

  if (sid === "sh01_low_wait") {
    // Low-angle Medium: Kính waits impatiently tapping foot beside glowing call button; LED ticks T6 -> T5!
    const btnLit = t >= 0.55;
    const ledTxt = t < 1.85 ? "T6 ▼" : "T5 ▼";
    drawLedPanel(D, 540, 355, ledTxt, "#ef4444", 1.18);
    drawWallElevatorButton(D, 790, 960, btnLit, "▲");

    const tap = bell(t, 0.55, 0.16);
    const footTap = Math.max(0, S(t * 14)) * 12;
    const kinh = body(1, u * 1.4);
    kinh.A = [-56, -124];
    kinh.B = pos([56, -124], [148, -160], tap, 8);
    kinh.R = [20, -7 - footTap];
    kinh.f = { open: 58, brow: 30, tilt: -14, smile: -14, look: 82 };
    // Eyes look up at LED first after pressing button!
    if (t >= 0.95) kinh.f.down = -55;

    // Background commuter Tếu edge waiting at far-left depth (adds lobby life!)
    const teuBg = body(0, u * 1.1);
    teuBg.f = { open: 56, lid: 35, smile: 4, look: 55 };
    drawActor(D, teuBg, 155, 1345, 1.02, false, true);
    drawActor(D, kinh, 480, 1375, 1.54, false, true);
    return;
  }

  if (sid === "sh02_ots_stair_win") {
    // Sunlit high landing T4: stairs terminate in a flat wooden landing where Cô Sáu's feet sit 100% flush!
    drawDiagonalStairs(D, 360, 1410, 0.0, 9, 1.08, null, 2);
    // Landing surface y in screen coords: 1410 + (-(2+1)*38)*1.08 = 1410 - 123.1 = 1287
    D.box(645, 420, 240, 128, "#16a34a", 20, "#14532d", 8);
    D.label("T4", 726, 486, 68, "#ffffff");
    drawVectorCheck(D, 824, 484, 24, "#ffffff", 9);

    if (t >= 1.50) {
      const qk = ease(Math.min(1, (t - 1.50) / 0.25));
      D.tr(495, 485, -8 * (1 - qk), () => {
        const g = D.g;
        g.save();
        g.font = '800 156px "Segoe UI",Arial,sans-serif';
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.lineWidth = 18;
        g.strokeStyle = "#181512";
        g.lineJoin = "round";
        g.strokeText("?", 0, 0);
        g.fillStyle = "#ffde4d";
        g.fillText("?", 0, 0);
        g.restore();
      }, 0.5 + 0.5 * qk);
    }

    const w = smooth(t, 0.65, 1.15);
    const coSau = body(5, u * 1.5);
    coSau.A = [-54, -124];
    coSau.B = w > 0.02 ? pos([56, -124], [104 + 14 * S((t - 0.65) * 9), -248], w, 12) : [56, -124];
    if (w > 0.02) coSau.bE = pos([86, -165], [90, -182], w);
    coSau.f = { open: 62, arch: 55, smile: 84, teeth: 55, mouth: 20, look: mix(75, 15, w) };
    drawActor(D, coSau, 720, 1288, 1.48, true, true);
    return;
  }

  if (sid === "sh03_lobby_wide") {
    // Establishing crowded Monday lobby! Commuters Tếu, Tép, Na spaced cleanly waiting at elevator (LEFT);
    // Kính & Cô Sáu walk in spaced cleanly using hanh-dong-v3.mjs swingArms("di")!
    const qTeu = body(0, u * 1.2); qTeu.f = { open: 55, smile: 5, look: 20 };
    const qTep = body(3, u * 1.3); qTep.f = { open: 60, brow: 15, smile: 0, look: -25 };
    const qNa = body(2, u * 1.2); qNa.A = [-56, -108]; qNa.B = [56, -108]; qNa.f = { open: 54, lid: 28, smile: 4, look: 30 };

    drawActor(D, qTeu, 102, 1320, 0.86, false, true);
    drawActor(D, qTep, 250, 1326, 0.88, true, true);
    drawActor(D, qNa, 398, 1332, 0.86, true, true);

    const kX = mix(810, 560, ease(u));
    const cX = mix(1060, 815, ease(u));
    const kinh = body(1, u * 1.5);
    applyV3Gait(kinh, t * 5.8, "di");
    kinh.f = { open: 60, smile: 45, look: 78 };

    const coSau = body(5, u * 1.5);
    applyV3Gait(coSau, t * 5.4 + 0.9, "di");
    coSau.f = { open: 60, smile: 58, look: 76 };

    drawActor(D, kinh, kX, 1378, 1.12, true, true);
    drawActor(D, coSau, cX, 1378, 1.12, true, true);
    return;
  }

  if (sid === "sh04_split_choice") {
    // Foreground button press (Kính LEFT reaching UP straight onto orange ▲!) vs Cô Sáu glancing right -> walking into sunlit stairwell arch!
    const pressed = t >= 1.05;
    drawWallElevatorButton(D, 455, 1105, pressed, "▲");

    const pressK = pulse(t, 0.50, 1.02, 1.35, 1.85);
    const kinh = body(1, u * 1.4);
    kinh.A = [-54, -124];
    // Button top circle center is (455, 1087); Kính at (200, 1410) scale 1.56 -> local (163, -207)!
    kinh.B = pos([56, -124], [158, -205], pressK, 10);
    kinh.f = { open: 60, quirk: 55 * pressK, smile: 62, look: 82 };

    const walking = t >= 1.15;
    const cX = walking ? mix(715, 985, ease((t - 1.15) / (dur - 1.15))) : 715;
    const coSau = body(5, u * 1.5);
    if (walking) {
      applyV3Gait(coSau, (t - 1.15) * 6.0, "di");
      coSau.f = { open: 60, arch: 45, smile: 72, look: 80 };
    } else {
      coSau.A = [-54, -124];
      coSau.B = [24, -224];
      coSau.bE = [86, -176];
      coSau.f = { open: 58, smile: 56, look: mix(-65, 82, smooth(t, 0.55, 1.05)) };
    }

    drawActor(D, coSau, cX, 1340, 1.12, false, true);
    drawActor(D, kinh, 200, 1410, 1.56, false, true);
    return;
  }

  if (sid === "sh05_stair_track_low") {
    // Low-angle tracking shot up sunlit stairs: exact 60x38 step slope, NO floating ellipse shadow!
    const cycle = t * 1.65;
    drawDiagonalStairs(D, 360, 1140, cycle, 12, 1.38, "T2", null);
    const coSau = body(5, u * 1.6);
    applyV3Stairs(coSau, cycle);
    coSau.f = { open: 60, arch: 42, smile: 68, look: 82 };
    drawActor(D, coSau, 360, 1140, 1.38, false, false);
    return;
  }

  if (sid === "sh06_cabin_interior") {
    // Cramped cool elevator cabin interior!
    // 0.0-0.70s: Kính alone at T1 -> 0.70s: T2 doors open, Tếu squeezes in -> 2.15s: T3 doors open, Tép squeezes in w/ coffee!
    const flTxt = t < 0.65 ? "T1 ▲" : t < 2.05 ? "T2 ●" : "T3 ●";
    drawLedPanel(D, 540, 290, flTxt, "#ef4444", 1.12);

    const hasTeu = t >= 0.90;
    const hasTep = t >= 2.35;
    // Door opening pulse at T2 (0.65..1.45s) and T3 (2.10..2.95s)
    const openT2 = pulse(t, 0.65, 0.95, 1.25, 1.55);
    const openT3 = pulse(t, 2.10, 2.40, 2.75, 3.05);
    const doorOpen = Math.max(openT2, openT3);

    const kX = hasTep ? 540 : hasTeu ? 480 : 540;
    const kinh = body(1, u * 1.5);
    kinh.A = hasTep ? [-38, -118] : [-54, -124];
    kinh.B = hasTep ? [38, -118] : [54, -124];
    kinh.f = {
      open: hasTep ? 88 : hasTeu ? 72 : 60,
      brow: hasTep ? 58 : hasTeu ? 28 : 10,
      tilt: hasTep ? -28 : -10,
      smile: hasTep ? -24 : hasTeu ? -6 : 45,
      mouth: hasTep ? 34 : 0,
      look: hasTep ? 10 : -45,
    };

    if (hasTeu) {
      const teuX = mix(115, 290, ease(Math.min(1, (t - 0.90) / 0.45)));
      const teu = body(0, u * 1.3);
      teu.f = { open: 56, smile: 46, look: 55 };
      drawActor(D, teu, teuX, 1435, 1.38, false, true);
    }
    if (hasTep) {
      const tepX = mix(975, 790, ease(Math.min(1, (t - 2.35) / 0.45)));
      const tep = body(3, u * 1.3);
      tep.A = [-46, -126];
      tep.B = [44, -148];
      tep.f = { open: 60, smile: 38, look: -40 };
      drawActor(D, tep, tepX, 1435, 1.38, true, true, (j) => {
        D.g.save();
        D.g.scale(1 / 1.38, 1 / 1.38);
        drawCoffeeCup(D, j.B[0] * 1.38, j.B[1] * 1.38 - 10);
        D.g.restore();
      });
    }

    drawActor(D, kinh, kX, 1435, 1.38, false, true, (j) => {
      if (hasTeu) drawSweatDrop(D, j.H, (t % 0.95) / 0.95 * 0.78, 1.15, -1);
    });

    // Foreground steel door edges opening/closing along left & right frame!
    const leafW = mix(160, 12, doorOpen);
    D.box(0, 140, leafW, 1340, "rgba(30,41,59,0.92)", 0, "#0f172a", 6);
    D.box(W - leafW, 140, leafW, 1340, "rgba(30,41,59,0.92)", 0, "#0f172a", 6);
    return;
  }

  if (sid === "sh07_door_open_ots") {
    // OVER-THE-SHOULDER (OTS) FROM INSIDE THE CABIN!
    // Doors slide apart symmetrically -> warm golden T4 landing reveals Cô Sáu already smiling & waving!
    const openK = ease(Math.min(1, t / 1.15));

    const w = smooth(t, 0.85, 1.35);
    const coSau = body(5, u * 1.5);
    coSau.A = [-54, -124];
    coSau.B = w > 0.02 ? pos([56, -124], [104 + 14 * S((t - 0.85) * 9), -248], w, 12) : [56, -124];
    if (w > 0.02) coSau.bE = pos([86, -165], [90, -182], w);
    coSau.f = { open: 62, arch: 55, smile: 84, teeth: 55, mouth: 20, look: 10 };
    drawActor(D, coSau, 650, 1295, 1.32, true, true);

    // Sliding steel elevator doors framing the sunlit reveal
    const leafW = mix(548, 86, openK);
    D.box(0, 0, leafW, H, "#475569", 0, "#0f172a", 8);
    D.box(W - leafW, 0, leafW, H, "#475569", 0, "#0f172a", 8);
    D.box(leafW - 18, 0, 18, H, "#1e293b");
    D.box(W - leafW, 0, 18, H, "#1e293b");

    // Foreground OTS silhouette of Kính's shoulder & back-side head (dark rimmed cool cabin shadow!)
    const { g, dot, path: pth } = D;
    g.save();
    g.fillStyle = "#1e293b";
    g.strokeStyle = "#0f172a";
    g.lineWidth = 8;
    // Left-lower blurred foreground shoulder (Kính's blue shirt darkened in cabin shadow)
    pth([[20, 1940], [60, 1340, 290, 1280, 420, 1460], [490, 1940]], "#0f172a", 8, "#295d8f", true);
    // Kính's head silhouette edges + trademark 3 hair strands!
    dot(260, 1180, 152, "#1f2937", "#0f172a", 8);
    pth([[200, 1040], [220, 965]], "#0f172a", 9);
    pth([[260, 1028], [268, 950]], "#0f172a", 9);
    pth([[318, 1042], [342, 968]], "#0f172a", 9);
    g.restore();
    return;
  }

  if (sid === "sh08_time_gap_cu") {
    // Tight Close-Up (CU): Kính stunned staring straight at wristwatch -> "+1p15!" attached right onto bezel!
    const shock = smooth(t, 0.25, 0.72);
    const kinh = body(1, u * 1.4);
    kinh.lean = -5 * shock;
    kinh.A = [-54, -124];
    kinh.B = pos([56, -124], [128, -212], shock, 10);
    kinh.f = {
      open: mix(68, 98, shock),
      brow: mix(22, 88, shock),
      mouth: 84 * shock,
      round: 92,
      smile: -18,
      look: 84,
      down: 22,
    };
    drawActor(D, kinh, 345, 1590, 2.02, false, false, (j) => {
      drawSweatDrop(D, j.H, (t % 0.9) / 0.9 * 0.75, 1.25, -1);
    });

    const angle = mix(tau * 0.25, tau * 1.15, ease(Math.min(1, t / 1.35)));
    drawWristwatch(D, 755, 985, 118, angle, "+1p15!");
    return;
  }

  if (sid === "sh09_cross_section_tower") {
    drawBuildingCutaway(D, t, "stops");
    return;
  }

  if (sid === "sh10_ecu_door_timer") {
    // Macro ECU of steel elevator doors opening slowly -> silhouette steps through -> closing slowly + "+20s" arc timer!
    const openK = pulse(t, 0.20, 0.75, 1.35, 2.05);
    const gapHalf = mix(10, 250, openK);
    const cx = W / 2;

    // Shadow commuter walking out through open door gap
    if (openK > 0.35) {
      const silX = mix(cx + 80, cx - 10, ease(Math.min(1, (t - 0.55) / 0.9)));
      D.dot(silX, 820, 118, "rgba(15,23,42,0.78)");
      D.box(silX - 90, 945, 180, 420, "rgba(15,23,42,0.78)", 60);
    }

    // Left & right brushed steel door panels
    D.box(0, 0, cx - gapHalf, H, "#64748b", 0, "#0f172a", 8);
    D.box(cx + gapHalf, 0, W - (cx + gapHalf), H, "#64748b", 0, "#0f172a", 8);
    D.box(cx - gapHalf - 22, 0, 22, H, "#334155");
    D.box(cx + gapHalf, 0, 22, H, "#334155");

    // HUGE translucent +20s mechanical circular gauge drawn RIGHT ON THE DOOR SEAM!
    const prog = Math.min(1, t / dur);
    const secNum = Math.min(20, Math.max(1, Math.ceil(prog * 20)));
    const { g, dot, label } = D;
    g.save();
    dot(cx, 780, 186, "rgba(15, 23, 42, 0.84)", "#ffffff", 8);
    g.strokeStyle = "#ef476f";
    g.lineWidth = 20;
    g.lineCap = "round";
    g.beginPath();
    g.arc(cx, 780, 154, -pi / 2, -pi / 2 + prog * tau);
    g.stroke();
    label(`+${secNum}s`, cx, 766, 90, "#ffde4d");
    label("MỞ • ĐÓN • ĐÓNG", cx, 842, 22, "#e2e8f0");
    g.restore();
    return;
  }

  if (sid === "sh11_split_floor_race") {
    drawBuildingCutaway(D, t, "race");
    return;
  }

  if (sid === "sh12_stair_pov_sun") {
    // Sunlit stairwell POV entering bottom-left -> green chevrons climbing up right toward T4!
    drawDiagonalStairs(D, 330, 1340, 0.0, 12, 1.32, "T4", null);
    const { path: pth, box, label } = D;
    const pulseShift = (t * 2.2) % 1;
    for (let i = 0; i < 4; i++) {
      const k = i + pulseShift;
      const ax = 210 + k * 140;
      const ay = 1140 - k * 88;
      const al = Math.max(0.25, 1 - Math.abs(k - 2) * 0.35);
      D.g.save();
      D.g.globalAlpha = al;
      pth([[ax - 24, ay + 20], [ax + 24, ay - 6], [ax - 6, ay - 36]], "#16a34a", 12);
      D.g.restore();
    }
    box(155, 515, 288, 72, "#16a34a", 16, "#14532d", 6);
    label("T1 → T4", 276, 552, 42, "#ffffff");
    drawVectorArrowNE(D, 396, 551, 15, "#ffffff", 6);
    return;
  }

  if (sid === "sh13_stairs_duo_track") {
    // Next morning: BOTH Cô Sáu (ahead upper right) AND Kính (following happily lower left) climbing exact 60x38 stairs!
    const cycle = t * 1.55;
    drawDiagonalStairs(D, 390, 1210, cycle, 14, 1.22, "T3", null);

    const coSau = body(5, u * 1.6);
    applyV3Stairs(coSau, cycle + 0.0);
    coSau.f = { open: 60, arch: 50, smile: 78, teeth: 45, mouth: 18, look: 80 };

    const kinh = body(1, u * 1.6);
    applyV3Stairs(kinh, cycle);
    kinh.f = { open: 62, arch: 48, smile: 74, teeth: 42, mouth: 16, look: 80 };

    // Anchor Kính 4 steps behind Cô Sáu along exact 60x38 slope scaled by 1.22: (-4*60*1.22, +4*38*1.22) = (-293, +185)!
    drawActor(D, coSau, 683, 1025, 1.22, false, false);
    drawActor(D, kinh, 390, 1210, 1.22, false, false);
    return;
  }

  if (sid === "sh14_kinh_cu_glasses") {
    // Locked-off tight Close-Up (CU): eyes dart right FIRST -> hand pushes OUTER glasses temple ONCE (non-loop!) -> double nod!
    const eyesSide = smooth(t, 0.12, 0.35);
    const pushG = pulse(t, 0.48, 0.85, 1.15, 1.50);
    const nod = t >= 1.45 ? bell(t, 1.65, 0.18) * 14 + bell(t, 2.02, 0.18) * 10 : 0;

    const kinh = body(1, u * 1.4);
    kinh.y = -105 + nod * 0.4;
    kinh.tilt = nod * 0.55;
    kinh.A = [-54, -124];
    kinh.B = pushG > 0.02 ? pos([56, -124], [76, -296], pushG, 16) : [56, -124];
    kinh.bE = pushG > 0.02 ? pos([84, -165], [126, -228], pushG) : [84, -165];
    kinh.f = {
      open: 60,
      quirk: 45 * pushG,
      arch: 58 * (1 - pushG),
      smile: mix(40, 86, smooth(t, 0.70, 1.35)),
      teeth: 55 * smooth(t, 1.20, 1.70),
      mouth: 18 * smooth(t, 1.20, 1.70),
      look: mix(10, 78, eyesSide),
    };
    drawActor(D, kinh, 540, 1615, 2.15, false, false);
    return;
  }

  if (sid === "sh15_cosau_warm_end") {
    // Layered depth Two-Shot on sunlit T4 landing!
    // Midground-left: Kính stands beside elevator doorway whose steel doors close EMPTY behind him!
    const closeK = ease(Math.min(1, Math.max(0, (t - 0.55) / 1.15)));
    const leafW = mix(10, 184, closeK);
    D.box(72, 417, leafW, 922, "#64748b", 0, "#1e293b", 4);
    D.box(438 - leafW, 417, leafW, 922, "#64748b", 0, "#1e293b", 4);

    const w = smooth(t, 1.65, 2.15);
    const kinh = body(1, u * 1.4);
    kinh.A = [-54, -124];
    kinh.B = w > 0.02 ? pos([56, -124], [96 + 12 * S((t - 1.65) * 8), -244], w, 10) : [56, -124];
    if (w > 0.02) kinh.bE = pos([84, -165], [88, -182], w);
    kinh.f = { open: 60, arch: 48, smile: 80, teeth: 45, mouth: 18, look: mix(76, 15, w) };
    drawActor(D, kinh, 275, 1345, 1.06, false, true);

    // Foreground-right: Cô Sáu signature chin-rest knowing half-smirk (elbow tucked naturally beside chest, hand under chin!)
    const coSau = body(5, u * 1.5);
    coSau.A = [-54, -124];
    coSau.B = [16, -226];
    coSau.bE = [54, -148];
    coSau.f = { open: 58, arch: 50, smile: 84, skew: 36, look: mix(62, 12, smooth(t, 2.1, 2.8)) };
    drawActor(D, coSau, 755, 1465, 1.58, true, true);

    // Subtle in-world choice badges anchored right beside each doorway at question beat (vector arrow!)
    if (t >= 2.85) {
      const ck = ease(Math.min(1, (t - 2.85) / 0.28));
      D.tr(255, 765, 0, () => {
        D.box(-128, -32, 256, 64, "#334155", 16, "#ffffff", 4.5);
        D.label("CHỜ THANG?", 0, 1, 28, "#ffffff");
      }, ck);
      D.tr(800, 480, 0, () => {
        D.box(-128, -32, 256, 64, "#16a34a", 16, "#14532d", 5);
        D.label("LEO BỘ?", -22, 1, 28, "#ffffff");
        drawVectorArrowNE(D, 76, 0, 13, "#ffffff", 5.5);
      }, ck);
    }
    return;
  }
}

async function encodeShot(sc) {
  const sid = sc.id;
  const totalFrames = Math.max(1, Math.ceil(sc.duration * 30));
  const outWebm = path.join(OUT_CLIPS, `${sid}.webm`);
  const canvas = createCanvas(W, H);
  const g = canvas.getContext("2d");
  const D = pencil(g);

  const enc = spawn(
    FFMPEG,
    [
      "-y", "-hide_banner", "-loglevel", "error",
      "-f", "rawvideo", "-pix_fmt", "rgba",
      "-s", `${W}x${H}`, "-r", "30",
      "-i", "pipe:0",
      "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p",
      "-b:v", "0", "-crf", "27",
      "-deadline", "realtime", "-cpu-used", "6",
      "-auto-alt-ref", "0", "-an",
      outWebm,
    ],
    { stdio: ["pipe", "ignore", "inherit"], windowsHide: true }
  );
  const done = once(enc, "close");

  for (let f = 0; f < totalFrames; f++) {
    g.clearRect(0, 0, W, H);
    g.lineCap = "round";
    g.lineJoin = "round";
    drawShot(sid, D, f / 30, sc.duration);
    const raw = g.getImageData(0, 0, W, H).data;
    if (!enc.stdin.write(Buffer.from(raw.buffer, raw.byteOffset, raw.byteLength))) {
      await once(enc.stdin, "drain");
    }
  }
  enc.stdin.end();
  const [code] = await done;
  if (code !== 0) throw new Error(`FFmpeg failed for ${sid}`);
  const kb = Math.round(fs.statSync(outWebm).size / 1024);
  console.log(`Rendered ${sid}.webm (${totalFrames}f / ${sc.duration.toFixed(2)}s, ${kb} KB)`);
}

const onlyArgs = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (onlyArgs.length && !onlyArgs.includes(sc.id)) continue;
  await encodeShot(sc);
}
console.log("ALL EP07 CINEMA V2 CLIPS RENDERED!");
