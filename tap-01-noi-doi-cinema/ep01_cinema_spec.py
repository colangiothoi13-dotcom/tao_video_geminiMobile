import json
import os
import shutil
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
ORIG_DIR = os.path.join(ROOT, "tap-01-noi-doi")
sys.path.insert(0, ROOT)

from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-01-noi-doi-cinema"
TITLE = "Hội Người Que — Tập 01 (Cinema 2.5D): Sao Kính nhìn 1 cái đã biết Tếu nói dối?"

SHOT_BOUNDS = [
    ("sh01_empty_plate_ots",    0.0000,  3.2208),
    ("sh02_question_cu",        3.2208,  6.1197),
    ("sh03_kinh_place_cake",    6.1197,  8.9138),
    ("sh04_kinh_water_plant",   8.9138, 11.0143),
    ("sh05_teu_sneak_eat",     11.0143, 16.3953),
    ("sh06_kinh_shock_empty",  16.3953, 21.6971),
    ("sh07_teu_forced_smile",  21.6971, 25.1020),
    ("sh08_clue1_eye_dart_cu", 25.1020, 29.0089),
    ("sh09_kinh_step_stare",   29.0089, 31.2164),
    ("sh10_clue2_sweat_cu",    31.2164, 34.8569),
    ("sh11_kinh_glasses_point",34.8569, 40.6771),
    ("sh12_cream_stain_ecu",   40.6771, 43.6531),
    ("sh13_wrapper_floor_ecu", 43.6531, 46.0675),
    ("sh14_teu_3beat_scratch", 46.0675, 50.5396),
    ("sh15_handshake_walkout", 50.5396, 54.8335),
]


def fmt_srt_time(t):
    ms = int(round(max(0.0, t) * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def build_audio_and_timings():
    orig_t = json.load(open(os.path.join(ORIG_DIR, "timings_v2.json"), "r", encoding="utf-8"))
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
        "voice": orig_t["voice"] + " (reused lossless from original EP01 V3)",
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
    shutil.copy2(os.path.join(ORIG_DIR, "master_audio_v2.wav"), os.path.join(hf_audio, "master_audio.wav"))
    print(f"Built EP01 cinema timings ({len(scenes)} shots, {len(subs)} subs, {total:.3f}s) + copied master_audio_v2.wav")


THEME_CSS = """
    .wall-lr {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #fef3c7 0%, #fffbeb 54%, #fde68a 100%);
    }
    .lr-wainscot {
      position: absolute; left: -240px; top: 960px; width: 1560px; height: 420px;
      background: #e5c39c; border-top: 8px solid #b58c63;
    }
    .lr-win {
      position: absolute; right: 54px; top: 245px; width: 310px; height: 490px;
      background: linear-gradient(180deg, #bae6fd 0%, #e0f2fe 70%, #fef9c3 100%);
      border: 14px solid #ffffff; border-radius: 16px;
      box-shadow: 0 12px 26px rgba(120,53,15,0.14);
    }
    .lr-bar-v { position: absolute; left: 50%; top: 0; bottom: 0; width: 10px; background: #ffffff; transform: translateX(-50%); }
    .lr-bar-h { position: absolute; left: 0; right: 0; top: 52%; height: 10px; background: #ffffff; }
    .lr-floor {
      position: absolute; left: -260px; top: 1210px; width: 1620px; height: 920px;
      background: linear-gradient(180deg, #d8b58b 0%, #be9466 55%, #9d754b 100%);
      border-top: 10px solid #7f5a35;
    }
    .lr-sun-ray {
      position: absolute; inset: -160px;
      background: linear-gradient(135deg, rgba(254,240,138,0.0) 15%, rgba(254,243,199,0.38) 50%, rgba(255,255,255,0) 78%);
    }
    .flashback-pill {
      padding: 10px 24px; background: #1e293b; color: #ffde4d;
      border: 5px solid #ffde4d; border-radius: 999px; font-size: 28px; font-weight: 800;
    }
"""


def bg_html(sid, cam_cls, cfg):
    return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-lr"></div>
      <div class="lr-wainscot"></div>
      <div class="lr-win"><div class="lr-bar-v"></div><div class="lr-bar-h"></div></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="lr-floor"></div></div>"""


FB_OV = '    <div class="badge-wrap" style="top:210px;"><div class="flashback-pill">5 PHÚT TRƯỚC</div></div>'

SCENE_CONFIGS = {
    "sh01_empty_plate_ots": {"origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="lr-sun-ray"></div>', "script": lambda d: """"""},
    "sh02_question_cu": {"origin": "540px 940px", "caption_top": "82%", "light_html": '    <div class="lr-sun-ray"></div>', "script": lambda d: f'    tl.fromTo("#sh02_question_cu-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh03_kinh_place_cake": {"origin": "540px 1040px", "caption_top": "82%", "overlay_html": FB_OV, "light_html": '    <div class="lr-sun-ray"></div>', "script": lambda d: """"""},
    "sh04_kinh_water_plant": {"origin": "540px 1040px", "caption_top": "82%", "overlay_html": FB_OV, "light_html": '    <div class="lr-sun-ray"></div>', "script": lambda d: """"""},
    "sh05_teu_sneak_eat": {"origin": "540px 1040px", "caption_top": "82%", "overlay_html": FB_OV, "light_html": '    <div class="lr-sun-ray"></div>', "script": lambda d: """"""},
    "sh06_kinh_shock_empty": {"origin": "540px 1040px", "caption_top": "82%", "overlay_html": FB_OV, "light_html": '    <div class="lr-sun-ray"></div>', "script": lambda d: """"""},
    "sh07_teu_forced_smile": {"origin": "540px 1000px", "caption_top": "82%", "light_html": '    <div class="lr-sun-ray"></div>', "script": lambda d: """"""},
    "sh08_clue1_eye_dart_cu": {"origin": "540px 900px", "caption_top": "82%", "light_html": '    <div class="lr-sun-ray"></div>', "script": lambda d: f'    tl.fromTo("#sh08_clue1_eye_dart_cu-mid", {{ scale: 1.0 }}, {{ scale: 1.12, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh09_kinh_step_stare": {"origin": "540px 1020px", "caption_top": "82%", "light_html": '    <div class="lr-sun-ray"></div>', "script": lambda d: """"""},
    "sh10_clue2_sweat_cu": {"origin": "540px 900px", "caption_top": "82%", "light_html": '    <div class="lr-sun-ray"></div>', "script": lambda d: f'    tl.fromTo("#sh10_clue2_sweat_cu-mid", {{ scale: 1.0 }}, {{ scale: 1.12, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh11_kinh_glasses_point": {"origin": "540px 1000px", "caption_top": "82%", "light_html": '    <div class="lr-sun-ray"></div>', "script": lambda d: """"""},
    "sh12_cream_stain_ecu": {"origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="lr-sun-ray"></div>', "script": lambda d: f'    tl.fromTo("#sh12_cream_stain_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.12, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh13_wrapper_floor_ecu": {"origin": "540px 1280px", "caption_top": "82%", "light_html": '    <div class="lr-sun-ray"></div>', "script": lambda d: f'    tl.fromTo("#sh13_wrapper_floor_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.10, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh14_teu_3beat_scratch": {"origin": "540px 1000px", "caption_top": "82%", "light_html": '    <div class="lr-sun-ray"></div>', "script": lambda d: """"""},
    "sh15_handshake_walkout": {"origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="lr-sun-ray"></div>', "script": lambda d: """"""},
}


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "audio":
        build_audio_and_timings()
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#fffbeb", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
