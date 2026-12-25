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

function drawThreeLanes(D) {
  // 3 color-coded checkout conveyor lanes (1: teal, 2: amber, 3: rose) seen from high angled view
  const lanes = [
    { x: 210, num: "1", col: "#0d9488", light: "#ccfbf1" },
    { x: 540, num: "2", col: "#d97706", light: "#fef3c7" },
    { x: 870, num: "3", col: "#e11d48", light: "#ffe4e6" },
  ];
  for (const ln of lanes) {
    // Lane guide carpet
    D.box(ln.x - 115, 650, 230, 820, ln.light, 20, ln.col, 5);
    // Checkout counter top
    D.box(ln.x - 102, 540, 204, 128, "#334155", 16, "#0f172a", 6);
    D.box(ln.x - 42, 465, 84, 62, ln.col, 14, "#0f172a", 5);
    D.label(ln.num, ln.x, 496, 38, "#ffffff");
  }
}

function drawBasket(D, cx, cy, col = "#ef4444") {
  D.box(cx - 32, cy - 22, 64, 42, col, 8, "#7f1d1d", 4);
  D.line([cx - 24, cy - 22], [cx + 24, cy - 22], "#fef08a", 5);
}

function drawGiantCart(D, cx, cy) {
  // Mountain of grocery boxes overflowing a shopping cart
  D.box(cx - 88, cy - 110, 176, 120, "#cbd5e1", 12, "#334155", 6);
  D.box(cx - 72, cy - 165, 68, 62, "#f97316", 8, "#9a3412", 4);
  D.box(cx + 2, cy - 178, 72, 74, "#22c55e", 8, "#14532d", 4);
  D.box(cx - 38, cy - 225, 84, 58, "#38bdf8", 8, "#0369a1", 4);
  D.oval(cx - 56, cy + 26, 22, 22, "#1e293b");
  D.oval(cx + 56, cy + 26, 22, 22, "#1e293b");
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
  sh01_beep_watch_hook(D, t) {
    drawThreeLanes(D);
    // Teu in Lane 1 glancing impatiently at wristwatch; Na calm right behind him
    const teu = body(0, t);
    teu.A = [-42, -165]; teu.B = [68, -110];
    teu.f = { open: 72, brow: 65, mouth: 24, look: 35 };
    const na = body(2, t);
    na.f = { open: 58, smile: 55 };
    const chuTu = body(4, t);
    chuTu.f = { open: 55, smile: 45 };
    drawActor(D, chuTu, 210, 960, 0.88, false, true);
    drawActor(D, teu, 210, 1185, 0.96, false, true);
    drawBasket(D, 268, 1145);
    drawActor(D, na, 210, 1410, 1.02, false, true);
    // Other lanes customers
    const tep = body(3, t);
    drawActor(D, tep, 540, 1020, 0.90, false, true);
    const kinh = body(1, t);
    drawActor(D, kinh, 870, 1060, 0.90, false, true);
  },

  sh02_lane2_moves_ots(D, t, dur) {
    drawThreeLanes(D);
    const u = smooth(t, 0.9, Math.min(dur - 0.3, 2.8));
    const tx = mix(210, 540, u);
    const ty = mix(1185, 1340, u);
    const teu = body(0, t);
    if (u > 0.05 && u < 0.95) applyV3Gait(teu, t * 8.5, "chay");
    teu.f = { open: 72, smile: 40, look: 45 };
    const na = body(2, t);
    na.f = { open: 58, smile: 60 };
    // Lane 2 front shopper moves forward
    const tep = body(3, t);
    drawActor(D, tep, 540, mix(1040, 860, u), 0.88, false, true);
    drawActor(D, na, 210, 1365, 1.0, false, true);
    drawActor(D, teu, tx, ty, 0.98, false, true);
    drawBasket(D, tx + 62, ty - 38);
  },

  sh03_lane2_stuck_ms(D, t, dur) {
    drawThreeLanes(D);
    // Lane 1 zips forward; Lane 2 stuck behind Chu Tu holding a pile of yellow coupons!
    const u = ease(Math.min(1, t / Math.max(2.0, dur * 0.85)));
    const na = body(2, t);
    na.f = { open: 58, smile: 70 };
    drawActor(D, na, 210, mix(1320, 1050, u), 0.95, false, true);
    const chuTu = body(4, t);
    chuTu.A = [-65, -165]; chuTu.B = [65, -165];
    chuTu.f = { open: 52, brow: 40 };
    drawActor(D, chuTu, 540, 1030, 0.92, false, true);
    // Yellow coupons fanned out in Chu Tu's hands
    D.box(482, 875, 42, 26, "#facc15", 4, "#a16207", 3);
    D.box(556, 875, 42, 26, "#facc15", 4, "#a16207", 3);
    const teu = body(0, t);
    teu.f = { open: 78, brow: 74, mouth: 32, look: -35 };
    drawActor(D, teu, 540, 1340, 1.0, false, true);
    drawBasket(D, 602, 1300);
  },

  sh04_lane3_switch_ms(D, t, dur) {
    drawThreeLanes(D);
    const u = smooth(t, 0.3, 1.6);
    const tx = mix(540, 870, u);
    const teu = body(0, t);
    if (u > 0.05 && u < 0.95) applyV3Gait(teu, t * 8.5, "chay");
    teu.f = { open: 82, brow: 78, mouth: 38 };
    drawActor(D, teu, tx, 1340, 1.0, false, true);
    drawBasket(D, tx + 58, 1300);
    // Lane 3 paper roll out icon floating above counter 3
    if (u > 0.75) {
      D.box(805, 705, 130, 82, "#fffbeb", 12, "#ef4444", 5);
      D.label("HẾT GIẤY!", 870, 746, 22, "#dc2626");
    }
    const na = body(2, t);
    drawActor(D, na, 210, 980, 0.92, false, true);
  },

  sh05_teu_sweat_cu(D, t) {
    const teu = body(0, t);
    teu.A = [-68, -225 + S(t * 10) * 10];
    teu.B = [68, -225 - S(t * 10) * 10];
    teu.f = { open: 86, brow: 84, mouth: 44 };
    drawActor(D, teu, 540, 1500, 1.92, false, false);
    D.oval(675, 935 + ((t * 110) % 60), 10, 16, "#38bdf8", "#0284c7", 3);
  },

  sh06_three_lanes_prob(D, t) {
    // 3 equal bars showing 1/3 chance each lane is fastest
    const xs = [235, 540, 845];
    for (let i = 0; i < 3; i++) {
      const isMe = i === 0;
      D.box(xs[i] - 105, 760, 210, 340, isMe ? "rgba(34,197,94,0.28)" : "rgba(51,65,85,0.65)", 22, isMe ? "#22c55e" : "#94a3b8", 6);
      D.label(`HÀNG ${i + 1}`, xs[i], 835, 32, isMe ? "#86efac" : "#f1f5f9");
      D.label("1/3", xs[i], 965, 58, isMe ? "#fde047" : "#f8fafc");
    }
    drawPill(D, "3 HÀNG NGANG NHAU: CHỈ 1/3 NHANH NHẤT", 540, 420, "#1e3a8a", "#fef08a", "#38bdf8", 29);
  },

  sh07_two_thirds_faster(D, t) {
    // Highlight 2 of 3 lanes (1/3 + 1/3 = 2/3) being faster than yours!
    const xs = [235, 540, 845];
    for (let i = 0; i < 3; i++) {
      const faster = i > 0;
      D.box(xs[i] - 105, 760, 210, 340, faster ? "rgba(239,68,68,0.28)" : "rgba(51,65,85,0.65)", 22, faster ? "#ef4444" : "#94a3b8", 6);
      D.label(faster ? "NHANH HƠN" : "HÀNG BẠN", xs[i], 835, 28, faster ? "#fca5a5" : "#f1f5f9");
      D.label("1/3", xs[i], 965, 56, faster ? "#fde047" : "#f8fafc");
    }
    // Grouping bracket under lanes 2 & 3 showing combined 2/3
    D.line([435, 1135], [950, 1135], "#ef4444", 8);
    D.label("CỘNG LẠI = 2/3!", 692, 1190, 38, "#fde047");
    drawPill(D, "2/3 THỜI GIAN HÀNG BÊN CHẠY NHANH HƠN!", 540, 420, "#7f1d1d", "#fef08a", "#ef4444", 30);
  },

  sh08_brain_bias_cu(D, t) {
    // Teu glancing sharply sideways toward neighboring lane
    const teu = body(0, t);
    teu.f = { open: 76, brow: 58, look: 75, mouth: 22 };
    drawActor(D, teu, 460, 1500, 1.92, false, false);
    // Dashed sightline arrows pointing right
    D.line([635, 1020], [890, 1020], "#ef4444", 10);
    D.path([[858, 995], [896, 1020], [858, 1045]], "#ef4444", 10);
  },

  sh09_switch_cost_top(D, t) {
    drawThreeLanes(D);
    // Zigzag red dashed path pushing Teu back to the tail of each new lane
    D.g.save();
    D.g.setLineDash([16, 12]);
    D.path([[210, 1140], [540, 1340], [870, 1390]], "#ef4444", 10);
    D.g.restore();
    const teu = body(0, t);
    teu.f = { open: 74, brow: 68, mouth: 28 };
    drawActor(D, teu, 870, 1410, 1.0, false, true);
    drawBasket(D, 928, 1370);
  },

  sh10_na_pays_ms(D, t) {
    drawThreeLanes(D);
    // Na smoothly reaching counter 1 and paying!
    const na = body(2, t);
    na.B = [62, -165];
    na.f = { open: 52, smile: 90, arch: 48 };
    drawActor(D, na, 210, 995, 0.96, false, true);
    D.box(156, 565, 108, 48, "#22c55e", 10, "#14532d", 4);
    D.label("XONG!", 210, 589, 24, "#ffffff");
  },

  sh11_teu_giant_cart_ms(D, t) {
    drawThreeLanes(D);
    // Teu jumps a 3rd time straight behind a towering mountain cart!
    drawGiantCart(D, 540, 1110);
    const teu = body(0, t);
    teu.f = { open: 92, brow: 40, mouth: 52 };
    drawActor(D, teu, 540, 1425, 1.02, false, true);
    drawBasket(D, 602, 1385);
  },

  sh12_na_waves_exit(D, t) {
    // Na happily holding two full shopping bags waving goodbye at exit
    const na = body(2, t);
    na.A = [-72, -135];
    na.B = [88, -225 + S(t * 8) * 18];
    na.f = { open: 45, smile: 94, arch: 58, teeth: 45 };
    drawActor(D, na, 540, 1420, 1.48, false, true);
    // Shopping bag in left hand
    D.box(385, 1215, 74, 88, "#0d9488", 10, "#115e59", 5);
    D.box(402, 1195, 40, 24, "rgba(0,0,0,0)", 8, "#115e59", 5);
  },

  sh13_teu_sigh_end(D, t) {
    drawThreeLanes(D);
    drawGiantCart(D, 540, 1085);
    const teu = body(0, t);
    teu.lean = 10;
    teu.A = [-48, -110]; teu.B = [48, -110];
    teu.f = { open: 32, brow: 48, mouth: 18, skew: -25 };
    drawActor(D, teu, 540, 1420, 1.08, false, true);
    drawBasket(D, 608, 1380);
  },
};

const filter = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (filter.length && !filter.includes(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP20 CLIPS DONE!");
