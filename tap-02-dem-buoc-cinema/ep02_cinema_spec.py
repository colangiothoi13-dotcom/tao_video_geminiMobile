import json
import os
import shutil
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
ORIG_DIR = os.path.join(ROOT, "tap-02-dem-buoc")
sys.path.insert(0, ROOT)

from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-02-dem-buoc-cinema"
TITLE = "Hội Người Que — Tập 02 (Cinema 2.5D): Sao Tép chạy 30 phút máy vẫn báo 0 bước?"

SHOT_BOUNDS = [
    ("sh01_park_sprint_hook",     0.0000,  3.9336),
    ("sh02_watch_zero_ecu",       3.9336,  5.8593),
    ("sh03_halfhour_handoff",     5.8593,  8.8495),
    ("sh04_tep_snatch_run",       8.8495, 12.3944),
    ("sh05_park_lap_sweat",      12.3944, 16.5139),
    ("sh06_stop_check_zero",     16.5139, 19.8125),
    ("sh07_jump_shake_ms",       19.8125, 23.4542),
    ("sh08_wrist_still_zero_ecu",23.4542, 27.0505),
    ("sh09_accuse_na_ms",        27.0505, 29.6048),
    ("sh10_na_smirk_point_ots",  29.6048, 33.4644),
    ("sh11_peel_nylon_ecu",      33.4644, 36.7047),
    ("sh12_printed_zero_reveal", 36.7047, 40.4576),
    ("sh13_press_power_on",      40.4576, 46.8416),
    ("sh14_tep_shame_scratch",   46.8416, 50.1207),
    ("sh15_run_counting_end",    50.1207, 54.2172),
]


def fmt_srt_time(t):
    ms = int(round(max(0.0, t) * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def build_audio_and_timings():
    orig_t = json.load(open(os.path.join(ORIG_DIR, "timings.json"), "r", encoding="utf-8"))
    scenes = [{"id": sid, "start": round(st, 4), "end": round(en, 4), "duration": round(en - st, 4), "clauses": []}
              for sid, st, en in SHOT_BOUNDS]
    subs = []
    for sub in orig_t["subtitles"]:
        mid = (sub["start"] + sub["end"]) * 0.5
        sc_id = SHOT_BOUNDS[-1][0]
        for sid, st, en in SHOT_BOUNDS:
            if st <= mid < en:
                sc_id = sid
                break
        subs.append({"scene": sc_id, "text": sub["text"], "start": sub["start"], "end": sub["end"]})

    total = orig_t["total_duration"]
    out_timings = {
        "voice": orig_t["voice"] + " (reused lossless from original EP02)",
        "total_duration": total,
        "total_frames_30fps": int(round(total * 30)),
        "scenes": scenes,
        "subtitles": subs,
    }
    with open(os.path.join(EP_DIR, "timings.json"), "w", encoding="utf-8") as f:
        json.dump(out_timings, f, ensure_ascii=False, indent=2)

    srt_lines = [f"{i}\n{fmt_srt_time(s['start'])} --> {fmt_srt_time(s['end'])}\n{s['text']}\n" for i, s in enumerate(subs, 1)]
    with open(os.path.join(EP_DIR, f"{EP_SLUG}.srt"), "w", encoding="utf-8") as f:
        f.write("\n".join(srt_lines))

    hf_audio = os.path.join(EP_DIR, "hf-project", "assets", "audio")
    os.makedirs(hf_audio, exist_ok=True)
    shutil.copy2(os.path.join(ORIG_DIR, "master_audio.wav"), os.path.join(hf_audio, "master_audio.wav"))
    print(f"Built EP02 cinema timings ({len(scenes)} shots, {len(subs)} subs, {total:.3f}s) + copied master_audio.wav")


THEME_CSS = """
    .sky-park {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #60a5fa 0%, #bae6fd 48%, #fef3c7 100%);
    }
    .park-sun {
      position: absolute; right: 90px; top: 205px; width: 150px; height: 150px;
      border-radius: 50%; background: radial-gradient(circle, #fef08a 0%, #fbbf24 100%);
      box-shadow: 0 0 80px rgba(251,191,36,0.55);
    }
    .park-hills {
      position: absolute; left: -240px; top: 820px; width: 1560px; height: 420px;
      background: #4ade80; border-radius: 50% 50% 0 0;
    }
    .park-trees {
      position: absolute; left: -240px; top: 960px; width: 1560px; height: 260px;
      background: repeating-linear-gradient(90deg, #16a34a 0 180px, #22c55e 180px 340px);
    }
    .park-path {
      position: absolute; left: -260px; top: 1210px; width: 1620px; height: 920px;
      background: linear-gradient(180deg, #e7c9a9 0%, #d4a373 55%, #b5835a 100%);
      border-top: 12px solid #65a30d;
    }
    .ecu-park-bg {
      position: absolute; inset: -160px;
      background: radial-gradient(circle at 50% 45%, #e0f2fe 0%, #93c5fd 55%, #3b82f6 100%);
    }
    .park-sun-rays {
      position: absolute; inset: -160px;
      background: linear-gradient(125deg, rgba(254,240,138,0.0) 15%, rgba(254,240,138,0.34) 48%, rgba(255,255,255,0) 78%);
    }
    .fg-bush {
      position: absolute; left: -120px; bottom: -40px; width: 320px; height: 260px;
      border-radius: 50%; background: radial-gradient(circle at 35% 35%, #22c55e 0%, #14532d 100%);
      opacity: 0.72;
    }
    .flashback-pill {
      padding: 10px 24px; background: #1e293b; color: #ffde4d;
      border: 5px solid #ffde4d; border-radius: 999px; font-size: 28px; font-weight: 800;
    }
"""


def bg_html(sid, cam_cls, cfg):
    if cfg.get("bg_mode") == "ecu":
        return f"""    <div id="{sid}-far" class="layer"><div class="ecu-park-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    return f"""    <div id="{sid}-far" class="layer">
      <div class="sky-park"></div>
      <div class="park-sun"></div>
      <div class="park-hills"></div>
      <div class="park-trees"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="park-path"></div></div>"""


FB_OV = '    <div class="badge-wrap" style="top:210px;"><div class="flashback-pill">30 PHÚT TRƯỚC</div></div>'

SCENE_CONFIGS = {
    "sh01_park_sprint_hook": {"origin": "540px 1040px", "caption_top": "82%", "fg_html": '    <div class="fg-bush"></div>', "light_html": '    <div class="park-sun-rays"></div>', "script": lambda d: f'    tl.fromTo("#sh01_park_sprint_hook-far", {{ x: 60 }}, {{ x: -60, duration: {d:.3f}, ease: "none" }}, 0);\n    tl.fromTo("#sh01_park_sprint_hook-fg", {{ x: 240 }}, {{ x: -240, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh02_watch_zero_ecu": {"bg_mode": "ecu", "origin": "540px 960px", "caption_top": "82%", "script": lambda d: f'    tl.fromTo("#sh02_watch_zero_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh03_halfhour_handoff": {"origin": "540px 1040px", "caption_top": "82%", "overlay_html": FB_OV, "light_html": '    <div class="park-sun-rays"></div>', "script": lambda d: """"""},
    "sh04_tep_snatch_run": {"origin": "540px 1040px", "caption_top": "82%", "overlay_html": FB_OV, "light_html": '    <div class="park-sun-rays"></div>', "script": lambda d: """"""},
    "sh05_park_lap_sweat": {"origin": "540px 1040px", "caption_top": "82%", "overlay_html": FB_OV, "fg_html": '    <div class="fg-bush"></div>', "light_html": '    <div class="park-sun-rays"></div>', "script": lambda d: f'    tl.fromTo("#sh05_park_lap_sweat-far", {{ x: 80 }}, {{ x: -80, duration: {d:.3f}, ease: "none" }}, 0);\n    tl.fromTo("#sh05_park_lap_sweat-fg", {{ x: 320 }}, {{ x: -320, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh06_stop_check_zero": {"origin": "540px 980px", "caption_top": "82%", "light_html": '    <div class="park-sun-rays"></div>', "script": lambda d: """"""},
    "sh07_jump_shake_ms": {"origin": "540px 1020px", "caption_top": "82%", "light_html": '    <div class="park-sun-rays"></div>', "script": lambda d: """"""},
    "sh08_wrist_still_zero_ecu": {"bg_mode": "ecu", "origin": "540px 960px", "caption_top": "82%", "script": lambda d: f'    tl.fromTo("#sh08_wrist_still_zero_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.09, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh09_accuse_na_ms": {"origin": "540px 1020px", "caption_top": "82%", "light_html": '    <div class="park-sun-rays"></div>', "script": lambda d: """"""},
    "sh10_na_smirk_point_ots": {"origin": "540px 980px", "caption_top": "82%", "light_html": '    <div class="park-sun-rays"></div>', "script": lambda d: """"""},
    "sh11_peel_nylon_ecu": {"bg_mode": "ecu", "origin": "540px 960px", "caption_top": "82%", "script": lambda d: f'    tl.fromTo("#sh11_peel_nylon_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power1.out" }}, 0);'},
    "sh12_printed_zero_reveal": {"bg_mode": "ecu", "origin": "540px 960px", "caption_top": "82%", "script": lambda d: """"""},
    "sh13_press_power_on": {"bg_mode": "ecu", "origin": "540px 960px", "caption_top": "82%", "script": lambda d: """"""},
    "sh14_tep_shame_scratch": {"origin": "540px 960px", "caption_top": "82%", "light_html": '    <div class="park-sun-rays"></div>', "script": lambda d: """"""},
    "sh15_run_counting_end": {
        "origin": "540px 1040px", "caption_top": "82%",
        "fg_html": '    <div class="fg-bush"></div>',
        "light_html": '    <div class="park-sun-rays"></div>',
        "script": lambda d: f'    tl.fromTo("#sh15_run_counting_end-far", {{ x: 65 }}, {{ x: -65, duration: {d:.3f}, ease: "none" }}, 0);\n    tl.fromTo("#sh15_run_counting_end-fg", {{ x: 260 }}, {{ x: -260, duration: {d:.3f}, ease: "none" }}, 0);',
    },
}


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "audio":
        build_audio_and_timings()
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#bae6fd", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
