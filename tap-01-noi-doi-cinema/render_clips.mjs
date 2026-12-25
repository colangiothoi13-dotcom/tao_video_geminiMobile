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

// === LOCKED YELLOW CREAM STAIN ON TẾU'S WHITE SHIRT (0-arg closure over D!) ===
function attachCreamStain(p, D, ring = false) {
  p.bodyMark = () => {
    D.tr(p.x, p.y, p.lean, () => {
      D.oval(10, -56, 20, 13, "#facc15", "#a16207", 2.8);
      D.dot(-8, -44, 6.2, "#fde047", "#a16207", 2);
      D.dot(26, -64, 4.8, "#facc15");
      if (ring) {
        D.g.save();
        D.g.setLineDash([10, 7]);
        D.oval(10, -55, 36, 26, null, "#ef4444", 5.5);
        D.g.restore();
      }
    });
  };
}

function drawActor(D, p, stageX, stageY, scale = 1.24, flipX = false, shadow = true) {
  const { g, oval } = D;
  if (shadow) oval(stageX, stageY + 6, 58 * scale, 10 * scale, "rgba(15, 23, 42, 0.20)");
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

// Single fixed 2-leg wooden table used everywhere!
function drawTable(D, cx = 540, topY = 1160, w = 500, h = 215) {
  const { box } = D;
  box(cx - w / 2 + 32, topY + 26, 26, h, "#7c4d2e", 4, "#3f2412", 5);
  box(cx + w / 2 - 58, topY + 26, 26, h, "#7c4d2e", 4, "#3f2412", 5);
  box(cx - w / 2, topY, w, 32, "#c68b59", 10, "#4a2a12", 6);
  box(cx - w / 2 + 10, topY + 6, w - 20, 10, "rgba(255,255,255,0.28)", 4);
}

function drawPlateAndCake(D, cx = 540, y = 1152, hasCake = true, s = 1) {
  const { tr, oval, box, dot } = D;
  tr(cx, y, 0, () => {
    oval(0, 0, 86, 18, "#f8fafc", "#334155", 5);
    if (hasCake) {
      box(-52, -56, 104, 52, "#fef3c7", 10, "#92400e", 4);
      box(-54, -64, 108, 18, "#facc15", 8, "#a16207", 4);
      dot(0, -72, 11, "#ef4444", "#7f1d1d", 3);
    }
  }, s);
}

function drawPlantPot(D, x = 965, baseY = 1210, s = 1) {
  const { tr, path: pth, oval } = D;
  tr(x, baseY, 0, () => {
    pth([[-34, -62], [34, -62], [26, 0], [-26, 0], [-34, -62]], "#7c2d12", 5, "#ea580c", true);
    oval(0, -96, 36, 46, "#16a34a", "#14532d", 4);
    oval(-28, -82, 26, 32, "#22c55e", "#14532d", 4);
    oval(28, -82, 26, 32, "#22c55e", "#14532d", 4);
  }, s);
}

function drawWrapper(D, x = 395, y = 1368, s = 1, ring = false) {
  const { g, tr, path: pth, oval } = D;
  tr(x, y, -0.18, () => {
    pth([[-28, 10], [-14, -18], [0, 0], [16, -20], [30, 8], [16, 18], [-14, 18], [-28, 10]], "#92400e", 4, "#fef08a", true);
  }, s);
  if (ring) {
    g.save();
    g.setLineDash([12, 8]);
    oval(x, y, 60 * s, 40 * s, null, "#ef4444", 7);
    g.restore();
  }
}

function drawGlint(D, x, y, a) {
  if (a <= 0.02) return;
  const { g, line } = D;
  g.save();
  g.globalAlpha = a;
  line([x - 24, y], [x + 24, y], "#fef08a", 8);
  line([x, y - 24], [x, y + 24], "#fef08a", 8);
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
  // 01: Hook OTS — Tếu swears innocence with cream stain already locked!
  sh01_empty_plate_ots(D, t) {
    drawPlantPot(D, 920, 1210, 0.92);
    const teu = body(0, t);
    attachCreamStain(teu, D, false);
    teu.A = [-62, -175]; teu.B = [62, -175];
    teu.f = { open: 68, brow: -25, smile: -12, look: -20 };
    drawActor(D, teu, 330, 1345, 1.32, false, true);
    drawTable(D, 540, 1165, 420, 185);
    drawPlateAndCake(D, 540, 1157, false, 0.95);
    drawWrapper(D, 455, 1368, 0.95, false);
    const kinh = body(1, t);
    kinh.A = [-35, -245];
    kinh.f = { open: 62, smile: 12 };
    drawActor(D, kinh, 855, 1525, 2.05, true, false);
  },

  // 02: CU Kính pushes glasses once with sharp glint
  sh02_question_cu(D, t) {
    const kinh = body(1, t);
    const push = pulse(t, 0.3, 0.7, 1.2, 1.6);
    kinh.A = [mix(-62, -26, push), mix(-130, -252, push)];
    kinh.f = { open: 62, arch: 25, smile: 22, skew: 25 };
    drawActor(D, kinh, 540, 1525, 2.25, false, false);
    drawGlint(D, 465, 860, pulse(t, 0.45, 0.65, 0.95, 1.18));
    drawPill(D, "SAO BIẾT NGAY?", 540, 390, "#0f172a", "#fef08a", "#38bdf8", 40);
  },

  // 03: Flashback — Kính (3-layer behind table!) places full cake onto center
  sh03_kinh_place_cake(D, t) {
    drawPlantPot(D, 965, 1210, 0.92);
    const setU = smooth(t, 0.4, 1.75);
    const kinh = body(1, t);
    kinh.A = [-42, mix(-215, -148, setU)];
    kinh.B = [42, mix(-215, -148, setU)];
    kinh.f = { open: 64, smile: 45 };
    drawActor(D, kinh, 540, 1300, 1.32, false, true);
    drawTable(D, 540, 1160, 500, 215);
    drawPlateAndCake(D, 540, mix(1065, 1152, setU), true, 1.15);
  },

  // 04: Kính walks right toward sunlit window to water potted plant
  sh04_kinh_water_plant(D, t) {
    drawTable(D, 540, 1160, 500, 215);
    drawPlateAndCake(D, 540, 1152, true, 1.15);
    drawPlantPot(D, 965, 1210, 0.95);
    const walkU = Math.min(1, t / 1.15);
    const kinh = body(1, t);
    if (walkU < 1) applyV3Gait(kinh, t * 6.5, "di");
    else { kinh.B = [88, -185]; }
    kinh.f = { open: 62, smile: 42 };
    drawActor(D, kinh, mix(540, 810, ease(walkU)), 1345, 1.24, false, true);
    if (walkU >= 0.85) {
      D.box(865, 1082, 48, 34, "#0284c7", 8, "#0f172a", 4);
      D.dot(912, 1118 + (t * 60) % 24, 5, "#38bdf8");
    }
  },

  // 05: Tếu sneaks behind table (3-layer!) & devours cake -> cream stain locked + wrapper drops!
  sh05_teu_sneak_eat(D, t) {
    drawPlantPot(D, 920, 1210, 0.92);
    const walkU = smooth(t, 0.0, 1.25);
    const ate = t >= 3.25;
    const teu = body(0, t);
    if (ate) attachCreamStain(teu, D, false);
    if (walkU < 1) {
      applyV3Gait(teu, t * 5.8, "di");
    } else {
      const chomp = Math.abs(S(t * 9)) * 22;
      teu.B = [24, -225 + chomp];
      teu.f = { open: 78, mouth: ate ? 15 : 65, smile: 72, arch: 48 };
    }
    drawActor(D, teu, mix(210, 540, walkU), 1300, 1.32, false, true);
    drawTable(D, 540, 1160, 500, 215);
    drawPlateAndCake(D, 540, 1152, !ate, 1.15);
    if (ate) {
      drawWrapper(D, 635, mix(1165, 1368, smooth(t, 3.25, 3.75)), 0.98, false);
    }
  },

  // 06: Kính returns shocked to empty plate & confronts Tếu (Tếu left, Kính right!)
  sh06_kinh_shock_empty(D, t) {
    drawPlantPot(D, 965, 1210, 0.92);
    const teu = body(0, t);
    attachCreamStain(teu, D, false);
    teu.f = { open: 76, brow: -25, smile: -8 };
    const kinh = body(1, t);
    kinh.A = [72, -185];
    kinh.f = { open: 94, brow: -42, mouth: 58, smile: -30 };
    drawActor(D, teu, 260, 1345, 1.24, false, true);
    drawActor(D, kinh, 815, 1345, 1.24, true, true);
    drawTable(D, 540, 1160, 500, 215);
    drawPlateAndCake(D, 540, 1152, false, 1.15);
    drawWrapper(D, 375, 1368, 0.95, false);
  },

  // 07: Tếu shakes head, shrugs, forces fake awkward smile
  sh07_teu_forced_smile(D, t) {
    const teu = body(0, t);
    attachCreamStain(teu, D, false);
    teu.tilt = S(t * 7.5) * 6;
    teu.A = [-74, -155]; teu.B = [74, -155];
    teu.f = { open: 68, brow: -22, smile: 58, skew: 22 };
    drawActor(D, teu, 540, 1460, 1.82, false, true);
  },

  // 08: Clue #1 CU — Eye darts sideways FIRST while eyes OPEN, then head turns!
  sh08_clue1_eye_dart_cu(D, t) {
    const dart = smooth(t, 1.25, 1.65);
    const headTurn = smooth(t, 1.95, 2.55);
    const teu = body(0, t);
    attachCreamStain(teu, D, false);
    teu.tilt = 10 * headTurn;
    teu.f = { open: 84, look: Math.round(78 * dart), brow: -28, smile: 12 };
    drawActor(D, teu, 540, 1525, 2.30, false, false);
    if (t > 1.35) {
      D.g.save();
      D.g.setLineDash([12, 8]);
      D.oval(540, 775, 148, 52, null, "#ef4444", 7);
      D.g.restore();
      drawPill(D, "MANH MỐI #1: MẮT LIẾC", 540, 390, "#7f1d1d", "#fef08a", "#ef4444", 36);
    }
  },

  // 09: Kính steps forward silently staring (no looping lightbulbs!)
  sh09_kinh_step_stare(D, t) {
    drawPlantPot(D, 920, 1210, 0.92);
    const teu = body(0, t);
    attachCreamStain(teu, D, false);
    teu.f = { open: 78, brow: -30, smile: -18, look: 20 };
    const kinh = body(1, t);
    const stepU = Math.min(1, t / 1.0);
    if (stepU < 1) applyV3Gait(kinh, t * 5.2, "di");
    kinh.f = { open: 55, brow: -28, smile: -25 };
    drawActor(D, teu, 300, 1345, 1.28, false, true);
    drawActor(D, kinh, mix(820, 665, ease(stepU)), 1345, 1.28, true, true);
    drawWrapper(D, 405, 1368, 0.95, false);
  },

  // 10: Clue #2 CU — Rapid blinking + clear sweat drop locked throughout badge!
  sh10_clue2_sweat_cu(D, t) {
    const blink = (Math.floor(t * 5) % 2 === 0) ? 14 : 84;
    const teu = body(0, t);
    attachCreamStain(teu, D, false);
    teu.f = { open: blink, brow: -38, smile: -24, look: 30 };
    drawActor(D, teu, 540, 1525, 2.30, false, false);
    drawSweatDrop(D, [345, 760], (t * 0.9) % 1, 1.55, -1);
    drawPill(D, "MANH MỐI #2: MỒ HÔI", 540, 390, "#7f1d1d", "#fef08a", "#ef4444", 36);
  },

  // 11: Kính pushes glasses once & points straight at Tếu's chest
  sh11_kinh_glasses_point(D, t) {
    drawPlantPot(D, 965, 1210, 0.92);
    const teu = body(0, t);
    attachCreamStain(teu, D, false);
    teu.f = { open: 90, brow: -35, mouth: 38, smile: -30 };
    const kinh = body(1, t);
    const push = pulse(t, 2.6, 2.9, 3.25, 3.6);
    const point = smooth(t, 3.7, 4.35);
    // flipX=true: positive X points LEFT toward Tếu!
    kinh.A = [mix(-62, -26, push), mix(-130, -252, push)];
    kinh.B = [mix(62, 112, point), mix(-130, -172, point)];
    kinh.f = { open: 62, smile: 45, skew: 25 };
    drawActor(D, teu, 295, 1345, 1.28, false, true);
    drawActor(D, kinh, 775, 1345, 1.28, true, true);
    drawWrapper(D, 405, 1368, 0.95, false);
    drawGlint(D, 725, 985, pulse(t, 2.75, 2.95, 3.25, 3.45));
  },

  // 12: Macro ECU — Yellow cream stain clearly circled on Tếu's white shirt!
  sh12_cream_stain_ecu(D, t) {
    const teu = body(0, t);
    attachCreamStain(teu, D, true);
    teu.f = { open: 92, brow: -45, mouth: 40, smile: -35 };
    drawActor(D, teu, 540, 1380, 2.30, false, false);
    drawPill(D, "VẾT KEM VÀNG!", 540, 325, "#ca8a04", "#fef08a", "#ffffff", 42);
  },

  // 13: Macro Floor ECU — Cake wrapper resting ~35px right of Tếu's shoe!
  sh13_wrapper_floor_ecu(D, t) {
    const teu = body(0, t);
    attachCreamStain(teu, D, false);
    drawActor(D, teu, 360, 1310, 1.65, false, true);
    drawWrapper(D, 635, 1318, 2.25, true);
    drawPill(D, "MẨU GIẤY BÁNH!", 540, 450, "#7f1d1d", "#fef08a", "#ef4444", 40);
  },

  // 14: Exact 3 beats: (1) look down at shirt -> (2) gasp freeze -> (3) behind-head scratch!
  sh14_teu_3beat_scratch(D, t) {
    const teu = body(0, t);
    attachCreamStain(teu, D, false);
    if (t < 1.55) {
      teu.tilt = 18 * smooth(t, 0.15, 0.6);
      teu.f = { open: 84, look: 10, brow: -25, smile: -10 };
    } else if (t < 2.8) {
      teu.tilt = 0;
      teu.f = { open: 100, brow: -52, mouth: 82, smile: -48 };
    } else {
      teu.A = [-24, -285 + S(t * 14) * 8];
      teu.behind = [true, false];
      teu.f = { open: 55, brow: -25, smile: 32, arch: 40 };
    }
    const j = drawActor(D, teu, 520, 1385, 1.62, false, true);
    drawWrapper(D, 675, 1392, 1.05, false);
    if (t >= 2.8) {
      drawSweatDrop(D, [520 + j.H[0] * 1.62, 1385 + j.H[1] * 1.62], (t * 0.9) % 1, 1.25, 1);
    }
  },

  // 15: Handshake ONCE then BOTH walk LEFT out of frame (never clips plant pot!)
  sh15_handshake_walkout(D, t) {
    drawPlantPot(D, 920, 1210, 0.92);
    const shakeEnd = 1.95;
    const walkU = smooth(t, shakeEnd, 4.1);
    const teu = body(0, t);
    attachCreamStain(teu, D, false);
    const kinh = body(1, t);
    if (t < shakeEnd) {
      teu.B = [84, -145]; teu.f = { open: 66, smile: 72, arch: 45 };
      kinh.B = [84, -145]; kinh.f = { open: 64, smile: 72 };
      drawActor(D, teu, 415, 1345, 1.28, false, true);
      drawActor(D, kinh, 665, 1345, 1.28, true, true);
    } else {
      applyV3Gait(teu, (t - shakeEnd) * 7.0, "di");
      applyV3Gait(kinh, (t - shakeEnd) * 7.0 + 1.2, "di");
      teu.f = { open: 68, smile: 78, arch: 48 };
      kinh.f = { open: 66, smile: 76 };
      drawActor(D, teu, mix(415, -120, walkU), 1345, 1.28, true, true);
      drawActor(D, kinh, mix(665, 130, walkU), 1345, 1.28, true, true);
      drawPill(D, "ĐI MUA BÁNH MỚI!", 540, 420, "#0284c7", "#fef08a", "#ffffff", 40);
    }
  },
};

const filter = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (filter.length && !filter.includes(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP01 CINEMA CLIPS DONE!");
