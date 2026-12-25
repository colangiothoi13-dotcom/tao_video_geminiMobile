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

function drawMapleLeaf(D, cx, cy, s = 1, rot = 0) {
  D.tr(cx, cy, rot, () => {
    D.path([
      [0, -24], [8, -10], [22, -12], [12, 2], [20, 14],
      [4, 10], [0, 22], [-4, 10], [-20, 14], [-12, 2],
      [-22, -12], [-8, -10], [0, -24],
    ], "#7f1d1d", 3, "#dc2626", true);
    D.line([0, 14], [0, 28], "#7f1d1d", 4);
  }, s);
}

function attachLeafToKinh(D, p) {
  // Lock red autumn maple leaf on Kinh's blue shirt consistently across all scenes!
  p.bodyMark = () => {
    D.tr(p.x, p.y, p.lean, () => {
      drawMapleLeaf(D, 22, -24, 0.72, -18);
    }, 1);
  };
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

function drawTeaTable(D, cx, cy, notebookOpen = false, hasLeafInBook = true, s = 1) {
  D.tr(cx, cy, 0, () => {
    // Low wooden tea table legs & top
    D.box(-175, 22, 24, 96, "#5c2b0e", 6, "#2c1306", 5);
    D.box(151, 22, 24, 96, "#5c2b0e", 6, "#2c1306", 5);
    D.box(-195, -18, 390, 46, "#92400e", 14, "#451a03", 6);
    // Teacup on left
    D.box(-152, -52, 46, 36, "#f8fafc", 10, "#475569", 4);
    // Recipe notebook (upside down when closed, flat open at finale)
    if (!notebookOpen) {
      D.box(-46, -54, 152, 40, "#7c2d12", 8, "#431407", 5);
      D.box(-34, -46, 128, 12, "#fef3c7", 4, "#b45309", 2);
      if (hasLeafInBook) drawMapleLeaf(D, 96, -34, 0.95, 28);
    } else {
      D.box(-85, -48, 220, 34, "#fffbeb", 8, "#78350f", 5);
      D.line([25, -48], [25, -14], "#92400e", 4);
      D.label("PHỞ", -30, -30, 20, "#7c2d12");
      D.label("BÍ QUYẾT", 80, -30, 16, "#7c2d12");
    }
  }, s);
}

function drawJuiceCup(D, cx, cy) {
  D.box(cx - 18, cy - 32, 36, 48, "#fb923c", 8, "#9a3412", 4);
  D.box(cx - 16, cy - 36, 32, 10, "#fef3c7", 4, "#9a3412", 3);
}

async function renderClip(sceneId, duration, drawFn) {
  const frames = Math.max(1, Math.round(duration * 30));
  const outWebm = path.join(OUT_CLIPS, `${sceneId}.webm`);
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");
  const D = pencil(ctx, 1);

  const ff = spawn(FFMPEG, [
    "-y", "-hide_banner", "-loglevel", "error",
    "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${W}x${H}`, "-r", "30",
    "-i", "pipe:0",
    "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p",
    "-b:v", "0", "-crf", "27", "-deadline", "realtime", "-cpu-used", "6",
    "-auto-alt-ref", "0", "-an", outWebm,
  ]);
  ff.stderr.on("data", (d) => process.stderr.write(d));

  for (let i = 0; i < frames; i++) {
    const t = i / 30;
    ctx.clearRect(0, 0, W, H);
    drawFn(D, t, duration);
    const buf = Buffer.from(ctx.getImageData(0, 0, W, H).data);
    if (!ff.stdin.write(buf)) await once(ff.stdin, "drain");
  }
  ff.stdin.end();
  await once(ff, "close");
  console.log(`Rendered ${sceneId}.webm (${frames}f, ${duration.toFixed(2)}s)`);
}

const SCENES = {
  sh01_notebook_clue_hook(D, t) {
    // Chu Tu freezes looking down at the upside-down recipe notebook with a red maple leaf sticking out
    const chuTu = body(4, t);
    chuTu.B = [62, -165];
    chuTu.f = { open: 84, brow: 55, mouth: 32, look: 25 };
    drawActor(D, chuTu, 285, 1345, 1.24, false, true);
    drawTeaTable(D, 635, 1275, false, true, 1.22);
  },

  sh02_two_suspects_ws(D, t) {
    // Wide tea room: Teu standing right next to table holding clean orange juice; Kinh on right cleaning glasses (leaf ALREADY visible on Kinh's blue shirt!)
    drawTeaTable(D, 505, 1280, false, true, 0.96);
    const teu = body(0, t);
    teu.B = [72, -165];
    teu.f = { open: 64, smile: 45, look: 25 };
    const kinh = body(1, t);
    attachLeafToKinh(D, kinh);
    kinh.A = [-45, -185 + S(t * 7) * 8];
    kinh.B = [35, -195];
    kinh.f = { open: 55, smile: 30, look: -35 };
    drawActor(D, teu, 295, 1365, 1.20, false, true);
    drawJuiceCup(D, 388, 1175);
    drawActor(D, kinh, 775, 1365, 1.20, true, true);
  },

  sh03_balcony_wind_ms(D, t) {
    // Autumn balcony outside glass door: swirling red maple leaves falling outside; glass pane clearly blocks leaves from indoor floor
    for (let i = 0; i < 8; i++) {
      const lx = ((i * 155 + t * (95 + (i % 3) * 28)) % 980) + 40;
      const ly = ((i * 210 + t * (135 + (i % 4) * 32)) % 1150) + 260;
      drawMapleLeaf(D, lx, ly, 1.05, t * 70 + i * 45);
    }
    // Balcony railing
    D.box(40, 1180, 1000, 24, "#451a03", 8, "#1c1917", 5);
    for (let x = 90; x <= 990; x += 110) {
      D.box(x, 1190, 18, 220, "#451a03", 4, "#1c1917", 4);
    }
    // Fallen leaves piled on balcony tiles
    drawMapleLeaf(D, 240, 1365, 1.1, 15);
    drawMapleLeaf(D, 520, 1380, 1.0, -32);
    drawMapleLeaf(D, 760, 1355, 1.15, 42);
  },

  sh04_teu_alibi_cu(D, t) {
    // Teu waving hands innocently holding clean orange juice cup
    const teu = body(0, t);
    teu.A = [-84, -185 + S(t * 9) * 16];
    teu.B = [82, -165];
    teu.f = { open: 76, brow: 38, mouth: 32, look: 20 };
    drawActor(D, teu, 520, 1485, 1.82, false, false);
    drawJuiceCup(D, 668, 1185);
  },

  sh05_na_inspect_ots(D, t, dur) {
    // Na walking slowly past Teu toward Kinh observing carefully (applyV3Gait)
    const walkU = ease(Math.min(1, t / Math.max(2.2, dur * 0.85)));
    const nx = mix(220, 560, walkU);
    const na = body(2, t);
    if (walkU < 0.96) applyV3Gait(na, t * 6.5, "di");
    na.f = { open: 58, brow: 35, look: 45 };
    const kinh = body(1, t);
    attachLeafToKinh(D, kinh);
    kinh.f = { open: 62, look: -40, mouth: 14 };
    drawActor(D, kinh, 815, 1365, 1.22, true, true);
    drawActor(D, na, nx, 1390, 1.28, false, true);
  },

  sh06_sleeve_leaf_ecu(D, t) {
    // ECU on Kinh's blue sleeve/shirt showing the exact red maple leaf + dashed red focus ring appearing ONLY at the reveal beat!
    const kinh = body(1, t);
    attachLeafToKinh(D, kinh);
    kinh.f = { open: 74, brow: 45, mouth: 24, look: -25 };
    drawActor(D, kinh, 540, 1590, 2.25, true, false);
    if (t > 1.75) {
      D.g.save();
      D.g.setLineDash([14, 10]);
      D.oval(490, 1295, 68, 68, "rgba(239,68,68,0.12)", "#ef4444", 7);
      D.g.restore();
    }
  },

  sh07_kinh_blush_cu(D, t) {
    // Kinh freezes looking down at his shirt, blushing & sweating
    const kinh = body(1, t);
    attachLeafToKinh(D, kinh);
    kinh.A = [-45, -185]; kinh.B = [45, -185];
    kinh.f = { open: 84, brow: 55, mouth: 34, look: 0 };
    drawActor(D, kinh, 540, 1490, 1.88, false, false);
    // Sweat drop & subtle blush cheeks
    D.oval(655, 960 + S(t * 6) * 8, 10, 16, "#38bdf8", "#0284c7", 3);
    D.oval(455, 1035, 22, 12, "rgba(239,68,68,0.38)");
    D.oval(625, 1035, 22, 12, "rgba(239,68,68,0.38)");
  },

  sh08_kinh_confess_ms(D, t) {
    // Kinh sheepishly scratching behind head; Na hands on hips smirking; Chu Tu listening
    const kinh = body(1, t);
    attachLeafToKinh(D, kinh);
    kinh.B = [24, -245];
    kinh.behind = [false, true];
    kinh.f = { open: 45, smile: 55, brow: 38 };
    const na = body(2, t);
    na.A = [-65, -135]; na.B = [65, -135];
    na.f = { open: 55, smile: 84, arch: 44, skew: 28 };
    const chuTu = body(4, t);
    chuTu.f = { open: 62, smile: 60, look: 25 };
    drawActor(D, chuTu, 245, 1365, 1.18, false, true);
    drawActor(D, kinh, 540, 1365, 1.22, false, true);
    drawActor(D, na, 825, 1365, 1.18, true, true);
  },

  sh09_chutu_laugh_ms(D, t) {
    // Chu Tu shoulders shaking with warm laughter, opening recipe book right in front of Kinh!
    const chuTu = body(4, t);
    chuTu.y = -105 + S(t * 14) * 5;
    chuTu.B = [82, -145];
    chuTu.f = { open: 26, smile: 96, arch: 68, teeth: 55 };
    const kinh = body(1, t);
    attachLeafToKinh(D, kinh);
    kinh.f = { open: 72, smile: 86, arch: 48, teeth: 40 };
    drawActor(D, chuTu, 315, 1365, 1.22, false, true);
    drawActor(D, kinh, 775, 1365, 1.22, true, true);
    drawTeaTable(D, 545, 1295, true, false, 1.04);
  },

  sh10_tea_room_end(D, t) {
    // Warm tea room finale: Chu Tu, Kinh, Na, Teu smiling around open recipe notebook
    const teu = body(0, t);
    teu.f = { open: 64, smile: 88, arch: 45 };
    const chuTu = body(4, t);
    chuTu.f = { open: 42, smile: 94, arch: 58, teeth: 45 };
    const kinh = body(1, t);
    attachLeafToKinh(D, kinh);
    kinh.f = { open: 62, smile: 90, arch: 48 };
    const na = body(2, t);
    na.A = [-62, -135]; na.B = [62, -135];
    na.f = { open: 55, smile: 88, arch: 48 };
    drawActor(D, teu, 185, 1365, 1.08, false, true);
    drawActor(D, chuTu, 425, 1355, 1.12, false, true);
    drawActor(D, kinh, 665, 1355, 1.12, true, true);
    drawActor(D, na, 895, 1365, 1.08, true, true);
    drawTeaTable(D, 545, 1315, true, false, 0.96);
  },
};

const filter = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (filter.length && !filter.includes(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP19 CLIPS DONE!");
