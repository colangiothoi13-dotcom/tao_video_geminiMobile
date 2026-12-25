import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-13-mua-chay-hay-di"
TITLE = "Hội Người Que — Tập 13: Trời mưa không ô: Chạy nhanh hay đi bộ ít ướt hơn?"

SEGMENTS = [
    {
        "id": "seg1_ngacnhien",
        "style": "Kể ngạc nhiên tò mò, lên giọng ở câu hỏi",
        "scenes": [
            {
                "id": "sh01_rain_split_hook",
                "clauses": [{
                    "text": "Trời đổ mưa rào mà quên mang ô: chạy hết tốc lực hay cứ đi bộ bình tĩnh sẽ ít ướt hơn?",
                    "subs": ["Trời đổ mưa rào mà quên mang ô:", "chạy hết tốc lực hay cứ đi bộ bình tĩnh", "sẽ ít ướt hơn?"],
                }],
            },
            {
                "id": "sh02_face_splash_cu",
                "clauses": [{
                    "text": "Chạy nhanh có bị tạt mưa nhiều hơn không?",
                    "subs": ["Chạy nhanh có bị tạt mưa", "nhiều hơn không?"],
                }],
            },
        ],
    },
    {
        "id": "seg2_tomo",
        "style": "Kể sinh động, nhịp nhanh gọn",
        "scenes": [
            {
                "id": "sh03_tep_sprint_track",
                "clauses": [{
                    "text": "Mưa vừa trút xuống giữa phố, Tép cắm đầu chạy nước rút một mạch về mái hiên.",
                    "subs": ["Mưa vừa trút xuống giữa phố,", "Tép cắm đầu chạy nước rút", "một mạch về mái hiên."],
                }],
            },
            {
                "id": "sh04_na_stroll_ms",
                "clauses": [{
                    "text": "Na lại sợ chạy nhanh bị tạt ướt mặt nên cứ thong thả bước từng bước.",
                    "subs": ["Na lại sợ chạy nhanh bị tạt ướt mặt", "nên cứ thong thả bước từng bước."],
                }],
            },
            {
                "id": "sh05_awning_compare_ots",
                "clauses": [{
                    "text": "Vào tới chỗ Cô Sáu, ai ngờ áo Na ướt sũng nhỏ giọt, còn Tép lại khô ráo hơn hẳn!",
                    "subs": ["Vào tới chỗ Cô Sáu,", "ai ngờ áo Na ướt sũng nhỏ giọt,", "còn Tép lại khô ráo hơn hẳn!"],
                }],
            },
        ],
    },
    {
        "id": "seg3_giaithich",
        "style": "Giải thích rõ ràng, chắc chắn, nhấn đối lập",
        "scenes": [
            {
                "id": "sh06_front_rain_diagram",
                "clauses": [{
                    "text": "Vật lý chứng minh rồi: trên cùng một quãng đường, lượng mưa tạt vào mặt trước là y hệt nhau.",
                    "subs": ["Vật lý chứng minh rồi:", "trên cùng một quãng đường,", "lượng mưa tạt vào mặt trước là y hệt nhau."],
                }],
            },
            {
                "id": "sh07_top_rain_timer",
                "clauses": [{
                    "text": "Nhưng lượng mưa rơi từ trên đỉnh đầu xuống lại phụ thuộc hoàn toàn vào thời gian bạn ở ngoài trời.",
                    "subs": ["Nhưng lượng mưa rơi từ trên đỉnh đầu xuống", "lại phụ thuộc hoàn toàn vào thời gian", "bạn ở ngoài trời."],
                }],
            },
            {
                "id": "sh08_walk_soaked_cu",
                "clauses": [{
                    "text": "Đi bộ càng lâu, đầu và vai càng hứng trọn hàng trăm hạt mưa rơi thẳng xuống!",
                    "subs": ["Đi bộ càng lâu,", "đầu và vai càng hứng trọn", "hàng trăm hạt mưa rơi thẳng xuống!"],
                }],
            },
        ],
    },
    {
        "id": "seg4_meoket",
        "style": "Chia sẻ mẹo hào hứng, chậm ấm ở câu cuối",
        "scenes": [
            {
                "id": "sh09_run_tip_action",
                "clauses": [{
                    "text": "Vì vậy khi gặp mưa bất chợt, cứ mạnh dạn chạy nhanh về chỗ trú để cắt giảm thời gian dính mưa.",
                    "subs": ["Vì vậy khi gặp mưa bất chợt,", "cứ mạnh dạn chạy nhanh về chỗ trú", "để cắt giảm thời gian dính mưa."],
                }],
            },
            {
                "id": "sh10_cosau_towels",
                "clauses": [{
                    "text": "Cô Sáu đưa khăn khô cho cả hai,",
                    "subs": ["Cô Sáu đưa khăn khô cho cả hai,"],
                }],
            },
            {
                "id": "sh11_na_laughs_cu",
                "clauses": [{
                    "text": "Tép cười hớn hở còn Na bật cười chịu thua.",
                    "subs": ["Tép cười hớn hở", "còn Na bật cười chịu thua."],
                }],
            },
            {
                "id": "sh12_rain_question_end",
                "clauses": [{
                    "text": "Bình thường gặp mưa không ô, bạn chọn chạy hay đi bộ?",
                    "subs": ["Bình thường gặp mưa không ô,", "bạn chọn chạy hay đi bộ?"],
                }],
            },
        ],
    },
]

for _seg in SEGMENTS:
    for _sc in _seg["scenes"]:
        for _cl in _sc["clauses"]:
            assert " ".join(_cl["subs"]) == _cl["text"], f"Mismatch in {_sc['id']}: {_cl}"


def sfx_plan(sc):
    return [
        ("whoosh.wav",  sc["sh01_rain_split_hook"]["start"] + 0.50, 0.44),
        ("pop.wav",     sc["sh02_face_splash_cu"]["start"] + 0.50, 0.42),
        ("whoosh.wav",  sc["sh03_tep_sprint_track"]["start"] + 0.65, 0.44),
        ("tick.wav",    sc["sh04_na_stroll_ms"]["start"] + 0.85, 0.36),
        ("ding.wav",    sc["sh05_awning_compare_ots"]["start"] + 1.45, 0.50),
        ("chime.wav",   sc["sh06_front_rain_diagram"]["start"] + 0.45, 0.46),
        ("tick.wav",    sc["sh07_top_rain_timer"]["start"] + 1.15, 0.44),
        ("buzz.wav",    sc["sh08_walk_soaked_cu"]["start"] + 1.10, 0.40),
        ("whoosh.wav",  sc["sh09_run_tip_action"]["start"] + 0.85, 0.46),
        ("pop.wav",     sc["sh10_cosau_towels"]["start"] + 0.55, 0.40),
        ("sparkle.wav", sc["sh12_rain_question_end"]["start"] + 0.65, 0.48),
    ]


THEME_CSS = """
    .dusk-rain-sky {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #0f172a 0%, #1e293b 48%, #334155 100%);
    }
    .city-silhouettes {
      position: absolute; left: -240px; top: 680px; width: 1560px; height: 680px;
      background: repeating-linear-gradient(90deg, #1e293b 0 140px, #0f172a 140px 260px, #172033 260px 410px);
      opacity: 0.72;
    }
    .streetlamp-glow {
      position: absolute; right: 120px; top: 260px; width: 420px; height: 420px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(253,224,71,0.45) 0%, rgba(253,224,71,0) 70%);
    }
    .wet-asphalt {
      position: absolute; left: -240px; top: 1335px; width: 1560px; height: 740px;
      background: linear-gradient(180deg, #334155 0%, #1e293b 45%, #0f172a 100%);
      border-top: 10px solid #64748b;
    }
    .shelter-warm-bg {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #1e293b 0%, #2d3748 45%, #3b2f2f 100%);
    }
    .shelter-awning {
      position: absolute; left: -80px; top: 0; width: 1240px; height: 220px;
      background: repeating-linear-gradient(90deg, #b45309 0 90px, #fef3c7 90px 180px);
      border-bottom: 14px solid #78350f;
    }
    .shelter-lamp {
      position: absolute; left: 50%; top: 200px; transform: translateX(-50%);
      width: 960px; height: 820px;
      background: radial-gradient(circle, rgba(254,240,138,0.34) 0%, rgba(254,240,138,0) 70%);
    }
    .physics-dark-bg {
      position: absolute; inset: -160px;
      background: radial-gradient(circle at 50% 42%, #1e3a5f 0%, #0f172a 70%, #020617 100%);
    }
    .fg-lamp-post {
      position: absolute; left: 40px; top: -60px; width: 44px; height: 2040px;
      background: linear-gradient(90deg, #020617, #1e293b);
      opacity: 0.72;
    }
    .sky-question {
      padding: 12px 30px; border-radius: 999px;
      background: rgba(255, 250, 232, 0.96); color: #1c1917;
      border: 5px solid #1c1917; font-size: 30px; font-weight: 800;
      box-shadow: 0 8px 0 rgba(28,25,23,0.85);
    }
"""


def bg_html(sid, cam_cls, cfg):
    mode = cfg.get("bg_mode", "street")
    if mode == "physics":
        return f"""    <div id="{sid}-far" class="layer"><div class="physics-dark-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    if mode == "shelter":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="shelter-warm-bg"></div>
      <div class="shelter-awning"></div>
      <div class="shelter-lamp"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="wet-asphalt"></div></div>"""
    return f"""    <div id="{sid}-far" class="layer">
      <div class="dusk-rain-sky"></div>
      <div class="city-silhouettes"></div>
      <div class="streetlamp-glow"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="wet-asphalt"></div></div>"""


SCENE_CONFIGS = {
    "sh01_rain_split_hook": {"origin": "540px 1040px", "caption_top": "83%", "fg_html": '    <div class="fg-lamp-post"></div>', "script": lambda d: f'    tl.fromTo("#sh01_rain_split_hook-fg", {{ x: 960 }}, {{ x: -240, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh02_face_splash_cu": {"origin": "540px 920px", "caption_top": "83%", "script": lambda d: """"""},
    "sh03_tep_sprint_track": {"origin": "540px 1040px", "caption_top": "83%", "fg_html": '    <div class="fg-lamp-post"></div>', "script": lambda d: f'    tl.fromTo("#sh03_tep_sprint_track-fg", {{ x: 1020 }}, {{ x: -260, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh04_na_stroll_ms": {"origin": "540px 1040px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh04_na_stroll_ms-far", {{ x: 30 }}, {{ x: -30, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh05_awning_compare_ots": {"bg_mode": "shelter", "origin": "540px 1020px", "caption_top": "83%", "script": lambda d: """"""},
    "sh06_front_rain_diagram": {"bg_mode": "physics", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh07_top_rain_timer": {"bg_mode": "physics", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh08_walk_soaked_cu": {"origin": "540px 960px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh08_walk_soaked_cu-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power1.out" }}, 0);'},
    "sh09_run_tip_action": {"origin": "540px 1040px", "caption_top": "83%", "fg_html": '    <div class="fg-lamp-post"></div>', "script": lambda d: f'    tl.fromTo("#sh09_run_tip_action-fg", {{ x: 960 }}, {{ x: -240, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh10_cosau_towels": {"bg_mode": "shelter", "origin": "540px 1040px", "caption_top": "83%", "script": lambda d: """"""},
    "sh11_na_laughs_cu": {"bg_mode": "shelter", "origin": "540px 1000px", "caption_top": "83%", "script": lambda d: """"""},
    "sh12_rain_question_end": {
        "bg_mode": "shelter", "origin": "540px 1040px", "caption_top": "83%",
        "overlay_html": '    <div class="badge-wrap" style="top:245px;"><div id="sh12-q" class="sky-question" style="opacity:0;">GẶP MƯA: CHẠY HAY ĐI BỘ?</div></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh12_rain_question_end-mid", {{ scale: 1.05 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh12-q", {{ opacity: 0, y: 18, scale: 0.85 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(1.8)" }}, 0.35);""",
    },
}


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "record":
        record_episode_takes(EP_DIR, SEGMENTS)
    elif cmd == "audio":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="energetic", target_total=52.0
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#0f172a", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
