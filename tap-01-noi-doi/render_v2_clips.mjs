import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { once } from "node:events";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const require = createRequire(path.join(ROOT, "package.json"));
const { createCanvas, loadImage } = require("@napi-rs/canvas");
const FFMPEG = path.join(ROOT, ".tools", "ffbin", "node_modules", "@ffmpeg-installer", "win32-x64", "ffmpeg.exe");

// Build a read-only in-folder ESM bridge from the untouched original hanh-dong.mjs
const origSrc = fs.readFileSync(path.join(ROOT, "hanh-dong.mjs"), "utf8");
const cutIdx = origSrc.indexOf("// cli.mjs\nvar { values: v }");
if (cutIdx < 0) throw new Error("Could not locate cli.mjs split point in hanh-dong.mjs");
const bridgeSrc =
  origSrc.slice(0, cutIdx) +
  "\nexport { cast, prepare, drawHead, body, joints, solve, person, pencil, config, pos, add, ray, ease, smooth, pulse, bell, mix, clamp2, ink2, paper, blue, mint, gold, coral, wood, dark, leaf, aqua, pi, tau, rad, C, S };\n";
const bridgePath = path.join(__dirname, "_engine_bridge.mjs");
fs.writeFileSync(bridgePath, bridgeSrc, "utf8");

const E = await import(pathToFileURL(bridgePath).href);
const {
  cast, prepare, body, joints, solve, person, pencil,
  pos, add, ray, ease, smooth, pulse, bell, mix,
  ink2, paper, blue, mint, gold, coral, wood, dark, leaf, aqua, pi, tau, rad, C, S,
} = E;

// Load all 6 original character PNGs strictly from Dan-nguoi-que/
await prepare(
  cast.map((a) => path.join(ROOT, "Dan-nguoi-que", a.file + ".png")),
  loadImage,
  createCanvas
);

const TIMINGS = JSON.parse(fs.readFileSync(path.join(__dirname, "timings_v2.json"), "utf8"));
const OUT_CLIPS = path.join(__dirname, "hf-project", "assets", "clips_v2");
fs.mkdirSync(OUT_CLIPS, { recursive: true });

const W = 1080;
const H = 1200; // Mapped 1:1 to top: 440px in 1080x1920 frame!
const FLOOR_Y = 920; // = sy 1360 in 1080x1920
const TABLE_X = 540;
const TABLE_TOP_Y = 755; // = sy 1195
const PLANT_X = 935;
const PLANT_Y = 856; // Back against the wall baseboard (64px behind foreground walk line!)
const WRAPPER_X = 468; // Cleanly ~30px to the right of Tếu's right shoe (never overlaps toe!)
const WRAPPER_Y = 934;

// --- SHARED CONSISTENT PROPS ---
function drawMainTable(D) {
  const { box, oval } = D;
  // Soft contact shadows under the two legs
  oval(396, 932, 26, 7, "rgba(45, 28, 12, 0.22)");
  oval(684, 932, 26, 7, "rgba(45, 28, 12, 0.22)");
  // Two solid wooden legs grounded on floor
  box(384, TABLE_TOP_Y + 22, 22, 152, "#966134", 5, "#181512", 5);
  box(674, TABLE_TOP_Y + 22, 22, 152, "#966134", 5, "#181512", 5);
  // Subtle underside rail
  box(404, TABLE_TOP_Y + 26, 272, 16, "#7e4f28", 3, "#181512", 4);
  // Tabletop
  box(TABLE_X - 195, TABLE_TOP_Y, 390, 28, "#b97e48", 9, "#181512", 5.5);
}

function drawPottedFlower(D, x = PLANT_X, y = PLANT_Y) {
  const { oval, poly, box, path: pth, dot, tr } = D;
  oval(x, y + 6, 48, 10, "rgba(45, 28, 12, 0.22)");
  // Pot
  poly([[x - 32, y - 62], [x + 32, y - 62], [x + 24, y + 2], [x - 24, y + 2]], "#d96b43", "#181512", 4.5);
  box(x - 37, y - 72, 74, 15, "#e67c52", 5, "#181512", 4.5);
  // Stem & leaves
  pth([[x, y - 72], [x - 4, y - 110], [x + 2, y - 142]], "#3b8c40", 7);
  tr(x - 22, y - 102, -32, () => oval(0, 0, 20, 9, "#54a742", "#181512", 3.5));
  tr(x + 22, y - 114, 30, () => oval(0, 0, 20, 9, "#54a742", "#181512", 3.5));
  // Pink flower petals
  for (let k = 0; k < 5; k++) {
    const pt = ray([x + 2, y - 148], k * 72 - 90, 14);
    dot(pt[0], pt[1], 11, "#fa6685", "#181512", 3.5);
  }
  dot(x + 2, y - 148, 9, "#ffde4d", "#181512", 3.5);
}

function drawCakeOnPlate(D, x, y, cakeState = 1.0) {
  // cakeState: 1.0 = full cake, 0.5 = half eaten, 0.0 = empty plate with crumbs
  const { oval, path: pth, dot } = D;
  oval(x, y, 78, 14, "#d9e4e9", "#181512", 4.5);
  oval(x, y - 3, 58, 8, "#ffffff");
  if (cakeState <= 0.01) {
    // Crumbs on empty plate
    dot(x - 16, y - 4, 4, "#ffcf24");
    dot(x + 12, y - 2, 3.5, "#ffcf24");
    dot(x + 2, y - 5, 3, "#e09f00");
    return;
  }
  if (cakeState > 0.75) {
    // Full golden frosted cake
    pth(
      [[x - 46, y - 6], [x - 46, y - 50], [x, y - 64, x + 46, y - 50], [x + 46, y - 6], [x, y + 6, x - 46, y - 6]],
      "#181512", 4.5, "#ffd447", true
    );
    // White frosting drip
    pth(
      [[x - 46, y - 42], [x - 22, y - 28, x, y - 42], [x + 22, y - 28, x + 46, y - 42], [x + 46, y - 54], [x, y - 68, x - 46, y - 54]],
      "#181512", 4, "#fff7d6", true
    );
    // Red cherry on top
    dot(x, y - 68, 12, "#ef476f", "#181512", 4);
    dot(x - 4, y - 72, 3.5, "#ffffff");
  } else {
    // Half-eaten cake (bite taken out of left side)
    pth(
      [[x - 10, y - 6], [x - 14, y - 26], [x - 4, y - 36], [x - 10, y - 52], [x + 22, y - 60, x + 46, y - 50], [x + 46, y - 6], [x + 18, y + 5, x - 10, y - 6]],
      "#181512", 4.5, "#ffd447", true
    );
    pth(
      [[x - 10, y - 42], [x + 18, y - 28, x + 46, y - 42], [x + 46, y - 52], [x + 18, y - 62, x - 10, y - 52]],
      "#181512", 4, "#fff7d6", true
    );
    dot(x - 24, y - 4, 4, "#ffcf24");
  }
}

function drawCakeWrapper(D, x = WRAPPER_X, y = WRAPPER_Y, scale = 1.0, rotDeg = 0) {
  const { tr, path: pth, oval } = D;
  oval(x, y + 10 * scale, 34 * scale, 7 * scale, "rgba(45, 28, 12, 0.22)");
  tr(x, y, rotDeg, () => {
    pth(
      [[-32, 8], [-20, -14], [-2, -6], [16, -16], [30, 6], [4, 16, -32, 8]],
      "#181512", 4.2, "#fff0b3", true
    );
    // Crumple crease lines & tiny frosting smudge on wrapper
    pth([[-18, -4], [-2, 4], [14, -6]], "#b58b3c", 2.6);
    oval(4, 0, 8, 5, "#ffcf24");
  }, scale);
}

// Locked yellow frosting stain attached directly to Tếu's white shirt via p.bodyMark!
function attachCreamStain(p, enabled, prominent = false) {
  if (!enabled) {
    p.bodyMark = null;
    return;
  }
  p.bodyMark = () => {
    // Draw in person() coordinates — we attach via drawActor wrapper below so it gets D & transforms cleanly
  };
  p._hasCreamStain = true;
  p._prominentStain = prominent;
}

function drawStainOnActor(D, p) {
  if (!p._hasCreamStain) return;
  const { tr, oval, dot } = D;
  const s = p._prominentStain ? 1.28 : 1.0;
  tr(p.x, p.y, p.lean, () => {
    // Center-chest of Tếu's white shirt (torso spans y = top(-118)..0)
    oval(10, -56, 16 * s, 10.5 * s, "#ffcf24", "#c48500", 2.8, -0.15);
    oval(6, -59, 6.5 * s, 4 * s, "#fff4b8");
    dot(22 * s, -48, 3.8 * s, "#ffcf24", "#c48500", 1.8);
    dot(-2, -46, 3.0 * s, "#ffcf24", "#c48500", 1.5);
  });
}

function drawSweatDropOnHead(D, headPos, slide = 0, scale = 1.0, flipSign = 1) {
  const { tr, path: pth, dot } = D;
  const sx = headPos[0] + 62 * flipSign;
  const sy = headPos[1] - 28 + slide * 28;
  tr(sx, sy, 0, () => {
    pth([[0, -16], [12, 2, 10, 14, 0, 16], [-10, 14, -12, 2, 0, -16]], "#181512", 3.5, "#67d2f0", true);
    dot(-3, 4, 3.2, "#ffffff");
  }, scale);
}

function drawGlint(D, x, y, k) {
  if (k <= 0.02) return;
  const { tr, path: pth } = D;
  tr(x, y, 25 * k, () => {
    const r = 46 * k;
    const m = 11 * k;
    pth(
      [[0, -r], [m, -m], [r, 0], [m, m], [0, r], [-m, m], [-r, 0], [-m, -m]],
      "#ffbd38", 3, "#ffffff", true
    );
  });
}

function drawActor(D, p, stageX, stageY, scale = 1.24, flipX = false, extraFront = null) {
  const { g, oval } = D;
  oval(stageX, stageY + 4, 62 * scale, 10 * scale, "rgba(45, 28, 12, 0.20)");
  g.save();
  g.translate(stageX, stageY);
  g.scale(flipX ? -scale : scale, scale);
  // Hook bodyMark so stain renders ON the white shirt right underneath the arms & head!
  if (p._hasCreamStain) {
    p.bodyMark = () => drawStainOnActor(D, p);
  }
  const j = solve(p);
  person(D, p, j);
  if (extraFront) extraFront(j);
  g.restore();
  return j;
}

// Foreground arm overlay helper so reaching arms + carried props render cleanly IN FRONT OF the table
function drawForegroundArms(D, p, j, armIndices, stageX, stageY, scale = 1.24, flipX = false, extraFront = null) {
  const { g, path: pth, dot } = D;
  const c = "#0c0b10";
  g.save();
  g.translate(stageX, stageY);
  g.scale(flipX ? -scale : scale, scale);
  const specs = [
    [j.a, j.aE, j.A],
    [j.b, j.bE, j.B],
  ];
  for (const idx of armIndices) {
    const [root, mid, tip] = specs[idx];
    const m = pos(root, mid, 0.75);
    const k = pos(mid, tip, 0.25);
    pth([root, m, [...mid, ...k], tip], c, 6.3);
    dot(...tip, 9, c);
  }
  if (extraFront) extraFront(j);
  g.restore();
}

// Grounded walking cycle helper (same crisp physics as hanh-dong.mjs walk)
function applyWalk(p, phase, stride = 44) {
  const s = S(phase);
  const c = C(phase);
  p.y = -112 - 8 * Math.abs(s);
  p.lean = 7;
  p.tilt = -2;
  p.L = [-stride * s, -7 - Math.max(0, 18 * c)];
  p.R = [stride * s, -7 - Math.max(0, -18 * c)];
  p.soles = [-8 + 10 * Math.max(0, c), 8 - 10 * Math.max(0, -c)];
  const j = joints(p);
  p.A = add(j.a, -36 + 52 * s, 94 - 14 * Math.abs(s));
  p.B = add(j.b, 36 - 52 * s, 94 - 14 * Math.abs(s));
}

function drawWateringCan(D, handPt, angleDeg, pouring, u) {
  const { tr, arc, poly, box, line, dot } = D;
  const base = add(handPt, 30, 8);
  tr(base[0], base[1], angleDeg, () => {
    arc(-28, 0, 21, 66, 287, wood, 7.5);
    poly([[26, -1], [86, -54], [89, -40], [30, 22]], mint, dark, 3.5);
    box(-28, -36, 62, 68, mint, 8, dark, 3.5);
    line([76, -57], [99, -33], dark, 8);
  });
  dot(handPt[0], handPt[1], 9, "#0c0b10");
  if (pouring > 0.3) {
    const spout = ray(base, angleDeg - 28, 102);
    for (let d = 0; d < 10; d++) {
      const b = (d / 10 + u * 3.5) % 1;
      const pt = pos(spout, [spout[0] + 68 + 10 * S(d * 5), -68], b, 14);
      dot(pt[0], pt[1], 4.2, "#458de1");
    }
  }
}

function drawThoughtBubbleCake(D, x, y, alpha) {
  if (alpha <= 0.02) return;
  const { g, oval, dot } = D;
  g.save();
  g.globalAlpha = alpha;
  dot(x - 62, y + 86, 10, "#ffffff", "#181512", 4);
  dot(x - 36, y + 60, 16, "#ffffff", "#181512", 4);
  oval(x, y, 106, 68, "#ffffff", "#181512", 5);
  // Mini fresh golden cake inside thought bubble
  drawCakeOnPlate(D, x, y + 32, 1.0);
  g.restore();
}

// --- SCENE CHOREOGRAPHIES (100% NON-LOOPING, FRAME-EXACT TO TIMINGS_V2) ---
function drawSceneFrame(sid, D, t, dur) {
  const u = Math.min(1, Math.max(0, t / dur));

  if (sid === "s1_hook") {
    // PRESENT TIME: Main table + Empty plate + Cake wrapper + Potted flower
    // Tếu LEFT (hasCreamStain = true), Kính RIGHT (flipX = true facing left)
    drawPottedFlower(D);
    drawMainTable(D);
    drawCakeOnPlate(D, TABLE_X, TABLE_TOP_Y - 2, 0.0);
    drawCakeWrapper(D, WRAPPER_X, WRAPPER_Y);

    // Tếu (LEFT): serious/defensive swearing -> guilty freeze
    const teu = body(0, u * 1.4);
    attachCreamStain(teu, true);
    const swear = pulse(t, 0.05, 0.35, 1.55, 2.05);
    const nervous = smooth(t, 2.1, 2.6);
    teu.A = pos([-56, -120], [-20, -162], swear); // left hand on chest
    teu.B = pos([62, -120], [88, -210 - 6 * S(t * 9)], swear); // right hand raised swearing
    teu.tilt = -3 * swear + 4 * nervous;
    teu.turn = mix(0.15, -0.22, nervous);
    const mouthTalk = swear > 0.2 ? 26 * (0.5 + 0.5 * S(t * 22)) : 0;
    teu.f = {
      open: 64,
      look: mix(55, -72, nervous),
      brow: mix(18, 22, nervous),
      tilt: mix(-22, -32, nervous),
      smile: mix(-14, 14, nervous),
      mouth: mouthTalk,
      skew: 12 * nervous,
      teeth: 0,
    };
    drawActor(D, teu, 245, FLOOR_Y, 1.24, false, (j) => {
      if (t > 3.6) drawSweatDropOnHead(D, j.H, smooth(t, 3.6, 5.4), 0.9, -1);
    });

    // Kính (RIGHT, facing left): skeptical -> pushes glasses ONCE (1.55-3.1s) -> holds smug/knowing
    const kinh = body(1, u * 1.3);
    const push = pulse(t, 1.50, 2.05, 2.55, 3.10);
    const nudge = bell(t, 2.18, 0.24);
    kinh.A = [-56, -125];
    kinh.B = pos([64, -125], [64, -295 - 9 * nudge], push, 14);
    kinh.tilt = -4 * push;
    kinh.turn = 0.25;
    kinh.f = {
      open: mix(56, 48, smooth(t, 2.0, 2.6)),
      lid: mix(40, 72, smooth(t, 2.0, 2.6)),
      look: 75, // mirrored -> looks LEFT at Tếu
      quirk: mix(55, 88, smooth(t, 1.8, 2.5)),
      smile: mix(-10, 22, smooth(t, 2.6, 3.4)),
      skew: 20,
    };
    drawActor(D, kinh, 830, FLOOR_Y, 1.24, true, (j) => {
      const glintK = bell(t, 2.15, 0.32);
      if (glintK > 0.02) drawGlint(D, j.H[0] + 18, j.H[1] + 2, glintK);
    });
    return;
  }

  if (sid === "s2_setup_kinh") {
    // FLASHBACK: Kính stands BEHIND main table to place cake cleanly (arms + cake ON TOP of table!),
    // then walks back-right to window corner (y=874) to water permanent potted flower at PLANT_Y=856!
    drawPottedFlower(D);

    const placed = t >= 1.92;
    const kinh = body(1, u * 1.4);
    if (t < 2.30) {
      const walkIn = smooth(t, 0.0, 1.30);
      const kx = mix(785, 650, walkIn);
      const ky = 892; // Behind the table plane (table legs land at y=932)!
      if (t < 1.30) applyWalk(kinh, t * 7.5, 34);
      const setDown = smooth(t, 1.35, 1.92);
      const release = smooth(t, 1.95, 2.28);
      kinh.lean = 12 * setDown * (1 - release);
      const localTableX = (kx - TABLE_X) / 1.24;
      const localTableY = (TABLE_TOP_Y - ky) / 1.24;
      const plateLocal = pos([localTableX - 28, localTableY - 46], [localTableX, localTableY - 2], setDown);
      if (!placed) {
        kinh.A = add(plateLocal, -44, 6);
        kinh.B = add(plateLocal, 44, 6);
      } else {
        kinh.A = pos(add(plateLocal, -44, 6), [-52, -118], release);
        kinh.B = pos(add(plateLocal, 44, 6), [58, -118], release);
      }
      kinh.f = { open: 64, look: 68, down: 42 * setDown, smile: 46 };
      // Pass 1: Kính body & legs BEHIND table (suppress reaching arms)
      kinh.arms = [false, false];
      const j = drawActor(D, kinh, kx, ky, 1.24, true);
      // Pass 2: Main table + placed cake in FRONT of Kính's legs/torso!
      drawMainTable(D);
      if (placed) drawCakeOnPlate(D, TABLE_X, TABLE_TOP_Y - 2, 1.0);
      // Pass 3: Kính's reaching arms + carried cake plate cleanly ON TOP of tabletop!
      drawForegroundArms(D, kinh, j, [0, 1], kx, ky, 1.24, true, () => {
        if (!placed) {
          D.g.save();
          D.g.scale(1 / 1.24, 1 / 1.24);
          drawCakeOnPlate(D, plateLocal[0] * 1.24, plateLocal[1] * 1.24, 1.0);
          D.g.restore();
        }
      });
    } else {
      // Walks right to window corner (near PLANT_Y=856) and waters the permanent potted flower!
      const walkOut = smooth(t, 2.30, 3.15);
      const kx = mix(650, 745, walkOut);
      const ky = mix(892, 874, walkOut);
      if (t < 3.15) applyWalk(kinh, (t - 2.30) * 8.5, 34);
      const waterK = smooth(t, 3.15, 3.60);
      kinh.lean = 8 * waterK;
      kinh.A = [-56, -124];
      kinh.B = [44 + 14 * waterK, -148 - 18 * waterK];
      kinh.f = { open: 64, look: 82, down: 68 * waterK, smile: 55 };
      // Draw Kính cleanly behind table plane if overlapping right edge, table in front
      drawActor(D, kinh, kx, ky, 1.24, false, () => {
        if (t > 3.10) {
          drawWateringCan(D, kinh.B, -16 + 44 * waterK, waterK, t);
        }
      });
      drawMainTable(D);
      drawCakeOnPlate(D, TABLE_X, TABLE_TOP_Y - 2, 1.0);
    }
    return;
  }

  if (sid === "s3_setup_teu") {
    // FLASHBACK: Tếu stands BEHIND main table (legs/torso occluded by table, reaching right arm + cake ON TOP!),
    // wrapper drops cleanly to the RIGHT of Tếu's right shoe (WRAPPER_X = 468)!
    drawPottedFlower(D);

    const cakeState = t < 2.10 ? 1.0 : t < 3.45 ? 0.5 : 0.0;
    const teu = body(0, u * 1.4);
    attachCreamStain(teu, t >= 3.55);

    const walkIn = smooth(t, 0.0, 1.25);
    const tx = mix(155, 390, walkIn);
    const ty = 894; // Cleanly behind table plane (table legs at y=932)!

    let showCakeChunk = false;
    let cakeChunkSize = 15;

    if (t < 1.25) {
      applyWalk(teu, t * 8.2, 38);
      teu.f = { open: 72, look: 85, down: 20, smile: 44 };
    } else if (t < 2.95) {
      const reach1 = pulse(t, 1.30, 1.90, 2.05, 2.48);
      const toMouth1 = pulse(t, 2.00, 2.42, 2.65, 2.92);
      teu.lean = 18 * reach1;
      teu.A = [-56, -124];
      const cakeLocal = [(TABLE_X - tx) / 1.24, (TABLE_TOP_Y - 30 - ty) / 1.24];
      const mouthLocal = [36, -242];
      teu.B = toMouth1 > 0.05
        ? pos(cakeLocal, mouthLocal, smooth(t, 2.00, 2.42), 18)
        : pos([58, -124], cakeLocal, smooth(t, 1.30, 1.90), 12);
      const biteOpen = bell(t, 2.42, 0.20);
      const chew = t > 2.52 ? 22 * (0.5 + 0.5 * S((t - 2.52) * 24)) : 0;
      teu.f = {
        open: 64 - 20 * smooth(t, 2.55, 2.85),
        look: mix(82, 30, toMouth1),
        down: mix(45, 10, toMouth1),
        mouth: Math.max(58 * biteOpen, chew),
        smile: 58,
      };
      showCakeChunk = t > 1.95 && t < 2.46;
      cakeChunkSize = 15;
    } else {
      const reach2 = smooth(t, 2.95, 3.40);
      const toMouth2 = smooth(t, 3.42, 3.85);
      const lower = smooth(t, 4.10, 4.60);
      teu.lean = 16 * reach2 * (1 - toMouth2);
      teu.A = [-54, -124];
      const cakeLocal = [(TABLE_X - tx) / 1.24, (TABLE_TOP_Y - 26 - ty) / 1.24];
      const mouthLocal = [34, -242];
      if (t < 3.42) teu.B = pos([58, -124], cakeLocal, reach2, 10);
      else if (t < 4.10) teu.B = pos(cakeLocal, mouthLocal, toMouth2, 16);
      else teu.B = pos(mouthLocal, [54, -130], lower);
      const chew = t > 3.82 ? 32 * (0.5 + 0.5 * S((t - 3.82) * 26)) : 52 * bell(t, 3.78, 0.16);
      teu.f = {
        open: t > 4.0 ? 22 : 66,
        arch: t > 4.0 ? 90 : 0,
        look: 45,
        mouth: chew,
        smile: 76,
      };
      showCakeChunk = t > 3.40 && t < 3.84;
      cakeChunkSize = 17;
    }

    // Pass 1: Tếu body & legs BEHIND the main table (suppress right reaching arm during eating)
    const reachingOverTable = t >= 1.25;
    if (reachingOverTable) teu.arms = [true, false];
    const j = drawActor(D, teu, tx, ty, 1.24, false);

    // Pass 2: Main table + cake/plate cleanly IN FRONT OF Tếu's lower torso & legs!
    drawMainTable(D);
    drawCakeOnPlate(D, TABLE_X, TABLE_TOP_Y - 2, cakeState);

    // Pass 3: Tếu's foreground reaching right arm + golden cake chunk ON TOP OF table!
    if (reachingOverTable) {
      drawForegroundArms(D, teu, j, [1], tx, ty, 1.24, false, () => {
        if (showCakeChunk) {
          D.oval(teu.B[0], teu.B[1] - 6, cakeChunkSize, 11, "#ffd447", "#181512", 3);
          D.oval(teu.B[0], teu.B[1] - 12, cakeChunkSize - 3, 6, "#fff7d6");
        }
      });
    }

    // Falling crumpled cake wrapper lands cleanly to the RIGHT of Tếu's right shoe (WRAPPER_X = 468)!
    if (t >= 3.50) {
      const drop = ease((t - 3.50) / 0.42);
      const wx = mix(512, WRAPPER_X, drop);
      const wy = mix(775, WRAPPER_Y, drop * drop);
      drawCakeWrapper(D, wx, wy, 1.0, mix(-28, 8, drop));
    }
    return;
  }

  if (sid === "s4_confront") {
    // FLASHBACK: Kính returns from right -> shocked at empty plate -> confused/suspicious questioning (NO SMILE!)
    drawPottedFlower(D);
    drawMainTable(D);
    drawCakeOnPlate(D, TABLE_X, TABLE_TOP_Y - 2, 0.0);
    drawCakeWrapper(D, WRAPPER_X, WRAPPER_Y);

    const kinh = body(1, u * 1.4);
    const walkBack = smooth(t, 0.0, 0.85);
    const kx = mix(845, 755, walkBack);
    if (t < 0.85) {
      applyWalk(kinh, t * 8.5, 36);
      kinh.f = { open: 64, look: 75, down: 30, smile: 15 };
    } else if (t < 2.25) {
      // Shocked jump at seeing empty plate
      const hop = bell(t, 1.05, 0.25);
      const shock = pulse(t, 0.85, 1.05, 2.00, 2.30);
      kinh.y = -112 - 22 * hop;
      kinh.lean = -10 * shock;
      kinh.A = pos([-56, -124], [-108, -196], shock);
      kinh.B = pos([56, -124], [108, -196], shock);
      kinh.f = { open: 98, brow: 92, mouth: 84 * shock, round: 90, smile: -18, look: 65, down: 25 };
    } else {
      // Suspicious/confused questioning toward Tếu on the left (ZERO bright smile!)
      const ask = smooth(t, 2.25, 2.75);
      const talk = 26 * (0.5 + 0.5 * S((t - 2.3) * 18));
      kinh.lean = 6 * ask;
      kinh.A = [-66, -138 - 10 * S(t * 7)];
      kinh.B = [108, -148 + 12 * C(t * 7)]; // gesturing at empty plate
      kinh.f = {
        open: 64,
        lid: 35,
        brow: -14,
        quirk: 78,
        tilt: 28,
        look: 82,
        mouth: talk,
        smile: -30, // firmly suspicious/confused, NEVER smiling!
      };
    }
    drawActor(D, kinh, kx, FLOOR_Y, 1.24, true, (j) => {
      if (t > 0.90 && t < 2.10) {
        const pop = ease((t - 0.90) / 0.18);
        D.tr(j.H[0] - 62, j.H[1] - 88, -10, () => {
          D.label("!", 0, 0, 82 * pop, "#ef476f");
        });
      }
    });
    return;
  }

  if (sid === "s5_clue1") {
    // SOLO CLOSE-UP ON TẾU (hasCreamStain = true EVERY FRAME!)
    // 0.0-1.4s: Nervous head shake (flustered, NOT angry!)
    // 1.4-2.3s: Shrug
    // 2.3-3.4s: Forced stiff smile
    // 3.4-4.7s: Holds smile -> 4.70s: EYES OPEN & GLANCE SIDEWAYS FIRST -> 4.95s: HEAD TURNS AFTER!
    const teu = body(0, u * 1.4);
    attachCreamStain(teu, true);

    if (t < 1.35) {
      // Nervous head shake (flustered/defensive, NOT angry frown!)
      const shake = S(t * 17);
      teu.turn = 0.55 * shake;
      teu.tilt = -4 * shake;
      teu.A = [-84, -162 + 10 * shake];
      teu.B = [84, -162 - 10 * shake];
      teu.f = { open: 68, brow: 28, tilt: -34, smile: -12, mouth: 18, look: 20 * shake };
    } else if (t < 2.25) {
      // Shrug ("nhún vai")
      const sh = pulse(t, 1.35, 1.65, 2.05, 2.25);
      teu.y = -112 - 5 * sh;
      teu.A = pos([-60, -124], [-108, -172], sh);
      teu.B = pos([60, -124], [108, -172], sh);
      teu.tilt = 6 * sh;
      teu.f = { open: 68, brow: 48, tilt: -22, smile: 18, mouth: 0, look: 0 };
    } else if (t < 4.55) {
      // Forced stiff smile ("cố cười thật tươi") — eyes OPEN, no 3 red lines!
      const gr = smooth(t, 2.25, 2.70);
      teu.A = [-56, -124];
      teu.B = [56, -124];
      teu.f = { open: 68, brow: 12, smile: 64 * gr, teeth: 88 * gr, mouth: 34 * gr, skew: 18 * gr, look: 0 };
    } else {
      // CLUE #1: EYES OPEN WIDE & DART SIDEWAYS FIRST (4.55..4.85), THEN HEAD TURNS 5 FRAMES LATER (4.92..5.55)!
      const eyeDart = smooth(t, 4.55, 4.78);
      const headFollow = smooth(t, 4.95, 5.50);
      teu.blink = false; // NEVER close eyes during the eye-glance clue!
      teu.turn = 0.52 * headFollow;
      teu.tilt = 5 * headFollow;
      teu.sway = 6 * headFollow;
      teu.A = [-56, -124];
      teu.B = [56, -124];
      teu.f = {
        open: 74, // wide open eyes so sideways glance is 100% unmistakable!
        look: 96 * eyeDart,
        brow: 16,
        smile: 42,
        teeth: 75,
        mouth: 22,
        skew: 22,
      };
    }
    drawActor(D, teu, 540, FLOOR_Y, 1.48, false);
    return;
  }

  if (sid === "s6_clue2") {
    // TWO-SHOT (180° AXIS LOCKED: TẾU LEFT, KÍNH RIGHT!)
    // Kính walks leftward toward Tếu (0..1.5s) and stares sternly (NO lightbulb!).
    // Tếu blinks rapidly (2.0..5.85s) + CONTINUOUS visible blue sweat drop (2.6..5.85s)!
    drawPottedFlower(D);
    drawCakeWrapper(D, WRAPPER_X, WRAPPER_Y);

    // Tếu (LEFT, hasCreamStain = true EVERY FRAME!)
    const teu = body(0, u * 1.4);
    attachCreamStain(teu, true);
    teu.blink = false;
    // Rapid nervous blinks synced to "Tếu chớp mắt liên tục" (2.2s - 4.4s)
    const blinkTimes = [2.25, 2.65, 3.05, 3.55, 4.15];
    let blinkClose = 0;
    for (const bt of blinkTimes) blinkClose = Math.max(blinkClose, bell(t, bt, 0.085));
    const nervous = smooth(t, 1.6, 2.3);
    teu.lean = -4 * nervous;
    teu.A = [-46, -128];
    teu.B = [46, -128];
    teu.f = {
      open: Math.max(4, 68 * (1 - blinkClose)),
      look: 72,
      brow: 24 * nervous,
      tilt: -34 * nervous,
      smile: mix(20, -18, nervous),
      skew: 16 * nervous,
    };
    drawActor(D, teu, 290, FLOOR_Y, 1.26, false, (j) => {
      // Continuous sweat drop visible throughout ENTIRE MANH MỐI #2 badge (t >= 2.55s)!
      if (t >= 2.55) {
        const dropLoop = ((t - 2.55) % 1.4) / 1.4;
        drawSweatDropOnHead(D, j.H, dropLoop * 0.75, 1.15, -1);
      }
    });

    // Kính (RIGHT, flipX=true facing LEFT toward Tếu): walks smoothly closer (825 -> 625) then stern stare!
    const kinh = body(1, u * 1.3);
    const stepIn = smooth(t, 0.0, 1.50);
    const kx = mix(825, 625, stepIn);
    if (t < 1.50) {
      applyWalk(kinh, t * 8.0, 36);
    } else {
      kinh.lean = 5 * smooth(t, 1.50, 1.95);
      kinh.A = [-48, -126];
      kinh.B = [48, -126];
    }
    kinh.f = {
      open: 46,
      lid: 86,
      quirk: 76,
      look: 84,
      smile: -22,
    };
    drawActor(D, kinh, kx, FLOOR_Y, 1.26, true);
    return;
  }

  if (sid === "s7_reveal") {
    // Kính (facing LEFT toward Tếu, preserving 180° screen direction!):
    // 0..2.55s: "no superpowers" casual wave -> 2.55..3.80s: pushes glasses ONCE w/ glint -> 3.80..5.82s: points straight LEFT ONCE (NO RED STAR!)
    const kinh = body(1, u * 1.3);
    if (t < 2.55) {
      const wave = S(t * 9);
      kinh.turn = 0.25 * wave;
      kinh.A = [-58, -124];
      kinh.B = [86 + 18 * wave, -172];
      kinh.f = { open: 62, quirk: 55, look: 65, smile: 24, mouth: 18 * (0.5 + 0.5 * S(t * 16)) };
    } else if (t < 3.80) {
      // Push glasses ONCE cleanly
      const push = pulse(t, 2.55, 3.05, 3.45, 3.80);
      const nudge = bell(t, 3.16, 0.22);
      kinh.tilt = -4 * push;
      kinh.A = [-54, -124];
      kinh.B = pos([62, -124], [64, -295 - 9 * nudge], push, 14);
      kinh.f = { open: 50, lid: 72, quirk: 88, look: 78, smile: 28, skew: 22 };
    } else {
      // Point straight LEFT at Tếu's chest ONCE and hold cleanly — ZERO red star!
      const pt = smooth(t, 3.80, 4.25);
      kinh.lean = 10 * pt;
      kinh.A = [-62, -122];
      kinh.B = pos([62, -124], [148, -172], pt, 10);
      kinh.f = { open: 66, quirk: 85, look: 90, smile: 46, skew: 24 };
    }
    drawActor(D, kinh, 580, FLOOR_Y, 1.46, true, (j) => {
      const glintK = bell(t, 3.16, 0.30);
      if (glintK > 0.02) drawGlint(D, j.H[0] + 18, j.H[1] + 2, glintK);
    });
    return;
  }

  if (sid === "s8_proof") {
    // PROOF SHOT: Tếu centered with prominent bright yellow cream stain on white shirt + cake wrapper right by his foot!
    drawCakeWrapper(D, 650, FLOOR_Y + 12, 1.15, 6);

    const teu = body(0, u * 1.2);
    attachCreamStain(teu, true, true);
    teu.A = [-54, -124];
    teu.B = [54, -124];
    teu.tilt = 6 * smooth(t, 0.5, 1.8);
    teu.f = {
      open: 74,
      brow: 34,
      tilt: -28,
      look: 28,
      down: 68 * smooth(t, 0.5, 1.8),
      smile: -18,
    };
    drawActor(D, teu, 540, FLOOR_Y, 1.44, false, (j) => {
      const dropLoop = (t % 1.6) / 1.6;
      drawSweatDropOnHead(D, j.H, dropLoop * 0.7, 1.05, -1);
    });
    return;
  }

  if (sid === "s9_ending") {
    // TWO-SHOT (180° AXIS LOCKED: TẾU LEFT w/ hasCreamStain = true EVERY FRAME, KÍNH RIGHT!)
    // Cake wrapper STILL on floor!
    // Beat 1 (0.0-1.45s): Tếu looks DOWN at shirt stain
    // Beat 2 (1.45-2.65s): Tếu freezes in SHOCK (no roaring laugh, no 3 red lines!)
    // Beat 3 (2.65-4.25s): Tếu sheepish awkward grin w/ sweat drop
    // Beat 4 (4.25-6.20s): SINGLE handshake (ONCE!)
    // Beat 5 (6.20-8.45s): Both turn right & walk out happily together w/ fresh cake thought bubble!
    drawPottedFlower(D);
    drawCakeWrapper(D, WRAPPER_X, WRAPPER_Y);

    const teu = body(0, u * 1.6);
    const kinh = body(1, u * 1.6);
    attachCreamStain(teu, true);

    if (t < 1.45) {
      // Beat 1: Tếu looks down at his yellow shirt stain
      const lookDown = smooth(t, 0.05, 0.55);
      teu.lean = 14 * lookDown;
      teu.tilt = 18 * lookDown;
      teu.A = [-48, -124];
      teu.B = [48, -124];
      teu.f = { open: 68, down: 95 * lookDown, look: 15, brow: 20 * lookDown, smile: -10 };

      kinh.A = [-56, -124];
      kinh.B = [56, -124];
      kinh.f = { open: 58, quirk: 78, look: 78, smile: 32 };

      drawActor(D, teu, 320, FLOOR_Y, 1.24, false);
      drawActor(D, kinh, 760, FLOOR_Y, 1.24, true);
    } else if (t < 2.65) {
      // Beat 2: Tếu pops startled & freezes in shock!
      const hop = bell(t, 1.62, 0.20);
      teu.y = -112 - 18 * hop;
      teu.lean = -8;
      teu.A = [-102, -190];
      teu.B = [102, -190];
      teu.f = { open: 98, brow: 92, mouth: 86, round: 92, smile: -15, look: 10 };

      kinh.A = [-56, -124];
      kinh.B = [56, -124];
      kinh.f = { open: 62, quirk: 68, look: 78, smile: 44 };

      drawActor(D, teu, 320, FLOOR_Y, 1.24, false);
      drawActor(D, kinh, 760, FLOOR_Y, 1.24, true);
    } else if (t < 4.65) {
      // Beat 3 (0:48.8 - 0:50.7): Tếu sheepish awkward smile scratching BEHIND head (right side, NEVER across face!) + blue sweat drop!
      const sh = smooth(t, 2.65, 3.05);
      teu.tilt = 6 * sh;
      teu.A = [-54, -124];
      teu.B = pos([60, -124], [62, -288], sh, 16);
      teu.bE = pos([92, -165], [116, -228], sh);
      teu.behind = [false, true]; // Forearm tucks cleanly BEHIND Tếu's head/neck — zero stroke across face!
      teu.f = { open: 54, lid: 38, brow: 18, tilt: -20, smile: 50, skew: 44, teeth: 45, mouth: 16, look: 45 };

      kinh.A = [-56, -124];
      kinh.B = [56, -124];
      kinh.f = { open: 40, arch: 72, look: 75, smile: 64 };

      drawActor(D, teu, 320, FLOOR_Y, 1.24, false, (j) => {
        drawSweatDropOnHead(D, j.H, smooth(t, 2.7, 4.4) * 0.7, 1.05, -1);
      });
      drawActor(D, kinh, 760, FLOOR_Y, 1.24, true);
    } else if (t < 6.55) {
      // Beat 4 (0:50.7 - 0:52.6): Step in gently -> SINGLE warm handshake ONCE -> cleanly release!
      const stepIn = smooth(t, 4.65, 5.15);
      const tx = mix(320, 392, stepIn);
      const kx = mix(760, 688, stepIn);
      const reach = pulse(t, 4.90, 5.30, 6.10, 6.50);
      const shakeY = t >= 5.30 && t <= 6.10 ? -16 * S(((t - 5.30) / 0.80) * tau) : 0;
      const meetLocalX = (540 - tx) / 1.24;
      const meetLocalY = -148 + shakeY / 1.24;

      teu.lean = 6 * reach;
      teu.A = [-56, -124];
      teu.B = pos([56, -124], [meetLocalX, meetLocalY], reach, 10);
      teu.f = { open: 64, smile: 72, teeth: 55, mouth: 22, look: 72 };

      kinh.lean = 6 * reach;
      kinh.A = [-56, -124];
      kinh.B = pos([56, -124], [meetLocalX, meetLocalY], reach, 10);
      kinh.f = { open: 64, smile: 72, teeth: 40, mouth: 18, look: 72 };

      drawActor(D, teu, tx, FLOOR_Y, 1.24, false);
      drawActor(D, kinh, kx, FLOOR_Y, 1.24, true);
    } else {
      // Beat 5 (0:52.6 - 0:54.8): Both turn right & walk happily IN FRONT OF the distant potted flower (PLANT_Y=856 vs FLOOR_Y=920)!
      const wt = t - 6.55;
      const wp = smooth(wt, 0.0, 2.25);
      const tx = mix(392, 745, wp);
      const kx = mix(688, 1020, wp);
      applyWalk(teu, wt * 8.0, 38);
      applyWalk(kinh, wt * 8.0 + 1.2, 38);
      teu.f = { open: 62, smile: 74, teeth: 55, mouth: 20, look: 70 };
      kinh.f = { open: 62, smile: 70, look: 70 };

      drawActor(D, teu, tx, FLOOR_Y, 1.24, false);
      drawActor(D, kinh, kx, FLOOR_Y, 1.24, false);
      const bubAlpha = smooth(wt, 0.15, 0.55);
      drawThoughtBubbleCake(D, Math.min(820, (tx + kx) * 0.5), 355 + 8 * S(wt * 4), bubAlpha);
    }
    return;
  }
}

async function encodeScene(sc) {
  const sid = sc.id;
  const totalFrames = Math.max(1, Math.ceil(sc.duration * 30));
  const outWebm = path.join(OUT_CLIPS, `${sid}.webm`);
  const canvas = createCanvas(W, H);
  const g = canvas.getContext("2d");
  const D = pencil(g);

  const enc = spawn(
    FFMPEG,
    [
      "-y", "-hide_banner", "-loglevel", "error",
      "-f", "rawvideo", "-pix_fmt", "rgba",
      "-s", `${W}x${H}`, "-r", "30",
      "-i", "pipe:0",
      "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p",
      "-b:v", "0", "-crf", "26",
      "-deadline", "realtime", "-cpu-used", "5",
      "-auto-alt-ref", "0", "-an",
      outWebm,
    ],
    { stdio: ["pipe", "ignore", "inherit"], windowsHide: true }
  );
  const done = once(enc, "close");

  for (let f = 0; f < totalFrames; f++) {
    g.clearRect(0, 0, W, H);
    g.lineCap = "round";
    g.lineJoin = "round";
    drawSceneFrame(sid, D, f / 30, sc.duration);
    const raw = g.getImageData(0, 0, W, H).data;
    if (!enc.stdin.write(Buffer.from(raw.buffer, raw.byteOffset, raw.byteLength))) {
      await once(enc.stdin, "drain");
    }
  }
  enc.stdin.end();
  const [code] = await done;
  if (code !== 0) throw new Error(`FFmpeg failed for ${sid} with code ${code}`);
  const kb = Math.round(fs.statSync(outWebm).size / 1024);
  console.log(`Rendered ${sid}.webm (${totalFrames}f / ${sc.duration.toFixed(2)}s, ${kb} KB)`);
}

const onlyArg = process.argv[2];
for (const sc of TIMINGS.scenes) {
  if (onlyArg && sc.id !== onlyArg) continue;
  await encodeScene(sc);
}
console.log("RENDER COMPLETE!");
