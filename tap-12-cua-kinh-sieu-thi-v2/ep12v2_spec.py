import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-12-cua-kinh-sieu-thi-v2"
TITLE = "Hội Người Que — Tập 12 (V2): Cửa siêu thị mở toang mà Tếu vẫn đâm sầm!"

SEGMENTS = [
    {
        "id": "seg1_morao",
        "style": "Kể hài hước bất ngờ, tự nhiên",
        "scenes": [
            {
                "id": "sh01_door_open_bonk_hook",
                "clauses": [{
                    "text": "Cửa siêu thị mở toang. Tếu vẫn đâm sầm vào kính!",
                    "subs": ["Cửa siêu thị mở toang.", "Tếu vẫn đâm sầm vào kính!"],
                }],
            },
            {
                "id": "sh02_rub_forehead_na_pass",
                "clauses": [{
                    "text": "Cậu xoa trán, nhìn Na đi vào ngon lành. Ủa, sao cùng một cái cửa mà chỉ mình Tếu bị u đầu?",
                    "subs": ["Cậu xoa trán, nhìn Na đi vào ngon lành.", "Ủa, sao cùng một cái cửa", "mà chỉ mình Tếu bị u đầu?"],
                }],
            },
        ],
    },
    {
        "id": "seg2_dongco",
        "style": "Kể sinh động, nhịp gọn",
        "scenes": [
            {
                "id": "sh03_teu_sees_icecream_pov",
                "clauses": [{
                    "text": "Lúc nãy, từ bên kia đường, Tếu đã trông thấy một cây kem dâu to tướng. Mắt cứ dán vào cây kem, chân thì nhắm thẳng hướng đó mà chạy.",
                    "subs": ["Lúc nãy, từ bên kia đường, Tếu đã trông thấy", "một cây kem dâu to tướng. Mắt cứ dán vào cây kem,", "chân thì nhắm thẳng hướng đó mà chạy."],
                }],
            },
            {
                "id": "sh04_kinh_signals_look",
                "clauses": [{
                    "text": "Kính ra hiệu cho Tếu nhìn kỹ cây kem thêm lần nữa.",
                    "subs": ["Kính ra hiệu cho Tếu nhìn kỹ", "cây kem thêm lần nữa."],
                }],
            },
        ],
    },
    {
        "id": "seg3_latbai",
        "style": "Nhấn rõ cú bất ngờ, hóm hỉnh",
        "scenes": [
            {
                "id": "sh05_na_exits_door_slides",
                "clauses": [{
                    "text": "Na bước ra. Hai cánh cửa trượt sang hai bên. Riêng cây kem vẫn nằm nguyên ngay trước trán Tếu.",
                    "subs": ["Na bước ra. Hai cánh cửa trượt sang hai bên.", "Riêng cây kem vẫn nằm nguyên ngay trước trán Tếu."],
                }],
            },
            {
                "id": "sh06_fixed_glass_reveal",
                "clauses": [{
                    "text": "Hóa ra hình cây kem được dán trên tấm kính cố định. Lối vào ở ngay bên cạnh.",
                    "subs": ["Hóa ra hình cây kem được dán trên tấm kính cố định.", "Lối vào ở ngay bên cạnh."],
                }],
            },
        ],
    },
    {
        "id": "seg4_ket",
        "style": "Vui vẻ dí dỏm, nhẹ nhàng",
        "scenes": [
            {
                "id": "sh07_teu_grope_exit_ms",
                "clauses": [{
                    "text": "Lúc đi ra, Tếu cầm chắc cây kem dâu trong một tay. Tay kia cứ quờ quờ phía trước.",
                    "subs": ["Lúc đi ra, Tếu cầm chắc cây kem dâu trong một tay.", "Tay kia cứ quờ quờ phía trước."],
                }],
            },
            {
                "id": "sh08_kinh_follows_grope_end",
                "clauses": [{
                    "text": "Kính đứng bên cạnh cũng lặng lẽ giơ tay dò đường theo ông bạn.",
                    "subs": ["Kính đứng bên cạnh cũng lặng lẽ", "giơ tay dò đường theo ông bạn."],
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
        ("buzz.wav",    sc["sh01_door_open_bonk_hook"]["start"] + 1.35, 0.50),
        ("pop.wav",     sc["sh02_rub_forehead_na_pass"]["start"] + 1.10, 0.34),
        ("tick.wav",    sc["sh03_teu_sees_icecream_pov"]["start"] + 0.80, 0.36),
        ("pop.wav",     sc["sh04_kinh_signals_look"]["start"] + 0.50, 0.34),
        ("ding.wav",    sc["sh05_na_exits_door_slides"]["start"] + 1.50, 0.50),
        ("sparkle.wav", sc["sh06_fixed_glass_reveal"]["start"] + 0.80, 0.42),
        ("pop.wav",     sc["sh07_teu_grope_exit_ms"]["start"] + 0.80, 0.36),
        ("chime.wav",   sc["sh08_kinh_follows_grope_end"]["start"] + 0.65, 0.44),
    ]


THEME_CSS = """
    .mart-sky {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #38bdf8 0%, #bae6fd 38%, #f8fafc 64%, #cbd5e1 100%);
    }
    .mart-canopy {
      position: absolute; left: -120px; top: 185px; width: 1320px; height: 180px;
      background: linear-gradient(180deg, #0d9488 0%, #0f766e 100%);
      border-bottom: 18px solid #facc15;
      box-shadow: 0 18px 36px rgba(15,23,42,0.22);
    }
    .mart-walkway {
      position: absolute; left: -240px; top: 1310px; width: 1560px; height: 700px;
      background:
        repeating-linear-gradient(120deg, rgba(100,116,139,0.16) 0 120px, rgba(71,85,105,0.26) 120px 124px),
        linear-gradient(180deg, #e2e8f0 0%, #cbd5e1 55%, #94a3b8 100%);
      border-top: 12px solid #475569;
    }
"""


def bg_html(sid, cam_cls, cfg):
    return f"""    <div id="{sid}-far" class="layer">
      <div class="mart-sky"></div>
      <div class="mart-canopy"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="mart-walkway"></div></div>"""


SCENE_CONFIGS = {
    "sh01_door_open_bonk_hook": {"origin": "540px 1040px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh01_door_open_bonk_hook-mid", {{ scale: 1.0 }}, {{ scale: 1.06, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh02_rub_forehead_na_pass": {"origin": "540px 1040px", "caption_top": "83%", "script": lambda d: """"""},
    "sh03_teu_sees_icecream_pov": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh03_teu_sees_icecream_pov-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh04_kinh_signals_look": {"origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh05_na_exits_door_slides": {"origin": "540px 1040px", "caption_top": "83%", "script": lambda d: """"""},
    "sh06_fixed_glass_reveal": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh06_fixed_glass_reveal-mid", {{ scale: 1.0 }}, {{ scale: 1.06, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh07_teu_grope_exit_ms": {"origin": "540px 1040px", "caption_top": "83%", "script": lambda d: """"""},
    "sh08_kinh_follows_grope_end": {"origin": "540px 1040px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh08_kinh_follows_grope_end-mid", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
}

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "record":
        record_episode_takes(EP_DIR, SEGMENTS)
    elif cmd == "audio":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="playful", target_total=36.0
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#38bdf8", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
    else:
        print("Usage: python ep12v2_spec.py [record|audio|hf]")
