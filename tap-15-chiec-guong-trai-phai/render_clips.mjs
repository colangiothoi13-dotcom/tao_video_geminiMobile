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

function drawPill(D, text, cx, cy, bg, fg, border, fontSize = 36) {
  const { g } = D;
  g.save();
  g.font = `900 ${fontSize}px "Be Vietnam Pro", "Segoe UI", sans-serif`;
  const tw = g.measureText(text).width;
  const pw = tw + 56;
  const ph = fontSize + 34;
  D.box(cx - pw / 2, cy - ph / 2, pw, ph, bg, ph / 2, border, 5);
  g.fillStyle = fg;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, cx, cy + 1);
  g.restore();
}

function drawArchedMirror(D, x = 760, y = 920, w = 360, h = 760, drawReflectionFn = null) {
  const { g, box, line } = D;
  const left = x - w / 2;
  const top = y - h / 2;
  const r = w / 2;

  // Stand legs under mirror
  box(left - 18, top + h - 40, 22, 95, "#92400e", 8, "#451a03", 5);
  box(left + w - 4, top + h - 40, 22, 95, "#92400e", 8, "#451a03", 5);

  // Outer brass arch frame
  g.save();
  g.beginPath();
  g.arc(x, top + r, r + 16, Math.PI, 0, false);
  g.lineTo(left + w + 16, top + h + 14);
  g.lineTo(left - 16, top + h + 14);
  g.closePath();
  g.fillStyle = "#d97706";
  g.fill();
  g.lineWidth = 8;
  g.strokeStyle = "#78350f";
  g.stroke();

  // Inner glass clip path
  g.beginPath();
  g.arc(x, top + r, r, Math.PI, 0, false);
  g.lineTo(left + w, top + h);
  g.lineTo(left, top + h);
  g.closePath();
  g.save();
  g.clip();

  // Mirror sky-blue/silver gradient
  const grad = g.createLinearGradient(left, top, left + w, top + h);
  grad.addColorStop(0, "#e0f2fe");
  grad.addColorStop(0.5, "#f0f9ff");
  grad.addColorStop(1, "#bae6fd");
  g.fillStyle = grad;
  g.fillRect(left - 10, top - 10, w + 20, h + 20);

  // Subtle reflected reflection content
  if (drawReflectionFn) {
    g.save();
    g.globalAlpha = 0.88;
    drawReflectionFn();
    g.restore();
  }

  // Diagonal glass shine streaks
  line([left + 30, top + 120], [left + 140, top + 30], "rgba(255,255,255,0.65)", 14);
  line([left + 60, top + 170], [left + 190, top + 55], "rgba(255,255,255,0.35)", 8);
  line([left + w - 120, top + h - 120], [left + w - 20, top + h - 220], "rgba(255,255,255,0.4)", 10);
  g.restore();

  // Inner brass rim
  g.lineWidth = 6;
  g.strokeStyle = "#92400e";
  g.stroke();
  g.restore();
}

function drawRedWristband(D, x, y, r = 16) {
  D.oval(x, y, r, r * 0.65, "#ef4444", "#7f1d1d", 4);
}

function drawClearSheet(D, cx, cy, w, h, text, mirrored = false, opaque = false, upsideDown = false) {
  const { g, box } = D;
  g.save();
  g.translate(cx, cy);
  if (opaque) {
    box(-w / 2, -h / 2, w, h, "#fffbeb", 12, "#92400e", 5);
  } else {
    box(-w / 2, -h / 2, w, h, "rgba(224,242,254,0.42)", 12, "#0284c7", 5);
  }
  g.scale(mirrored ? -1 : 1, upsideDown ? -1 : 1);
  g.font = '900 58px "Be Vietnam Pro", "Segoe UI", sans-serif';
  g.fillStyle = "#dc2626";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, 0, 2);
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
  sh01_mirror_wave_hook(D, t) {
    const wave = S(t * 7.5) * 28;
    drawArchedMirror(D, 760, 910, 390, 820, () => {
      const ref = body(2, t);
      ref.B = [88 + wave * 0.4, -225 + wave * 0.3];
      ref.f = { open: 68, smile: 55, brow: 30, look: -25 };
      drawActor(D, ref, 760, 1270, 1.12, true, false);
      drawRedWristband(D, 760 - (88 + wave * 0.4) * 1.12, 1270 + (-225 + wave * 0.3) * 1.12, 17);
    });
    // Real Na on left waving right hand toward mirror
    const na = body(2, t);
    na.B = [92 + wave * 0.4, -230 + wave * 0.3];
    na.f = { open: 72, brow: 35, look: 45, mouth: 22 };
    drawActor(D, na, 330, 1385, 1.32, false, true);
    drawRedWristband(D, 330 + (92 + wave * 0.4) * 1.32, 1385 + (-230 + wave * 0.3) * 1.32, 19);
    drawPill(D, "TAY PHẢI... THÀNH TAY TRÁI?!", 540, 340, "#7f1d1d", "#fef08a", "#ef4444", 34);
  },

  sh02_head_to_toe_tilt(D, t) {
    drawArchedMirror(D, 540, 940, 440, 900, () => {
      const ref = body(2, t);
      ref.A = [-72, -165]; ref.B = [72, -165];
      ref.f = { open: 78, brow: 55, mouth: 32, look: 0 };
      drawActor(D, ref, 540, 1335, 1.24, true, false);
    });
    // Clean vertical non-flipped cue arrows on right edge of mirror
    D.line([835, 690], [835, 1180], "#22c55e", 10);
    D.path([[812, 725], [835, 682], [858, 725]], "#22c55e", 10);
    D.path([[812, 1145], [835, 1188], [858, 1145]], "#22c55e", 10);
    drawPill(D, "TRÊN VẪN Ở TRÊN!", 540, 340, "#065f46", "#fef08a", "#34d399", 36);
  },

  sh03_dressing_room_ws(D, t) {
    drawArchedMirror(D, 800, 940, 340, 760, () => {
      const ref = body(2, t);
      ref.B = [82, -210];
      ref.f = { open: 65, brow: 42, look: -20 };
      drawActor(D, ref, 800, 1275, 1.0, true, false);
    });
    // Na standing near mirror puzzling
    const na = body(2, t);
    na.B = [82, -210 + S(t * 5) * 14];
    na.f = { open: 66, brow: 46, look: 40, mouth: 18 };
    drawActor(D, na, 515, 1375, 1.18, false, true);
    drawRedWristband(D, 515 + 82 * 1.18, 1375 + (-210 + S(t * 5) * 14) * 1.18, 15);
    // Kinh walking in from left curtain carrying clear sheet
    const walkU = ease(Math.min(1, t / 2.6));
    const kx = mix(140, 305, walkU);
    const kinh = body(1, t);
    if (walkU < 0.98) {
      applyV3Gait(kinh, t * 7.5, "di");
    } else {
      kinh.B = [78, -175];
    }
    kinh.f = { open: 60, smile: 55, look: 40 };
    drawActor(D, kinh, kx, 1390, 1.22, false, true);
    drawClearSheet(D, kx + 108, 1175, 112, 74, "NA", false, false, false);
  },

  sh04_wave_right_hand_cu(D, t) {
    const wave = S(t * 6.5) * 24;
    const na = body(2, t);
    na.B = [98, -225 + wave];
    na.A = [-65, -130];
    na.f = { open: 74, brow: 58, mouth: 24, look: 35, skew: -25 };
    drawActor(D, na, 495, 1525, 2.02, false, false);
    drawRedWristband(D, 495 + 98 * 2.02, 1525 + (-225 + wave) * 2.02, 26);
  },

  sh05_kinh_clear_card_ots(D, t) {
    drawArchedMirror(D, 750, 910, 410, 840, () => {
      const ref = body(1, t);
      ref.B = [72, -195];
      ref.f = { open: 62, smile: 72, look: -20 };
      drawActor(D, ref, 750, 1285, 1.08, true, false);
      // Clear sheet reflected in mirror: STILL READS FORWARD "NA"!
      drawClearSheet(D, 750, 935, 170, 108, "NA", false, false, false);
    });
    const kinh = body(1, t);
    kinh.B = [105, -205];
    kinh.f = { open: 64, smile: 75, look: 45 };
    drawActor(D, kinh, 290, 1400, 1.32, false, true);
    drawClearSheet(D, 455, 1070, 160, 102, "NA", false, false, false);
    drawPill(D, "NHỰA TRONG: CHỮ VẪN ĐỌC XUÔI!", 540, 340, "#065f46", "#fef08a", "#34d399", 33);
  },

  sh06_paper_flip_demo_ms(D, t) {
    const flipU = smooth(t, 0.7, 2.2);
    const scaleX = mix(1, -1, flipU);
    drawArchedMirror(D, 790, 920, 350, 760, () => {
      drawClearSheet(D, 790, 920, 168, 110, "NA", flipU > 0.5, true, false);
    });
    const kinh = body(1, t);
    kinh.B = [92, -190];
    kinh.f = { open: 62, smile: 45, brow: 22, look: 40 };
    drawActor(D, kinh, 350, 1390, 1.26, false, true);
    D.g.save();
    D.g.translate(495, 1100);
    D.g.scale(Math.abs(scaleX) < 0.08 ? 0.08 : scaleX, 1);
    drawClearSheet(D, 0, 0, 156, 100, "NA", false, true, false);
    D.g.restore();
    drawPill(D, "TỰ XOAY NGANG TỜ GIẤY!", 540, 340, "#7c2d12", "#fef08a", "#f97316", 35);
  },

  sh07_z_axis_diagram_ecu(D, t) {
    // Mirror vertical silver plane at x=540
    D.box(526, 510, 28, 760, "#bae6fd", 10, "#38bdf8", 6);
    D.label("MẶT GƯƠNG", 540, 465, 32, "#bae6fd");
    // Left side: REAL object arrow pointing INTO mirror (+Z)
    const p1 = ease(Math.min(1, t / 1.0));
    D.line([185, 890], [mix(260, 490, p1), 890], "#f97316", 18);
    D.path([[mix(230, 460, p1), 860], [mix(268, 498, p1), 890], [mix(230, 460, p1), 920]], "#f97316", 14);
    D.label("HƯỚNG VÀO", 340, 825, 30, "#fed7aa");
    // Right side: REFLECTED arrow pointing OUT (-Z)
    D.line([895, 890], [mix(820, 590, p1), 890], "#38bdf8", 18);
    D.path([[mix(850, 620, p1), 860], [mix(812, 582, p1), 890], [mix(850, 620, p1), 920]], "#38bdf8", 14);
    D.label("CHĨA NGƯỢC RA", 745, 825, 30, "#bae6fd");
    // Top/Bottom kept markers
    D.label("TRÊN = TRÊN", 540, 1345, 34, "#86efac");
    drawPill(D, "GƯƠNG CHỈ ĐẢO TRƯỚC - SAU!", 540, 350, "#1e3a8a", "#fef08a", "#38bdf8", 35);
  },

  sh08_glove_flip_ecu(D, t) {
    const u = smooth(t, 0.5, 2.0);
    // Stylized rubber glove silhouette inverting from blue (outside) to amber (inside)
    const flip = mix(1, -1, u);
    const fill = u < 0.5 ? "#38bdf8" : "#fbbf24";
    const stroke = u < 0.5 ? "#0369a1" : "#b45309";
    D.g.save();
    D.g.translate(540, 930);
    D.g.scale(Math.abs(flip) < 0.12 ? 0.12 : flip, 1);
    // Palm
    D.box(-105, -40, 210, 210, fill, 42, stroke, 8);
    // 4 Fingers
    for (let i = 0; i < 4; i++) {
      D.box(-95 + i * 50, -210, 42, 185, fill, 20, stroke, 7);
    }
    // Thumb on side
    D.box(90, -10, 90, 48, fill, 22, stroke, 7);
    D.g.restore();
    drawPill(D, u < 0.5 ? "GĂNG TAY MẶT NGOÀI" : "LỘN TRÁI: ĐỔI TRƯỚC - SAU!", 540, 360, "#0f172a", "#fef08a", "#fbbf24", 34);
  },

  sh09_top_bottom_check_ms(D, t) {
    const flipV = smooth(t, 0.8, 2.2);
    const scaleY = mix(1, -1, flipV);
    drawArchedMirror(D, 785, 920, 350, 760, () => {
      drawClearSheet(D, 785, 920, 168, 110, "NA", false, true, flipV > 0.5);
    });
    const kinh = body(1, t);
    kinh.B = [92, -195];
    kinh.f = { open: 66, smile: 60, look: 40 };
    drawActor(D, kinh, 345, 1390, 1.26, false, true);
    D.g.save();
    D.g.translate(495, 1085);
    D.g.scale(1, Math.abs(scaleY) < 0.08 ? 0.08 : scaleY);
    drawClearSheet(D, 0, 0, 156, 100, "NA", false, true, false);
    D.g.restore();
    drawPill(D, "LẬT DỌC: LỘN TRÊN - DƯỚI NGAY!", 540, 340, "#7f1d1d", "#fef08a", "#ef4444", 33);
  },

  sh10_na_aha_cu(D, t) {
    const na = body(2, t);
    na.B = [82, -230 + S(t * 7) * 14];
    na.f = { open: 35, smile: 94, arch: 65, teeth: 55, skew: 35 };
    drawActor(D, na, 540, 1525, 2.08, false, false);
    drawRedWristband(D, 540 + 82 * 2.08, 1525 + (-230 + S(t * 7) * 14) * 2.08, 24);
  },

  sh11_kinh_push_glasses_cu(D, t) {
    const kinh = body(1, t);
    kinh.B = [24, -245];
    kinh.f = { open: 55, smile: 85, arch: 48, skew: 22 };
    drawActor(D, kinh, 540, 1525, 2.08, false, false);
  },

  sh12_mirror_wink_end(D, t) {
    const wave = S(t * 7.5) * 22;
    drawArchedMirror(D, 790, 920, 360, 780, () => {
      const rNa = body(2, t);
      rNa.B = [82, -225 + wave];
      rNa.f = { open: 66, smile: 90, arch: 55 };
      drawActor(D, rNa, 790, 1275, 1.02, true, false);
    });
    const na = body(2, t);
    na.B = [82, -225 + wave];
    na.f = { open: 68, smile: 92, arch: 56, teeth: 45 };
    const kinh = body(1, t);
    kinh.A = [-75, -185];
    kinh.B = [72, -215 - wave * 0.5];
    kinh.f = { open: 64, smile: 84, arch: 44 };
    drawActor(D, kinh, 255, 1390, 1.18, false, true);
    drawActor(D, na, 495, 1385, 1.22, false, true);
    drawRedWristband(D, 495 + 82 * 1.22, 1385 + (-225 + wave) * 1.22, 16);
  },
};

const filter = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (filter.length && !filter.includes(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP15 CLIPS DONE!");
