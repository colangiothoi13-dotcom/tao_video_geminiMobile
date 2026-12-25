import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { once } from "node:events";
import {
  prepare, cast, body, solve, pencil, C, S, pi,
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

function actor(i, t, yaw, lean = 0, tilt = 0, f = {}) {
  const p = faceSide(body(i, t * 0.25), yaw);
  Object.assign(p, {
    lean, tilt, breathe: 1.1 * S(t * 2.8),
    f: { smile: 22, open: 66, look: Math.sign(yaw || 1) * 44, ...f },
  });
  return p;
}

function drawCaneCart(d, x = 790, topY = 1080, s = 0.94) {
  d.tr(x, topY, 0, () => {
    d.box(-140, -180, 280, 180, "rgba(224,242,254,0.65)", 12, "#15803d", 6);
    d.box(-150, 0, 300, 225, "#16a34a", 14, "#14532d", 7);
    d.label("NƯỚC MÍA", 0, 82, 34, "#fef08a");
    d.oval(-90, 235, 42, 42, "#334155", "#020617", 6);
    d.oval(90, 235, 42, 42, "#334155", "#020617", 6);
  }, s);
}

function drawCaneCup(d, cx, cy, s = 1, liquidFrac = 0.78, strawRise = 0.2, hasHole = true, ringHole = false, plugged = false) {
  d.tr(cx, cy, 0, () => {
    d.path([[-85, -135], [85, -135], [64, 135], [-64, 135], [-85, -135]], "#0f172a", 7, "rgba(255,255,255,0.55)", true);
    const topL = mix(125, -110, liquidFrac);
    d.path([[-76, topL], [76, topL], [60, 130], [-60, 130], [-76, topL]], "#65a30d", 3, "#bef264", true);
    d.box(-46, topL + 8, 36, 32, "rgba(255,255,255,0.78)", 8, "#7dd3fc", 3);
    d.box(8, topL + 16, 36, 32, "rgba(255,255,255,0.78)", 8, "#7dd3fc", 3);
    d.box(-16, -295, 32, 415, "rgba(248,250,252,0.88)", 8, "#dc2626", 5);
    const colTop = mix(110, -285, strawRise);
    d.box(-10, colTop, 20, 114 - colTop, "#84cc16", 4);
    if (hasHole) {
      d.oval(10, -165, 11, 11, plugged ? "#f5d0a9" : "#0f172a", "#dc2626", 3);
      if (ringHole) {
        d.g.save(); d.g.setLineDash([12, 8]);
        d.oval(10, -165, 42, 42, "rgba(239,68,68,0.12)", "#ef4444", 6);
        d.g.restore();
      }
    }
  }, s);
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
  sh01_suck_fail_hook(d, t) {
    drawCaneCart(d, 790, 1080, 0.94);
    const teu = actor(0, t, 56, 6, 4, { open: 22, brow: -26, mouth: 18, blush: 0.72, look: 62, down: 74 });
    d.tr(375, 1410, 0, () => {
      const jt = solve(teu);
      drawSide(d, teu, jt, { hideArms: [0] });
      const hc = grip([56, -158], { kind: "hold", angle: 12, size: 0.96, close: 1 });
      hc.back(d);
      drawCaneCup(d, 88, -148, 0.44, 0.80, 0.14 + Math.abs(S(t * 7)) * 0.08, true, false, false);
      armTo(d, jt.a, hc, { elbow: [jt.a[0] + 18, jt.a[1] + 34] });
      hc.front(d);
    }, 1.38);
    if (S(t * 6) > 0) d.label("RỘT... RỘT!", 435, 765, 36, "#dc2626");
  },

  sh02_cosau_spots_hole(d, t) {
    const teu = actor(0, t, 52, 0, 0, { open: 72, brow: 45, look: 58 });
    const coSau = actor(5, t, -56, 2, -2, { open: 58, smile: 72, look: -62 });
    d.tr(250, 1455, 0, () => drawSide(d, teu), 1.48);
    d.tr(790, 1410, 0, () => {
      const jc = solve(coSau);
      drawSide(d, coSau, jc, { hideArms: [1] });
      const hs = grip([-94, -222], { kind: "pinch", angle: 168, flip: true, size: 0.94, close: 1 });
      hs.back(d);
      d.box(-188, -320, 26, 280, "rgba(248,250,252,0.92)", 6, "#dc2626", 4);
      d.oval(-170, -210, 8, 8, "#0f172a", "#dc2626", 2.5);
      armTo(d, jc.b, hs, { bend: -1, elbow: [jc.b[0] - 28, jc.b[1] + 12] });
      hs.front(d);
    }, 1.24);
    if (t > 1.4) {
      d.g.save(); d.g.setLineDash([12, 8]);
      d.oval(578, 1148, 42, 42, "rgba(239,68,68,0.14)", "#ef4444", 6);
      d.g.restore();
    }
  },

  // Shot 3: Close-up camera() + frameHands() of Cô Sáu pressing index finger over the pinhole while holding the cup!
  sh03_finger_plug_action(d, t, dur) {
    const z = easeIn(t, 0.2, 1.0);
    const press = easeIn(t, 0.85, 2.1);
    const coSau = actor(5, t, -58, 6, 4, { open: 62, smile: 72, look: -68, down: 82 });
    coSau.x = 76;
    const jc = solve(coSau);

    const cupX = -18, cupY = -148;
    const holdCup = grip([cupX + 18, cupY + 6], { kind: "hold", angle: 168, flip: true, size: 0.94, close: 1 });
    const fingerPos = between([cupX + 68, cupY - 58], [cupX + 7, cupY - 46], press);
    const plugHand = grip(fingerPos, { kind: "point", angle: 180, flip: true, size: 0.98 });

    const wide = { x: 18, y: -195, scale: 3.1 };
    const tight = frameHands([[cupX - 30, cupY - 78], [cupX + 86, cupY + 24]], { margin: 18 });

    camera(d, wide, tight, z, () => {
      drawSide(d, coSau, jc, { hideArms: [0, 1] });
      holdCup.back(d);
      drawCaneCup(d, cupX, cupY, 0.28, 0.78, 0.16, true, false, press > 0.9);
      armTo(d, jc.b, holdCup, { far: true, bend: -1, elbow: [jc.b[0] - 18, jc.b[1] + 40] });
      holdCup.front(d);
      armTo(d, jc.a, plugHand, { bend: -1, elbow: [jc.a[0] - 26, jc.a[1] + 18] });
      plugHand.draw(d);
    });
  },

  // Shot 4: Close-up keeping finger plugged on hole as sugarcane juice shoots straight up the straw!
  sh04_juice_shoots_up(d, t) {
    const rise = easeIn(t, 0.35, 1.8);
    const coSau = actor(5, t, -58, 6, 4, { open: 62, smile: 80, look: -68, down: 82 });
    coSau.x = 76;
    const jc = solve(coSau);

    const cupX = -18, cupY = -148;
    const holdCup = grip([cupX + 18, cupY + 6], { kind: "hold", angle: 168, flip: true, size: 0.94, close: 1 });
    const plugHand = grip([cupX + 7, cupY - 46], { kind: "point", angle: 180, flip: true, size: 0.98 });

    const tight = frameHands([[cupX - 30, cupY - 84], [cupX + 86, cupY + 24]], { margin: 18 });
    camera(d, tight, tight, 1, () => {
      drawSide(d, coSau, jc, { hideArms: [0, 1] });
      holdCup.back(d);
      drawCaneCup(d, cupX, cupY, 0.28, 0.78, mix(0.16, 0.98, rise), true, false, true);
      armTo(d, jc.b, holdCup, { far: true, bend: -1, elbow: [jc.b[0] - 18, jc.b[1] + 40] });
      holdCup.front(d);
      armTo(d, jc.a, plugHand, { bend: -1, elbow: [jc.a[0] - 26, jc.a[1] + 18] });
      plugHand.draw(d);
    });
  },

  sh05_air_push_ecu(d, t) {
    drawCaneCup(d, 540, 1140, 1.85, 0.78, mix(0.25, 0.85, easeIn(t, 0.2, 2.2)), false, false, false);
    const ay = 755 + S(t * 6) * 20;
    for (const ax of [375, 705]) {
      d.line([ax, ay], [ax, ay + 135], "#38bdf8", 12);
      d.path([[ax - 22, ay + 108], [ax, ay + 142], [ax + 22, ay + 108]], "#38bdf8", 10);
    }
    drawPill(d, "ÁP SUẤT KHÍ QUYỂN ĐẨY NƯỚC LÊN!", 540, 405, "#1e3a8a", "#fef08a", "#38bdf8", 32);
  },

  sh06_sealed_straw_rise(d, t) {
    drawCaneCup(d, 540, 1140, 1.85, 0.78, mix(0.22, 0.96, easeIn(t, 0.2, 2.0)), false, false, false);
    drawPill(d, "ỐNG KÍN: TRONG THẤP — NGOÀI CAO", 540, 405, "#065f46", "#fef08a", "#34d399", 32);
  },

  sh07_hole_leak_drop(d, t) {
    drawCaneCup(d, 540, 1140, 1.85, 0.78, mix(0.75, 0.14, easeIn(t, 0.2, 1.8)), true, true, false);
    drawPill(d, "LỖ THỦNG: KHÍ TRÀN VÀO, NƯỚC TỤT!", 540, 405, "#7f1d1d", "#fef08a", "#ef4444", 31);
  },

  sh08_teu_big_sip(d, t) {
    drawCaneCart(d, 790, 1080, 0.94);
    const liq = mix(0.80, 0.36, easeIn(t, 0.5, 3.2));
    const teu = actor(0, t, 46, 2, -2, { open: 16, arch: 95, smile: 86, mouth: 22, look: 52, down: 58 });
    d.tr(390, 1410, 0, () => {
      const jt = solve(teu);
      drawSide(d, teu, jt, { hideArms: [0] });
      const hc = grip([54, -158], { kind: "hold", angle: 12, size: 0.96, close: 1 });
      hc.back(d);
      drawCaneCup(d, 86, -148, 0.44, liq, 0.94, false, false, false);
      armTo(d, jt.a, hc, { elbow: [jt.a[0] + 18, jt.a[1] + 34] });
      hc.front(d);
    }, 1.38);
  },

  sh09_cosau_smirk_end(d, t) {
    drawCaneCart(d, 790, 1080, 0.94);
    const coSau = actor(5, t, -34 + 34 * easeIn(t, 0.5, 1.8), 0, 2, { open: 55, smile: 92, arch: 55, look: -25 });
    const teu = actor(0, t, 54, 0, 0, { open: 45, smile: 88, arch: 50, look: 58 });
    d.tr(325, 1410, 0, () => drawSide(d, teu), 1.24);
    d.tr(720, 1410, 0, () => drawSide(d, coSau), 1.24);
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
console.log("ALL EP14-V2 CLIPS DONE!");
