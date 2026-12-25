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

function drawToastBoard(D, cx, cy, hasJam = false, s = 1) {
  D.tr(cx, cy, 0, () => {
    // Wooden cutting board
    D.box(-145, -18, 290, 42, "#92400e", 12, "#451a03", 5);
    // Golden toast slice
    D.box(-78, -86, 156, 76, "#fde68a", 18, "#b45309", 6);
    if (hasJam) {
      D.box(-56, -72, 112, 48, "#e11d48", 14, "#881337", 4);
    }
    // Butter knife resting beside board
    D.box(88, -12, 72, 14, "#cbd5e1", 5, "#475569", 3);
    D.box(156, -16, 46, 22, "#78350f", 6, "#451a03", 3);
  }, s);
}

function drawJamJar(D, cx, cy, s = 1, lidOffsetY = 0, lidRot = 0, upsideDown = false) {
  D.tr(cx, cy, upsideDown ? 180 : 0, () => {
    // Glass jar body filled with bright strawberry jam
    D.box(-62, -72, 124, 154, "rgba(255,255,255,0.6)", 24, "#1e293b", 6);
    D.box(-54, -46, 108, 120, "#e11d48", 18, "#9f1239", 4);
    // Cream label on jar
    D.box(-46, -12, 92, 48, "#fffbeb", 8, "#b45309", 3);
    D.label("MỨT", 0, 12, 24, "#9f1239");
    // Jar neck
    D.box(-46, -90, 92, 22, "rgba(226,232,240,0.85)", 6, "#334155", 5);
    // Metal screw lid
    D.tr(0, -104 + lidOffsetY, lidRot, () => {
      D.box(-54, -18, 108, 36, "#f59e0b", 8, "#78350f", 6);
      D.line([-36, -12], [-36, 12], "#b45309", 4);
      D.line([0, -12], [0, 12], "#b45309", 4);
      D.line([36, -12], [36, 12], "#b45309", 4);
    }, 1);
  }, s);
}

function drawWarmBowl(D, cx, cy, t, s = 1) {
  D.tr(cx, cy, 0, () => {
    // Steam curls rising gently
    for (let i = -1; i <= 1; i++) {
      const sy = -65 - ((t * 36 + (i + 1) * 24) % 55);
      const sx = i * 38 + S(t * 4 + i) * 8;
      D.path([[sx, sy + 24], [sx + 8, sy + 12], [sx, sy]], "rgba(255,255,255,0.72)", 6);
    }
    // Warm water surface
    D.oval(0, -24, 96, 22, "#7dd3fc", "#0284c7", 4);
    // Ceramic bowl body
    D.path([[-104, -24], [104, -24], [74, 56], [-74, 56], [-104, -24]], "#0f172a", 6, "#f8fafc", true);
    D.line([-82, 16], [82, 16], "#0284c7", 6);
  }, s);
}

function drawPill(D, text, cx, cy, bg, fg, border, fontSize = 33) {
  const { g } = D;
  g.save();
  g.font = `900 ${fontSize}px "Be Vietnam Pro", "Segoe UI", sans-serif`;
  const tw = g.measureText(text).width;
  const pw = tw + 52;
  const ph = fontSize + 32;
  D.box(cx - pw / 2, cy - ph / 2, pw, ph, bg, ph / 2, border, 5);
  g.fillStyle = fg;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, cx, cy + 1);
  g.restore();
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
  sh01_tep_strain_hook(D, t) {
    // Tep straining hard to twist strawberry jam jar on morning counter next to warm toast
    const shake = S(t * 34) * 6;
    const tep = body(3, t);
    tep.lean = 8 + shake * 0.4;
    tep.A = [-46 + shake, -145];
    tep.B = [46 - shake, -152];
    tep.f = { open: 18, brow: 92, mouth: 32, teeth: 70, skew: -20 };
    drawActor(D, tep, 520 + shake * 0.5, 1340, 1.38, false, false);
    drawToastBoard(D, 275, 1295, false, 0.92);
    drawJamJar(D, 520 + shake * 0.8, 1145, 0.85, 0, shake * 0.5, false);
    // Sweat drop flying off forehead
    D.oval(625, 920 + ((t * 140) % 70), 9, 14, "#38bdf8", "#0284c7", 3);
  },

  sh02_teu_brag_fail(D, t) {
    // Tep tired on left; Teu bragging & straining even harder on right, jar still stuck!
    const shake = S(t * 38) * 7;
    const tep = body(3, t);
    tep.A = [-55, -110]; tep.B = [55, -110];
    tep.f = { open: 45, brow: 42, mouth: 22, look: 35 };
    const teu = body(0, t);
    teu.lean = -6 + shake * 0.5;
    teu.A = [-44 + shake, -150]; teu.B = [44 - shake, -154];
    teu.f = { open: 14, brow: 96, mouth: 36, teeth: 80 };
    drawActor(D, tep, 295, 1340, 1.22, false, false);
    drawActor(D, teu, 695 + shake * 0.5, 1340, 1.32, true, false);
    drawToastBoard(D, 255, 1300, false, 0.82);
    drawJamJar(D, 695 + shake * 0.7, 1145, 0.84, 0, shake * 0.6, false);
  },

  sh03_cosau_warm_bowl(D, t) {
    // Co Sau calmly dips metal lid upside-down into steaming warm water bowl — NO spoiler pills!
    const dipU = smooth(t, 0.6, 1.8);
    const coSau = body(5, t);
    coSau.B = [72, mix(-180, -110, dipU)];
    coSau.f = { open: 55, smile: 72, arch: 30, look: 20 };
    drawActor(D, coSau, 345, 1345, 1.30, false, false);
    drawWarmBowl(D, 670, 1255, t, 1.15);
    // Jar upside down dipping lid into warm water
    drawJamJar(D, 670, mix(1040, 1135, dipU), 0.96, 0, 0, true);
  },

  sh04_pop_open_ecu(D, t) {
    // ECU of jar upright: twist gently -> POP! Lid lifts cleanly off jar with sparkle lines!
    const popU = smooth(t, 1.15, 1.75);
    const lidY = mix(0, -110, popU);
    const lidR = mix(0, 18, popU);
    drawJamJar(D, 540, 1080, 1.85, lidY, lidR, false);
    if (popU > 0.25) {
      D.label("TÁCH!", 540, 625, 58, "#ef4444");
      D.line([390, 740], [335, 690], "#f59e0b", 10);
      D.line([690, 740], [745, 690], "#f59e0b", 10);
      D.line([540, 710], [540, 665], "#f59e0b", 10);
    }
  },

  sh05_metal_glass_ecu(D, t) {
    // Thermal cross-section right on the jar neck: metal lid expands outward more than glass!
    const exp = smooth(t, 0.6, 2.4);
    const gap = mix(2, 26, exp);
    // Glass neck (expands very slightly)
    D.box(410, 860, 260, 290, "rgba(186,230,253,0.45)", 14, "#38bdf8", 7);
    D.label("THỦY TINH", 540, 1020, 32, "#bae6fd");
    // Metal lid cap (expands visibly wider, creating gap!)
    D.box(410 - 26 - gap, 750, 260 + 52 + gap * 2, 125, "#f59e0b", 14, "#fef08a", 7);
    D.label("NẮP KIM LOẠI", 540, 812, 32, "#1c1917");
    // Outward expansion arrows on lid
    if (exp > 0.2) {
      D.line([340, 812], [240, 812], "#ef4444", 12);
      D.path([[268, 788], [232, 812], [268, 836]], "#ef4444", 10);
      D.line([740, 812], [840, 812], "#ef4444", 12);
      D.path([[812, 788], [848, 812], [812, 836]], "#ef4444", 10);
    }
    drawPill(D, "KIM LOẠI NỞ NHANH HƠN THỦY TINH", 540, 420, "#7c2d12", "#fef08a", "#f59e0b", 31);
  },

  sh06_sugar_melt_ecu(D, t) {
    // Warm water softening dried red jam sugar at lid threads + safe warm water cue
    const melt = smooth(t, 0.5, 2.2);
    D.box(410, 860, 260, 290, "rgba(186,230,253,0.45)", 14, "#38bdf8", 7);
    D.box(384, 755, 312, 118, "#f59e0b", 14, "#fef08a", 7);
    // Sticky sugar rim dissolving into soft droplets
    const r = mix(18, 8, melt);
    for (let i = 0; i < 6; i++) {
      D.oval(420 + i * 48, 875 + melt * 24, r, r, "#e11d48", "#881337", 3);
    }
    drawPill(D, "DÙNG NƯỚC ẤM VỪA — TRÁNH NƯỚC SÔI!", 540, 420, "#065f46", "#fef08a", "#34d399", 30);
  },

  sh07_jam_spread_ms(D, t) {
    // Co Sau calmly spreading strawberry jam on crispy toast
    const coSau = body(5, t);
    coSau.B = [76 + S(t * 7) * 18, -145];
    coSau.f = { open: 45, smile: 88, arch: 50 };
    drawActor(D, coSau, 540, 1345, 1.35, false, false);
    drawToastBoard(D, 540, 1295, true, 1.05);
    drawJamJar(D, 815, 1215, 0.78, -45, 22, false);
  },

  sh08_hands_shake_cu(D, t) {
    // Tep & Teu stunned, staring at their own trembling hands!
    const sh = S(t * 42) * 8;
    const tep = body(3, t);
    tep.A = [-68 + sh, -165]; tep.B = [68 - sh, -165];
    tep.f = { open: 88, brow: 30, mouth: 46, look: 0 };
    const teu = body(0, t);
    teu.A = [-68 - sh, -165]; teu.B = [68 + sh, -165];
    teu.f = { open: 88, brow: 30, mouth: 46, look: 0 };
    drawActor(D, tep, 330, 1445, 1.42, false, false);
    drawActor(D, teu, 750, 1445, 1.42, true, false);
  },

  sh09_kitchen_callback_end(D, t) {
    // Co Sau smiling with jam toast; Tep & Teu sheepishly laughing on left/right beside warm bowl
    const tep = body(3, t);
    tep.f = { open: 55, smile: 72, arch: 40 };
    const coSau = body(5, t);
    coSau.B = [52, -175];
    coSau.f = { open: 35, smile: 94, arch: 58, teeth: 45 };
    const teu = body(0, t);
    teu.f = { open: 55, smile: 72, arch: 40 };
    drawActor(D, tep, 240, 1345, 1.15, false, false);
    drawActor(D, coSau, 540, 1335, 1.24, false, false);
    drawActor(D, teu, 845, 1345, 1.15, true, false);
    drawToastBoard(D, 540, 1295, true, 0.88);
    drawWarmBowl(D, 760, 1275, t, 0.72);
  },
};

const filter = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (filter.length && !filter.includes(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP18 CLIPS DONE!");
