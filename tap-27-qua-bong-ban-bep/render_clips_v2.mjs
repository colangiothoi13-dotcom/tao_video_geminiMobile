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

function drawPingPongTable(d, y = -98) {
  // Blue table top with crisp white stripes & black net
  d.box(-540, y, 1080, 22, "#0284c7", 4, "#f8fafc", 3);
  d.box(-540, y + 22, 1080, 14, "#0f172a", 0);
  d.line([-540, y + 11], [540, y + 11], "#f8fafc", 2.5);
  // Table legs
  d.box(-260, y + 36, 18, 120, "#1e293b", 3);
  d.box(242, y + 36, 18, 120, "#1e293b", 3);
  // Net
  d.box(-6, y - 34, 12, 36, "#1e293b", 2, "#f8fafc", 2);
}

function drawPaddle(d, x, y, angle = 0, col = "#dc2626", s = 1) {
  d.tr(x, y, angle, () => {
    d.box(-5, 0, 10, 28, "#b45309", 4, "#451a03", 1.8);
    d.oval(0, -16, 18, 22, col, "#1e293b", 2.2);
  }, s);
}

function drawPingPongBall(d, x, y, dent = 0, s = 1) {
  // dent: 0 = round, 1 = deep dent on upper-right side
  d.tr(x, y, 0, () => {
    if (dent < 0.04) {
      d.oval(0, 0, 18, 18, "#f8fafc", "#334155", 2.5);
      d.oval(-6, -6, 5, 4, "#ffffff");
    } else {
      const k = Math.min(1, dent);
      const r = 18;
      d.g.save();
      d.g.beginPath();
      d.g.arc(0, 0, r, 0.25, 2 * pi - 1.15);
      d.g.quadraticCurveTo(r * (0.85 - 0.92 * k), -r * (0.45 - 0.1 * k), r * Math.cos(0.25), r * Math.sin(0.25));
      d.g.closePath();
      d.g.fillStyle = "#f8fafc";
      d.g.fill();
      d.g.lineWidth = 2.5;
      d.g.strokeStyle = "#334155";
      d.g.stroke();
      d.g.restore();
      d.oval(7 * (1 - 0.55 * k), -6 * (1 - 0.2 * k), 5 * k + 1, 8 * k + 1, "rgba(100,116,139,0.38)");
    }
  }, s);
}

function drawHotBowl(d, cx, baseY, steamT = 0, drawInside) {
  const w = 160;
  const h = 84;
  d.tr(cx, baseY, 0, () => {
    // Ceramic bowl body
    d.path([[-w / 2, -h], [-w / 2 + 18, 0, w / 2 - 18, 0, w / 2, -h]], "#1e293b", 3, "#fef3c7", true);
    // Curved hot water surface inside bowl rim
    d.oval(0, -h + 10, w / 2 - 6, 16, "#7dd3fc", "#0284c7", 2.2);
    if (drawInside) drawInside();
    // Translucent front rim gleam
    d.path([[-w / 2, -h], [-w / 2 + 12, -h + 22, w / 2 - 12, -h + 22, w / 2, -h]], "rgba(254,243,199,0.22)", 2);
    // Gentle rising steam
    for (let k = -1; k <= 1; k++) {
      const f = (steamT * 0.72 + (k + 1) * 0.31) % 1;
      d.g.save();
      d.g.globalAlpha = 0.65 * S(pi * f);
      const sx = k * 34;
      d.path([[sx, -h - 14 - 44 * f], [sx + 8, -h - 28 - 44 * f, sx - 8, -h - 42 - 44 * f, sx, -h - 56 - 44 * f]], "#fef9c3", 3);
      d.g.restore();
    }
  });
}

const SCENES = {
  sh01_step_dent_ball_hook(d, t) {
    // Tếu steps back, accidentally stomps the ball -> horrified! Tép sighs
    const wide = { x: 0, y: -195, scale: 1.90 };
    const tight = { x: -20, y: -175, scale: 2.08 };
    camera(d, wide, tight, easeIn(t, 1.4, 3.6), () => {
      const stomp = easeIn(t, 1.6, 2.35);
      const teu = actor(0, t, 46, -6 * stomp, -4 * stomp, {
        open: stomp > 0.2 ? 98 : 70, brow: stomp > 0.2 ? 88 : 26,
        mouth: stomp > 0.2 ? 74 : 18, smile: stomp > 0.2 ? -42 : 45,
        down: stomp > 0.2 ? 80 : 30, look: 44,
      });
      const tep = actor(3, t, -48, 0, 2 * stomp, {
        open: stomp > 0.2 ? 54 : 68, brow: stomp > 0.2 ? -35 : 22,
        smile: stomp > 0.2 ? -34 : 42, down: stomp > 0.2 ? 68 : 24, look: -48,
      });

      d.box(-540, -14, 1080, 120, "#334155", 0);
      d.tr(-122 + 28 * stomp, -14, 0, () => {
        const jt = solve(teu);
        drawSide(d, teu, jt, { hideArms: [1] });
        const h = grip([78, -162], { kind: "hold", angle: 162, flip: true, size: 0.92, close: 1 });
        h.back(d);
        drawPaddle(d, 86, -162, 20, "#dc2626", 1.15);
        armTo(d, jt.b, h, { elbow: [jt.b[0] + 24, jt.b[1] + 24] });
        h.front(d);
      });

      // Ball right next to Tếu's back foot
      drawPingPongBall(d, -42, -26 + 4 * stomp, stomp, 1.25);

      d.tr(132, -14, 0, () => {
        const jp = solve(tep);
        drawSide(d, tep, jp, { hideArms: [0] });
        const h = grip([-78, -162], { kind: "hold", angle: 18, size: 0.92, close: 1 });
        h.back(d);
        drawPaddle(d, -86, -162, -20, "#2563eb", 1.15);
        armTo(d, jp.a, h, { elbow: [jp.a[0] - 24, jp.a[1] + 24] });
        h.front(d);
      });

      if (stomp > 0.5) {
        drawPill(d, "RẮC! BẸP RỒI!", 0, -455, "#7f1d1d", "#fef08a", "#ef4444", 32);
      }
    }, [540, 1020]);
  },

  sh02_dip_hot_bowl_cu(d, t) {
    // 7-beat hand close-up: Tép pushes dented ball gently under hot water surface
    const wide = { x: 0, y: -150, scale: 2.30 };
    const tight = frameHands(
      [[-100, -225], [100, -70], [0, -140]],
      { margin: 22, safeWidth: 0.85, safeHeight: 0.50 }
    );
    camera(d, wide, tight, easeIn(t, 0.2, 1.6), () => {
      const dip = easeIn(t, 1.0, 2.55);
      const ballY = mix(-206, -124, dip);
      const tep = actor(3, t, -34, 6, 0, { open: 68, smile: 46, down: 68, look: -32 });
      drawHotBowl(d, 0, -52, t, () => {
        drawPingPongBall(d, 0, ballY + 52, 1.0 - 0.12 * easeIn(t, 2.6, 3.6), 1.45);
      });
      d.tr(118, 0, 0, () => {
        const jp = solve(tep);
        drawSide(d, tep, jp, { hideArms: [0] });
        const h = grip([-118, ballY - 22], {
          kind: "press", angle: 92, size: 1.02, close: easeIn(t, 0.9, 1.3),
        });
        armTo(d, jp.a, h, { elbow: [jp.a[0] - 32, jp.a[1] + 18] });
        h.draw(d);
      });
    }, [540, 1020]);
  },

  sh03_dent_pops_out_ecu(d, t) {
    // Extreme close-up inside hot bowl: dent pops smoothly back to perfectly round!
    const pop = easeIn(t, 1.85, 2.35);
    const wiggle = t > 1.2 && t < 1.9 ? S(t * 28) * 3.5 : 0;
    const bounce = t > 2.25 ? -Math.abs(S((t - 2.25) * 6)) * 18 * Math.exp(-(t - 2.25) * 1.4) : 0;

    d.tr(540, 1140, 0, () => {
      drawHotBowl(d, 0, 0, t, () => {
        drawPingPongBall(d, wiggle, -86 + bounce, 1 - pop, 1.65);
      });
    }, 3.1);
    if (pop > 0.72) {
      drawPill(d, "BỤP! TRÒN CĂNG!", 540, 500, "#14532d", "#fef08a", "#4ade80", 36);
    }
  },

  sh04_air_expands_ecu(d, t) {
    drawPill(d, "KHÔNG KHÍ BÊN TRONG GIÃN NỞ", 540, 390, "#4c1d95", "#fef08a", "#c084fc", 31);

    // Cross-section circle representing sealed ping-pong ball
    d.oval(540, 860, 250, 250, "rgba(251,146,60,0.16)", "#f8fafc", 10);

    // Fast bouncing hot air molecules pushing outward (kept outside center label radius!)
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * 2 * pi + t * 1.1;
      const dist = 128 + 78 * (0.5 + 0.5 * S(t * 5.2 + i * 1.3));
      const mx = 540 + Math.cos(ang) * dist;
      const my = 860 + Math.sin(ang) * dist;
      d.dot(mx, my, 18, "#fb923c", "#fef08a", 3);
      // Outward push vector near wall
      const wx = 540 + Math.cos(ang) * 195;
      const wy = 860 + Math.sin(ang) * 195;
      const wx2 = 540 + Math.cos(ang) * 238;
      const wy2 = 860 + Math.sin(ang) * 238;
      d.line([wx, wy], [wx2, wy2], "#fde047", 7);
    }
    label(d, 540, 860, "KHÍ NÓNG", 38, "#fef08a");
    label(d, 540, 1190, "Nóng lên: Hạt khí chạy nhanh, đẩy bật chỗ lõm!", 28, "#e9d5ff");
  },

  sh05_no_crack_condition_ecu(d) {
    drawPill(d, "2 ĐIỀU KIỆN BẮT BUỘC", 540, 390, "#1e1b4b", "#fef08a", "#38bdf8", 34);

    // Card 1: Sealed ball
    d.box(105, 620, 415, 510, "rgba(34,197,94,0.16)", 28, "#22c55e", 7);
    drawPingPongBall(d, 312, 790, 0, 3.8);
    label(d, 312, 950, "VỎ CÒN KÍN", 34, "#86efac");
    label(d, 312, 1015, "Không nứt thủng", 27, "#f8fafc");
    label(d, 312, 1065, "Nước nóng vừa", 27, "#fde68a");

    // Card 2: Cracked ball
    d.box(560, 620, 415, 510, "rgba(239,68,68,0.16)", 28, "#ef4444", 7);
    drawPingPongBall(d, 767, 790, 0.7, 3.8);
    d.path([[742, 755], [768, 790], [750, 825]], "#ef4444", 7);
    label(d, 767, 950, "BỊ NỨT THỦNG", 34, "#fca5a5");
    label(d, 767, 1015, "Khí xì ra ngoài", 27, "#f8fafc");
    label(d, 767, 1065, "Không tự phồng", 27, "#fca5a5");
  },

  sh06_bounce_test_ms(d, t) {
    // Tếu drops ball onto blue ping-pong table -> bounces crisply!
    const wide = { x: 0, y: -195, scale: 1.92 };
    camera(d, wide, wide, 0, () => {
      const cycle = Math.max(0, t - 0.6);
      const bounceY = -114 - Math.abs(S(cycle * 5.2)) * 88 * Math.exp(-cycle * 0.45);
      const teu = actor(0, t, 46, 0, 0, { open: 72, smile: 80, arch: 55, teeth: 38, look: 48, down: 46 });
      const tep = actor(3, t, -46, 0, 0, { open: 68, smile: 76, arch: 48, look: -48, down: 46 });

      drawPingPongTable(d, -96);
      d.tr(-124, -10, 0, () => {
        const jt = solve(teu);
        drawSide(d, teu, jt, { hideArms: [1] });
        const h = grip([84, -196], { kind: "open", angle: 168, flip: true, size: 0.92 });
        armTo(d, jt.b, h, { elbow: [jt.b[0] + 24, jt.b[1] + 22] });
        h.draw(d);
      });
      d.tr(124, -10, 0, () => drawSide(d, tep));

      drawPingPongBall(d, -16, bounceY, 0, 1.15);
      if (t > 1.7) {
        drawPill(d, "TÁCH! TÁCH!", -16, -455, "#0c4a6e", "#fef08a", "#38bdf8", 30);
      }
    }, [540, 1020]);
  },

  sh07_serve_rematch_end(d, t) {
    // High-five & rematch serve at sunset!
    const wide = { x: 0, y: -195, scale: 1.92 };
    const tight = { x: 0, y: -190, scale: 2.02 };
    camera(d, wide, tight, easeIn(t, 0.2, 3.2), () => {
      const slap = easeIn(t, 0.5, 1.15) * (1 - easeIn(t, 1.6, 2.2));
      const teu = actor(0, t, 46, 0, 2 * S(t * 7), { open: 48, smile: 92, arch: 68, teeth: 50, look: 48 });
      const tep = actor(3, t, -46, 0, -2 * S(t * 7), { open: 48, smile: 90, arch: 65, teeth: 45, look: -48 });

      drawPingPongTable(d, -96);
      d.tr(-122, -10, 0, () => {
        const jt = solve(teu);
        drawSide(d, teu, jt, { hideArms: [1] });
        const target = between([82, -172], [116, -242], slap);
        const h = grip(target, { kind: slap > 0.4 ? "open" : "hold", angle: 165, flip: true, size: 0.94, close: slap > 0.4 ? 0 : 1 });
        h.back(d);
        if (slap < 0.35) drawPaddle(d, 90, -172, 18, "#dc2626", 1.1);
        armTo(d, jt.b, h, { elbow: [jt.b[0] + 24, jt.b[1] + 22] });
        h.front(d);
      });
      d.tr(122, -10, 0, () => {
        const jp = solve(tep);
        drawSide(d, tep, jp, { hideArms: [0] });
        const target = between([-82, -172], [-116, -242], slap);
        const h = grip(target, { kind: slap > 0.4 ? "open" : "hold", angle: 15, size: 0.94, close: slap > 0.4 ? 0 : 1 });
        h.back(d);
        if (slap < 0.35) drawPaddle(d, -90, -172, -18, "#2563eb", 1.1);
        armTo(d, jp.a, h, { elbow: [jp.a[0] - 24, jp.a[1] + 22] });
        h.front(d);
      });
      drawPingPongBall(d, S(t * 4.5) * 62, -155 - Math.abs(C(t * 4.5)) * 68, 0, 1.05);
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
console.log("ALL EP27 CLIPS DONE!");
