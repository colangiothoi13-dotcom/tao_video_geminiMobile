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

function drawCaneCart(D, x = 765, topY = 1065, s = 0.96) {
  const { tr, box, oval, label } = D;
  tr(x, topY, 0, () => {
    box(-140, -180, 280, 180, "rgba(224,242,254,0.65)", 12, "#15803d", 6);
    box(-150, 0, 300, 225, "#16a34a", 14, "#14532d", 7);
    label("NƯỚC MÍA", 0, 82, 34, "#fef08a");
    oval(-90, 235, 42, 42, "#334155", "#020617", 6);
    oval(90, 235, 42, 42, "#334155", "#020617", 6);
  }, s);
}

function drawCaneCup(D, cx, cy, s = 1, liquidFrac = 0.78, strawRise = 0.2, hasHole = true, ringHole = false, plugged = false) {
  const { g, tr, box, oval, path: pth } = D;
  tr(cx, cy, 0, () => {
    pth([[-85, -135], [85, -135], [64, 135], [-64, 135], [-85, -135]], "#0f172a", 7, "rgba(255,255,255,0.55)", true);
    const topL = mix(125, -110, liquidFrac);
    pth([[-76, topL], [76, topL], [60, 130], [-60, 130], [-76, topL]], "#65a30d", 3, "#bef264", true);
    box(-46, topL + 8, 36, 32, "rgba(255,255,255,0.78)", 8, "#7dd3fc", 3);
    box(8, topL + 16, 36, 32, "rgba(255,255,255,0.78)", 8, "#7dd3fc", 3);
    box(-16, -295, 32, 415, "rgba(248,250,252,0.88)", 8, "#dc2626", 5);
    const colTop = mix(110, -285, strawRise);
    box(-10, colTop, 20, 114 - colTop, "#84cc16", 4);
    if (hasHole) {
      oval(10, -165, 11, 11, plugged ? "#f5d0a9" : "#0f172a", "#dc2626", 3);
      if (ringHole) {
        g.save(); g.setLineDash([12, 8]);
        oval(10, -165, 42, 42, "rgba(239,68,68,0.12)", "#ef4444", 6);
        g.restore();
      }
    }
  }, s);
}

function drawPill(D, text, cx, cy, bg, fg, border, fontSize = 32) {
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
  sh01_suck_fail_hook(D, t) {
    drawCaneCart(D, 790, 1080, 0.94);
    const teu = body(0, t);
    teu.B = [66, -185];
    teu.f = { open: 22, brow: 85, mouth: 18 };
    drawActor(D, teu, 375, 1410, 1.38, false, true);
    drawCaneCup(D, 520, 1200, 0.62, 0.80, 0.14 + Math.abs(S(t * 7)) * 0.08, true, false, false);
    if (S(t * 6) > 0) D.label("RỘT... RỘT!", 495, 920, 34, "#dc2626");
  },

  sh02_cosau_spots_hole(D, t) {
    const teu = body(0, t);
    teu.f = { open: 72, brow: 45, look: 35 };
    const coSau = body(5, t);
    coSau.A = [-72, -195];
    coSau.f = { open: 55, smile: 72, look: -25 };
    drawActor(D, teu, 250, 1455, 1.48, false, true);
    drawActor(D, coSau, 790, 1410, 1.24, true, true);
    // Straw held up to sunlight with dashed red ring on pinhole
    D.box(518, 720, 32, 390, "rgba(248,250,252,0.92)", 8, "#dc2626", 5);
    D.oval(542, 875, 11, 11, "#0f172a", "#dc2626", 3);
    if (t > 1.4) {
      D.g.save(); D.g.setLineDash([12, 8]);
      D.oval(542, 875, 46, 46, "rgba(239,68,68,0.14)", "#ef4444", 6);
      D.g.restore();
    }
  },

  sh03_finger_plug_action(D, t) {
    // Co Sau plugs the hole with her finger — NO spoiler text yet!
    const u = smooth(t, 0.4, 1.6);
    drawCaneCup(D, 540, 1140, 1.85, 0.78, 0.16, true, false, u > 0.9);
    const fx = mix(880, 575, u);
    D.box(fx, 812, 240, 48, "#f5d0a9", 24, "#181512", 7);
  },

  sh04_juice_shoots_up(D, t) {
    // Liquid column shoots straight up the straw once plugged!
    const rise = ease(Math.min(1, t / 1.4));
    drawCaneCup(D, 540, 1140, 1.85, 0.78, mix(0.16, 0.98, rise), true, false, true);
    D.box(575, 812, 240, 48, "#f5d0a9", 24, "#181512", 7);
  },

  sh05_air_push_ecu(D, t) {
    drawCaneCup(D, 540, 1140, 1.85, 0.78, mix(0.25, 0.85, ease(Math.min(1, t / 2.2))), false, false, false);
    const ay = 755 + S(t * 6) * 20;
    for (const ax of [375, 705]) {
      D.line([ax, ay], [ax, ay + 135], "#38bdf8", 12);
      D.path([[ax - 22, ay + 108], [ax, ay + 142], [ax + 22, ay + 108]], "#38bdf8", 10);
    }
    drawPill(D, "ÁP SUẤT KHÍ QUYỂN ĐẨY NƯỚC LÊN!", 540, 405, "#1e3a8a", "#fef08a", "#38bdf8", 32);
  },

  sh06_sealed_straw_rise(D, t) {
    drawCaneCup(D, 540, 1140, 1.85, 0.78, mix(0.22, 0.96, ease(Math.min(1, t / 2.0))), false, false, false);
    drawPill(D, "ỐNG KÍN: TRONG THẤP — NGOÀI CAO", 540, 405, "#065f46", "#fef08a", "#34d399", 32);
  },

  sh07_hole_leak_drop(D, t) {
    drawCaneCup(D, 540, 1140, 1.85, 0.78, mix(0.75, 0.14, ease(Math.min(1, t / 1.8))), true, true, false);
    const ax = 710 - ((t * 110) % 75);
    D.line([ax, 835], [ax - 75, 835], "#ef4444", 12);
    D.path([[ax - 55, 815], [ax - 82, 835], [ax - 55, 855]], "#ef4444", 10);
    drawPill(D, "LỖ TRÊN MẶT NƯỚC: KHÍ TRÀN VÀO!", 540, 405, "#7f1d1d", "#fef08a", "#ef4444", 31);
  },

  sh08_teu_big_sip(D, t) {
    drawCaneCart(D, 815, 1085, 0.92);
    const teu = body(0, t);
    teu.B = [64, -195];
    teu.f = { open: 18, arch: 62, smile: 94, teeth: 45 };
    drawActor(D, teu, 425, 1410, 1.46, false, true);
    drawCaneCup(D, 565, 1185, 0.62, mix(0.82, 0.36, smooth(t, 0.2, 2.2)), 0.96, false, false, false);
  },

  sh09_cosau_smirk_end(D, t) {
    drawCaneCart(D, 800, 1085, 0.92);
    const teu = body(0, t);
    teu.f = { open: 35, smile: 92, arch: 55, teeth: 45 };
    const coSau = body(5, t);
    coSau.A = [-66, -135]; coSau.B = [66, -135];
    coSau.f = { open: 55, smile: 86, arch: 44, skew: 28 };
    drawActor(D, teu, 330, 1410, 1.32, false, true);
    drawActor(D, coSau, 675, 1390, 1.24, true, true);
  },
};

const filter = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (filter.length && !filter.includes(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP14 CLIPS DONE!");

