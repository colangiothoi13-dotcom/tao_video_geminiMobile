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

function label(d, x, y, text, size, color = "#fef08a", align = "center") {
  const g = d.g;
  g.save();
  g.font = `900 ${size}px Viet, "Be Vietnam Pro", sans-serif`;
  g.fillStyle = color;
  g.textAlign = align;
  g.textBaseline = "middle";
  g.fillText(text, x, y);
  g.restore();
}

function drawKitchenCounter(d, y = -98) {
  d.box(-540, y, 1080, 26, "#f8fafc", 4, "#334155", 2.5);
  d.box(-540, y + 26, 1080, 220, "#cbd5e1", 0, "#475569", 2);
  d.line([-540, y + 8], [540, y + 8], "#ffffff", 2.2);
}

function drawSpoon(d, x, y, angle = 0, type = "steel", s = 1) {
  d.tr(x, y, angle, () => {
    const col = type === "steel" ? "#cbd5e1" : "#b45309";
    const hi = type === "steel" ? "#f8fafc" : "#d97706";
    const stroke = type === "steel" ? "#334155" : "#451a03";
    d.oval(0, 6, 38, 6, "rgba(15,23,42,0.22)");
    // Handle
    d.box(-56, -6, 72, 12, col, 6, stroke, 2.2);
    d.line([-46, -2], [12, -2], hi, 2);
    // Bowl
    d.oval(28, 0, 22, 13, col, stroke, 2.4);
    d.oval(27, -3, 14, 6, hi, "rgba(0,0,0,0)", 0);
  }, s);
}

function drawThermometer(d, x, y, tempText = "22°C", s = 1) {
  d.tr(x, y, 0, () => {
    d.box(-10, -76, 20, 70, "#e2e8f0", 8, "#334155", 2);
    d.box(-5, -52, 10, 44, "#ef4444", 4);
    d.oval(0, -4, 14, 14, "#ef4444", "#334155", 2.2);
    d.box(-42, -118, 84, 34, "#0f172a", 12, "#38bdf8", 2.5);
    label(d, 0, -101, tempText, 18, "#fef08a");
  }, s);
}

function drawPorridgeBowl(d, x, y, steamT = 0, s = 1) {
  d.tr(x, y, 0, () => {
    d.oval(0, 5, 42, 7, "rgba(15,23,42,0.25)");
    d.path([[-38, -26], [-34, 6, 34, 6, 38, -26]], "#451a03", 2.5, "#fef3c7", true);
    d.oval(0, -26, 38, 10, "#fde68a", "#451a03", 2.2);
    d.oval(0, -26, 30, 6.5, "#fef9c3");
    for (let k = -1; k <= 1; k++) {
      const f = (steamT * 0.75 + (k + 1) * 0.33) % 1;
      d.g.save();
      d.g.globalAlpha = 0.65 * S(pi * f);
      const sx = k * 14;
      d.path([[sx, -38 - 32 * f], [sx + 6, -48 - 32 * f, sx - 6, -58 - 32 * f, sx, -68 - 32 * f]], "#ffffff", 2.2);
      d.g.restore();
    }
  }, s);
}

const SCENES = {
  sh01_cold_spoon_yelp_hook(d, t, dur) {
    // Tép grabs steel spoon -> jolts cold -> drops -> picks up wood spoon -> relieved
    const wide = { x: 0, y: -185, scale: 1.95 };
    const mid = { x: -10, y: -190, scale: 2.08 };
    const k = easeIn(t, 0.2, dur * 0.75);
    camera(d, wide, mid, k, () => {
      const steelGrab = t < 2.9;
      const jolt = easeIn(t, 1.25, 1.55) * (1 - easeIn(t, 2.2, 2.7));
      const woodGrab = easeIn(t, 4.4, 5.2);

      const yaw = t < 3.6 ? -30 : 34;
      const f = steelGrab
        ? {
            open: jolt > 0.2 ? 98 : 74,
            brow: jolt > 0.2 ? 85 : 22,
            mouth: jolt > 0.2 ? 78 : 12,
            smile: jolt > 0.2 ? -45 : 18,
            down: 50,
            look: -35,
          }
        : {
            open: 58 * blink(t, 4.8),
            brow: 10,
            smile: 68 * woodGrab + 18 * (1 - woodGrab),
            arch: 50 * woodGrab,
            down: 46,
            look: 38,
          };
      const tep = actor(3, t, yaw, jolt * -6, jolt * -4, f);

      // Draw Tép behind counter
      d.tr(0, -10, 0, () => {
        const jt = solve(tep);
        drawSide(d, tep, jt, { hideArms: [0, 1] });
        drawKitchenCounter(d, -104);

        const reachL = easeIn(t, 0.35, 1.15) * (1 - easeIn(t, 1.8, 2.5));
        const reachR = easeIn(t, 3.8, 4.65);

        const steelPos = [
          -92,
          mix(-110, -158, easeIn(t, 1.1, 1.38) * (1 - easeIn(t, 1.9, 2.4))),
        ];
        const woodPos = [
          94,
          mix(-110, -154, easeIn(t, 4.65, 5.3)),
        ];

        const handLTarget = between(
          [jt.a[0] - 24, jt.a[1] + 44],
          jolt > 0.2 ? [-102, -198] : [steelPos[0] + 6, steelPos[1] - 4],
          Math.max(reachL, jolt)
        );
        const handRTarget = between(
          [jt.b[0] + 24, jt.b[1] + 44],
          [woodPos[0] - 6, woodPos[1] - 4],
          reachR
        );

        const hl = grip(handLTarget, {
          kind: jolt > 0.3 ? "open" : "hold",
          angle: jolt > 0.3 ? -60 : 12,
          size: 0.92,
          close: easeIn(t, 0.95, 1.25) * (1 - easeIn(t, 1.8, 2.0)),
        });
        const hr = grip(handRTarget, {
          kind: "hold",
          angle: 168,
          flip: true,
          size: 0.92,
          close: easeIn(t, 4.45, 4.75),
        });

        hl.back(d);
        drawSpoon(d, steelPos[0], steelPos[1], jolt > 0.2 ? -0.25 : 0, "steel", 1.15);
        armTo(d, jt.a, hl, { bend: -1, elbow: [jt.a[0] - 32, jt.a[1] + 38] });
        hl.front(d);

        hr.back(d);
        drawSpoon(d, woodPos[0], woodPos[1], woodGrab > 0.3 ? 0.14 : 0, "wood", 1.15);
        armTo(d, jt.b, hr, { bend: 1, elbow: [jt.b[0] + 32, jt.b[1] + 38] });
        hr.front(d);

        // Cold yelp label well above head
        if (jolt > 0.18) {
          d.g.save();
          d.g.globalAlpha = Math.min(1, jolt * 1.4);
          drawPill(d, "UI DA! LẠNH!", -60, -455, "#0c4a6e", "#bae6fd", "#38bdf8", 30);
          d.g.restore();
        }
        if (woodGrab > 0.4) {
          drawPill(d, "ÊM ÁI!", 85, -455, "#78350f", "#fef08a", "#f59e0b", 30);
        }
      });
    }, [540, 1020]);
  },

  sh02_touch_compare_cu(d, t) {
    // 7-beat hand close-up: Tép fingers touch steel -> slide across to wood spoon
    const wide = { x: 0, y: -155, scale: 2.35 };
    const tight = frameHands(
      [[-115, -185], [115, -90], [-10, -210], [20, -100]],
      { margin: 22, safeWidth: 0.86, safeHeight: 0.48 }
    );
    const k = easeIn(t, 0.25, 1.35);
    camera(d, wide, tight, k, () => {
      drawKitchenCounter(d, -106);
      drawSpoon(d, -86, -116, 0, "steel", 1.32);
      drawSpoon(d, 86, -116, 0, "wood", 1.32);

      // Tép upper body peeking behind counter
      const lookX = mix(-50, 50, easeIn(t, 1.8, 3.0));
      const tep = actor(3, t, lookX * 0.6, 5, 0, { open: 68, brow: 38, down: 70, look: lookX });
      d.tr(0, -16, 0, () => {
        const jt = solve(tep);
        drawSide(d, tep, jt, { hideArms: [0, 1] });

        // Left arm touches steel spoon on left; right arm touches wood spoon on right (zero chest crossing!)
        const reachL = easeIn(t, 0.35, 1.15) * (1 - easeIn(t, 1.8, 2.35));
        const reachR = easeIn(t, 1.95, 2.75);
        const touchL = easeIn(t, 1.0, 1.35) * (1 - easeIn(t, 1.8, 2.1));
        const touchR = easeIn(t, 2.65, 3.0);

        const hlPos = between([jt.a[0] - 24, jt.a[1] + 44], [-72, -124], reachL);
        const hrPos = between([jt.b[0] + 24, jt.b[1] + 44], [74, -124], reachR);

        const hl = grip(hlPos, { kind: "press", angle: 112, size: 1.04, close: touchL });
        const hr = grip(hrPos, { kind: "press", angle: 68, flip: true, size: 1.04, close: touchR });
        armTo(d, jt.a, hl, { bend: -1, elbow: [jt.a[0] - 34, jt.a[1] + 22] });
        hl.draw(d);
        armTo(d, jt.b, hr, { bend: 1, elbow: [jt.b[0] + 34, jt.b[1] + 22] });
        hr.draw(d);

        // Subtle contact ring only when touching
        if (touchL > 0.45) {
          d.oval(-72, -120, 26 + 8 * S(t * 14), 12, "rgba(56,189,248,0.22)", "#38bdf8", 3);
        }
        if (touchR > 0.45) {
          d.oval(74, -120, 26 + 6 * S(t * 10), 12, "rgba(251,191,36,0.22)", "#f59e0b", 3);
        }
      });
    }, [540, 1020]);
  },

  sh03_thermometer_proof_ms(d, t) {
    // Cô Sáu (5) on right holds thermometer against both spoons -> BOTH read 22°C
    const wide = { x: 0, y: -195, scale: 1.98 };
    const tight = { x: 10, y: -190, scale: 2.15 };
    const k = easeIn(t, 0.4, 2.6);
    camera(d, wide, tight, k, () => {
      const tep = actor(3, t, 46, 0, 0, {
        open: t > 3.6 ? 90 : 68,
        brow: t > 3.6 ? 68 : 24,
        mouth: t > 3.6 ? 48 : 8,
        smile: t > 3.6 ? 12 : 24,
        down: 44,
        look: 48,
      });
      const coSau = actor(5, t, -48, 0, 0, {
        open: 64 * blink(t, 2.5),
        smile: 74,
        arch: 45,
        down: 34,
        look: -48,
      });

      d.tr(-112, -10, 0, () => drawSide(d, tep));
      d.tr(118, -10, 0, () => {
        const jc = solve(coSau);
        drawSide(d, coSau, jc, { hideArms: [0] });

        const checkWood = easeIn(t, 2.1, 2.8);
        const tx = mix(-145, -72, checkWood);
        const ty = -114 + S(t * 6) * 2;
        const h = grip([tx, ty], { kind: "hold", angle: 162, size: 0.94, close: 1 });
        h.back(d);
        drawThermometer(d, tx - 6, ty + 2, "22°C", 0.95);
        armTo(d, jc.a, h, { elbow: [jc.a[0] - 28, jc.a[1] + 34] });
        h.front(d);
      });

      drawKitchenCounter(d, -102);
      drawSpoon(d, -42, -110, 0, "steel", 1.05);
      drawSpoon(d, 44, -110, 0, "wood", 1.05);

      if (t > 3.5) {
        drawPill(d, "CẢ HAI ĐỀU 22°C!", 0, -455, "#0f172a", "#fef08a", "#38bdf8", 30);
      }
    }, [540, 1020]);
  },

  sh04_heat_flow_metal_ecu(d, t) {
    // Science cutaway: warm finger (37°C) touching steel spoon (22°C) -> fast heat arrows!
    drawPill(d, "INOX: DẪN NHIỆT CỰC NHANH", 540, 390, "#0c4a6e", "#bae6fd", "#38bdf8", 32);

    // Steel spoon block
    d.box(160, 910, 760, 220, "#64748b", 28, "#e2e8f0", 7);
    d.box(180, 930, 720, 42, "rgba(255,255,255,0.28)", 16);
    label(d, 540, 1082, "THÌA INOX · 22°C", 40, "#f8fafc");

    // Warm finger above touching spoon
    d.box(435, 580, 210, 340, "#fdba74", 88, "#7c2d12", 7);
    label(d, 540, 735, "TAY", 34, "#7c2d12");
    label(d, 540, 785, "37°C", 38, "#dc2626");

    // Rapid downward heat flow arrows (stop cleanly above label!)
    for (let i = 0; i < 5; i++) {
      const x = 360 + i * 90;
      const f = (t * 1.45 + i * 0.2) % 1;
      const y = mix(850, 1015, f);
      d.g.save();
      d.g.globalAlpha = Math.sin(f * pi);
      d.line([x, y - 30], [x, y + 20], "#f97316", 11);
      d.path([[x - 18, y + 4], [x, y + 26], [x + 18, y + 4]], "#f97316", 10);
      d.g.restore();
    }
    label(d, 540, 1210, "Nhiệt thoát khỏi tay vèo vèo - Cảm giác LẠNH BUỐT", 28, "#7dd3fc");
  },

  sh05_heat_flow_wood_ecu(d, t) {
    drawPill(d, "GỖ: DẪN NHIỆT RẤT CHẬM", 540, 390, "#78350f", "#fef08a", "#f59e0b", 32);

    // Wood spoon block
    d.box(160, 910, 760, 220, "#92400e", 28, "#fde68a", 7);
    for (let i = 0; i < 4; i++) {
      d.line([200, 965 + i * 38], [880, 965 + i * 38], "rgba(69,26,3,0.42)", 4);
    }
    label(d, 540, 1030, "THÌA GỖ · 22°C", 40, "#fef3c7");

    // Warm finger above
    d.box(435, 580, 210, 340, "#fdba74", 88, "#7c2d12", 7);
    label(d, 540, 735, "TAY", 34, "#7c2d12");
    label(d, 540, 785, "37°C", 38, "#dc2626");

    // Slow short wavy arrows trapped near contact
    for (let i = 0; i < 3; i++) {
      const x = 450 + i * 90;
      const f = (t * 0.42 + i * 0.33) % 1;
      const y = mix(895, 955, f);
      d.g.save();
      d.g.globalAlpha = 0.85 * Math.sin(f * pi);
      d.line([x, y - 18], [x, y + 10], "#fbbf24", 9);
      d.path([[x - 13, y], [x, y + 14], [x + 13, y]], "#fbbf24", 8);
      d.g.restore();
    }
    label(d, 540, 1210, "Nhiệt được giữ lại ở da - Tưởng GỖ ẤM HƠN", 28, "#fde68a");
  },

  sh06_same_temp_condition_ms(d) {
    drawPill(d, "ĐIỀU KIỆN ĐỂ ĐÚNG", 540, 410, "#1e293b", "#fef08a", "#22c55e", 34);
    d.box(130, 620, 820, 250, "rgba(56,189,248,0.16)", 26, "#38bdf8", 6);
    label(d, 540, 705, "CÙNG NHIỆT ĐỘ PHÒNG (22°C)", 36, "#bae6fd");
    label(d, 540, 785, "< 37°C (mát hơn bàn tay)", 32, "#f8fafc");

    d.box(130, 930, 820, 220, "rgba(251,191,36,0.16)", 26, "#f59e0b", 6);
    label(d, 540, 1010, "LƯU Ý: NẾU NUNG NÓNG (> 37°C)", 33, "#fde68a");
    label(d, 540, 1085, "Thìa inox sẽ truyền nhiệt ngược lại = BỎNG TAY!", 28, "#fca5a5");
  },

  sh07_porridge_stir_end(d, t) {
    // Tép happily stirs hot porridge with wooden spoon; Cô Sáu laughs softly
    const wide = { x: 0, y: -195, scale: 1.98 };
    const tight = { x: 0, y: -192, scale: 2.08 };
    camera(d, wide, tight, easeIn(t, 0.2, 3.5), () => {
      const tep = actor(3, t, 38, 0, 2 * S(t * 6), {
        open: 46, smile: 84, arch: 65, teeth: 45, look: 40,
      });
      const coSau = actor(5, t, -42, 0, 3 * S(t * 8), {
        open: 34, smile: 90, arch: 85, teeth: 40, look: -44,
      });

      d.tr(-118, -10, 0, () => {
        const jt = solve(tep);
        drawSide(d, tep, jt, { hideArms: [1] });
        const stir = S(t * 5.2) * 16;
        const h = grip([78 + stir, -138], { kind: "hold", angle: 132, flip: true, size: 0.92, close: 1 });
        h.back(d);
        drawSpoon(d, 96 + stir, -124, -62, "wood", 1.0);
        armTo(d, jt.b, h, { elbow: [jt.b[0] + 24, jt.b[1] + 28] });
        h.front(d);
      });
      d.tr(118, -10, 0, () => drawSide(d, coSau));

      drawKitchenCounter(d, -100);
      drawPorridgeBowl(d, -16, -100, t, 1.35);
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
console.log("ALL EP24 CLIPS DONE!");
