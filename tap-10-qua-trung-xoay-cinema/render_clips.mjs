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

function drawVectorCheck(D, x, y, r = 18, col = "#16a34a", w = 7) {
  D.path([[x - r, y + 2], [x - r * 0.25, y + r * 0.78], [x + r * 1.05, y - r * 0.78]], col, w);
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

// === CRISP SHADED 2.5D EGG (supports wobble tilt, spin motion arcs, X-ray transparency!) ===
function drawEgg(D, x, y, rx = 74, ry = 98, opts = {}) {
  const { g, oval, dot } = D;
  const { rot = 0, spinning = 0, xray = 0, shadow = true, solidCore = false, swirlAngle = 0, coreColor = "#facc15" } = opts;
  if (shadow) {
    oval(x + 22, y + ry * 0.88, rx * 1.28, ry * 0.22, "rgba(44, 24, 10, 0.28)");
  }
  g.save();
  g.translate(x, y);
  g.rotate(rot);

  // Spin blur arcs orbiting equator!
  if (spinning > 0.05) {
    g.save();
    g.globalAlpha = Math.min(0.85, spinning);
    g.strokeStyle = "#38bdf8";
    g.lineWidth = Math.max(4, rx * 0.09);
    g.beginPath();
    g.ellipse(0, ry * 0.06, rx * 1.48, ry * 0.34, 0, Math.PI * 0.12, Math.PI * 0.88);
    g.stroke();
    g.beginPath();
    g.ellipse(0, ry * 0.06, rx * 1.48, ry * 0.34, 0, Math.PI * 1.15, Math.PI * 1.85);
    g.stroke();
    // Arrowhead on front arc
    const ax = rx * 1.48 * C(Math.PI * 0.12);
    const ay = ry * 0.06 + ry * 0.34 * S(Math.PI * 0.12);
    D.path([[ax - 12, ay - 16], [ax, ay], [ax + 16, ay - 8]], "#0284c7", Math.max(4, rx * 0.08));
    g.restore();
  }

  // Egg silhouette path (slightly narrower at top crown!)
  const drawEggPath = (sx = 1, sy = 1) => {
    g.beginPath();
    g.moveTo(0, -ry * sy);
    g.bezierCurveTo(rx * 0.85 * sx, -ry * sy, rx * sx, -ry * 0.12 * sy, rx * sx, ry * 0.32 * sy);
    g.bezierCurveTo(rx * sx, ry * 0.86 * sy, rx * 0.56 * sx, ry * sy, 0, ry * sy);
    g.bezierCurveTo(-rx * 0.56 * sx, ry * sy, -rx * sx, ry * 0.86 * sy, -rx * sx, ry * 0.32 * sy);
    g.bezierCurveTo(-rx * sx, -ry * 0.12 * sy, -rx * 0.85 * sx, -ry * sy, 0, -ry * sy);
    g.closePath();
  };

  // Outer shell
  drawEggPath(1, 1);
  if (xray > 0.02) {
    g.fillStyle = `rgba(255, 250, 238, ${mix(1, 0.25, xray)})`;
  } else {
    const grad = g.createRadialGradient(-rx * 0.30, -ry * 0.34, rx * 0.08, 0, 0, ry * 1.25);
    grad.addColorStop(0, "#fffdf8");
    grad.addColorStop(0.55, "#f5efe6");
    grad.addColorStop(1, "#dfd3c3");
    g.fillStyle = grad;
  }
  g.fill();
  g.lineWidth = Math.max(5, rx * 0.085);
  g.strokeStyle = "#3f2e21";
  g.stroke();

  // Interior X-Ray contents!
  if (xray > 0.1) {
    g.save();
    g.globalAlpha = Math.min(1, xray);
    drawEggPath(0.89, 0.89);
    g.fillStyle = solidCore ? "#fefce8" : "rgba(254, 240, 138, 0.45)";
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = solidCore ? "#ca8a04" : "#38bdf8";
    g.stroke();

    if (solidCore) {
      // Boiled egg: dense fused yolk anchored straight to white block!
      oval(0, ry * 0.16, rx * 0.46, ry * 0.34, coreColor, "#a16207", Math.max(4, rx * 0.05));
      // Hatch lines showing firm locked bond
      g.strokeStyle = "rgba(161, 98, 7, 0.48)";
      g.lineWidth = 3.5;
      D.line([-rx * 0.72, ry * 0.16], [-rx * 0.48, ry * 0.16], "rgba(161,98,7,0.48)", 4);
      D.line([rx * 0.48, ry * 0.16], [rx * 0.72, ry * 0.16], "rgba(161,98,7,0.48)", 4);
      D.line([0, -ry * 0.72], [0, -ry * 0.22], "rgba(161,98,7,0.48)", 4);
    } else {
      // Raw egg: swirling liquid yolk + flowing circular inertia arrows!
      const lx = Math.sin(swirlAngle) * rx * 0.20;
      const ly = ry * 0.18 + Math.cos(swirlAngle) * ry * 0.06;
      oval(lx, ly, rx * 0.44, ry * 0.31, "#fb923c", "#c2410c", Math.max(4, rx * 0.05));
      // Liquid swirl ring
      g.save();
      g.translate(0, ry * 0.18);
      g.strokeStyle = "#0284c7";
      g.lineWidth = Math.max(5, rx * 0.075);
      for (let i = 0; i < 2; i++) {
        const a0 = swirlAngle + i * pi;
        g.beginPath();
        g.ellipse(0, 0, rx * 0.66, ry * 0.40, 0, a0, a0 + 1.85);
        g.stroke();
        const ex = rx * 0.66 * C(a0 + 1.85);
        const ey = ry * 0.40 * S(a0 + 1.85);
        dot(ex, ey, Math.max(6, rx * 0.08), "#0284c7");
      }
      g.restore();
    }
    g.restore();
  } else {
    // Crisp specular shine on egg shell
    oval(-rx * 0.32, -ry * 0.36, rx * 0.16, ry * 0.24, "rgba(255,255,255,0.78)");
  }
  g.restore();
}

// === STYLED HAND / FINGER PRESSING EGG CROWN (diagonal side angle so headlines stay 100% clear!) ===
function drawFingerPress(D, tipX, tipY, side = -1, press = 0) {
  const { g, box, oval } = D;
  g.save();
  g.translate(tipX, tipY - mix(66, 0, press));
  g.rotate(side * -0.82);
  box(-22, -185, 44, 175, "#f5d0a9", 22, "#181512", 7);
  // Fingernail glint
  oval(0, -22, 14, 15, "#ffe4e6", "#9f1239", 3);
  g.restore();
}

// === WALNUT DINING TABLE (for full-room kitchen shots sh03, sh04, sh14) ===
function drawDiningTable(D, tx = 540, ty = 1135, w = 740) {
  const { box } = D;
  // Legs behind shadow
  box(tx - w * 0.40, ty + 28, 36, 260, "#6b4226", 6, "#2c1a0e", 6);
  box(tx + w * 0.40 - 36, ty + 28, 36, 260, "#6b4226", 6, "#2c1a0e", 6);
  // Tabletop slab
  box(tx - w * 0.5, ty - 24, w, 58, "#a56c3c", 10, "#3f2412", 7);
  box(tx - w * 0.5 + 8, ty - 18, w - 16, 18, "#c68b59", 4);
}

function drawShot(sid, D, t, dur) {
  const { g, box, dot, oval, line, path: pth, label, tr } = D;
  const u = t;

  // === SH01: MACRO TABLETOP ECU — 2 identical white eggs bathed in morning rays ===
  if (sid === "sh01_macro_two_eggs") {
    drawEgg(D, 330, 1085, 118, 154, { shadow: true });
    drawEgg(D, 750, 1085, 118, 154, { shadow: true });
    // Tiny subtle dashed mirror arrows showing "identical outside"
    g.save();
    g.setLineDash([12, 10]);
    line([465, 1075], [615, 1075], "#fff7ed", 5);
    g.restore();
    drawOutlinedQ(D, 540, 990, 92);
    return;
  }

  // === SH02: OTS BEHIND TÉU — Both eggs spinning fast, SỐNG? / CHÍN? ===
  if (sid === "sh02_spin_hook_ots") {
    drawEgg(D, 380, 1065, 98, 128, { rot: 0.14 * S(t * 16), spinning: 0.9 });
    drawEgg(D, 745, 1065, 98, 128, { rot: 0.14 * S(t * 16 + 1.2), spinning: 0.9 });
    if (t > 0.35) {
      const k = ease(Math.min(1, (t - 0.35) / 0.25));
      tr(562, 760, 0, () => drawOutlinedQ(D, 0, 0, 134), k);
    }
    // Foreground-left OTS shoulder & Tếu's unmistakable 3 hair wisps
    g.save();
    g.fillStyle = "#f8fafc";
    g.strokeStyle = "#181512";
    g.lineWidth = 10;
    g.beginPath();
    g.moveTo(-60, 2000);
    g.quadraticCurveTo(-20, 1360, 205, 1350);
    g.quadraticCurveTo(360, 1360, 340, 2000);
    g.closePath();
    g.fill();
    g.stroke();
    dot(155, 1245, 152, "#f5d0a9", "#181512", 10);
    pth([[135, 1094], [122, 1052]], "#181512", 8);
    pth([[158, 1090], [160, 1044]], "#181512", 8);
    pth([[182, 1096], [202, 1056]], "#181512", 8);
    g.restore();
    return;
  }

  // === SH03: KITCHEN WS — Tếu walks in (swingArms "di"), mixes eggs, panics! ===
  if (sid === "sh03_kitchen_mixup_ws") {
    const walkP = Math.min(1, t / 1.45);
    const tx = mix(-60, 275, ease(walkP));
    const teu = body(0, u * 1.2);
    if (walkP < 1) {
      applyV3Gait(teu, t * 6.5, "di");
    } else if (t < 2.8) {
      teu.A = [-52, -124];
      teu.B = [84, -158];
    } else {
      const panic = smooth(t, 2.8, 3.3);
      teu.A = pos([-52, -124], [-72, -210], panic, 12);
      teu.B = pos([84, -158], [72, -210], panic, 12);
    }
    teu.f = t < 2.8
      ? { open: 68, arch: 30, smile: 62, teeth: 28, look: 25 }
      : { open: 98, arch: -52, smile: -44, mouth: 38, look: 35 };
    const j = drawActor(D, teu, tx, 1350, 1.38, false, true);

    drawDiningTable(D, 625, 1140, 620);

    // Eggs rolling & swapping randomly across the table!
    const swapT = smooth(t, 1.35, 2.85);
    const ex1 = mix(510, 725, swapT) + 45 * S(swapT * pi);
    const ex2 = mix(725, 510, swapT) - 45 * S(swapT * pi);
    drawEgg(D, ex1, 1085, 36, 46, { rot: swapT * 4.5, spinning: swapT > 0.05 && swapT < 0.95 ? 0.7 : 0 });
    drawEgg(D, ex2, 1085, 36, 46, { rot: -swapT * 4.2, spinning: swapT > 0.05 && swapT < 0.95 ? 0.7 : 0 });

    if (t > 2.8) {
      drawSweatDrop(D, [tx + j.H[0] * 1.38, 1350 + j.H[1] * 1.38], ((t - 2.8) * 1.1) % 1, 1.15, -1);
      // Small imagined cracked yolk thought bubble lifted CLEANLY above Tếu's head!
      const bp = ease(Math.min(1, (t - 2.85) / 0.30));
      tr(275, 650, 0, () => {
        dot(0, 74, 10, "#ffffff", "#ef4444", 3.5);
        dot(0, 98, 6.5, "#ffffff", "#ef4444", 3);
        oval(0, 0, 76, 56, "#ffffff", "#ef4444", 5);
        oval(0, 8, 42, 16, "#fef08a", "#ca8a04", 3);
        oval(-4, 2, 18, 14, "#f97316", "#c2410c", 3);
      }, bp);
    }
    return;
  }

  // === SH04: DIAGONAL MS — 3-layer painter's order! Cô Sáu behind table spins BOTH eggs! ===
  if (sid === "sh04_cosau_spins_ms") {
    // LAYER 1: Characters cleanly spaced so Tếu sits LEFT of table, Cô Sáu stands BEHIND table!
    const teu = body(0, u * 1.1);
    teu.A = [-48, -124];
    teu.B = [48, -124];
    teu.f = { open: 84, arch: 15, smile: 12, look: 55 };
    drawActor(D, teu, 185, 1365, 1.34, false, true);

    const coSau = body(5, u * 1.2);
    coSau.A = [-48, -124];
    coSau.B = [48, -124];
    coSau.f = { open: 62, arch: 44, smile: 76, teeth: 28, look: -35 };
    drawActor(D, coSau, 755, 1360, 1.36, true, true);

    // LAYER 2: Walnut dining table slightly lower & clearer!
    drawDiningTable(D, 610, 1185, 620);

    // LAYER 3: Spinning eggs + Cô Sáu's graceful curved arm reaching right onto egg tops!
    const spinOn = smooth(t, 0.35, 0.9);
    drawEgg(D, 485, 1126, 42, 54, { rot: 0.14 * S(t * 17) * spinOn, spinning: spinOn });
    drawEgg(D, 665, 1126, 42, 54, { rot: 0.14 * S(t * 17 + 1) * spinOn, spinning: spinOn });

    // Curved arm emerging cleanly from Cô Sáu's right shoulder BELOW her chin (zero face crossing!)
    const handX = mix(665, 485, smooth(t, 0.1, 0.75)) + mix(0, 180, smooth(t, 1.0, 1.65));
    D.path([[735, 1175], [665, 1085], [handX, 1074]], "#181512", 11);
    dot(handX, 1074, 14, "#181512");
    return;
  }

  // === SH05: MACRO ECU — Fingers press BOTH crowns holding 1 second then lift! ===
  if (sid === "sh05_finger_stop_ecu") {
    const pressDown = smooth(t, 0.25, 0.75) * (1 - smooth(t, 1.85, 2.35));
    const isStopped = t >= 0.70;
    const isLifted = t >= 2.15;

    drawEgg(D, 330, 1085, 106, 140, {
      rot: isStopped ? 0 : 0.14 * S(t * 16),
      spinning: isStopped ? 0 : 0.9,
    });
    drawEgg(D, 750, 1085, 106, 140, {
      rot: isStopped ? 0 : 0.14 * S(t * 16 + 1),
      spinning: isStopped ? 0 : 0.9,
    });

    drawFingerPress(D, 330, 946, -1, pressDown);
    drawFingerPress(D, 750, 946, 1, pressDown);

    // Compact "1 GIÂY" circular timer right between fingers while pressed
    if (pressDown > 0.45 && !isLifted) {
      const p = Math.min(1, Math.max(0, (t - 0.72) / 1.1));
      g.save();
      oval(540, 825, 68, 68, "rgba(15,23,42,0.88)", "#38bdf8", 6);
      g.strokeStyle = "#facc15";
      g.lineWidth = 10;
      g.beginPath();
      g.arc(540, 825, 56, -pi / 2, -pi / 2 + tau * p);
      g.stroke();
      label("1s", 540, 827, 40, "#ffffff");
      g.restore();
    }
    return;
  }

  // === SH06: MACRO PAN — Left egg DEAD STILL (green check), right begins trembling ===
  if (sid === "sh06_left_dead_still") {
    drawEgg(D, 315, 1085, 114, 150, { rot: 0, spinning: 0 });
    const ck = ease(Math.min(1, Math.max(0, (t - 0.25) / 0.30)));
    tr(315, 845, 0, () => {
      dot(0, 0, 52, "#16a34a", "#14532d", 6);
      drawVectorCheck(D, 0, 0, 24, "#ffffff", 9);
    }, ck);

    const shake = t > 1.3 ? 0.08 * S(t * 24) : 0;
    drawEgg(D, 775, 1085, 114, 150, { rot: shake, spinning: t > 1.5 ? 0.5 : 0 });
    return;
  }

  // === SH07: DEEP FOCUS CU — Right egg wobbles & spins while Tếu drops jaw in bg! ===
  if (sid === "sh07_right_wobble_spin") {
    // Background blurred-feel smaller Tếu jaw-dropped watching the magic egg!
    const teu = body(0, u * 1.6);
    teu.A = [-62, -196];
    teu.B = [62, -196];
    teu.f = { open: 100, arch: -58, smile: -46, mouth: 66, look: 22 };
    const j = drawActor(D, teu, 330, 1180, 1.32, false, false);
    drawSweatDrop(D, [330 + j.H[0] * 1.32, 1180 + j.H[1] * 1.32], (t * 1.1) % 1, 1.18, -1);

    // Foreground right giant raw egg spinning itself!
    drawEgg(D, 650, 1150, 146, 192, { rot: 0.22 * S(t * 12), spinning: 1.0 });
    label("TỰ QUAY!", 650, 865, 44, "#e11d48");
    return;
  }

  // === SH08: X-RAY PUSH-IN — Shells turn translucent preparing inside reveal ===
  if (sid === "sh08_inertia_macro") {
    const xr = smooth(t, 0.35, 1.85);
    drawEgg(D, 325, 1040, 118, 156, { xray: xr, solidCore: true, swirlAngle: 0 });
    drawEgg(D, 755, 1040, 118, 156, { xray: xr, solidCore: false, swirlAngle: t * 5.2 });
    return;
  }

  // === SH09: IN-WORLD X-RAY BOILED — Solid fused core stops instantaneously! ===
  if (sid === "sh09_xray_boiled") {
    const press = smooth(t, 0.45, 0.95);
    const stop = t >= 0.85;
    drawEgg(D, 540, 995, 210, 275, {
      xray: 1.0,
      solidCore: true,
      shadow: false,
      rot: stop ? 0 : 0.08 * S(t * 14),
      spinning: stop ? 0 : 0.85,
    });
    drawFingerPress(D, 540, 718, -1, press);
    label("TRỨNG CHÍN: KHỐI ĐẶC", 540, 355, 48, "#fef08a");
    if (stop) {
      const ck = ease(Math.min(1, (t - 0.85) / 0.25));
      tr(540, 1365, 0, () => {
        box(-205, -42, 410, 84, "#16a34a", 42, "#dcfce7", 6);
        label("DỪNG CÙNG LÚC!", 0, 1, 38, "#ffffff");
      }, ck);
    }
    return;
  }

  // === SH10: IN-WORLD X-RAY RAW LIQUID — Swirling amber yolk freely gliding! ===
  if (sid === "sh10_xray_raw_liquid") {
    drawEgg(D, 540, 995, 210, 275, {
      xray: 1.0,
      solidCore: false,
      shadow: false,
      rot: 0.07 * S(t * 8),
      swirlAngle: t * 5.6,
      spinning: 0.7,
    });
    label("TRỨNG SỐNG: LÕI LỎNG", 540, 355, 48, "#38bdf8");
    return;
  }

  // === SH11: IN-WORLD X-RAY RAW DRAG — Shell stops 1s, liquid keeps spinning, drags shell! ===
  if (sid === "sh11_xray_raw_drag") {
    const press = smooth(t, 0.25, 0.65) * (1 - smooth(t, 1.35, 1.75));
    const held = t >= 0.55 && t < 1.55;
    const restart = smooth(t, 1.55, 2.2);

    drawEgg(D, 540, 995, 210, 275, {
      xray: 1.0,
      solidCore: false,
      shadow: false,
      rot: held ? 0 : (0.14 * S(t * 11)) * (t < 0.55 ? 1 : restart),
      swirlAngle: t * 6.5, // Liquid NEVER STOPS spinning!
      spinning: held ? 0 : restart > 0.1 ? restart : 0.8,
    });
    drawFingerPress(D, 540, 718, 1, press);

    if (held) {
      label("VỎ DỪNG — LÕI VẪN QUAY!", 540, 355, 44, "#fb923c");
    } else if (t >= 1.55) {
      label("LÕI KÉO VỎ QUAY TIẾP!", 540, 355, 46, "#38bdf8");
    } else {
      label("QUÁN TÍNH LÕI LỎNG!", 540, 355, 46, "#fef08a");
    }
    return;
  }

  // === SH12: LIVE 3-STEP DEMO (1. XOAY -> 2. CHẠM -> 3. NHẤC) ===
  if (sid === "sh12_3step_demo_bar") {
    const step = t < 1.35 ? 1 : t < 2.65 ? 2 : 3;
    const press = step === 2 ? smooth(t, 1.35, 1.65) : step === 3 ? 1 - smooth(t, 2.65, 2.95) : 0;

    // 3 glowing badges anchored WELL ABOVE the diagonal finger & egg!
    const chips = [
      { n: 1, x: 250, txt: "1. XOAY", active: step === 1 },
      { n: 2, x: 540, txt: "2. CHẠM", active: step === 2 },
      { n: 3, x: 830, txt: "3. NHẤC", active: step === 3 },
    ];
    chips.forEach((c) => {
      box(c.x - 118, 495, 236, 78, c.active ? "#f59e0b" : "rgba(255,255,255,0.86)", 22, c.active ? "#78350f" : "#64748b", c.active ? 7 : 4);
      label(c.txt, c.x, 535, 34, c.active ? "#181512" : "#334155");
    });

    drawEgg(D, 540, 1085, 118, 156, {
      rot: step === 1 ? 0.14 * S(t * 16) : step === 3 ? 0.16 * S(t * 12) : 0,
      spinning: step === 1 ? 0.9 : step === 3 ? 0.85 : 0,
    });
    drawFingerPress(D, 540, 928, -1, press);
    return;
  }

  // === SH13: VERDICT PAIR — Left STILL = CHÍN, Right SPIN = SỐNG ===
  if (sid === "sh13_verdict_pair") {
    drawEgg(D, 315, 1085, 108, 142, { rot: 0, spinning: 0 });
    box(170, 775, 290, 82, "#16a34a", 24, "#14532d", 6);
    drawVectorCheck(D, 222, 816, 17, "#ffffff", 7);
    label("CHÍN (IM)", 340, 816, 36, "#ffffff");

    drawEgg(D, 765, 1085, 108, 142, { rot: 0.18 * S(t * 12), spinning: 0.95 });
    box(615, 775, 300, 82, "#f59e0b", 24, "#78350f", 6);
    label("SỐNG (QUAY)", 765, 816, 34, "#181512");
    return;
  }

  // === SH14: WARM BREAKFAST CHEER — Peeled golden boiled eggs on plate, raw egg safe in basket! ===
  if (sid === "sh14_teu_cheer_breakfast") {
    // Tếu clapping joyfully CLEARLY left of table so hands are 100% unobstructed!
    const teu = body(0, u * 1.6);
    const clap = 0.5 + 0.5 * S(t * 14);
    teu.A = [-54 + clap * 38, -205];
    teu.B = [54 - clap * 38, -205];
    teu.f = { open: 66, arch: 50, smile: 92, teeth: 55, mouth: 28, look: 20 };
    drawActor(D, teu, 200, 1365, 1.38, false, true);

    // Cô Sáu proud behind/right!
    const coSau = body(5, u * 1.2);
    coSau.A = [-58, -135];
    coSau.B = [58, -135];
    coSau.f = { open: 60, arch: 48, smile: 84, teeth: 32, look: -32 };
    drawActor(D, coSau, 850, 1360, 1.36, true, true);

    drawDiningTable(D, 575, 1185, 520);

    // Clean ceramic plate with two sliced boiled egg halves (bright golden yolks!)
    oval(475, 1154, 92, 20, "#f8fafc", "#64748b", 5);
    oval(445, 1138, 32, 22, "#ffffff", "#94a3b8", 4);
    oval(445, 1140, 16, 12, "#facc15", "#ca8a04", 2.5);
    oval(505, 1138, 32, 22, "#ffffff", "#94a3b8", 4);
    oval(505, 1140, 16, 12, "#facc15", "#ca8a04", 2.5);

    // Woven basket holding the raw egg safely aside
    box(630, 1126, 102, 38, "#d97706", 10, "#78350f", 5);
    drawEgg(D, 681, 1110, 26, 34, { shadow: false });
    return;
  }

  // === SH15: DEPTH TWO-SHOT ENDING — Cô Sáu chin-rest smirk + Tếu waving behind ===
  if (sid === "sh15_cosau_warm_q") {
    const teu = body(0, u * 1.3);
    const tw = smooth(t, 0.2, 0.75);
    teu.A = [-54, -124];
    teu.B = tw > 0.02 ? pos([56, -124], [94 + 12 * S(t * 8), -248], tw, 10) : [56, -124];
    if (tw > 0.02) teu.bE = pos([86, -165], [90, -184], tw);
    teu.f = { open: 66, arch: 48, smile: 86, teeth: 45, look: 22 };
    drawActor(D, teu, 295, 1345, 1.24, false, true);

    const coSau = body(5, u * 1.4);
    coSau.A = [-66, -135];
    coSau.B = [66, -135];
    coSau.aE = [-98, -165];
    coSau.bE = [98, -165];
    coSau.f = { open: 58, arch: 50, smile: 86, skew: 36, look: -22 };
    drawActor(D, coSau, 755, 1465, 1.62, true, true);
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
console.log("ALL EP10 CINEMA V2 CLIPS RENDERED!");
