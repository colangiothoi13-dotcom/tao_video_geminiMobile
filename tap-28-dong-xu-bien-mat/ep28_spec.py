import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-28-dong-xu-bien-mat"
TITLE = "Hội Người Que — Tập 28: Đổ nước vào cốc, đồng xu bỗng biến mất?"

SEGMENTS = [
    {
        "id": "seg1_hook",
        "style": "Kể bí ẩn vui vẻ ở quán tối",
        "scenes": [
            {
                "id": "sh01_coin_under_glass_hook",
                "clauses": [{
                    "text": "Tối ngồi quán góc phố, Kính đặt một đồng xu vàng dưới đáy cốc thủy tinh rỗng rồi bảo Na nhìn kỹ qua thành cốc. Rõ mồn một chẳng có gì che giấu.",
                    "subs": [
                        "Tối ngồi quán góc phố,",
                        "Kính đặt một đồng xu vàng dưới đáy cốc thủy tinh rỗng",
                        "rồi bảo Na nhìn kỹ qua thành cốc.",
                        "Rõ mồn một chẳng có gì che giấu.",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg2_ao_thuat",
        "style": "Ngạc nhiên thích thú, nhấn chỗ biến mất",
        "scenes": [
            {
                "id": "sh02_pour_water_vanish_cu",
                "clauses": [{
                    "text": "Xong cậu cầm bình rót nước trong veo đầy lên tận miệng cốc. Đúng khoảnh khắc mực nước dâng cao, đồng xu nhìn từ bên hông bỗng tan biến không còn dấu vết!",
                    "subs": [
                        "Xong cậu cầm bình rót nước trong veo đầy lên tận miệng cốc.",
                        "Đúng khoảnh khắc mực nước dâng cao,",
                        "đồng xu nhìn từ bên hông bỗng tan biến không còn dấu vết!",
                    ],
                }],
            },
            {
                "id": "sh03_na_peeks_top_pov",
                "clauses": [{
                    "text": "Tưởng bạn làm ảo thuật giấu xu, Na nhón người cúi nhìn thẳng từ trên miệng cốc xuống: ô kìa, đồng xu vẫn nằm yên dưới đáy chưa hề xê dịch!",
                    "subs": [
                        "Tưởng bạn làm ảo thuật giấu xu,",
                        "Na nhón người cúi nhìn thẳng từ trên miệng cốc xuống:",
                        "ô kìa, đồng xu vẫn nằm yên dưới đáy chưa hề xê dịch!",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg3_giaima",
        "style": "Giải thích rõ ràng, mạch lạc",
        "scenes": [
            {
                "id": "sh04_dry_light_ray_ecu",
                "clauses": [{
                    "text": "Sao nhìn ngang lại mất hút? Lúc cốc rỗng, tia sáng phản xạ từ đồng xu đi xuyên qua lớp không khí và thành kính mỏng tới thẳng mắt ta nên thấy rõ.",
                    "subs": [
                        "Sao nhìn ngang lại mất hút?",
                        "Lúc cốc rỗng, tia sáng phản xạ từ đồng xu đi xuyên qua lớp không khí",
                        "và thành kính mỏng tới thẳng mắt ta nên thấy rõ.",
                    ],
                }],
            },
            {
                "id": "sh05_water_refract_ecu",
                "clauses": [{
                    "text": "Khi có nước, tia sáng đi từ nước và kính sang không khí bị bẻ cong mạnh; tới góc nhìn nghiêng vượt quá góc tới hạn, nó phản xạ toàn phần ngược lại vào trong thay vì thoát ra mắt bạn.",
                    "subs": [
                        "Khi có nước, tia sáng đi từ nước và kính sang không khí bị bẻ cong mạnh;",
                        "tới góc nhìn nghiêng vượt quá góc tới hạn,",
                        "nó phản xạ toàn phần ngược lại vào trong thay vì thoát ra mắt bạn.",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg4_ket",
        "style": "Tinh nghịch vui vẻ cuối câu",
        "scenes": [
            {
                "id": "sh06_na_slides_coin_ms",
                "clauses": [{
                    "text": "Na bật cười kéo trượt đồng xu ra khỏi đáy cốc cho chắc ăn, kiểm tra mặt sau chiếc cốc chẳng có mảnh giấy hay lớp sơn nào.",
                    "subs": [
                        "Na bật cười kéo trượt đồng xu ra khỏi đáy cốc cho chắc ăn,",
                        "kiểm tra mặt sau chiếc cốc chẳng có mảnh giấy hay lớp sơn nào.",
                    ],
                }],
            },
            {
                "id": "sh07_trick_cosau_end",
                "clauses": [{
                    "text": "Vừa lúc Cô Sáu bưng đĩa bánh đi ngang, Na hí hửng úp chiếc cốc trở lại, mời cô cùng chơi trò đồng xu biết tàng hình!",
                    "subs": [
                        "Vừa lúc Cô Sáu bưng đĩa bánh đi ngang,",
                        "Na hí hửng úp chiếc cốc trở lại,",
                        "mời cô cùng chơi trò đồng xu biết tàng hình!",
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
        ("tick.wav",    sc["sh01_coin_under_glass_hook"]["start"] + 1.25, 0.36),
        ("pop.wav",     sc["sh02_pour_water_vanish_cu"]["start"] + 2.60, 0.38),
        ("sparkle.wav", sc["sh03_na_peeks_top_pov"]["start"] + 2.45, 0.44),
        ("ding.wav",    sc["sh04_dry_light_ray_ecu"]["start"] + 0.90, 0.40),
        ("sparkle.wav", sc["sh05_water_refract_ecu"]["start"] + 1.15, 0.42),
        ("tick.wav",    sc["sh06_na_slides_coin_ms"]["start"] + 1.10, 0.36),
        ("chime.wav",   sc["sh07_trick_cosau_end"]["start"] + 1.30, 0.46),
    ]


THEME_CSS = """
    .cafe-bg {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #1c1917 0%, #292524 44%, #44403c 100%);
    }
    .cafe-window {
      position: absolute; left: 80px; top: 200px; width: 420px; height: 540px;
      background: radial-gradient(circle at 25% 30%, rgba(251,191,36,0.38) 0 36px, transparent 38px),
                  radial-gradient(circle at 72% 55%, rgba(244,114,182,0.28) 0 28px, transparent 30px),
                  linear-gradient(180deg, #0f172a 0%, #1e293b 100%);
      border: 14px solid #78350f; border-radius: 14px; opacity: 0.9;
    }
    .cafe-glow {
      position: absolute; left: 320px; top: 80px; width: 440px; height: 440px;
      background: radial-gradient(circle, rgba(253,224,71,0.32) 0%, transparent 70%);
      pointer-events: none;
    }
    .cafe-floor {
      position: absolute; left: -240px; top: 1240px; width: 1560px; height: 780px;
      background: linear-gradient(180deg, #57534e 0%, #292524 100%);
      border-top: 14px solid #1c1917;
    }
    .sci-bg {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #090d16 0%, #1e1b4b 100%);
    }
"""


def bg_html(sid, cam_cls, cfg):
    if cfg.get("sci"):
        return f'    <div id="{sid}-far" class="layer"><div class="sci-bg"></div></div>'
    return f"""    <div id="{sid}-far" class="layer">
      <div class="cafe-bg"></div>
      <div class="cafe-window"></div>
      <div class="cafe-glow"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="cafe-floor"></div></div>"""


SCENE_CONFIGS = {
    "sh01_coin_under_glass_hook": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh01_coin_under_glass_hook-far", {{ x: -12 }}, {{ x: 12, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh02_pour_water_vanish_cu": {"origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh03_na_peeks_top_pov": {"origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh04_dry_light_ray_ecu": {"sci": True, "origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh05_water_refract_ecu": {"sci": True, "origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh06_na_slides_coin_ms": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: ""},
    "sh07_trick_cosau_end": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh07_trick_cosau_end-mid", {{ scale: 1.03 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
}

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "record":
        record_episode_takes(EP_DIR, SEGMENTS)
    elif cmd == "audio":
        build_episode_audio_and_timings(EP_DIR, EP_SLUG, SEGMENTS, sfx_plan, bgm_mode="warm", target_total=52.0)
    elif cmd == "hf":
        build_hyperframes_project(EP_DIR, TITLE, "#f59e0b", THEME_CSS, bg_html, SCENE_CONFIGS, stage_mode="full", hide_text=hide_text)
    else:
        print("Usage: python ep28_spec.py [record|audio|hf]")
