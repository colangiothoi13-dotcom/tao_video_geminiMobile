import json
import os
import shutil
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
ORIG_DIR = os.path.join(ROOT, "tap-04-cup-dien")
sys.path.insert(0, ROOT)

from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-04-cup-dien-cinema"
TITLE = "Hội Người Que — Tập 04 (Cinema 2.5D): Mất điện tối om, Kính phá án 3 giây?"

SHOT_BOUNDS = [
    ("sh01_blackout_box_macro",  0.0000,  3.7368),
    ("sh02_kinh_flashlight_ots", 3.7368,  7.1679),
    ("sh03_teu_beam_sweep",      7.1679, 11.0005),
    ("sh04_teu_dark_cu",        11.0005, 13.6228),
    ("sh05_na_sofa_beam",       13.6228, 16.7894),
    ("sh06_na_book_close",      16.7894, 19.6432),
    ("sh07_tep_beam_nervous",   19.6432, 22.8001),
    ("sh08_tep_sweat_cu",       22.8001, 24.6727),
    ("sh09_challenge_3panel",   24.6727, 27.0267),
    ("sh10_countdown_321",      27.0267, 30.0768),
    ("sh11_kinh_point_tep",     30.0768, 32.8540),
    ("sh12_dryer_outlet_ecu",   32.8540, 35.3660),
    ("sh13_lights_on_reveal",   35.3660, 38.6638),
    ("sh14_money_bag_busted",   38.6638, 41.2971),
    ("sh15_tep_returns_box",    41.2971, 44.8684),
    ("sh16_warm_ending",        44.8684, 47.8935),
]


def fmt_srt_time(t):
    ms = int(round(max(0.0, t) * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def build_audio_and_timings():
    orig_t = json.load(open(os.path.join(ORIG_DIR, "timings.json"), "r", encoding="utf-8"))
    subs = []
    scenes = []
    for sid, st, en in SHOT_BOUNDS:
        scenes.append({"id": sid, "start": round(st, 4), "end": round(en, 4), "duration": round(en - st, 4), "clauses": []})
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
        "voice": orig_t["voice"] + " (reused lossless from original EP04)",
        "total_duration": total,
        "total_frames_30fps": int(round(total * 30)),
        "scenes": scenes,
        "subtitles": subs,
    }
    with open(os.path.join(EP_DIR, "timings.json"), "w", encoding="utf-8") as f:
        json.dump(out_timings, f, ensure_ascii=False, indent=2)

    srt_lines = []
    for i, s in enumerate(subs, 1):
        srt_lines.append(f"{i}\n{fmt_srt_time(s['start'])} --> {fmt_srt_time(s['end'])}\n{s['text']}\n")
    with open(os.path.join(EP_DIR, f"{EP_SLUG}.srt"), "w", encoding="utf-8") as f:
        f.write("\n".join(srt_lines))

    hf_audio = os.path.join(EP_DIR, "hf-project", "assets", "audio")
    os.makedirs(hf_audio, exist_ok=True)
    shutil.copy2(os.path.join(ORIG_DIR, "master_audio.wav"), os.path.join(hf_audio, "master_audio.wav"))
    print(f"Built EP04 cinema timings ({len(scenes)} shots, {len(subs)} subs, {total:.3f}s) + copied master_audio.wav")


THEME_CSS = """
    .wall-dark {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #0b1120 0%, #152238 56%, #1e293b 100%);
    }
    .dark-wainscot {
      position: absolute; left: -240px; top: 960px; width: 1560px; height: 420px;
      background: #172033; border-top: 8px solid #334155;
    }
    .dark-floor {
      position: absolute; left: -260px; top: 1210px; width: 1620px; height: 920px;
      background: linear-gradient(180deg, #1e293b 0%, #0f172a 75%);
      border-top: 10px solid #334155;
    }
    .night-win {
      position: absolute; right: 64px; top: 270px; width: 280px; height: 440px;
      background: linear-gradient(180deg, #020617 0%, #1e293b 100%);
      border: 12px solid #334155; border-radius: 16px;
    }
    .wall-warm {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #fde68a 0%, #fef3c7 52%, #fffbeb 100%);
    }
    .warm-wainscot {
      position: absolute; left: -240px; top: 960px; width: 1560px; height: 420px;
      background: #d6b58f; border-top: 8px solid #a07c55;
    }
    .warm-floor {
      position: absolute; left: -260px; top: 1210px; width: 1620px; height: 920px;
      background: linear-gradient(180deg, #d8b58b 0%, #b58d61 75%);
      border-top: 10px solid #8a643d;
    }
    .warm-win {
      position: absolute; right: 64px; top: 270px; width: 280px; height: 440px;
      background: linear-gradient(180deg, #0f172a 0%, #334155 100%);
      border: 12px solid #ffffff; border-radius: 16px;
    }
    .ceiling-glow {
      position: absolute; left: 50%; top: -80px; width: 1100px; height: 900px;
      transform: translateX(-50%);
      background: radial-gradient(circle, rgba(254,240,138,0.52) 0%, rgba(254,240,138,0) 70%);
    }
    .wall-outlet-bg {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #162032 0%, #1e293b 100%);
    }
    .win-cross-v { position: absolute; left: 50%; top: 0; bottom: 0; width: 10px; background: currentColor; transform: translateX(-50%); }
    .win-cross-h { position: absolute; left: 0; right: 0; top: 52%; height: 10px; background: currentColor; }
    .sky-question {
      padding: 12px 30px; border-radius: 999px;
      background: rgba(255, 250, 232, 0.96); color: #1c1917;
      border: 5px solid #1c1917; font-size: 32px; font-weight: 800;
      box-shadow: 0 8px 0 rgba(28,25,23,0.85);
    }
    .flash-white {
      position: absolute; inset: 0; background: #fef9c3; opacity: 0;
    }
"""


def bg_html(sid, cam_cls, cfg):
    mode = cfg.get("bg_mode", "dark")
    if mode == "warm":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-warm"></div>
      <div class="warm-wainscot"></div>
      <div class="warm-win" style="color:#ffffff;"><div class="win-cross-v"></div><div class="win-cross-h"></div></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="warm-floor"></div></div>"""
    if mode == "outlet":
        return f"""    <div id="{sid}-far" class="layer"><div class="wall-outlet-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-dark"></div>
      <div class="dark-wainscot"></div>
      <div class="night-win" style="color:#334155;"><div class="win-cross-v"></div><div class="win-cross-h"></div></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="dark-floor"></div></div>"""


SCENE_CONFIGS = {
    "sh01_blackout_box_macro": {"origin": "540px 1040px", "caption_top": "82%", "script": lambda d: f'    tl.fromTo("#sh01_blackout_box_macro-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power1.inOut" }}, 0);'},
    "sh02_kinh_flashlight_ots": {"origin": "540px 1020px", "caption_top": "82%", "script": lambda d: """"""},
    "sh03_teu_beam_sweep": {"origin": "540px 1000px", "caption_top": "82%", "script": lambda d: """"""},
    "sh04_teu_dark_cu": {"origin": "540px 920px", "caption_top": "82%", "script": lambda d: f'    tl.fromTo("#sh04_teu_dark_cu-mid", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power1.out" }}, 0);'},
    "sh05_na_sofa_beam": {"origin": "540px 1000px", "caption_top": "82%", "script": lambda d: """"""},
    "sh06_na_book_close": {"origin": "540px 1060px", "caption_top": "82%", "script": lambda d: f'    tl.fromTo("#sh06_na_book_close-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh07_tep_beam_nervous": {"origin": "540px 1000px", "caption_top": "82%", "script": lambda d: """"""},
    "sh08_tep_sweat_cu": {"origin": "540px 920px", "caption_top": "82%", "script": lambda d: f'    tl.fromTo("#sh08_tep_sweat_cu-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power1.out" }}, 0);'},
    "sh09_challenge_3panel": {"origin": "540px 980px", "caption_top": "82%", "script": lambda d: """"""},
    "sh10_countdown_321": {"origin": "540px 960px", "caption_top": "82%", "script": lambda d: f'    tl.fromTo("#sh10_countdown_321-mid", {{ scale: 1.0 }}, {{ scale: 1.12, duration: {d:.3f}, ease: "power1.in" }}, 0);'},
    "sh11_kinh_point_tep": {"origin": "540px 1020px", "caption_top": "82%", "script": lambda d: """"""},
    "sh12_dryer_outlet_ecu": {"bg_mode": "outlet", "origin": "540px 980px", "caption_top": "82%", "script": lambda d: f'    tl.fromTo("#sh12_dryer_outlet_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh13_lights_on_reveal": {
        "bg_mode": "dark", "origin": "540px 1040px", "caption_top": "82%",
        "overlay_html": '    <div id="sh13-flash" class="layer flash-white"></div>',
        "script": lambda d: """
    tl.to("#sh13-flash", { opacity: 0.72, duration: 0.08, ease: "power2.out" }, 1.18);
    tl.to("#sh13-flash", { opacity: 0.0, duration: 0.35, ease: "power2.in" }, 1.26);""",
    },
    "sh14_money_bag_busted": {"bg_mode": "warm", "origin": "540px 1100px", "caption_top": "82%", "light_html": '    <div class="ceiling-glow"></div>', "script": lambda d: f'    tl.fromTo("#sh14_money_bag_busted-mid", {{ scale: 1.0 }}, {{ scale: 1.09, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh15_tep_returns_box": {"bg_mode": "warm", "origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="ceiling-glow"></div>', "script": lambda d: """"""},
    "sh16_warm_ending": {
        "bg_mode": "warm", "origin": "540px 1040px", "caption_top": "82%",
        "overlay_html": '    <div class="badge-wrap" style="top:210px;"><div id="sh16-q" class="sky-question" style="opacity:0;">ĐOÁN ĐÚNG TRƯỚC 3 GIÂY?</div></div>',
        "light_html": '    <div class="ceiling-glow"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh16_warm_ending-mid", {{ scale: 1.05 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh16-q", {{ opacity: 0, y: 18, scale: 0.85 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(1.8)" }}, 0.35);""",
    },
}


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "audio":
        build_audio_and_timings()
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#0f172a", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
