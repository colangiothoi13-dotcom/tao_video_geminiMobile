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
  p.lean = kind === "rut" ? 16 : 4;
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

function drawVerticalRain(D, t, minX = 40, maxX = 1040, minY = 230, maxY = 1360, count = 24) {
  // Uniform VERTICAL rain matching Jacques Treiner model!
  for (let i = 0; i < count; i++) {
    const rx = minX + ((i * 97) % (maxX - minX));
    const ry = minY + (((i * 173) + t * 520) % (maxY - minY));
    D.line([rx, ry], [rx, ry + 32], "rgba(125,211,252,0.58)", 4);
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
  sh01_tep_enters_awning_hook(D, t) {
    // Tep dashes under warm awning panting; Co Sau hands blue towel; NO premature spoiler labels!
    const u = ease(Math.min(1, t / 1.4));
    const tep = body(3, t);
    if (u < 0.96) applyV3Gait(tep, t * 11, "rut");
    else { tep.B = [62, -175]; }
    tep.f = { open: 72, brow: 58, mouth: 38 };
    const coSau = body(5, t);
    coSau.A = [-84, -155];
    coSau.f = { open: 58, smile: 76 };
    drawActor(D, tep, mix(140, 385, u), 1385, 1.24, false, true);
    drawActor(D, coSau, 765, 1385, 1.24, true, true);
    // Towel handed from Co Sau toward Tep
    D.box(555, 1185, 78, 46, "#38bdf8", 10, "#0284c7", 4);
  },

  sh02_na_arrives_dripping(D, t) {
    // Na arrives calmly under awning, visibly dripping blue drops into a puddle on floor (NO text label spoiling!)
    const na = body(2, t);
    na.f = { open: 64, brow: 42, mouth: 22 };
    const tep = body(3, t);
    tep.f = { open: 74, look: -35 };
    drawActor(D, na, 380, 1385, 1.24, false, true);
    drawActor(D, tep, 735, 1385, 1.22, true, true);
    // Dripping water drops from Na's hem + expanding puddle
    D.oval(380, 1396, 86, 18, "rgba(56,189,248,0.42)", "#38bdf8", 4);
    for (let i = 0; i < 3; i++) {
      const dy = 1230 + ((t * 180 + i * 52) % 155);
      D.oval(355 + i * 25, dy, 6, 10, "#38bdf8");
    }
  },

  sh03_na_half_right_cu(D, t) {
    const na = body(2, t);
    na.A = [-62, -135]; na.B = [62, -135];
    na.f = { open: 68, brow: 40, smile: 45, skew: 22 };
    drawActor(D, na, 540, 1515, 1.98, false, false);
  },

  sh04_one_second_compare(D, t) {
    // 1-SECOND COMPARISON: vertical uniform rain; Tep's chest cloth sweeps 3x farther in 1s -> catches MORE drops in that 1s!
    const u = Math.min(1, t / 2.4);
    // Top track: Tep (running) sweeping far right in 1s
    D.label("TRONG 1 GIÂY (MƯA RƠI THẲNG)", 540, 460, 32, "#bae6fd");
    D.label("TÉP (CHẠY)", 165, 690, 26, "#fde047");
    const tx = mix(295, 865, u);
    D.box(295, 640, tx - 295, 100, "rgba(250,204,21,0.18)", 10, "#facc15", 4);
    D.box(tx, 640, 24, 100, "#facc15", 6, "#a16207", 4);
    for (let i = 0; i < 7; i++) {
      const dx = 325 + i * 76;
      if (dx < tx) D.oval(dx, 690, 9, 14, "#38bdf8");
    }

    // Bottom track: Na (walking) sweeping shorter distance in 1s
    D.label("NA (ĐI BỘ)", 165, 960, 26, "#f472b6");
    const nx = mix(295, 485, u);
    D.box(295, 910, nx - 295, 100, "rgba(244,114,182,0.18)", 10, "#f472b6", 4);
    D.box(nx, 910, 24, 100, "#f472b6", 6, "#9d174d", 4);
    for (let i = 0; i < 2; i++) {
      const dx = 340 + i * 76;
      if (dx < nx) D.oval(dx, 960, 9, 14, "#38bdf8");
    }
    drawPill(D, "1 GIÂY: TÉP HỨNG NHIỀU GIỌT HƠN!", 540, 350, "#1e3a8a", "#fef08a", "#38bdf8", 32);
  },

  sh05_lamp_to_awning_path(D, t, dur) {
    // Same streetlamp (left x=150) to awning (right x=880): Tep already reaches shelter while Na is still walking in vertical rain!
    drawVerticalRain(D, t, 140, 820, 240, 1320, 22);
    // Streetlamp left
    D.box(138, 520, 24, 800, "#475569", 6);
    D.oval(150, 510, 44, 24, "#fef08a");
    D.label("CỘT ĐÈN", 150, 445, 26, "#fef08a");
    // Awning shelter right
    D.box(805, 520, 250, 62, "#b45309", 10, "#78350f", 5);
    D.label("MÁI HIÊN", 930, 465, 26, "#fde68a");

    const u = ease(Math.min(1, t / Math.max(2.2, dur * 0.85)));
    const tepX = mix(200, 905, Math.min(1, u * 1.9));
    const naX = mix(200, 560, u);
    const tep = body(3, t);
    if (u * 1.9 < 0.98) applyV3Gait(tep, t * 11, "rut");
    const na = body(2, t);
    applyV3Gait(na, t * 5.2, "di");
    drawActor(D, tep, tepX, 1370, 1.05, false, true);
    drawActor(D, na, naX, 1370, 1.05, false, true);
  },

  sh06_chest_cloth_total(D, t) {
    // Full path from lamp to awning: two EQUAL chest cloth squares sweep the exact same total rain volume!
    const u = Math.min(1, t / 2.2);
    D.label("CẢ QUÃNG ĐƯỜNG (CỘT ĐÈN - MÁI HIÊN)", 540, 460, 28, "#bae6fd");
    // Tep full bar
    D.label("TÉP", 150, 690, 28, "#fde047");
    const tx = mix(250, 880, Math.min(1, u * 1.8));
    D.box(250, 640, tx - 250, 100, "rgba(250,204,21,0.20)", 10, "#facc15", 5);
    D.box(tx, 640, 24, 100, "#facc15", 6, "#a16207", 4);
    // Na full bar catching up to same total!
    D.label("NA", 150, 960, 28, "#f472b6");
    const nx = mix(250, 880, u);
    D.box(250, 910, nx - 250, 100, "rgba(244,114,182,0.20)", 10, "#f472b6", 5);
    D.box(nx, 910, 24, 100, "#f472b6", 6, "#9d174d", 4);
    drawPill(D, "TRƯỚC NGỰC CẢ ĐƯỜNG: GẦN NHƯ NHAU!", 540, 350, "#065f46", "#fef08a", "#34d399", 30);
  },

  sh07_shoulder_rain_seconds(D, t) {
    // Top-down shoulder rain counter: Tep is under awning (STOPS at 3s), Na keeps catching vertical drops every second!
    D.box(95, 560, 415, 590, "rgba(34,197,94,0.14)", 26, "#22c55e", 6);
    D.label("VAI TÉP: ĐÃ VÀO HIÊN", 302, 635, 26, "#86efac");
    D.oval(302, 995, 68, 68, "#facc15", "#0f172a", 6);
    D.label("NGỪNG MƯA!", 302, 815, 30, "#86efac");

    D.box(570, 560, 415, 590, "rgba(239,68,68,0.14)", 26, "#ef4444", 6);
    D.label("VAI NA: VẪN DƯỚI MƯA", 777, 635, 26, "#fca5a5");
    D.oval(777, 995, 68, 68, "#f472b6", "#0f172a", 6);
    for (let i = 0; i < 6; i++) {
      const dy = 690 + ((t * 320 + i * 62) % 280);
      D.line([650 + i * 50, dy], [650 + i * 50, dy + 34], "#38bdf8", 7);
    }
    drawPill(D, "TRÊN VAI NA: RƠI THÊM TỪNG GIÂY!", 540, 350, "#7f1d1d", "#fef08a", "#ef4444", 32);
  },

  sh08_tep_one_wipe_ms(D, t) {
    // Tep casually wipes face ONCE with blue towel and grins
    const tep = body(3, t);
    tep.B = [36 + S(t * 9) * 14, -225];
    tep.f = { open: 35, smile: 94, arch: 58, teeth: 45 };
    drawActor(D, tep, 540, 1405, 1.44, false, true);
    D.box(565 + S(t * 9) * 14, 1085, 76, 46, "#38bdf8", 10, "#0284c7", 4);
  },

  sh09_na_wrings_towel_end(D, t) {
    // Na wringing her yellow towel for the 2nd time with streams of water pouring into a puddle while Tep & Co Sau chuckle!
    const sh = S(t * 16) * 8;
    const na = body(2, t);
    na.A = [-46 + sh, -155]; na.B = [46 - sh, -155];
    na.f = { open: 32, smile: 72, brow: 38, skew: -24 };
    const tep = body(3, t);
    tep.f = { open: 35, smile: 92, arch: 55, teeth: 45 };
    const coSau = body(5, t);
    coSau.f = { open: 40, smile: 88, arch: 48 };
    drawActor(D, tep, 235, 1385, 1.18, false, true);
    drawActor(D, coSau, 515, 1375, 1.18, false, true);
    drawActor(D, na, 805, 1385, 1.24, true, true);
    // Twisted yellow towel in Na's hands pouring water drops into puddle!
    D.box(755, 1185, 100, 36, "#facc15", 14, "#a16207", 5);
    D.oval(805, 1396, 92, 18, "rgba(56,189,248,0.48)", "#38bdf8", 4);
    for (let i = 0; i < 4; i++) {
      const dy = 1225 + ((t * 240 + i * 44) % 165);
      D.oval(782 + i * 16, dy, 6, 12, "#38bdf8");
    }
  },
};

const filter = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (filter.length && !filter.includes(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP13-V2 CLIPS DONE!");
