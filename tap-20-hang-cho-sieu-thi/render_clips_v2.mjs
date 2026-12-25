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
const INK = "#1e293b";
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

function drawActorAt(d, p, stageX, stageY, scale = 1.0, shadow = true) {
  if (shadow) d.oval(stageX, stageY + 6, 54 * scale, 9 * scale, "rgba(15, 23, 42, 0.22)");
  d.tr(stageX, stageY, 0, () => drawSide(d, p), scale);
}

function drawThreeLanes(d) {
  const lanes = [
    { x: 210, num: "1", col: "#0d9488", light: "#ccfbf1" },
    { x: 540, num: "2", col: "#d97706", light: "#fef3c7" },
    { x: 870, num: "3", col: "#e11d48", light: "#ffe4e6" },
  ];
  for (const ln of lanes) {
    d.box(ln.x - 115, 650, 230, 820, ln.light, 20, ln.col, 5);
    d.box(ln.x - 102, 540, 204, 128, "#334155", 16, "#0f172a", 6);
    d.box(ln.x - 42, 465, 84, 62, ln.col, 14, "#0f172a", 5);
    d.label(ln.num, ln.x, 496, 38, "#ffffff");
  }
}

function drawBasket(d, cx, cy, col = "#ef4444") {
  d.box(cx - 32, cy - 22, 64, 42, col, 8, "#7f1d1d", 4);
  d.line([cx - 24, cy - 22], [cx + 24, cy - 22], "#fef08a", 5);
}

function drawGiantCart(d, cx, cy) {
  d.box(cx - 88, cy - 110, 176, 120, "#cbd5e1", 12, "#334155", 6);
  d.box(cx - 72, cy - 165, 68, 62, "#f97316", 8, "#9a3412", 4);
  d.box(cx + 2, cy - 178, 72, 74, "#22c55e", 8, "#14532d", 4);
  d.box(cx - 38, cy - 225, 84, 58, "#38bdf8", 8, "#0369a1", 4);
  d.oval(cx - 56, cy + 26, 22, 22, "#1e293b");
  d.oval(cx + 56, cy + 26, 22, 22, "#1e293b");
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
  sh01_beep_watch_hook(d, t) {
    drawThreeLanes(d);
    const chuTu = actor(4, t, 46, 0, 2, { open: 58, smile: 42, look: 45 });
    const teu = actor(0, t, 52 * easeIn(t, 0.8, 2.2), 4, 4, { open: 76, brow: 58, mouth: 24, look: 62, down: 52 });
    const na = actor(2, t, -20, 0, 0, { open: 60 * blink(t, 2.4), smile: 56, look: -25 });
    const tep = actor(3, t, -34, 0, 0, { open: 62, smile: 30, look: -35 });
    const kinh = actor(1, t, -42, 0, 0, { open: 64, smile: 22, look: -42 });

    drawActorAt(d, chuTu, 210, 960, 0.88);
    // Teu raises wristwatch hand (hold/open)
    d.tr(210, 1185, 0, () => {
      const jt = solve(teu);
      drawSide(d, teu, jt, { hideArms: [0] });
      const hw = grip([36, -162], { kind: "point", angle: -18, size: 0.92 });
      armTo(d, jt.a, hw, { elbow: [jt.a[0] + 18, jt.a[1] + 36] });
      hw.draw(d);
      d.box(22, -160, 16, 10, "#1e293b", 3, "#facc15", 1.5);
    }, 0.96);
    drawBasket(d, 272, 1145);
    drawActorAt(d, na, 210, 1410, 1.02);
    drawActorAt(d, tep, 540, 1020, 0.90);
    drawActorAt(d, kinh, 870, 1060, 0.90);
  },

  sh02_lane2_moves_ots(d, t, dur) {
    drawThreeLanes(d);
    const u = easeIn(t, 0.9, Math.min(dur - 0.3, 2.8));
    const tx = mix(210, 540, u);
    const ty = mix(1185, 1340, u);
    const teu = body(0, t * 0.25);
    if (u > 0.04 && u < 0.96) {
      applyV3Gait(teu, t * 8.5, "chay");
      faceSide(teu, 68, { feet: false });
    } else {
      faceSide(teu, u < 0.5 ? 48 : -18);
    }
    teu.f = { open: 74, smile: 38, look: 54 };
    const na = actor(2, t, 28, 0, 0, { open: 60, smile: 62, look: 42 });
    const tep = actor(3, t, -20, 0, 0, { open: 60, smile: 32, look: -20 });
    drawActorAt(d, tep, 540, mix(1040, 860, u), 0.88);
    drawActorAt(d, na, 210, 1365, 1.0);
    drawActorAt(d, teu, tx, ty, 0.98);
    drawBasket(d, tx + 62, ty - 38);
  },

  // Shot 3: First 3.39s show lane 1 zooming past lane 2; then directly cut to gold-standard shots[20] (Chú Tư coupon pinch)!
  sh03_lane2_stuck_ms(d, t, dur) {
    const sc = TIMINGS.scenes.find((s) => s.id === "sh03_lane2_stuck_ms");
    if (t >= 3.39) {
      shots[20](d, sc.start + t);
      return;
    }
    drawThreeLanes(d);
    const u = easeIn(t, 0.1, 3.2);
    const na = actor(2, t, 24, 0, 0, { open: 60, smile: 72, look: 30 });
    drawActorAt(d, na, 210, mix(1320, 1020, u), 0.95);
    const chuTu = actor(4, t, -42, 0, 0, { open: 58, brow: 38, smile: 12, look: -48, down: 72 });
    drawActorAt(d, chuTu, 540, 1030, 0.92);
    d.box(476, 875, 42, 26, "#facc15", 4, "#a16207", 3);
    d.box(558, 875, 42, 26, "#ff866a", 4, "#9a3412", 3);
    const teu = actor(0, t, -48, 4, -4, { open: 80, brow: 68, mouth: 30, look: -56 });
    drawActorAt(d, teu, 540, 1340, 1.0);
    drawBasket(d, 602, 1300);
  },

  sh04_lane3_switch_ms(d, t) {
    drawThreeLanes(d);
    const u = easeIn(t, 0.3, 1.6);
    const tx = mix(540, 870, u);
    const teu = body(0, t * 0.25);
    if (u > 0.04 && u < 0.96) {
      applyV3Gait(teu, t * 8.5, "chay");
      faceSide(teu, 68, { feet: false });
    } else {
      faceSide(teu, -24);
    }
    teu.f = { open: 82, brow: 74, mouth: 38, look: 45 };
    drawActorAt(d, teu, tx, 1340, 1.0);
    drawBasket(d, tx + 58, 1300);
    if (u > 0.72) {
      d.box(805, 705, 130, 82, "#fffbeb", 12, "#ef4444", 5);
      d.label("HẾT GIẤY!", 870, 746, 22, "#dc2626");
    }
    const na = actor(2, t, 28, 0, 0, { open: 60, smile: 62 });
    drawActorAt(d, na, 210, 980, 0.92);
  },

  sh05_teu_sweat_cu(d, t, dur) {
    const teu = actor(0, t, -18 + 36 * easeIn(t, 0.6, 2.2), 4, 4 * S(t * 9), {
      open: 86, brow: 74, mouth: 44, smile: -32, look: 10, down: 24,
    });
    const j = solve(teu);
    const hl = grip([-46, -248 + 8 * S(t * 10)], { kind: "open", angle: -42, size: 0.95 });
    const hr = grip([46, -248 - 8 * S(t * 10)], { kind: "open", angle: 222, flip: true, size: 0.95 });
    camera(d, { x: 0, y: -220, scale: 3.7 }, { x: 0, y: -225, scale: 4.15 }, easeIn(t, 0.2, dur - 0.2), () => {
      drawSide(d, teu, j, { hideArms: [0, 1] });
      armTo(d, j.a, hl, { elbow: [j.a[0] - 28, j.a[1] + 6] });
      hl.draw(d);
      armTo(d, j.b, hr, { elbow: [j.b[0] + 28, j.b[1] + 6] });
      hr.draw(d);
      d.oval(62, -268 + ((t * 48) % 34), 4.5, 7, "#38bdf8", "#0284c7", 1.2);
    });
  },

  sh06_three_lanes_prob(d) {
    const xs = [235, 540, 845];
    for (let i = 0; i < 3; i++) {
      const isMe = i === 0;
      d.box(xs[i] - 105, 760, 210, 340, isMe ? "rgba(34,197,94,0.28)" : "rgba(51,65,85,0.65)", 22, isMe ? "#22c55e" : "#94a3b8", 6);
      d.label(`HÀNG ${i + 1}`, xs[i], 835, 32, isMe ? "#86efac" : "#f1f5f9");
      d.label("1/3", xs[i], 965, 58, isMe ? "#fde047" : "#f8fafc");
    }
    drawPill(d, "3 HÀNG NGANG NHAU: CHỈ 1/3 NHANH NHẤT", 540, 420, "#1e3a8a", "#fef08a", "#38bdf8", 29);
  },

  sh07_two_thirds_faster(d) {
    const xs = [235, 540, 845];
    for (let i = 0; i < 3; i++) {
      const faster = i > 0;
      d.box(xs[i] - 105, 760, 210, 340, faster ? "rgba(239,68,68,0.28)" : "rgba(51,65,85,0.65)", 22, faster ? "#ef4444" : "#94a3b8", 6);
      d.label(faster ? "NHANH HƠN" : "HÀNG BẠN", xs[i], 835, 28, faster ? "#fca5a5" : "#f1f5f9");
      d.label("1/3", xs[i], 965, 56, faster ? "#fde047" : "#f8fafc");
    }
    d.line([435, 1135], [950, 1135], "#ef4444", 8);
    d.label("CỘNG LẠI = 2/3!", 692, 1190, 38, "#fde047");
    drawPill(d, "2/3 THỜI GIAN HÀNG BÊN CHẠY NHANH HƠN!", 540, 420, "#7f1d1d", "#fef08a", "#ef4444", 30);
  },

  sh08_brain_bias_cu(d, t, dur) {
    const teu = actor(0, t, 58 + 20 * easeIn(t, 0.8, 2.2), 4, 2, {
      open: 78, brow: 56, look: 82, mouth: 22, smile: -12,
    });
    camera(d, { x: 24, y: -222, scale: 3.7 }, { x: 38, y: -226, scale: 4.1 }, easeIn(t, 0.2, dur - 0.2), () => {
      drawSide(d, teu);
      d.line([58, -222], [116, -222], "#ef4444", 4);
      d.poly([[122, -222], [108, -230], [108, -214]], "#ef4444");
    });
  },

  sh09_switch_cost_top(d, t) {
    drawThreeLanes(d);
    d.g.save();
    d.g.setLineDash([16, 12]);
    d.path([[210, 1140], [540, 1340], [870, 1390]], "#ef4444", 10);
    d.g.restore();
    const teu = actor(0, t, -42, 4, 0, { open: 74, brow: 64, mouth: 28, look: -48 });
    drawActorAt(d, teu, 870, 1410, 1.0);
    drawBasket(d, 928, 1370);
  },

  sh10_na_pays_ms(d, t) {
    drawThreeLanes(d);
    const na = actor(2, t, 48, 4, 0, { open: 58, smile: 92, arch: 48, look: 52, down: 48 });
    d.tr(210, 995, 0, () => {
      const jn = solve(na);
      drawSide(d, na, jn, { hideArms: [0] });
      const hp = grip([54, -172], { kind: "pinch", angle: -16, size: 0.92, close: 1 });
      armTo(d, jn.a, hp, { elbow: [jn.a[0] + 18, jn.a[1] + 24] });
      hp.draw(d);
    }, 0.96);
    d.box(156, 565, 108, 48, "#22c55e", 10, "#14532d", 4);
    d.label("XONG!", 210, 589, 24, "#ffffff");
  },

  sh11_teu_giant_cart_ms(d, t) {
    drawThreeLanes(d);
    drawGiantCart(d, 540, 1110);
    const teu = actor(0, t, 28 * S(t * 2), 0, -4, { open: 94, brow: 42, mouth: 54, look: 0, down: 0 });
    drawActorAt(d, teu, 540, 1425, 1.02);
    drawBasket(d, 602, 1385);
  },

  sh12_na_waves_exit(d, t) {
    const na = actor(2, t, 12, 0, 2, { open: 54, smile: 94, arch: 58, teeth: 45, look: 0 });
    const jn = solve(na);
    const hw = grip([64, -226 + 12 * S(t * 8)], { kind: "open", angle: -24 + 12 * S(t * 8), size: 0.96 });
    const hb = grip([-56, -138], { kind: "hold", angle: 90, size: 0.92, close: 1 });
    camera(d, { x: 0, y: -195, scale: 3.15 }, { x: 0, y: -200, scale: 3.4 }, easeIn(t, 0.2, 2.5), () => {
      drawSide(d, na, jn, { hideArms: [0, 1] });
      hb.back(d);
      d.box(-78, -138, 44, 52, "#0d9488", 6, "#115e59", 2.4);
      d.box(-68, -148, 24, 12, "rgba(0,0,0,0)", 5, "#115e59", 2.4);
      armTo(d, jn.b, hb, { elbow: [jn.b[0] - 12, jn.b[1] + 42] });
      hb.front(d);
      armTo(d, jn.a, hw, { elbow: [jn.a[0] + 18, jn.a[1] + 16] });
      hw.draw(d);
    });
  },

  sh13_teu_sigh_end(d, t) {
    drawThreeLanes(d);
    drawGiantCart(d, 540, 1085);
    const teu = actor(0, t, -22, 10, 4, { open: 34, brow: 48, mouth: 18, smile: -34, look: -25 });
    drawActorAt(d, teu, 540, 1420, 1.08);
    drawBasket(d, 608, 1380);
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

for (const sc of TIMINGS.scenes) {
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP20-V2 CLIPS DONE!");
