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

function drawCardboardBox(D, cx, cy, s = 1) {
  D.tr(cx, cy, 0, () => {
    D.box(-72, -58, 144, 116, "#d97706", 10, "#78350f", 5);
    D.line([-72, -22], [72, -22], "#92400e", 5);
    D.box(-24, -22, 48, 22, "#fde68a", 4, "#92400e", 3);
  }, s);
}

function drawCozyDecor(D) {
  // Warm curtains flanking window, thick burgundy rug on floor, soft teal sofa
  D.box(140, 390, 290, 420, "#bae6fd", 14, "#78350f", 8);
  D.box(118, 375, 72, 460, "#be123c", 12, "#881337", 5);
  D.box(380, 375, 72, 460, "#be123c", 12, "#881337", 5);
  // Soft teal sofa on right
  D.box(610, 1055, 360, 175, "#0d9488", 24, "#115e59", 6);
  D.box(640, 1135, 300, 95, "#14b8a6", 18, "#115e59", 5);
  // Thick woven rug on floor
  D.oval(540, 1395, 370, 56, "#be123c", "#881337", 6);
  D.oval(540, 1395, 315, 42, "#fda4af", "#9f1239", 4);
}

function drawSoundRings(D, cx, cy, t, col = "#38bdf8", count = 4) {
  for (let i = 0; i < count; i++) {
    const r = 75 + ((t * 210 + i * 95) % 380);
    const alpha = Math.max(0.08, 1 - r / 460);
    D.g.save();
    D.g.strokeStyle = col;
    D.g.globalAlpha = alpha;
    D.g.lineWidth = 8;
    D.g.beginPath();
    D.g.arc(cx, cy, r, 0, Math.PI * 2);
    D.g.stroke();
    D.g.restore();
  }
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
  sh01_alo_echo_hook(D, t) {
    // Empty concrete room: Teu cupping hands shouting "A-LÔ!" and huge sound rings echoing back!
    drawCardboardBox(D, 210, 1295, 0.92);
    drawSoundRings(D, 540, 1020, t, "#0284c7", 4);
    const teu = body(0, t);
    teu.A = [-46, -210]; teu.B = [46, -210];
    teu.f = { open: 84, mouth: 68, brow: 35 };
    drawActor(D, teu, 540, 1380, 1.28, false, true);
    if (t > 0.35) {
      D.label("A-LÔ!", 540, 745, 52, "#0369a1");
      if (t > 1.0) D.label("lô... lô...", 760, 625, 34, "#475569");
    }
  },

  sh02_teu_looks_around(D, t) {
    // Teu peeking nervously behind stacked cardboard boxes
    drawCardboardBox(D, 760, 1295, 1.05);
    drawCardboardBox(D, 795, 1185, 0.85);
    const teu = body(0, t);
    teu.lean = 14 * S(t * 3.5);
    teu.f = { open: 86, brow: 58, mouth: 24, look: 55 * S(t * 3.5) };
    drawActor(D, teu, 455, 1385, 1.28, false, true);
  },

  sh03_tep_kinh_enter(D, t, dur) {
    // Tep & Kinh walking in carrying rolled rug + curtain bundle laughing at startled Teu
    const u = ease(Math.min(1, t / Math.max(2.0, dur * 0.85)));
    const tep = body(3, t);
    if (u < 0.96) applyV3Gait(tep, t * 7, "di");
    tep.f = { open: 55, smile: 86, arch: 48 };
    const kinh = body(1, t);
    if (u < 0.96) applyV3Gait(kinh, t * 7 + 1.2, "di");
    kinh.f = { open: 58, smile: 82, arch: 44 };
    const teu = body(0, t);
    teu.f = { open: 82, brow: 42, mouth: 28, look: -35 };
    const lx = mix(120, 295, u);
    drawActor(D, tep, lx, 1385, 1.18, false, true);
    drawActor(D, kinh, lx + 200, 1385, 1.18, false, true);
    // Rolled burgundy rug carried between them
    D.box(lx - 20, 1185, 240, 46, "#be123c", 22, "#881337", 5);
    drawActor(D, teu, 825, 1385, 1.22, true, true);
  },

  sh04_hard_walls_bounce(D, t) {
    // Acoustic diagram: hard grey concrete walls bouncing bright cyan sound ray back and forth!
    D.box(130, 560, 48, 720, "#94a3b8", 8, "#cbd5e1", 6);
    D.box(902, 560, 48, 720, "#94a3b8", 8, "#cbd5e1", 6);
    const bounce = Math.abs(((t * 1.4) % 2) - 1);
    const bx = mix(205, 875, bounce);
    D.line([205, 760], [875, 920], "#38bdf8", 10);
    D.line([875, 920], [205, 1080], "#38bdf8", 10);
    D.oval(bx, mix(760, 1080, bounce), 26, 26, "#fde047", "#ca8a04", 5);
    drawPill(D, "TƯỜNG CỨNG PHẲNG: SÓNG ÂM BẬT LẠI!", 540, 420, "#1e3a8a", "#fef08a", "#38bdf8", 30);
  },

  sh05_echo_overlap_ecu(D, t) {
    // Overlapping echoing wave rings inside enclosed box
    D.box(155, 590, 770, 660, "rgba(30,41,59,0.5)", 16, "#94a3b8", 8);
    drawSoundRings(D, 390, 920, t, "#38bdf8", 3);
    drawSoundRings(D, 690, 920, t + 0.4, "#f472b6", 3);
    drawPill(D, "SÓNG PHẢN XẠ CHỒNG LÊN NHAU = VANG!", 540, 420, "#7f1d1d", "#fef08a", "#ef4444", 30);
  },

  sh06_rug_curtain_setup(D, t) {
    drawCozyDecor(D);
    const tep = body(3, t);
    tep.f = { open: 58, smile: 85 };
    const kinh = body(1, t);
    kinh.f = { open: 58, smile: 82 };
    drawActor(D, tep, 330, 1385, 1.20, false, true);
    drawActor(D, kinh, 735, 1385, 1.20, true, true);
  },

  sh07_soft_absorb_ecu(D, t) {
    // Soft plush fabric wall on right absorbing incoming cyan wave smoothly (no bounce!)
    D.box(740, 560, 170, 720, "#be123c", 28, "#fda4af", 7);
    D.label("THẢM & RÈM", 825, 920, 26, "#ffe4e6");
    const u = (t * 0.85) % 1;
    const wx = mix(200, 735, u);
    D.line([200, 920], [wx, 920], "#38bdf8", 12);
    D.oval(wx, 920, mix(28, 6, u), mix(28, 6, u), "#38bdf8");
    drawPill(D, "VẬT LIỆU MỀM XỐP HẤP THỤ SÓNG ÂM", 540, 420, "#065f46", "#fef08a", "#34d399", 30);
  },

  sh08_room_calm_ms(D, t) {
    drawCozyDecor(D);
    const teu = body(0, t);
    teu.f = { open: 68, smile: 72 };
    const tep = body(3, t);
    tep.f = { open: 55, smile: 86 };
    drawActor(D, teu, 360, 1385, 1.22, false, true);
    drawActor(D, tep, 725, 1385, 1.22, true, true);
  },

  sh09_teu_test_alo_cu(D, t) {
    // Teu takes deep breath and shouts "A-LÔ!" -> just 1 tiny gentle ring that fades immediately!
    const teu = body(0, t);
    teu.A = [-46, -210]; teu.B = [46, -210];
    teu.f = { open: 84, mouth: t < 1.6 ? 66 : 16, brow: t < 1.6 ? 25 : 52 };
    drawActor(D, teu, 540, 1490, 1.88, false, false);
    if (t > 0.6 && t < 1.8) {
      D.label("A-LÔ!", 540, 795, 48, "#0f172a");
    }
  },

  sh10_friends_laugh_end(D, t) {
    drawCozyDecor(D);
    const teu = body(0, t);
    teu.B = [24, -245];
    teu.behind = [false, true];
    teu.f = { open: 45, smile: 68, brow: 32 };
    const tep = body(3, t);
    tep.f = { open: 26, smile: 96, arch: 65, teeth: 55 };
    const kinh = body(1, t);
    kinh.f = { open: 35, smile: 92, arch: 55, teeth: 45 };
    drawActor(D, tep, 255, 1385, 1.18, false, true);
    drawActor(D, teu, 540, 1385, 1.22, false, true);
    drawActor(D, kinh, 825, 1385, 1.18, true, true);
  },
};

const filter = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (filter.length && !filter.includes(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP21 CLIPS DONE!");
