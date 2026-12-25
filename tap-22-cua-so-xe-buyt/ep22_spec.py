import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-22-cua-so-xe-buyt"
TITLE = "Hội Người Que — Tập 22: Ngồi trên xe buýt dừng đèn đỏ, sao Tếu tưởng xe mình đang trôi lùi?"

SEGMENTS = [
    {
        "id": "seg1_morao",
        "style": "Kể hốt hoảng hài hước, sinh động",
        "scenes": [
            {
                "id": "sh01_teu_panic_bus_hook",
                "clauses": [{
                    "text": "Á! Kính ơi, xe mình đang trôi lùi kìa! Tếu bỗng bám chặt thành ghế, mặt tái mét giữa chuyến xe buýt đang dừng đèn đỏ.",
                    "subs": ["Á! Kính ơi, xe mình đang trôi lùi kìa!", "Tếu bỗng bám chặt thành ghế, mặt tái mét", "giữa chuyến xe buýt đang dừng đèn đỏ."],
                }],
            },
            {
                "id": "sh02_chutu_calm_water",
                "clauses": [{
                    "text": "Ấy thế mà Chú Tư ngồi ngay hàng ghế trước vẫn thản nhiên nhấp ngụm nước, đến cả mấy chiếc tay nắm treo cũng chẳng hề đung đưa.",
                    "subs": ["Ấy thế mà Chú Tư ngồi ngay hàng ghế trước vẫn thản nhiên", "nhấp ngụm nước, đến cả mấy chiếc tay nắm treo", "cũng chẳng hề đung đưa."],
                }],
            },
        ],
    },
    {
        "id": "seg2_phathien",
        "style": "Kể quan sát rõ ràng, nhịp gọn",
        "scenes": [
            {
                "id": "sh03_window_red_bus_pov",
                "clauses": [{
                    "text": "Nhìn qua cửa sổ sát chỗ Tếu ngồi, thân chiếc xe buýt màu đỏ đỗ bên cạnh đang từ từ trôi về phía trước, phủ kín gần hết tầm mắt.",
                    "subs": ["Nhìn qua cửa sổ sát chỗ Tếu ngồi, thân chiếc xe buýt đỏ", "đỗ bên cạnh đang từ từ trôi về phía trước,", "phủ kín gần hết tầm mắt."],
                }],
            },
            {
                "id": "sh04_kinh_points_tree",
                "clauses": [{
                    "text": "Kính bình tĩnh đẩy gọng kính, chỉ sang hàng cây và cột đèn đỏ ngay bên kia lề đường.",
                    "subs": ["Kính bình tĩnh đẩy gọng kính,", "chỉ sang hàng cây và cột đèn đỏ ngay bên kia lề đường."],
                }],
            },
            {
                "id": "sh05_static_landmarks_ws",
                "clauses": [{
                    "text": "Cột đèn đứng im phăng phắc. Vạch dừng xe cũng chẳng nhúc nhích lấy một xăng-ti-mét!",
                    "subs": ["Cột đèn đứng im phăng phắc.", "Vạch dừng xe cũng chẳng nhúc nhích lấy một xăng-ti-mét!"],
                }],
            },
        ],
    },
    {
        "id": "seg3_giaima",
        "style": "Giải thích gần gũi, dễ hiểu",
        "scenes": [
            {
                "id": "sh06_vection_illusion_ecu",
                "clauses": [{
                    "text": "Hóa ra Tếu vừa dính ảo giác tự chuyển động của não bộ. Khi một vật lớn chiếm gần trọn khung nhìn bắt đầu lăn bánh chậm,",
                    "subs": ["Hóa ra Tếu vừa dính ảo giác tự chuyển động của não bộ.", "Khi một vật lớn chiếm gần trọn khung nhìn", "bắt đầu lăn bánh chậm,"],
                }],
            },
            {
                "id": "sh07_brain_flip_ecu",
                "clauses": [{
                    "text": "não ta thường mặc định khung cảnh to đùng ngoài cửa sổ là thứ đứng yên, nên lập tức suy ngược rằng chính xe mình đang tụt lùi!",
                    "subs": ["não ta thường mặc định khung cảnh to đùng ngoài cửa sổ", "là thứ đứng yên, nên lập tức suy ngược rằng", "chính xe mình đang tụt lùi!"],
                }],
            },
            {
                "id": "sh08_ear_vs_eye_cu",
                "clauses": [{
                    "text": "Dù hệ giữ thăng bằng trong tai chẳng cảm thấy chút rung lắc hay gia tốc nào, não vẫn tạm thời tin vào đôi mắt trước.",
                    "subs": ["Dù hệ giữ thăng bằng trong tai chẳng cảm thấy", "chút rung lắc hay gia tốc nào,", "não vẫn tạm thời tin vào đôi mắt trước."],
                }],
            },
        ],
    },
    {
        "id": "seg4_ket",
        "style": "Vui vẻ hóm hỉnh, nhẹ nhàng",
        "scenes": [
            {
                "id": "sh09_red_bus_leaves",
                "clauses": [{
                    "text": "Chỉ cần nhìn sang một vật cố định như cột đèn hay mặt đường, hoặc chờ chiếc xe đỏ bên cạnh chạy khuất đi, cảm giác trôi lùi liền biến mất ngay tức khắc.",
                    "subs": ["Chỉ cần nhìn sang vật cố định như cột đèn hay mặt đường,", "hoặc chờ xe đỏ chạy khuất đi,", "cảm giác trôi lùi liền biến mất ngay tức khắc."],
                }],
            },
            {
                "id": "sh10_teu_stretch_cover",
                "clauses": [{
                    "text": "Thấy vỉa hè đứng yên rành rành, Tếu đỏ mặt lặng lẽ buông thành ghế, vờ giơ hai tay lên vươn vai như đang tập thể dục.",
                    "subs": ["Thấy vỉa hè đứng yên rành rành, Tếu đỏ mặt buông ghế,", "vờ giơ hai tay lên vươn vai như đang tập thể dục."],
                }],
            },
            {
                "id": "sh11_bus_laugh_end",
                "clauses": [{
                    "text": "Kính và Chú Tư nhìn nhau bật cười: chuyến xe chưa kịp lăn bánh mà Tếu đã hết hồn một phen nhớ đời!",
                    "subs": ["Kính và Chú Tư nhìn nhau bật cười:", "chuyến xe chưa kịp lăn bánh mà Tếu đã hết hồn", "một phen nhớ đời!"],
                }],
            },
        ],
    },
]

# Fix exact verbatim subs for sh03, sh09, sh10
SEGMENTS[1]["scenes"][0]["clauses"][0]["subs"] = [
    "Nhìn qua cửa sổ sát chỗ Tếu ngồi, thân chiếc xe buýt màu đỏ",
    "đỗ bên cạnh đang từ từ trôi về phía trước,",
    "phủ kín gần hết tầm mắt.",
]
SEGMENTS[3]["scenes"][0]["clauses"][0]["subs"] = [
    "Chỉ cần nhìn sang một vật cố định như cột đèn hay mặt đường,",
    "hoặc chờ chiếc xe đỏ bên cạnh chạy khuất đi,",
    "cảm giác trôi lùi liền biến mất ngay tức khắc.",
]
SEGMENTS[3]["scenes"][1]["clauses"][0]["subs"] = [
    "Thấy vỉa hè đứng yên rành rành, Tếu đỏ mặt lặng lẽ buông thành ghế,",
    "vờ giơ hai tay lên vươn vai như đang tập thể dục.",
]

for seg in SEGMENTS:
    for sc in seg["scenes"]:
        for cl in sc["clauses"]:
            assert " ".join(cl["subs"]) == cl["text"], f"Mismatch in {sc['id']}: {' '.join(cl['subs'])} != {cl['text']}"


def sfx_plan(sc):
    return [
        ("buzz.wav",    sc["sh01_teu_panic_bus_hook"]["start"] + 0.25, 0.46),
        ("pop.wav",     sc["sh02_chutu_calm_water"]["start"] + 1.10, 0.34),
        ("tick.wav",    sc["sh03_window_red_bus_pov"]["start"] + 0.80, 0.34),
        ("ding.wav",    sc["sh04_kinh_points_tree"]["start"] + 0.90, 0.42),
        ("sparkle.wav", sc["sh05_static_landmarks_ws"]["start"] + 0.70, 0.42),
        ("pop.wav",     sc["sh06_vection_illusion_ecu"]["start"] + 1.10, 0.40),
        ("ding.wav",    sc["sh07_brain_flip_ecu"]["start"] + 1.20, 0.42),
        ("sparkle.wav", sc["sh08_ear_vs_eye_cu"]["start"] + 1.00, 0.40),
        ("chime.wav",   sc["sh09_red_bus_leaves"]["start"] + 1.40, 0.42),
        ("pop.wav",     sc["sh10_teu_stretch_cover"]["start"] + 1.00, 0.38),
        ("chime.wav",   sc["sh11_bus_laugh_end"]["start"] + 0.70, 0.44),
    ]


THEME_CSS = """
    .bus-cabin-bg {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #0f766e 0%, #14b8a6 16%, #e0f2fe 17%, #bae6fd 66%, #0f766e 67%, #115e59 100%);
    }
    .bus-window-frame {
      position: absolute; left: 70px; top: 380px; width: 940px; height: 640px;
      background: #e0f2fe; border: 18px solid #134e4a; border-radius: 36px;
      box-shadow: inset 0 0 28px rgba(15,23,42,0.22);
    }
    .bus-rail-top {
      position: absolute; left: 0; right: 0; top: 270px; height: 22px;
      background: #94a3b8; border-top: 4px solid #cbd5e1; border-bottom: 4px solid #475569;
    }
    .street-day-bg {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #38bdf8 0%, #bae6fd 52%, #86efac 53%, #475569 68%, #334155 100%);
    }
    .vection-dark-bg {
      position: absolute; inset: -160px;
      background: radial-gradient(circle at 50% 44%, #1e293b 0%, #0f172a 72%, #020617 100%);
    }
"""


def bg_html(sid, cam_cls, cfg):
    mode = cfg.get("bg_mode", "bus")
    if mode == "vection":
        return f"""    <div id="{sid}-far" class="layer"><div class="vection-dark-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    if mode == "street":
        return f"""    <div id="{sid}-far" class="layer"><div class="street-day-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    return f"""    <div id="{sid}-far" class="layer">
      <div class="bus-cabin-bg"></div>
      <div class="bus-window-frame"></div>
      <div class="bus-rail-top"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""


SCENE_CONFIGS = {
    "sh01_teu_panic_bus_hook": {"origin": "540px 1020px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh01_teu_panic_bus_hook-mid", {{ scale: 1.0 }}, {{ scale: 1.06, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh02_chutu_calm_water": {"origin": "540px 1020px", "caption_top": "83%", "script": lambda d: """"""},
    "sh03_window_red_bus_pov": {"origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh04_kinh_points_tree": {"origin": "540px 1020px", "caption_top": "83%", "script": lambda d: """"""},
    "sh05_static_landmarks_ws": {"bg_mode": "street", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh06_vection_illusion_ecu": {"bg_mode": "vection", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh07_brain_flip_ecu": {"bg_mode": "vection", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh07_brain_flip_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.06, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh08_ear_vs_eye_cu": {"bg_mode": "vection", "origin": "540px 940px", "caption_top": "83%", "script": lambda d: """"""},
    "sh09_red_bus_leaves": {"origin": "540px 1000px", "caption_top": "83%", "script": lambda d: """"""},
    "sh10_teu_stretch_cover": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: """"""},
    "sh11_bus_laugh_end": {"origin": "540px 1020px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh11_bus_laugh_end-mid", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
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
            EP_DIR, TITLE, "#0f766e", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
    else:
        print("Usage: python ep22_spec.py [record|audio|hf]")
