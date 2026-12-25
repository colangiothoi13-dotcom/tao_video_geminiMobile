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

// === V3 GAIT CONTRACT (hanh-dong-v3.mjs: body -> legs -> swingArms -> solve!) ===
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

// === LOCKED COFFEE STAIN ON TÉP'S YELLOW SHIRT (0-arg closure over D!) ===
function attachCoffeeStain(p, D) {
  p.bodyMark = () => {
    D.tr(p.x, p.y, p.lean, () => {
      D.oval(8, -56, 17, 12, "#6f3b1e", "#4a2511", 2.5);
      D.dot(-8, -48, 5.5, "#6f3b1e", "#4a2511", 2);
      D.dot(21, -66, 4.2, "#8c4a26");
      D.dot(14, -40, 4.0, "#6f3b1e");
    });
  };
}

// === FUNNY LOUD POLKA-STAR T-SHIRT FOR CORNELL EXPERIMENT ===
function attachLoudShirt(p, D) {
  p.bodyMark = () => {
    D.tr(p.x, p.y, p.lean, () => {
      D.box(-34, -92, 68, 74, "#f97316", 12, "#7c2d12", 3);
      D.dot(-14, -68, 9, "#fef08a");
      D.dot(15, -56, 8, "#38bdf8");
      D.dot(-10, -40, 7, "#f43f5e");
      D.dot(12, -78, 5.5, "#ffffff");
    });
  };
}

function drawActor(D, p, stageX, stageY, scale = 1.24, flipX = false, shadow = true, extraFront = null) {
  const { g, oval } = D;
  if (shadow) oval(stageX, stageY + 6, 58 * scale, 10 * scale, "rgba(15, 23, 42, 0.22)");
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

// === THEATRICAL OVERHEAD SPOTLIGHT CONE + OPTIONAL RIGGING LAMP ===
function drawSpotlight(D, cx, floorY, topY = 0, topW = 68, botW = 240, alpha = 0.34, showLamp = false, lampOff = false) {
  const { g, box, oval } = D;
  g.save();
  if (!lampOff) {
    const grad = g.createLinearGradient(0, topY, 0, floorY);
    grad.addColorStop(0, `rgba(255, 240, 145, ${alpha * 1.45})`);
    grad.addColorStop(0.55, `rgba(255, 224, 85, ${alpha * 0.85})`);
    grad.addColorStop(1, `rgba(255, 212, 71, ${alpha * 0.25})`);
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(cx - topW, topY);
    g.lineTo(cx + topW, topY);
    g.lineTo(cx + botW, floorY + 20);
    g.lineTo(cx - botW, floorY + 20);
    g.closePath();
    g.fill();
    oval(cx, floorY + 8, botW * 0.88, 32, `rgba(255, 222, 77, ${Math.min(0.68, alpha * 1.65)})`, "#d97706", 4);
  }
  if (showLamp) {
    // Hanging steel spotlight rig from ceiling/top frame
    g.fillStyle = "#0f172a";
    g.fillRect(cx - 10, -20, 20, topY + 12);
    box(cx - 56, topY - 48, 112, 54, "#334155", 10, "#0f172a", 6);
    box(cx - 72, topY - 8, 144, 24, "#1e293b", 6, "#0f172a", 5);
    oval(cx, topY + 12, 50, 11, lampOff ? "#475569" : "#fef08a", "#0f172a", 3);
  }
  g.restore();
}

// === VECTOR THOUGHT ICONS (ZERO EMOJIS -> ZERO □ BOXES!) ===
function drawThoughtCloud(D, x, y, r = 64, tailDir = 0, borderCol = "#181512") {
  const { g, dot, oval } = D;
  g.save();
  if (tailDir !== 0) {
    dot(x + tailDir * 12, y + r * 1.05, 11, "#ffffff", borderCol, 4);
    dot(x + tailDir * 24, y + r * 1.32, 7, "#ffffff", borderCol, 3.5);
  }
  oval(x, y, r * 1.15, r * 0.82, "#ffffff", borderCol, 5.5);
  g.restore();
}

function drawBriefcaseIcon(D, x, y, s = 1) {
  const { tr, box, path: pth } = D;
  tr(x, y, 0, () => {
    pth([[-14, -14], [-14, -26], [14, -26], [14, -14]], "#451a03", 5);
    box(-30, -14, 60, 40, "#b45309", 8, "#451a03", 4.5);
    box(-6, 1, 12, 10, "#fef08a", 3, "#451a03", 2.5);
  }, s);
}

function drawBowlIcon(D, x, y, s = 1) {
  const { tr, path: pth, oval } = D;
  tr(x, y, 0, () => {
    // Steam curls
    pth([[-14, -12], [-18, -22], [-10, -30]], "#94a3b8", 4);
    pth([[2, -14], [-2, -24], [6, -32]], "#94a3b8", 4);
    pth([[16, -12], [12, -22], [20, -30]], "#94a3b8", 4);
    // Rice mound + bowl
    oval(0, -2, 26, 12, "#f8fafc", "#1e293b", 4);
    pth([[-30, 0], [30, 0], [20, 22], [-20, 22]], "#1e293b", 4, "#ef4444", true);
  }, s);
}

function drawCoffeeCupIcon(D, x, y, s = 1) {
  const { tr, box, path: pth } = D;
  tr(x, y, 0, () => {
    pth([[-8, -18], [-12, -28], [-4, -35]], "#94a3b8", 3.5);
    pth([[8, -18], [4, -28], [12, -35]], "#94a3b8", 3.5);
    box(-20, -12, 36, 36, "#92400e", 8, "#451a03", 4.5);
    pth([[16, -4], [28, -4], [28, 12], [16, 12]], "#451a03", 4.5);
    box(-24, -18, 44, 9, "#fef3c7", 4, "#451a03", 3.5);
  }, s);
}

function drawMiniBusIcon(D, x, y, s = 1) {
  const { tr, box, dot } = D;
  tr(x, y, 0, () => {
    box(-34, -18, 68, 36, "#0284c7", 7, "#0f172a", 4);
    box(-26, -12, 16, 13, "#e0f2fe", 3, "#0f172a", 2.5);
    box(-4, -12, 16, 13, "#e0f2fe", 3, "#0f172a", 2.5);
    box(16, -12, 12, 13, "#fef08a", 3, "#0f172a", 2.5);
    dot(-20, 20, 7, "#0f172a");
    dot(20, 20, 7, "#0f172a");
  }, s);
}

function drawCityBusFull(D, x, y, scale = 1.0) {
  const { g, box, dot, label } = D;
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  // Shadow on road
  D.oval(0, 128, 290, 20, "rgba(15,23,42,0.34)");
  // Main chassis (bright teal & yellow stripe so it pops instantly behind Na!)
  box(-290, -145, 580, 260, "#0284c7", 24, "#0f172a", 7);
  box(-286, 20, 572, 46, "#facc15", 0, "#0f172a", 5);
  // Windows
  for (let i = 0; i < 4; i++) {
    box(-258 + i * 116, -112, 98, 108, "#e0f2fe", 10, "#0f172a", 5);
    // Faint passenger silhouettes inside
    dot(-209 + i * 116, -54, 18, "rgba(30,41,59,0.28)");
  }
  // Front windshield + destination board
  box(208, -112, 68, 114, "#bae6fd", 10, "#0f172a", 5);
  box(-256, -138, 130, 22, "#0f172a", 5);
  label("BUS 08", -191, -127, 17, "#facc15");
  // Headlight beam
  g.fillStyle = "rgba(254, 240, 138, 0.35)";
  g.beginPath();
  g.moveTo(290, 55);
  g.lineTo(420, 18);
  g.lineTo(420, 118);
  g.lineTo(290, 92);
  g.closePath();
  g.fill();
  dot(280, 74, 12, "#fef08a", "#0f172a", 3.5);
  // Wheels
  dot(-180, 112, 44, "#1e293b", "#0f172a", 6);
  dot(-180, 112, 18, "#cbd5e1");
  dot(170, 112, 44, "#1e293b", "#0f172a", 6);
  dot(170, 112, 18, "#cbd5e1");
  g.restore();
}

function drawOutlinedQ(D, x, y, size = 128, fill = "#ffde4d", stroke = "#181512") {
  const { g } = D;
  g.save();
  g.font = `800 ${size}px "Segoe UI", sans-serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineWidth = Math.max(8, size * 0.14);
  g.strokeStyle = stroke;
  g.strokeText("?", x, y);
  g.fillStyle = fill;
  g.fillText("?", x, y);
  g.restore();
}

function drawImaginedEye(D, x, y, s = 1, lookX = 0) {
  const { tr, oval, dot } = D;
  tr(x, y, 0, () => {
    oval(0, 0, 38, 22, "#fff1f2", "#e11d48", 5);
    dot(lookX, 0, 11, "#be123c");
    dot(lookX - 3, -3, 3.5, "#ffffff");
  }, s);
}

// === CORNELL CLASSROOM 12-STUDENT SEATED GRID (4 cols x 3 rows, real 2.5D depth!) ===
function drawClassroomCrowd(D, opts = {}) {
  const { g, box, dot, path: pth, line } = D;
  const { redCount = 0, focusX = 210, focusY = 1130, showLaptops = false } = opts;
  const rows = [
    { y: 925, scale: 0.78, xs: [410, 560, 710, 860] },
    { y: 1090, scale: 0.90, xs: [380, 545, 715, 885] },
    { y: 1275, scale: 1.04, xs: [350, 530, 720, 910] },
  ];
  // Which exact seats light up red (spread naturally around classroom)
  const redSeats = new Set(
    redCount === 6
      ? ["0-0", "0-2", "1-1", "1-3", "2-0", "2-2"]
      : redCount === 2
        ? ["0-0", "1-1"]
        : []
  );

  rows.forEach((row, rIdx) => {
    row.xs.forEach((sx, cIdx) => {
      const key = `${rIdx}-${cIdx}`;
      const isRed = redSeats.has(key);
      const s = row.scale;

      // Desk behind/around lap
      box(sx - 56 * s, row.y - 10 * s, 112 * s, 26 * s, "#b08968", 5, "#5c3d2e", 3.5);
      box(sx - 44 * s, row.y + 14 * s, 14 * s, 54 * s, "#7f5539", 2, "#5c3d2e", 3);
      box(sx + 30 * s, row.y + 14 * s, 14 * s, 54 * s, "#7f5539", 2, "#5c3d2e", 3);

      // Seated student silhouette (red highlight if looking at T-shirt, calm slate otherwise)
      const bodyCol = isRed ? "#e11d48" : "#475569";
      const headCol = isRed ? "#fecdd3" : "#cbd5e1";
      const strokeCol = isRed ? "#881337" : "#1e293b";

      // Torso
      box(sx - 28 * s, row.y - 82 * s, 56 * s, 72 * s, bodyCol, 16 * s, strokeCol, 4);
      // Head (turned toward T-shirt if red, bowed down to desk/laptop otherwise!)
      const hx = isRed ? sx - 6 * s : sx + (cIdx % 2 === 0 ? 4 : -4) * s;
      const hy = isRed ? row.y - 118 * s : row.y - (showLaptops ? 104 : 114) * s;
      dot(hx, hy, 28 * s, headCol, strokeCol, 4);

      if (isRed) {
        // Alert eyes aiming at subject + dashed red gaze line!
        dot(hx - 10 * s, hy - 2 * s, 4 * s, "#881337");
        dot(hx + 2 * s, hy - 2 * s, 4 * s, "#881337");
        g.save();
        g.strokeStyle = "rgba(225, 29, 72, 0.72)";
        g.lineWidth = 4.5;
        g.setLineDash([12, 10]);
        line([hx - 16 * s, hy], [focusX + 35, focusY - 80], "rgba(225, 29, 72, 0.72)", 4.5);
        g.restore();
      } else if (showLaptops) {
        // Laptop / notebook / phone distracting them!
        if ((rIdx + cIdx) % 3 === 0) {
          // Open laptop
          pth([[sx - 24 * s, row.y - 10 * s], [sx + 24 * s, row.y - 10 * s], [sx + 18 * s, row.y - 46 * s], [sx - 18 * s, row.y - 46 * s]], "#1e293b", 3, "#e2e8f0", true);
        } else if ((rIdx + cIdx) % 3 === 1) {
          // Glowing phone
          box(sx - 10 * s, row.y - 44 * s, 20 * s, 32 * s, "#38bdf8", 4, "#0f172a", 3);
        } else {
          // Notebook
          box(sx - 22 * s, row.y - 16 * s, 44 * s, 10 * s, "#fef08a", 2, "#78350f", 2.5);
        }
      }
    });
  });
}

function drawTepOTS(D, headX, headY, headR, stainX, stainY, stainRx, stainRy, showSweat = false, sweatT = 0) {
  const { g, dot, oval, path: pth } = D;
  g.save();
  // Yellow shirt shoulder & torso extending cleanly off bottom edge
  g.fillStyle = "#fde047";
  g.strokeStyle = "#181512";
  g.lineWidth = 10;
  g.beginPath();
  g.moveTo(-80, 2020);
  g.quadraticCurveTo(-30, headY + headR * 0.9, headX + 35, headY + headR * 0.85);
  g.quadraticCurveTo(headX + headR * 1.45, headY + headR * 0.9, headX + headR * 1.32, 2020);
  g.closePath();
  g.fill();
  g.stroke();
  // Coffee stain peeking around chest edge for unmistakable continuity
  oval(stainX, stainY, stainRx, stainRy, "#6f3b1e", "#4a2511", 4);
  // Head back
  dot(headX, headY, headR, "#f5d0a9", "#181512", 10);
  // Dark hair fringe around lower back of head
  g.fillStyle = "#181512";
  g.beginPath();
  g.arc(headX, headY - headR * 0.08, headR * 0.98, Math.PI * 0.94, Math.PI * 2.06);
  g.fill();
  // Iconic Tép red cap + backwards left bill!
  g.fillStyle = "#ef4444";
  g.strokeStyle = "#181512";
  g.lineWidth = 10;
  // Backwards bill sticking out left
  pth([
    [headX - headR * 0.88, headY - headR * 0.25],
    [headX - headR * 1.42, headY - headR * 0.04],
    [headX - headR * 1.32, headY + headR * 0.20],
    [headX - headR * 0.78, headY + headR * 0.06],
  ], "#181512", 9, "#dc2626", true);
  // Main cap dome
  g.beginPath();
  g.arc(headX, headY - headR * 0.14, headR * 1.03, Math.PI * 0.96, Math.PI * 2.04);
  g.closePath();
  g.fill();
  g.stroke();
  // Back strap cutout on cap
  g.fillStyle = "#181512";
  g.beginPath();
  g.arc(headX + headR * 0.05, headY - headR * 0.18, headR * 0.30, Math.PI, Math.PI * 2);
  g.closePath();
  g.fill();
  if (showSweat) {
    drawSweatDrop(D, [headX + headR * 0.62, headY - headR * 0.2], (sweatT * 0.9) % 1, 1.5, 1);
  }
  g.restore();
}

function drawShot(sid, D, t, dur) {
  const { g, box, dot, oval, line, path: pth, label, tr } = D;
  const u = t;

  // === SH01: MACRO / LOW CU — Coffee spill slams under imagined spotlight ===
  if (sid === "sh01_ecu_coffee_spot") {
    const spotOn = smooth(t, 0.25, 0.65);
    if (spotOn > 0.02) {
      drawSpotlight(D, 540, 1520, 155, 118, 385, 0.34 * spotOn, true, false);
    }
    // Floating imagined crowd eyes peeking from the dark periphery!
    const eyeA = smooth(t, 1.35, 2.0);
    if (eyeA > 0.02) {
      g.save();
      g.globalAlpha = eyeA * 0.92;
      drawImaginedEye(D, 155, 760 + 8 * S(t * 2), 1.15, 10);
      drawImaginedEye(D, 915, 710 - 8 * S(t * 2), 1.10, -10);
      drawImaginedEye(D, 175, 1140 + 6 * C(t * 2.4), 0.95, 12);
      drawImaginedEye(D, 895, 1110 - 6 * C(t * 2.4), 1.0, -12);
      g.restore();
    }

    const tep = body(3, u * 1.4);
    attachCoffeeStain(tep, D);
    tep.y = -105;
    tep.lean = 2;
    const lookDown = smooth(t, 0.0, 0.55) * (1 - smooth(t, 1.2, 1.7));
    tep.tilt = mix(-4, 14, lookDown);
    const handsUp = smooth(t, 0.55, 1.25);
    tep.A = pos([-54, -122], [-78, -196], handsUp, 12);
    tep.B = pos([54, -122], [78, -196], handsUp, 12);
    tep.f = {
      open: 100,
      arch: -55,
      smile: -48,
      mouth: 42 + 12 * S(t * 6),
      look: lookDown > 0.3 ? 0 : 12 * S(t * 3),
    };
    const j = drawActor(D, tep, 540, 1495, 2.05, false, true);
    drawSweatDrop(D, [540 + j.H[0] * 2.05, 1495 + j.H[1] * 2.05], (t * 0.8) % 1, 1.35, -1);

    // Subtle dashed red ring highlighting the coffee stain on shirt at 0.3–1.8s
    const ringA = smooth(t, 0.2, 0.5) * (1 - smooth(t, 2.4, 3.0));
    if (ringA > 0.02) {
      g.save();
      g.globalAlpha = ringA;
      g.setLineDash([14, 10]);
      oval(556, 1170, 86, 68, null, "#ef4444", 7);
      g.restore();
    }
    return;
  }

  // === SH02: HIGH WS PARADOX — Busy sunlit street, NOBODY looking at Tép! ===
  if (sid === "sh02_pov_street_paradox") {
    // Distant bustling passersby cleanly spaced, looking completely AWAY from Tép
    const coSau = body(5, u * 1.2);
    applyV3Gait(coSau, t * 4.0 + 1.4, "di");
    coSau.f = { open: 66, smile: 28, look: -25 };
    drawActor(D, coSau, 295 - t * 18, 1215, 0.84, true, true);

    const chuTu = body(4, u * 1.1);
    applyV3Gait(chuTu, t * 3.8 + 0.5, "di");
    chuTu.f = { open: 68, smile: 15, look: -35 };
    drawActor(D, chuTu, 155 + t * 14, 1355, 1.06, true, true);

    const na = body(2, u * 1.3);
    applyV3Gait(na, t * 4.2 + 2.2, "di");
    na.f = { open: 66, smile: 18, look: 45 };
    drawActor(D, na, 885 + t * 16, 1345, 1.08, false, true);

    // Center tiny isolated Tép shrinking under his imagined spotlight beam!
    drawSpotlight(D, 535, 1365, 120, 58, 162, 0.30, true, false);
    const tep = body(3, u * 1.8);
    attachCoffeeStain(tep, D);
    tep.A = [-52, -162];
    tep.B = [52, -162];
    tep.lean = 3;
    tep.f = { open: 95, arch: -52, smile: -42, mouth: 28, look: 40 * S(t * 2.5) };
    drawActor(D, tep, 535, 1358, 1.04, false, true);

    if (t > 1.0) {
      const qk = ease(Math.min(1, (t - 1.0) / 0.30));
      tr(690, 825, 0, () => drawOutlinedQ(D, 0, 0, 128), qk);
    }
    return;
  }

  // === SH03: SIDE TRACKING MS — Tép panics running (swingArms "chay") dodging street crowd! ===
  if (sid === "sh03_panic_track_side") {
    // Background pedestrians walking opposite direction, pushed higher/further for clear hero silhouette
    const chuTu = body(4, u);
    applyV3Gait(chuTu, t * 4.2, "di");
    chuTu.f = { open: 62, smile: 15, look: 10 };
    drawActor(D, chuTu, 1180 - t * 210, 1235, 0.90, true, true);

    const coSau = body(5, u + 0.8);
    applyV3Gait(coSau, t * 4.0 + 1.1, "di");
    coSau.f = { open: 62, smile: 28, look: 15 };
    drawActor(D, coSau, 1660 - t * 210, 1230, 0.88, true, true);

    // Hero Tép sprinting hard with V3 swingArms("chay") + locked coffee stain!
    const tep = body(3, u * 1.4);
    attachCoffeeStain(tep, D);
    applyV3Gait(tep, t * 11.2, "chay");
    tep.f = { open: 98, arch: -55, smile: -50, mouth: 44, look: -48 };
    const tx = 445 + 24 * S(t * 2.2);
    const j = drawActor(D, tep, tx, 1410, 1.50, false, true);
    drawSweatDrop(D, [tx + j.H[0] * 1.50, 1410 + j.H[1] * 1.50], (t * 1.2) % 1, 1.18, -1);

    // Speed wind streaks trailing cleanly behind Tép's left side
    g.strokeStyle = "rgba(255,255,255,0.68)";
    g.lineWidth = 6;
    for (let i = 0; i < 4; i++) {
      const sy = 1040 + i * 74;
      const sx = 280 - ((t * 480 + i * 95) % 190);
      line([sx, sy], [sx - 92, sy], "rgba(255,255,255,0.68)", 5.5);
    }
    return;
  }

  // === SH04: OTS BEHIND TÉP — Imagined red gaze arrows converging from Na, Tếu, Chú Tư ===
  if (sid === "sh04_ots_imagined_eyes") {
    const bgActors = [
      { id: 2, x: 350, y: 1275, s: 0.98, flip: false },
      { id: 0, x: 640, y: 1250, s: 0.94, flip: true },
      { id: 4, x: 905, y: 1285, s: 1.02, flip: true },
    ];
    bgActors.forEach((a, idx) => {
      const act = body(a.id, u + idx);
      act.f = { open: 85, arch: 25, smile: 48, skew: 30, look: a.x > 500 ? -40 : 40 };
      drawActor(D, act, a.x, a.y, a.s, a.flip, true);
      // Dashed red gaze beam shooting toward Tép's shoulder
      g.save();
      g.setLineDash([12, 10]);
      line([a.x, a.y - 250 * a.s], [295, 1340], "rgba(239,68,68,0.68)", 5);
      g.restore();
      // Floating imagined eye CLEARLY above each character's head (no cyclops overlap!)
      drawImaginedEye(D, a.x, a.y - 455 * a.s, 0.78, a.x > 500 ? -8 : 8);
    });

    // Foreground-left OTS silhouette of Tép WITH iconic red backwards cap!
    drawTepOTS(D, 185, 1210, 165, 340, 1545, 34, 48, true, t);
    return;
  }

  // === SH05: MS STREET — Kính walks in from right (flipX=true) to reassure panting Tép ===
  if (sid === "sh05_kinh_enters_ms") {
    // Fading spotlight fading out as Kính brings calm reason
    const fade = Math.max(0, 1 - t / 1.8);
    if (fade > 0.02) drawSpotlight(D, 305, 1395, 0, 72, 180, 0.24 * fade, false, false);

    // Tép left (panting, leaning slightly, coffee stain locked!)
    const tep = body(3, u * 1.4);
    attachCoffeeStain(tep, D);
    tep.lean = 7 * Math.max(0, 1 - t / 1.6);
    tep.A = [-52, -128];
    tep.B = [54, -128];
    tep.f = {
      open: 78,
      arch: mix(-42, 10, smooth(t, 1.4, 2.2)),
      smile: mix(-28, 18, smooth(t, 1.6, 2.5)),
      look: 48,
    };
    drawActor(D, tep, 305, 1390, 1.42, false, true);

    // Kính walks in cleanly from right with V3 swingArms("di") -> stops and gestures!
    const walkP = Math.min(1, t / 1.35);
    const kx = mix(960, 685, ease(walkP));
    const kinh = body(1, u * 1.2);
    if (walkP < 1) {
      applyV3Gait(kinh, t * 6.4, "di");
    } else {
      const talk = smooth(t, 1.45, 1.9);
      kinh.A = [-54, -124];
      kinh.B = pos([56, -124], [108, -196 + 8 * S(t * 5)], talk, 10);
    }
    kinh.f = { open: 66, arch: 30, smile: 62, teeth: 25, look: 45 };
    drawActor(D, kinh, kx, 1390, 1.42, true, true);
    return;
  }

  // === SH06: CORNELL CLASSROOM WS — Subject walks in wearing loud polka-star T-shirt ===
  if (sid === "sh06_cornell_doorway_ws") {
    // Wooden classroom doorway on left wall
    box(36, 725, 186, 480, "#5c3d2e", 8, "#291811", 7);
    box(52, 742, 152, 462, "#fef3c7", 4, "#291811", 4);
    label("CORNELL", 540, 465, 58, "#dcfce7");
    label("THÍ NGHIỆM TÂM LÝ", 540, 545, 36, "#fef08a");

    // 12 calm students seated looking at chalkboard
    drawClassroomCrowd(D, { redCount: 0, showLaptops: true });

    // Subject student (Tếu wearing loud orange polka-star shirt!) enters from doorway!
    const ep = Math.min(1, t / 1.55);
    const sx = mix(95, 225, ease(ep));
    const subj = body(0, u * 1.2);
    attachLoudShirt(subj, D);
    if (ep < 1) applyV3Gait(subj, t * 6.0, "di");
    subj.f = { open: 84, arch: -36, smile: -25, look: 52 };
    drawActor(D, subj, sx, 1280, 1.18, false, true);
    return;
  }

  // === SH07: CORNELL ROOM — 50% (6/12) red gaze beams light up! ===
  if (sid === "sh07_room_guess_50") {
    label("NGƯỜI MẶC ĐOÁN:", 540, 448, 36, "#fef3c7");
    const pop = ease(Math.min(1, t / 0.35));
    tr(540, 545, 0, () => {
      label("50% NHÌN MÌNH!", 0, 0, 70, "#fb7185");
    }, pop);

    drawClassroomCrowd(D, { redCount: 6, focusX: 215, focusY: 1120, showLaptops: false });

    const subj = body(0, u * 1.5);
    attachLoudShirt(subj, D);
    subj.A = [-48, -168];
    subj.B = [48, -168];
    subj.f = { open: 98, arch: -52, smile: -46, mouth: 32, look: 45 };
    const j = drawActor(D, subj, 215, 1280, 1.22, false, true);
    drawSweatDrop(D, [215 + j.H[0] * 1.22, 1280 + j.H[1] * 1.22], (t * 0.9) % 1, 1.1, -1);
    return;
  }

  // === SH08: CORNELL ROOM — Snap! Only 2/12 (<25%) notice! Others distracted! ===
  if (sid === "sh08_room_reality_25") {
    label("THỰC TẾ CHỈ CÓ:", 540, 448, 36, "#dcfce7");
    const pop = ease(Math.min(1, t / 0.35));
    tr(540, 545, 0, () => {
      label("< 25% NHẬN RA!", 0, 0, 70, "#4ade80");
    }, pop);

    drawClassroomCrowd(D, { redCount: 2, focusX: 215, focusY: 1120, showLaptops: true });

    const subj = body(0, u * 1.2);
    attachLoudShirt(subj, D);
    subj.f = { open: 80, arch: 32, smile: 46, look: 42 };
    drawActor(D, subj, 215, 1280, 1.22, false, true);
    return;
  }

  // === SH09: THEATRICAL LOW CU — Spotlight lamp rig slams down over Tép! ===
  if (sid === "sh09_spotlight_slam_cu") {
    const drop = ease(Math.min(1, t / 0.42));
    const lampY = mix(80, 420, drop);
    drawSpotlight(D, 540, 1525, lampY, 108, 370, 0.40 * drop, true, false);

    const tep = body(3, u * 1.4);
    attachCoffeeStain(tep, D);
    tep.lean = 2;
    tep.A = [-62, -142];
    tep.B = [62, -142];
    tep.f = { open: 100, arch: -48, smile: -34, mouth: 28, look: 20 * S(t * 2.8) };
    const j = drawActor(D, tep, 540, 1500, 1.88, false, true);
    drawSweatDrop(D, [540 + j.H[0] * 1.88, 1500 + j.H[1] * 1.88], (t * 0.8) % 1, 1.28, 1);
    return;
  }

  // === SH10: IN-WORLD ECU — Brain bulb projects giant magnifying spotlight onto coffee stain! ===
  if (sid === "sh10_brain_beam_ecu") {
    // Tép shifted slightly lower so brain-spotlight attaches DIRECTLY above head (NO white card!)
    const tep = body(3, u * 1.2);
    attachCoffeeStain(tep, D);
    tep.A = [-54, -124];
    tep.B = [54, -124];
    tep.f = { open: 95, arch: -45, smile: -36, mouth: 24, look: 0 };
    drawActor(D, tep, 540, 1510, 1.78, false, true);

    // Overhead brain thought projector emitting cone directly onto Tép's shirt!
    const pulseS = 1 + 0.05 * S(t * 5);
    g.save();
    // Beam straight from thought-projector down onto the stain!
    const bGrad = g.createLinearGradient(540, 620, 556, 1265);
    bGrad.addColorStop(0, "rgba(255, 232, 92, 0.56)");
    bGrad.addColorStop(1, "rgba(239, 68, 68, 0.24)");
    g.fillStyle = bGrad;
    g.beginPath();
    g.moveTo(475, 620);
    g.lineTo(605, 620);
    g.lineTo(690, 1290);
    g.lineTo(420, 1290);
    g.closePath();
    g.fill();

    // Brain bulb cloud above head
    drawThoughtCloud(D, 540, 535, 118, 0, "#fbbf24");
    tr(540, 526, 0, () => {
      // Cute stylized pink brain icon
      oval(-26, -6, 32, 26, "#fda4af", "#9f1239", 4.5);
      oval(26, -6, 32, 26, "#fda4af", "#9f1239", 4.5);
      oval(0, -18, 30, 22, "#fecdd3", "#9f1239", 4.5);
      oval(-16, 12, 24, 18, "#fda4af", "#9f1239", 4);
      oval(16, 12, 24, 18, "#fda4af", "#9f1239", 4);
      // Small bright lamp rays
      line([0, -56], [0, -76], "#f59e0b", 6);
      line([-46, -42], [-62, -56], "#f59e0b", 6);
      line([46, -42], [62, -56], "#f59e0b", 6);
    }, pulseS);

    // Magnifying lens magnifying the tiny coffee stain right on Tép's shirt!
    const lensR = mix(72, 108, ease(Math.min(1, t / 0.9)));
    g.save();
    oval(556, 1220, lensR, lensR * 0.85, "rgba(255,248,214,0.86)", "#ef4444", 9);
    // Magnified brown splash inside the lens
    oval(556, 1220, lensR * 0.56, lensR * 0.40, "#6f3b1e", "#4a2511", 4);
    dot(556 - lensR * 0.35, 1220 - lensR * 0.22, lensR * 0.14, "#8c4a26");
    dot(556 + lensR * 0.38, 1220 + lensR * 0.18, lensR * 0.12, "#6f3b1e");
    // Lens handle
    line([556 + lensR * 0.72, 1220 + lensR * 0.60], [556 + lensR * 1.45, 1220 + lensR * 1.25], "#991b1b", 22);
    g.restore();

    // Small clean pill label clearly ABOVE Tép's head (between brain & hat!)
    box(395, 672, 290, 56, "#1e293b", 28, "#facc15", 4.5);
    label("TỰ PHÓNG TO!", 540, 700, 32, "#fef08a");
    g.restore();
    return;
  }

  // === SH11: OTS CITY BUS REVEAL — Na turned around for the BUS, NOT Tép! ===
  if (sid === "sh11_ots_bus_reveal") {
    // Rolling bright blue-yellow city bus clearly VISIBLE between Tép and Na!
    const busX = mix(-280, 555, ease(Math.min(1, t / 1.55)));
    drawCityBusFull(D, busX, 1045, 0.94);

    // Pedestrians standing further right at curb/bus stop so bus dominates center-left gap
    const na = body(2, u * 1.3);
    na.A = [-52, -124];
    na.B = pos([54, -124], [86, -210], smooth(t, 0.9, 1.4), 10);
    na.f = { open: 72, arch: 28, smile: 46, look: mix(-45, 38, smooth(t, 0.35, 0.9)) };
    drawActor(D, na, 765, 1360, 1.24, false, true);

    // Small bus thought cloud lifted cleanly ABOVE Na's hair!
    const bPop = ease(Math.min(1, Math.max(0, (t - 0.55) / 0.30)));
    if (bPop > 0.02) {
      tr(790, 775, 0, () => {
        drawThoughtCloud(D, 0, 0, 62, -1, "#0284c7");
        drawMiniBusIcon(D, 0, -2, 0.92);
      }, bPop);
    }

    // Chú Tư calmly waiting beside bus stop right
    const chuTu = body(4, u);
    chuTu.f = { open: 64, smile: 18, look: -35 };
    drawActor(D, chuTu, 975, 1365, 1.16, true, true);

    // Foreground-left OTS Tép WITH iconic red backwards cap!
    drawTepOTS(D, 155, 1230, 155, 292, 1540, 28, 42, false, t);
    return;
  }

  // === SH12: DUSK CITY WS — Every single person has THEIR OWN small spotlight & thought icon! ===
  if (sid === "sh12_many_spotlights_ws") {
    const people = [
      { id: 4, x: 165, icon: "work", flip: false, walk: 0.4 },
      { id: 5, x: 420, icon: "bowl", flip: true, walk: 1.5 },
      { id: 0, x: 675, icon: "coffee", flip: false, walk: 2.3 },
      { id: 2, x: 915, icon: "bus", flip: true, walk: 3.1 },
    ];
    people.forEach((pr, idx) => {
      const px = pr.x + 10 * S(t * 1.4 + idx);
      drawSpotlight(D, px, 1385, 85, 36, 108, 0.25, true, false);
      const act = body(pr.id, u + pr.walk);
      applyV3Gait(act, t * 2.6 + pr.walk, "di");
      act.f = { open: 66, smile: 22, look: 10 };
      drawActor(D, act, px, 1378, 0.96, pr.flip, true);

      const bp = ease(Math.min(1, Math.max(0, (t - idx * 0.18) / 0.35)));
      tr(px, 820 - (idx % 2) * 80, 0, () => {
        drawThoughtCloud(D, 0, 0, 62, 0, "#fbbf24");
        if (pr.icon === "work") drawBriefcaseIcon(D, 0, -2, 0.92);
        if (pr.icon === "bowl") drawBowlIcon(D, 0, 0, 0.95);
        if (pr.icon === "coffee") drawCoffeeCupIcon(D, 0, 0, 0.92);
        if (pr.icon === "bus") drawMiniBusIcon(D, 0, 0, 0.90);
      }, bp);
    });
    return;
  }

  // === SH13: GOLDEN HOUR STATIC CU — Deep breath, spotlight visibly snaps OFF, warm relief smile! ===
  if (sid === "sh13_breath_cu") {
    const lampOff = t >= 2.25;
    drawSpotlight(D, 540, 1525, 225, 114, 355, lampOff ? 0 : 0.28, true, lampOff);

    // Subtle rising shoulders on deep inhale (0.3–1.8s), gentle exhale puffs (1.9–3.0s)
    const inhale = smooth(t, 0.3, 1.5) * (1 - smooth(t, 1.9, 2.7));
    const smileOn = smooth(t, 2.15, 2.95);

    const tep = body(3, u * 1.1);
    attachCoffeeStain(tep, D);
    tep.y = -105 - 12 * inhale;
    tep.lean = 0;
    tep.A = [-56 - 6 * inhale, -124 - 10 * inhale];
    tep.B = [56 + 6 * inhale, -124 - 10 * inhale];
    tep.f = {
      open: inhale > 0.35 ? 10 : 72,
      arch: mix(-15, 42, smileOn),
      smile: mix(5, 86, smileOn),
      teeth: 40 * smileOn,
      look: 0,
    };
    drawActor(D, tep, 540, 1510, 2.12, false, true);

    // Soft white exhale puffs releasing upward right as lamp turns off
    if (t >= 1.95 && t <= 3.35) {
      const ep = (t - 1.95) / 1.4;
      g.save();
      g.globalAlpha = Math.max(0, 1 - ep) * 0.78;
      oval(585 + ep * 120, 1015 - ep * 65, 26 + ep * 38, 18 + ep * 24, "#ffffff");
      oval(635 + ep * 155, 985 - ep * 95, 18 + ep * 28, 14 + ep * 18, "#ffffff");
      g.restore();
    }
    return;
  }

  // === SH14: GOLDEN TRACK MS — Tép strolls proudly (swingArms "di"), coffee stain 100% intact! ===
  if (sid === "sh14_confident_stroll_track") {
    const tep = body(3, u * 1.3);
    attachCoffeeStain(tep, D);
    applyV3Gait(tep, t * 6.8, "di");
    tep.f = { open: 68, arch: 44, smile: 86, teeth: 38, look: 20 };
    drawActor(D, tep, 495 + 22 * S(t * 1.6), 1390, 1.54, false, true);
    return;
  }

  // === SH15: GOLDEN STATIC CU — Kính pushes glasses outer rim ONCE & nods satisfied ===
  if (sid === "sh15_kinh_cu_glasses") {
    const push = smooth(t, 0.45, 0.85) * (1 - smooth(t, 1.45, 1.95));
    const lookShift = smooth(t, 0.15, 0.40);
    // pulse takes 5 args: (u, a, b, c, d)!
    const nod = pulse(t, 1.45, 1.85, 2.25, 2.65) * 10;

    const kinh = body(1, u * 1.0);
    kinh.A = [-56, -124];
    kinh.B = push > 0.02 ? pos([56, -124], [76, -296], push, 14) : [56, -124];
    if (push > 0.02) kinh.bE = pos([86, -165], [126, -228], push);
    kinh.tilt = nod;
    kinh.f = { open: 62, arch: 42, smile: 78, teeth: 28, look: mix(0, 48, lookShift) };
    drawActor(D, kinh, 540, 1560, 2.52, false, true);

    // Subtle crisp sparkle right on outer glasses rim at apex of push
    if (t >= 0.78 && t <= 1.45) {
      const sp = 1 - Math.abs(t - 1.1) / 0.35;
      if (sp > 0) {
        tr(726, 815, 0, () => {
          line([-22, 0], [22, 0], "#fef08a", 6);
          line([0, -22], [0, 22], "#fef08a", 6);
          dot(0, 0, 7, "#ffffff");
        }, Math.max(0.2, sp * 1.25));
      }
    }
    return;
  }

  // === SH16: DEPTH TWO-SHOT SUNSET ENDING — Tép proud foreground-left, Kính relaxed behind-right ===
  if (sid === "sh16_sunset_duo_end") {
    // Distant peaceful dusk passerby walking higher up in far lane — zero overlap with Tép's waving arm!
    const bgNa = body(2, u);
    applyV3Gait(bgNa, t * 2.5 + 1.0, "di");
    bgNa.f = { open: 60, smile: 30 };
    drawActor(D, bgNa, 575 + t * 14, 1212, 0.62, false, true);

    // Background-right: Kính relaxed smiling wave under golden awning
    const kinh = body(1, u * 1.1);
    const kw = smooth(t, 0.35, 0.9);
    kinh.A = [-54, -124];
    kinh.B = kw > 0.02 ? pos([56, -124], [94 + 10 * S(t * 7), -244], kw, 10) : [56, -124];
    if (kw > 0.02) kinh.bE = pos([84, -165], [88, -184], kw);
    kinh.f = { open: 62, arch: 44, smile: 80, teeth: 32, look: -30 };
    drawActor(D, kinh, 810, 1320, 1.18, true, true);

    // Foreground-left: Tép large waving warmly, coffee stain PROUDLY intact!
    const tep = body(3, u * 1.2);
    attachCoffeeStain(tep, D);
    const tw = smooth(t, 0.25, 0.75);
    tep.A = [-56, -124];
    tep.B = tw > 0.02 ? pos([56, -124], [96 + 14 * S(t * 8), -252], tw, 12) : [56, -124];
    if (tw > 0.02) tep.bE = pos([86, -165], [90, -184], tw);
    tep.f = { open: 66, arch: 50, smile: 88, teeth: 48, mouth: 22, look: 16 };
    drawActor(D, tep, 315, 1465, 1.66, false, true);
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
console.log("ALL EP09 CINEMA V2 CLIPS RENDERED!");
