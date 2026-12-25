import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-27-qua-bong-ban-bep"
TITLE = "Hội Người Que — Tập 27: Quả bóng bàn bị giẫm bẹp, ngâm nước nóng tự phồng?"

SEGMENTS = [
    {
        "id": "seg1_hook",
        "style": "Kể sôi nổi tiếc nuối buổi chiều",
        "scenes": [
            {
                "id": "sh01_step_dent_ball_hook",
                "clauses": [{
                    "text": "Đang séc quyết định ngoài sân chiều, Tếu lùi bước cứu bóng thì giẫm bẹp luôn quả bóng bàn duy nhất. Nhìn vết lõm sâu hoắm, cả hai tưởng tối nay nghỉ chơi sớm.",
                    "subs": [
                        "Đang séc quyết định ngoài sân chiều,",
                        "Tếu lùi bước cứu bóng thì giẫm bẹp luôn quả bóng bàn duy nhất.",
                        "Nhìn vết lõm sâu hoắm, cả hai tưởng tối nay nghỉ chơi sớm.",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg2_ngamnuoc",
        "style": "Tò mò thích thú, nhấn chỗ bật ra",
        "scenes": [
            {
                "id": "sh02_dip_hot_bowl_cu",
                "clauses": [{
                    "text": "Thay vì bỏ đi, Tép chạy lấy một bát nước nóng vừa bốc khói nhẹ rồi dùng tay nhấn khẽ quả bóng ngập hẳn xuống mặt nước.",
                    "subs": [
                        "Thay vì bỏ đi, Tép chạy lấy một bát nước nóng vừa bốc khói nhẹ",
                        "rồi dùng tay nhấn khẽ quả bóng ngập hẳn xuống mặt nước.",
                    ],
                }],
            },
            {
                "id": "sh03_dent_pops_out_ecu",
                "clauses": [{
                    "text": "Chỉ vài giây sau, mặt nhựa chỗ bị lõm khẽ phập phồng rồi bật ra cái bụp, quả bóng tròn căng y như lúc chưa bị giẫm!",
                    "subs": [
                        "Chỉ vài giây sau, mặt nhựa chỗ bị lõm khẽ phập phồng",
                        "rồi bật ra cái bụp,",
                        "quả bóng tròn căng y như lúc chưa bị giẫm!",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg3_giaima",
        "style": "Rõ ràng chắc chắn, gần gũi",
        "scenes": [
            {
                "id": "sh04_air_expands_ecu",
                "clauses": [{
                    "text": "Đâu có ai thổi vào đâu: bên trong quả bóng kín luôn có sẵn không khí. Gặp nước nóng, các hạt khí chạy nhanh hơn, giãn nở và đẩy lực ra khắp thành bóng khiến chỗ lõm bật ngược ra ngoài.",
                    "subs": [
                        "Đâu có ai thổi vào đâu:",
                        "bên trong quả bóng kín luôn có sẵn không khí.",
                        "Gặp nước nóng, các hạt khí chạy nhanh hơn,",
                        "giãn nở và đẩy lực ra khắp thành bóng khiến chỗ lõm bật ngược ra ngoài.",
                    ],
                }],
            },
            {
                "id": "sh05_no_crack_condition_ecu",
                "clauses": [{
                    "text": "Mẹo này chỉ ăn thua khi quả bóng còn nguyên vẹn, chưa nứt thủng để khí khỏi xì ra, và dùng nước nóng vừa phải để vỏ nhựa không bị mềm biến dạng.",
                    "subs": [
                        "Mẹo này chỉ ăn thua khi quả bóng còn nguyên vẹn,",
                        "chưa nứt thủng để khí khỏi xì ra,",
                        "và dùng nước nóng vừa phải để vỏ nhựa không bị mềm biến dạng.",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg4_ket",
        "style": "Vui vẻ sảng khoái cuối câu",
        "scenes": [
            {
                "id": "sh06_bounce_test_ms",
                "clauses": [{
                    "text": "Tếu bán tín bán nghi thả thử quả bóng xuống mặt bàn xanh: tiếng nảy tách tách giòn tan vang lên đều đặn.",
                    "subs": [
                        "Tếu bán tín bán nghi thả thử quả bóng xuống mặt bàn xanh:",
                        "tiếng nảy tách tách giòn tan vang lên đều đặn.",
                    ],
                }],
            },
            {
                "id": "sh07_serve_rematch_end",
                "clauses": [{
                    "text": "Cả hai đập tay cười khoái chí rồi tung bóng đánh tiếp ngay séc đấu đang dang dở dưới ráng chiều.",
                    "subs": [
                        "Cả hai đập tay cười khoái chí",
                        "rồi tung bóng đánh tiếp ngay séc đấu đang dang dở dưới ráng chiều.",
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
        ("buzz.wav",    sc["sh01_step_dent_ball_hook"]["start"] + 2.40, 0.42),
        ("tick.wav",    sc["sh02_dip_hot_bowl_cu"]["start"] + 1.80, 0.36),
        ("pop.wav",     sc["sh03_dent_pops_out_ecu"]["start"] + 2.35, 0.48),
        ("ding.wav",    sc["sh04_air_expands_ecu"]["start"] + 0.90, 0.40),
        ("sparkle.wav", sc["sh05_no_crack_condition_ecu"]["start"] + 1.00, 0.38),
        ("tick.wav",    sc["sh06_bounce_test_ms"]["start"] + 1.90, 0.40),
        ("tick.wav",    sc["sh06_bounce_test_ms"]["start"] + 2.35, 0.38),
        ("chime.wav",   sc["sh07_serve_rematch_end"]["start"] + 1.25, 0.44),
    ]


THEME_CSS = """
    .court-sky {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #4c1d95 0%, #c026d3 28%, #fb923c 64%, #fde68a 100%);
    }
    .court-trees {
      position: absolute; left: -240px; top: 820px; width: 1560px; height: 460px;
      background: linear-gradient(180deg, #312e81 0%, #1e1b4b 100%);
      border-radius: 50% 50% 0 0 / 110px 110px 0 0; opacity: 0.52;
    }
    .court-floor {
      position: absolute; left: -240px; top: 1240px; width: 1560px; height: 780px;
      background: linear-gradient(180deg, #334155 0%, #0f172a 100%);
      border-top: 14px solid #64748b;
    }
    .sci-bg {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #1e1b4b 0%, #0f172a 100%);
    }
"""


def bg_html(sid, cam_cls, cfg):
    if cfg.get("sci"):
        return f'    <div id="{sid}-far" class="layer"><div class="sci-bg"></div></div>'
    return f"""    <div id="{sid}-far" class="layer">
      <div class="court-sky"></div>
      <div class="court-trees"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="court-floor"></div></div>"""


SCENE_CONFIGS = {
    "sh01_step_dent_ball_hook": {"origin": "540px 1020px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh01_step_dent_ball_hook-far", {{ x: -16 }}, {{ x: 16, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh02_dip_hot_bowl_cu": {"origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh03_dent_pops_out_ecu": {"origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh04_air_expands_ecu": {"sci": True, "origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh05_no_crack_condition_ecu": {"sci": True, "origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh06_bounce_test_ms": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: ""},
    "sh07_serve_rematch_end": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh07_serve_rematch_end-mid", {{ scale: 1.03 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
}

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "record":
        record_episode_takes(EP_DIR, SEGMENTS)
    elif cmd == "audio":
        build_episode_audio_and_timings(EP_DIR, EP_SLUG, SEGMENTS, sfx_plan, bgm_mode="playful", target_total=48.0)
    elif cmd == "hf":
        build_hyperframes_project(EP_DIR, TITLE, "#c026d3", THEME_CSS, bg_html, SCENE_CONFIGS, stage_mode="full", hide_text=hide_text)
    else:
        print("Usage: python ep27_spec.py [record|audio|hf]")
