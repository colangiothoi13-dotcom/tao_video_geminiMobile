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
  const running = kind === "chay";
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
  p.lean = running ? 12 : 4;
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

function drawSweatDrop(D, headPos, slide = 0, scale = 1.0, side = -1) {
  const { tr, path: pth, dot } = D;
  const sx = headPos[0] + 64 * side;
  const sy = headPos[1] - 18 + slide * 24;
  tr(sx, sy, 0, () => {
    pth([[0, -16], [12, 2, 10, 14, 0, 16], [-10, 14, -12, 2, 0, -16]], "#181512", 3.5, "#67d2f0", true);
    dot(-3, 4, 3.2, "#ffffff");
  }, scale);
}

function drawOutlinedQ(D, x, y, size = 128) {
  const { g } = D;
  g.save();
  g.font = `800 ${size}px "Segoe UI", sans-serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineWidth = Math.max(8, size * 0.14);
  g.strokeStyle = "#181512";
  g.strokeText("?", x, y);
  g.fillStyle = "#ffde4d";
  g.fillText("?", x, y);
  g.restore();
}

function drawSodaCan(D, x, y, s = 1, frosted = false) {
  const { tr, box, oval, dot, label } = D;
  tr(x, y, 0, () => {
    box(-46, -82, 92, 164, frosted ? "#0284c7" : "#dc2626", 18, "#0f172a", 6);
    box(-44, -18, 88, 36, frosted ? "#e0f2fe" : "#facc15", 0);
    label(frosted ? "LẠNH!" : "ẤM", 0, 1, 24, frosted ? "#0369a1" : "#7f1d1d");
    oval(0, -80, 44, 12, "#cbd5e1", "#0f172a", 4.5);
    if (frosted) {
      // Sparkling white frost crystals + cold mist puffs!
      for (let i = 0; i < 6; i++) {
        const fx = -34 + (i % 3) * 34;
        const fy = -50 + Math.floor(i / 3) * 100;
        dot(fx, fy, 7, "#ffffff", "#7dd3fc", 2.5);
      }
    }
  }, s);
}

function drawIceBucket(D, x, y, s = 1, showCan = true, frosted = false, saltFalling = 0) {
  const { tr, box, dot, path: pth } = D;
  tr(x, y, 0, () => {
    // Glass translucent bucket filled with ice cubes & chilly water
    pth([[-130, -105], [130, -105], [104, 115], [-104, 115]], "#0369a1", 7, "rgba(186,230,253,0.72)", true);
    if (showCan) drawSodaCan(D, 0, -24, 0.92, frosted);
    // Floating ice cubes
    const cubes = [[-72, -32], [68, -28], [-54, 42], [58, 38], [0, 74]];
    cubes.forEach(([cx, cy]) => box(cx - 24, cy - 20, 48, 40, "rgba(240,249,255,0.92)", 8, "#38bdf8", 4));
    // Rim
    box(-142, -118, 284, 24, "#cbd5e1", 10, "#1e293b", 6);
    // Falling salt grains
    if (saltFalling > 0.02) {
      for (let i = 0; i < 10; i++) {
        const sy = -245 + ((saltFalling * 240 + i * 28) % 160);
        const sx = -45 + (i * 19) % 90;
        dot(sx, sy, 5, "#ffffff", "#cbd5e1", 1.5);
      }
    }
  }, s);
}

function drawThermometer(D, x, y, s = 1, tempPct = 0.55, textLabel = "0°C", col = "#38bdf8") {
  const { tr, box, dot, label } = D;
  tr(x, y, 0, () => {
    box(-28, -195, 56, 310, "#f8fafc", 28, "#0f172a", 6);
    const h = Math.round(240 * Math.max(0.08, tempPct));
    box(-14, 95 - h, 28, h, col, 14);
    dot(0, 128, 46, col, "#0f172a", 6);
    dot(-12, 114, 12, "rgba(255,255,255,0.72)");
    label(textLabel, 115, 0, 52, col);
  }, s);
}

function drawPatioCounter(D, tx = 540, ty = 1170, w = 680) {
  const { box } = D;
  box(tx - w * 0.42, ty + 28, 36, 260, "#7c4d2e", 6, "#3b2314", 6);
  box(tx + w * 0.42 - 36, ty + 28, 36, 260, "#7c4d2e", 6, "#3b2314", 6);
  box(tx - w * 0.5, ty - 24, w, 58, "#b07d52", 10, "#3b2314", 7);
}

function drawShot(sid, D, t, dur) {
  const { g, box, dot, oval, line, path: pth, label, tr } = D;
  const u = t;

  if (sid === "sh01_bucket_salt_ecu") {
    drawIceBucket(D, 540, 1110, 1.55, true, false, t);
    // Pouring spoon tilted overhead
    tr(500, 690, -0.45, () => {
      box(-14, -22, 160, 22, "#94a3b8", 8, "#0f172a", 5);
      oval(-38, -10, 48, 22, "#e2e8f0", "#0f172a", 5);
    });
    label("RẮC MUỐI!", 540, 465, 50, "#0f172a");
    return;
  }

  if (sid === "sh02_frost_can_reveal") {
    drawSodaCan(D, 540, 1020, 2.25, true);
    // Floating icy steam mist
    for (let i = 0; i < 4; i++) {
      const p = (t * 0.8 + i * 0.25) % 1;
      g.save();
      g.globalAlpha = (1 - p) * 0.58;
      oval(420 + i * 78, 920 - p * 180, 32 + p * 36, 20 + p * 22, "#e0f2fe");
      g.restore();
    }
    if (t > 0.65) {
      const k = ease(Math.min(1, (t - 0.65) / 0.28));
      tr(815, 760, 0, () => drawOutlinedQ(D, 0, 0, 138), k);
    }
    return;
  }

  if (sid === "sh03_tep_hot_run_track") {
    const walkP = Math.min(1, t / 2.6);
    const tx = mix(115, 365, ease(walkP));
    const tep = body(3, u * 1.4);
    if (walkP < 1) applyV3Gait(tep, t * 10.5, "chay");
    else tep.B = [72, -165];
    tep.f = { open: 92, arch: -38, smile: -30, mouth: 36, look: 35 };
    const j = drawActor(D, tep, tx, 1385, 1.42, false, true);
    drawSweatDrop(D, [tx + j.H[0] * 1.42, 1385 + j.H[1] * 1.42], (t * 1.1) % 1, 1.18, -1);
    drawPatioCounter(D, 755, 1175, 420);
    label("38°C!", 835, 620, 56, "#dc2626");
    return;
  }

  if (sid === "sh04_chutu_drops_salt") {
    const chuTu = body(4, u * 1.2);
    chuTu.f = { open: 64, arch: 42, smile: 76, look: -25 };
    drawActor(D, chuTu, 755, 1365, 1.38, true, true);
    const tep = body(3, u * 1.1);
    tep.f = { open: 84, arch: 18, smile: 15, look: 55 };
    drawActor(D, tep, 185, 1370, 1.36, false, true);
    drawPatioCounter(D, 565, 1185, 580);
    drawIceBucket(D, 525, 1085, 0.72, true, false, t > 1.2 ? t : 0);
    return;
  }

  if (sid === "sh05_tep_shock_cu") {
    const tep = body(3, u * 1.5);
    tep.A = [-66, -195];
    tep.B = [66, -195];
    tep.f = { open: 100, arch: -58, smile: -46, mouth: 56, look: 20 };
    const j = drawActor(D, tep, 540, 1525, 2.2, false, true);
    drawSweatDrop(D, [540 + j.H[0] * 2.2, 1525 + j.H[1] * 2.2], (t * 1.0) % 1, 1.38, -1);
    return;
  }

  if (sid === "sh06_two_min_lift") {
    const lift = ease(Math.min(1, Math.max(0, (t - 0.5) / 0.85)));
    drawIceBucket(D, 540, 1190, 1.25, false, false, 0);
    drawSodaCan(D, 540, mix(1160, 820, lift), 1.35, true);
    box(390, 480, 300, 74, "#0f172a", 37, "#38bdf8", 5);
    label("SAU 2 PHÚT", 540, 517, 36, "#fef08a");
    return;
  }

  if (sid === "sh07_frost_hand_ecu") {
    drawSodaCan(D, 540, 1015, 2.15, true);
    // Sparkling snow stars orbiting cold can
    for (let i = 0; i < 6; i++) {
      const a = t * 1.8 + i * (tau / 6);
      const sx = 540 + C(a) * 210;
      const sy = 1015 + S(a) * 185;
      line([sx - 16, sy], [sx + 16, sy], "#ffffff", 6);
      line([sx, sy - 16], [sx, sy + 16], "#ffffff", 6);
    }
    box(335, 515, 410, 82, "#0284c7", 41, "#e0f2fe", 6);
    label("LẠNH BUỐT!", 540, 556, 46, "#ffffff");
    return;
  }

  if (sid === "sh08_ice_zero_xray") {
    label("ĐÁ THƯỜNG: 0°C", 540, 370, 52, "#bae6fd");
    drawIceBucket(D, 365, 1000, 1.15, false, false, 0);
    drawThermometer(D, 715, 995, 1.2, 0.52, "0°C", "#38bdf8");
    return;
  }

  if (sid === "sh09_salt_melts_xray") {
    label("MUỐI ÉP ĐÁ TAN!", 540, 370, 52, "#fef08a");
    const split = ease(Math.min(1, t / 1.5)) * 75;
    box(335 - split, 875, 150, 150, "#bae6fd", 18, "#0284c7", 8);
    box(595 + split, 875, 150, 150, "#bae6fd", 18, "#0284c7", 8);
    // Salt particles pushing straight between ice crystals!
    for (let i = 0; i < 6; i++) {
      const sy = 760 + i * 70 + 14 * S(t * 6 + i);
      dot(540 + (i % 2 === 0 ? -18 : 18), sy, 18, "#ffffff", "#0f172a", 4);
    }
    return;
  }

  if (sid === "sh10_heat_suck_xray") {
    label("HÚT MẠNH NHIỆT!", 540, 370, 52, "#fb923c");
    drawSodaCan(D, 540, 990, 1.62, false);
    // Outward red heat arrows sucked straight out into chilly brine!
    const p = (t * 1.4) % 1;
    const dirs = [[-1, 0], [1, 0], [-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]];
    dirs.forEach(([dx, dy]) => {
      const x1 = 540 + dx * (120 + p * 120);
      const y1 = 990 + dy * (120 + p * 120);
      const x2 = x1 + dx * 68;
      const y2 = y1 + dy * 68;
      line([x1, y1], [x2, y2], "#f97316", 14);
      dot(x2, y2, 12, "#fef08a");
    });
    return;
  }

  if (sid === "sh11_minus10_thermo") {
    label("LẠNH SÂU -10°C!", 540, 370, 54, "#38bdf8");
    const pct = mix(0.55, 0.14, ease(Math.min(1, t / 1.5)));
    drawIceBucket(D, 345, 1005, 1.15, true, true, 0);
    drawThermometer(D, 715, 995, 1.25, pct, pct < 0.25 ? "-10°C" : "-2°C", "#0ea5e9");
    return;
  }

  if (sid === "sh12_picnic_tip_ws") {
    drawPatioCounter(D, 540, 1185, 620);
    drawIceBucket(D, 540, 1045, 1.05, true, false, 0);
    label("MẸO DÃ NGOẠI!", 540, 540, 50, "#0f172a");
    return;
  }

  if (sid === "sh13_formula_pour") {
    drawIceBucket(D, 540, 1105, 1.38, true, t > 1.2, t);
    box(330, 540, 420, 78, "#0284c7", 39, "#0f172a", 6);
    label("ĐÁ + 2 THÌA MUỐI!", 540, 579, 36, "#ffffff");
    return;
  }

  if (sid === "sh14_chutu_laugh_sip") {
    const bob = S(t * 15) * 9;
    const tep = body(3, u * 1.2);
    tep.B = [56, -210];
    tep.f = { open: 66, arch: 48, smile: 90, teeth: 45, look: 20 };
    drawActor(D, tep, 315, 1385, 1.48, false, true);
    drawSodaCan(D, 415, 1105, 0.56, true);

    const chuTu = body(4, u * 1.4);
    chuTu.y = -105 + bob;
    chuTu.A = [-62, -135 + bob];
    chuTu.B = [62, -135 + bob];
    chuTu.f = { open: 18, arch: 54, smile: 96, teeth: 56, mouth: 44 };
    drawActor(D, chuTu, 765, 1385, 1.48, true, true);
    return;
  }

  if (sid === "sh15_summer_wave_end") {
    const chuTu = body(4, u * 1.2);
    chuTu.A = [-64, -135];
    chuTu.B = [64, -135];
    chuTu.f = { open: 62, arch: 48, smile: 86, teeth: 34, look: -25 };
    drawActor(D, chuTu, 785, 1345, 1.24, true, true);

    const tep = body(3, u * 1.3);
    const tw = smooth(t, 0.2, 0.75);
    tep.A = [-56, -124];
    tep.B = tw > 0.02 ? pos([56, -124], [94 + 12 * S(t * 8), -248], tw, 10) : [56, -124];
    if (tw > 0.02) tep.bE = pos([86, -165], [90, -184], tw);
    tep.f = { open: 66, arch: 50, smile: 88, teeth: 48, mouth: 22, look: 16 };
    drawActor(D, tep, 315, 1465, 1.62, false, true);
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
    ["-y","-hide_banner","-loglevel","error","-f","rawvideo","-pix_fmt","rgba","-s",`${W}x${H}`,"-r","30","-i","pipe:0","-c:v","libvpx-vp9","-pix_fmt","yuva420p","-b:v","0","-crf","27","-deadline","realtime","-cpu-used","6","-auto-alt-ref","0","-an",outWebm],
    { stdio: ["pipe","ignore","inherit"], windowsHide: true }
  );
  const done = once(enc, "close");
  for (let f = 0; f < totalFrames; f++) {
    g.clearRect(0, 0, W, H);
    g.lineCap = "round"; g.lineJoin = "round";
    drawShot(sid, D, f / 30, sc.duration);
    const raw = g.getImageData(0, 0, W, H).data;
    if (!enc.stdin.write(Buffer.from(raw.buffer, raw.byteOffset, raw.byteLength))) await once(enc.stdin, "drain");
  }
  enc.stdin.end();
  const [code] = await done;
  if (code !== 0) throw new Error(`FFmpeg failed for ${sid}`);
  console.log(`Rendered ${sid}.webm (${totalFrames}f / ${sc.duration.toFixed(2)}s, ${Math.round(fs.statSync(outWebm).size / 1024)} KB)`);
}

const onlyArgs = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (onlyArgs.length && !onlyArgs.includes(sc.id)) continue;
  await encodeShot(sc);
}
console.log("ALL EP06 CINEMA V2 CLIPS RENDERED!");
