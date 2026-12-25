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
  p.lean = kind === "rut" ? 18 : running ? 12 : 4;
  p.tilt = 2 * a2;
  p.L = add(foot(T), -15, 0);
  p.R = add(foot(T + 0.5), 15, 0);
  p.knee = [1, 1];
  p.dir = 1;
  swingArms(p, phase, kind);
}

function drawActor(D, p, stageX, stageY, scale = 1.24, flipX = false, shadow = true) {
  const { g, oval } = D;
  if (shadow) oval(stageX, stageY + 6, 58 * scale, 10 * scale, "rgba(2, 6, 23, 0.30)");
  g.save();
  g.translate(stageX, stageY);
  g.scale(flipX ? -scale : scale, scale);
  const j = solve(p);
  person(D, p, j);
  g.restore();
  return j;
}

function drawRainStreaks(D, t, count = 28, slant = -22, alpha = 0.55) {
  const { line } = D;
  for (let i = 0; i < count; i++) {
    const x = ((i * 97 + t * 180) % (W + 240)) - 120;
    const y = ((i * 151 + t * 1150) % (H + 200)) - 100;
    line([x, y], [x + slant, y + 68], `rgba(186,230,253,${alpha})`, 4.5);
  }
}

function drawWetDrops(D, cx, baseY, t) {
  const { dot, oval } = D;
  oval(cx, baseY + 12, 82, 18, "rgba(56,189,248,0.45)", "#0284c7", 3);
  for (let k = -1; k <= 1; k++) {
    const dy = ((t * 140 + (k + 1) * 45) % 130);
    dot(cx + k * 34, baseY - 195 + dy, 6, "#38bdf8");
  }
}

function drawTowel(D, x, y, col = "#fde047", s = 1) {
  D.tr(x, y, 0, () => {
    D.box(-34, -22, 68, 44, col, 10, "#92400e", 4);
    D.line([-24, 0], [24, 0], "#f59e0b", 4);
  }, s);
}

function drawPill(D, txt, cx, cy, bg = "#0f172a", fg = "#fef08a", border = "#38bdf8", size = 34) {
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
  // 01: Hook — Heavy rain, Tép sprints right past calm walking Na!
  sh01_rain_split_hook(D, t) {
    const na = body(2, t);
    applyV3Gait(na, t * 4.5, "di");
    na.f = { open: 62, smile: 15 };
    drawActor(D, na, mix(260, 440, t / 4.8), 1375, 1.12, false, true);

    const tep = body(3, t);
    applyV3Gait(tep, t * 12.0, "rut");
    tep.f = { open: 80, brow: -25, mouth: 35, smile: -10 };
    drawActor(D, tep, mix(120, 880, ease(Math.min(1, t / 3.8))), 1415, 1.32, false, true);
    drawRainStreaks(D, t, 32, -26, 0.58);
  },

  // 02: Close-up Tép squinting against slanted raindrops + ?
  sh02_face_splash_cu(D, t) {
    const tep = body(3, t);
    tep.lean = 12;
    tep.f = { open: 35, brow: -35, mouth: 25, smile: -15 };
    drawActor(D, tep, 490, 1525, 2.22, false, false);
    drawRainStreaks(D, t, 36, -55, 0.65);
    drawPill(D, "CHẠY CÓ ƯỚT HƠN?", 540, 385, "#0f172a", "#fef08a", "#38bdf8", 38);
  },

  // 03: Low tracking — Tép sprinting fast toward warm shelter!
  sh03_tep_sprint_track(D, t) {
    const tep = body(3, t);
    applyV3Gait(tep, t * 13.0, "rut");
    tep.f = { open: 78, brow: -28, mouth: 42, smile: -12 };
    drawActor(D, tep, mix(280, 740, smooth(t, 0, 3.8)), 1405, 1.38, false, true);
    drawRainStreaks(D, t, 34, -36, 0.62);
    drawPill(D, "CHẠY NƯỚC RÚT!", 540, 410, "#0284c7", "#fef08a", "#bae6fd", 36);
  },

  // 04: Medium Pan — Na strolling calmly while rain pours onto her head
  sh04_na_stroll_ms(D, t) {
    const na = body(2, t);
    applyV3Gait(na, t * 4.4, "di");
    na.f = { open: 60, smile: 12, brow: -15 };
    drawActor(D, na, mix(300, 620, smooth(t, 0, 3.8)), 1395, 1.32, false, true);
    drawRainStreaks(D, t, 34, -14, 0.65);
    drawPill(D, "ĐI BỘ BÌNH TĨNH", 540, 410, "#334155", "#e0f2fe", "#94a3b8", 36);
  },

  // 05: Shelter OTS — Na arrives soaked dripping while Tép is much drier!
  sh05_awning_compare_ots(D, t) {
    drawWetDrops(D, 365, 1385, t);
    const na = body(2, t);
    na.f = { open: 84, brow: -40, mouth: 38, smile: -38 };
    const tep = body(3, t);
    tep.B = [72, -165];
    tep.f = { open: 66, smile: 76, arch: 48 };
    drawActor(D, na, 365, 1385, 1.24, false, true);
    drawActor(D, tep, 740, 1385, 1.24, true, true);
    // Cô Sáu foreground-left OTS watching surprised!
    const coSau = body(5, t);
    coSau.f = { open: 72, smile: 35 };
    drawActor(D, coSau, 125, 1595, 2.05, false, false);
    drawPill(D, "NA ƯỚT SŨNG!", 365, 665, "#7f1d1d", "#fef08a", "#ef4444", 30);
    drawPill(D, "TÉP KHÔ HƠN!", 740, 665, "#065f46", "#d1fae5", "#34d399", 30);
  },

  // 06: Physics cutaway — Front rain swept over equal distance is IDENTICAL!
  sh06_front_rain_diagram(D, t) {
    const x1 = mix(220, 760, ease(Math.min(1, t / 2.2)));
    const x2 = mix(220, 760, ease(Math.min(1, t / 3.8)));
    D.box(220, 645, Math.max(40, x1 - 220), 170, "rgba(56,189,248,0.28)", 16, "#38bdf8", 5);
    D.box(220, 965, Math.max(40, x2 - 220), 170, "rgba(56,189,248,0.28)", 16, "#38bdf8", 5);
    D.label("CHẠY", 120, 730, 32, "#fde047");
    D.label("ĐI BỘ", 120, 1050, 32, "#bae6fd");
    D.oval(x1, 730, 36, 56, "#facc15", "#020617", 5);
    D.oval(x2, 1050, 36, 56, "#f472b6", "#020617", 5);
    drawPill(D, "MƯA TẠT TRƯỚC = BẰNG NHAU", 540, 420, "#0284c7", "#ffffff", "#7dd3fc", 34);
  },

  // 07: Split-Time Physics — Overhead rain depends 100% on TIME outside!
  sh07_top_rain_timer(D, t) {
    // Left column: RUN (3s -> few overhead arrows!)
    D.box(95, 580, 410, 620, "rgba(22,163,74,0.18)", 24, "#4ade80", 6);
    D.label("CHẠY: 3 GIÂY", 300, 650, 36, "#4ade80");
    for (let k = 0; k < 3; k++) {
      const y = 730 + ((t * 240 + k * 90) % 240);
      D.line([230 + k * 70, y], [230 + k * 70, y + 48], "#7dd3fc", 8);
    }
    D.oval(300, 1085, 56, 56, "#facc15", "#020617", 6);

    // Right column: WALK (12s -> dense overhead rain!)
    D.box(575, 580, 410, 620, "rgba(239,68,68,0.18)", 24, "#f87171", 6);
    D.label("ĐI BỘ: 12 GIÂY", 780, 650, 36, "#f87171");
    for (let k = 0; k < 10; k++) {
      const y = 710 + ((t * 320 + k * 55) % 280);
      D.line([625 + (k % 5) * 76, y], [625 + (k % 5) * 76, y + 52], "#38bdf8", 8);
    }
    D.oval(780, 1085, 56, 56, "#f472b6", "#020617", 6);
    drawPill(D, "MƯA TRÊN ĐẦU PHỤ THUỘC THỜI GIAN!", 540, 415, "#7f1d1d", "#fef08a", "#ef4444", 30);
  },

  // 08: High angle CU on walking Na taking hundreds of raindrops on head
  sh08_walk_soaked_cu(D, t) {
    const na = body(2, t);
    na.f = { open: 84, brow: -42, mouth: 32, smile: -35 };
    drawActor(D, na, 540, 1520, 2.15, false, false);
    drawRainStreaks(D, t, 46, -8, 0.72);
    const secs = Math.min(12, 4 + Math.floor(t * 2.5));
    drawPill(D, `Ở NGOÀI MƯA: ${secs} GIÂY`, 540, 390, "#7f1d1d", "#fef08a", "#ef4444", 36);
  },

  // 09: Dynamic Tip — Tép sprinting fast to cut rain time!
  sh09_run_tip_action(D, t) {
    const tep = body(3, t);
    applyV3Gait(tep, t * 13.0, "rut");
    tep.f = { open: 72, smile: 72, arch: 42 };
    drawActor(D, tep, mix(240, 780, smooth(t, 0, 3.8)), 1405, 1.36, false, true);
    drawRainStreaks(D, t, 28, -32, 0.55);
    drawPill(D, "CHẠY NHANH = CẮT GIẢM MƯA!", 540, 410, "#065f46", "#fef08a", "#34d399", 34);
  },

  // 10: Cô Sáu hands warm yellow towels to Tép & Na under shelter
  sh10_cosau_towels(D, t) {
    const coSau = body(5, t);
    coSau.A = [-72, -165]; coSau.B = [72, -165];
    coSau.f = { open: 64, smile: 78, arch: 44 };
    const na = body(2, t); na.f = { open: 64, smile: 45 };
    const tep = body(3, t); tep.f = { open: 68, smile: 80, arch: 50 };
    drawActor(D, na, 250, 1385, 1.18, false, true);
    drawActor(D, coSau, 540, 1365, 1.24, false, true);
    drawActor(D, tep, 830, 1385, 1.18, true, true);
    drawTowel(D, 395, 1135, "#fde047", 1.0);
    drawTowel(D, 685, 1135, "#38bdf8", 1.0);
  },

  // 11: Reaction Two-Shot — Tép grinning wiping face, Na hands-on-hips laughing conceding!
  sh11_na_laughs_cu(D, t) {
    const tep = body(3, t);
    tep.B = [48, -225 + S(t * 8) * 10];
    tep.f = { open: 66, smile: 90, arch: 55, teeth: 48 };
    const na = body(2, t);
    na.A = [-66, -135]; na.B = [66, -135];
    na.f = { open: 54, smile: 86, arch: 50, teeth: 42 };
    drawActor(D, tep, 330, 1435, 1.48, false, true);
    drawActor(D, na, 760, 1435, 1.48, true, true);
    drawTowel(D, 395, 1105 + S(t * 8) * 10, "#38bdf8", 0.95);
  },

  // 12: Warm Depth Finale under shelter watching rain fall outside!
  sh12_rain_question_end(D, t) {
    drawRainStreaks(D, t, 20, -18, 0.35);
    const na = body(2, t); na.f = { open: 64, smile: 78, arch: 42 };
    const coSau = body(5, t); coSau.f = { open: 64, smile: 80, arch: 45 };
    const tep = body(3, t); tep.B = [84, -245 + S(t * 7) * 16]; tep.f = { open: 68, smile: 88, arch: 52, teeth: 45 };
    drawActor(D, na, 235, 1385, 1.18, false, true);
    drawActor(D, coSau, 540, 1365, 1.24, false, true);
    drawActor(D, tep, 845, 1385, 1.18, true, true);
  },
};

const filter = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (filter.length && !filter.includes(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP13 CLIPS DONE!");
