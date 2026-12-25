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

function drawSink(d, y = -98) {
  d.box(-540, y, 1080, 26, "#e2e8f0", 6, "#0f766e", 2.5);
  d.box(-175, y + 6, 350, 30, "#cbd5e1", 6, "#475569", 2.2);
  d.box(-150, y + 12, 300, 18, "#0f172a", 4);
  // Faucet on far left edge
  d.path([[-195, y], [-195, y - 56, -155, y - 62, -145, y - 40]], "#64748b", 12);
  d.box(-206, y - 8, 22, 12, "#475569", 3);
}

function drawWaterCup(d, x, y, angle = 0, fill = 0.96, hasCard = true, cardOffset = 0, s = 1) {
  d.tr(x, y, angle, () => {
    // Glass silhouette centered at (0,0)
    d.poly([[-24, -36], [24, -36], [19, 36], [-19, 36]], "rgba(224,242,254,0.58)", "#1e293b", 2.6);
    if (fill > 0.01) {
      const topY = -36 + 72 * (1 - fill);
      const topW = 19 + 5 * fill;
      d.poly([[-topW, topY], [topW, topY], [18, 34], [-18, 34]], "#38bdf8");
      d.oval(0, topY, topW, 4, "#7dd3fc", "#0284c7", 1.2);
    }
    d.line([-14, -26], [-11, 24], "rgba(255,255,255,0.72)", 2.8);
    if (hasCard) {
      d.tr(cardOffset, -40, cardOffset * 0.012, () => {
        d.box(-34, -4, 68, 8, "#fef08a", 3, "#a16207", 2.2);
      });
    }
  }, s);
}

const SCENES = {
  sh01_sink_bet_hook(d, t) {
    // Kính (left) fills glass & puts card on top; Tếu (right) backs up hugging shirt
    const wide = { x: 0, y: -192, scale: 1.92 };
    const tight = { x: 0, y: -188, scale: 2.02 };
    camera(d, wide, tight, easeIn(t, 0.2, 4.5), () => {
      const back = easeIn(t, 2.2, 3.6);
      const kinh = actor(1, t, 46, 2, 0, {
        open: 66 * blink(t, 2.6), smile: 46, arch: 30, look: 48, down: 35,
      });
      const teu = actor(0, t, -52, -6 * back, -4 * back, {
        open: 92, brow: 75 * back + 28, mouth: 48 * back, smile: -28 * back, look: -50,
      });

      drawSink(d, -96);

      d.tr(-112, -10, 0, () => {
        const jk = solve(kinh);
        drawSide(d, kinh, jk, { hideArms: [1] });
        const cardPlace = easeIn(t, 1.4, 2.3);
        const h = grip([mix(54, 108, cardPlace), mix(-195, -170, cardPlace)], {
          kind: "pinch", angle: 165, flip: true, size: 0.92, close: cardPlace < 0.95 ? 1 : 0,
        });
        armTo(d, jk.b, h, { elbow: [jk.b[0] + 22, jk.b[1] + 22] });
        h.draw(d);
      });

      drawWaterCup(d, 0, -134, 0, 0.97, t > 1.8, 0, 1.08);

      d.tr(118 + 26 * back, -10, 0, () => {
        const jt = solve(teu);
        drawSide(d, teu, jt, { hideArms: [0, 1] });
        const hl = grip([-18, -145], { kind: "open", angle: -18, size: 0.9 });
        const hr = grip([18, -145], { kind: "open", angle: 198, flip: true, size: 0.9 });
        armTo(d, jt.a, hl, { elbow: [jt.a[0] - 28, jt.a[1] + 26] });
        hl.draw(d);
        armTo(d, jt.b, hr, { elbow: [jt.b[0] + 28, jt.b[1] + 26] });
        hr.draw(d);
      });
    }, [540, 1020]);
  },

  sh02_press_flip_cu(d, t) {
    // Key hand close-up: press card -> flip 180 deg (DEGREES!) -> slowly pull bottom hand away
    const wide = { x: -35, y: -180, scale: 1.98 };
    const tight = frameHands(
      [[-210, -320], [105, -60], [0, -170]],
      { margin: 22, safeWidth: 0.86, safeHeight: 0.50 }
    );
    camera(d, wide, tight, easeIn(t, 0.25, 1.8), () => {
      const flip = easeIn(t, 1.0, 2.05);
      const angleDeg = 180 * flip;
      const pullOff = easeIn(t, 2.75, 4.0);

      const kinh = actor(1, t, 32, 0, 0, { open: 68, smile: 38, look: 36, down: 52 });
      d.tr(-112, 0, 0, () => {
        const jk = solve(kinh);
        drawSide(d, kinh, jk, { hideArms: [0, 1] });

        // Glass & card in Kính local space; ZERO crossed arms (jk.b holds side, jk.a presses bottom!)
        const cx = 112;
        const cy = -168;
        const cardBottomY = cy + 48;
        const sideHand = grip([cx - 24, cy - 4], { kind: "hold", angle: 168, flip: true, size: 1.0, close: 1 });
        const botHand = grip([cx, cardBottomY + 58 * pullOff], {
          kind: "press", angle: -90, size: 1.0, close: 1 - pullOff,
        });

        sideHand.back(d);
        drawWaterCup(d, cx, cy, angleDeg, 0.96, true, 0, 1.24);
        armTo(d, jk.b, sideHand, { elbow: [jk.b[0] + 24, jk.b[1] + 22] });
        sideHand.front(d);

        armTo(d, jk.a, botHand, { elbow: [jk.a[0] - 18, jk.a[1] + 62], far: true });
        botHand.draw(d);
      });
      drawSink(d, -42);
    }, [540, 1020]);
  },

  sh03_teu_shocked_ms(d, t) {
    // Cup hovers upside-down (180 deg!) over sink; zero drops! Wide spacing so heads never touch
    const wide = { x: 0, y: -195, scale: 1.78 };
    const tight = { x: 8, y: -188, scale: 1.90 };
    camera(d, wide, tight, easeIn(t, 0.3, 2.5), () => {
      const leanIn = easeIn(t, 0.4, 2.0);
      const kinh = actor(1, t, 46, 0, 0, { open: 54, smile: 72, arch: 48, look: 44 });
      const teu = actor(0, t, -58, -10 * leanIn, -4 * leanIn, {
        open: 100, brow: 92, mouth: 66, smile: -10, down: -45, look: -58,
      });

      drawSink(d, -94);

      d.tr(-154, -10, 0, () => {
        const jk = solve(kinh);
        drawSide(d, kinh, jk, { hideArms: [1] });
        const h = grip([128, -210], { kind: "hold", angle: 168, flip: true, size: 0.94, close: 1 });
        h.back(d);
        drawWaterCup(d, 154, -212, 180, 0.96, true, 0, 1.15);
        armTo(d, jk.b, h, { elbow: [jk.b[0] + 32, jk.b[1] + 26] });
        h.front(d);
      });

      d.tr(158 - 14 * leanIn, -10, 0, () => drawSide(d, teu));

      if (t > 1.2) {
        drawPill(d, "0 GIỌT RƠI!", 0, -455, "#042f2e", "#5eead4", "#2dd4bf", 30);
      }
    }, [540, 1020]);
  },

  sh04_air_pressure_up_ecu(d, t) {
    drawPill(d, "ÁP SUẤT KHÍ QUYỂN ĐẨY TỪ DƯỚI", 540, 390, "#042f2e", "#fef08a", "#2dd4bf", 31);

    // Inverted glass
    d.poly([[340, 620], [740, 620], [690, 990], [390, 990]], "rgba(224,242,254,0.34)", "#e2e8f0", 8);
    d.poly([[348, 636], [732, 636], [684, 982], [396, 982]], "#0ea5e9");
    label(d, 540, 815, "NƯỚC NẶNG", 38, "#ffffff");

    // Yellow card seal
    d.box(290, 986, 500, 32, "#fde047", 10, "#854d0e", 6);
    label(d, 540, 1002, "TỜ BÌA MỎNG", 22, "#422006");

    // Strong upward air pressure arrows
    for (let i = 0; i < 5; i++) {
      const x = 350 + i * 95;
      const f = (t * 1.15 + i * 0.17) % 1;
      const y = mix(1230, 1045, f);
      d.g.save();
      d.g.globalAlpha = Math.sin(f * pi);
      d.line([x, y + 36], [x, y - 34], "#2dd4bf", 12);
      d.path([[x - 18, y - 16], [x, y - 40], [x + 18, y - 16]], "#2dd4bf", 11);
      d.g.restore();
    }
    label(d, 540, 1295, "Lực khí quyển (> trọng lượng cột nước) giữ chặt tờ bìa", 27, "#99f6e4");
  },

  sh05_wet_rim_seal_ecu(d, t) {
    drawPill(d, "ĐIỀU KIỆN ĐỂ KHÔNG RƠI", 540, 390, "#0f172a", "#fef08a", "#38bdf8", 33);

    d.poly([[320, 610], [760, 610], [715, 960], [365, 960]], "rgba(224,242,254,0.32)", "#e2e8f0", 8);
    d.poly([[328, 622], [752, 622], [709, 954], [371, 954]], "#0284c7");
    d.box(275, 956, 530, 34, "#fde047", 10, "#854d0e", 6);

    // Highlight glowing wet seal rim
    const pulse = 0.72 + 0.28 * S(t * 6);
    d.g.save();
    d.g.globalAlpha = pulse;
    d.oval(540, 958, 178, 18, "rgba(0,0,0,0)", "#38bdf8", 12);
    d.g.restore();

    label(d, 540, 1085, "1. Nước đầy gần kín cốc", 34, "#bae6fd");
    label(d, 540, 1160, "2. Viền nước kín khí giữ chặt tờ bìa", 34, "#fef08a");
  },

  sh06_teu_pokes_corner_cu(d, t) {
    // 7-beat poke: Tếu sneaks finger -> touches bottom corner of upside-down (180 deg!) yellow card -> flicks it open
    const wide = { x: 0, y: -172, scale: 1.92 };
    const tight = frameHands(
      [[-115, -265], [140, -120], [0, -180]],
      { margin: 22, safeWidth: 0.86, safeHeight: 0.50 }
    );
    camera(d, wide, tight, easeIn(t, 0.2, 1.5), () => {
      const poke = easeIn(t, 0.8, 1.75);
      const flick = easeIn(t, 1.75, 2.35);

      const kinh = actor(1, t, 46, 0, 0, { open: 66, smile: 38, look: 48, down: 35 });
      const teu = actor(0, t, -56, 6 * poke, 0, { open: 78, smile: 72, arch: 48, look: -56, down: 42 });

      d.tr(-146, -10, 0, () => {
        const jk = solve(kinh);
        drawSide(d, kinh, jk, { hideArms: [1] });
        const h = grip([120, -214], { kind: "hold", angle: 168, flip: true, size: 0.94, close: 1 });
        h.back(d);
        drawWaterCup(d, 146, -216, 180, 0.96 - 0.12 * flick, true, -flick * 46, 1.18);
        armTo(d, jk.b, h, { elbow: [jk.b[0] + 28, jk.b[1] + 22] });
        h.front(d);
      });

      d.tr(144, -10, 0, () => {
        const jt = solve(teu);
        drawSide(d, teu, jt, { hideArms: [0] });
        const target = between([jt.a[0] - 24, jt.a[1] + 30], [-106, -168 + 8 * flick], poke);
        const h = grip(target, { kind: "point", angle: 192, flip: true, size: 1.0, close: 1 });
        armTo(d, jt.a, h, { elbow: [jt.a[0] - 32, jt.a[1] + 22] });
        h.draw(d);
      });
      drawSink(d, -94);
    }, [540, 1020]);
  },

  sh07_splash_into_sink_ms(d, t) {
    // Card flies off, water pours dramatically from upside-down (180 deg!) cup into sink!
    const wide = { x: 0, y: -195, scale: 1.88 };
    const tight = { x: 0, y: -192, scale: 1.96 };
    camera(d, wide, tight, easeIn(t, 0, 1.4), () => {
      const pour = easeIn(t, 0.1, 1.6);
      const kinh = actor(1, t, 46, 0, 0, { open: 68, smile: 56, look: 46 });
      const teu = actor(0, t, -48, -10 * pour, -6 * pour, {
        open: 98, brow: 90, mouth: 72, smile: -32, look: -48,
      });

      drawSink(d, -96);

      d.tr(-138, -10, 0, () => {
        const jk = solve(kinh);
        drawSide(d, kinh, jk, { hideArms: [1] });
        const h = grip([114, -214], { kind: "hold", angle: 168, flip: true, size: 0.94, close: 1 });
        h.back(d);
        drawWaterCup(d, 138, -216, 180, Math.max(0.05, 0.92 - pour * 0.9), false, 0, 1.15);
        armTo(d, jk.b, h, { elbow: [jk.b[0] + 26, jk.b[1] + 24] });
        h.front(d);
      });

      // Falling water column & splashes
      if (pour < 0.95) {
        const streamH = 120;
        d.box(-14, -172, 28, streamH * Math.min(1, pour * 2.2), "#38bdf8", 10);
      }
      for (let i = 0; i < 6; i++) {
        const sx = (i - 2.5) * 28 * pour;
        const sy = -96 - Math.abs(S(t * 14 + i)) * 58 * (1 - pour * 0.4);
        d.oval(sx, sy, 9, 12, "#7dd3fc");
      }
      // Flying card (degrees!)
      d.tr(68 + 115 * pour, -150 + 100 * pour * pour, pour * 135, () => {
        d.box(-34, -4, 68, 8, "#fef08a", 3, "#a16207", 2.2);
      });

      d.tr(144, -10, 0, () => drawSide(d, teu));
      drawPill(d, "ÀO!!", 0, -455, "#0369a1", "#fef08a", "#7dd3fc", 38);
    }, [540, 1020]);
  },

  sh08_towel_laugh_end(d, t) {
    const wide = { x: 0, y: -195, scale: 1.98 };
    const tight = { x: 0, y: -192, scale: 2.08 };
    camera(d, wide, tight, easeIn(t, 0.2, 3.0), () => {
      const kinh = actor(1, t, 42, 0, 0, { open: 50, smile: 76, arch: 48, look: 44 });
      const teu = actor(0, t, -42, 0, 4 * S(t * 8), {
        open: 36, smile: 92, arch: 75, teeth: 45, blush: 0.4, look: -44,
      });

      drawSink(d, -96);
      d.tr(-112, -10, 0, () => {
        const jk = solve(kinh);
        drawSide(d, kinh, jk, { hideArms: [1] });
        const h = grip([84, -162], { kind: "hold", angle: 165, flip: true, size: 0.92, close: 1 });
        h.back(d);
        d.box(72, -172, 46, 56, "#f8fafc", 8, "#64748b", 2.2);
        d.line([78, -142], [112, -142], "#38bdf8", 3);
        armTo(d, jk.b, h, { elbow: [jk.b[0] + 24, jk.b[1] + 28] });
        h.front(d);
      });
      d.tr(112, -10, 0, () => drawSide(d, teu));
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
console.log("ALL EP25 CLIPS DONE!");
