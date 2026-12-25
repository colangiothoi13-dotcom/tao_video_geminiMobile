import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-15-chiec-guong-trai-phai"
TITLE = "Hội Người Que — Tập 15: Tấm nhựa trong suốt và bí mật chiếc gương"

SEGMENTS = [
    {
        "id": "seg1_morao",
        "style": "Kể tò mò hài hước, tự nhiên",
        "scenes": [
            {
                "id": "sh01_mirror_wave_hook",
                "clauses": [{
                    "text": "Na giơ tay phải đeo vòng đỏ lên trước gương phòng thử đồ, vậy mà bóng phản chiếu lại giơ đúng tay trái lên vẫy chào.",
                    "subs": ["Na giơ tay phải đeo vòng đỏ lên trước gương phòng thử đồ,", "vậy mà bóng phản chiếu lại giơ đúng tay trái", "lên vẫy chào."],
                }],
            },
            {
                "id": "sh02_head_to_toe_tilt",
                "clauses": [{
                    "text": "Na nghiêng đầu nhìn từ cái nơ trên tóc xuống tới đôi giày: đầu vẫn ở trên, chân vẫn ở dưới, chẳng có gì lộn ngược cả.",
                    "subs": ["Na nghiêng đầu nhìn từ cái nơ trên tóc xuống tới đôi giày:", "đầu vẫn ở trên, chân vẫn ở dưới,", "chẳng có gì lộn ngược cả."],
                }],
            },
        ],
    },
    {
        "id": "seg2_thinghiem",
        "style": "Kể sinh động, nhịp gọn",
        "scenes": [
            {
                "id": "sh03_dressing_room_ws",
                "clauses": [{
                    "text": "Thấy Na đứng xoay qua xoay lại mãi, Kính bước từ sau rèm cửa ra cùng một tấm nhựa trong suốt ghi chữ tên Na.",
                    "subs": ["Thấy Na đứng xoay qua xoay lại mãi,", "Kính bước từ sau rèm cửa ra cùng một tấm nhựa trong suốt", "ghi chữ tên Na."],
                }],
            },
            {
                "id": "sh04_kinh_clear_card_ots",
                "clauses": [{
                    "text": "Kính giữ thẳng tấm nhựa hướng vào mặt gương: kỳ lạ chưa, dòng chữ trong gương vẫn đọc xuôi ngon ơ!",
                    "subs": ["Kính giữ thẳng tấm nhựa hướng vào mặt gương:", "kỳ lạ chưa, dòng chữ trong gương vẫn đọc xuôi ngon ơ!"],
                }],
            },
            {
                "id": "sh05_paper_flip_demo_ms",
                "clauses": [{
                    "text": "Rồi cậu lấy tấm bìa giấy đục, tự tay xoay ngang một nửa vòng để úp mặt chữ vào gương. Lúc này chữ mới bị ngược.",
                    "subs": ["Rồi cậu lấy tấm bìa giấy đục, tự tay xoay ngang một nửa vòng", "để úp mặt chữ vào gương.", "Lúc này chữ mới bị ngược."],
                }],
            },
        ],
    },
    {
        "id": "seg3_giaima",
        "style": "Rõ ràng, tự nhiên",
        "scenes": [
            {
                "id": "sh06_z_axis_diagram_ecu",
                "clauses": [{
                    "text": "Trước gương chẳng hề đảo trái sang phải đâu. Thứ duy nhất nó lật ngược là chiều trước với sau: mũi bạn hướng vào kính thì ảnh phản chiếu hướng ngược ra ngoài.",
                    "subs": ["Trước gương chẳng hề đảo trái sang phải đâu.", "Thứ duy nhất nó lật ngược là chiều trước với sau:", "mũi bạn hướng vào kính thì ảnh phản chiếu hướng ngược ra ngoài."],
                }],
            },
            {
                "id": "sh07_glove_flip_ecu",
                "clauses": [{
                    "text": "Hệt như lúc bạn lộn trái một chiếc găng tay: trên vẫn trên, trái vẫn trái, chỉ có mặt trước đổi chỗ thành mặt sau.",
                    "subs": ["Hệt như lúc bạn lộn trái một chiếc găng tay:", "trên vẫn trên, trái vẫn trái,", "chỉ có mặt trước đổi chỗ thành mặt sau."],
                }],
            },
        ],
    },
    {
        "id": "seg4_ket",
        "style": "Vui vẻ ấm áp, nhẹ nhàng",
        "scenes": [
            {
                "id": "sh08_top_bottom_check_ms",
                "clauses": [{
                    "text": "Kính lật tấm bìa từ trên xuống dưới, chữ trong gương liền lộn ngược đầu ngay trước mắt Na.",
                    "subs": ["Kính lật tấm bìa từ trên xuống dưới,", "chữ trong gương liền lộn ngược đầu ngay trước mắt Na."],
                }],
            },
            {
                "id": "sh09_mirror_wink_end",
                "clauses": [{
                    "text": "Na bật cười nháy mắt với chính mình trong gương, rồi rút tấm nhựa cất gọn vào túi áo như vừa nắm trọn bí mật của tiệm thử đồ.",
                    "subs": ["Na bật cười nháy mắt với chính mình trong gương,", "rồi rút tấm nhựa cất gọn vào túi áo", "như vừa nắm trọn bí mật của tiệm thử đồ."],
                }],
            },
        ],
    },
]

for seg in SEGMENTS:
    for sc in seg["scenes"]:
        for cl in sc["clauses"]:
            assert " ".join(cl["subs"]) == cl["text"], f"Mismatch in {sc['id']}: {' '.join(cl['subs'])} != {cl['text']}"


def sfx_plan(sc):
    return [
        ("pop.wav",     sc["sh01_mirror_wave_hook"]["start"] + 0.45, 0.36),
        ("tick.wav",    sc["sh02_head_to_toe_tilt"]["start"] + 0.70, 0.34),
        ("pop.wav",     sc["sh03_dressing_room_ws"]["start"] + 0.80, 0.36),
        ("ding.wav",    sc["sh04_kinh_clear_card_ots"]["start"] + 1.50, 0.48),
        ("buzz.wav",    sc["sh05_paper_flip_demo_ms"]["start"] + 1.30, 0.38),
        ("sparkle.wav", sc["sh06_z_axis_diagram_ecu"]["start"] + 0.85, 0.44),
        ("pop.wav",     sc["sh07_glove_flip_ecu"]["start"] + 0.70, 0.40),
        ("ding.wav",    sc["sh08_top_bottom_check_ms"]["start"] + 1.00, 0.42),
        ("chime.wav",   sc["sh09_mirror_wink_end"]["start"] + 0.80, 0.46),
    ]


THEME_CSS = """
    .boutique-wall {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #4a1d24 0%, #7c2d36 28%, #e7c6a5 29%, #f5e4d3 68%, #5c262e 69%, #3b171d 100%);
    }
    .boutique-molding-l {
      position: absolute; left: 95px; top: 360px; width: 340px; height: 640px;
      border: 5px solid rgba(154,88,68,0.28); border-radius: 10px;
    }
    .boutique-glow {
      position: absolute; left: 220px; top: 150px; width: 640px; height: 420px; border-radius: 50%;
      background: radial-gradient(circle, rgba(254,240,138,0.36) 0%, rgba(254,240,138,0) 70%);
    }
    .boutique-floor {
      position: absolute; left: -240px; top: 1290px; width: 1560px; height: 740px;
      background: repeating-linear-gradient(135deg, #7f1d2d 0 92px, #f3e5d8 92px 184px);
      opacity: 0.46; border-top: 14px solid #451a1f;
    }
    .fg-curtain {
      position: absolute; left: -24px; top: 0; width: 112px; height: 1920px;
      background: linear-gradient(90deg, #3b0d17 0%, #7f1d2d 55%, #4c0f1d 100%);
      box-shadow: 24px 0 48px rgba(15,23,42,0.45);
    }
    .optics-dark-bg {
      position: absolute; inset: -160px;
      background: radial-gradient(circle at 50% 42%, #1e293b 0%, #0f172a 72%, #020617 100%);
    }
"""


def bg_html(sid, cam_cls, cfg):
    if cfg.get("bg_mode") == "optics":
        return f"""    <div id="{sid}-far" class="layer"><div class="optics-dark-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    return f"""    <div id="{sid}-far" class="layer">
      <div class="boutique-wall"></div>
      <div class="boutique-molding-l"></div>
      <div class="boutique-glow"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="boutique-floor"></div></div>"""


CURT_FG = '    <div class="fg-curtain"></div>'

SCENE_CONFIGS = {
    "sh01_mirror_wave_hook": {"origin": "540px 1020px", "caption_top": "83%", "fg_html": CURT_FG, "script": lambda d: f'    tl.fromTo("#sh01_mirror_wave_hook-mid", {{ scale: 1.0 }}, {{ scale: 1.05, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh02_head_to_toe_tilt": {"origin": "540px 960px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh02_head_to_toe_tilt-mid", {{ y: 20 }}, {{ y: -20, duration: {d:.3f}, ease: "power1.inOut" }}, 0);'},
    "sh03_dressing_room_ws": {"origin": "540px 1040px", "caption_top": "83%", "fg_html": CURT_FG, "script": lambda d: f'    tl.fromTo("#sh03_dressing_room_ws-far", {{ x: 22 }}, {{ x: -22, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh04_kinh_clear_card_ots": {"origin": "540px 1020px", "caption_top": "83%", "fg_html": CURT_FG, "script": lambda d: ""},
    "sh05_paper_flip_demo_ms": {"origin": "540px 1020px", "caption_top": "83%", "script": lambda d: ""},
    "sh06_z_axis_diagram_ecu": {"bg_mode": "optics", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: ""},
    "sh07_glove_flip_ecu": {"bg_mode": "optics", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: ""},
    "sh08_top_bottom_check_ms": {"origin": "540px 1020px", "caption_top": "83%", "script": lambda d: ""},
    "sh09_mirror_wink_end": {"origin": "540px 1040px", "caption_top": "83%", "fg_html": CURT_FG, "script": lambda d: f'    tl.fromTo("#sh09_mirror_wink_end-mid", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
}

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "record":
        record_episode_takes(EP_DIR, SEGMENTS)
    elif cmd == "audio":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="curious", target_total=52.0
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#4a1d24", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
    else:
        print("Usage: python ep15_spec.py [record|audio|hf]")
