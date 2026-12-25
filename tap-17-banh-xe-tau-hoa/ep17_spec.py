import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-17-banh-xe-tau-hoa"
TITLE = "Hội Người Que — Tập 17: Tàu hỏa không vô-lăng, sao vẫn ôm cua mượt?"

SEGMENTS = [
    {
        "id": "seg1_morao",
        "style": "Kể hào hứng tò mò, tự nhiên",
        "scenes": [
            {
                "id": "sh01_train_curve_hook",
                "clauses": [{
                    "text": "Đứng trên sân ga, Tép nghển cổ nhìn buồng lái đoàn tàu vừa lượn qua khúc cua dài: chẳng có cái vô-lăng nào cả!",
                    "subs": ["Đứng trên sân ga, Tép nghển cổ nhìn buồng lái đoàn tàu", "vừa lượn qua khúc cua dài:", "chẳng có cái vô-lăng nào cả!"],
                }],
            },
            {
                "id": "sh02_station_platform_ws",
                "clauses": [{
                    "text": "Đoàn tàu vẫn rẽ êm ru chẳng hề trật đường ray. Tép quay sang kéo áo Kính định nhờ giải thích.",
                    "subs": ["Đoàn tàu vẫn rẽ êm ru chẳng hề trật đường ray.", "Tép quay sang kéo áo Kính định nhờ giải thích."],
                }],
            },
        ],
    },
    {
        "id": "seg2_demo",
        "style": "Kể sinh động, rõ ràng",
        "scenes": [
            {
                "id": "sh03_two_cups_tape_cu",
                "clauses": [{
                    "text": "Kính chẳng giảng suông mà rút ngay hai chiếc cốc giấy, dán chặt hai đáy vào nhau trên ghế ga rồi đẩy nhẹ lăn tới.",
                    "subs": ["Kính chẳng giảng suông mà rút ngay hai chiếc cốc giấy,", "dán chặt hai đáy vào nhau trên ghế ga", "rồi đẩy nhẹ lăn tới."],
                }],
            },
            {
                "id": "sh04_cups_curve_self",
                "clauses": [{
                    "text": "Mỗi lần lăn lệch sang một bên, cặp cốc giấy tự bẻ hướng quay ngược trở vào giữa mặt ghế!",
                    "subs": ["Mỗi lần lăn lệch sang một bên,", "cặp cốc giấy tự bẻ hướng quay ngược trở vào giữa mặt ghế!"],
                }],
            },
        ],
    },
    {
        "id": "seg3_giaima",
        "style": "Rõ ràng, tự nhiên",
        "scenes": [
            {
                "id": "sh05_conical_wheel_reveal",
                "clauses": [{
                    "text": "Bánh xe tàu hỏa thật cũng hơi vát hình nón y như hai chiếc cốc đó: mặt trong rộng hơn mặt ngoài một chút.",
                    "subs": ["Bánh xe tàu hỏa thật cũng hơi vát hình nón y như hai chiếc cốc đó:", "mặt trong rộng hơn mặt ngoài một chút."],
                }],
            },
            {
                "id": "sh06_curve_shift_ecu",
                "clauses": [{
                    "text": "Khi vào cua, trục bánh hơi trượt ra phía ngoài. Lúc này bánh ngoài chạm ray bằng vòng lớn hơn, nên đi được quãng đường dài hơn cùng một vòng quay.",
                    "subs": ["Khi vào cua, trục bánh hơi trượt ra phía ngoài.", "Lúc này bánh ngoài chạm ray bằng vòng lớn hơn,", "nên đi được quãng đường dài hơn cùng một vòng quay."],
                }],
            },
            {
                "id": "sh07_flange_safety_ecu",
                "clauses": [{
                    "text": "Còn gờ thép bên trong chủ yếu giữ an toàn khi cua gấp, chứ chính độ vát hình nón mới giúp tàu tự ôm cua mượt mà.",
                    "subs": ["Còn gờ thép bên trong chủ yếu giữ an toàn khi cua gấp,", "chứ chính độ vát hình nón mới giúp tàu tự ôm cua mượt mà."],
                }],
            },
        ],
    },
    {
        "id": "seg4_ket",
        "style": "Vui vẻ hào hứng, nhẹ nhàng",
        "scenes": [
            {
                "id": "sh08_tep_amazed_cu",
                "clauses": [{
                    "text": "Tép bật ngón tay cái trầm trồ, rồi lại ấn nhẹ cặp cốc giấy lăn đi lăn lại dọc mặt ghế chẳng biết chán.",
                    "subs": ["Tép bật ngón tay cái trầm trồ,", "rồi lại ấn nhẹ cặp cốc giấy lăn đi lăn lại", "dọc mặt ghế chẳng biết chán."],
                }],
            },
            {
                "id": "sh09_station_wave_end",
                "clauses": [{
                    "text": "Tiếng còi tàu vang lên phía xa, Kính đẩy gọng kính cười tủm tỉm nhìn hai chiếc cốc tự quay đầu về tay Tép.",
                    "subs": ["Tiếng còi tàu vang lên phía xa,", "Kính đẩy gọng kính cười tủm tỉm", "nhìn hai chiếc cốc tự quay đầu về tay Tép."],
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
        ("tick.wav",    sc["sh01_train_curve_hook"]["start"] + 0.65, 0.36),
        ("pop.wav",     sc["sh02_station_platform_ws"]["start"] + 0.90, 0.36),
        ("pop.wav",     sc["sh03_two_cups_tape_cu"]["start"] + 1.40, 0.40),
        ("ding.wav",    sc["sh04_cups_curve_self"]["start"] + 1.00, 0.44),
        ("sparkle.wav", sc["sh05_conical_wheel_reveal"]["start"] + 0.80, 0.44),
        ("ding.wav",    sc["sh06_curve_shift_ecu"]["start"] + 1.30, 0.42),
        ("sparkle.wav", sc["sh07_flange_safety_ecu"]["start"] + 0.90, 0.40),
        ("pop.wav",     sc["sh08_tep_amazed_cu"]["start"] + 0.70, 0.38),
        ("chime.wav",   sc["sh09_station_wave_end"]["start"] + 0.85, 0.46),
    ]


THEME_CSS = """
    .valley-sky {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #0284c7 0%, #7dd3fc 42%, #e0f2fe 74%, #bbf7d0 100%);
    }
    .valley-hills {
      position: absolute; left: -200px; top: 760px; width: 1480px; height: 520px;
      border-radius: 50% 50% 0 0;
      background: linear-gradient(180deg, #22c55e 0%, #15803d 100%);
    }
    .gravel-bed {
      position: absolute; left: -240px; top: 1220px; width: 1560px; height: 780px;
      background: linear-gradient(180deg, #64748b 0%, #475569 52%, #334155 100%);
      border-top: 14px solid #1e293b;
    }
    .rail-dark-bg {
      position: absolute; inset: -160px;
      background: radial-gradient(circle at 50% 44%, #1e293b 0%, #0f172a 72%, #020617 100%);
    }
    .fg-signal-post {
      position: absolute; right: 22px; top: 220px; width: 42px; height: 1120px;
      background: #1e293b; border: 5px solid #0f172a; border-radius: 12px;
    }
    .fg-signal-light {
      position: absolute; right: 12px; top: 240px; width: 62px; height: 140px;
      background: #0f172a; border-radius: 16px; border: 4px solid #475569;
      box-shadow: 0 0 28px rgba(34,197,94,0.45);
    }
"""


def bg_html(sid, cam_cls, cfg):
    if cfg.get("bg_mode") == "mech":
        return f"""    <div id="{sid}-far" class="layer"><div class="rail-dark-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    return f"""    <div id="{sid}-far" class="layer"><div class="valley-sky"></div><div class="valley-hills"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="gravel-bed"></div></div>"""


SIG_FG = '    <div class="fg-signal-post"></div><div class="fg-signal-light"></div>'

SCENE_CONFIGS = {
    "sh01_train_curve_hook": {"origin": "540px 1040px", "caption_top": "83%", "fg_html": SIG_FG, "script": lambda d: f'    tl.fromTo("#sh01_train_curve_hook-mid", {{ scale: 1.0 }}, {{ scale: 1.05, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh02_station_platform_ws": {"origin": "540px 1040px", "caption_top": "83%", "fg_html": SIG_FG, "script": lambda d: f'    tl.fromTo("#sh02_station_platform_ws-far", {{ x: 24 }}, {{ x: -24, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh03_two_cups_tape_cu": {"origin": "540px 960px", "caption_top": "84%", "script": lambda d: ""},
    "sh04_cups_curve_self": {"origin": "540px 960px", "caption_top": "83%", "script": lambda d: ""},
    "sh05_conical_wheel_reveal": {"bg_mode": "mech", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: ""},
    "sh06_curve_shift_ecu": {"bg_mode": "mech", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: ""},
    "sh07_flange_safety_ecu": {"bg_mode": "mech", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: ""},
    "sh08_tep_amazed_cu": {"origin": "540px 960px", "caption_top": "84%", "script": lambda d: ""},
    "sh09_station_wave_end": {"origin": "540px 1040px", "caption_top": "83%", "fg_html": SIG_FG, "script": lambda d: f'    tl.fromTo("#sh09_station_wave_end-mid", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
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
            EP_DIR, TITLE, "#0284c7", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
    else:
        print("Usage: python ep17_spec.py [record|audio|hf]")
