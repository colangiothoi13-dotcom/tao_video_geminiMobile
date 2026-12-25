import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-12-cua-kinh-sieu-thi"
TITLE = "Hội Người Que — Tập 12: Sao cửa siêu thị tự mở mà Tếu lại đâm sầm?"

SEGMENTS = [
    {
        "id": "seg1_ngacnhien",
        "style": "Kể ngạc nhiên hài hước, lên giọng ở câu hỏi",
        "scenes": [
            {
                "id": "sh01_door_bonk_hook",
                "clauses": [{
                    "text": "Cửa siêu thị tự mở vèo vèo cho bao nhiêu người, vậy mà tới lượt Tếu lại đâm sầm vào kính!",
                    "subs": ["Cửa siêu thị tự mở vèo vèo", "cho bao nhiêu người,", "vậy mà tới lượt Tếu", "lại đâm sầm vào kính!"],
                }],
            },
            {
                "id": "sh02_question_ots",
                "clauses": [{
                    "text": "Sao máy móc lại phân biệt đối xử vậy?",
                    "subs": ["Sao máy móc lại", "phân biệt đối xử vậy?"],
                }],
            },
        ],
    },
    {
        "id": "seg2_tomo",
        "style": "Kể tò mò sinh động, nhịp gọn",
        "scenes": [
            {
                "id": "sh03_na_smooth_pass",
                "clauses": [{
                    "text": "Na vừa thong thả bước giữa thảm chào, hai cánh cửa liền trượt mở êm ru.",
                    "subs": ["Na vừa thong thả bước giữa thảm chào,", "hai cánh cửa liền trượt mở êm ru."],
                }],
            },
            {
                "id": "sh04_teu_icecream_dash",
                "clauses": [{
                    "text": "Thấy quầy kem bên trong, Tếu vội vàng lao sát mép tường bên phải, định lách nhanh vào trước.",
                    "subs": ["Thấy quầy kem bên trong,", "Tếu vội vàng lao sát mép tường bên phải,", "định lách nhanh vào trước."],
                }],
            },
            {
                "id": "sh05_glass_bonk_ecu",
                "clauses": [{
                    "text": "Bốp một cái, mũi Tếu dính chặt lên tấm kính trong suốt, đau điếng cả mặt!",
                    "subs": ["Bốp một cái, mũi Tếu dính chặt", "lên tấm kính trong suốt,", "đau điếng cả mặt!"],
                }],
            },
        ],
    },
    {
        "id": "seg3_giaithich",
        "style": "Giải thích rõ ràng, chắc chắn, nhấn cơ chế",
        "scenes": [
            {
                "id": "sh06_kinh_points_sensor",
                "clauses": [{
                    "text": "Kính đẩy gọng kính rồi chỉ thẳng lên hộp đen nhỏ xíu trên đỉnh khung cửa.",
                    "subs": ["Kính đẩy gọng kính rồi chỉ thẳng", "lên hộp đen nhỏ xíu trên đỉnh khung cửa."],
                }],
            },
            {
                "id": "sh07_sensor_cone_ecu",
                "clauses": [{
                    "text": "Đó là mắt cảm biến chuyển động, chỉ quét đúng vùng hình nón ngay giữa lối đi.",
                    "subs": ["Đó là mắt cảm biến chuyển động,", "chỉ quét đúng vùng hình nón", "ngay giữa lối đi."],
                }],
            },
            {
                "id": "sh08_outside_zone_top",
                "clauses": [{
                    "text": "Tếu chạy lệch ra vách kính cố định bên hông, nằm ngoài tầm quét nên cửa chẳng hề mở ra!",
                    "subs": ["Tếu chạy lệch ra vách kính cố định bên hông,", "nằm ngoài tầm quét", "nên cửa chẳng hề mở ra!"],
                }],
            },
        ],
    },
    {
        "id": "seg4_meoket",
        "style": "Chia sẻ mẹo vui vẻ, chậm ấm ở câu cuối",
        "scenes": [
            {
                "id": "sh09_center_mat_tip",
                "clauses": [{
                    "text": "Lần sau đi cửa tự động, cứ bước thẳng vào giữa thảm chào để cảm biến kịp nhận ra bạn.",
                    "subs": ["Lần sau đi cửa tự động,", "cứ bước thẳng vào giữa thảm chào", "để cảm biến kịp nhận ra bạn."],
                }],
            },
            {
                "id": "sh10_teu_rub_head_cu",
                "clauses": [{
                    "text": "Tếu xoa trán cười trừ, bước lại đúng giữa lối đi",
                    "subs": ["Tếu xoa trán cười trừ,", "bước lại đúng giữa lối đi"],
                }],
            },
            {
                "id": "sh11_walk_in_together",
                "clauses": [{
                    "text": "và cửa lập tức mở rộng đón hai đứa vào mua kem.",
                    "subs": ["và cửa lập tức mở rộng", "đón hai đứa vào mua kem."],
                }],
            },
            {
                "id": "sh12_icecream_end",
                "clauses": [{
                    "text": "Bạn đã bao giờ đâm hụt vào cửa kính trong suốt chưa?",
                    "subs": ["Bạn đã bao giờ đâm hụt", "vào cửa kính trong suốt chưa?"],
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
        ("buzz.wav",    sc["sh01_door_bonk_hook"]["start"] + 1.85, 0.55),
        ("pop.wav",     sc["sh02_question_ots"]["start"] + 0.45, 0.42),
        ("whoosh.wav",  sc["sh03_na_smooth_pass"]["start"] + 1.50, 0.44),
        ("tick.wav",    sc["sh04_teu_icecream_dash"]["start"] + 0.65, 0.40),
        ("buzz.wav",    sc["sh05_glass_bonk_ecu"]["start"] + 0.25, 0.60),
        ("chime.wav",   sc["sh06_kinh_points_sensor"]["start"] + 0.70, 0.48),
        ("sparkle.wav", sc["sh07_sensor_cone_ecu"]["start"] + 0.85, 0.46),
        ("buzz.wav",    sc["sh08_outside_zone_top"]["start"] + 1.40, 0.42),
        ("ding.wav",    sc["sh09_center_mat_tip"]["start"] + 1.60, 0.48),
        ("whoosh.wav",  sc["sh11_walk_in_together"]["start"] + 0.55, 0.44),
        ("sparkle.wav", sc["sh12_icecream_end"]["start"] + 0.60, 0.48),
    ]


THEME_CSS = """
    .mart-sky {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #0ea5e9 0%, #7dd3fc 38%, #e0f2fe 100%);
    }
    .mart-canopy {
      position: absolute; left: -120px; top: 0; width: 1320px; height: 255px;
      background: linear-gradient(180deg, #0f766e 0%, #115e59 78%, #042f2e 100%);
      border-bottom: 16px solid #facc15;
      box-shadow: 0 14px 30px rgba(4,47,46,0.32);
    }
    .mart-sign {
      position: absolute; left: 50%; top: 96px; transform: translateX(-50%);
      padding: 12px 54px; border-radius: 18px;
      background: #facc15; color: #042f2e; border: 7px solid #042f2e;
      font-size: 46px; font-weight: 800; letter-spacing: 0.08em;
    }
    .mart-sidewalk {
      position: absolute; left: -240px; top: 1315px; width: 1560px; height: 760px;
      background:
        repeating-linear-gradient(108deg, rgba(148,163,184,0.18) 0 140px, rgba(100,116,139,0.28) 140px 144px),
        linear-gradient(180deg, #e2e8f0 0%, #cbd5e1 60%, #94a3b8 100%);
      border-top: 12px solid #475569;
    }
    .top-mat-floor {
      position: absolute; inset: -160px;
      background:
        repeating-linear-gradient(0deg, rgba(100,116,139,0.16) 0 150px, rgba(71,85,105,0.24) 150px 154px),
        repeating-linear-gradient(90deg, rgba(100,116,139,0.14) 0 150px, rgba(71,85,105,0.22) 150px 154px),
        linear-gradient(180deg, #dbeafe 0%, #e2e8f0 55%, #cbd5e1 100%);
    }
    .interior-aisle {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #fef3c7 0%, #fffbeb 48%, #e0f2fe 100%);
    }
    .interior-floor {
      position: absolute; left: -240px; top: 1325px; width: 1560px; height: 740px;
      background: linear-gradient(180deg, #bae6fd 0%, #7dd3fc 65%, #38bdf8 100%);
      border-top: 10px solid #0284c7;
    }
    .fg-cart-rail {
      position: absolute; right: -80px; bottom: 80px; width: 280px; height: 220px;
      border: 14px solid #dc2626; border-radius: 24px;
      background: repeating-linear-gradient(90deg, rgba(148,163,184,0.35) 0 24px, transparent 24px 48px);
      opacity: 0.78;
    }
    .mart-sun-wash {
      position: absolute; inset: -160px;
      background: linear-gradient(128deg, rgba(254,240,138,0) 15%, rgba(254,249,195,0.34) 48%, rgba(255,255,255,0) 78%);
    }
    .sky-question {
      padding: 12px 30px; border-radius: 999px;
      background: rgba(255, 250, 232, 0.96); color: #1c1917;
      border: 5px solid #1c1917; font-size: 30px; font-weight: 800;
      box-shadow: 0 8px 0 rgba(28,25,23,0.85);
    }
"""


def bg_html(sid, cam_cls, cfg):
    mode = cfg.get("bg_mode", "facade")
    if mode == "top_mat":
        return f"""    <div id="{sid}-far" class="layer"><div class="top-mat-floor"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    if mode == "interior":
        return f"""    <div id="{sid}-far" class="layer"><div class="interior-aisle"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="interior-floor"></div></div>"""
    return f"""    <div id="{sid}-far" class="layer">
      <div class="mart-sky"></div>
      <div class="mart-canopy"><div class="mart-sign">SIÊU THỊ</div></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="mart-sidewalk"></div></div>"""


SCENE_CONFIGS = {
    "sh01_door_bonk_hook": {"origin": "540px 1040px", "caption_top": "83%", "fg_html": '    <div class="fg-cart-rail"></div>', "light_html": '    <div class="mart-sun-wash"></div>', "script": lambda d: f'    tl.fromTo("#sh01_door_bonk_hook-fg", {{ x: 90 }}, {{ x: -60, duration: {d:.3f}, ease: "power1.out" }}, 0);'},
    "sh02_question_ots": {"origin": "540px 1020px", "caption_top": "83%", "light_html": '    <div class="mart-sun-wash"></div>', "script": lambda d: """"""},
    "sh03_na_smooth_pass": {"origin": "540px 1040px", "caption_top": "83%", "fg_html": '    <div class="fg-cart-rail"></div>', "light_html": '    <div class="mart-sun-wash"></div>', "script": lambda d: f'    tl.fromTo("#sh03_na_smooth_pass-fg", {{ x: 140 }}, {{ x: -120, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh04_teu_icecream_dash": {"origin": "660px 1040px", "caption_top": "83%", "light_html": '    <div class="mart-sun-wash"></div>', "script": lambda d: f'    tl.fromTo("#sh04_teu_icecream_dash-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power1.in" }}, 0);'},
    "sh05_glass_bonk_ecu": {"origin": "540px 920px", "caption_top": "83%", "light_html": '    <div class="mart-sun-wash"></div>', "script": lambda d: f'    tl.fromTo("#sh05_glass_bonk_ecu-mid", {{ scale: 1.08 }}, {{ scale: 1.0, duration: 0.28, ease: "back.out(2)" }}, 0.15);'},
    "sh06_kinh_points_sensor": {"origin": "540px 680px", "caption_top": "83%", "light_html": '    <div class="mart-sun-wash"></div>', "script": lambda d: f'    tl.fromTo("#sh06_kinh_points_sensor-mid", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh07_sensor_cone_ecu": {"origin": "540px 880px", "caption_top": "83%", "script": lambda d: """"""},
    "sh08_outside_zone_top": {"bg_mode": "top_mat", "origin": "540px 980px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh08_outside_zone_top-mid", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power1.inOut" }}, 0);'},
    "sh09_center_mat_tip": {"origin": "540px 1040px", "caption_top": "83%", "light_html": '    <div class="mart-sun-wash"></div>', "script": lambda d: """"""},
    "sh10_teu_rub_head_cu": {"origin": "540px 940px", "caption_top": "83%", "light_html": '    <div class="mart-sun-wash"></div>', "script": lambda d: """"""},
    "sh11_walk_in_together": {"origin": "540px 1040px", "caption_top": "83%", "light_html": '    <div class="mart-sun-wash"></div>', "script": lambda d: f'    tl.fromTo("#sh11_walk_in_together-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power1.inOut" }}, 0);'},
    "sh12_icecream_end": {
        "bg_mode": "interior", "origin": "540px 1020px", "caption_top": "83%",
        "overlay_html": '    <div class="badge-wrap" style="top:185px;"><div id="sh12-q" class="sky-question" style="opacity:0;">TỪNG ĐÂM CỬA KÍNH CHƯA?</div></div>',
        "light_html": '    <div class="mart-sun-wash"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh12_icecream_end-mid", {{ scale: 1.05 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);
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
            bgm_mode="warm", target_total=52.0
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#7dd3fc", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
