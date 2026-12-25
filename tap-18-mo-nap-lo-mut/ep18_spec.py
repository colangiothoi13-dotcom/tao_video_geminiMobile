import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-18-mo-nap-lo-mut"
TITLE = "Hội Người Que — Tập 18: Nắp lọ mứt kẹt cứng và cú xoay của Cô Sáu"

SEGMENTS = [
    {
        "id": "seg1_morao",
        "style": "Kể chuyện bếp núc hài hước, tự nhiên",
        "scenes": [
            {
                "id": "sh01_tep_strain_hook",
                "clauses": [{
                    "text": "Bánh mì nướng sắp nguội rồi mà nắp lọ mứt dâu cứ trơ ra như đổ keo!",
                    "subs": ["Bánh mì nướng sắp nguội rồi", "mà nắp lọ mứt dâu cứ trơ ra như đổ keo!"],
                }],
            },
            {
                "id": "sh02_teu_brag_fail",
                "clauses": [{
                    "text": "Tép gồng đỏ cả mặt không xong. Tếu xắn tay định trổ tài, vặn tới rung cả vai mà nắp vẫn đứng im re.",
                    "subs": ["Tép gồng đỏ cả mặt không xong.", "Tếu xắn tay định trổ tài, vặn tới rung cả vai", "mà nắp vẫn đứng im re."],
                }],
            },
        ],
    },
    {
        "id": "seg2_batngo",
        "style": "Kể nhẹ nhàng bất ngờ",
        "scenes": [
            {
                "id": "sh03_cosau_warm_bowl",
                "clauses": [{
                    "text": "Cô Sáu bước lại, chẳng thèm gồng sức. Cô chỉ đặt phần nắp sắt vào bát nước ấm chừng vài giây.",
                    "subs": ["Cô Sáu bước lại, chẳng thèm gồng sức.", "Cô chỉ đặt phần nắp sắt vào bát nước ấm", "chừng vài giây."],
                }],
            },
            {
                "id": "sh04_pop_open_ecu",
                "clauses": [{
                    "text": "Nhấc lên, xoay nhẹ một cái: tách! Nắp lọ bật ra êm ru trước hai cặp mắt tròn xoe.",
                    "subs": ["Nhấc lên, xoay nhẹ một cái: tách!", "Nắp lọ bật ra êm ru", "trước hai cặp mắt tròn xoe."],
                }],
            },
        ],
    },
    {
        "id": "seg3_giaima",
        "style": "Giải thích gần gũi, dễ hiểu",
        "scenes": [
            {
                "id": "sh05_metal_glass_ecu",
                "clauses": [{
                    "text": "Chẳng có phép màu nào cả. Nắp bằng kim loại gặp ấm sẽ giãn nở nhanh hơn cổ lọ thủy tinh, tự nới rộng vòng kẹp ra một chút.",
                    "subs": ["Chẳng có phép màu nào cả.", "Nắp bằng kim loại gặp ấm sẽ giãn nở nhanh hơn", "cổ lọ thủy tinh, tự nới rộng vòng kẹp ra một chút."],
                }],
            },
            {
                "id": "sh06_sugar_melt_ecu",
                "clauses": [{
                    "text": "Hơi ấm còn làm mềm lớp đường mứt dính khô ở mép ren. Chỉ cần dùng nước ấm vừa tay thôi, đừng dội nước sôi kẻo sốc nhiệt vỡ lọ thủy tinh lạnh nhé!",
                    "subs": ["Hơi ấm còn làm mềm lớp đường mứt dính khô ở mép ren.", "Chỉ cần dùng nước ấm vừa tay thôi,", "đừng dội nước sôi kẻo sốc nhiệt vỡ lọ thủy tinh lạnh nhé!"],
                }],
            },
        ],
    },
    {
        "id": "seg4_ket",
        "style": "Vui vẻ hóm hỉnh, ấm áp",
        "scenes": [
            {
                "id": "sh07_jam_spread_ms",
                "clauses": [{
                    "text": "Cô Sáu thản nhiên phết một lớp mứt dâu đỏ mọng lên lát bánh mì giòn rụm,",
                    "subs": ["Cô Sáu thản nhiên phết một lớp mứt dâu đỏ mọng", "lên lát bánh mì giòn rụm,"],
                }],
            },
            {
                "id": "sh08_hands_shake_cu",
                "clauses": [{
                    "text": "còn Tép với Tếu thì ngồi đờ ra nhìn đôi tay vẫn đang run lẩy bẩy.",
                    "subs": ["còn Tép với Tếu thì ngồi đờ ra", "nhìn đôi tay vẫn đang run lẩy bẩy."],
                }],
            },
            {
                "id": "sh09_kitchen_callback_end",
                "clauses": [{
                    "text": "Đôi khi mạnh tay mấy cũng thua một bát nước ấm!",
                    "subs": ["Đôi khi mạnh tay mấy", "cũng thua một bát nước ấm!"],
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
        ("buzz.wav",    sc["sh01_tep_strain_hook"]["start"] + 0.85, 0.40),
        ("buzz.wav",    sc["sh02_teu_brag_fail"]["start"] + 2.20, 0.42),
        ("pop.wav",     sc["sh03_cosau_warm_bowl"]["start"] + 2.10, 0.36),
        ("ding.wav",    sc["sh04_pop_open_ecu"]["start"] + 1.35, 0.54),
        ("sparkle.wav", sc["sh05_metal_glass_ecu"]["start"] + 1.40, 0.42),
        ("chime.wav",   sc["sh06_sugar_melt_ecu"]["start"] + 1.10, 0.40),
        ("pop.wav",     sc["sh07_jam_spread_ms"]["start"] + 0.65, 0.40),
        ("buzz.wav",    sc["sh08_hands_shake_cu"]["start"] + 0.70, 0.32),
        ("chime.wav",   sc["sh09_kitchen_callback_end"]["start"] + 0.55, 0.44),
    ]


THEME_CSS = """
    .kitchen-tile-bg {
      position: absolute; inset: -160px;
      background:
        repeating-linear-gradient(0deg, rgba(255,255,255,0.28) 0 3px, transparent 3px 96px),
        repeating-linear-gradient(90deg, rgba(255,255,255,0.28) 0 3px, transparent 3px 96px),
        linear-gradient(180deg, #fef3c7 0%, #fde68a 58%, #f59e0b 100%);
    }
    .morning-sunbeam {
      position: absolute; left: 420px; top: -80px; width: 760px; height: 920px;
      background: linear-gradient(135deg, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0) 72%);
      transform: skewX(-18deg);
    }
    .wood-counter {
      position: absolute; left: -240px; top: 1210px; width: 1560px; height: 780px;
      background:
        repeating-linear-gradient(90deg, rgba(120,53,15,0.12) 0 6px, transparent 6px 140px),
        linear-gradient(180deg, #d97706 0%, #b45309 36%, #78350f 100%);
      border-top: 16px solid #78350f;
    }
    .fg-fridge-edge {
      position: absolute; left: -30px; top: 0; width: 110px; height: 1920px;
      background: linear-gradient(90deg, #cbd5e1 0%, #f1f5f9 65%, #94a3b8 100%);
      border-right: 8px solid #64748b;
      box-shadow: 24px 0 42px rgba(15,23,42,0.28);
    }
    .thermal-dark-bg {
      position: absolute; inset: -160px;
      background: radial-gradient(circle at 50% 44%, #27272a 0%, #18181b 70%, #09090b 100%);
    }
"""


def bg_html(sid, cam_cls, cfg):
    if cfg.get("bg_mode") == "thermal":
        return f"""    <div id="{sid}-far" class="layer"><div class="thermal-dark-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    return f"""    <div id="{sid}-far" class="layer">
      <div class="kitchen-tile-bg"></div>
      <div class="morning-sunbeam"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="wood-counter"></div></div>"""


FRIDGE_FG = '    <div class="fg-fridge-edge"></div>'

SCENE_CONFIGS = {
    "sh01_tep_strain_hook": {"origin": "540px 1040px", "caption_top": "83%", "fg_html": FRIDGE_FG, "script": lambda d: f'    tl.fromTo("#sh01_tep_strain_hook-mid", {{ scale: 1.0 }}, {{ scale: 1.06, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh02_teu_brag_fail": {"origin": "540px 1040px", "caption_top": "83%", "fg_html": FRIDGE_FG, "script": lambda d: f'    tl.fromTo("#sh02_teu_brag_fail-far", {{ x: 18 }}, {{ x: -18, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh03_cosau_warm_bowl": {"origin": "540px 1020px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh03_cosau_warm_bowl-mid", {{ scale: 1.0 }}, {{ scale: 1.05, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh04_pop_open_ecu": {"origin": "540px 960px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh04_pop_open_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh05_metal_glass_ecu": {"bg_mode": "thermal", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh06_sugar_melt_ecu": {"bg_mode": "thermal", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh07_jam_spread_ms": {"origin": "540px 1020px", "caption_top": "83%", "fg_html": FRIDGE_FG, "script": lambda d: """"""},
    "sh08_hands_shake_cu": {"origin": "540px 940px", "caption_top": "83%", "script": lambda d: """"""},
    "sh09_kitchen_callback_end": {"origin": "540px 1020px", "caption_top": "83%", "fg_html": FRIDGE_FG, "script": lambda d: f'    tl.fromTo("#sh09_kitchen_callback_end-mid", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
}

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "record":
        record_episode_takes(EP_DIR, SEGMENTS)
    elif cmd == "audio":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="warm", target_total=42.0
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#fef3c7", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
    else:
        print("Usage: python ep18_spec.py [record|audio|hf]")
