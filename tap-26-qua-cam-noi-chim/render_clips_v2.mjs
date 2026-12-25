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
GlobalFonts.registerFromPath(
  path.join(ROOT, "tap-01-noi-doi-cinema", "hf-project", "assets", "fonts", "BeVietnamPro-ExtraBold.ttf"),
  "Viet"
);
const FFMPEG = path.join(ROOT, ".tools", "ffbin", "node_modules", "@ffmpeg-installer", "win32-x64", "ffmpeg.exe");

await prepare(
  cast.map((a) => path.join(ROOT, "Dan-nguoi-que", a.file + ".png")),
  loadImage,
  createCanvas
);

const TIMINGS = JSON.parse(fs.readFileSync(path.join(__dirname, "timings.json"), "utf8"));
const OUT_CLIPS = path.join(__dirname, "hf-project", "assets", "clips");
fs.mkdirSync(OUT_CLIPS, { recursive: true });
const ONLY = new Set(process.argv.slice(2));

const W = 1080;
const H = 1920;
const mix = (a, b, u) => a + (b - a) * Math.max(0, Math.min(1, u));
const blink = (t, b) => 1 - easeIn(t, b - 0.08, b) * easeIn(-t, -b - 0.11, -b);

function actor(i, t, yaw, lean = 0, tilt = 0, f = {}) {
  const p = faceSide(body(i, t * 0.25), yaw);
  Object.assign(p, {
    lean, tilt, breathe: 1.1 * S(t * 2.8),
    f: { smile: 22, open: 66, look: Math.sign(yaw || 1) * 42, ...f },
  });
  return p;
}

function drawPill(d, text, cx, cy, bg, fg, border, fontSize = 31) {
  const g = d.g;
  g.save();
  g.font = `900 ${fontSize}px Viet, "Be Vietnam Pro", sans-serif`;
  const tw = g.measureText(text).width;
  const pw = tw + 52;
  const ph = fontSize + 30;
  d.box(cx - pw / 2, cy - ph / 2, pw, ph, bg, ph / 2, border, 5);
  g.fillStyle = fg;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, cx, cy + 1);
  g.restore();
}

function label(d, x, y, text, size, color = "#fef08a") {
  const g = d.g;
  g.save();
  g.font = `900 ${size}px Viet, "Be Vietnam Pro", sans-serif`;
  g.fillStyle = color;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, x, y);
  g.restore();
}

function drawTank(d, cx, baseY, drawInside) {
  const w = 186;
  const h = 132;
  const x0 = cx - w / 2;
  const y0 = baseY - h;
  // Wood porch table under tank
  d.box(-540, baseY, 1080, 26, "#b45309", 4, "#451a03", 2.5);
  d.box(-540, baseY + 26, 1080, 200, "#78350f", 0);
  // Water back
  d.box(x0 + 6, y0 + 26, w - 12, h - 32, "rgba(56,189,248,0.52)", 4);
  if (drawInside) drawInside(cx, y0 + 28, baseY - 12);
  // Glass front rim & highlight
  d.box(x0, y0, w, h, "rgba(224,242,254,0.18)", 8, "#0f172a", 3.5);
  d.line([x0 + 10, y0 + 26], [x0 + w - 10, y0 + 26], "#7dd3fc", 3);
  d.line([x0 + 14, y0 + 16], [x0 + 14, baseY - 16], "rgba(255,255,255,0.65)", 3);
}

function drawOrange(d, x, y, peeled = false, s = 1) {
  d.tr(x, y, 0, () => {
    if (!peeled) {
      d.oval(0, 0, 22, 21, "#f97316", "#7c2d12", 2.4);
      d.oval(-6, -7, 6, 4, "#fdba74");
      d.dot(0, -19, 3, "#15803d");
    } else {
      d.oval(0, 0, 18, 17, "#fed7aa", "#c2410c", 2.2);
      for (let k = -1; k <= 1; k++) {
        d.line([k * 6, -15], [k * 7, 15], "#fb923c", 1.8);
      }
    }
  }, s);
}

function drawPeelStrip(d, x, y, angle = 0, s = 1) {
  d.tr(x, y, angle, () => {
    d.path([[-22, -6], [0, 16, 22, -6]], "#7c2d12", 3, "#f97316", true);
    d.path([[-17, -4], [0, 9, 17, -4]], "#fef3c7", 2);
  }, s);
}

const SCENES = {
  sh01_whole_orange_floats_hook(d, t) {
    // Na (widened spacing for big black bob!) drops whole orange -> bounces & floats!
    const wide = { x: 0, y: -195, scale: 1.80 };
    const tight = { x: 10, y: -188, scale: 1.90 };
    camera(d, wide, tight, easeIn(t, 0.3, 4.0), () => {
      const drop = easeIn(t, 1.3, 1.95);
      const bob = t > 1.95 ? S((t - 1.95) * 4.5) * 5 * Math.exp(-(t - 1.95) * 0.4) : 0;
      const splash = t > 1.95 && t < 2.9 ? 1 - (t - 1.95) / 0.95 : 0;
      const orangeY = t < 1.95
        ? mix(-208, -148, drop * drop)
        : mix(-148, -178, easeIn(t, 1.95, 2.55)) + bob;

      const na = actor(2, t, 50, 4, 0, {
        open: t > 2.0 ? 94 : 68, brow: t > 2.0 ? 78 : 22, mouth: t > 2.0 ? 48 : 8,
        smile: t > 2.0 ? 45 : 32, down: 42, look: 52,
      });

      d.tr(-182, -10, 0, () => {
        const jn = solve(na);
        drawSide(d, na, jn, { hideArms: [1] });
        const h = grip([168, -214], {
          kind: t < 1.28 ? "hold" : "open", angle: 165, flip: true, size: 0.96, close: t < 1.28 ? 1 : 0,
        });
        armTo(d, jn.b, h, { elbow: [jn.b[0] + 34, jn.b[1] + 18] });
        h.draw(d);
      });

      drawTank(d, 56, -78, (cx, topY) => {
        drawOrange(d, cx, orangeY, false, 1.15);
        if (splash > 0.05) {
          d.oval(cx - 26, topY - 12 * splash, 6, 8, "#7dd3fc");
          d.oval(cx + 26, topY - 15 * splash, 6, 8, "#7dd3fc");
        }
      });
    }, [540, 1020]);
  },

  sh02_peeled_orange_sinks_ms(d, t) {
    // Na drops peeled orange -> sinks straight to bottom!
    const wide = { x: 0, y: -195, scale: 1.80 };
    const tight = { x: 10, y: -188, scale: 1.90 };
    camera(d, wide, tight, easeIn(t, 0.3, 3.8), () => {
      const drop = easeIn(t, 1.5, 3.1);
      const orangeY = mix(-206, -98, drop);
      const na = actor(2, t, 48, 6, 0, {
        open: t > 2.6 ? 96 : 68, brow: t > 2.6 ? 82 : 20, mouth: t > 2.6 ? 56 : 12,
        smile: t > 2.6 ? -28 : 16, down: 68, look: 48,
      });

      d.tr(-182, -10, 0, () => {
        const jn = solve(na);
        drawSide(d, na, jn, { hideArms: [1] });
        const h = grip([168, -214], {
          kind: t < 1.48 ? "hold" : "open", angle: 165, flip: true, size: 0.96, close: t < 1.48 ? 1 : 0,
        });
        armTo(d, jn.b, h, { elbow: [jn.b[0] + 34, jn.b[1] + 18] });
        h.draw(d);
      });

      drawTank(d, 56, -78, (cx) => {
        drawOrange(d, cx, orangeY, true, 1.15);
      });
      if (t > 2.95) {
        drawPill(d, "TỦM!", 56, -450, "#0c4a6e", "#bae6fd", "#38bdf8", 34);
      }
    }, [540, 1020]);
  },

  sh03_chutu_pinches_peel_cu(d, t) {
    // Chú Tư calibrated rig turning smoothly -68° -> -34° while pinching & squeezing spongy orange peel!
    const wide = { x: -24, y: -190, scale: 1.62 };
    const tight = { x: 86, y: -195, scale: 2.02 };
    camera(d, wide, tight, easeIn(t, 0.35, 2.0), () => {
      const turn = easeIn(t, 0.25, 1.45);
      const pinchClose = easeIn(t, 1.35, 2.15);
      const yaw = mix(-68, -34, turn);

      const na = actor(2, t, 46, 0, 0, { open: 72, brow: 30, look: 48, down: 24 });
      const chuTu = actor(4, t, yaw, 0, 0, {
        open: 64 * blink(t, 2.8), smile: 62, arch: 58, down: 34, look: -42,
      });

      // Na on far left with wide gap so black bob never collides with Chú Tư
      d.tr(-196, -10, 0, () => drawSide(d, na));
      // Chú Tư on right pinching orange peel
      d.tr(118, -10, 0, () => {
        const jc = solve(chuTu);
        drawSide(d, chuTu, jc, { hideArms: [0] });
        const hx = mix(-74, -102, turn);
        const h = grip([hx, -182], {
          kind: "pinch", angle: 186, flip: true, size: 1.05, close: pinchClose,
        });
        h.back(d);
        drawPeelStrip(d, hx - 12, -182, 0.15 + 0.12 * S(t * 6) * pinchClose, 1.5);
        armTo(d, jc.a, h, { elbow: [jc.a[0] - 28, jc.a[1] + 28] });
        h.front(d);
      });
    }, [540, 1020]);
  },

  sh04_air_pockets_ecu(d, t) {
    drawPill(d, "VỎ XỐP = ÁO PHAO TỰ NHIÊN", 540, 390, "#7c2d12", "#fef08a", "#fb923c", 32);

    // Magnified cross-section of orange peel
    d.box(160, 650, 760, 150, "#f97316", 34, "#7c2d12", 7);
    label(d, 540, 725, "LỚP VỎ CAM NGOÀI", 34, "#ffffff");

    d.box(160, 800, 760, 290, "#fef3c7", 34, "#d97706", 7);
    // Tiny bouncing air pockets inside white pith
    const pockets = [
      [250, 890, 28], [345, 955, 22], [440, 880, 32], [545, 965, 26],
      [645, 895, 30], [745, 960, 24], [835, 885, 26], [300, 1025, 20],
      [510, 1030, 22], [705, 1025, 24],
    ];
    for (let i = 0; i < pockets.length; i++) {
      const [px, py, r] = pockets[i];
      const pulse = 1 + 0.08 * S(t * 4 + i);
      d.oval(px, py, r * pulse, r * pulse * 0.88, "#e0f2fe", "#0284c7", 4);
    }
    label(d, 540, 1185, "Hàng nghìn túi khí li ti giữ quả cam nổi phềnh!", 30, "#bae6fd");
  },

  sh05_density_compare_ecu(d) {
    drawPill(d, "SO SÁNH KHỐI LƯỢNG RIÊNG", 540, 390, "#0f172a", "#fef08a", "#38bdf8", 32);

    // Left: Whole orange < 1 g/cm3 -> FLOATS
    d.box(95, 620, 420, 560, "rgba(34,197,94,0.16)", 28, "#22c55e", 7);
    d.box(135, 790, 340, 210, "rgba(56,189,248,0.45)", 12);
    drawOrange(d, 305, 780, false, 2.2);
    label(d, 305, 1055, "CÓ VỎ PHAO", 32, "#86efac");
    label(d, 305, 1115, "< 1 g/cm³ = NỔI", 30, "#fef08a");

    // Right: Peeled orange > 1 g/cm3 -> SINKS
    d.box(565, 620, 420, 560, "rgba(239,68,68,0.16)", 28, "#ef4444", 7);
    d.box(605, 790, 340, 210, "rgba(56,189,248,0.45)", 12);
    drawOrange(d, 775, 955, true, 2.2);
    label(d, 775, 1055, "BÓC SẠCH VỎ", 32, "#fca5a5");
    label(d, 775, 1115, "> 1 g/cm³ = CHÌM", 30, "#fef08a");
  },

  sh06_peel_boat_test_ms(d, t) {
    // Na drops peel strip alone -> floats like a little boat!
    const wide = { x: 0, y: -195, scale: 1.80 };
    camera(d, wide, wide, 0, () => {
      const bob = S(t * 4.2) * 5;
      const boatX = mix(36, 86, easeIn(t, 0.8, 3.2));
      const na = actor(2, t, 46, 0, 0, { open: 68, smile: 84, arch: 60, teeth: 35, look: 50, down: 35 });

      d.tr(-182, -10, 0, () => drawSide(d, na));
      drawTank(d, 56, -78, (cx) => {
        drawOrange(d, cx - 44, -98, true, 1.05);
        drawPeelStrip(d, boatX, -182 + bob, 0.08 * S(t * 4.2), 1.35);
      });
    }, [540, 1020]);
  },

  sh07_share_orange_end(d, t) {
    // Chú Tư hands orange slice to Na & laughs warmly shaking shoulders!
    const wide = { x: 0, y: -195, scale: 1.82 };
    const tight = { x: 0, y: -192, scale: 1.92 };
    camera(d, wide, tight, easeIn(t, 0.2, 3.5), () => {
      const laugh = S(t * 11) * 3.5;
      const na = actor(2, t, 44, 0, 2, { open: 48, smile: 88, arch: 64, teeth: 45, look: 44 });
      const chuTu = actor(4, t, -46, 0, laugh, { open: 28, smile: 94, arch: 90, teeth: 55, look: -48 });
      chuTu.y = -105 + Math.abs(laugh) * 0.7;

      drawTank(d, 0, -78, (cx) => {
        drawPeelStrip(d, cx + S(t * 2) * 14, -182 + S(t * 4) * 3, 0.08 * S(t * 3), 1.15);
      });
      d.tr(-188, -10, 0, () => drawSide(d, na));
      d.tr(164, -10, 0, () => {
        const jc = solve(chuTu);
        drawSide(d, chuTu, jc, { hideArms: [0] });
        const h = grip([-102, -236], { kind: "hold", angle: 178, flip: true, size: 0.94, close: 1 });
        h.back(d);
        d.path([[-122, -240], [-102, -218, -86, -240]], "#c2410c", 2.2, "#fb923c", true);
        armTo(d, jc.a, h, { elbow: [jc.a[0] - 28, jc.a[1] + 24] });
        h.front(d);
      });
    }, [540, 1020]);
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
  if (ONLY.size && !ONLY.has(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP26 CLIPS DONE!");
