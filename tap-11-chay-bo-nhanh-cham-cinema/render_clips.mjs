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

// === CLEAN IN-WORLD BATTERY GAUGE FLOATING CLEARLY ABOVE RUNNER (with crisp pill behind label!) ===
function drawBattery(D, x, y, pct, labelText = null) {
  const { box, label } = D;
  const clamped = Math.max(0, Math.min(1, pct));
  const col = clamped > 0.55 ? "#22c55e" : clamped > 0.25 ? "#facc15" : "#ef4444";
  if (labelText) {
    box(x - 86, y - 82, 172, 46, "rgba(15,23,42,0.88)", 16, "#f8fafc", 3.5);
    label(labelText, x, y - 59, 26, "#fef08a");
  }
  box(x - 68, y - 24, 132, 48, "#0f172a", 10, "#f8fafc", 4.5);
  box(x + 64, y - 10, 12, 20, "#f8fafc", 4);
  if (clamped > 0.02) {
    box(x - 60, y - 16, Math.round(116 * clamped), 32, col, 6);
  }
}

// === FINISH LINE POST & RED RIBBON ===
function drawFinishPost(D, x, topY, botY, broken = 0) {
  const { g, box, label } = D;
  box(x - 10, topY, 20, botY - topY, "#e2e8f0", 5, "#1e293b", 5);
  box(x - 56, topY - 46, 112, 52, "#ef4444", 12, "#7f1d1d", 5);
  label("ĐÍCH", x, topY - 20, 28, "#ffffff");
  if (broken > 0.05) {
    // Torn fluttering halves!
    g.strokeStyle = "#ef4444";
    g.lineWidth = 18;
    D.path([[x - 10, botY - 240], [x - 140, botY - 210 + 35 * S(broken * 6)], [x - 240, botY - 170 + 48 * C(broken * 5)]], "#ef4444", 18);
    D.path([[x + 10, botY - 240], [x + 125, botY - 220 - 30 * S(broken * 6)], [x + 210, botY - 180 + 42 * C(broken * 5)]], "#ef4444", 18);
  } else {
    box(x - 360, botY - 252, 360, 22, "#ef4444", 4, "#991b1b", 4);
  }
}

function drawSpeedLines(D, xStart, yStart, count, t, col = "rgba(255,255,255,0.72)") {
  for (let i = 0; i < count; i++) {
    const sy = yStart + i * 68;
    const sx = xStart - ((t * 540 + i * 110) % 240);
    D.line([sx, sy], [sx - 110, sy], col, 6);
  }
}

function drawVectorHeart(D, x, y, s = 1, col = "#ef4444") {
  const { g } = D;
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.fillStyle = col;
  g.strokeStyle = "#7f1d1d";
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(0, 26);
  g.bezierCurveTo(-40, 2, -46, -28, -20, -34);
  g.bezierCurveTo(-6, -38, 0, -24, 0, -18);
  g.bezierCurveTo(0, -24, 6, -38, 20, -34);
  g.bezierCurveTo(46, -28, 40, 2, 0, 26);
  g.closePath();
  g.fill();
  g.stroke();
  g.restore();
}

function drawShot(sid, D, t, dur) {
  const { g, box, dot, oval, line, path: pth, label, tr } = D;
  const u = t;

  // === SH01: LOW FINISH PARADOX — Exhausted Na far behind, Chú Tư breaking tape ahead! ===
  if (sid === "sh01_finish_paradox_low") {
    // Distant Na lagging far back on track left
    const na = body(2, u * 1.4);
    applyV3Gait(na, t * 4.5, "di");
    na.f = { open: 95, arch: -52, smile: -46, mouth: 42 };
    drawActor(D, na, 215, 1295, 0.90, false, true);
    drawBattery(D, 215, 865, 0.06, "0%");

    // Foreground Chú Tư cruising smiling toward finish tape right!
    drawFinishPost(D, 865, 760, 1420, smooth(t, 2.2, 3.0));
    const ctX = mix(545, 765, ease(Math.min(1, t / 2.8)));
    const chuTu = body(4, u * 1.2);
    applyV3Gait(chuTu, t * 6.2, "marathon");
    chuTu.f = { open: 64, arch: 48, smile: 84, teeth: 32, look: 20 };
    drawActor(D, chuTu, ctX, 1410, 1.42, false, true);
    drawBattery(D, ctX, 760, 0.72, "70%");
    return;
  }

  // === SH02: LAKE MS — Chú Tư cruising steadily with outlined ? ===
  if (sid === "sh02_chu_tu_cruises_ms") {
    const chuTu = body(4, u * 1.2);
    applyV3Gait(chuTu, t * 6.6, "marathon");
    chuTu.f = { open: 66, arch: 46, smile: 82, teeth: 30, look: 24 };
    drawActor(D, chuTu, 455 + 18 * S(t * 2), 1400, 1.54, false, true);
    drawBattery(D, 455, 710, 0.70, "70%");
    if (t > 0.75) {
      const k = ease(Math.min(1, (t - 0.75) / 0.28));
      tr(775, 860, 0, () => drawOutlinedQ(D, 0, 0, 142), k);
    }
    return;
  }

  // === SH03: HIGH-SPEED TRACK — Na sprinting hard (swingArms "rut", 19 deg lean!) ===
  if (sid === "sh03_lap1_na_sprint_track") {
    drawSpeedLines(D, 360, 995, 5, t);
    const na = body(2, u * 1.5);
    applyV3Gait(na, t * 12.2, "rut");
    na.f = { open: 84, arch: -30, smile: 30, teeth: 28, mouth: 28, look: 35 };
    const nx = 520 + 28 * S(t * 2.5);
    drawActor(D, na, nx, 1405, 1.54, false, true);
    const drain = mix(1.0, 0.34, Math.min(1, t / dur));
    drawBattery(D, nx - 15, 710, drain, "HẾT GA!");
    // Dust puffs behind sprinting heels
    for (let i = 0; i < 3; i++) {
      const dp = (t * 2.6 + i * 0.35) % 1;
      g.save();
      g.globalAlpha = (1 - dp) * 0.55;
      oval(nx - 110 - dp * 140, 1400 - dp * 25, 22 + dp * 30, 14 + dp * 18, "#fde68a");
      g.restore();
    }
    return;
  }

  // === SH04: STEADY TRACK — Chú Tư rhythmic cruising (swingArms "marathon") ===
  if (sid === "sh04_lap1_chu_tu_steady") {
    const chuTu = body(4, u * 1.2);
    applyV3Gait(chuTu, t * 6.4, "marathon");
    chuTu.f = { open: 64, arch: 44, smile: 78, teeth: 24, look: 20 };
    drawActor(D, chuTu, 490 + 14 * S(t * 1.5), 1405, 1.52, false, true);
    drawBattery(D, 490, 710, 0.72, "70% ĐỀU");
    return;
  }

  // === SH05: CU — Na's battery crashes straight to 0% ===
  if (sid === "sh05_battery_zero_ecu") {
    const na = body(2, u * 1.6);
    na.lean = 18;
    na.A = [-48, -110];
    na.B = [48, -110];
    na.y = -98 + 8 * S(t * 10);
    na.f = { open: 98, arch: -58, smile: -48, mouth: 56 + 12 * S(t * 9), look: 0 };
    const j = drawActor(D, na, 495, 1525, 1.98, false, true);
    drawSweatDrop(D, [495 + j.H[0] * 1.98, 1525 + j.H[1] * 1.98], (t * 1.3) % 1, 1.32, -1);
    const drain = mix(0.28, 0.0, Math.min(1, t / (dur * 0.7)));
    drawBattery(D, 540, 680, drain, drain <= 0.02 ? "CẠN PIN!" : "SẮP HẾT!");
    return;
  }

  // === SH06: LAP-2 OVERTAKE WS — Chú Tư glides past panting Na! ===
  if (sid === "sh06_lap2_overtake_ws") {
    // Na hands-on-knees catching breath on inner lane!
    const naX = 485 - t * 28;
    const na = body(2, u * 1.5);
    na.lean = 22;
    na.A = [-40, -108];
    na.B = [40, -108];
    na.y = -96 + 6 * S(t * 8);
    na.f = { open: 96, arch: -55, smile: -44, mouth: 46, look: 45 };
    const nj = drawActor(D, na, naX, 1345, 1.24, false, true);
    drawSweatDrop(D, [naX + nj.H[0] * 1.24, 1345 + nj.H[1] * 1.24], (t * 1.2) % 1, 1.05, 1);
    drawBattery(D, naX, 795, 0.02, "0%");

    // Chú Tư gliding right past on outer lane toward finish!
    const ctX = mix(115, 865, ease(Math.min(1, t / (dur * 0.92))));
    const chuTu = body(4, u * 1.3);
    applyV3Gait(chuTu, t * 7.8, "marathon");
    chuTu.f = { open: 64, arch: 48, smile: 86, teeth: 34, look: 25 };
    drawActor(D, chuTu, ctX, 1445, 1.38, false, true);
    drawBattery(D, ctX, 795, 0.72, "70%");
    return;
  }

  // === SH07: HIGH AR TRACK — Dash illusion vs steady arrow ===
  if (sid === "sh07_speed_myth_cu") {
    label("VÒNG 1", 270, 1430, 38, "#fef08a");
    label("VÒNG 2", 810, 1430, 38, "#fef08a");
    // Left lane: Sprint red arrow starts fast, dies halfway!
    const redP = Math.min(1, t / 1.4);
    const ry = mix(1320, 620, ease(redP));
    line([270, 1320], [270, ry], "#ef4444", 26);
    if (redP >= 0.9) {
      label("HỤT HƠI!", 270, 540, 42, "#fee2e2");
      line([230, 600], [310, 660], "#fecaca", 10);
      line([310, 600], [230, 660], "#fecaca", 10);
    }
    // Right lane: Steady green arrow marches cleanly all the way past top!
    const grP = Math.min(1, t / (dur * 0.9));
    const gy = mix(1320, 320, grP);
    line([810, 1320], [810, gy], "#22c55e", 26);
    pth([[775, gy + 45], [810, gy], [845, gy + 45]], "#dcfce7", 14);
    label("VỀ ĐÍCH!", 810, 260, 42, "#bbf7d0");
    return;
  }

  // === SH08: FINISH HERO MS — Chú Tư breaks red tape smiling! ===
  if (sid === "sh08_finish_joy_ms") {
    const breakP = smooth(t, 0.45, 1.3);
    drawFinishPost(D, 725, 725, 1420, breakP);
    const chuTu = body(4, u * 1.4);
    applyV3Gait(chuTu, t * 7.2, "marathon");
    if (breakP > 0.2) {
      chuTu.A = [-72, -238];
      chuTu.B = [72, -238];
    }
    chuTu.f = { open: 68, arch: 52, smile: 94, teeth: 54, mouth: 24, look: 0 };
    drawActor(D, chuTu, mix(390, 680, ease(Math.min(1, t / 1.1))), 1415, 1.48, false, true);
    return;
  }

  // === SH09: AR TRACK OVERLAY — Energy Burn Crash ===
  if (sid === "sh09_track_ar_burn") {
    label("ĐỐT SỨC SỚM", 540, 340, 56, "#fef08a");
    label("VÒNG 1", 280, 1290, 38, "#ffffff");
    label("VÒNG 2", 800, 1290, 38, "#ffffff");
    // Painted energy axis right across rubber track
    line([110, 1200], [970, 1200], "#ffffff", 8);
    line([110, 480], [110, 1200], "#ffffff", 8);
    const prog = Math.min(1, t / 1.8);
    g.save();
    g.strokeStyle = "#fde047";
    g.lineWidth = 18;
    g.beginPath();
    g.moveTo(130, 660);
    if (prog < 0.45) {
      const k = prog / 0.45;
      g.lineTo(mix(130, 440, k), mix(660, 515, k));
    } else {
      const k = (prog - 0.45) / 0.55;
      g.lineTo(440, 515);
      g.lineTo(mix(440, 910, k), mix(515, 1170, k));
    }
    g.stroke();
    g.restore();
    if (prog >= 0.85) label("CẠN 0%!", 695, 1115, 48, "#fef08a");
    return;
  }

  // === SH10: CU — Na heavy legs & pulsing red heart ===
  if (sid === "sh10_na_heavy_legs_cu") {
    const beat = 1 + 0.22 * Math.max(0, S(t * 11));
    const na = body(2, u * 1.6);
    na.lean = 16;
    na.A = [-46, -135];
    na.B = [10, -155]; // clutching chest
    na.f = { open: 98, arch: -58, smile: -48, mouth: 50, look: 0 };
    const j = drawActor(D, na, 510, 1485, 1.86, false, true);
    drawSweatDrop(D, [510 + j.H[0] * 1.86, 1485 + j.H[1] * 1.86], (t * 1.2) % 1, 1.25, -1);
    drawVectorHeart(D, 845, 920, beat * 1.35);
    // Heavy gray iron weight near ankle!
    box(305, 1405, 112, 74, "#334155", 10, "#0f172a", 6);
    label("NẶNG", 361, 1442, 26, "#f8fafc");
    return;
  }

  // === SH11: AR TRACK OVERLAY — NEGATIVE SPLIT green winning curve! ===
  if (sid === "sh11_negative_split_ar") {
    label("NEGATIVE SPLIT", 540, 325, 56, "#bbf7d0");
    label("VÒNG 1 (70%)", 300, 1290, 36, "#ffffff");
    label("VÒNG 2 (100%)", 795, 1290, 36, "#bbf7d0");
    line([110, 1200], [970, 1200], "#ffffff", 8);
    line([110, 480], [110, 1200], "#ffffff", 8);
    const prog = Math.min(1, t / 1.8);
    g.save();
    g.strokeStyle = "#4ade80";
    g.lineWidth = 20;
    g.beginPath();
    g.moveTo(130, 815);
    if (prog < 0.55) {
      g.lineTo(mix(130, 560, prog / 0.55), 815);
    } else {
      const k = (prog - 0.55) / 0.45;
      g.lineTo(560, 815);
      g.lineTo(mix(560, 930, k), mix(815, 495, k));
    }
    g.stroke();
    g.restore();
    if (prog >= 0.85) label("BỨT PHÁ!", 805, 445, 48, "#fef08a");
    return;
  }

  // === SH12: LOW TRACK — Chú Tư kick surge in golden dawn! ===
  if (sid === "sh12_kick_surge_track") {
    drawSpeedLines(D, 360, 985, 4, t, "rgba(254,240,138,0.8)");
    const chuTu = body(4, u * 1.4);
    applyV3Gait(chuTu, t * 9.8, t > 1.2 ? "chay" : "marathon");
    chuTu.f = { open: 68, arch: 48, smile: 90, teeth: 42, look: 25 };
    drawActor(D, chuTu, 505 + 22 * S(t * 2), 1405, 1.54, false, true);
    drawBattery(D, 505, 710, t > 1.2 ? 0.96 : 0.72, t > 1.2 ? "BỨT PHÁ!" : "70%");
    return;
  }

  // === SH13: THREE STEPS ON REAL TRACK LANES ===
  if (sid === "sh13_three_steps_lane") {
    const step = t < 1.5 ? 1 : t < 3.0 ? 2 : 3;
    const chips = [
      { n: 1, x: 225, txt: "1. CHẬM", active: step === 1 },
      { n: 2, x: 540, txt: "2. THỞ ĐỀU", active: step === 2 },
      { n: 3, x: 855, txt: "3. BỨT PHÁ", active: step === 3 },
    ];
    chips.forEach((c) => {
      box(c.x - 135, 710, 270, 82, c.active ? "#22c55e" : "rgba(15,23,42,0.72)", 24, "#ffffff", c.active ? 7 : 4);
      label(c.txt, c.x, 751, 32, "#ffffff");
    });
    const na = body(2, u * 1.2);
    applyV3Gait(na, t * 6.5, "marathon");
    na.f = { open: 66, arch: 44, smile: 80 };
    drawActor(D, na, 355, 1385, 1.26, false, true);

    const chuTu = body(4, u * 1.2);
    applyV3Gait(chuTu, t * 6.5 + 0.5, "marathon");
    chuTu.f = { open: 64, arch: 44, smile: 82 };
    drawActor(D, chuTu, 720, 1415, 1.32, false, true);
    return;
  }

  // === SH14: SUNRISE DUO TRACK — Running together in harmony ===
  if (sid === "sh14_duo_jog_sunrise") {
    const na = body(2, u * 1.2);
    applyV3Gait(na, t * 6.4, "marathon");
    na.f = { open: 66, arch: 46, smile: 84, teeth: 34 };
    drawActor(D, na, 375, 1375, 1.34, false, true);

    const chuTu = body(4, u * 1.2);
    applyV3Gait(chuTu, t * 6.4 + 0.4, "marathon");
    chuTu.f = { open: 64, arch: 46, smile: 84, teeth: 30 };
    drawActor(D, chuTu, 705, 1415, 1.40, false, true);
    return;
  }

  // === SH15: STATIC CU — Chú Tư signature shoulder-shake belly laugh! ===
  if (sid === "sh15_chu_tu_laugh_cu") {
    const bob = S(t * 15) * 9;
    const chuTu = body(4, u * 1.5);
    chuTu.y = -105 + bob;
    chuTu.A = [-62, -135 + bob * 1.2];
    chuTu.B = [62, -135 + bob * 1.2];
    chuTu.f = { open: 18, arch: 54, smile: 96, teeth: 58, mouth: 46, look: 0 };
    drawActor(D, chuTu, 540, 1525, 2.24, false, true);
    return;
  }

  // === SH16: DEPTH TWO-SHOT SUNRISE ENDING ===
  if (sid === "sh16_lakeside_wave_end") {
    const na = body(2, u * 1.2);
    const nw = smooth(t, 0.25, 0.8);
    na.A = [-54, -124];
    na.B = nw > 0.02 ? pos([56, -124], [94 + 12 * S(t * 8), -248], nw, 10) : [56, -124];
    if (nw > 0.02) na.bE = pos([86, -165], [90, -184], nw);
    na.f = { open: 66, arch: 48, smile: 86, teeth: 42, look: -25 };
    drawActor(D, na, 790, 1345, 1.22, true, true);

    const chuTu = body(4, u * 1.3);
    const cw = smooth(t, 0.2, 0.75);
    chuTu.A = [-56, -124];
    chuTu.B = cw > 0.02 ? pos([56, -124], [96 + 14 * S(t * 8), -248], cw, 12) : [56, -124];
    if (cw > 0.02) chuTu.bE = pos([86, -165], [90, -184], cw);
    chuTu.f = { open: 66, arch: 50, smile: 88, teeth: 48, mouth: 22, look: 16 };
    drawActor(D, chuTu, 315, 1465, 1.62, false, true);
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
console.log("ALL EP11 CINEMA V2 CLIPS RENDERED!");
