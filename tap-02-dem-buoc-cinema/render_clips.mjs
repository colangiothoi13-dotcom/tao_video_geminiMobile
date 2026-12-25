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

function applyV3Gait(p, phase, kind = "chay") {
  const running = kind === "chay" || kind === "rut";
  const T = ((phase / tau) % 1 + 1) % 1;
  const a2 = C(phase);
  const m = running ? 67 : 46;
  const foot = (t2) => {
    const z = t2 % 1;
    const b2 = running ? 0.36 : 0.5;
    return z < b2
      ? [m * (1 - (2 * z) / b2), -7]
      : [-m * C((pi * (z - b2)) / (1 - b2)), -7 - (running ? 60 : 23) * S((pi * (z - b2)) / (1 - b2))];
  };
  p.y = -105 + (running ? 13 : 5) * C(2 * phase);
  p.lean = running ? 12 : 4;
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

function drawSweatDrop(D, headPos, slide = 0, scale = 1.0, side = -1) {
  const { tr, path: pth, dot } = D;
  const sx = headPos[0] + 64 * side;
  const sy = headPos[1] - 18 + slide * 24;
  tr(sx, sy, 0, () => {
    pth([[0, -16], [12, 2, 10, 14, 0, 16], [-10, 14, -12, 2, 0, -16]], "#181512", 3.5, "#67d2f0", true);
    dot(-3, 4, 3.2, "#ffffff");
  }, scale);
}

function drawBench(D, cx, baseY, s = 1) {
  const { tr, box } = D;
  tr(cx, baseY, 0, () => {
    box(-130, -40, 18, 40, "#475569", 4, "#1e293b", 4);
    box(112, -40, 18, 40, "#475569", 4, "#1e293b", 4);
    box(-150, -56, 300, 22, "#a47148", 8, "#3b2314", 5);
    box(-145, -106, 290, 22, "#b08968", 8, "#3b2314", 5);
  }, s);
}

function drawSmartWatch(D, cx, cy, s = 1, text = "0", sub = "BƯỚC", lit = false, peel = 0, press = 0) {
  const { tr, box, oval, label, path: pth } = D;
  tr(cx, cy, 0, () => {
    // Band
    box(-52, -230, 104, 460, "#1e293b", 26, "#020617", 8);
    // Side power button
    box(118 - press * 14, -36, 28, 72, lit ? "#22c55e" : "#ef4444", 10, "#020617", 6);
    // Watch body
    box(-128, -148, 256, 296, "#334155", 52, "#020617", 10);
    // Screen
    box(-102, -120, 204, 240, lit ? "#0284c7" : "#0f172a", 34, lit ? "#7dd3fc" : "#1e293b", 6);
    if (lit) {
      oval(0, -10, 74, 74, "rgba(186,230,253,0.22)");
      label(text, 0, -16, 106, "#fef08a");
      label(sub, 0, 68, 30, "#e0f2fe");
    } else if (peel < 0.05) {
      label(text, 0, -16, 106, "#cbd5e1");
      label(sub, 0, 68, 30, "#94a3b8");
    }
    // Clear nylon sticker peeling off cleanly to the right
    if (peel > 0.01) {
      tr(peel * 185, -peel * 75, peel * 0.36, () => {
        box(-98, -116, 196, 232, "rgba(226,232,240,0.48)", 32, "#f8fafc", 5);
        pth([[-70, -85], [40, -10]], "rgba(255,255,255,0.65)", 10);
        label("0", 0, -16, 106, "#475569");
        label("IN SẴN", 0, 68, 26, "#334155");
      }, 1);
    }
  }, s);
}

function drawPill(D, txt, cx, cy, bg = "#0f172a", fg = "#fef08a", border = "#fef08a", size = 34) {
  const { box, label } = D;
  const w = Math.max(220, txt.length * (size * 0.62) + 52);
  box(cx - w / 2, cy - size * 0.85, w, size * 1.7, bg, 999, border, 5);
  label(txt, cx, cy + 4, size, fg);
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
  sh01_park_sprint_hook(D, t) {
    drawBench(D, mix(960, -80, t / 3.9), 1245, 1.05);
    const tep = body(3, t);
    applyV3Gait(tep, t * 9.5, "chay");
    tep.f = { open: 80, brow: -25, mouth: 45, smile: -10 };
    const j = drawActor(D, tep, mix(260, 560, smooth(t, 0, 2.5)), 1345, 1.38, false, true);
    drawSweatDrop(D, [mix(260, 560, smooth(t, 0, 2.5)) + j.H[0] * 1.38, 1345 + j.H[1] * 1.38], (t * 1.3) % 1, 1.15, -1);
    drawPill(D, "30 PHÚT — 0 BƯỚC!", 540, 420, "#0f172a", "#fef08a", "#ef4444", 38);
  },

  sh02_watch_zero_ecu(D, t) {
    drawSmartWatch(D, 540, 960, 2.05, "0", "BƯỚC", false, 0, 0);
    drawPill(D, "HỎNG THẬT RỒI?", 540, 390, "#7f1d1d", "#fef08a", "#ef4444", 40);
  },

  sh03_halfhour_handoff(D, t) {
    drawBench(D, 540, 1255, 1.12);
    const na = body(2, t);
    na.B = [88, -165];
    na.f = { open: 64, smile: 62 };
    const tep = body(3, t);
    tep.A = [-70, -165];
    tep.f = { open: 80, smile: 72, arch: 40 };
    drawActor(D, tep, 350, 1345, 1.28, false, true);
    drawActor(D, na, 735, 1345, 1.28, true, true);
    D.box(508, 1082, 64, 72, "#334155", 14, "#020617", 4);
  },

  sh04_tep_snatch_run(D, t) {
    drawBench(D, 250, 1245, 1.0);
    const na = body(2, t);
    na.A = [84, -195];
    na.f = { open: 82, mouth: 40, smile: -15 };
    drawActor(D, na, 240, 1345, 1.24, false, true);
    const runX = mix(420, 980, smooth(t, 0.2, 2.4));
    const tep = body(3, t);
    applyV3Gait(tep, t * 11.0, "chay");
    tep.f = { open: 76, smile: 75, arch: 55 };
    drawActor(D, tep, runX, 1345, 1.26, false, true);
  },

  sh05_park_lap_sweat(D, t) {
    const bx = 1180 - ((t * 420) % 1500);
    drawBench(D, bx, 1245, 1.0);
    const bgChu = body(4, t);
    applyV3Gait(bgChu, t * 4.5, "di");
    D.g.save(); D.g.globalAlpha = 0.65;
    drawActor(D, bgChu, 1020 - ((t * 140) % 1200), 1215, 0.72, true, false);
    D.g.restore();
    const tep = body(3, t);
    applyV3Gait(tep, t * 11.5, "chay");
    tep.f = { open: 82, mouth: 55, brow: -25, smile: -15 };
    const j = drawActor(D, tep, 520, 1355, 1.44, false, true);
    drawSweatDrop(D, [520 + j.H[0] * 1.44, 1355 + j.H[1] * 1.44], (t * 1.8) % 1, 1.22, -1);
    drawSweatDrop(D, [520 + j.H[0] * 1.44, 1355 + j.H[1] * 1.44], ((t * 1.8) + 0.5) % 1, 1.0, 1);
  },

  sh06_stop_check_zero(D, t) {
    const tep = body(3, t);
    tep.tilt = 14 * smooth(t, 0.25, 0.8);
    tep.B = [48, -165];
    tep.f = { open: 90, look: 20, mouth: 55, brow: -38, smile: -30 };
    drawActor(D, tep, 450, 1520, 2.05, false, false);
    drawSmartWatch(D, 740, 1080, 0.88, "0", "BƯỚC", false, 0, 0);
  },

  sh07_jump_shake_ms(D, t) {
    const hop = Math.abs(S(t * 9.5));
    const tep = body(3, t);
    tep.y = -105 - 95 * hop;
    tep.A = [-78, -245 + hop * 40];
    tep.B = [78, -245 + hop * 40];
    tep.f = { open: 86, mouth: 45, brow: -25, smile: -15 };
    drawActor(D, tep, 540, 1345, 1.42, false, true);
    drawPill(D, "LẮC MẠNH!", 540, 420, "#0284c7", "#fef08a", "#bae6fd", 38);
  },

  sh08_wrist_still_zero_ecu(D, t) {
    const sh = S(t * 28) * 18;
    drawSmartWatch(D, 540 + sh, 960 + S(t * 19) * 8, 2.05, "0", "BƯỚC", false, 0, 0);
    drawPill(D, "VẪN ĐỨNG IM SỐ 0!", 540, 390, "#7f1d1d", "#fef08a", "#ef4444", 38);
  },

  sh09_accuse_na_ms(D, t) {
    const tep = body(3, t);
    tep.B = [88, -175];
    tep.f = { open: 86, brow: -45, mouth: 42, smile: -42 };
    const na = body(2, t);
    na.A = [-66, -135]; na.B = [66, -135];
    na.f = { open: 62, smile: 28, skew: 22 };
    drawActor(D, tep, 310, 1345, 1.32, false, true);
    drawActor(D, na, 770, 1345, 1.32, true, true);
  },

  sh10_na_smirk_point_ots(D, t) {
    const na = body(2, t);
    na.A = [-66, -135];
    na.B = [mix(66, -86, smooth(t, 1.4, 2.0)), mix(-135, -185, smooth(t, 1.4, 2.0))];
    na.f = { open: 58, arch: 28, smile: 55, skew: 35, look: -25 };
    drawActor(D, na, 635, 1345, 1.54, true, true);
    const tep = body(3, t); tep.f = { open: 72, smile: -18 };
    drawActor(D, tep, 150, 1525, 2.15, false, false);
    drawSmartWatch(D, 360, 1110, 0.72, "0", "BƯỚC", false, 0, 0);
  },

  sh11_peel_nylon_ecu(D, t) {
    const peel = smooth(t, 0.55, 2.55);
    drawSmartWatch(D, 540, 960, 2.05, "0", "BƯỚC", false, peel, 0);
    drawPill(D, "BÓC MIẾNG DÁN!", 540, 390, "#0284c7", "#ffffff", "#bae6fd", 38);
  },

  sh12_printed_zero_reveal(D, t) {
    // Left: dead black watch screen (no sticker!)
    drawSmartWatch(D, 315, 1015, 1.38, "", "", false, 0.0, 0);
    // Right: separated transparent nylon sticker floating cleanly beside it!
    D.tr(765, 1015 + S(t * 3) * 10, 0.14, () => {
      D.box(-128, -152, 256, 304, "rgba(226,232,240,0.52)", 38, "#f8fafc", 6);
      D.path([[-88, -110], [52, -15]], "rgba(255,255,255,0.65)", 12);
      D.label("0", 0, -22, 136, "#334155");
      D.label("IN SẴN", 0, 88, 34, "#1e293b");
    }, 1);
    drawPill(D, "MÀN HÌNH ĐEN", 315, 515, "#0f172a", "#94a3b8", "#475569", 28);
    drawPill(D, "SỐ 0 IN SẴN!", 765, 515, "#ca8a04", "#fef08a", "#fde047", 28);
  },

  sh13_press_power_on(D, t) {
    const pressed = smooth(t, 2.55, 3.25);
    const lit = t >= 4.05;
    drawSmartWatch(D, 540, 970, 2.05, "0", lit ? "SẴN SÀNG" : "BƯỚC", lit, 0.0, pressed);
    if (!lit && t > 2.4) {
      drawPill(D, "NHẤN GIỮ NÚT NGUỒN!", 540, 395, "#7f1d1d", "#fef08a", "#ef4444", 36);
    } else if (lit) {
      drawPill(D, "SÁNG XANH RỒI!", 540, 395, "#16a34a", "#ffffff", "#dcfce7", 40);
    } else {
      drawPill(D, "CHƯA BẬT NGUỒN!", 540, 395, "#0f172a", "#fef08a", "#38bdf8", 38);
    }
  },

  sh14_tep_shame_scratch(D, t) {
    const tep = body(3, t);
    tep.A = [-24, -285 + S(t * 14) * 8];
    tep.behind = [true, false];
    tep.f = { open: 55, brow: -25, smile: 32, arch: 40 };
    drawActor(D, tep, 540, 1520, 2.18, false, false);
    // Place sweat drop cleanly outside the right temple of Tép's head!
    drawSweatDrop(D, [725, 760], (t * 0.9) % 1, 1.48, 1);
  },

  sh15_run_counting_end(D, t) {
    drawBench(D, 180, 1245, 0.95);
    const na = body(2, t);
    na.B = [88, -245 + S(t * 7) * 18];
    na.f = { open: 66, smile: 78, arch: 48 };
    drawActor(D, na, 210, 1340, 1.15, false, true);
    const tep = body(3, t);
    applyV3Gait(tep, t * 10.5, "chay");
    tep.f = { open: 78, smile: 85, arch: 60 };
    drawActor(D, tep, mix(460, 740, smooth(t, 0, 3.6)), 1345, 1.38, false, true);
    const steps = 1 + Math.floor(t * 3.5);
    drawPill(D, `${steps} BƯỚC!`, 540, 420, "#0284c7", "#fef08a", "#7dd3fc", 46);
  },
};

const filter = process.argv.slice(2);
for (const sc of TIMINGS.scenes) {
  if (filter.length && !filter.includes(sc.id)) continue;
  const fn = SCENES[sc.id];
  if (!fn) throw new Error(`Missing scene renderer: ${sc.id}`);
  await renderClip(sc.id, sc.duration, fn);
}
console.log("ALL EP02 CINEMA CLIPS DONE!");
