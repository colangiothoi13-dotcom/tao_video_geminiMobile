import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-26-qua-cam-noi-chim"
TITLE = "Hội Người Que — Tập 26: Quả cam còn vỏ nổi phềnh, bóc vỏ lại chìm?"

SEGMENTS = [
    {
        "id": "seg1_hook",
        "style": "Kể nhẹ nhàng ngạc nhiên thú vị",
        "scenes": [
            {
                "id": "sh01_whole_orange_floats_hook",
                "clauses": [{
                    "text": "Chiều mát ngoài hiên, Na thả nguyên một quả cam tròn nặng vào bể nước. Tưởng nó sẽ chìm nghỉm, ai dè quả cam bật thẳng lên mặt nước nổi phềnh.",
                    "subs": [
                        "Chiều mát ngoài hiên, Na thả nguyên một quả cam tròn nặng vào bể nước.",
                        "Tưởng nó sẽ chìm nghỉm,",
                        "ai dè quả cam bật thẳng lên mặt nước nổi phềnh.",
                    ],
                }],
            },
            {
                "id": "sh02_peeled_orange_sinks_ms",
                "clauses": [{
                    "text": "Chưa tin mắt mình, Na bóc sạch vỏ cho quả cam nhẹ bớt rồi thả lại. Lạ chưa, lần này nó lại chìm thẳng xuống đáy bể!",
                    "subs": [
                        "Chưa tin mắt mình, Na bóc sạch vỏ cho quả cam nhẹ bớt rồi thả lại.",
                        "Lạ chưa, lần này nó lại chìm thẳng xuống đáy bể!",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg2_khampha",
        "style": "Ấm áp tò mò, rõ nét",
        "scenes": [
            {
                "id": "sh03_chutu_pinches_peel_cu",
                "clauses": [{
                    "text": "Thấy Na ngơ ngác, Chú Tư quay sang kẹp lấy một miếng vỏ cam, khẽ bóp nhẹ cho cô bé nhìn kỹ lớp cùi trắng xốp bên trong.",
                    "subs": [
                        "Thấy Na ngơ ngác, Chú Tư quay sang kẹp lấy một miếng vỏ cam,",
                        "khẽ bóp nhẹ cho cô bé nhìn kỹ lớp cùi trắng xốp bên trong.",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg3_giaima",
        "style": "Giải thích rõ ràng, gần gũi",
        "scenes": [
            {
                "id": "sh04_air_pockets_ecu",
                "clauses": [{
                    "text": "Chính lớp vỏ xốp này giấu hàng nghìn túi khí li ti, hoạt động chẳng khác nào một chiếc áo phao bao quanh quả cam.",
                    "subs": [
                        "Chính lớp vỏ xốp này giấu hàng nghìn túi khí li ti,",
                        "hoạt động chẳng khác nào một chiếc áo phao bao quanh quả cam.",
                    ],
                }],
            },
            {
                "id": "sh05_density_compare_ecu",
                "clauses": [{
                    "text": "Có vỏ phao, khối lượng riêng trung bình của cả quả nhẹ hơn nước nên nổi. Bóc vỏ mất áo phao rồi, phần ruột mọng nước đặc hơn nước nên chìm ngay.",
                    "subs": [
                        "Có vỏ phao, khối lượng riêng trung bình của cả quả nhẹ hơn nước nên nổi.",
                        "Bóc vỏ mất áo phao rồi,",
                        "phần ruột mọng nước đặc hơn nước nên chìm ngay.",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg4_ket",
        "style": "Vui tươi ấm áp cuối câu",
        "scenes": [
            {
                "id": "sh06_peel_boat_test_ms",
                "clauses": [{
                    "text": "Na thả thử một dải vỏ cam xuống bể: quả nhiên, chiếc thuyền cam nhỏ cứ bồng bềnh trên mặt nước!",
                    "subs": [
                        "Na thả thử một dải vỏ cam xuống bể:",
                        "quả nhiên, chiếc thuyền cam nhỏ cứ bồng bềnh trên mặt nước!",
                    ],
                }],
            },
            {
                "id": "sh07_share_orange_end",
                "clauses": [{
                    "text": "Chú Tư tách một múi cam ngọt đưa cho Na, rồi cười rung cả vai ngắm chiếc thuyền vỏ lướt nhẹ trên mặt bể.",
                    "subs": [
                        "Chú Tư tách một múi cam ngọt đưa cho Na,",
                        "rồi cười rung cả vai ngắm chiếc thuyền vỏ lướt nhẹ trên mặt bể.",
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
        ("pop.wav",     sc["sh01_whole_orange_floats_hook"]["start"] + 2.10, 0.36),
        ("buzz.wav",    sc["sh02_peeled_orange_sinks_ms"]["start"] + 3.00, 0.38),
        ("tick.wav",    sc["sh03_chutu_pinches_peel_cu"]["start"] + 1.40, 0.36),
        ("ding.wav",    sc["sh04_air_pockets_ecu"]["start"] + 0.80, 0.42),
        ("sparkle.wav", sc["sh05_density_compare_ecu"]["start"] + 1.10, 0.40),
        ("pop.wav",     sc["sh06_peel_boat_test_ms"]["start"] + 1.50, 0.36),
        ("chime.wav",   sc["sh07_share_orange_end"]["start"] + 1.20, 0.44),
    ]


THEME_CSS = """
    .porch-sky {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #fb923c 0%, #fed7aa 38%, #fef3c7 100%);
    }
    .porch-hill {
      position: absolute; left: -240px; top: 760px; width: 1560px; height: 480px;
      background: linear-gradient(180deg, #4ade80 0%, #16a34a 100%);
      border-radius: 50% 50% 0 0 / 120px 120px 0 0; opacity: 0.48;
    }
    .porch-floor {
      position: absolute; left: -240px; top: 1240px; width: 1560px; height: 780px;
      background: linear-gradient(180deg, #b45309 0%, #78350f 100%);
      border-top: 14px solid #451a03;
    }
    .sci-bg {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #0c4a6e 0%, #0f172a 100%);
    }
"""


def bg_html(sid, cam_cls, cfg):
    if cfg.get("sci"):
        return f'    <div id="{sid}-far" class="layer"><div class="sci-bg"></div></div>'
    return f"""    <div id="{sid}-far" class="layer">
      <div class="porch-sky"></div>
      <div class="porch-hill"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="porch-floor"></div></div>"""


SCENE_CONFIGS = {
    "sh01_whole_orange_floats_hook": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh01_whole_orange_floats_hook-far", {{ x: -16 }}, {{ x: 16, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh02_peeled_orange_sinks_ms": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: ""},
    "sh03_chutu_pinches_peel_cu": {"origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh04_air_pockets_ecu": {"sci": True, "origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh05_density_compare_ecu": {"sci": True, "origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh06_peel_boat_test_ms": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: ""},
    "sh07_share_orange_end": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh07_share_orange_end-mid", {{ scale: 1.03 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
}

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "record":
        record_episode_takes(EP_DIR, SEGMENTS)
    elif cmd == "audio":
        build_episode_audio_and_timings(EP_DIR, EP_SLUG, SEGMENTS, sfx_plan, bgm_mode="warm", target_total=52.0)
    elif cmd == "hf":
        build_hyperframes_project(EP_DIR, TITLE, "#fb923c", THEME_CSS, bg_html, SCENE_CONFIGS, stage_mode="full", hide_text=hide_text)
    else:
        print("Usage: python ep26_spec.py [record|audio|hf]")
