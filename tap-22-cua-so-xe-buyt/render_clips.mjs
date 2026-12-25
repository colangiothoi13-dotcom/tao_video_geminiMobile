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

function drawHandstraps(D) {
  // Motionless bus handstraps hanging vertically from overhead rail (y=290)
  for (const x of [240, 540, 840]) {
    D.line([x, 286], [x, 385], "#334155", 8);
    D.oval(x, 412, 26, 26, "rgba(0,0,0,0)", "#facc15", 8);
  }
}

function drawRedBusOutside(D, offsetX) {
  // Clipped strictly inside the bus window (left:88, top:398, w:904, h:604)
  const { g } = D;
  g.save();
  g.beginPath();
  g.rect(88, 398, 904, 604);
  g.clip();
  // Static sidewalk & green tree behind the red bus
  D.box(88, 860, 904, 142, "#94a3b8", 0);
  D.box(740, 620, 26, 240, "#78350f", 4);
  D.oval(753, 580, 95, 95, "#22c55e", "#15803d", 5);
  // Red traffic light pole standing completely still!
  D.box(240, 480, 18, 380, "#334155", 4);
  D.box(212, 470, 74, 130, "#0f172a", 12, "#475569", 4);
  D.oval(249, 505, 18, 18, "#ef4444");
  D.oval(249, 558, 18, 18, "#334155");

  // Large red bus moving steadily to the RIGHT (+offsetX) outside window
  const bx = 110 + offsetX;
  D.box(bx, 430, 960, 520, "#dc2626", 24, "#7f1d1d", 8);
  D.box(bx + 15, 760, 930, 44, "#facc15", 8);
  for (let i = 0; i < 4; i++) {
    D.box(bx + 55 + i * 225, 495, 180, 210, "#bae6fd", 14, "#1e293b", 6);
  }
  g.restore();
}

function drawBusSeat(D, cx, cy) {
  D.box(cx - 110, cy - 190, 220, 210, "#0284c7", 24, "#0369a1", 7);
  D.box(cx - 125, cy - 25, 250, 58, "#0369a1", 16, "#0c4a6e", 6);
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
  sh01_teu_panic_bus_hook(D, t) {
    drawRedBusOutside(D, t * 145);
    drawHandstraps(D);
    drawBusSeat(D, 360, 1290);
    drawBusSeat(D, 720, 1290);
    const teu = body(0, t);
    const sh = S(t * 28) * 5;
    teu.A = [-78 + sh, -135]; teu.B = [78 - sh, -135];
    teu.f = { open: 96, brow: 85, mouth: 66 };
    const kinh = body(1, t);
    kinh.f = { open: 68, brow: 30, look: -35 };
    drawActor(D, teu, 360 + sh, 1340, 1.24, false, false);
    drawActor(D, kinh, 720, 1340, 1.24, true, false);
  },

  sh02_chutu_calm_water(D, t) {
    drawRedBusOutside(D, 180 + t * 120);
    drawHandstraps(D);
    drawBusSeat(D, 540, 1290);
    // Chu Tu calmly sipping water bottle while handstraps hang 100% motionless!
    const chuTu = body(4, t);
    chuTu.B = [48, -195];
    chuTu.f = { open: 35, smile: 78, arch: 45 };
    drawActor(D, chuTu, 540, 1345, 1.35, false, false);
    D.box(588, 1085, 34, 62, "#38bdf8", 8, "#0369a1", 4);
  },

  sh03_window_red_bus_pov(D, t) {
    // POV right at the window: huge red bus sliding steadily rightward filling the entire glass!
    drawRedBusOutside(D, -120 + t * 175);
    drawHandstraps(D);
  },

  sh04_kinh_points_tree(D, t) {
    drawRedBusOutside(D, 540 + t * 140);
    drawHandstraps(D);
    drawBusSeat(D, 360, 1290);
    drawBusSeat(D, 720, 1290);
    const teu = body(0, t);
    teu.f = { open: 84, brow: 55, look: -25, mouth: 28 };
    const kinh = body(1, t);
    kinh.B = [92, -215];
    kinh.f = { open: 62, smile: 72, look: -35 };
    drawActor(D, teu, 360, 1340, 1.24, false, false);
    drawActor(D, kinh, 720, 1340, 1.24, true, false);
  },

  sh05_static_landmarks_ws(D, t) {
    // Exterior street view: traffic light on RED, white stop line, green tree — 100% motionless!
    D.box(195, 580, 32, 540, "#334155", 6);
    D.box(150, 540, 120, 220, "#0f172a", 18, "#475569", 6);
    D.oval(210, 600, 32, 32, "#ef4444");
    D.oval(210, 695, 32, 32, "#334155");
    // Green street tree
    D.box(780, 740, 42, 380, "#78350f", 6);
    D.oval(801, 675, 145, 145, "#22c55e", "#15803d", 7);
    // White stop line on road
    D.box(140, 1290, 800, 32, "#f8fafc", 8, "#cbd5e1", 4);
    D.label("VẠCH DỪNG: ĐỨNG IM!", 540, 1215, 36, "#fef08a");
  },

  sh06_vection_illusion_ecu(D, t) {
    // Top-down schematic: our teal bus STOPPED (0 km/h) while red bus next to it moves UP (+speed)
    D.box(260, 760, 175, 420, "#0d9488", 24, "#5eead4", 7);
    D.label("XE MÌNH", 347, 945, 28, "#ffffff");
    D.label("0 km/h", 347, 995, 30, "#fef08a");

    const ry = mix(860, 610, (t * 0.45) % 1);
    D.box(645, ry, 175, 420, "#dc2626", 24, "#fca5a5", 7);
    D.label("XE BÊN", 732, ry + 185, 28, "#ffffff");
    D.line([732, ry - 18], [732, ry - 98], "#22c55e", 14);
    D.path([[706, ry - 68], [732, ry - 106], [758, ry - 68]], "#22c55e", 12);
    drawPill(D, "ẢO GIÁC TỰ CHUYỂN ĐỘNG (VECTION)", 540, 420, "#1e3a8a", "#fef08a", "#38bdf8", 30);
  },

  sh07_brain_flip_ecu(D, t) {
    // Visual brain flip: red bus moves forward -> brain draws false backward arrow on our bus!
    D.box(260, 760, 175, 420, "#0d9488", 24, "#5eead4", 7);
    D.label("XE MÌNH", 347, 965, 28, "#ffffff");
    // False backward dashed red arrow
    D.g.save();
    D.g.setLineDash([14, 10]);
    D.line([347, 1195], [347, 1320], "#ef4444", 14);
    D.g.restore();
    D.path([[322, 1290], [347, 1328], [372, 1290]], "#ef4444", 12);
    D.label("TƯỞNG LÙI!", 347, 1385, 30, "#fca5a5");

    D.box(645, 680, 175, 420, "#dc2626", 24, "#fca5a5", 7);
    D.label("XE ĐỎ", 732, 885, 28, "#ffffff");
    D.label("TIẾN LÊN", 732, 935, 26, "#fde047");
    drawPill(D, "NÃO SUY NGƯỢC CHIỀU CHUYỂN ĐỘNG!", 540, 420, "#7f1d1d", "#fef08a", "#ef4444", 31);
  },

  sh08_ear_vs_eye_cu(D, t) {
    // Split balance: EYE (sees motion) vs INNER EAR (feels 0 acceleration)
    D.box(125, 740, 365, 360, "rgba(239,68,68,0.18)", 26, "#ef4444", 6);
    D.label("ĐÔI MẮT", 307, 840, 36, "#fca5a5");
    D.label("THẤY TRÔI!", 307, 960, 40, "#fef08a");

    D.box(590, 740, 365, 360, "rgba(34,197,94,0.18)", 26, "#22c55e", 6);
    D.label("TAI TRONG", 772, 840, 36, "#86efac");
    D.label("ĐỨNG YÊN!", 772, 960, 40, "#fef08a");
    drawPill(D, "NÃO TẠM TIN ĐÔI MẮT TRƯỚC!", 540, 420, "#1e3a8a", "#fef08a", "#38bdf8", 32);
  },

  sh09_red_bus_leaves(D, t, dur) {
    // Red bus exits completely to the right revealing static sidewalk, tree, and red light!
    drawRedBusOutside(D, mix(320, 1150, ease(Math.min(1, t / Math.max(2.0, dur * 0.75)))));
    drawHandstraps(D);
    drawBusSeat(D, 540, 1290);
    const teu = body(0, t);
    teu.f = { open: 72, brow: 24, mouth: 18 };
    drawActor(D, teu, 540, 1340, 1.28, false, false);
  },

  sh10_teu_stretch_cover(D, t) {
    // Teu blushing, calmly letting go of seat and pretending to stretch both arms upward!
    drawRedBusOutside(D, 1200);
    drawHandstraps(D);
    drawBusSeat(D, 540, 1290);
    const u = smooth(t, 0.5, 1.8);
    const teu = body(0, t);
    teu.A = [-72, mix(-135, -245, u)];
    teu.B = [72, mix(-135, -245, u)];
    teu.f = { open: 42, smile: 78, arch: 40, teeth: 40 };
    drawActor(D, teu, 540, 1345, 1.38, false, false);
    D.oval(475, 1080, 18, 10, "rgba(239,68,68,0.36)");
    D.oval(605, 1080, 18, 10, "rgba(239,68,68,0.36)");
  },

  sh11_bus_laugh_end(D, t) {
    drawRedBusOutside(D, 1200);
    drawHandstraps(D);
    drawBusSeat(D, 250, 1290);
    drawBusSeat(D, 540, 1290);
    drawBusSeat(D, 830, 1290);
    const chuTu = body(4, t);
    chuTu.y = -105 + S(t * 14) * 5;
    chuTu.f = { open: 28, smile: 96, arch: 65, teeth: 55 };
    const teu = body(0, t);
    teu.A = [-65, -235]; teu.B = [65, -235];
    teu.f = { open: 45, smile: 72, arch: 40 };
    const kinh = body(1, t);
    kinh.f = { open: 38, smile: 92, arch: 54, teeth: 45 };
    drawActor(D, chuTu, 250, 1345, 1.15, false, false);
    drawActor(D, teu, 540, 1345, 1.18, false, false);
    drawActor(D, kinh, 830, 1345, 1.15, true, false);
  },
};

const filter = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (filter.length && !filter.includes(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP22 CLIPS DONE!");
