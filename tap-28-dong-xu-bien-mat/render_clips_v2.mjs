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

function drawCafeTable(d, y = -98) {
  d.box(-540, y, 1080, 24, "#78350f", 4, "#292524", 2.5);
  d.box(-540, y + 24, 1080, 200, "#451a03", 0);
  d.line([-540, y + 6], [540, y + 6], "#b45309", 2.5);
}

function drawGoldCoin(d, x, y, alpha = 1, s = 1) {
  if (alpha <= 0.02) return;
  d.g.save();
  d.g.globalAlpha = Math.min(1, alpha);
  d.tr(x, y, 0, () => {
    d.oval(0, 0, 22, 8.5, "#facc15", "#854d0e", 2.4);
    d.oval(0, -1, 13, 4.5, "#fef08a");
  }, s);
  d.g.restore();
}

function drawCoinGlass(d, cx, baseY, fill = 0, coinAlpha = 1, s = 1) {
  d.tr(cx, baseY, 0, () => {
    // Coin sitting underneath the glass bottom
    drawGoldCoin(d, 0, 3, coinAlpha, 1.05);
    // Glass bottom & walls
    d.poly([[-30, -82], [30, -82], [24, 0], [-24, 0]], "rgba(224,242,254,0.28)", "#e2e8f0", 3);
    if (fill > 0.01) {
      const h = 72 * fill;
      const topY = -4 - h;
      const topW = 23 + 6 * fill;
      d.poly([[-topW, topY], [topW, topY], [22, -4], [-22, -4]], "rgba(56,189,248,0.68)");
      d.oval(0, topY, topW, 5, "rgba(125,211,252,0.85)", "#0284c7", 1.5);
    }
    d.oval(0, -82, 30, 6, "rgba(240,249,255,0.22)", "#f8fafc", 2.5);
    d.line([-18, -72], [-14, -12], "rgba(255,255,255,0.68)", 3);
  }, s);
}

function drawPitcher(d, x, y, tiltAngle = 0, s = 1) {
  d.tr(x, y, tiltAngle, () => {
    d.path([[-22, -32], [22, -32], [28, 32], [-28, 32]], "#e2e8f0", 2.8, "rgba(186,230,253,0.72)", true);
    d.path([[22, -22], [36, -18, 36, 16, 26, 22]], "#e2e8f0", 4);
    d.box(-20, -4, 42, 32, "#38bdf8", 4);
  }, s);
}

const SCENES = {
  sh01_coin_under_glass_hook(d, t) {
    // Kính (left) sets empty glass over bright gold coin; Na (far right wide gap!) watches closely
    const wide = { x: 0, y: -195, scale: 1.80 };
    const tight = { x: 0, y: -190, scale: 1.90 };
    camera(d, wide, tight, easeIn(t, 0.3, 4.0), () => {
      const kinh = actor(1, t, 46, 0, 0, { open: 66 * blink(t, 2.5), smile: 58, arch: 35, look: 48, down: 42 });
      const na = actor(2, t, -52, 6, 0, { open: 76, brow: 36, look: -52, down: 46 });

      drawCafeTable(d, -96);
      // Empty glass over visible gold coin
      drawCoinGlass(d, 0, -99, 0, 1.0, 1.18);

      d.tr(-188, -10, 0, () => {
        const jk = solve(kinh);
        drawSide(d, kinh, jk, { hideArms: [1] });
        const h = grip([158, -152], { kind: "point", angle: 185, flip: true, size: 0.94 });
        armTo(d, jk.b, h, { elbow: [jk.b[0] + 32, jk.b[1] + 24] });
        h.draw(d);
      });
      d.tr(188, -10, 0, () => drawSide(d, na));
    }, [540, 1020]);
  },

  sh02_pour_water_vanish_cu(d, t) {
    // Key hand close-up: Kính tilts pitcher -> water rises -> coin smoothly fades out from side view!
    const wide = { x: -24, y: -175, scale: 1.98 };
    const tight = frameHands(
      [[-190, -310], [95, -75], [-10, -175]],
      { margin: 22, safeWidth: 0.86, safeHeight: 0.50 }
    );
    camera(d, wide, tight, easeIn(t, 0.25, 1.7), () => {
      const pour = easeIn(t, 0.8, 3.3);
      const tilt = easeIn(t, 0.5, 1.35) * 42;
      const coinAlpha = 1 - easeIn(t, 1.65, 2.75);

      drawCafeTable(d, -86);
      drawCoinGlass(d, 22, -89, pour * 0.96, coinAlpha, 1.48);

      // Pouring stream originating right from the tilted pitcher lip!
      if (pour > 0.02 && pour < 0.95) {
        d.box(10, -214, 12, 122, "#38bdf8", 5);
      }

      const kinh = actor(1, t, 38, 0, 0, { open: 68, smile: 46, look: 36, down: 52 });
      d.tr(-126, -10, 0, () => {
        const jk = solve(kinh);
        drawSide(d, kinh, jk, { hideArms: [1] });
        const hx = 98;
        const hy = -236;
        const h = grip([hx, hy], { kind: "hold", angle: 165, flip: true, size: 1.0, close: 1 });
        h.back(d);
        drawPitcher(d, hx + 18, hy, tilt, 1.0);
        armTo(d, jk.b, h, { elbow: [jk.b[0] + 28, jk.b[1] + 24] });
        h.front(d);
      });
    }, [540, 1020]);
  },

  sh03_na_peeks_top_pov(d, t) {
    // High-angle POV straight down into the glass mouth: gold coin is RIGHT THERE!
    const zoom = easeIn(t, 0.3, 2.4);
    const r = mix(220, 270, zoom);

    // Table surface wood around glass
    d.box(0, 0, 1080, 1920, "#451a03", 0);
    for (let i = 0; i < 8; i++) {
      d.line([0, 320 + i * 165], [1080, 320 + i * 165], "rgba(180,83,9,0.28)", 6);
    }

    // Top-down glass mouth filled with water
    d.oval(540, 880, r, r, "rgba(56,189,248,0.42)", "#f8fafc", 16);
    // Gold coin crystal clear at bottom
    d.oval(540, 880, r * 0.44, r * 0.44, "#facc15", "#854d0e", 10);
    d.oval(540, 880, r * 0.32, r * 0.32, "#fef08a");
    // Water ripple sheen
    d.oval(540, 880, r * (0.76 + 0.06 * S(t * 4)), r * (0.76 + 0.06 * S(t * 4)), "rgba(0,0,0,0)", "rgba(255,255,255,0.48)", 6);

    if (t > 1.2) {
      drawPill(d, "NHÌN TỪ TRÊN: VẪN NẰM YÊN!", 540, 420, "#0f172a", "#fef08a", "#38bdf8", 32);
    }
  },

  sh04_dry_light_ray_ecu(d, t) {
    drawPill(d, "CỐC RỖNG: TIA SÁNG TỚI THẲNG MẮT", 540, 390, "#1e1b4b", "#fef08a", "#38bdf8", 30);

    // Side cutaway of empty glass
    d.poly([[270, 620], [560, 620], [520, 1020], [310, 1020]], "rgba(224,242,254,0.18)", "#e2e8f0", 8);
    drawGoldCoin(d, 415, 1040, 1, 2.2);

    // Eye icon on right
    d.oval(820, 790, 56, 30, "#f8fafc", "#0f172a", 6);
    d.dot(806, 790, 18, "#0f172a");

    // Straight yellow ray from coin straight to eye!
    const p = (t * 0.7) % 1;
    d.line([415, 1026], [800, 796], "#facc15", 10);
    d.dot(mix(415, 800, p), mix(1026, 796, p), 14, "#fef08a");

    label(d, 540, 1185, "Không khí - Kính mỏng - Không khí (ít lệch)", 29, "#bae6fd");
  },

  sh05_water_refract_ecu(d, t) {
    drawPill(d, "CÓ NƯỚC: PHẢN XẠ TOÀN PHẦN (TIR)", 540, 390, "#1e1b4b", "#fef08a", "#f59e0b", 30);

    // Side cutaway of water-filled glass
    d.poly([[270, 620], [560, 620], [520, 1020], [310, 1020]], "rgba(56,189,248,0.48)", "#e2e8f0", 8);
    drawGoldCoin(d, 415, 1040, 1, 2.2);

    // Eye on right (NO ray reaches it!)
    d.oval(820, 790, 56, 30, "#f8fafc", "#0f172a", 6);
    d.dot(806, 790, 18, "#0f172a");
    d.line([782, 756], [856, 824], "#ef4444", 7);

    // Ray bends & reflects back inside glass wall!
    const hitX = 534;
    const hitY = 820;
    const bounceX = 335;
    const bounceY = 640;
    d.line([415, 1026], [hitX, hitY], "#facc15", 10);
    d.line([hitX, hitY], [bounceX, bounceY], "#fb923c", 10);
    d.path([[bounceX + 24, bounceY + 10], [bounceX, bounceY], [bounceX + 6, bounceY + 26]], "#fb923c", 8);

    const f = (t * 0.85) % 1;
    const dotX = f < 0.5 ? mix(415, hitX, f * 2) : mix(hitX, bounceX, (f - 0.5) * 2);
    const dotY = f < 0.5 ? mix(1026, hitY, f * 2) : mix(hitY, bounceY, (f - 0.5) * 2);
    d.dot(dotX, dotY, 14, "#fef08a");

    label(d, 540, 1185, "Vượt góc tới hạn = Tia sáng dội ngược vào trong!", 29, "#fde68a");
  },

  sh06_na_slides_coin_ms(d, t) {
    // Na pinches and slides coin out from under glass to inspect — laughs relieved!
    const wide = { x: 0, y: -195, scale: 1.80 };
    camera(d, wide, wide, 0, () => {
      const slide = easeIn(t, 0.7, 2.3);
      const kinh = actor(1, t, 44, 0, 0, { open: 54, smile: 76, arch: 48, look: 46 });
      const na = actor(2, t, -50, 4, 0, { open: 52, smile: 84, arch: 55, teeth: 40, look: -50, down: 46 });

      drawCafeTable(d, -96);
      drawCoinGlass(d, -26, -99, 0.96, 0, 1.15);
      drawGoldCoin(d, mix(-26, 98, slide), -96, 1, 1.25);

      d.tr(-192, -10, 0, () => drawSide(d, kinh));
      d.tr(188, -10, 0, () => {
        const jn = solve(na);
        drawSide(d, na, jn, { hideArms: [0] });
        const hx = mix(-206, -90, slide);
        const h = grip([hx, -100], { kind: "pinch", angle: 175, flip: true, size: 0.94, close: slide < 0.92 ? 1 : 0 });
        armTo(d, jn.a, h, { elbow: [jn.a[0] - 28, jn.a[1] + 28] });
        h.draw(d);
      });
    }, [540, 1020]);
  },

  sh07_trick_cosau_end(d, t) {
    // 3 characters spaced generously! Na + Kính invite Cô Sáu (carrying cake plate)
    const wide = { x: 0, y: -195, scale: 1.66 };
    const tight = { x: 0, y: -190, scale: 1.74 };
    camera(d, wide, tight, easeIn(t, 0.2, 3.2), () => {
      const kinh = actor(1, t, 42, 0, 0, { open: 54, smile: 74, arch: 48, look: 44 });
      const na = actor(2, t, -20, 0, 3 * S(t * 7), { open: 48, smile: 88, arch: 65, teeth: 45, look: 42 });
      const coSau = actor(5, t, -48, 0, 0, { open: 72, brow: 38, smile: 72, arch: 55, look: -48 });

      drawCafeTable(d, -96);
      drawCoinGlass(d, -112, -99, 0.94, 0, 1.08);

      d.tr(-218, -10, 0, () => drawSide(d, kinh));
      d.tr(0, -10, 0, () => drawSide(d, na));
      d.tr(218, -10, 0, () => {
        const jc = solve(coSau);
        drawSide(d, coSau, jc, { hideArms: [0] });
        const h = grip([-94, -158], { kind: "hold", angle: 16, size: 0.92, close: 1 });
        h.back(d);
        d.oval(-112, -162, 32, 8, "#f8fafc", "#475569", 2.2);
        d.box(-128, -182, 32, 20, "#fde047", 5, "#854d0e", 2);
        armTo(d, jc.a, h, { elbow: [jc.a[0] - 24, jc.a[1] + 24] });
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
console.log("ALL EP28 CLIPS DONE!");
