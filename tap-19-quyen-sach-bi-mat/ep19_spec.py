import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-19-quyen-sach-bi-mat"
TITLE = "Hội Người Que — Tập 19: Ai đã đọc trộm cuốn sổ của Chú Tư?"

SEGMENTS = [
    {
        "id": "seg1_morao",
        "style": "Kể trinh thám tò mò, hồi hộp nhẹ",
        "scenes": [
            {
                "id": "sh01_notebook_clue_hook",
                "clauses": [{
                    "text": "Cạch! Chú Tư vừa quay lại phòng trà đã khựng ngay: cuốn sổ công thức nấu phở bị đặt ngược gáy, mép trang còn thò ra một góc lá phong đỏ.",
                    "subs": ["Cạch! Chú Tư vừa quay lại phòng trà đã khựng ngay:", "cuốn sổ công thức nấu phở bị đặt ngược gáy,", "mép trang còn thò ra một góc lá phong đỏ."],
                }],
            },
            {
                "id": "sh02_two_suspects_ws",
                "clauses": [{
                    "text": "Trong phòng chỉ có hai người: Tếu đang cầm cốc nước cam đứng ngay cạnh bàn, còn Kính thì ngồi góc ghế lau kính.",
                    "subs": ["Trong phòng chỉ có hai người:", "Tếu đang cầm cốc nước cam đứng ngay cạnh bàn,", "còn Kính thì ngồi góc ghế lau kính."],
                }],
            },
        ],
    },
    {
        "id": "seg2_manhmoi",
        "style": "Kể chậm rãi quan sát, gợi tò mò",
        "scenes": [
            {
                "id": "sh03_balcony_wind_ms",
                "clauses": [{
                    "text": "Ngoài ban công, gió thu đang thổi từng đợt lá phong đỏ rơi đầy sàn gạch. Trong nhà thì cửa kính chắn kín, chẳng có chiếc lá nào bay tới tận bàn trà.",
                    "subs": ["Ngoài ban công, gió thu đang thổi từng đợt", "lá phong đỏ rơi đầy sàn gạch. Trong nhà thì", "chẳng có chiếc lá nào bay tới tận bàn trà."],
                }],
            },
            {
                "id": "sh04_teu_alibi_cu",
                "clauses": [{
                    "text": "Tếu vội xua tay thanh minh: nãy giờ cậu chỉ ở trong bếp rót nước cam, chẳng hề bước ra hiên.",
                    "subs": ["Tếu vội xua tay thanh minh:", "nãy giờ cậu chỉ ở trong bếp rót nước cam,", "chẳng hề bước ra hiên."],
                }],
            },
            {
                "id": "sh05_na_inspect_ots",
                "clauses": [{
                    "text": "Na không hỏi thêm câu nào. Cô nàng chỉ thong thả đi một vòng, liếc kỹ từ đôi tay Tếu sang tận vạt áo Kính.",
                    "subs": ["Na không hỏi thêm câu nào.", "Cô nàng chỉ thong thả đi một vòng,", "liếc kỹ từ đôi tay Tếu sang tận vạt áo Kính."],
                }],
            },
        ],
    },
    {
        "id": "seg3_phahan",
        "style": "Nhấn rõ bất ngờ, vui vẻ",
        "scenes": [
            {
                "id": "sh06_sleeve_leaf_ecu",
                "clauses": [{
                    "text": "Áo trắng của Tếu sạch bong. Nhưng trên tay áo xanh của Kính lại dính đúng một mảnh lá phong đỏ khô hệt như chiếc lá kẹt trong cuốn sổ!",
                    "subs": ["Áo trắng của Tếu sạch bong.", "Nhưng trên tay áo xanh của Kính lại dính đúng", "một mảnh lá phong đỏ khô hệt như trong cuốn sổ!"],
                }],
            },
            {
                "id": "sh07_kinh_blush_cu",
                "clauses": [{
                    "text": "Kính khựng tay lau kính, cúi xuống nhìn tay áo mình rồi đỏ bừng cả tai.",
                    "subs": ["Kính khựng tay lau kính,", "cúi xuống nhìn tay áo mình rồi đỏ bừng cả tai."],
                }],
            },
            {
                "id": "sh08_kinh_confess_ms",
                "clauses": [{
                    "text": "Hóa ra cậu vừa từ ngoài ban công vào, thấy sổ để mở nên tò mò lật xem Chú Tư nêm gia vị gì mà nồi phở thơm nức cả xóm.",
                    "subs": ["Hóa ra cậu vừa từ ngoài ban công vào,", "thấy sổ để mở nên tò mò lật xem Chú Tư nêm", "gia vị gì mà nồi phở thơm nức cả xóm."],
                }],
            },
        ],
    },
    {
        "id": "seg4_ket",
        "style": "Ấm áp hài hước, nhẹ nhàng",
        "scenes": [
            {
                "id": "sh09_chutu_laugh_ms",
                "clauses": [{
                    "text": "Nghe vậy, Chú Tư bật cười rung cả vai. Chú cầm cuốn sổ lật ngay trang nước dùng đặt trước mặt Kính.",
                    "subs": ["Nghe vậy, Chú Tư bật cười rung cả vai.", "Chú cầm cuốn sổ lật ngay trang nước dùng", "đặt trước mặt Kính."],
                }],
            },
            {
                "id": "sh10_tea_room_end",
                "clauses": [{
                    "text": "Bí quyết gì đâu, muốn học thì cứ hỏi thẳng, lần sau đừng để lá mùa thu tố cáo nữa nhé!",
                    "subs": ["Bí quyết gì đâu, muốn học thì cứ hỏi thẳng,", "lần sau đừng để lá mùa thu tố cáo nữa nhé!"],
                }],
            },
        ],
    },
]

# Fix exact verbatim subs for sh03 and sh06 before asserting
SEGMENTS[1]["scenes"][0]["clauses"][0]["subs"] = [
    "Ngoài ban công, gió thu đang thổi từng đợt lá phong đỏ",
    "rơi đầy sàn gạch. Trong nhà thì cửa kính chắn kín,",
    "chẳng có chiếc lá nào bay tới tận bàn trà.",
]
SEGMENTS[2]["scenes"][0]["clauses"][0]["subs"] = [
    "Áo trắng của Tếu sạch bong. Nhưng trên tay áo xanh",
    "của Kính lại dính đúng một mảnh lá phong đỏ khô",
    "hệt như chiếc lá kẹt trong cuốn sổ!",
]

for seg in SEGMENTS:
    for sc in seg["scenes"]:
        for cl in sc["clauses"]:
            assert " ".join(cl["subs"]) == cl["text"], f"Mismatch in {sc['id']}"


def sfx_plan(sc):
    return [
        ("tick.wav",    sc["sh01_notebook_clue_hook"]["start"] + 0.15, 0.48),
        ("pop.wav",     sc["sh02_two_suspects_ws"]["start"] + 0.65, 0.34),
        ("tick.wav",    sc["sh03_balcony_wind_ms"]["start"] + 0.80, 0.30),
        ("buzz.wav",    sc["sh04_teu_alibi_cu"]["start"] + 0.60, 0.34),
        ("tick.wav",    sc["sh05_na_inspect_ots"]["start"] + 0.90, 0.34),
        ("ding.wav",    sc["sh06_sleeve_leaf_ecu"]["start"] + 1.85, 0.52),
        ("buzz.wav",    sc["sh07_kinh_blush_cu"]["start"] + 0.50, 0.38),
        ("pop.wav",     sc["sh08_kinh_confess_ms"]["start"] + 0.80, 0.34),
        ("chime.wav",   sc["sh09_chutu_laugh_ms"]["start"] + 0.70, 0.44),
        ("sparkle.wav", sc["sh10_tea_room_end"]["start"] + 0.65, 0.44),
    ]


THEME_CSS = """
    .tearoom-wood-bg {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #451a03 0%, #78350f 18%, #fef3c7 19%, #f5e6cc 66%, #92400e 67%, #5c2b0e 100%);
    }
    .balcony-door {
      position: absolute; left: 60px; top: 310px; width: 340px; height: 860px;
      background: linear-gradient(180deg, #fb923c 0%, #fed7aa 55%, #fde68a 100%);
      border: 14px solid #78350f; border-radius: 12px 12px 0 0;
      box-shadow: inset 0 0 40px rgba(180,83,9,0.22);
    }
    .tearoom-floor {
      position: absolute; left: -240px; top: 1255px; width: 1560px; height: 740px;
      background:
        repeating-linear-gradient(125deg, rgba(120,53,15,0.18) 0 110px, rgba(92,40,10,0.28) 110px 114px),
        linear-gradient(180deg, #b45309 0%, #92400e 55%, #5c2b0e 100%);
      border-top: 14px solid #451a03;
    }
    .fg-bamboo-blind {
      position: absolute; right: -20px; top: 0; width: 112px; height: 1920px;
      background: repeating-linear-gradient(0deg, #78350f 0 14px, #92400e 14px 28px);
      border-left: 8px solid #451a03;
      box-shadow: -20px 0 40px rgba(15,23,42,0.34);
    }
    .autumn-balcony-bg {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #ea580c 0%, #fb923c 38%, #fed7aa 72%, #78350f 100%);
    }
"""


def bg_html(sid, cam_cls, cfg):
    if cfg.get("bg_mode") == "balcony":
        return f"""    <div id="{sid}-far" class="layer"><div class="autumn-balcony-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    return f"""    <div id="{sid}-far" class="layer">
      <div class="tearoom-wood-bg"></div>
      <div class="balcony-door"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="tearoom-floor"></div></div>"""


BLIND_FG = '    <div class="fg-bamboo-blind"></div>'

SCENE_CONFIGS = {
    "sh01_notebook_clue_hook": {"origin": "540px 1040px", "caption_top": "83%", "fg_html": BLIND_FG, "script": lambda d: f'    tl.fromTo("#sh01_notebook_clue_hook-mid", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh02_two_suspects_ws": {"origin": "540px 1040px", "caption_top": "83%", "fg_html": BLIND_FG, "script": lambda d: f'    tl.fromTo("#sh02_two_suspects_ws-far", {{ x: 18 }}, {{ x: -18, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh03_balcony_wind_ms": {"bg_mode": "balcony", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh04_teu_alibi_cu": {"origin": "540px 940px", "caption_top": "83%", "script": lambda d: """"""},
    "sh05_na_inspect_ots": {"origin": "540px 1020px", "caption_top": "83%", "fg_html": BLIND_FG, "script": lambda d: f'    tl.fromTo("#sh05_na_inspect_ots-mid", {{ x: 16 }}, {{ x: -16, duration: {d:.3f}, ease: "power1.inOut" }}, 0);'},
    "sh06_sleeve_leaf_ecu": {"origin": "540px 960px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh06_sleeve_leaf_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh07_kinh_blush_cu": {"origin": "540px 940px", "caption_top": "83%", "script": lambda d: """"""},
    "sh08_kinh_confess_ms": {"origin": "540px 1020px", "caption_top": "83%", "fg_html": BLIND_FG, "script": lambda d: """"""},
    "sh09_chutu_laugh_ms": {"origin": "540px 1020px", "caption_top": "83%", "fg_html": BLIND_FG, "script": lambda d: """"""},
    "sh10_tea_room_end": {"origin": "540px 1020px", "caption_top": "83%", "fg_html": BLIND_FG, "script": lambda d: f'    tl.fromTo("#sh10_tea_room_end-mid", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
}

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "record":
        record_episode_takes(EP_DIR, SEGMENTS)
    elif cmd == "audio":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="curious", target_total=48.0
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#451a03", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
    else:
        print("Usage: python ep19_spec.py [record|audio|hf]")
