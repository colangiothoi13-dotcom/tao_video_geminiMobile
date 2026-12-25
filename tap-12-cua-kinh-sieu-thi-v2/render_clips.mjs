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

function drawStrawberryCone(D, cx, cy, s = 1) {
  D.tr(cx, cy, 0, () => {
    // Waffle cone
    D.path([[-28, 12], [28, 12], [0, 86], [-28, 12]], "#92400e", 5, "#f59e0b", true);
    // Big pink strawberry scoops!
    D.oval(-16, -6, 26, 24, "#f472b6", "#be185d", 4);
    D.oval(16, -6, 26, 24, "#f472b6", "#be185d", 4);
    D.oval(0, -32, 30, 28, "#fb7185", "#be123c", 4);
    // Red strawberry topper
    D.oval(0, -64, 14, 14, "#ef4444", "#7f1d1d", 3);
  }, s);
}

function drawStorefront(D, doorOpenFrac = 1.0, highlightDecal = false) {
  // Canopy title
  D.label("SIÊU THỊ", 540, 275, 62, "#fef08a");

  // Dark interior behind sliding doorway (x: 170..650, y: 420..1310)
  D.box(170, 420, 480, 890, "#1e293b", 6, "#0f172a", 8);
  // Bright interior aisle hint
  D.box(210, 560, 400, 620, "#334155", 8);
  D.box(250, 640, 320, 120, "#e2e8f0", 8);
  D.box(250, 820, 320, 120, "#cbd5e1", 8);

  // Sliding glass doors (left & right leaves slide outward by doorOpenFrac)
  const slide = doorOpenFrac * 185;
  D.box(170 - slide * 0.45, 428, 236 - slide * 0.45, 876, "rgba(186,230,253,0.45)", 4, "#0284c7", 6);
  D.box(414 + slide * 0.9, 428, 236 - slide * 0.45, 876, "rgba(186,230,253,0.45)", 4, "#0284c7", 6);

  // FIXED RIGHT GLASS PANEL (x: 660..990, y: 420..1310) — NEVER MOVES!
  D.box(660, 420, 330, 890, "rgba(186,230,253,0.52)", 6, "#0369a1", 8);
  D.line([690, 540], [820, 440], "rgba(255,255,255,0.65)", 12);
  D.line([710, 600], [860, 470], "rgba(255,255,255,0.35)", 7);

  // BIG STRAWBERRY ICE-CREAM DECAL STICKER RIGHT ON THE FIXED GLASS PANEL (PLANTED FROM SHOT 1!)
  D.box(715, 725, 220, 260, "rgba(255,251,235,0.92)", 22, highlightDecal ? "#ef4444" : "#f43f5e", highlightDecal ? 9 : 6);
  drawStrawberryCone(D, 825, 855, 1.35);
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
  sh01_door_open_bonk_hook(D, t) {
    // Center sliding doors are WIDE OPEN (1.0), yet Teu bonks flat onto the fixed right glass with the strawberry cone decal!
    drawStorefront(D, 1.0, false);
    const hit = t > 1.2;
    const tx = hit ? 810 : mix(590, 810, ease(Math.min(1, t / 1.2)));
    const teu = body(0, t);
    if (!hit) {
      applyV3Gait(teu, t * 9.5, "chay");
      teu.f = { open: 76, smile: 80, look: 45 };
    } else {
      teu.lean = 12;
      teu.A = [-68, -195]; teu.B = [68, -195];
      teu.f = { open: 18, brow: 92, mouth: 48 };
    }
    drawActor(D, teu, tx, 1370, 1.22, false, true);
    if (hit) {
      D.label("BỐP!", 810, 665, 56, "#ef4444");
    }
  },

  sh02_rub_forehead_na_pass(D, t, dur) {
    // Center door open; Na walks smoothly right into the open doorway while Teu rubs forehead bump in front of fixed glass!
    drawStorefront(D, 1.0, false);
    const u = ease(Math.min(1, t / Math.max(2.0, dur * 0.85)));
    const na = body(2, t);
    if (u < 0.96) applyV3Gait(na, t * 6.5, "di");
    na.f = { open: 58, smile: 72 };
    drawActor(D, na, mix(240, 410, u), mix(1385, 1300, u), mix(1.18, 0.94, u), false, true);

    const teu = body(0, t);
    teu.B = [24, -245];
    teu.f = { open: 72, brow: 65, mouth: 28, look: -45 };
    drawActor(D, teu, 815, 1375, 1.22, true, true);
    // Little pink cartoon bump on Teu's forehead
    D.oval(815, 1025, 16, 12, "#fb7185", "#be123c", 3);
  },

  sh03_teu_sees_icecream_pov(D, t) {
    // POV / focus zooming right onto the giant strawberry ice-cream decal on the fixed panel!
    drawStorefront(D, 0.0, false);
    const teu = body(0, t);
    applyV3Gait(teu, t * 9.0, "chay");
    teu.f = { open: 84, smile: 92, teeth: 55, look: 50 };
    drawActor(D, teu, mix(160, 560, ease(Math.min(1, t / 3.5))), 1390, 1.24, false, true);
  },

  sh04_kinh_signals_look(D, t) {
    drawStorefront(D, 0.0, false);
    const kinh = body(1, t);
    kinh.B = [92, -205];
    kinh.f = { open: 58, smile: 70, look: 45 };
    const teu = body(0, t);
    teu.f = { open: 74, brow: 48, look: 35 };
    drawActor(D, kinh, 355, 1380, 1.24, false, true);
    drawActor(D, teu, 640, 1380, 1.24, false, true);
  },

  sh05_na_exits_door_slides(D, t, dur) {
    // Wide shot: Na walks OUT of center doorway -> sliding doors glide WIDE OPEN while the strawberry decal stays 100% frozen right in front of Teu!
    const openU = smooth(t, 0.4, 2.2);
    drawStorefront(D, openU, false);
    const na = body(2, t);
    applyV3Gait(na, t * 6.5, "di");
    na.f = { open: 58, smile: 80 };
    drawActor(D, na, 410, mix(1285, 1410, openU), mix(0.92, 1.20, openU), false, true);

    const teu = body(0, t);
    teu.f = { open: 92, brow: 35, mouth: 48, look: -25 };
    drawActor(D, teu, 815, 1380, 1.22, false, true);
  },

  sh06_fixed_glass_reveal(D, t) {
    // Highlight fixed panel decal vs open entrance right next to it
    drawStorefront(D, 1.0, true);
    D.label("LỐI VÀO", 410, 515, 36, "#86efac");
    D.label("KÍNH CỐ ĐỊNH", 825, 675, 30, "#fef08a");
    const teu = body(0, t);
    teu.B = [24, -245];
    teu.behind = [false, true];
    teu.f = { open: 45, smile: 58, brow: 42 };
    drawActor(D, teu, 640, 1385, 1.20, false, true);
  },

  sh07_teu_grope_exit_ms(D, t, dur) {
    // Teu exits holding a REAL strawberry cone in one hand, cautiously waving/groping his other hand out in front to test for glass!
    drawStorefront(D, 1.0, false);
    const u = ease(Math.min(1, t / Math.max(2.0, dur * 0.85)));
    const tx = mix(410, 565, u);
    const teu = body(0, t);
    if (u < 0.96) applyV3Gait(teu, t * 5.0, "di");
    teu.A = [-62, -165];
    teu.B = [108 + S(t * 9) * 18, -190 + C(t * 9) * 14];
    teu.f = { open: 64, brow: 48, look: 45 };
    drawActor(D, teu, tx, 1395, 1.26, false, true);
    drawStrawberryCone(D, tx - 78, 1185, 0.72);
  },

  sh08_kinh_follows_grope_end(D, t) {
    // Kinh silently stretches his hand out groping the air right behind Teu!
    drawStorefront(D, 1.0, false);
    const teu = body(0, t);
    teu.A = [-62, -165];
    teu.B = [108 + S(t * 8) * 16, -190 + C(t * 8) * 12];
    teu.f = { open: 62, smile: 72, look: 40 };
    const kinh = body(1, t);
    kinh.B = [105 + S(t * 8 + 1) * 16, -190 + C(t * 8 + 1) * 12];
    kinh.f = { open: 55, smile: 84, arch: 44, look: 35 };
    drawActor(D, kinh, 345, 1390, 1.24, false, true);
    drawActor(D, teu, 665, 1390, 1.24, false, true);
    drawStrawberryCone(D, 585, 1185, 0.72);
  },
};

const filter = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (filter.length && !filter.includes(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP12-V2 CLIPS DONE!");
