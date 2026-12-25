import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-25-to-giay-can-nuoc"
TITLE = "Hội Người Que — Tập 25: Úp ngược cốc nước đầy bằng tờ bìa mỏng"

SEGMENTS = [
    {
        "id": "seg1_hook",
        "style": "Kể tinh nghịch, hồi hộp vui vẻ",
        "scenes": [
            {
                "id": "sh01_sink_bet_hook",
                "clauses": [{
                    "text": "Đứng ngay bên bồn rửa, Kính rót nước đầy sát miệng cốc rồi đặt tờ bìa mỏng lên trên. Tếu giật mình ôm chặt áo trắng lùi lại vì tưởng sắp ăn trọn cả cốc nước.",
                    "subs": [
                        "Đứng ngay bên bồn rửa, Kính rót nước đầy sát miệng cốc",
                        "rồi đặt tờ bìa mỏng lên trên.",
                        "Tếu giật mình ôm chặt áo trắng lùi lại",
                        "vì tưởng sắp ăn trọn cả cốc nước.",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg2_upcoc",
        "style": "Ngạc nhiên thú vị, nhấn chỗ bất ngờ",
        "scenes": [
            {
                "id": "sh02_press_flip_cu",
                "clauses": [{
                    "text": "Kính ấn chặt tờ bìa, nhanh tay úp ngược cả chiếc cốc xuống, rồi từ từ rút bàn tay dưới ra.",
                    "subs": [
                        "Kính ấn chặt tờ bìa,",
                        "nhanh tay úp ngược cả chiếc cốc xuống,",
                        "rồi từ từ rút bàn tay dưới ra.",
                    ],
                }],
            },
            {
                "id": "sh03_teu_shocked_ms",
                "clauses": [{
                    "text": "Chẳng hề có một giọt nào rơi xuống! Tếu há hốc cúi sát xuống ngó xem có giấu keo dán hay không.",
                    "subs": [
                        "Chẳng hề có một giọt nào rơi xuống!",
                        "Tếu há hốc cúi sát xuống",
                        "ngó xem có giấu keo dán hay không.",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg3_giaima",
        "style": "Rõ ràng, tự nhiên, chắc chắn",
        "scenes": [
            {
                "id": "sh04_air_pressure_up_ecu",
                "clauses": [{
                    "text": "Chẳng có phép thuật nào cả: chính không khí xung quanh đang đẩy từ dưới lên mặt tờ bìa mạnh hơn sức nặng của cột nước bên trong cốc.",
                    "subs": [
                        "Chẳng có phép thuật nào cả:",
                        "chính không khí xung quanh đang đẩy từ dưới lên mặt tờ bìa",
                        "mạnh hơn sức nặng của cột nước bên trong cốc.",
                    ],
                }],
            },
            {
                "id": "sh05_wet_rim_seal_ecu",
                "clauses": [{
                    "text": "Mẹo này thành công khi cốc nước đầy gần kín và viền nước giữ chặt tờ bìa để không khí chưa thể lọt vào.",
                    "subs": [
                        "Mẹo này thành công khi cốc nước đầy gần kín",
                        "và viền nước giữ chặt tờ bìa",
                        "để không khí chưa thể lọt vào.",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg4_ket",
        "style": "Vui vẻ hài hước rồi ấm áp",
        "scenes": [
            {
                "id": "sh06_teu_pokes_corner_cu",
                "clauses": [{
                    "text": "Ngứa tay muốn kiểm tra, Tếu rón rén lấy ngón trỏ chọc nhẹ vào góc tờ bìa.",
                    "subs": [
                        "Ngứa tay muốn kiểm tra,",
                        "Tếu rón rén lấy ngón trỏ chọc nhẹ vào góc tờ bìa.",
                    ],
                }],
            },
            {
                "id": "sh07_splash_into_sink_ms",
                "clauses": [{
                    "text": "Không khí lập tức ùa vào, tờ bìa bung ra và cả cốc nước đổ ào xuống bồn rửa!",
                    "subs": [
                        "Không khí lập tức ùa vào,",
                        "tờ bìa bung ra và cả cốc nước đổ ào xuống bồn rửa!",
                    ],
                }],
            },
            {
                "id": "sh08_towel_laugh_end",
                "clauses": [{
                    "text": "Tếu phì cười rũ ống tay áo lấm tấm nước, còn Kính điềm nhiên rút chiếc khăn sạch đưa cho ông bạn.",
                    "subs": [
                        "Tếu phì cười rũ ống tay áo lấm tấm nước,",
                        "còn Kính điềm nhiên rút chiếc khăn sạch đưa cho ông bạn.",
                    ],
                }],
            },
        ],
    },
]

for seg in SEGMENTS:
    for sc in seg["scenes"]:
        for cl in sc["clauses"]:
            assert " ".join(cl["subs"]) == cl["text"], f"Mismatch in {sc['id']}"


def sfx_plan(sc):
    return [
        ("pop.wav",     sc["sh01_sink_bet_hook"]["start"] + 1.10, 0.34),
        ("tick.wav",    sc["sh02_press_flip_cu"]["start"] + 1.40, 0.40),
        ("sparkle.wav", sc["sh03_teu_shocked_ms"]["start"] + 0.50, 0.44),
        ("ding.wav",    sc["sh04_air_pressure_up_ecu"]["start"] + 0.80, 0.42),
        ("pop.wav",     sc["sh05_wet_rim_seal_ecu"]["start"] + 0.90, 0.36),
        ("tick.wav",    sc["sh06_teu_pokes_corner_cu"]["start"] + 1.65, 0.40),
        ("buzz.wav",    sc["sh07_splash_into_sink_ms"]["start"] + 0.50, 0.48),
        ("chime.wav",   sc["sh08_towel_laugh_end"]["start"] + 1.10, 0.44),
    ]


THEME_CSS = """
    .yard-bg {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #99f6e4 0%, #ccfbf1 42%, #f0fdfa 100%);
    }
    .yard-tile {
      position: absolute; left: -240px; top: 680px; width: 1560px; height: 600px;
      background: repeating-linear-gradient(90deg, rgba(13,148,136,0.12) 0 84px, rgba(13,148,136,0.24) 84px 88px);
      border-top: 12px solid #0f766e;
    }
    .yard-floor {
      position: absolute; left: -240px; top: 1260px; width: 1560px; height: 780px;
      background: linear-gradient(180deg, #0d9488 0%, #115e59 100%);
      border-top: 14px solid #042f2e;
    }
    .sci-bg {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #0f172a 0%, #134e4a 100%);
    }
"""


def bg_html(sid, cam_cls, cfg):
    if cfg.get("sci"):
        return f'    <div id="{sid}-far" class="layer"><div class="sci-bg"></div></div>'
    return f"""    <div id="{sid}-far" class="layer">
      <div class="yard-bg"></div>
      <div class="yard-tile"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="yard-floor"></div></div>"""


SCENE_CONFIGS = {
    "sh01_sink_bet_hook": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh01_sink_bet_hook-far", {{ x: -16 }}, {{ x: 16, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh02_press_flip_cu": {"origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh03_teu_shocked_ms": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: ""},
    "sh04_air_pressure_up_ecu": {"sci": True, "origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh05_wet_rim_seal_ecu": {"sci": True, "origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh06_teu_pokes_corner_cu": {"origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh07_splash_into_sink_ms": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh07_splash_into_sink_ms-mid", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh08_towel_laugh_end": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: ""},
}

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "record":
        record_episode_takes(EP_DIR, SEGMENTS)
    elif cmd == "audio":
        build_episode_audio_and_timings(EP_DIR, EP_SLUG, SEGMENTS, sfx_plan, bgm_mode="playful", target_total=52.0)
    elif cmd == "hf":
        build_hyperframes_project(EP_DIR, TITLE, "#99f6e4", THEME_CSS, bg_html, SCENE_CONFIGS, stage_mode="full", hide_text=hide_text)
    else:
        print("Usage: python ep25_spec.py [record|audio|hf]")
