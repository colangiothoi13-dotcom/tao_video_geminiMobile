import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { once } from "node:events";
import {
  prepare, cast, body, solve, person, pencil,
  ease, smooth, pulse, bell, mix, C, S,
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

function drawActor(D, p, stageX, stageY, scale = 1.24, flipX = false, shadow = true, extraFront = null) {
  const { g, oval } = D;
  if (shadow) oval(stageX, stageY + 6, 58 * scale, 10 * scale, "rgba(2, 6, 23, 0.30)");
  g.save();
  g.translate(stageX, stageY);
  g.scale(flipX ? -scale : scale, scale);
  const j = solve(p);
  person(D, p, j);
  if (extraFront) extraFront(j);
  g.restore();
  return j;
}

function drawSweatDrop(D, headPos, slide = 0, scale = 1.0, side = -1) {
  const { tr, path: pth, dot } = D;
  const sx = headPos[0] + 64 * side;
  const sy = headPos[1] - 18 + slide * 24;
  tr(sx, sy, 0, () => {
    pth([[0, -16], [12, 2, 10, 14, 0, 16], [-10, 14, -12, 2, 0, -16]], "#181512", 3.5, "#67d2f0", true);
    dot(-3, 4, 3.2, "#ffffff");
  }, scale);
}

function drawTable(D, cx, topY, w = 520, h = 230) {
  const { box } = D;
  box(cx - w / 2 + 34, topY + 28, 28, h, "#5c3d2e", 4, "#27170e", 5);
  box(cx + w / 2 - 62, topY + 28, 28, h, "#5c3d2e", 4, "#27170e", 5);
  box(cx - w / 2, topY, w, 34, "#a47148", 10, "#3b2314", 6);
  box(cx - w / 2 + 8, topY + 6, w - 16, 10, "rgba(255,237,213,0.28)", 4);
}

function drawMoneyBox(D, x, y, s = 1, open = true, full = false) {
  const { tr, box, oval, label } = D;
  tr(x, y, 0, () => {
    box(-74, -44, 148, 88, "#0f766e", 12, "#042f2e", 6);
    if (full) {
      oval(-26, -46, 22, 12, "#facc15", "#713f12", 3);
      oval(0, -52, 24, 13, "#fde047", "#713f12", 3);
      oval(28, -46, 22, 12, "#facc15", "#713f12", 3);
    }
    if (open) {
      tr(-70, -48, -0.58, () => box(0, -18, 144, 20, "#14b8a6", 6, "#042f2e", 5));
    } else {
      box(-80, -58, 160, 22, "#14b8a6", 8, "#042f2e", 5);
    }
    label("TIỀN", 0, 6, 30, "#fef08a");
  }, s);
}

function drawMoneyBag(D, x, y, s = 1, ring = false) {
  const { g, tr, oval, path: pth, label } = D;
  tr(x, y, 0, () => {
    pth([[-28, -46], [28, -46], [18, -76], [-18, -76], [-28, -46]], "#451a03", 5, "#eab308", true);
    oval(0, 0, 56, 54, "#facc15", "#451a03", 6);
    label("TIỀN", 0, 6, 26, "#451a03");
    pth([[-18, -46], [18, -46]], "#713f12", 8);
  }, s);
  if (ring) {
    g.save();
    g.setLineDash([14, 10]);
    oval(x, y, 86 * s, 82 * s, null, "#ef4444", 8);
    g.restore();
  }
}

function drawHairDryer(D, x, y, s = 1, rot = 0) {
  const { tr, box, oval, path: pth } = D;
  tr(x, y, rot, () => {
    box(-18, 10, 28, 72, "#f43f5e", 8, "#4c0519", 5);
    box(-62, -24, 106, 46, "#fb7185", 18, "#4c0519", 5);
    box(38, -20, 24, 38, "#1e293b", 6, "#020617", 4);
    oval(-48, -1, 14, 14, "#334155", "#020617", 3);
    pth([[-4, 82], [-18, 128], [16, 152]], "#475569", 6);
  }, s);
}

function drawBook(D, x, y, s = 1, closed = false) {
  const { tr, box, path: pth } = D;
  tr(x, y, 0, () => {
    if (closed) {
      box(-48, -62, 96, 124, "#2563eb", 10, "#1e3a8a", 6);
      box(-32, -38, 64, 14, "#bfdbfe", 4);
      pth([[-38, -62], [-38, 62]], "#1e3a8a", 6);
    } else {
      box(-92, -54, 92, 108, "#fef3c7", 8, "#1e3a8a", 5);
      box(0, -54, 92, 108, "#fffbeb", 8, "#1e3a8a", 5);
      pth([[0, -54], [0, 54]], "#1e3a8a", 6);
      pth([[-70, -26], [-20, -26]], "#94a3b8", 4);
      pth([[-70, 0], [-20, 0]], "#94a3b8", 4);
      pth([[20, -26], [70, -26]], "#94a3b8", 4);
      pth([[20, 0], [70, 0]], "#94a3b8", 4);
    }
  }, s);
}

function drawBeamCone(D, fx, fy, tx, ty, spread = 240, alpha = 0.28) {
  const { g } = D;
  const dx = tx - fx;
  const dy = ty - fy;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * spread;
  const ny = (dx / len) * spread;
  const grad = g.createLinearGradient(fx, fy, tx, ty);
  grad.addColorStop(0, `rgba(254, 249, 195, ${alpha * 1.45})`);
  grad.addColorStop(0.65, `rgba(254, 240, 138, ${alpha})`);
  grad.addColorStop(1, "rgba(254, 240, 138, 0.04)");
  g.save();
  g.beginPath();
  g.moveTo(fx, fy);
  g.lineTo(tx + nx, ty + ny);
  g.lineTo(tx - nx, ty - ny);
  g.closePath();
  g.fillStyle = grad;
  g.fill();
  g.restore();
}

function drawFlashlight(D, x, y, rot = 0, s = 1) {
  const { tr, box, oval } = D;
  tr(x, y, rot, () => {
    box(-48, -14, 72, 28, "#334155", 6, "#020617", 4);
    box(20, -24, 26, 48, "#475569", 6, "#020617", 4);
    oval(46, 0, 8, 22, "#fef08a", "#ca8a04", 3);
  }, s);
}

function drawPill(D, txt, cx, cy, bg = "#0f172a", fg = "#fef08a", border = "#fef08a", size = 34) {
  const { box, label } = D;
  const w = Math.max(220, txt.length * (size * 0.62) + 52);
  box(cx - w / 2, cy - size * 0.85, w, size * 1.7, bg, 999, border, 5);
  label(txt, cx, cy + 4, size, fg);
}

function drawVectorX(D, x, y, r = 46, col = "#ef4444", w = 14) {
  D.path([[x - r, y - r], [x + r, y + r]], col, w);
  D.path([[x + r, y - r], [x - r, y + r]], col, w);
}

function drawWarmRoomOverlay(D, alpha) {
  if (alpha <= 0.01) return;
  const { g, box } = D;
  g.save();
  g.globalAlpha = alpha;
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, "#fde68a");
  grad.addColorStop(0.55, "#fef3c7");
  grad.addColorStop(1, "#fffbeb");
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  g.fillStyle = "#d6b58f";
  g.fillRect(0, 960, W, 250);
  box(0, 1210, W, 720, "#c8a27a", 0, "#8a643d", 8);
  const lamp = g.createRadialGradient(540, 260, 40, 540, 420, 680);
  lamp.addColorStop(0, "rgba(255,251,235,0.85)");
  lamp.addColorStop(1, "rgba(254,240,138,0)");
  g.fillStyle = lamp;
  g.fillRect(0, 0, W, H);
  g.restore();
}

function renderClip(sceneId, dur, drawFn) {
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");
  const fps = 30;
  const frames = Math.max(1, Math.round(dur * fps));
  const outPath = path.join(OUT_CLIPS, `${sceneId}.webm`);

  return new Promise((resolve, reject) => {
    const ff = spawn(FFMPEG, [
      "-y", "-hide_banner", "-loglevel", "error",
      "-f", "rawvideo", "-pix_fmt", "rgba",
      "-s", `${W}x${H}`, "-r", String(fps), "-i", "-",
      "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p",
      "-b:v", "0", "-crf", "27", "-deadline", "realtime", "-cpu-used", "6", "-auto-alt-ref", "0", "-an",
      outPath,
    ]);
    ff.on("error", reject);
    ff.stderr.on("data", (d) => process.stderr.write(d));
    const done = new Promise((res) => ff.on("close", res));

    (async () => {
      for (let i = 0; i < frames; i++) {
        const t = i / fps;
        ctx.clearRect(0, 0, W, H);
        const D = pencil(ctx);
        drawFn(D, t, dur);
        const buf = canvas.data();
        if (!ff.stdin.write(buf)) await once(ff.stdin, "drain");
      }
      ff.stdin.end();
      const rc = await done;
      if (rc !== 0) reject(new Error(`${sceneId} ffmpeg rc=${rc}`));
      else {
        console.log(`Rendered ${sceneId}.webm (${frames}f, ${dur.toFixed(3)}s)`);
        resolve();
      }
    })().catch(reject);
  });
}

const SCENES = {
  sh01_blackout_box_macro(D, t) {
    const sweep = smooth(t, 0.25, 1.35);
    const lightning = pulse(t, 0.15, 0.25, 0.40, 0.62);
    if (lightning > 0.02) {
      D.g.fillStyle = `rgba(226, 232, 240, ${0.26 * lightning})`;
      D.g.fillRect(0, 0, W, H);
    }
    drawTable(D, 540, 1110, 720, 290);
    drawMoneyBox(D, 540, 1055, 1.95, true, false);
    drawBeamCone(D, -60, 420, mix(240, 540, sweep), 1040, 260, 0.34);
    const pillA = smooth(t, 1.55, 1.95);
    if (pillA > 0.02) {
      D.g.save();
      D.g.globalAlpha = pillA;
      drawPill(D, "TRỐNG TRƠN!", 540, 620, "#7f1d1d", "#fef08a", "#ef4444", 44);
      D.g.restore();
    }
  },

  sh02_kinh_flashlight_ots(D, t) {
    const sweepX = mix(180, 900, (S(t * 1.9 - 0.8) + 1) * 0.5);
    drawBeamCone(D, 315, 1185, sweepX, 820, 230, 0.28);
    const teu = body(0, t); teu.f = { open: 60, brow: -25, smile: 0 };
    const na = body(2, t); na.A = [-66, -135]; na.B = [66, -135]; na.f = { open: 62, smile: 15 };
    const tep = body(3, t); tep.f = { open: 68, brow: -20, smile: -20 };
    D.g.save();
    D.g.globalAlpha = 0.88;
    drawActor(D, teu, 495, 1140, 0.78, false, true);
    drawActor(D, na, 700, 1135, 0.78, false, true);
    drawActor(D, tep, 905, 1140, 0.78, true, true);
    D.g.restore();
    const kinh = body(1, t); kinh.A = [58, -165]; kinh.f = { open: 62, smile: 12 };
    drawActor(D, kinh, 185, 1520, 2.25, false, false);
    drawFlashlight(D, 310, 1185, -0.36 + (sweepX - 540) * 0.0005, 1.35);
    const badge = smooth(t, 1.4, 1.75);
    if (badge > 0.02) {
      D.g.save();
      D.g.globalAlpha = badge;
      drawPill(D, "AI LẤY?", 585, 420, "#0f172a", "#fef08a", "#38bdf8", 42);
      D.g.restore();
    }
  },

  sh03_teu_beam_sweep(D, t) {
    drawBeamCone(D, 1120, 620, 500, 990, 290, 0.30);
    const teu = body(0, t);
    const yawn = pulse(t, 0.65, 1.15, 2.15, 2.75);
    teu.tilt = -8 * yawn;
    teu.B = [mix(70, 22, yawn), mix(-110, -225, yawn)];
    teu.f = { open: Math.round(mix(55, 6, yawn)), mouth: Math.round(85 * yawn), smile: 10, brow: -15 };
    drawActor(D, teu, 520, 1345, 1.54, false, true);
    drawPill(D, "TẾU: ĐANG NGỦ", 520, 460, "#1e293b", "#e0f2fe", "#38bdf8", 34);
    const zz = (t * 0.8) % 1;
    D.label("Z", 675 + zz * 35, 760 - zz * 70, 48, "rgba(186,230,253,0.85)");
    D.label("z", 715 + zz * 45, 710 - zz * 95, 36, "rgba(186,230,253,0.7)");
  },

  sh04_teu_dark_cu(D, t) {
    drawBeamCone(D, 1080, 540, 540, 880, 320, 0.28);
    const teu = body(0, t);
    const rub = smooth(t, 0.3, 1.0);
    teu.B = [mix(65, 42, rub), mix(-120, -242, rub)];
    teu.f = { open: Math.round(35 + 25 * Math.abs(S(t * 2.5))), brow: -15, smile: 12 };
    drawActor(D, teu, 540, 1525, 2.25, false, false);
    drawPill(D, "KHÔNG NGHE GÌ", 540, 390, "#0f172a", "#bae6fd", "#38bdf8", 36);
  },

  sh05_na_sofa_beam(D, t) {
    drawBeamCone(D, -120, 620, 540, 990, 290, 0.30);
    const na = body(2, t);
    na.A = [-66, -135];
    na.B = [84, -165];
    na.f = { open: 64, smile: 38, brow: 10 };
    drawActor(D, na, 510, 1345, 1.52, false, true);
    drawBook(D, 675, 1075, 0.92, false);
    drawPill(D, "NA: ĐỌC SÁCH", 540, 460, "#1e293b", "#fef9c3", "#facc15", 34);
  },

  sh06_na_book_close(D, t) {
    drawBeamCone(D, -60, 420, 540, 980, 340, 0.32);
    const closed = t >= 1.15;
    const slam = bell(t, 1.15, 0.16);
    drawBook(D, 540, 980, 2.85 + 0.12 * slam, closed);
    if (closed) {
      drawPill(D, "GẤP SÁCH CHỜ ĐIỆN", 540, 560, "#064e3b", "#d1fae5", "#34d399", 36);
    }
  },

  sh07_tep_beam_nervous(D, t) {
    drawBeamCone(D, -100, 560, 540, 990, 290, 0.32);
    const jump = bell(t, 0.35, 0.25);
    const tep = body(3, t);
    tep.y = -105 - 24 * jump;
    tep.lean = -5;
    tep.A = [-62, -110];
    tep.B = [84, -185];
    tep.behind = [true, false];
    tep.f = { open: 84, brow: -30, smile: -18, look: -35 };
    const j = drawActor(D, tep, 520, 1345, 1.52, false, true);
    drawHairDryer(D, 668, 1005 - 24 * jump, 1.02, -0.35 + S(t * 9) * 0.08);
    drawSweatDrop(D, [520 + j.H[0] * 1.52, 1345 + j.H[1] * 1.52], (t * 0.9) % 1, 1.18, 1);
    drawPill(D, "TÉP: BẬT MÁY SẤY?!", 540, 445, "#7f1d1d", "#fef08a", "#ef4444", 34);
  },

  sh08_tep_sweat_cu(D, t) {
    drawBeamCone(D, -100, 500, 540, 860, 320, 0.30);
    const tep = body(3, t);
    tep.tilt = S(t * 3.5) * 5;
    tep.B = [82, -195];
    tep.f = { open: 88, look: Math.round(S(t * 4.5) * 60), brow: -35, smile: -32, mouth: 28 };
    const j = drawActor(D, tep, 510, 1525, 2.25, false, false);
    drawHairDryer(D, 745, 1045, 1.35, -0.4 + S(t * 11) * 0.12);
    drawSweatDrop(D, [510 + j.H[0] * 2.25, 1525 + j.H[1] * 2.25], (t * 1.1) % 1, 1.55, -1);
  },

  sh09_challenge_3panel(D, t) {
    const spots = [
      { cx: 195, cy: 1020, idx: 0, tag: "TẾU", sub: "NGỦ" },
      { cx: 540, cy: 1020, idx: 2, tag: "NA", sub: "SÁCH" },
      { cx: 885, cy: 1020, idx: 3, tag: "TÉP", sub: "MÁY SẤY" },
    ];
    for (const sp of spots) {
      drawBeamCone(D, sp.cx, 180, sp.cx, sp.cy + 180, 130, 0.24);
      const p = body(sp.idx, t);
      p.f = { open: 66, smile: sp.idx === 3 ? -22 : 25 };
      drawActor(D, p, sp.cx, 1265, 0.96, false, true);
      drawPill(D, sp.tag, sp.cx, 540, "#0f172a", "#fef08a", "#38bdf8", 30);
      drawPill(D, sp.sub, sp.cx, 625, "#1e293b", "#e2e8f0", "#64748b", 26);
    }
    drawPill(D, "AI ĐANG NÓI DỐI?", 540, 355, "#7f1d1d", "#fef08a", "#ef4444", 38);
  },

  sh10_countdown_321(D, t) {
    drawBeamCone(D, 540, 0, 540, 1200, 420, 0.22);
    const num = t < 1.24 ? "3" : t < 2.38 ? "2" : "1";
    const localT = t < 1.24 ? t : t < 2.38 ? t - 1.24 : t - 2.38;
    const pop = 1 + 0.35 * Math.exp(-localT * 9);
    const bgCol = num === "3" ? "#0284c7" : num === "2" ? "#f59e0b" : "#ef4444";
    D.tr(540, 820, 0, () => {
      D.oval(0, 0, 195, 195, bgCol, "#fef08a", 16);
      D.label(num, 0, 18, 210, "#ffffff");
    }, pop);
    const teu = body(0, t); teu.f = { open: 60, smile: 15 };
    const tep = body(3, t); tep.f = { open: 90, brow: -38, smile: -32 };
    drawActor(D, teu, 210, 1365, 0.96, false, false);
    drawActor(D, tep, 870, 1365, 0.96, true, false);
  },

  sh11_kinh_point_tep(D, t) {
    const beamT = smooth(t, 0.2, 0.55);
    drawBeamCone(D, 330, 1140, mix(540, 820, beamT), 920, 210, 0.38);
    const tep = body(3, t);
    tep.lean = -8;
    tep.f = { open: 96, brow: -50, mouth: 72, smile: -48 };
    drawActor(D, tep, 800, 1265, 1.38, true, true);
    const kinh = body(1, t);
    kinh.A = [76, -185];
    kinh.f = { open: 62, smile: 45, skew: 22 };
    drawActor(D, kinh, 200, 1520, 2.15, false, false);
    drawFlashlight(D, 330, 1145, -0.30, 1.25);
    if (t > 0.35) {
      drawPill(D, "CHÍNH LÀ TÉP!", 585, 445, "#7f1d1d", "#fef08a", "#ef4444", 44);
    }
  },

  sh12_dryer_outlet_ecu(D, t) {
    D.box(340, 620, 400, 420, "#cbd5e1", 28, "#334155", 10);
    D.oval(540, 830, 125, 125, "#e2e8f0", "#475569", 8);
    D.box(482, 808, 28, 46, "#0f172a", 8);
    D.box(570, 808, 28, 46, "#0f172a", 8);
    drawHairDryer(D, 250, 990, 1.45, -0.35);
    D.path([[270, 1085], [380, 1210], [540, 1150], [540, 930]], "#64748b", 12);
    const xa = smooth(t, 0.25, 0.55);
    if (xa > 0.02) {
      D.g.save();
      D.g.globalAlpha = xa;
      drawVectorX(D, 540, 830, 130, "#ef4444", 22);
      D.g.restore();
    }
    drawPill(D, "MẤT ĐIỆN — 0V!", 540, 470, "#7f1d1d", "#fef08a", "#ef4444", 42);
  },

  sh13_lights_on_reveal(D, t) {
    const lit = smooth(t, 1.16, 1.28);
    drawWarmRoomOverlay(D, lit);
    drawTable(D, 540, 1165, 290, 175);
    drawMoneyBox(D, 540, 1125, 0.88, true, false);
    const teu = body(0, t); teu.f = { open: Math.round(62 + 30 * lit), mouth: Math.round(50 * lit), smile: 10 };
    const na = body(2, t); na.f = { open: 64, smile: Math.round(65 * lit + 20) };
    const tep = body(3, t); tep.f = { open: 95, brow: Math.round(-45 * lit), mouth: Math.round(78 * lit), smile: -35 };
    const kinh = body(1, t); kinh.f = { open: 64, smile: Math.round(70 * lit) };
    drawActor(D, teu, 130, 1345, 0.98, false, true);
    drawActor(D, na, 305, 1335, 0.98, false, true);
    drawActor(D, tep, 775, 1335, 1.00, true, true);
    drawActor(D, kinh, 950, 1345, 0.98, true, true);
    if (lit > 0.5) {
      drawPill(D, "ĐÈN SÁNG BỪNG!", 540, 390, "#ca8a04", "#fffbeb", "#fef08a", 40);
    } else {
      drawPill(D, "CẠCH...!", 540, 390, "#0f172a", "#fef08a", "#38bdf8", 40);
    }
  },

  sh14_money_bag_busted(D, t) {
    const ring = smooth(t, 0.25, 0.55);
    const tep = body(3, t);
    tep.A = [-72, -135];
    tep.B = [66, -130];
    tep.f = { open: 96, brow: -50, mouth: 80, smile: -45 };
    const j = drawActor(D, tep, 455, 1355, 1.56, false, true);
    drawMoneyBag(D, 650, 1185, 1.45, ring > 0.4);
    drawSweatDrop(D, [455 + j.H[0] * 1.56, 1355 + j.H[1] * 1.56], (t * 1.2) % 1, 1.25, -1);
    drawPill(D, "TÚI TIỀN LỘ RỒI!", 540, 420, "#7f1d1d", "#fef08a", "#ef4444", 42);
  },

  sh15_tep_returns_box(D, t) {
    const beatScratch = t < 1.85;
    const putU = smooth(t, 1.85, 2.75);
    const tep = body(3, t);
    if (beatScratch) {
      tep.A = [-24, -285 + S(t * 14) * 8];
      tep.behind = [true, false];
      tep.B = [55, -120];
      tep.f = { open: 55, brow: -25, smile: 32, arch: 40 };
    } else {
      tep.A = [-30, mix(-135, -165, putU)];
      tep.B = [68, mix(-135, -165, putU)];
      tep.f = { open: 62, smile: 42 };
    }
    const j = drawActor(D, tep, 540, 1315, 1.42, false, true);
    if (beatScratch) drawSweatDrop(D, [540 + j.H[0] * 1.42, 1315 + j.H[1] * 1.42], (t * 0.9) % 1, 1.15, 1);
    drawTable(D, 540, 1170, 560, 260);
    const bx = mix(605, 540, putU);
    const by = mix(1110, 1124, putU);
    drawMoneyBox(D, bx, by, 1.25, false, true);
  },

  sh16_warm_ending(D, t) {
    drawTable(D, 540, 1190, 290, 175);
    drawMoneyBox(D, 540, 1149, 0.88, false, true);
    const teu = body(0, t); teu.B = [88, -245 + S(t * 7) * 18]; teu.f = { open: 66, smile: 76, arch: 45 };
    const na = body(2, t); na.A = [-66, -135]; na.f = { open: 64, smile: 68 };
    const tep = body(3, t); tep.A = [-26, -285]; tep.behind = [true, false]; tep.f = { open: 58, smile: 35, arch: 30 };
    const kinh = body(1, t); kinh.A = [-28, -250]; kinh.f = { open: 62, smile: 72 };
    drawActor(D, teu, 130, 1355, 0.98, false, true);
    drawActor(D, na, 305, 1345, 0.98, false, true);
    drawActor(D, tep, 775, 1345, 0.98, true, true);
    drawActor(D, kinh, 950, 1355, 0.98, true, true);
  },
};

const filter = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (filter.length && !filter.includes(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP04 CINEMA CLIPS DONE!");
