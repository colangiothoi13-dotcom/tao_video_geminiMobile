import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-11-chay-bo-nhanh-cham-cinema"
TITLE = "Hội Người Que — Tập 11 (Cinema 2.5D): Chạy chậm vẫn thắng đua 2 vòng hồ?"

# 16 dynamic sunrise lakeside shots sliced cleanly across the 4 original expressive Sulafat takes.
# Zero floating white rounded cards; energy curve lives directly on the rubber running track lanes!
SEGMENTS = [
    {
        "id": "seg1_ngacnhien",
        "style": "Kể hào hứng ngạc nhiên, lên giọng ở câu hỏi",
        "scenes": [
            {
                "id": "sh01_finish_paradox_low",
                "clauses": [
                    {
                        "text": "Đua hai vòng hồ: Na bứt tốc bỏ xa ngay từ vạch xuất phát,",
                        "subs": ["Đua hai vòng hồ: Na bứt tốc", "bỏ xa ngay từ vạch xuất phát,"],
                    },
                ],
            },
            {
                "id": "sh02_chu_tu_cruises_ms",
                "clauses": [
                    {
                        "text": "nhưng sao Chú Tư chạy chậm rì lại ung dung về đích trước?",
                        "subs": ["nhưng sao Chú Tư chạy chậm rì", "lại ung dung về đích trước?"],
                    },
                ],
            },
            {
                "id": "sh03_lap1_na_sprint_track",
                "clauses": [
                    {
                        "text": "Vòng một, Na bung hết sức chạy nước rút như tên bắn,",
                        "subs": ["Vòng một, Na bung hết sức", "chạy nước rút như tên bắn,"],
                    },
                ],
            },
            {
                "id": "sh04_lap1_chu_tu_steady",
                "clauses": [
                    {
                        "text": "còn Chú Tư giữ nhịp chạy bền đều tăm tắp ngay phía sau.",
                        "subs": ["còn Chú Tư giữ nhịp chạy bền", "đều tăm tắp ngay phía sau."],
                    },
                ],
            },
        ],
    },
    {
        "id": "seg2_tomo",
        "style": "Kể kịch tính đảo chiều, nhấn mạnh cú vượt mặt",
        "scenes": [
            {
                "id": "sh05_battery_zero_ecu",
                "clauses": [
                    {
                        "text": "Vừa sang vòng hai, pin thể lực của Na tụt thẳng về không,",
                        "subs": ["Vừa sang vòng hai, pin thể lực", "của Na tụt thẳng về không,"],
                    },
                ],
            },
            {
                "id": "sh06_lap2_overtake_ws",
                "clauses": [
                    {
                        "text": "Na thở dốc đứng khựng, để Chú Tư nhẹ nhàng lướt qua về đích!",
                        "subs": ["Na thở dốc đứng khựng, để Chú Tư", "nhẹ nhàng lướt qua về đích!"],
                    },
                ],
            },
            {
                "id": "sh07_speed_myth_cu",
                "clauses": [
                    {
                        "text": "Tưởng chạy càng nhanh từ đầu sẽ càng lợi thời gian,",
                        "subs": ["Tưởng chạy càng nhanh từ đầu", "sẽ càng lợi thời gian,"],
                    },
                ],
            },
            {
                "id": "sh08_finish_joy_ms",
                "clauses": [
                    {
                        "text": "nhưng ai giữ nhịp chậm lúc đầu lại về đích nhanh hơn hẳn!",
                        "subs": ["nhưng ai giữ nhịp chậm lúc đầu", "lại về đích nhanh hơn hẳn!"],
                    },
                ],
            },
        ],
    },
    {
        "id": "seg3_giaithich",
        "style": "Giải thích khoa học thể thao sắc nét, rõ ràng",
        "scenes": [
            {
                "id": "sh09_track_ar_burn",
                "clauses": [
                    {
                        "text": "Chạy quá sức ngay từ đầu sẽ đốt sạch năng lượng nhanh,",
                        "subs": ["Chạy quá sức ngay từ đầu", "sẽ đốt sạch năng lượng nhanh,"],
                    },
                ],
            },
            {
                "id": "sh10_na_heavy_legs_cu",
                "clauses": [
                    {
                        "text": "khiến chân nặng như chì, tim đập dồn và hụt hơi rất sớm!",
                        "subs": ["khiến chân nặng như chì,", "tim đập dồn và hụt hơi rất sớm!"],
                    },
                ],
            },
            {
                "id": "sh11_negative_split_ar",
                "clauses": [
                    {
                        "text": "Cách của Chú Tư gọi là chiến thuật tăng tốc nửa sau:",
                        "subs": ["Cách của Chú Tư gọi là", "chiến thuật tăng tốc nửa sau:"],
                    },
                ],
            },
            {
                "id": "sh12_kick_surge_track",
                "clauses": [
                    {
                        "text": "nửa đầu giữ bảy mươi phần trăm sức, rồi bứt phá mạnh ở nửa sau!",
                        "subs": ["nửa đầu giữ bảy mươi phần trăm sức,", "rồi bứt phá mạnh ở nửa sau!"],
                    },
                ],
            },
        ],
    },
    {
        "id": "seg4_meoket",
        "style": "Kể vui phấn khởi, ấm áp gần gũi ở câu kết",
        "scenes": [
            {
                "id": "sh13_three_steps_lane",
                "clauses": [
                    {
                        "text": "Nhớ ba mẹo chạy bền: mở màn chậm, thở đều theo từng bước chân,",
                        "subs": ["Nhớ ba mẹo chạy bền: mở màn chậm,", "thở đều theo từng bước chân,"],
                    },
                ],
            },
            {
                "id": "sh14_duo_jog_sunrise",
                "clauses": [
                    {
                        "text": "rồi bung sức ở đoạn cuối, làm việc đường dài cũng y hệt!",
                        "subs": ["rồi bung sức ở đoạn cuối,", "làm việc đường dài cũng y hệt!"],
                    },
                ],
            },
            {
                "id": "sh15_chu_tu_laugh_cu",
                "clauses": [
                    {
                        "text": "Chú Tư cười khà khà rủ Na sáng mai chạy lại cùng nhau.",
                        "subs": ["Chú Tư cười khà khà rủ Na", "sáng mai chạy lại cùng nhau."],
                    },
                ],
            },
            {
                "id": "sh16_lakeside_wave_end",
                "clauses": [
                    {
                        "text": "Bạn thuộc kiểu bung hết ga từ đầu hay giữ sức chạy bền?",
                        "subs": ["Bạn thuộc kiểu bung hết ga từ đầu", "hay giữ sức chạy bền?"],
                    },
                ],
            },
        ],
    },
]

for _seg in SEGMENTS:
    for _sc in _seg["scenes"]:
        for _cl in _sc["clauses"]:
            assert " ".join(_cl["subs"]) == _cl["text"], f"Mismatch in {_sc['id']}: {_cl}"

EXPLICIT_SPLITS = {
    "seg1_ngacnhien": [4.798, 8.781, 12.679],
    "seg2_tomo":      [3.746, 8.269, 11.254],
    "seg3_giaithich": [3.249, 7.343, 10.820],
    "seg4_meoket":    [4.810, 8.950, 12.939],
}


def sfx_plan(sc):
    return [
        ("ding.wav",    sc["sh01_finish_paradox_low"]["start"] + 0.35, 0.46),
        ("pop.wav",     sc["sh02_chu_tu_cruises_ms"]["start"] + 1.00, 0.40),
        ("whoosh.wav",  sc["sh03_lap1_na_sprint_track"]["start"] + 0.15, 0.48),
        ("tick.wav",    sc["sh04_lap1_chu_tu_steady"]["start"] + 0.65, 0.32),
        ("tick.wav",    sc["sh04_lap1_chu_tu_steady"]["start"] + 1.45, 0.32),
        ("buzz.wav",    sc["sh05_battery_zero_ecu"]["start"] + 0.65, 0.46),
        ("whoosh.wav",  sc["sh06_lap2_overtake_ws"]["start"] + 1.10, 0.48),
        ("pop.wav",     sc["sh07_speed_myth_cu"]["start"] + 0.45, 0.40),
        ("ding.wav",    sc["sh08_finish_joy_ms"]["start"] + 0.50, 0.50),
        ("chime.wav",   sc["sh09_track_ar_burn"]["start"] + 0.30, 0.46),
        ("buzz.wav",    sc["sh10_na_heavy_legs_cu"]["start"] + 0.65, 0.34),
        ("chime.wav",   sc["sh11_negative_split_ar"]["start"] + 0.35, 0.46),
        ("whoosh.wav",  sc["sh12_kick_surge_track"]["start"] + 0.50, 0.44),
        ("tick.wav",    sc["sh13_three_steps_lane"]["start"] + 0.70, 0.36),
        ("sparkle.wav", sc["sh14_duo_jog_sunrise"]["start"] + 0.85, 0.46),
        ("sparkle.wav", sc["sh15_chu_tu_laugh_cu"]["start"] + 0.60, 0.46),
        ("sparkle.wav", sc["sh16_lakeside_wave_end"]["start"] + 0.55, 0.46),
    ]


THEME_CSS = """
    .sky-dawn {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #60b8f7 0%, #bae6fd 32%, #fde68a 66%, #fdba74 100%);
    }
    .dawn-sun {
      position: absolute; right: 110px; top: 195px; width: 180px; height: 180px;
      border-radius: 50%;
      background: radial-gradient(circle, #fef9c3 0%, #fde047 52%, rgba(251,146,60,0) 78%);
      box-shadow: 0 0 80px rgba(253,224,71,0.75);
    }
    .hills-far {
      position: absolute; left: -240px; top: 820px; width: 1680px; height: 260px;
      background: linear-gradient(180deg, #65a30d 0%, #4d7c0f 100%);
      border-radius: 42% 48% 0 0 / 60% 50% 0 0;
      border-top: 6px solid #3f6212;
    }
    .lake-strip {
      position: absolute; left: -240px; top: 960px; width: 1680px; height: 280px;
      background: linear-gradient(180deg, #38bdf8 0%, #0ea5e9 55%, #0284c7 100%);
      border-top: 6px solid #7dd3fc;
    }
    .lake-ripple {
      position: absolute; height: 10px; border-radius: 999px;
      background: rgba(255,248,200,0.68);
    }
    .track-rubber {
      position: absolute; left: -320px; top: 1190px; width: 1900px; height: 920px;
      background: linear-gradient(180deg, #dc584c 0%, #c84337 42%, #9e2f26 100%);
      border-top: 12px solid #ffffff;
    }
    .track-white-line {
      position: absolute; left: 0; width: 100%; height: 10px;
      background: rgba(255,255,255,0.82);
    }
    .track-topdown {
      position: absolute; inset: -160px;
      background: repeating-linear-gradient(90deg, #b83b30 0 260px, #ffffff 260px 274px, #c9473b 274px 534px);
    }
    .fg-bollard {
      position: absolute; bottom: -20px; width: 64px; height: 320px;
      background: linear-gradient(90deg, #0f172a 0%, #334155 55%, #0f172a 100%);
      border-radius: 14px 14px 0 0; border: 5px solid #020617;
    }
    .fg-willow {
      position: absolute; top: -60px; right: -40px; width: 320px; height: 480px;
      background: radial-gradient(ellipse at 70% 25%, #3f6212 0%, rgba(54,83,20,0.45) 55%, rgba(0,0,0,0) 76%);
      opacity: 0.72;
    }
    .dawn-light {
      position: absolute; inset: -160px;
      background: linear-gradient(132deg, rgba(254,240,138,0.34) 0%, rgba(251,191,36,0.10) 45%, rgba(255,255,255,0) 72%);
    }
    .sky-question {
      padding: 12px 30px; border-radius: 999px;
      background: rgba(255, 250, 232, 0.96); color: #1c1917;
      border: 5px solid #1c1917; font-size: 32px; font-weight: 800;
      box-shadow: 0 8px 0 rgba(28,25,23,0.85);
    }
"""


def bg_html(sid, cam_cls, cfg):
    mode = cfg.get("bg_mode", "lakeside")
    if mode == "track_ar":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="track-topdown"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    return f"""    <div id="{sid}-far" class="layer">
      <div class="sky-dawn"></div>
      <div class="dawn-sun"></div>
      <div class="hills-far"></div>
      <div class="lake-strip">
        <div class="lake-ripple" style="left:160px; top:52px; width:210px;"></div>
        <div class="lake-ripple" style="left:580px; top:96px; width:280px;"></div>
        <div class="lake-ripple" style="left:820px; top:140px; width:190px;"></div>
      </div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}">
      <div class="track-rubber">
        <div class="track-white-line" style="top:190px;"></div>
        <div class="track-white-line" style="top:420px;"></div>
      </div>
    </div>"""


SCENE_CONFIGS = {
    "sh01_finish_paradox_low": {
        "origin": "540px 1080px", "caption_top": "82%",
        "light_html": '    <div class="dawn-light"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh01_finish_paradox_low-mid", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#sh01_finish_paradox_low-floor", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power1.inOut" }}, 0);""",
    },
    "sh02_chu_tu_cruises_ms": {
        "origin": "540px 1060px", "caption_top": "82%",
        "fg_html": '    <div id="sh02-bollard" class="fg-bollard" style="left:1040px;"></div>',
        "light_html": '    <div class="dawn-light"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh02_chu_tu_cruises_ms-far", {{ x: 42 }}, {{ x: -42, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh02_chu_tu_cruises_ms-floor", {{ x: 92 }}, {{ x: -92, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh02-bollard", {{ x: 140 }}, {{ x: -1240, duration: {d:.3f}, ease: "none" }}, 0);""",
    },
    "sh03_lap1_na_sprint_track": {
        "origin": "540px 1060px", "caption_top": "82%",
        "fg_html": '    <div id="sh03-bollard" class="fg-bollard" style="left:1040px;"></div>\n    <div class="fg-willow"></div>',
        "light_html": '    <div class="dawn-light"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh03_lap1_na_sprint_track-far", {{ x: 150 }}, {{ x: -150, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh03_lap1_na_sprint_track-floor", {{ x: 260 }}, {{ x: -260, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh03-bollard", {{ x: 180 }}, {{ x: -1350, duration: {d:.3f}, ease: "none" }}, 0);""",
    },
    "sh04_lap1_chu_tu_steady": {
        "origin": "540px 1060px", "caption_top": "82%",
        "fg_html": '    <div class="fg-willow"></div>',
        "light_html": '    <div class="dawn-light"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh04_lap1_chu_tu_steady-far", {{ x: 64 }}, {{ x: -64, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh04_lap1_chu_tu_steady-floor", {{ x: 130 }}, {{ x: -130, duration: {d:.3f}, ease: "none" }}, 0);""",
    },
    "sh05_battery_zero_ecu": {
        "origin": "540px 1020px", "caption_top": "82%",
        "light_html": '    <div class="dawn-light"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh05_battery_zero_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power2.out" }}, 0);""",
    },
    "sh06_lap2_overtake_ws": {
        "origin": "540px 1060px", "caption_top": "82%",
        "fg_html": '    <div id="sh06-bollard" class="fg-bollard" style="left:1020px;"></div>',
        "light_html": '    <div class="dawn-light"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh06_lap2_overtake_ws-far", {{ x: 60 }}, {{ x: -60, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh06_lap2_overtake_ws-floor", {{ x: 120 }}, {{ x: -120, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh06-bollard", {{ x: 140 }}, {{ x: -1250, duration: {d:.3f}, ease: "none" }}, 0);""",
    },
    "sh07_speed_myth_cu": {
        "bg_mode": "track_ar", "origin": "540px 960px", "caption_top": "82%",
        "script": lambda d: f"""
    tl.fromTo("#sh07_speed_myth_cu-mid", {{ scale: 1.02 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power1.inOut" }}, 0);""",
    },
    "sh08_finish_joy_ms": {
        "origin": "540px 1040px", "caption_top": "82%",
        "light_html": '    <div class="dawn-light"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh08_finish_joy_ms-mid", {{ scale: 1.0 }}, {{ scale: 1.09, duration: {d:.3f}, ease: "power2.out" }}, 0);""",
    },
    "sh09_track_ar_burn": {
        "bg_mode": "track_ar", "origin": "540px 960px", "caption_top": "82%",
        "script": lambda d: f"""
    tl.fromTo("#sh09_track_ar_burn-mid", {{ scale: 0.98 }}, {{ scale: 1.05, duration: {d:.3f}, ease: "power1.out" }}, 0);""",
    },
    "sh10_na_heavy_legs_cu": {
        "origin": "540px 1020px", "caption_top": "82%",
        "light_html": '    <div class="dawn-light"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh10_na_heavy_legs_cu-mid", {{ scale: 1.0 }}, {{ scale: 1.06, duration: {d:.3f}, ease: "power1.inOut" }}, 0);""",
    },
    "sh11_negative_split_ar": {
        "bg_mode": "track_ar", "origin": "540px 960px", "caption_top": "82%",
        "script": lambda d: f"""
    tl.fromTo("#sh11_negative_split_ar-mid", {{ scale: 0.98 }}, {{ scale: 1.05, duration: {d:.3f}, ease: "power1.out" }}, 0);""",
    },
    "sh12_kick_surge_track": {
        "origin": "540px 1060px", "caption_top": "82%",
        "fg_html": '    <div id="sh12-bollard" class="fg-bollard" style="left:1040px;"></div>',
        "light_html": '    <div class="dawn-light"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh12_kick_surge_track-far", {{ x: 100 }}, {{ x: -100, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh12_kick_surge_track-floor", {{ x: 200 }}, {{ x: -200, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh12-bollard", {{ x: 160 }}, {{ x: -1260, duration: {d:.3f}, ease: "none" }}, 0);""",
    },
    "sh13_three_steps_lane": {
        "origin": "540px 1060px", "caption_top": "82%",
        "light_html": '    <div class="dawn-light"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh13_three_steps_lane-far", {{ x: 40 }}, {{ x: -40, duration: {d:.3f}, ease: "none" }}, 0);""",
    },
    "sh14_duo_jog_sunrise": {
        "origin": "540px 1060px", "caption_top": "82%",
        "fg_html": '    <div class="fg-willow"></div>',
        "light_html": '    <div class="dawn-light"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh14_duo_jog_sunrise-far", {{ x: 70 }}, {{ x: -70, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh14_duo_jog_sunrise-floor", {{ x: 130 }}, {{ x: -130, duration: {d:.3f}, ease: "none" }}, 0);""",
    },
    "sh15_chu_tu_laugh_cu": {
        "origin": "540px 960px", "caption_top": "82%",
        "light_html": '    <div class="dawn-light"></div>',
        "script": lambda d: """""",
    },
    "sh16_lakeside_wave_end": {
        "origin": "540px 1040px", "caption_top": "82%",
        "overlay_html": '    <div class="badge-wrap" style="top:210px;"><div id="sh16-q" class="sky-question" style="opacity:0;">CHẠY RÚT HAY CHẠY BỀN?</div></div>',
        "light_html": '    <div class="dawn-light"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh16_lakeside_wave_end-mid", {{ scale: 1.06 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh16-q", {{ opacity: 0, y: 18, scale: 0.85 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(1.8)" }}, 0.35);""",
    },
}


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "audio":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="upbeat", target_total=52.0, explicit_splits=EXPLICIT_SPLITS
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#bae6fd", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
