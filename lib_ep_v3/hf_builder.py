import html
import json
import os
import shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

BASE_CSS = """
    #root {
      position: absolute;
      inset: 0;
      overflow: hidden;
      font-family: "BeVietnamPro", sans-serif;
    }
    .layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .stage-vid {
      position: absolute;
      left: 0;
      top: 440px;
      width: 1080px;
      height: 1200px;
    }
    .stage-vid-full {
      position: absolute;
      left: 0;
      top: 0;
      width: 1080px;
      height: 1920px;
    }
    .fg-layer { z-index: 20; }
    .light-layer { z-index: 25; mix-blend-mode: soft-light; }
    .badge-wrap {
      position: absolute;
      left: 0;
      width: 1080px;
      display: flex;
      justify-content: center;
      pointer-events: none;
    }
    .callout-badge {
      position: relative;
      padding: 13px 30px;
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
    .flashback-pill {
      position: absolute;
      left: 112px;
      top: 222px;
      padding: 10px 24px;
      background: #1e293b;
      color: #ffde4d;
      border: 5px solid #ffde4d;
      border-radius: 999px;
      font-size: 28px;
      font-weight: 800;
      box-shadow: 0 6px 0 rgba(0, 0, 0, 0.35);
    }
    .q-mark {
      position: absolute;
      left: 500px;
      top: 455px;
      font-size: 130px;
      font-weight: 800;
      color: #ffde4d;
      -webkit-text-stroke: 8px #161412;
      text-shadow: 0 10px 0 #161412;
      opacity: 0;
    }
"""


def build_hyperframes_project(
    ep_dir,
    title,
    root_bg,
    theme_css,
    bg_html_fn,
    scene_configs,
    stage_mode="band",
    hide_text=False,
):
    """Build a 9:16 30fps HyperFrames project from timings.json + bespoke per-shot configs.

    stage_mode:
      - "full": full-frame 1080x1920 WebM stage (recommended for new cinematic 2.5D episodes)
      - "band": legacy 1080x1200 @ top:440px (kept for backward compatibility with EP06-11)
    hide_text:
      - True hides captions & optional overlay text/cards for silent visual-clarity QA checks.
    """
    hf_dir = os.path.join(ep_dir, "hf-project")
    comp_dir = os.path.join(hf_dir, "compositions")
    font_dir = os.path.join(hf_dir, "assets", "fonts")
    os.makedirs(comp_dir, exist_ok=True)
    os.makedirs(font_dir, exist_ok=True)

    src_hf = os.path.join(ROOT, "tap-01-noi-doi", "hf-project")
    shutil.copy2(
        os.path.join(src_hf, "assets", "fonts", "BeVietnamPro-ExtraBold.ttf"),
        os.path.join(font_dir, "BeVietnamPro-ExtraBold.ttf"),
    )
    for fn in ["hyperframes.json", "package.json"]:
        p = os.path.join(src_hf, fn)
        if os.path.exists(p):
            shutil.copy2(p, os.path.join(hf_dir, fn))

    timings = json.load(open(os.path.join(ep_dir, "timings.json"), "r", encoding="utf-8"))
    total_dur = round(timings["total_duration"], 3)

    with open(os.path.join(hf_dir, "meta.json"), "w", encoding="utf-8") as f:
        json.dump({
            "title": title,
            "width": 1080,
            "height": 1920,
            "fps": 30,
            "duration": total_dur,
        }, f, ensure_ascii=False, indent=2)

    for sc in timings["scenes"]:
        sid = sc["id"]
        dur = sc["duration"]
        cfg = scene_configs[sid]
        origin = cfg.get("origin", "540px 960px")
        cam_cls = f"{sid}-cam"
        extra_css = f"    .{cam_cls} {{ transform-origin: {origin}; }}\n" + cfg.get("extra_css", "")
        bg_html = bg_html_fn(sid, cam_cls, cfg)
        vid_cls = "stage-vid-full" if cfg.get("stage_mode", stage_mode) == "full" else "stage-vid"
        vid = (
            f'      <video id="{sid}-stage" class="clip {vid_cls}" muted '
            f'src="assets/clips/{sid}.webm" data-start="0" data-duration="{dur:.3f}" '
            f'data-hf-media-start-basis="local" data-track-index="0"></video>'
        )
        fg_inner = cfg.get("fg_html", "")
        fg_block = f'    <div id="{sid}-fg" class="layer fg-layer {cam_cls}">\n{fg_inner}\n    </div>\n' if fg_inner else ""
        light_inner = cfg.get("light_html", "")
        light_block = f'    <div id="{sid}-light" class="layer light-layer">\n{light_inner}\n    </div>\n' if light_inner else ""
        overlay_html = "" if hide_text else cfg.get("overlay_html", "")
        script_body = cfg["script"](dur)

        comp_html = f"""<template>
  <style>
    @font-face {{
      font-family: "BeVietnamPro";
      src: url("assets/fonts/BeVietnamPro-ExtraBold.ttf") format("truetype");
      font-weight: 800;
      font-style: normal;
    }}
{BASE_CSS}
    #root {{ background: {root_bg}; }}
{theme_css}
{extra_css}
  </style>
  <div id="root" data-composition-id="{sid}" data-width="1080" data-height="1920">
{bg_html}
    <div id="{sid}-mid" class="layer {cam_cls}">
{vid}
    </div>
{fg_block}{light_block}{overlay_html}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
{script_body}
    window.__timelines["{sid}"] = tl;
  </script>
</template>
"""
        with open(os.path.join(comp_dir, f"{sid}.html"), "w", encoding="utf-8") as f:
            f.write(comp_html)

    cap_divs = []
    if not hide_text:
        for idx, sub in enumerate(timings["subtitles"]):
            st = sub["start"]
            du = round(max(0.10, sub["end"] - sub["start"]), 3)
            txt = html.escape(sub["text"])
            sc_cfg = scene_configs.get(sub.get("scene", ""), {})
            top_override = sub.get("top") or sc_cfg.get("caption_top")
            style_attr = f' style="top:{top_override};"' if top_override else ""
            cap_divs.append(
                f'    <div id="cap-{idx}" class="clip cap-line"{style_attr} data-start="{st:.3f}" data-duration="{du:.3f}" data-track-index="0">'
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
    #root {{ position: absolute; inset: 0; pointer-events: none; }}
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
      font-size: 64px;
      line-height: 1.24;
      color: #ffffff;
      -webkit-text-stroke: 13px #0b0a09;
      paint-order: stroke fill;
      text-shadow: 0 6px 0 #0b0a09, 0 10px 18px rgba(0, 0, 0, 0.42);
    }}
  </style>
  <div id="root" data-composition-id="captions" data-width="1080" data-height="1920" data-no-timeline="true">
{chr(10).join(cap_divs)}
  </div>
</template>
"""
    with open(os.path.join(comp_dir, "captions.html"), "w", encoding="utf-8") as f:
        f.write(captions_html)

    scene_hosts = [
        f'      <div id="{sc["id"]}" data-composition-id="{sc["id"]}" data-composition-src="compositions/{sc["id"]}.html" '
        f'data-start="{sc["start"]:.3f}" data-duration="{sc["duration"]:.3f}" '
        f'data-track-index="0" data-track-kind="graphics" data-width="1080" data-height="1920"></div>'
        for sc in timings["scenes"]
    ]

    index_html = f"""<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: {root_bg}; }}
      #root {{ position: relative; width: 100%; height: 100%; }}
      #root > div {{ position: absolute; inset: 0; }}
      #captions {{ z-index: 50; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{total_dur:.3f}" data-width="1080" data-height="1920">
{chr(10).join(scene_hosts)}
      <div id="captions" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="{total_dur:.3f}" data-track-index="1" data-track-kind="captions" data-width="1080" data-height="1920"></div>
      <audio id="master-audio" class="clip" src="assets/audio/master_audio.wav" data-start="0" data-duration="{total_dur:.3f}" data-track-index="2"></audio>
    </div>
    <script>
      window.__timelines["main"] = gsap.timeline({{ paused: true }});
    </script>
  </body>
</html>
"""
    with open(os.path.join(hf_dir, "index.html"), "w", encoding="utf-8") as f:
        f.write(index_html)

    print(f"Built HyperFrames project in {hf_dir} ({len(timings['scenes'])} scenes, {len(timings['subtitles'])} captions, {total_dur:.2f}s)")
