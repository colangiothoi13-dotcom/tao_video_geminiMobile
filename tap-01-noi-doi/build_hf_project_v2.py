import html
import json
import os
import shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EP_DIR = os.path.dirname(os.path.abspath(__file__))
HF_DIR = os.path.join(EP_DIR, "hf-project")
COMP_DIR = os.path.join(HF_DIR, "compositions")
os.makedirs(COMP_DIR, exist_ok=True)

with open(os.path.join(EP_DIR, "timings_v2.json"), "r", encoding="utf-8") as f:
    TIMINGS = json.load(f)

TOTAL_DUR = round(TIMINGS["total_duration"], 3)
SCENES = {s["id"]: s for s in TIMINGS["scenes"]}

with open(os.path.join(HF_DIR, "meta.json"), "w", encoding="utf-8") as f:
    json.dump({
        "title": "Hội Người Que — Tập 01 (V2): Sao Kính nhìn 1 cái đã biết Tếu nói dối?",
        "width": 1080,
        "height": 1920,
        "fps": 30,
        "duration": TOTAL_DUR,
    }, f, ensure_ascii=False, indent=2)

ROOM_CSS = """
    #root {
      position: absolute;
      inset: 0;
      overflow: hidden;
      background: #efe6d5;
      font-family: "BeVietnamPro", sans-serif;
    }
    .layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .bg-wall {
      position: absolute;
      left: -180px;
      top: -160px;
      width: 1440px;
      height: 1460px;
      background: linear-gradient(115deg, #e5dac6 0%, #f3ebdc 55%, #fff5dc 100%);
    }
    .wall-wainscot {
      position: absolute;
      left: -180px;
      top: 1005px;
      width: 1440px;
      height: 275px;
      background: #d9cbb3;
      border-top: 8px solid #c4b295;
    }
    .window-frame {
      position: absolute;
      right: 95px;
      top: 250px;
      width: 330px;
      height: 450px;
      background: linear-gradient(180deg, #b8e7f5 0%, #fff8dc 100%);
      border: 14px solid #ffffff;
      border-radius: 14px;
      box-shadow: 0 18px 40px rgba(120, 95, 60, 0.14);
    }
    .window-bar-v {
      position: absolute;
      left: 50%;
      top: 0;
      width: 10px;
      height: 100%;
      background: #ffffff;
      transform: translateX(-50%);
    }
    .window-bar-h {
      position: absolute;
      top: 52%;
      left: 0;
      width: 100%;
      height: 10px;
      background: #ffffff;
    }
    .sun-ray {
      position: absolute;
      right: 30px;
      top: 240px;
      width: 680px;
      height: 1320px;
      background: linear-gradient(125deg, rgba(255, 248, 210, 0.36) 0%, rgba(255, 248, 210, 0.0) 70%);
      clip-path: polygon(45% 0%, 100% 0%, 60% 100%, 0% 100%);
    }
    .wall-frame {
      position: absolute;
      left: 150px;
      top: 340px;
      width: 230px;
      height: 180px;
      background: #fdf9f0;
      border: 12px solid #8b6a4b;
      border-radius: 8px;
      box-shadow: 0 10px 24px rgba(70, 50, 30, 0.12);
    }
    .floor {
      position: absolute;
      left: -180px;
      top: 1270px;
      width: 1440px;
      height: 820px;
      background: linear-gradient(180deg, #d7b68a 0%, #c69f6e 45%, #b18654 100%);
      border-top: 10px solid #a87f4f;
    }
    .floor-rug {
      position: absolute;
      left: 130px;
      top: 1315px;
      width: 820px;
      height: 185px;
      border-radius: 50%;
      background: radial-gradient(ellipse at center, #e6d3b3 0%, #d4bc94 82%, #bfa47a 100%);
      opacity: 0.72;
    }
    .stage-vid {
      position: absolute;
      left: 0;
      top: 440px;
      width: 1080px;
      height: 1200px;
    }
    .fg-leaf {
      position: absolute;
      bottom: -45px;
      left: -45px;
      width: 240px;
      height: 240px;
      border-radius: 0 175px 0 0;
      background: radial-gradient(circle at 20% 80%, #2f6c54 0%, #42896c 75%, transparent 76%);
      opacity: 0.30;
    }
    /* Safe-zone flashback badge (inset from top-left mobile UI) */
    .flashback-pill {
      position: absolute;
      left: 112px;
      top: 225px;
      background: #161412;
      color: #ffde4d;
      border: 5px solid #ffde4d;
      padding: 12px 28px;
      border-radius: 999px;
      font-size: 32px;
      font-weight: 800;
      letter-spacing: 0.04em;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.22);
    }
    .flashback-tint {
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 50% 48%, rgba(255, 224, 150, 0.04) 55%, rgba(165, 118, 52, 0.16) 100%);
      pointer-events: none;
    }
    .callout-badge {
      position: absolute;
      padding: 13px 28px;
      background: #ffde4d;
      color: #161412;
      border: 6px solid #161412;
      border-radius: 999px;
      font-size: 36px;
      font-weight: 800;
      letter-spacing: 0.02em;
      box-shadow: 0 9px 0 #161412;
      white-space: nowrap;
    }
"""

ROOM_FAR_HTML = """
    <div id="{sid}-far" class="layer">
      <div class="bg-wall"></div>
      <div class="wall-wainscot"></div>
      <div class="wall-frame">
        <svg viewBox="0 0 200 150" width="100%" height="100%">
          <rect width="200" height="150" fill="#d9efe8"/>
          <circle cx="145" cy="42" r="22" fill="#ffe58f"/>
          <path d="M0 115 Q55 62 115 102 T200 92 L200 150 L0 150 Z" fill="#77b89c"/>
          <path d="M0 130 Q75 95 140 120 T200 115 L200 150 L0 150 Z" fill="#4f9277"/>
        </svg>
      </div>
      <div class="window-frame">
        <div class="window-bar-v"></div>
        <div class="window-bar-h"></div>
      </div>
      <div class="sun-ray"></div>
    </div>
"""

ROOM_FLOOR_HTML = """
    <div id="{sid}-floor" class="layer">
      <div class="floor"></div>
      <div class="floor-rug"></div>
    </div>
"""


def write_scene(sid, dur, extra_css, body_html, script_body):
    content = f"""<template>
  <style>
    @font-face {{
      font-family: "BeVietnamPro";
      src: url("assets/fonts/BeVietnamPro-ExtraBold.ttf") format("truetype");
      font-weight: 800;
      font-style: normal;
    }}
{ROOM_CSS}
{extra_css}
  </style>
  <div id="root" data-composition-id="{sid}" data-width="1080" data-height="1920">
{body_html}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
{script_body}
    window.__timelines["{sid}"] = tl;
  </script>
</template>
"""
    with open(os.path.join(COMP_DIR, f"{sid}.html"), "w", encoding="utf-8") as f:
        f.write(content)


def stage_video(sid, dur):
    return (
        f'      <video id="{sid}-stage" class="clip stage-vid" muted '
        f'src="assets/clips_v2/{sid}.webm" data-start="0" data-duration="{dur:.3f}" '
        f'data-hf-media-start-basis="local" data-track-index="0"></video>'
    )


# --- S1: HOOK (Present time: Tếu LEFT w/ yellow stain, main 2-leg table + empty plate + wrapper, Kính RIGHT) ---
d1 = SCENES["s1_hook"]["duration"]
write_scene(
    "s1_hook", d1,
    """
    .q-mark { position: absolute; left: 495px; top: 650px; font-size: 132px; font-weight: 800; color: #ffde4d; -webkit-text-stroke: 8px #161412; text-shadow: 0 10px 0 #161412; opacity: 0; }
    """,
    f"""{ROOM_FAR_HTML.format(sid='s1_hook')}
{ROOM_FLOOR_HTML.format(sid='s1_hook')}
    <div id="s1-mid" class="layer">
{stage_video('s1_hook', d1)}
      <div id="s1-q" class="q-mark">?</div>
    </div>
    <div id="s1-fg" class="layer"><div class="fg-leaf"></div></div>""",
    f"""
    tl.fromTo("#s1_hook-far", {{ x: 0, scale: 1 }}, {{ x: -16, scale: 1.03, duration: {d1:.3f}, ease: "none" }}, 0);
    tl.fromTo("#s1_hook-floor", {{ x: 0, scale: 1 }}, {{ x: -24, scale: 1.05, duration: {d1:.3f}, ease: "none" }}, 0);
    tl.fromTo("#s1-mid", {{ x: 0, scale: 1 }}, {{ x: -24, scale: 1.06, duration: {d1:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#s1-fg", {{ x: 0 }}, {{ x: -42, duration: {d1:.3f}, ease: "none" }}, 0);
    tl.fromTo("#s1-q", {{ opacity: 0, y: 24, scale: 0.5 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.30, ease: "back.out(2)" }}, 4.05);
    """
)

# --- S2: SETUP KINH (FLASHBACK badge stays visible continuously through S2, S3, S4!) ---
d2 = SCENES["s2_setup_kinh"]["duration"]
write_scene(
    "s2_setup_kinh", d2, "",
    f"""{ROOM_FAR_HTML.format(sid='s2_setup_kinh')}
{ROOM_FLOOR_HTML.format(sid='s2_setup_kinh')}
    <div id="s2-mid" class="layer">
{stage_video('s2_setup_kinh', d2)}
    </div>
    <div class="flashback-tint"></div>
    <div id="s2-badge" class="flashback-pill">⏪ 5 PHÚT TRƯỚC</div>
    <div id="s2-fg" class="layer"><div class="fg-leaf"></div></div>""",
    f"""
    tl.fromTo("#s2_setup_kinh-far", {{ x: 18 }}, {{ x: -20, duration: {d2:.3f}, ease: "none" }}, 0);
    tl.fromTo("#s2_setup_kinh-floor", {{ x: 24 }}, {{ x: -28, duration: {d2:.3f}, ease: "none" }}, 0);
    tl.fromTo("#s2-mid", {{ x: 24 }}, {{ x: -28, duration: {d2:.3f}, ease: "none" }}, 0);
    tl.fromTo("#s2-fg", {{ x: 38 }}, {{ x: -45, duration: {d2:.3f}, ease: "none" }}, 0);
    tl.fromTo("#s2-badge", {{ opacity: 0, y: -12 }}, {{ opacity: 1, y: 0, duration: 0.22 }}, 0);
    """
)

# --- S3: SETUP TEU (FLASHBACK badge still ON!) ---
d3 = SCENES["s3_setup_teu"]["duration"]
write_scene(
    "s3_setup_teu", d3, "",
    f"""{ROOM_FAR_HTML.format(sid='s3_setup_teu')}
{ROOM_FLOOR_HTML.format(sid='s3_setup_teu')}
    <div id="s3-mid" class="layer">
{stage_video('s3_setup_teu', d3)}
    </div>
    <div class="flashback-tint"></div>
    <div id="s3-badge" class="flashback-pill">⏪ 5 PHÚT TRƯỚC</div>
    <div id="s3-fg" class="layer"><div class="fg-leaf"></div></div>""",
    f"""
    tl.fromTo("#s3_setup_teu-far", {{ x: -16 }}, {{ x: 14, duration: {d3:.3f}, ease: "none" }}, 0);
    tl.fromTo("#s3_setup_teu-floor", {{ x: -22 }}, {{ x: 18, duration: {d3:.3f}, ease: "none" }}, 0);
    tl.fromTo("#s3-mid", {{ x: -22, scale: 1 }}, {{ x: 18, scale: 1.07, duration: {d3:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#s3-fg", {{ x: -34 }}, {{ x: 28, duration: {d3:.3f}, ease: "none" }}, 0);
    """
)

# --- S4: CONFRONT (FLASHBACK badge still ON until flashback ends!) ---
d4 = SCENES["s4_confront"]["duration"]
write_scene(
    "s4_confront", d4, "",
    f"""{ROOM_FAR_HTML.format(sid='s4_confront')}
{ROOM_FLOOR_HTML.format(sid='s4_confront')}
    <div id="s4-mid" class="layer">
{stage_video('s4_confront', d4)}
    </div>
    <div class="flashback-tint"></div>
    <div id="s4-badge" class="flashback-pill">⏪ 5 PHÚT TRƯỚC</div>
    <div id="s4-fg" class="layer"><div class="fg-leaf"></div></div>""",
    f"""
    tl.fromTo("#s4-mid", {{ scale: 1 }}, {{ scale: 1.12, duration: 0.50, ease: "power2.out" }}, 0.85);
    tl.fromTo("#s4_confront-floor", {{ scale: 1 }}, {{ scale: 1.12, duration: 0.50, ease: "power2.out" }}, 0.85);
    tl.fromTo("#s4_confront-far", {{ scale: 1 }}, {{ scale: 1.05, duration: 0.50, ease: "power2.out" }}, 0.85);
    """
)

# --- S5: CLUE 1 (Solo close-up on Tếu -> ZOOM IN 1.36x onto OPEN glancing eyes -> dashed red ring!) ---
d5 = SCENES["s5_clue1"]["duration"]
write_scene(
    "s5_clue1", d5,
    """
    .s5-cam { transform-origin: 540px 920px; }
    .eye-ring {
      position: absolute;
      left: 432px;
      top: 842px;
      width: 245px;
      height: 112px;
      border: 8px dashed #ef476f;
      border-radius: 999px;
      box-shadow: 0 0 0 4px rgba(255,255,255,0.65);
      opacity: 0;
    }
    """,
    f"""{ROOM_FAR_HTML.format(sid='s5_clue1')}
{ROOM_FLOOR_HTML.format(sid='s5_clue1')}
    <div id="s5-mid" class="layer s5-cam">
{stage_video('s5_clue1', d5)}
      <div id="s5-ring" class="eye-ring"></div>
    </div>
    <div id="s5-tag" class="callout-badge" style="left:255px; top:390px; opacity:0;">MANH MỐI #1: MẮT LIẾC</div>""",
    f"""
    tl.fromTo("#s5-mid", {{ scale: 1, y: 0 }}, {{ scale: 1.36, y: 40, duration: 0.70, ease: "power2.out" }}, 4.25);
    tl.fromTo("#s5_clue1-floor", {{ scale: 1, y: 0 }}, {{ scale: 1.36, y: 40, duration: 0.70, ease: "power2.out" }}, 4.25);
    tl.fromTo("#s5_clue1-far", {{ scale: 1 }}, {{ scale: 1.16, duration: 0.70, ease: "power2.out" }}, 4.25);
    // Dashed ring appears ONLY AFTER eyes open & dart sideways (t=4.68s) — NEVER while closed!
    tl.fromTo("#s5-ring", {{ opacity: 0, scale: 0.78 }}, {{ opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)" }}, 4.68);
    tl.to("#s5-ring", {{ x: 14, duration: 0.55, ease: "power1.out" }}, 4.95);
    tl.fromTo("#s5-tag", {{ opacity: 0, y: 20 }}, {{ opacity: 1, y: 0, duration: 0.30, ease: "back.out(1.7)" }}, 4.65);
    """
)

# --- S6: CLUE 2 (Closer medium framing scale 1.13 -> zoom 1.36 on Tếu so no "missing table" pop!) ---
d6 = SCENES["s6_clue2"]["duration"]
write_scene(
    "s6_clue2", d6,
    """
    .s6-cam { transform-origin: 340px 980px; }
    """,
    f"""{ROOM_FAR_HTML.format(sid='s6_clue2')}
{ROOM_FLOOR_HTML.format(sid='s6_clue2')}
    <div id="s6-mid" class="layer s6-cam">
{stage_video('s6_clue2', d6)}
    </div>
    <div id="s6-tag" class="callout-badge" style="left:265px; top:390px; opacity:0;">MANH MỐI #2: MỒ HÔI</div>
    <div id="s6-fg" class="layer"><div class="fg-leaf"></div></div>""",
    f"""
    tl.fromTo("#s6-mid", {{ scale: 1.13, x: 0, y: 12 }}, {{ scale: 1.36, x: 92, y: -58, duration: 0.85, ease: "power2.out" }}, 2.45);
    tl.fromTo("#s6_clue2-floor", {{ scale: 1.13, x: 0, y: 12 }}, {{ scale: 1.36, x: 92, y: -58, duration: 0.85, ease: "power2.out" }}, 2.45);
    tl.fromTo("#s6_clue2-far", {{ scale: 1.06 }}, {{ scale: 1.18, duration: 0.85, ease: "power2.out" }}, 2.45);
    // Badge appears at t=2.65s while sweat drop is continuously visible from 2.55s -> 5.85s!
    tl.fromTo("#s6-tag", {{ opacity: 0, y: 20 }}, {{ opacity: 1, y: 0, duration: 0.30, ease: "back.out(1.7)" }}, 2.65);
    """
)

# --- S7: REVEAL (Kính facing LEFT pushes glasses ONCE w/ glint & points ONCE — NO red star!) ---
d7 = SCENES["s7_reveal"]["duration"]
write_scene(
    "s7_reveal", d7,
    """
    .s7-cam { transform-origin: 560px 950px; }
    """,
    f"""{ROOM_FAR_HTML.format(sid='s7_reveal')}
{ROOM_FLOOR_HTML.format(sid='s7_reveal')}
    <div id="s7-mid" class="layer s7-cam">
{stage_video('s7_reveal', d7)}
    </div>""",
    f"""
    tl.fromTo("#s7-mid", {{ scale: 1 }}, {{ scale: 1.18, duration: 0.90, ease: "power2.out" }}, 2.60);
    tl.fromTo("#s7_reveal-floor", {{ scale: 1 }}, {{ scale: 1.18, duration: 0.90, ease: "power2.out" }}, 2.60);
    tl.fromTo("#s7_reveal-far", {{ scale: 1 }}, {{ scale: 1.08, duration: 0.90, ease: "power2.out" }}, 2.60);
    """
)

# --- S8: PROOF (Dramatic ZOOM IN 1.42x onto Tếu's white shirt stain -> smooth PAN DOWN 1.35x onto cake wrapper!) ---
d8 = SCENES["s8_proof"]["duration"]
write_scene(
    "s8_proof", d8,
    """
    .s8-cam { transform-origin: 540px 1160px; }
    .proof-circle {
      position: absolute;
      left: 492px;
      top: 1068px;
      width: 128px;
      height: 128px;
      border-radius: 50%;
      border: 9px solid #ef476f;
      box-shadow: 0 0 0 5px #ffffff;
      opacity: 0;
    }
    .foot-circle {
      position: absolute;
      left: 582px;
      top: 1312px;
      width: 136px;
      height: 112px;
      border-radius: 50%;
      border: 9px solid #ef476f;
      box-shadow: 0 0 0 5px #ffffff;
      opacity: 0;
    }
    """,
    f"""{ROOM_FAR_HTML.format(sid='s8_proof')}
{ROOM_FLOOR_HTML.format(sid='s8_proof')}
    <div id="s8-mid" class="layer s8-cam">
{stage_video('s8_proof', d8)}
      <div id="s8-shirt-ring" class="proof-circle"></div>
      <div id="s8-foot-ring" class="foot-circle"></div>
    </div>
    <div id="s8-badge1" class="callout-badge" style="left:325px; top:390px; opacity:0;">VỆT KEM VÀNG!</div>
    <div id="s8-badge2" class="callout-badge" style="left:305px; top:390px; opacity:0;">MẨU GIẤY BÁNH!</div>""",
    f"""
    // Beat 1: Zoom straight onto Tếu's white shirt yellow cream stain (t = 0.65 -> 2.95s)
    tl.fromTo("#s8-mid", {{ scale: 1, y: 0 }}, {{ scale: 1.42, y: -30, duration: 0.75, ease: "power2.out" }}, 0.55);
    tl.fromTo("#s8_proof-floor", {{ scale: 1, y: 0 }}, {{ scale: 1.42, y: -30, duration: 0.75, ease: "power2.out" }}, 0.55);
    tl.fromTo("#s8_proof-far", {{ scale: 1 }}, {{ scale: 1.18, duration: 0.75, ease: "power2.out" }}, 0.55);
    tl.fromTo("#s8-shirt-ring", {{ opacity: 0, scale: 1.4 }}, {{ opacity: 1, scale: 1, duration: 0.30, ease: "back.out(1.8)" }}, 1.15);
    tl.fromTo("#s8-badge1", {{ opacity: 0, y: 20 }}, {{ opacity: 1, y: 0, duration: 0.28, ease: "back.out(1.7)" }}, 1.20);
    // Beat 2: Smooth pan down onto shoes & crumpled cake wrapper (t = 3.00 -> 5.39s)
    tl.to("#s8-badge1", {{ opacity: 0, duration: 0.20 }}, 2.95);
    tl.to("#s8-shirt-ring", {{ opacity: 0, duration: 0.20 }}, 2.95);
    tl.to("#s8-mid", {{ scale: 1.36, x: -70, y: -235, duration: 0.75, ease: "power2.inOut" }}, 3.00);
    tl.to("#s8_proof-floor", {{ scale: 1.36, x: -70, y: -235, duration: 0.75, ease: "power2.inOut" }}, 3.00);
    tl.fromTo("#s8-foot-ring", {{ opacity: 0, scale: 1.35 }}, {{ opacity: 1, scale: 1, duration: 0.28, ease: "back.out(1.8)" }}, 3.45);
    tl.fromTo("#s8-badge2", {{ opacity: 0, y: 20 }}, {{ opacity: 1, y: 0, duration: 0.28, ease: "back.out(1.7)" }}, 3.45);
    """
)

# --- S9: ENDING (Medium closer framing scale 1.13 -> 1.09 so no "missing table" pop; actors walk IN FRONT of distant flower!) ---
d9 = SCENES["s9_ending"]["duration"]
write_scene(
    "s9_ending", d9,
    """
    .s9-cam { transform-origin: 540px 1040px; }
    """,
    f"""{ROOM_FAR_HTML.format(sid='s9_ending')}
{ROOM_FLOOR_HTML.format(sid='s9_ending')}
    <div id="s9-mid" class="layer s9-cam">
{stage_video('s9_ending', d9)}
    </div>
    <div id="s9-end-badge" class="callout-badge" style="left:325px; top:390px; opacity:0;">HÒA NHAU NHÉ!</div>
    <div id="s9-fg" class="layer"><div class="fg-leaf"></div></div>""",
    f"""
    tl.fromTo("#s9-mid", {{ scale: 1.13, y: 22 }}, {{ scale: 1.09, y: 12, duration: 2.2, ease: "power1.out" }}, 0);
    tl.fromTo("#s9_ending-floor", {{ scale: 1.13, y: 22 }}, {{ scale: 1.09, y: 12, duration: 2.2, ease: "power1.out" }}, 0);
    tl.fromTo("#s9_ending-far", {{ scale: 1.06 }}, {{ scale: 1.04, duration: 2.2, ease: "power1.out" }}, 0);
    tl.fromTo("#s9-end-badge", {{ opacity: 0, scale: 0.7 }}, {{ opacity: 1, scale: 1, duration: 0.30, ease: "back.out(1.8)" }}, 5.20);
    tl.to("#s9-end-badge", {{ opacity: 0, duration: 0.30 }}, 6.60);
    """
)

# --- CAPTIONS (100% VERBATIM TO VOICE, CLEAN SAFE ZONE BELOW TABLE LEGS AT TOP: 80%!) ---
cap_divs = []
for idx, sub in enumerate(TIMINGS["subtitles"]):
    st = sub["start"]
    du = round(max(0.10, sub["end"] - sub["start"]), 3)
    txt = html.escape(sub["text"])
    cap_divs.append(
        f'    <div id="cap-{idx}" class="clip cap-line" data-start="{st:.3f}" data-duration="{du:.3f}" data-track-index="0">'
        f'<span class="cap-text">{txt}</span></div>'
    )

captions_html = f"""<template>
  <style>
    @font-face {{
      font-family: "BeVietnamPro";
      src: url("assets/fonts/BeVietnamPro-ExtraBold.ttf") format("truetype");
      font-weight: 800;
      font-style: normal;
    }}
    #root {{
      position: absolute;
      inset: 0;
      pointer-events: none;
    }}
    .cap-line {{
      position: absolute;
      left: 110px;
      width: 860px;
      top: 82.4%;
      transform: translateY(-50%);
      text-align: center;
    }}
    .cap-text {{
      display: inline-block;
      font-family: "BeVietnamPro", sans-serif;
      font-weight: 800;
      font-size: 66px;
      line-height: 1.24;
      color: #ffffff;
      -webkit-text-stroke: 13px #0b0a09;
      paint-order: stroke fill;
      text-shadow:
        0 6px 0 #0b0a09,
        0 10px 18px rgba(0, 0, 0, 0.42);
    }}
  </style>
  <div id="root" data-composition-id="captions" data-width="1080" data-height="1920" data-no-timeline="true">
{chr(10).join(cap_divs)}
  </div>
</template>
"""
with open(os.path.join(COMP_DIR, "captions.html"), "w", encoding="utf-8") as f:
    f.write(captions_html)

# --- ROOT INDEX.HTML ---
scene_hosts = []
for sc in TIMINGS["scenes"]:
    sid = sc["id"]
    scene_hosts.append(
        f'      <div id="{sid}" data-composition-id="{sid}" data-composition-src="compositions/{sid}.html" '
        f'data-start="{sc["start"]:.3f}" data-duration="{sc["duration"]:.3f}" '
        f'data-track-index="0" data-track-kind="graphics" data-width="1080" data-height="1920"></div>'
    )

index_html = f"""<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{
        margin: 0;
        width: 1080px;
        height: 1920px;
        overflow: hidden;
        background: #efe6d5;
      }}
      #root {{
        position: relative;
        width: 100%;
        height: 100%;
      }}
      #root > div {{
        position: absolute;
        inset: 0;
      }}
      #captions {{
        z-index: 50;
      }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{TOTAL_DUR:.3f}" data-width="1080" data-height="1920">
{chr(10).join(scene_hosts)}
      <div id="captions" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="{TOTAL_DUR:.3f}" data-track-index="1" data-track-kind="captions" data-width="1080" data-height="1920"></div>
      <audio id="master-audio" class="clip" src="assets/audio/master_audio.wav" data-start="0" data-duration="{TOTAL_DUR:.3f}" data-track-index="2"></audio>
    </div>
    <script>
      window.__timelines["main"] = gsap.timeline({{ paused: true }});
    </script>
  </body>
</html>
"""
with open(os.path.join(HF_DIR, "index.html"), "w", encoding="utf-8") as f:
    f.write(index_html)

print(f"Built HyperFrames V2 project in {HF_DIR} ({len(TIMINGS['scenes'])} scenes, {len(TIMINGS['subtitles'])} verbatim captions, {TOTAL_DUR:.2f}s)")
