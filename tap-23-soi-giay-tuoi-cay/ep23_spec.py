import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-23-soi-giay-tuoi-cay"
TITLE = "Hội Người Que — Tập 23: Dải giấy ăn tự tưới cây của Chú Tư"

SEGMENTS = [
    {
        "id": "seg1_lo_lang",
        "style": "Kể nhẹ nhàng gần gũi, ấm áp",
        "scenes": [
            {
                "id": "sh01_na_worried_plant_ms",
                "clauses": [{
                    "text": "Sắp đi chơi ba ngày với lớp, Na cứ đứng tần ngần bên chậu húng quế nhỏ vì sợ về nhà cây héo mất.",
                    "subs": [
                        "Sắp đi chơi ba ngày với lớp,",
                        "Na cứ đứng tần ngần bên chậu húng quế nhỏ",
                        "vì sợ về nhà cây héo mất.",
                    ],
                }],
            },
            {
                "id": "sh02_chutu_turns_brick_ws",
                "clauses": [{
                    "text": "Thấy vậy, Chú Tư quay sang mỉm cười, lấy một viên gạch kê cao rồi đặt cốc nước đầy ngay cạnh chậu.",
                    "subs": [
                        "Thấy vậy, Chú Tư quay sang mỉm cười,",
                        "lấy một viên gạch kê cao",
                        "rồi đặt cốc nước đầy ngay cạnh chậu.",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg2_thao_tac",
        "style": "Kể sinh động tò mò, lên giọng ở câu hỏi",
        "scenes": [
            {
                "id": "sh03_pinch_twist_paper_cu",
                "clauses": [{
                    "text": "Chú kẹp một tờ giấy ăn trắng, dùng hai tay xoắn gọn thành một dải dây dài.",
                    "subs": [
                        "Chú kẹp một tờ giấy ăn trắng,",
                        "dùng hai tay xoắn gọn",
                        "thành một dải dây dài.",
                    ],
                }],
            },
            {
                "id": "sh04_place_wick_ecu",
                "clauses": [{
                    "text": "Rồi chú nhúng một đầu giấy vào cốc nước, còn đầu kia đặt nhẹ xuống lớp đất trong chậu.",
                    "subs": [
                        "Rồi chú nhúng một đầu giấy vào cốc nước,",
                        "còn đầu kia đặt nhẹ",
                        "xuống lớp đất trong chậu.",
                    ],
                }],
            },
            {
                "id": "sh05_na_skeptical_ots",
                "clauses": [{
                    "text": "Na nhíu mày chỉ vào dải giấy khô: đâu có máy bơm đâu, sao nước leo ngược qua miệng cốc được?",
                    "subs": [
                        "Na nhíu mày chỉ vào dải giấy khô:",
                        "đâu có máy bơm đâu,",
                        "sao nước leo ngược qua miệng cốc được?",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg3_giaima",
        "style": "Ngạc nhiên thú vị rồi giải thích rõ ràng",
        "scenes": [
            {
                "id": "sh06_water_climbs_ecu",
                "clauses": [{
                    "text": "Chưa kịp nói dứt câu, vệt nước đã tự bò ngược lên thành cốc, trườn sang bên kia rồi nhỏ giọt xuống đất.",
                    "subs": [
                        "Chưa kịp nói dứt câu,",
                        "vệt nước đã tự bò ngược lên thành cốc,",
                        "trườn sang bên kia rồi nhỏ giọt xuống đất.",
                    ],
                }],
            },
            {
                "id": "sh07_capillary_fiber_ecu",
                "clauses": [{
                    "text": "Trong giấy ăn có hàng nghìn khe sợi siêu nhỏ hút nước leo lên nhờ hiện tượng mao dẫn; nhờ đặt cốc cao hơn chậu và dùng giấy thấm, nước cứ chảy đều nuôi rễ suốt mấy ngày.",
                    "subs": [
                        "Trong giấy ăn có hàng nghìn khe sợi siêu nhỏ",
                        "hút nước leo lên nhờ hiện tượng mao dẫn;",
                        "nhờ đặt cốc cao hơn chậu và dùng giấy thấm,",
                        "nước cứ chảy đều nuôi rễ suốt mấy ngày.",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg4_ket",
        "style": "Vui vẻ ấm áp, chậm rãi cuối câu",
        "scenes": [
            {
                "id": "sh08_three_days_later_ms",
                "clauses": [{
                    "text": "Ba ngày sau, Na đeo ba-lô về tới sân: cốc nước vơi một nửa, còn chậu cây xanh mướt bật thêm lá non.",
                    "subs": [
                        "Ba ngày sau, Na đeo ba-lô về tới sân:",
                        "cốc nước vơi một nửa,",
                        "còn chậu cây xanh mướt bật thêm lá non.",
                    ],
                }],
            },
            {
                "id": "sh09_chutu_laughs_end",
                "clauses": [{
                    "text": "Na cười rạng rỡ quay sang cảm ơn, còn Chú Tư nhấp ngụm trà, cười rung cả vai đầy khoái chí.",
                    "subs": [
                        "Na cười rạng rỡ quay sang cảm ơn,",
                        "còn Chú Tư nhấp ngụm trà,",
                        "cười rung cả vai đầy khoái chí.",
                    ],
                }],
            },
        ],
    },
]

# Verify 100% Single Source of Truth verbatim match
for seg in SEGMENTS:
    for sc in seg["scenes"]:
        for cl in sc["clauses"]:
            assert " ".join(cl["subs"]) == cl["text"], (
                f"Mismatch in {sc['id']}: {' '.join(cl['subs'])} != {cl['text']}"
            )


def sfx_plan(sc):
    return [
        ("pop.wav",     sc["sh01_na_worried_plant_ms"]["start"] + 0.35, 0.32),
        ("tick.wav",    sc["sh02_chutu_turns_brick_ws"]["start"] + 2.80, 0.44),
        ("pop.wav",     sc["sh03_pinch_twist_paper_cu"]["start"] + 1.10, 0.38),
        ("pop.wav",     sc["sh04_place_wick_ecu"]["start"] + 1.85, 0.42),
        ("buzz.wav",    sc["sh05_na_skeptical_ots"]["start"] + 0.70, 0.32),
        ("sparkle.wav", sc["sh06_water_climbs_ecu"]["start"] + 1.50, 0.46),
        ("ding.wav",    sc["sh07_capillary_fiber_ecu"]["start"] + 0.65, 0.44),
        ("chime.wav",   sc["sh08_three_days_later_ms"]["start"] + 1.20, 0.48),
        ("sparkle.wav", sc["sh09_chutu_laughs_end"]["start"] + 0.75, 0.44),
    ]


THEME_CSS = """
    .patio-sky-morning {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #7dd3fc 0%, #bae6fd 34%, #fef3c7 62%, #fde68a 100%);
    }
    .patio-sky-afternoon {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #fdba74 0%, #fed7aa 38%, #fef3c7 68%, #fde68a 100%);
    }
    .sun-beam {
      position: absolute; left: 480px; top: -60px; width: 680px; height: 1400px;
      background: linear-gradient(155deg, rgba(255,251,235,0.42) 0%, rgba(255,251,235,0) 70%);
      transform: rotate(-14deg); pointer-events: none;
    }
    .garden-fence {
      position: absolute; left: -240px; top: 760px; width: 1560px; height: 520px;
      background: repeating-linear-gradient(90deg, #d97706 0 74px, #b45309 74px 82px);
      opacity: 0.42; border-top: 12px solid #92400e;
    }
    .garden-bush {
      position: absolute; left: -180px; top: 650px; width: 1440px; height: 220px;
      background: radial-gradient(circle at 18% 80%, #22c55e 0 110px, transparent 112px),
                  radial-gradient(circle at 46% 75%, #16a34a 0 130px, transparent 132px),
                  radial-gradient(circle at 78% 82%, #15803d 0 120px, transparent 122px);
      opacity: 0.55;
    }
    .patio-tiles {
      position: absolute; left: -240px; top: 1240px; width: 1560px; height: 780px;
      background: linear-gradient(180deg, #d6b896 0%, #b8926a 100%);
      border-top: 14px solid #785334;
    }
    .fg-leaf-l {
      position: absolute; left: -55px; top: -30px; width: 230px; height: 420px;
      border-radius: 0 0 180px 0;
      background: radial-gradient(circle at 25% 25%, #166534 0%, #14532d 70%, transparent 72%);
      opacity: 0.72; pointer-events: none;
    }
    .fg-leaf-r {
      position: absolute; right: -60px; top: -20px; width: 220px; height: 390px;
      border-radius: 0 0 0 180px;
      background: radial-gradient(circle at 75% 25%, #15803d 0%, #14532d 70%, transparent 72%);
      opacity: 0.65; pointer-events: none;
    }
"""


def bg_html(sid, cam_cls, cfg):
    sky_cls = "patio-sky-afternoon" if cfg.get("time_of_day") == "afternoon" else "patio-sky-morning"
    return f"""    <div id="{sid}-far" class="layer">
      <div class="{sky_cls}"></div>
      <div class="sun-beam"></div>
      <div class="garden-bush"></div>
      <div class="garden-fence"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="patio-tiles"></div></div>"""


LEAF_L = '    <div class="fg-leaf-l"></div>'
LEAF_R = '    <div class="fg-leaf-r"></div>'

SCENE_CONFIGS = {
    "sh01_na_worried_plant_ms": {
        "origin": "540px 1000px", "caption_top": "83%", "fg_html": LEAF_L,
        "script": lambda d: f'    tl.fromTo("#sh01_na_worried_plant_ms-far", {{ x: -16 }}, {{ x: 16, duration: {d:.3f}, ease: "none" }}, 0);',
    },
    "sh02_chutu_turns_brick_ws": {
        "origin": "540px 1020px", "caption_top": "83%", "fg_html": LEAF_R,
        "script": lambda d: f'    tl.fromTo("#sh02_chutu_turns_brick_ws-far", {{ x: 20 }}, {{ x: -20, duration: {d:.3f}, ease: "none" }}, 0);',
    },
    "sh03_pinch_twist_paper_cu": {
        "origin": "540px 920px", "caption_top": "84%",
        "script": lambda d: "",
    },
    "sh04_place_wick_ecu": {
        "origin": "540px 920px", "caption_top": "84%",
        "script": lambda d: "",
    },
    "sh05_na_skeptical_ots": {
        "origin": "540px 960px", "caption_top": "83%", "fg_html": LEAF_L,
        "script": lambda d: "",
    },
    "sh06_water_climbs_ecu": {
        "origin": "540px 920px", "caption_top": "84%",
        "script": lambda d: "",
    },
    "sh07_capillary_fiber_ecu": {
        "origin": "540px 920px", "caption_top": "84%",
        "script": lambda d: "",
    },
    "sh08_three_days_later_ms": {
        "time_of_day": "afternoon", "origin": "540px 1000px", "caption_top": "83%", "fg_html": LEAF_L,
        "script": lambda d: f'    tl.fromTo("#sh08_three_days_later_ms-far", {{ x: 28 }}, {{ x: -28, duration: {d:.3f}, ease: "none" }}, 0);',
    },
    "sh09_chutu_laughs_end": {
        "time_of_day": "afternoon", "origin": "540px 980px", "caption_top": "83%", "fg_html": LEAF_R,
        "script": lambda d: f'    tl.fromTo("#sh09_chutu_laughs_end-mid", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);',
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
            bgm_mode="warm", target_total=56.0,
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#7dd3fc", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text,
        )
    else:
        print("Usage: python ep23_spec.py [record|audio|hf]")
