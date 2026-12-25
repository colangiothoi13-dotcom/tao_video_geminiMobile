import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-08-dau-giay-troi-mua-cinema"
TITLE = "Hội Người Que — Tập 08 (Cinema 2.5D): Trời mưa to, Na phá án trong 3 giây?"

SEGMENTS = [
    {
        "id": "seg1_ngacnhien",
        "style": "Kể hồi hộp ngạc nhiên, nhịp gọn",
        "scenes": [
            {
                "id": "sh01_rain_cookie_macro",
                "clauses": [
                    {
                        "text": "Ngoài trời mưa như trút nước, hộp bánh trên tủ bỗng trống trơn.",
                        "subs": ["Ngoài trời mưa như trút nước,", "hộp bánh trên tủ bỗng trống trơn."],
                    },
                ],
            },
            {
                "id": "sh02_na_shoe_glance",
                "clauses": [
                    {
                        "text": "Chỉ liếc nhìn đôi giày, Na vạch mặt thủ phạm trong ba giây!",
                        "subs": ["Chỉ liếc nhìn đôi giày,", "Na vạch mặt thủ phạm trong ba giây!"],
                    },
                ],
            },
            {
                "id": "sh03_chutu_walk_dry",
                "clauses": [
                    {
                        "text": "Chú Tư bình tĩnh bước ra khai nãy giờ ngồi xem bóng đá,",
                        "subs": ["Chú Tư bình tĩnh bước ra khai", "nãy giờ ngồi xem bóng đá,"],
                    },
                ],
            },
            {
                "id": "sh04_chutu_shoes_low",
                "clauses": [
                    {
                        "text": "không hề bước ra khỏi cửa nửa bước.",
                        "subs": ["không hề bước ra khỏi cửa", "nửa bước."],
                    },
                ],
            },
        ],
    },
    {
        "id": "seg2_tomo",
        "style": "Kể tò mò căng thẳng, nhấn nhịp đếm ngược",
        "scenes": [
            {
                "id": "sh05_teu_plead_ms",
                "clauses": [
                    {
                        "text": "Tếu vội thề chắc nịch mình chỉ ở trong phòng ngủ,",
                        "subs": ["Tếu vội thề chắc nịch", "mình chỉ ở trong phòng ngủ,"],
                    },
                ],
            },
            {
                "id": "sh06_rain_window_cu",
                "clauses": [
                    {
                        "text": "trời mưa to thế kia sao dám chạy ra ngoài!",
                        "subs": ["trời mưa to thế kia", "sao dám chạy ra ngoài!"],
                    },
                ],
            },
            {
                "id": "sh07_floor_pov_clue",
                "clauses": [
                    {
                        "text": "Bạn có ba giây nhìn kỹ xuống sàn: ai đang nói dối?",
                        "subs": ["Bạn có ba giây nhìn kỹ xuống sàn:", "ai đang nói dối?"],
                    },
                ],
            },
            {
                "id": "sh08_countdown_321",
                "clauses": [
                    {
                        "text": "Ba, hai, một!",
                        "subs": ["Ba, hai, một!"],
                    },
                ],
            },
        ],
    },
    {
        "id": "seg3_giaithich",
        "style": "Phá án chắc chắn sắc bén, nhấn rõ đối lập",
        "scenes": [
            {
                "id": "sh09_chutu_clean_reveal",
                "clauses": [
                    {
                        "text": "Chính là Tếu! Giày Chú Tư khô cong sạch bóng,",
                        "subs": ["Chính là Tếu!", "Giày Chú Tư khô cong sạch bóng,"],
                    },
                ],
            },
            {
                "id": "sh10_teu_mud_ecu",
                "clauses": [
                    {
                        "text": "còn giày Tếu ướt sũng nước mưa và dính đầy bùn đất!",
                        "subs": ["còn giày Tếu ướt sũng nước mưa", "và dính đầy bùn đất!"],
                    },
                ],
            },
            {
                "id": "sh11_door_trail_ws",
                "clauses": [
                    {
                        "text": "Hóa ra Tếu vừa chạy ngoài mưa vào giấu hộp bánh,",
                        "subs": ["Hóa ra Tếu vừa chạy ngoài mưa vào", "giấu hộp bánh,"],
                    },
                ],
            },
            {
                "id": "sh12_umbrella_rack_cu",
                "clauses": [
                    {
                        "text": "vội cất ô nhưng quên lau sạch vệt nước dưới đế giày!",
                        "subs": ["vội cất ô nhưng quên lau sạch", "vệt nước dưới đế giày!"],
                    },
                ],
            },
        ],
    },
    {
        "id": "seg4_meoket",
        "style": "Kể vui hóm hỉnh, chậm ấm ở câu hỏi cuối",
        "scenes": [
            {
                "id": "sh13_teu_busted_scratch",
                "clauses": [
                    {
                        "text": "Tếu cúi nhìn vũng nước dưới chân, giật mình gãi đầu cười trừ.",
                        "subs": ["Tếu cúi nhìn vũng nước dưới chân,", "giật mình gãi đầu cười trừ."],
                    },
                ],
            },
            {
                "id": "sh14_teu_returns_box",
                "clauses": [
                    {
                        "text": "Hết đường chối cãi, Tếu đành mang trả hộp bánh lên tủ.",
                        "subs": ["Hết đường chối cãi,", "Tếu đành mang trả hộp bánh lên tủ."],
                    },
                ],
            },
            {
                "id": "sh15_na_smirk_cu",
                "clauses": [
                    {
                        "text": "Na chống hông cười nửa miệng đầy đắc thắng.",
                        "subs": ["Na chống hông cười nửa miệng", "đầy đắc thắng."],
                    },
                ],
            },
            {
                "id": "sh16_sunbreak_end",
                "clauses": [
                    {
                        "text": "Bạn có nhìn ra vệt nước trước khi hết ba giây không?",
                        "subs": ["Bạn có nhìn ra vệt nước", "trước khi hết ba giây không?"],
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
    "seg1_ngacnhien": [3.784, 7.456, 9.567],
    "seg2_tomo":      [3.251, 6.547, 11.018],
    "seg3_giaithich": [3.497, 6.852, 10.230],
    "seg4_meoket":    [4.173, 8.099, 11.835],
}


def sfx_plan(sc):
    return [
        ("whoosh.wav",  sc["sh01_rain_cookie_macro"]["start"] + 0.40, 0.42),
        ("pop.wav",     sc["sh02_na_shoe_glance"]["start"] + 0.55, 0.42),
        ("tick.wav",    sc["sh03_chutu_walk_dry"]["start"] + 0.70, 0.36),
        ("pop.wav",     sc["sh05_teu_plead_ms"]["start"] + 0.85, 0.38),
        ("tick.wav",    sc["sh08_countdown_321"]["start"] + 0.25, 0.52),
        ("tick.wav",    sc["sh08_countdown_321"]["start"] + 1.15, 0.52),
        ("ding.wav",    sc["sh08_countdown_321"]["start"] + 2.05, 0.56),
        ("chime.wav",   sc["sh09_chutu_clean_reveal"]["start"] + 0.25, 0.50),
        ("buzz.wav",    sc["sh10_teu_mud_ecu"]["start"] + 0.55, 0.46),
        ("pop.wav",     sc["sh11_door_trail_ws"]["start"] + 0.65, 0.40),
        ("tick.wav",    sc["sh14_teu_returns_box"]["start"] + 1.35, 0.44),
        ("sparkle.wav", sc["sh15_na_smirk_cu"]["start"] + 0.55, 0.46),
        ("sparkle.wav", sc["sh16_sunbreak_end"]["start"] + 0.65, 0.48),
    ]


THEME_CSS = """
    .wall-rain-hall {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #9fb3c8 0%, #c4d2e0 48%, #dbe4ee 100%);
    }
    .wall-sunbreak {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #cbd5e1 0%, #e7eef5 42%, #fef3c7 100%);
    }
    .hall-wainscot {
      position: absolute; left: -240px; top: 960px; width: 1560px; height: 420px;
      background: #8fa5ba; border-top: 8px solid #627d98;
    }
    .hall-wainscot-warm {
      position: absolute; left: -240px; top: 960px; width: 1560px; height: 420px;
      background: #cbd5c0; border-top: 8px solid #94a3b8;
    }
    .rain-win-big {
      position: absolute; right: 54px; top: 270px; width: 320px; height: 500px;
      background: linear-gradient(180deg, #2b425b 0%, #486581 100%);
      border: 14px solid #f1f5f9; border-radius: 18px; overflow: hidden;
      box-shadow: 0 12px 26px rgba(15,23,42,0.22);
    }
    .sun-win-big {
      position: absolute; right: 54px; top: 270px; width: 320px; height: 500px;
      background: linear-gradient(180deg, #7dd3fc 0%, #fef9c3 100%);
      border: 14px solid #ffffff; border-radius: 18px; overflow: hidden;
    }
    .rain-lines {
      position: absolute; inset: -40px;
      background: repeating-linear-gradient(112deg, transparent 0 22px, rgba(186,230,253,0.52) 22px 26px);
    }
    .win-bar-v { position: absolute; left: 50%; top: 0; bottom: 0; width: 10px; background: #f1f5f9; transform: translateX(-50%); }
    .win-bar-h { position: absolute; left: 0; right: 0; top: 52%; height: 10px; background: #f1f5f9; }
    .hall-clock {
      position: absolute; left: 72px; top: 295px; width: 136px; height: 136px;
      background: #fffdf8; border: 8px solid #1e293b; border-radius: 50%;
    }
    .hc-h { position: absolute; left: 50%; top: 50%; width: 8px; height: 34px; background: #1e293b; transform-origin: 50% 100%; transform: translate(-50%,-100%) rotate(-35deg); border-radius: 4px; }
    .hc-m { position: absolute; left: 50%; top: 50%; width: 6px; height: 48px; background: #e11d48; transform-origin: 50% 100%; transform: translate(-50%,-100%) rotate(55deg); border-radius: 4px; }
    .tile-floor-hall {
      position: absolute; left: -260px; top: 1210px; width: 1620px; height: 920px;
      background:
        repeating-linear-gradient(90deg, rgba(100,116,139,0.12) 0 180px, rgba(71,85,105,0.22) 180px 184px),
        linear-gradient(180deg, #dde5ec 0%, #c8d2dc 55%, #aebac7 100%);
      border-top: 10px solid #7d8e9e;
    }
    .tile-floor-top {
      position: absolute; inset: -160px;
      background:
        repeating-linear-gradient(0deg, rgba(71,85,105,0.14) 0 160px, rgba(71,85,105,0.26) 160px 164px),
        repeating-linear-gradient(90deg, rgba(71,85,105,0.12) 0 160px, rgba(71,85,105,0.24) 160px 164px),
        #d7e0e8;
    }
    .rain-light {
      position: absolute; inset: -160px;
      background: linear-gradient(135deg, rgba(148,187,233,0.18) 0%, rgba(255,255,255,0) 60%);
    }
    .sun-break-ray {
      position: absolute; inset: -160px;
      background: linear-gradient(130deg, rgba(254,240,138,0.0) 18%, rgba(254,240,138,0.34) 48%, rgba(255,255,255,0) 78%);
    }
    .sky-question {
      padding: 12px 30px; border-radius: 999px;
      background: rgba(255, 250, 232, 0.96); color: #1c1917;
      border: 5px solid #1c1917; font-size: 30px; font-weight: 800;
      box-shadow: 0 8px 0 rgba(28,25,23,0.85);
    }
"""


def bg_html(sid, cam_cls, cfg):
    mode = cfg.get("bg_mode", "hall")
    if mode == "top_floor":
        return f"""    <div id="{sid}-far" class="layer"><div class="tile-floor-top"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    if mode == "sunbreak":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-sunbreak"></div>
      <div class="hall-wainscot-warm"></div>
      <div class="hall-clock"><div class="hc-h"></div><div class="hc-m"></div></div>
      <div class="sun-win-big"><div class="win-bar-v"></div><div class="win-bar-h"></div></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="tile-floor-hall"></div></div>"""
    return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-rain-hall"></div>
      <div class="hall-wainscot"></div>
      <div class="hall-clock"><div class="hc-h"></div><div class="hc-m"></div></div>
      <div class="rain-win-big"><div class="rain-lines"></div><div class="win-bar-v"></div><div class="win-bar-h"></div></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="tile-floor-hall"></div></div>"""


SCENE_CONFIGS = {
    "sh01_rain_cookie_macro": {"origin": "540px 1020px", "caption_top": "82%", "light_html": '    <div class="rain-light"></div>', "script": lambda d: f'    tl.fromTo("#sh01_rain_cookie_macro-far", {{ x: 45 }}, {{ x: -45, duration: {d:.3f}, ease: "power1.inOut" }}, 0);'},
    "sh02_na_shoe_glance": {"origin": "540px 960px", "caption_top": "82%", "light_html": '    <div class="rain-light"></div>', "script": lambda d: f'    tl.fromTo("#sh02_na_shoe_glance-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh03_chutu_walk_dry": {"origin": "540px 1060px", "caption_top": "82%", "light_html": '    <div class="rain-light"></div>', "script": lambda d: f'    tl.fromTo("#sh03_chutu_walk_dry-far", {{ x: 25 }}, {{ x: -25, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh04_chutu_shoes_low": {"origin": "540px 1280px", "caption_top": "82%", "light_html": '    <div class="rain-light"></div>', "script": lambda d: f'    tl.fromTo("#sh04_chutu_shoes_low-mid", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power1.inOut" }}, 0);'},
    "sh05_teu_plead_ms": {"origin": "540px 1020px", "caption_top": "82%", "light_html": '    <div class="rain-light"></div>', "script": lambda d: f'    tl.fromTo("#sh05_teu_plead_ms-mid", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power1.out" }}, 0);'},
    "sh06_rain_window_cu": {"origin": "540px 1020px", "caption_top": "82%", "light_html": '    <div class="rain-light"></div>', "script": lambda d: """"""},
    "sh07_floor_pov_clue": {"bg_mode": "top_floor", "origin": "540px 1020px", "caption_top": "82%", "script": lambda d: f'    tl.fromTo("#sh07_floor_pov_clue-mid", {{ scale: 1.0 }}, {{ scale: 1.06, duration: {d:.3f}, ease: "power1.inOut" }}, 0);'},
    "sh08_countdown_321": {"origin": "540px 980px", "caption_top": "82%", "light_html": '    <div class="rain-light"></div>', "script": lambda d: f'    tl.fromTo("#sh08_countdown_321-mid", {{ scale: 1.0 }}, {{ scale: 1.12, duration: {d:.3f}, ease: "power1.in" }}, 0);'},
    "sh09_chutu_clean_reveal": {"origin": "540px 1280px", "caption_top": "82%", "light_html": '    <div class="rain-light"></div>', "script": lambda d: f'    tl.fromTo("#sh09_chutu_clean_reveal-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh10_teu_mud_ecu": {"origin": "540px 1280px", "caption_top": "82%", "light_html": '    <div class="rain-light"></div>', "script": lambda d: f'    tl.fromTo("#sh10_teu_mud_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.10, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh11_door_trail_ws": {"bg_mode": "top_floor", "origin": "540px 1020px", "caption_top": "82%", "script": lambda d: f'    tl.fromTo("#sh11_door_trail_ws-mid", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh12_umbrella_rack_cu": {"origin": "540px 1060px", "caption_top": "82%", "light_html": '    <div class="rain-light"></div>', "script": lambda d: """"""},
    "sh13_teu_busted_scratch": {"origin": "540px 1020px", "caption_top": "82%", "light_html": '    <div class="rain-light"></div>', "script": lambda d: """"""},
    "sh14_teu_returns_box": {"origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="rain-light"></div>', "script": lambda d: f'    tl.fromTo("#sh14_teu_returns_box-far", {{ x: 18 }}, {{ x: -18, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh15_na_smirk_cu": {"bg_mode": "sunbreak", "origin": "540px 960px", "caption_top": "82%", "light_html": '    <div class="sun-break-ray"></div>', "script": lambda d: """"""},
    "sh16_sunbreak_end": {
        "bg_mode": "sunbreak", "origin": "540px 1040px", "caption_top": "82%",
        "overlay_html": '    <div class="badge-wrap" style="top:210px;"><div id="sh16-q" class="sky-question" style="opacity:0;">THẤY VỆT NƯỚC TRƯỚC 3 GIÂY?</div></div>',
        "light_html": '    <div class="sun-break-ray"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh16_sunbreak_end-mid", {{ scale: 1.06 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh16-q", {{ opacity: 0, y: 18, scale: 0.85 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(1.8)" }}, 0.35);""",
    },
}


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "audio":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="mystery", target_total=52.0, explicit_splits=EXPLICIT_SPLITS
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#c4d2e0", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
