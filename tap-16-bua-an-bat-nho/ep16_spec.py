import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-16-bua-an-bat-nho"
TITLE = "Hội Người Que — Tập 16: Cũng từng ấy cơm, đổi cái bát là no ngay!"

SEGMENTS = [
    {
        "id": "seg1_morao",
        "style": "Kể chuyện gia đình ấm áp, hài hước",
        "scenes": [
            {
                "id": "sh01_plate_vs_bowl_hook",
                "clauses": [{
                    "text": "Bữa tối vừa dọn lên bàn, Tếu nhìn đĩa cơm trắng rộng mênh mông của mình rồi xụ mặt kêu ít quá chẳng bõ dính răng.",
                    "subs": ["Bữa tối vừa dọn lên bàn,", "Tếu nhìn đĩa cơm trắng rộng mênh mông của mình", "rồi xụ mặt kêu ít quá chẳng bõ dính răng."],
                }],
            },
            {
                "id": "sh02_dinner_table_ws",
                "clauses": [{
                    "text": "Chú Tư phì cười liếc sang Cô Sáu. Không nói tiếng nào, Cô Sáu kéo đĩa cơm lại gần.",
                    "subs": ["Chú Tư phì cười liếc sang Cô Sáu.", "Không nói tiếng nào, Cô Sáu kéo đĩa cơm lại gần."],
                }],
            },
        ],
    },
    {
        "id": "seg2_hanhdong",
        "style": "Kể sinh động, tò mò",
        "scenes": [
            {
                "id": "sh03_scoop_to_bowl_cu",
                "clauses": [{
                    "text": "Cô cầm muôi xúc nguyên phần cơm đó trút sang một chiếc bát nhỏ viền xanh, chẳng thêm một hạt nào, rồi đặt lại trước mặt Tếu.",
                    "subs": ["Cô cầm muôi xúc nguyên phần cơm đó trút sang", "một chiếc bát nhỏ viền xanh, chẳng thêm một hạt nào,", "rồi đặt lại trước mặt Tếu."],
                }],
            },
            {
                "id": "sh04_teu_amazed_bowl",
                "clauses": [{
                    "text": "Lạ thật: cơm bỗng vun đầy ắp lên tận miệng bát! Tếu tròn mắt bảo sao tự dưng lại nhiều gấp đôi thế này.",
                    "subs": ["Lạ thật: cơm bỗng vun đầy ắp lên tận miệng bát!", "Tếu tròn mắt bảo sao tự dưng lại nhiều gấp đôi thế này."],
                }],
            },
        ],
    },
    {
        "id": "seg3_giaima",
        "style": "Rõ ràng, tự nhiên",
        "scenes": [
            {
                "id": "sh05_overlap_proof_ecu",
                "clauses": [{
                    "text": "Cân lại vẫn đúng từng ấy cơm thôi. Mắt người hay bị lừa bởi khoảng trống xung quanh thức ăn, gọi là ảo giác Delboeuf.",
                    "subs": ["Cân lại vẫn đúng từng ấy cơm thôi.", "Mắt người hay bị lừa bởi khoảng trống xung quanh thức ăn,", "gọi là ảo giác Delboeuf."],
                }],
            },
            {
                "id": "sh06_big_plate_gap",
                "clauses": [{
                    "text": "Trên đĩa to, vành trắng dư ra rộng quá nên não tự so sánh rồi thấy phần cơm ở giữa bé tí tẹo.",
                    "subs": ["Trên đĩa to, vành trắng dư ra rộng quá", "nên não tự so sánh rồi thấy phần cơm ở giữa bé tí tẹo."],
                }],
            },
            {
                "id": "sh07_small_bowl_full",
                "clauses": [{
                    "text": "Còn trong bát nhỏ, cơm chạm sát tận mép viền nên mắt báo ngay là một suất đầy ăm ắp.",
                    "subs": ["Còn trong bát nhỏ, cơm chạm sát tận mép viền", "nên mắt báo ngay là một suất đầy ăm ắp."],
                }],
            },
        ],
    },
    {
        "id": "seg4_ket",
        "style": "Vui vẻ ấm áp, chậm rãi cuối câu",
        "scenes": [
            {
                "id": "sh08_teu_happy_full",
                "clauses": [{
                    "text": "Ăn sạch bát nhỏ, Tếu ợ nhẹ một cái rồi vỗ bụng cười tít mắt bảo bữa nay no căng.",
                    "subs": ["Ăn sạch bát nhỏ, Tếu ợ nhẹ một cái", "rồi vỗ bụng cười tít mắt bảo bữa nay no căng."],
                }],
            },
            {
                "id": "sh09_family_table_end",
                "clauses": [{
                    "text": "Chú Tư nhấc đũa cười rung cả vai, còn Cô Sáu chỉ lặng lẽ úp cái đĩa to vào góc kệ.",
                    "subs": ["Chú Tư nhấc đũa cười rung cả vai,", "còn Cô Sáu chỉ lặng lẽ úp cái đĩa to vào góc kệ."],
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
        ("buzz.wav",    sc["sh01_plate_vs_bowl_hook"]["start"] + 0.85, 0.36),
        ("pop.wav",     sc["sh02_dinner_table_ws"]["start"] + 0.65, 0.34),
        ("tick.wav",    sc["sh03_scoop_to_bowl_cu"]["start"] + 1.20, 0.40),
        ("ding.wav",    sc["sh04_teu_amazed_bowl"]["start"] + 0.70, 0.46),
        ("sparkle.wav", sc["sh05_overlap_proof_ecu"]["start"] + 0.80, 0.42),
        ("buzz.wav",    sc["sh06_big_plate_gap"]["start"] + 0.70, 0.34),
        ("ding.wav",    sc["sh07_small_bowl_full"]["start"] + 0.75, 0.42),
        ("pop.wav",     sc["sh08_teu_happy_full"]["start"] + 0.80, 0.38),
        ("chime.wav",   sc["sh09_family_table_end"]["start"] + 0.75, 0.46),
    ]


THEME_CSS = """
    .topdown-wood {
      position: absolute; inset: -160px;
      background:
        repeating-linear-gradient(90deg, rgba(92,45,12,0.14) 0 4px, transparent 4px 135px),
        radial-gradient(circle at 50% 48%, #d99b56 0%, #b87434 55%, #7c471b 100%);
    }
    .bamboo-mat {
      position: absolute; left: 70px; top: 360px; width: 940px; height: 1080px; border-radius: 36px;
      background: rgba(254,243,199,0.22); border: 6px dashed rgba(120,53,15,0.38);
    }
    .dining-warm {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #451a03 0%, #78350f 18%, #fef3c7 19%, #fde68a 64%, #92400e 65%, #78350f 100%);
    }
    .pendant-glow {
      position: absolute; left: 190px; top: 140px; width: 700px; height: 520px; border-radius: 50%;
      background: radial-gradient(circle, rgba(254,240,138,0.46) 0%, rgba(254,240,138,0) 70%);
    }
    .round-table {
      position: absolute; left: -60px; top: 1220px; width: 1200px; height: 740px; border-radius: 50% 50% 0 0;
      background: linear-gradient(180deg, #d97706 0%, #b45309 38%, #78350f 100%);
      border-top: 12px solid #92400e;
    }
    .illusion-dark {
      position: absolute; inset: -160px;
      background: radial-gradient(circle at 50% 45%, #1e293b 0%, #0f172a 75%, #020617 100%);
    }
"""


def bg_html(sid, cam_cls, cfg):
    mode = cfg.get("bg_mode", "dining")
    if mode == "topdown":
        return f"""    <div id="{sid}-far" class="layer"><div class="topdown-wood"></div><div class="bamboo-mat"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    if mode == "illusion":
        return f"""    <div id="{sid}-far" class="layer"><div class="illusion-dark"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    return f"""    <div id="{sid}-far" class="layer"><div class="dining-warm"></div><div class="pendant-glow"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="round-table"></div></div>"""


SCENE_CONFIGS = {
    "sh01_plate_vs_bowl_hook": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh01_plate_vs_bowl_hook-mid", {{ scale: 1.0 }}, {{ scale: 1.05, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh02_dinner_table_ws": {"origin": "540px 1040px", "caption_top": "83%", "script": lambda d: ""},
    "sh03_scoop_to_bowl_cu": {"origin": "540px 960px", "caption_top": "84%", "script": lambda d: ""},
    "sh04_teu_amazed_bowl": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: ""},
    "sh05_overlap_proof_ecu": {"bg_mode": "topdown", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: ""},
    "sh06_big_plate_gap": {"bg_mode": "illusion", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: ""},
    "sh07_small_bowl_full": {"bg_mode": "illusion", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: ""},
    "sh08_teu_happy_full": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: ""},
    "sh09_family_table_end": {"origin": "540px 1020px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh09_family_table_end-mid", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
}

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "record":
        record_episode_takes(EP_DIR, SEGMENTS)
    elif cmd == "audio":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="warm", target_total=50.0
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#78350f", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
    else:
        print("Usage: python ep16_spec.py [record|audio|hf]")
