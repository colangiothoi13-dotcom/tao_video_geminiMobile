import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { once } from "node:events";
import {
  prepare, cast, body, solve, pencil, swingArms, add, C, S, pi, tau,
} from "../hanh-dong-v3.mjs";
import {
  faceSide, drawSide, grip, armTo, camera, easeIn, between,
} from "../lib_ep_v3/goc-nghieng-tay.mjs";
import { shots } from "../mau-goc-nghieng-tay/canh.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const require = createRequire(path.join(ROOT, "package.json"));
const { createCanvas, loadImage, GlobalFonts } = require("@napi-rs/canvas");
GlobalFonts.registerFromPath(path.join(ROOT, "tap-01-noi-doi-cinema", "hf-project", "assets", "fonts", "BeVietnamPro-ExtraBold.ttf"), "Viet");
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
const blink = (t, b) => 1 - easeIn(t, b - 0.08, b) * easeIn(-t, -b - 0.11, -b);
const mix = (a, b, u) => a + (b - a) * Math.max(0, Math.min(1, u));

function applyV3Gait(p, phase, kind = "di") {
  const T = ((phase / tau) % 1 + 1) % 1;
  const a2 = C(phase);
  const foot = (t2) => {
    const z = t2 % 1;
    return z < 0.5
      ? [44 * (1 - 4 * z), -7]
      : [-44 * C((pi * (z - 0.5)) / 0.5), -7 - 22 * S((pi * (z - 0.5)) / 0.5)];
  };
  p.y = -105 + 4.5 * C(2 * phase);
  p.lean = 5;
  p.tilt = 2 * a2;
  p.L = add(foot(T), -14, 0);
  p.R = add(foot(T + 0.5), 14, 0);
  p.knee = [1, 1];
  p.dir = 1;
  swingArms(p, phase, kind);
}

function actor(i, t, yaw, lean = 0, tilt = 0, f = {}) {
  const p = faceSide(body(i, t * 0.25), yaw);
  Object.assign(p, {
    lean, tilt, breathe: 1.1 * S(t * 2.8),
    f: { smile: 22, open: 66, look: Math.sign(yaw || 1) * 44, ...f },
  });
  return p;
}

function drawActorAt(d, p, stageX, stageY, scale = 1.2, shadow = true) {
  if (shadow) d.oval(stageX, stageY + 6, 56 * scale, 9 * scale, "rgba(15, 23, 42, 0.22)");
  d.tr(stageX, stageY, 0, () => drawSide(d, p), scale);
}

function drawCardboardBox(d, cx, cy, s = 1) {
  d.tr(cx, cy, 0, () => {
    d.box(-72, -58, 144, 116, "#d97706", 10, "#78350f", 5);
    d.line([-72, -22], [72, -22], "#92400e", 5);
    d.box(-24, -22, 48, 22, "#fde68a", 4, "#92400e", 3);
  }, s);
}

function drawCozyDecor(d) {
  d.box(140, 390, 290, 420, "#bae6fd", 14, "#78350f", 8);
  d.box(118, 375, 72, 460, "#be123c", 12, "#881337", 5);
  d.box(380, 375, 72, 460, "#be123c", 12, "#881337", 5);
  d.box(610, 1055, 360, 175, "#0d9488", 24, "#115e59", 6);
  d.box(640, 1135, 300, 95, "#14b8a6", 18, "#115e59", 5);
  d.oval(540, 1395, 370, 56, "#be123c", "#881337", 6);
  d.oval(540, 1395, 315, 42, "#fda4af", "#9f1239", 4);
}

function drawSoundRings(d, cx, cy, t, col = "#38bdf8", count = 4) {
  for (let i = 0; i < count; i++) {
    const r = 75 + ((t * 210 + i * 95) % 380);
    const alpha = Math.max(0.08, 1 - r / 460);
    d.g.save();
    d.g.strokeStyle = col;
    d.g.globalAlpha = alpha;
    d.g.lineWidth = 8;
    d.g.beginPath();
    d.g.arc(cx, cy, r, 0, Math.PI * 2);
    d.g.stroke();
    d.g.restore();
  }
}

function drawPill(d, text, cx, cy, bg, fg, border, fontSize = 31) {
  const { g } = d;
  g.save();
  g.font = `900 ${fontSize}px Viet, "Be Vietnam Pro", sans-serif`;
  const tw = g.measureText(text).width;
  const pw = tw + 52;
  const ph = fontSize + 32;
  d.box(cx - pw / 2, cy - ph / 2, pw, ph, bg, ph / 2, border, 5);
  g.fillStyle = fg;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, cx, cy + 1);
  g.restore();
}

const SCENES = {
  sh01_alo_echo_hook(d, t) {
    drawCardboardBox(d, 210, 1295, 0.92);
    drawSoundRings(d, 540, 1020, t, "#0284c7", 4);
    const teu = actor(0, t, -20 + 48 * easeIn(t, 2.2, 4.2), 4, 2, {
      open: 86, mouth: 66 * (t < 2.2 ? 1 : 0.4), brow: 38, look: 20,
    });
    d.tr(540, 1380, 0, () => {
      const jt = solve(teu);
      drawSide(d, teu, jt, { hideArms: [0, 1] });
      const hl = grip([-30, -214], { kind: "open", angle: -40, size: 0.92 });
      const hr = grip([30, -214], { kind: "open", angle: 220, flip: true, size: 0.92 });
      armTo(d, jt.a, hl, { elbow: [jt.a[0] - 18, jt.a[1] + 28] });
      hl.draw(d);
      armTo(d, jt.b, hr, { elbow: [jt.b[0] + 18, jt.b[1] + 28] });
      hr.draw(d);
    }, 1.28);
    if (t > 0.35) {
      d.label("A-LÔ!", 540, 745, 52, "#0369a1");
      if (t > 1.0) d.label("lô... lô...", 760, 625, 34, "#475569");
    }
  },

  sh02_teu_looks_around(d, t) {
    drawCardboardBox(d, 760, 1295, 1.05);
    drawCardboardBox(d, 795, 1185, 0.85);
    // Tếu turns smoothly left (-65°) -> right (+65°) searching empty room!
    const yaw = 65 * S(t * 2.1);
    const teu = actor(0, t, yaw, 10, 4 * S(t * 2.1), {
      open: 86 * blink(t, 2.0), brow: 58, mouth: 24, look: Math.sign(yaw || 1) * 72,
    });
    drawActorAt(d, teu, 455, 1385, 1.28);
  },

  sh03_tep_kinh_enter(d, t, dur) {
    const u = easeIn(t, 0.1, Math.max(2.0, dur * 0.82));
    const tep = body(3, t * 0.25);
    if (u < 0.96) { applyV3Gait(tep, t * 7, "di"); faceSide(tep, 66, { feet: false }); }
    else faceSide(tep, 48);
    tep.f = { open: 58, smile: 86, arch: 48, look: 52 };

    const kinh = body(1, t * 0.25);
    if (u < 0.96) { applyV3Gait(kinh, t * 7 + 1.2, "di"); faceSide(kinh, 66, { feet: false }); }
    else faceSide(kinh, 48);
    kinh.f = { open: 60, smile: 82, arch: 44, look: 52 };

    const teu = actor(0, t, -58, 0, -2, { open: 84, brow: 42, mouth: 28, look: -62 });
    const lx = mix(50, 175, u);
    drawActorAt(d, tep, lx, 1385, 1.08);
    drawActorAt(d, kinh, lx + 285, 1385, 1.08);
    d.box(lx - 18, 1200, 322, 46, "#be123c", 22, "#881337", 5);
    drawActorAt(d, teu, 865, 1385, 1.16);
  },

  sh04_hard_walls_bounce(d, t) {
    d.box(130, 560, 48, 720, "#94a3b8", 8, "#cbd5e1", 6);
    d.box(902, 560, 48, 720, "#94a3b8", 8, "#cbd5e1", 6);
    const bounce = Math.abs(((t * 1.4) % 2) - 1);
    const bx = mix(205, 875, bounce);
    d.line([205, 760], [875, 920], "#38bdf8", 10);
    d.line([875, 920], [205, 1080], "#38bdf8", 10);
    d.oval(bx, mix(760, 1080, bounce), 26, 26, "#fde047", "#ca8a04", 5);
    drawPill(d, "TƯỜNG CỨNG PHẲNG: SÓNG ÂM BẬT LẠI!", 540, 420, "#1e3a8a", "#fef08a", "#38bdf8", 30);
  },

  sh05_echo_overlap_ecu(d, t) {
    d.box(155, 590, 770, 660, "rgba(30,41,59,0.5)", 16, "#94a3b8", 8);
    drawSoundRings(d, 390, 920, t, "#38bdf8", 3);
    drawSoundRings(d, 690, 920, t + 0.4, "#f472b6", 3);
    drawPill(d, "SÓNG PHẢN XẠ CHỒNG LÊN NHAU = VANG!", 540, 420, "#7f1d1d", "#fef08a", "#ef4444", 30);
  },

  // Shot 6: Directly use gold-standard shots[21] (Tép pressing & unrolling carpet) for first 2.48s, then cozy room reveal!
  sh06_rug_curtain_setup(d, t) {
    const sc = TIMINGS.scenes.find((s) => s.id === "sh06_rug_curtain_setup");
    if (t < 2.48) {
      shots[21](d, sc.start + t);
      return;
    }
    drawCozyDecor(d);
    const tep = actor(3, t, 46, 0, 0, { open: 60, smile: 86, look: 52 });
    const kinh = actor(1, t, -46, 0, 0, { open: 60, smile: 82, look: -52 });
    drawActorAt(d, tep, 330, 1385, 1.20);
    drawActorAt(d, kinh, 735, 1385, 1.20);
  },

  sh07_soft_absorb_ecu(d, t) {
    d.box(740, 560, 170, 720, "#be123c", 28, "#fda4af", 7);
    d.label("THẢM & RÈM", 825, 920, 26, "#ffe4e6");
    const u = (t * 0.85) % 1;
    const wx = mix(200, 735, u);
    d.line([200, 920], [wx, 920], "#38bdf8", 12);
    d.oval(wx, 920, mix(28, 6, u), mix(28, 6, u), "#38bdf8");
    drawPill(d, "VẬT LIỆU MỀM XỐP HẤP THỤ SÓNG ÂM", 540, 420, "#065f46", "#fef08a", "#34d399", 30);
  },

  sh08_room_calm_ms(d, t) {
    drawCozyDecor(d);
    const teu = actor(0, t, 46, 0, 0, { open: 68, smile: 74, look: 52 });
    const tep = actor(3, t, -46, 0, 0, { open: 58, smile: 88, look: -52 });
    drawActorAt(d, teu, 360, 1385, 1.22);
    drawActorAt(d, tep, 725, 1385, 1.22);
  },

  sh09_teu_test_alo_cu(d, t, dur) {
    const teu = actor(0, t, 14 * S(t * 2), 0, 2, {
      open: 84, mouth: t < 2.2 ? 66 : 16, brow: t < 2.2 ? 25 : 54, look: 12,
    });
    const jt = solve(teu);
    const hl = grip([-30, -214], { kind: "open", angle: -40, size: 0.92 });
    const hr = grip([30, -214], { kind: "open", angle: 220, flip: true, size: 0.92 });
    camera(d, { x: 0, y: -250, scale: 3.1 }, { x: 0, y: -254, scale: 3.38 }, easeIn(t, 0.2, dur - 0.2), () => {
      drawSide(d, teu, jt, { hideArms: [0, 1] });
      armTo(d, jt.a, hl, { elbow: [jt.a[0] - 18, jt.a[1] + 28] });
      hl.draw(d);
      armTo(d, jt.b, hr, { elbow: [jt.b[0] + 18, jt.b[1] + 28] });
      hr.draw(d);
      if (t > 0.6 && t < 2.2) d.label("A-LÔ!", 0, -455, 28, "#0369a1");
    });
  },

  sh10_friends_laugh_end(d, t) {
    drawCozyDecor(d);
    const tep = actor(3, t, 48, 0, 2 * S(t * 10), { open: 26, smile: 96, arch: 65, teeth: 55, look: 52 });
    const teu = actor(0, t, -20 + 40 * easeIn(t, 0.8, 2.2), 0, 4, { open: 45, smile: 68, brow: 32, look: 0 });
    const kinh = actor(1, t, -48, 0, 2 * S(t * 10), { open: 35, smile: 92, arch: 55, teeth: 45, look: -52 });
    drawActorAt(d, tep, 255, 1385, 1.18);
    d.tr(540, 1385, 0, () => {
      const jt = solve(teu);
      drawSide(d, teu, jt, { hideArms: [0] });
      const hs = grip([36, -246], { kind: "open", angle: -135, size: 0.9 });
      armTo(d, jt.a, hs, { elbow: [jt.a[0] + 26, jt.a[1] - 12] });
      hs.draw(d);
    }, 1.22);
    drawActorAt(d, kinh, 825, 1385, 1.18);
  },
};

async function renderClip(sceneId, duration, drawFn) {
  const frames = Math.max(1, Math.round(duration * 30));
  const outWebm = path.join(OUT_CLIPS, `${sceneId}.webm`);
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");
  const d = pencil(ctx);

  const ff = spawn(FFMPEG, [
    "-y", "-hide_banner", "-loglevel", "error",
    "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${W}x${H}`, "-r", "30",
    "-i", "pipe:0",
    "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p",
    "-b:v", "0", "-crf", "27", "-deadline", "realtime", "-cpu-used", "6",
    "-auto-alt-ref", "0", "-an", outWebm,
  ]);
  ff.stderr.on("data", (ch) => process.stderr.write(ch));

  for (let i = 0; i < frames; i++) {
    const t = i / 30;
    ctx.clearRect(0, 0, W, H);
    drawFn(d, t, duration);
    const buf = Buffer.from(ctx.getImageData(0, 0, W, H).data);
    if (!ff.stdin.write(buf)) await once(ff.stdin, "drain");
  }
  ff.stdin.end();
  await once(ff, "close");
  console.log(`Rendered ${sceneId}.webm (${frames}f, ${duration.toFixed(2)}s)`);
}

const ONLY = new Set(process.argv.slice(2));
for (const sc of TIMINGS.scenes) {
  if (ONLY.size && !ONLY.has(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP21-V2 CLIPS DONE!");
