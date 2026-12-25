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
  const T = ((phase / tau) % 1 + 1) % 1;
  const a2 = C(phase);
  const foot = (t2) => {
    const z = t2 % 1;
    return z < 0.5
      ? [46 * (1 - 4 * z), -7]
      : [-46 * C((pi * (z - 0.5)) / 0.5), -7 - 23 * S((pi * (z - 0.5)) / 0.5)];
  };
  p.y = -105 + 5 * C(2 * phase);
  p.lean = 4;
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

function drawVectorCheck(D, x, y, r = 18, col = "#16a34a", w = 7) {
  D.path([[x - r, y + 2], [x - r * 0.25, y + r * 0.78], [x + r * 1.05, y - r * 0.78]], col, w);
}

function drawCabinet(D, x, y, w = 260, h = 210) {
  const { box } = D;
  box(x, y, w, h, "#9c6644", 10, "#432818", 6);
  box(x + 14, y + 14, w / 2 - 20, h - 28, "#b08968", 6, "#432818", 4);
  box(x + w / 2 + 6, y + 14, w / 2 - 20, h - 28, "#b08968", 6, "#432818", 4);
}

function drawCookieBox(D, x, y, s = 1, open = false, empty = false) {
  const { tr, box, oval, label } = D;
  tr(x, y, 0, () => {
    box(-68, -42, 136, 84, "#dc2626", 12, "#7f1d1d", 6);
    if (!empty) {
      oval(-22, -46, 18, 12, "#d97706", "#78350f", 3);
      oval(16, -46, 18, 12, "#f59e0b", "#78350f", 3);
    }
    if (open) {
      tr(-64, -46, -0.58, () => box(0, -16, 132, 18, "#b91c1c", 6, "#7f1d1d", 5));
    } else {
      box(-74, -56, 148, 22, "#ef4444", 8, "#7f1d1d", 5);
    }
    label("BÁNH", 0, 2, 30, "#fef08a");
  }, s);
}

function drawMudPuddle(D, x, y, rx = 98, ry = 28, ring = false) {
  const { g, oval } = D;
  oval(x, y, rx, ry, "rgba(101, 67, 33, 0.72)", "#3e2723", 4);
  oval(x - rx * 0.25, y - ry * 0.22, rx * 0.48, ry * 0.42, "rgba(56, 189, 248, 0.45)");
  if (ring) {
    g.save();
    g.setLineDash([14, 10]);
    oval(x, y, rx + 26, ry + 18, null, "#ef4444", 7);
    g.restore();
  }
}

function drawShoePrint(D, x, y, rot = 0, s = 1, muddy = true) {
  const { tr, oval } = D;
  const fill = muddy ? "#6f4e37" : "rgba(255,255,255,0.28)";
  tr(x, y, rot, () => {
    oval(0, -18, 22, 34, fill, muddy ? "#3e2723" : "#94a3b8", 3);
    oval(0, 32, 16, 18, fill, muddy ? "#3e2723" : "#94a3b8", 3);
  }, s);
}

function drawShot(sid, D, t, dur) {
  const { g, box, dot, oval, line, path: pth, label, tr } = D;
  const u = t;

  // === SH01: WINDOW RAIN -> EMPTY RED COOKIE TIN ===
  if (sid === "sh01_rain_cookie_macro") {
    drawCabinet(D, 350, 1110, 380, 265);
    drawCookieBox(D, 540, 1030, 1.45, true, true);
    // Tiny crumbs indicating cookies are gone
    dot(490, 1105, 5, "#b45309");
    dot(585, 1108, 4, "#b45309");
    label("TRỐNG TRƠN!", 540, 820, 44, "#dc2626");
    return;
  }

  // === SH02: DETECTIVE NA CU — Sharp glance down at floor ===
  if (sid === "sh02_na_shoe_glance") {
    const down = smooth(t, 0.35, 0.9);
    const na = body(2, u * 1.1);
    na.tilt = 10 * down;
    na.A = [-66, -135];
    na.B = [66, -135];
    na.f = { open: 66, arch: 28, smile: mix(18, 72, smooth(t, 1.5, 2.2)), skew: 26 * down, look: 20 };
    drawActor(D, na, 540, 1525, 2.24, false, true);
    return;
  }

  // === SH03: CHÚ TƯ WALKS DRY (swingArms "di") ===
  if (sid === "sh03_chutu_walk_dry") {
    const walkP = Math.min(1, t / 1.4);
    const cx = mix(105, 455, ease(walkP));
    const chuTu = body(4, u * 1.1);
    if (walkP < 1) applyV3Gait(chuTu, t * 6.0, "di");
    chuTu.f = { open: 64, arch: 30, smile: 58, look: 25 };
    drawActor(D, chuTu, cx, 1375, 1.42, false, true);
    return;
  }

  // === SH04: LOW SHOE CU — Chú Tư dry clean shoes! ===
  if (sid === "sh04_chutu_shoes_low") {
    const chuTu = body(4, u * 1.0);
    chuTu.f = { open: 60, smile: 45 };
    drawActor(D, chuTu, 540, 1340, 2.05, false, true);
    // Sparkles showing squeaky-clean dry floor!
    tr(340, 1325, 0, () => { line([-16, 0], [16, 0], "#facc15", 6); line([0, -16], [0, 16], "#facc15", 6); }, 1 + 0.2 * S(t * 6));
    tr(740, 1345, 0, () => { line([-14, 0], [14, 0], "#facc15", 6); line([0, -14], [0, 14], "#facc15", 6); }, 1 + 0.2 * C(t * 6));
    return;
  }

  // === SH05: TẾU PLEADS MS — nervous swear + sweat drop ===
  if (sid === "sh05_teu_plead_ms") {
    const teu = body(0, u * 1.4);
    teu.A = [-24, -155];
    teu.B = [24, -155]; // pleading clasped hands
    teu.f = { open: 84, arch: -24, smile: 12, look: -42 };
    const j = drawActor(D, teu, 520, 1390, 1.56, false, true);
    drawSweatDrop(D, [520 + j.H[0] * 1.56, 1390 + j.H[1] * 1.56], (t * 0.9) % 1, 1.25, 1);
    return;
  }

  // === SH06: BACKLIT RAIN WINDOW — Tếu waves hands denying ===
  if (sid === "sh06_rain_window_cu") {
    const teu = body(0, u * 1.5);
    const wave = S(t * 11) * 18;
    teu.A = [-68, -195 + wave];
    teu.B = [68, -195 - wave];
    teu.f = { open: 92, arch: -40, smile: -28, mouth: 28, look: 20 };
    drawActor(D, teu, 500, 1405, 1.66, false, true);
    return;
  }

  // === SH07: HIGH EVIDENCE POV — Dry Chú Tư vs Muddy Tếu puddle! ===
  if (sid === "sh07_floor_pov_clue") {
    // Left: Chú Tư clean dry shoe prints
    drawShoePrint(D, 275, 920, 0, 1.55, false);
    drawShoePrint(D, 365, 1020, 0, 1.55, false);
    label("CHÚ TƯ", 320, 1185, 38, "#1e293b");

    // Right: Tếu wet muddy shoe prints + brown puddle!
    drawMudPuddle(D, 760, 965, 155, 86, false);
    drawShoePrint(D, 710, 915, 0.1, 1.55, true);
    drawShoePrint(D, 805, 1015, -0.08, 1.55, true);
    label("TẾU", 760, 1185, 38, "#7f1d1d");
    return;
  }

  // === SH08: COUNTDOWN 3 - 2 - 1 ===
  if (sid === "sh08_countdown_321") {
    const chuTu = body(4, u);
    drawActor(D, chuTu, 250, 1385, 1.32, false, true);
    const teu = body(0, u * 1.4);
    teu.f = { open: 88, arch: -32, smile: -20, look: -30 };
    drawActor(D, teu, 825, 1385, 1.32, true, true);
    drawMudPuddle(D, 825, 1392, 104, 28, false);

    const num = t < 1.0 ? "3" : t < 1.95 ? "2" : "1";
    const localT = t < 1.0 ? t : t < 1.95 ? t - 1.0 : t - 1.95;
    const sc = mix(1.4, 1.0, ease(Math.min(1, localT / 0.25)));
    tr(540, 810, 0, () => {
      dot(0, 0, 118, "#dc2626", "#ffffff", 10);
      label(num, 0, 8, 128, "#fef08a");
    }, sc);
    return;
  }

  // === SH09: CHÚ TƯ CLEAN REVEAL (green vector check well above head!) ===
  if (sid === "sh09_chutu_clean_reveal") {
    const chuTu = body(4, u * 1.1);
    chuTu.f = { open: 64, arch: 40, smile: 72 };
    drawActor(D, chuTu, 540, 1345, 2.0, false, true);
    const ck = ease(Math.min(1, t / 0.3));
    tr(540, 480, 0, () => {
      box(-195, -44, 390, 88, "#16a34a", 44, "#dcfce7", 6);
      drawVectorCheck(D, -135, 0, 18, "#ffffff", 7);
      label("KHÔ CONG!", 25, 1, 38, "#ffffff");
    }, ck);
    return;
  }

  // === SH10: MUDDY PUDDLE ECU (red dashed ring + crisp banner well above head!) ===
  if (sid === "sh10_teu_mud_ecu") {
    drawMudPuddle(D, 540, 1348, 195, 58, true);
    const teu = body(0, u * 1.4);
    teu.f = { open: 95, arch: -48, smile: -42, mouth: 32 };
    drawActor(D, teu, 540, 1335, 1.98, false, true);
    box(305, 435, 470, 86, "#dc2626", 43, "#fee2e2", 6);
    label("ƯỚT SŨNG BÙN!", 540, 478, 44, "#ffffff");
    return;
  }

  // === SH11: TOP-DOWN MUDDY FOOTPRINT TRAIL (Door -> Cookie cabinet) ===
  if (sid === "sh11_door_trail_ws") {
    // Front door mat at bottom left
    box(110, 1185, 250, 110, "#475569", 10, "#0f172a", 6);
    label("CỬA", 235, 1240, 34, "#ffffff");
    // Cookie cabinet top right
    drawCabinet(D, 665, 560, 290, 180);
    drawCookieBox(D, 810, 610, 0.95, true, true);
    // Animated muddy footprints marching across hallway!
    const count = Math.min(7, Math.floor(t * 4.5) + 1);
    for (let i = 0; i < count; i++) {
      const fx = mix(285, 760, i / 6);
      const fy = mix(1140, 745, i / 6) + (i % 2 === 0 ? -24 : 24);
      drawShoePrint(D, fx, fy, 0.72, 0.95, true);
    }
    return;
  }

  // === SH12: WET UMBRELLA RACK ECU ===
  if (sid === "sh12_umbrella_rack_cu") {
    box(330, 1085, 195, 240, "#475569", 18, "#1e293b", 8);
    // Curved wet blue umbrella folded/resting in rack + dripping droplets!
    line([428, 1100], [428, 740], "#1e293b", 12);
    g.save();
    g.fillStyle = "#0284c7"; g.strokeStyle = "#1e293b"; g.lineWidth = 8;
    g.beginPath(); g.arc(428, 860, 118, pi, tau); g.closePath(); g.fill(); g.stroke();
    g.restore();
    // Handle tip protruding on top
    g.strokeStyle = "#7c2d12"; g.lineWidth = 12;
    g.beginPath(); g.arc(446, 718, 18, pi, tau); g.stroke();
    // Falling water droplets into small puddle!
    const dy = (t * 280) % 240;
    oval(428, 1340, 135, 32, "rgba(56,189,248,0.52)", "#0284c7", 4);
    dot(385, 865 + dy, 9, "#38bdf8");
    dot(470, 915 + ((dy + 120) % 240), 8, "#38bdf8");
    drawMudPuddle(D, 750, 1335, 110, 32, false);
    label("VỘI CẤT Ô!", 540, 560, 50, "#0369a1");
    return;
  }

  // === SH13: TẾU 3-BEAT BUSTED (look down -> startle -> behind-head scratch!) ===
  if (sid === "sh13_teu_busted_scratch") {
    drawMudPuddle(D, 540, 1410, 135, 34, false);
    const look = smooth(t, 0.2, 0.7) * (1 - smooth(t, 1.4, 1.8));
    const scr = smooth(t, 1.75, 2.25);
    const teu = body(0, u * 1.3);
    teu.tilt = mix(0, 16, look);
    teu.A = [-54, -124];
    teu.B = scr > 0.05 ? pos([56, -124], [52, -262], scr, 12) : [56, -124];
    if (scr > 0.05) {
      teu.bE = pos([86, -165], [116, -215], scr);
      teu.behind = [false, true]; // scratch BEHIND head, never across face!
    }
    teu.f = {
      open: scr > 0.4 ? 64 : 96,
      arch: scr > 0.4 ? -28 : -54,
      smile: scr > 0.4 ? 26 : -44,
      mouth: scr > 0.4 ? 12 : 36,
    };
    const j = drawActor(D, teu, 540, 1400, 1.68, false, true);
    drawSweatDrop(D, [540 + j.H[0] * 1.68, 1400 + j.H[1] * 1.68], (t * 0.9) % 1, 1.25, -1);
    return;
  }

  // === SH14: TẾU RETURNS COOKIE BOX TO CABINET ===
  if (sid === "sh14_teu_returns_box") {
    drawCabinet(D, 650, 1105, 320, 265);
    const walkP = Math.min(1, t / 1.4);
    const tx = mix(240, 560, ease(walkP));
    const teu = body(0, u * 1.1);
    if (walkP < 1) {
      applyV3Gait(teu, t * 5.8, "di");
      teu.B = [66, -155]; // holding red box out front
    } else {
      teu.A = [-54, -124];
      teu.B = [88, -160];
    }
    teu.f = { open: 66, arch: 12, smile: 46, look: 40 };
    drawActor(D, teu, tx, 1380, 1.38, false, true);
    const bx = walkP < 1 ? tx + 95 : 810;
    const by = walkP < 1 ? 1200 : 1042;
    drawCookieBox(D, bx, by, 0.92, false, false);
    return;
  }

  // === SH15: NA SMIRK CU ===
  if (sid === "sh15_na_smirk_cu") {
    const na = body(2, u * 1.1);
    na.A = [-66, -135];
    na.B = [66, -135];
    na.aE = [-98, -165];
    na.bE = [98, -165];
    na.f = { open: 60, arch: 50, smile: 86, skew: 38, look: 10 };
    drawActor(D, na, 540, 1525, 2.28, false, true);
    return;
  }

  // === SH16: SUNBREAK DEPTH TWO-SHOT ENDING ===
  if (sid === "sh16_sunbreak_end") {
    drawCabinet(D, 64, 1120, 225, 200);
    drawCookieBox(D, 176, 1068, 0.78, false, false);

    const teu = body(0, u * 1.2);
    teu.A = [-54, -124];
    teu.B = [54, -124];
    teu.f = { open: 66, arch: 30, smile: 62 };
    drawActor(D, teu, 425, 1365, 1.24, false, true);

    const na = body(2, u * 1.3);
    const nw = smooth(t, 0.2, 0.75);
    na.A = [-64, -135];
    na.B = nw > 0.02 ? pos([56, -124], [94 + 12 * S(t * 8), -248], nw, 10) : [56, -124];
    if (nw > 0.02) na.bE = pos([86, -165], [90, -184], nw);
    na.f = { open: 64, arch: 48, smile: 88, teeth: 45, look: -20 };
    drawActor(D, na, 765, 1465, 1.62, true, true);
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
console.log("ALL EP08 CINEMA V2 CLIPS RENDERED!");
