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
  faceSide, drawSide, grip, armTo, camera, frameHands, easeIn, between,
} from "../lib_ep_v3/goc-nghieng-tay.mjs";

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

function label(d, x, y, text, size, color = "#1c1917") {
  const g = d.g;
  g.save();
  g.fillStyle = color;
  g.font = `${size}px Viet, "Segoe UI", sans-serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, x, y);
  g.restore();
}

function drawMirror(d, cx, topY, w, h, insideFn = null) {
  const r = w / 2;
  const left = cx - r;
  d.box(left - 8, topY + h - 18, 12, 42, "#92400e", 4, "#451a03", 2);
  d.box(left + w - 4, topY + h - 18, 12, 42, "#92400e", 4, "#451a03", 2);
  d.g.save();
  d.g.beginPath();
  d.g.arc(cx, topY + r, r + 8, Math.PI, 0, false);
  d.g.lineTo(left + w + 8, topY + h + 6);
  d.g.lineTo(left - 8, topY + h + 6);
  d.g.closePath();
  d.g.fillStyle = "#d97706";
  d.g.fill();
  d.g.lineWidth = 4;
  d.g.strokeStyle = "#78350f";
  d.g.stroke();

  d.g.beginPath();
  d.g.arc(cx, topY + r, r, Math.PI, 0, false);
  d.g.lineTo(left + w, topY + h);
  d.g.lineTo(left, topY + h);
  d.g.closePath();
  d.g.fillStyle = "#e0f2fe";
  d.g.fill();
  d.g.clip();
  d.line([left + 12, topY + 75], [left + 88, topY + 12], "rgba(255,255,255,0.65)", 12);
  if (insideFn) insideFn(d);
  d.g.restore();
}

const SCENES = {
  sh01_mirror_wave_hook(d, t) {
    const wave = 10 * S(t * 7);
    const na = actor(2, t, 56, 2, 0, { open: 72, brow: 32, smile: 18, look: 62 });
    const refl = actor(2, t, -56, 2, 0, { open: 72, brow: 32, smile: 18, look: -62 });
    camera(d, { x: 10, y: -195, scale: 3.1 }, { x: 14, y: -200, scale: 3.3 }, easeIn(t, 0.2, 3.0), () => {
      drawMirror(d, 74, -335, 130, 265, (md) => {
        md.tr(74, -72, 0, () => {
          const jr = solve(refl);
          drawSide(md, refl, jr, { hideArms: [1] });
          const hr = grip([-44, -198 + wave * 0.5], { kind: "open", angle: -18, flip: true, size: 0.9 });
          armTo(md, jr.b, hr, { bend: -1, elbow: [jr.b[0] - 20, jr.b[1] + 22] });
          hr.draw(md);
          // Red bracelet on reflection's opposite side!
          md.oval(-40, -190 + wave * 0.5, 6, 4, "#ef4444");
        }, 0.86);
      });
      d.tr(-68, -28, 0, () => {
        const jn = solve(na);
        drawSide(d, na, jn, { hideArms: [0] });
        const hn = grip([48, -206 + wave * 0.5], { kind: "open", angle: -14, size: 0.92 });
        armTo(d, jn.a, hn, { elbow: [jn.a[0] + 22, jn.a[1] + 22] });
        hn.draw(d);
        // Red bracelet on Na's real right wrist!
        d.oval(42, -198 + wave * 0.5, 6, 4, "#ef4444");
      }, 1.0);
    });
  },

  sh02_head_to_toe_tilt(d, t, dur) {
    const down = easeIn(t, 0.5, dur - 0.6);
    const na = actor(2, t, 54, 0, 5 * down, { open: 72, smile: 22, look: 58, down: -40 + 130 * down });
    camera(d, { x: 0, y: -235, scale: 3.1 }, { x: 0, y: -155, scale: 3.1 }, down, () => {
      drawMirror(d, 72, -345, 126, 285, (md) => {
        md.tr(72, -62, 0, () => drawSide(md, actor(2, t, -54, 0, 5 * down, { smile: 22 })), 0.82);
        // Vertical arrow showing head stays UP, feet stay DOWN
        md.line([24, -270], [24, -95], "#0284c7", 3.5);
        md.poly([[24, -278], [18, -264], [30, -264]], "#0284c7");
        md.poly([[24, -88], [18, -102], [30, -102]], "#0284c7");
      });
      d.tr(-68, -28, 0, () => drawSide(d, na), 1.0);
    });
  },

  sh03_dressing_room_ws(d, t, dur) {
    const u = easeIn(t, 0.2, Math.max(2.0, dur * 0.78));
    const kinh = body(1, t * 0.25);
    if (u < 0.96) { applyV3Gait(kinh, t * 6.0, "di"); faceSide(kinh, 64, { feet: false }); }
    else faceSide(kinh, 52);
    kinh.f = { open: 64, smile: 72, look: 58 };
    const na = actor(2, t, -48, 0, 0, { open: 68, brow: 24, smile: 12, look: -54 });
    camera(d, { x: 0, y: -195, scale: 1.78 }, { x: 4, y: -195, scale: 1.84 }, u, () => {
      drawMirror(d, 178, -335, 118, 265);
      d.tr(mix(-245, -195, u), -28, 0, () => {
        const jk = solve(kinh);
        drawSide(d, kinh, jk, { hideArms: [0] });
        const hCard = grip([46, -158], { kind: "pinch", angle: 8, size: 0.92, close: 1 });
        hCard.back(d);
        d.box(38, -176, 36, 26, "rgba(224,242,254,0.65)", 3, "#0284c7", 1.8);
        label(d, 56, -163, "NA", 11, "#0369a1");
        armTo(d, jk.a, hCard, { elbow: [jk.a[0] + 18, jk.a[1] + 34] });
        hCard.front(d);
      }, 0.96);
      d.tr(18, -28, 0, () => drawSide(d, na), 0.96);
    });
  },

  sh04_kinh_clear_card_ots(d, t, dur) {
    const z = easeIn(t, 0.2, 1.0);
    const kinh = actor(1, t, 56, 4, 0, { open: 66, smile: 78, look: 62, down: 42 });
    kinh.x = -76;
    const jk = solve(kinh);
    const cardX = -6, cardY = -168;
    const hHold = grip([cardX - 24, cardY], { kind: "pinch", angle: 6, size: 0.94, close: 1 });
    const wide = { x: 24, y: -195, scale: 3.1 };
    const tight = frameHands([[cardX - 42, cardY - 40], [116, cardY + 42]], { margin: 18 });
    camera(d, wide, tight, z, () => {
      drawMirror(d, 82, -335, 134, 265, (md) => {
        // Clear mica sheet reads FORWARD "NA" in the mirror!
        md.box(52, cardY - 22, 58, 44, "rgba(224,242,254,0.62)", 5, "#0284c7", 2.2);
        label(md, 81, cardY, "NA", 18, "#0284c7");
      });
      drawSide(d, kinh, jk, { hideArms: [0] });
      hHold.back(d);
      d.box(cardX - 24, cardY - 22, 58, 44, "rgba(224,242,254,0.68)", 5, "#0284c7", 2.2);
      label(d, cardX + 5, cardY, "NA", 18, "#0369a1");
      armTo(d, jk.a, hHold, { elbow: [jk.a[0] + 18, jk.a[1] + 34] });
      hHold.front(d);
    });
  },

  sh05_paper_flip_demo_ms(d, t, dur) {
    const flip = easeIn(t, 0.9, 2.5);
    const kinh = actor(1, t, 48, 2, 0, { open: 66, smile: 62, look: 52, down: 52 });
    kinh.x = -76;
    const jk = solve(kinh);
    const cardX = 8, cardY = -168;
    const scaleX = Math.cos(flip * Math.PI);
    const hPinch = grip([cardX - 26, cardY], { kind: "pinch", angle: 12 * flip, size: 0.94, close: 1 });
    camera(d, { x: 10, y: -195, scale: 3.15 }, { x: 24, y: -182, scale: 3.65 }, easeIn(t, 0.3, dur - 0.3), () => {
      drawMirror(d, 86, -325, 118, 255, (md) => {
        md.box(58, cardY - 20, 56, 40, "#fffbeb", 4, "#92400e", 2);
        md.g.save();
        md.g.translate(86, cardY);
        md.g.scale(-1, 1);
        label(md, 0, 0, "NA", 17, "#b91c1c");
        md.g.restore();
      });
      drawSide(d, kinh, jk, { hideArms: [0] });
      hPinch.back(d);
      d.g.save();
      d.g.translate(cardX, cardY);
      d.g.scale(Math.abs(scaleX) < 0.08 ? 0.08 : scaleX, 1);
      d.box(-28, -20, 56, 40, "#fffbeb", 4, "#78350f", 2.2);
      label(d, 0, 0, "NA", 17, "#1e293b");
      d.g.restore();
      armTo(d, jk.a, hPinch, { elbow: [jk.a[0] + 18, jk.a[1] + 34] });
      hPinch.front(d);
    });
  },

  sh06_z_axis_diagram_ecu(d, t) {
    // Clean Z-axis flip diagram right on mirror cross-section
    const pulse = 8 * S(t * 4);
    d.box(522, 540, 36, 760, "#bae6fd", 8, "#0284c7", 6);
    label(d, 540, 485, "MẶT GƯƠNG", 30, "#7dd3fc");
    // Forward Z arrow toward mirror (left side)
    d.line([210, 920], [490 - pulse, 920], "#22c55e", 16);
    d.poly([[506 - pulse, 920], [468 - pulse, 892], [468 - pulse, 948]], "#22c55e");
    label(d, 330, 845, "TRƯỚC", 34, "#86efac");
    // Reversed Z arrow away from mirror (right side)
    d.line([870, 920], [590 + pulse, 920], "#ef4444", 16);
    d.poly([[574 + pulse, 920], [612 + pulse, 892], [612 + pulse, 948]], "#ef4444");
    label(d, 750, 845, "SAU (LẬT)", 34, "#fca5a5");
    d.box(220, 1140, 640, 74, "rgba(15,23,42,0.85)", 36, "#38bdf8", 4);
    label(d, 540, 1177, "CHỈ LẬT CHIỀU TRƯỚC - SAU!", 28, "#fef08a");
  },

  sh07_glove_flip_ecu(d, t) {
    const flip = easeIn(t, 0.5, 2.2);
    const sx = mix(1, -1, flip);
    d.g.save();
    d.g.translate(540, 920);
    d.g.scale(Math.abs(sx) < 0.1 ? 0.1 : sx, 1);
    d.box(-120, -140, 240, 280, "#fde047", 46, "#b45309", 8);
    d.box(-165, -20, 64, 96, "#fde047", 28, "#b45309", 8);
    label(d, 0, 20, flip < 0.5 ? "MẶT NGOÀI" : "MẶT TRONG", 28, "#78350f");
    d.g.restore();
    label(d, 540, 560, "TRÊN VẪN TRÊN • TRÁI VẪN TRÁI", 30, "#7dd3fc");
  },

  sh08_top_bottom_check_ms(d, t, dur) {
    const flip = easeIn(t, 0.7, 2.2);
    const sy = Math.cos(flip * Math.PI);
    const kinh = actor(1, t, 48, 2, 0, { open: 66, smile: 72, look: 52, down: 52 });
    kinh.x = -76;
    const jk = solve(kinh);
    const cardX = 8, cardY = -168;
    const hPinch = grip([cardX - 26, cardY], { kind: "pinch", angle: 8, size: 0.94, close: 1 });
    camera(d, { x: 10, y: -195, scale: 3.15 }, { x: 24, y: -182, scale: 3.55 }, easeIn(t, 0.2, dur - 0.2), () => {
      drawMirror(d, 86, -325, 118, 255, (md) => {
        md.box(58, cardY - 20, 56, 40, "#fffbeb", 4, "#92400e", 2);
        md.g.save();
        md.g.translate(86, cardY);
        md.g.scale(1, -1);
        label(md, 0, 0, "NA", 17, "#b91c1c");
        md.g.restore();
      });
      drawSide(d, kinh, jk, { hideArms: [0] });
      hPinch.back(d);
      d.g.save();
      d.g.translate(cardX, cardY);
      d.g.scale(1, Math.abs(sy) < 0.08 ? 0.08 : sy);
      d.box(-28, -20, 56, 40, "#fffbeb", 4, "#78350f", 2.2);
      label(d, 0, 0, "NA", 17, "#1e293b");
      d.g.restore();
      armTo(d, jk.a, hPinch, { elbow: [jk.a[0] + 18, jk.a[1] + 34] });
      hPinch.front(d);
    });
  },

  sh09_mirror_wink_end(d, t, dur) {
    const wink = easeIn(t, 1.0, 1.6);
    const na = actor(2, t, 54, 0, 2, { open: 72, wink: 100 * wink, smile: 94, teeth: 45, look: 58 });
    const kinh = actor(1, t, 42, 0, 0, { open: 64, smile: 86, arch: 48, look: 52 });
    camera(d, { x: 0, y: -195, scale: 1.82 }, { x: 0, y: -192, scale: 1.76 }, easeIn(t, 0.3, dur - 0.2), () => {
      drawMirror(d, 178, -335, 118, 265, (md) => {
        md.tr(178, -70, 0, () => drawSide(md, actor(2, t, -54, 0, 2, { wink: 100 * wink, smile: 94 })), 0.82);
      });
      d.tr(-198, -28, 0, () => drawSide(d, kinh), 0.94);
      d.tr(14, -28, 0, () => drawSide(d, na), 0.96);
    });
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
console.log("ALL EP15-V2 CLIPS DONE!");
