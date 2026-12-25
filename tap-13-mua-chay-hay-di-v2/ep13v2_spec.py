import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-13-mua-chay-hay-di-v2"
TITLE = "Hội Người Que — Tập 13 (V2): Mưa tạt rát mặt, sao Tép vẫn khô hơn Na?"

SEGMENTS = [
    {
        "id": "seg1_morao",
        "style": "Kể sinh động tự nhiên, bất ngờ nhẹ",
        "scenes": [
            {
                "id": "sh01_tep_enters_awning_hook",
                "clauses": [{
                    "text": "Tép vừa chạy vào hiên đã kêu mưa tạt rát cả mặt. Cô Sáu vội đưa khăn. Đúng lúc ấy, phía sau có tiếng nước chảy tong tong.",
                    "subs": ["Tép vừa chạy vào hiên đã kêu mưa tạt rát cả mặt.", "Cô Sáu vội đưa khăn. Đúng lúc ấy,", "phía sau có tiếng nước chảy tong tong."],
                }],
            },
            {
                "id": "sh02_na_arrives_dripping",
                "clauses": [{
                    "text": "Là Na. Cô nàng đi bộ vì cứ tưởng đi chậm sẽ đỡ ướt.",
                    "subs": ["Là Na. Cô nàng đi bộ", "vì cứ tưởng đi chậm sẽ đỡ ướt."],
                }],
            },
        ],
    },
    {
        "id": "seg2_motgiay",
        "style": "Kể điềm tĩnh rõ ràng, nhấn chi tiết",
        "scenes": [
            {
                "id": "sh03_na_half_right_cu",
                "clauses": [{
                    "text": "Thật ra, Na đoán đúng một nửa.",
                    "subs": ["Thật ra, Na đoán đúng một nửa."],
                }],
            },
            {
                "id": "sh04_one_second_compare",
                "clauses": [{
                    "text": "Thử nhìn đúng một giây thôi. Trời mưa đều, hạt rơi thẳng xuống. Trong một giây ấy, Tép lao xa hơn, nên trước ngực cũng hứng nhiều giọt hơn.",
                    "subs": ["Thử nhìn đúng một giây thôi. Trời mưa đều,", "hạt rơi thẳng xuống. Trong một giây ấy, Tép lao xa hơn,", "nên trước ngực cũng hứng nhiều giọt hơn."],
                }],
            },
        ],
    },
    {
        "id": "seg3_caquangduong",
        "style": "Giải thích mạch lạc, đối lập rõ",
        "scenes": [
            {
                "id": "sh05_lamp_to_awning_path",
                "clauses": [{
                    "text": "Nhưng cả hai cùng đi từ cột đèn đến mái hiên. Tép đã tới nơi thì Na vẫn còn đi dưới mưa.",
                    "subs": ["Nhưng cả hai cùng đi từ cột đèn đến mái hiên.", "Tép đã tới nơi thì Na vẫn còn đi dưới mưa."],
                }],
            },
            {
                "id": "sh06_chest_cloth_total",
                "clauses": [{
                    "text": "Tính cả đoạn đường, hai miếng vải bằng nhau trước ngực hứng lượng nước gần như nhau.",
                    "subs": ["Tính cả đoạn đường, hai miếng vải bằng nhau", "trước ngực hứng lượng nước gần như nhau."],
                }],
            },
            {
                "id": "sh07_shoulder_rain_seconds",
                "clauses": [{
                    "text": "Còn trên vai Na, mưa vẫn cứ rơi thêm từng giây.",
                    "subs": ["Còn trên vai Na,", "mưa vẫn cứ rơi thêm từng giây."],
                }],
            },
        ],
    },
    {
        "id": "seg4_ket",
        "style": "Vui vẻ hóm hỉnh, gọn nhẹ",
        "scenes": [
            {
                "id": "sh08_tep_one_wipe_ms",
                "clauses": [{
                    "text": "Tép lau mặt một cái là xong.",
                    "subs": ["Tép lau mặt một cái là xong."],
                }],
            },
            {
                "id": "sh09_na_wrings_towel_end",
                "clauses": [{
                    "text": "Quay sang bên, Na đang vắt chiếc khăn lần thứ hai!",
                    "subs": ["Quay sang bên,", "Na đang vắt chiếc khăn lần thứ hai!"],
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
        ("pop.wav",     sc["sh01_tep_enters_awning_hook"]["start"] + 1.80, 0.36),
        ("tick.wav",    sc["sh02_na_arrives_dripping"]["start"] + 0.45, 0.38),
        ("ding.wav",    sc["sh03_na_half_right_cu"]["start"] + 0.45, 0.40),
        ("sparkle.wav", sc["sh04_one_second_compare"]["start"] + 1.40, 0.40),
        ("tick.wav",    sc["sh05_lamp_to_awning_path"]["start"] + 0.90, 0.36),
        ("ding.wav",    sc["sh06_chest_cloth_total"]["start"] + 1.20, 0.42),
        ("buzz.wav",    sc["sh07_shoulder_rain_seconds"]["start"] + 0.80, 0.36),
        ("pop.wav",     sc["sh08_tep_one_wipe_ms"]["start"] + 0.45, 0.36),
        ("chime.wav",   sc["sh09_na_wrings_towel_end"]["start"] + 0.70, 0.46),
    ]


THEME_CSS = """
    .rain-dusk-bg {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #0f172a 0%, #1e293b 52%, #334155 100%);
    }
    .warm-awning-top {
      position: absolute; left: -80px; top: 0; width: 1240px; height: 220px;
      background: repeating-linear-gradient(90deg, #b45309 0 92px, #fef3c7 92px 184px);
      border-bottom: 16px solid #78350f;
      box-shadow: 0 20px 44px rgba(0,0,0,0.45);
    }
    .awning-glow {
      position: absolute; left: 220px; top: 210px; width: 640px; height: 520px; border-radius: 50%;
      background: radial-gradient(circle, rgba(254,240,138,0.28) 0%, rgba(254,240,138,0) 70%);
    }
    .wet-street-floor {
      position: absolute; left: -240px; top: 1320px; width: 1560px; height: 700px;
      background: linear-gradient(180deg, #334155 0%, #1e293b 55%, #0f172a 100%);
      border-top: 10px solid #64748b;
    }
    .model-dark-bg {
      position: absolute; inset: -160px;
      background: radial-gradient(circle at 50% 45%, #1e293b 0%, #0f172a 72%, #020617 100%);
    }
"""


def bg_html(sid, cam_cls, cfg):
    mode = cfg.get("bg_mode", "awning")
    if mode == "model":
        return f"""    <div id="{sid}-far" class="layer"><div class="model-dark-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    if mode == "street":
        return f"""    <div id="{sid}-far" class="layer"><div class="rain-dusk-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="wet-street-floor"></div></div>"""
    return f"""    <div id="{sid}-far" class="layer">
      <div class="rain-dusk-bg"></div>
      <div class="warm-awning-top"></div>
      <div class="awning-glow"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="wet-street-floor"></div></div>"""


SCENE_CONFIGS = {
    "sh01_tep_enters_awning_hook": {"origin": "540px 1040px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh01_tep_enters_awning_hook-mid", {{ scale: 1.0 }}, {{ scale: 1.05, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh02_na_arrives_dripping": {"origin": "540px 1040px", "caption_top": "83%", "script": lambda d: """"""},
    "sh03_na_half_right_cu": {"origin": "540px 940px", "caption_top": "83%", "script": lambda d: """"""},
    "sh04_one_second_compare": {"bg_mode": "model", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh05_lamp_to_awning_path": {"bg_mode": "street", "origin": "540px 1020px", "caption_top": "83%", "script": lambda d: """"""},
    "sh06_chest_cloth_total": {"bg_mode": "model", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh07_shoulder_rain_seconds": {"bg_mode": "model", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh07_shoulder_rain_seconds-mid", {{ scale: 1.0 }}, {{ scale: 1.06, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh08_tep_one_wipe_ms": {"origin": "540px 1020px", "caption_top": "83%", "script": lambda d: """"""},
    "sh09_na_wrings_towel_end": {"origin": "540px 1020px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh09_na_wrings_towel_end-mid", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
}

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "record":
        record_episode_takes(EP_DIR, SEGMENTS)
    elif cmd == "audio":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="curious", target_total=44.0
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#0f172a", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
    else:
        print("Usage: python ep13v2_spec.py [record|audio|hf]")
