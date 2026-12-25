import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-21-tieng-vang-phong-trong"
TITLE = "Hội Người Que — Tập 21: Phòng mới dọn đồ, sao nói một câu mà vang ầm ĩ?"

SEGMENTS = [
    {
        "id": "seg1_morao",
        "style": "Kể hài hước bất ngờ, tự nhiên",
        "scenes": [
            {
                "id": "sh01_alo_echo_hook",
                "clauses": [{
                    "text": "A-lô! Tép ơi! Tếu vừa gọi một câu giữa phòng trọ mới của bạn thì cả căn phòng rền vang lên như có người đang nhại lại!",
                    "subs": ["A-lô! Tép ơi! Tếu vừa gọi một câu giữa phòng trọ mới", "của bạn thì cả căn phòng rền vang lên", "như có người đang nhại lại!"],
                }],
            },
            {
                "id": "sh02_teu_looks_around",
                "clauses": [{
                    "text": "Tếu giật nảy người, ngó sau mấy thùng các-tông rồi ngó ra ban công mà chẳng thấy bóng ai.",
                    "subs": ["Tếu giật nảy người, ngó sau mấy thùng các-tông", "rồi ngó ra ban công mà chẳng thấy bóng ai."],
                }],
            },
        ],
    },
    {
        "id": "seg2_giai_ma_phan_xa",
        "style": "Kể sinh động, giải thích rõ ràng",
        "scenes": [
            {
                "id": "sh03_tep_kinh_enter",
                "clauses": [{
                    "text": "Lúc này Tép và Kính mới khiêng tấm thảm cuộn tròn cùng rèm cửa bước vào, thấy Tếu đứng ngơ ngác liền bật cười.",
                    "subs": ["Lúc này Tép và Kính mới khiêng tấm thảm cuộn tròn", "cùng rèm cửa bước vào, thấy Tếu đứng ngơ ngác liền bật cười."],
                }],
            },
            {
                "id": "sh04_hard_walls_bounce",
                "clauses": [{
                    "text": "Trong phòng trống toàn tường trơn với sàn gạch cứng, sóng âm phát ra không có gì cản lại nên cứ đập vào tường rồi bật qua bật lại liên tục.",
                    "subs": ["Trong phòng trống toàn tường trơn với sàn gạch cứng,", "sóng âm phát ra không có gì cản lại nên cứ đập vào tường", "rồi bật qua bật lại liên tục."],
                }],
            },
            {
                "id": "sh05_echo_overlap_ecu",
                "clauses": [{
                    "text": "Các đợt âm phản xạ ấy chồng lên nhau trong phòng kín khiến chỉ một câu nói bình thường nghe cũng vang ầm ĩ.",
                    "subs": ["Các đợt âm phản xạ ấy chồng lên nhau trong phòng kín", "khiến chỉ một câu nói bình thường nghe cũng vang ầm ĩ."],
                }],
            },
        ],
    },
    {
        "id": "seg3_bien_doi",
        "style": "Kể hào hứng ấm áp",
        "scenes": [
            {
                "id": "sh06_rug_curtain_setup",
                "clauses": [{
                    "text": "Cả ba bắt đầu trải tấm thảm dày xuống sàn, treo rèm vải lên cửa sổ rồi đặt chiếc ghế nệm êm ái vào sát tường.",
                    "subs": ["Cả ba bắt đầu trải tấm thảm dày xuống sàn,", "treo rèm vải lên cửa sổ rồi đặt chiếc ghế nệm êm ái", "vào sát tường."],
                }],
            },
            {
                "id": "sh07_soft_absorb_ecu",
                "clauses": [{
                    "text": "Những món đồ mềm xốp như vải rèm, thảm và nệm giữ lại phần lớn năng lượng sóng âm, không cho nó nảy loạn xạ khắp phòng nữa.",
                    "subs": ["Những món đồ mềm xốp như vải rèm, thảm và nệm", "giữ lại phần lớn năng lượng sóng âm,", "không cho nó nảy loạn xạ khắp phòng nữa."],
                }],
            },
            {
                "id": "sh08_room_calm_ms",
                "clauses": [{
                    "text": "Chỉ vài phút sau, cả căn phòng đã trở nên ấm cúng và êm ru hẳn đi.",
                    "subs": ["Chỉ vài phút sau, cả căn phòng đã trở nên", "ấm cúng và êm ru hẳn đi."],
                }],
            },
        ],
    },
    {
        "id": "seg4_ket",
        "style": "Vui vẻ hóm hỉnh, nhẹ nhàng",
        "scenes": [
            {
                "id": "sh09_teu_test_alo_cu",
                "clauses": [{
                    "text": "Không tin lắm, Tếu hít hơi thật sâu rồi hét to: A-lô! Nhưng lần này tiếng rơi gọn trong phòng, chẳng còn chút vang nào.",
                    "subs": ["Không tin lắm, Tếu hít hơi thật sâu rồi hét to: A-lô!", "Nhưng lần này tiếng rơi gọn trong phòng,", "chẳng còn chút vang nào."],
                }],
            },
            {
                "id": "sh10_friends_laugh_end",
                "clauses": [{
                    "text": "Tếu tẽn tò gãi đầu, còn Tép với Kính chỉ biết phì cười nhìn ông bạn vừa hết hồn vì chính giọng mình!",
                    "subs": ["Tếu tẽn tò gãi đầu, còn Tép với Kính chỉ biết phì cười", "nhìn ông bạn vừa hết hồn vì chính giọng mình!"],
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
        ("pop.wav",     sc["sh01_alo_echo_hook"]["start"] + 0.35, 0.44),
        ("tick.wav",    sc["sh02_teu_looks_around"]["start"] + 0.70, 0.34),
        ("pop.wav",     sc["sh03_tep_kinh_enter"]["start"] + 0.60, 0.36),
        ("ding.wav",    sc["sh04_hard_walls_bounce"]["start"] + 1.20, 0.42),
        ("sparkle.wav", sc["sh05_echo_overlap_ecu"]["start"] + 0.90, 0.42),
        ("pop.wav",     sc["sh06_rug_curtain_setup"]["start"] + 0.90, 0.38),
        ("chime.wav",   sc["sh07_soft_absorb_ecu"]["start"] + 1.10, 0.42),
        ("sparkle.wav", sc["sh08_room_calm_ms"]["start"] + 0.60, 0.40),
        ("pop.wav",     sc["sh09_teu_test_alo_cu"]["start"] + 1.40, 0.42),
        ("chime.wav",   sc["sh10_friends_laugh_end"]["start"] + 0.70, 0.44),
    ]


THEME_CSS = """
    .empty-concrete-bg {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #94a3b8 0%, #cbd5e1 42%, #e2e8f0 68%, #94a3b8 69%, #64748b 100%);
    }
    .empty-tile-floor {
      position: absolute; left: -240px; top: 1260px; width: 1560px; height: 740px;
      background:
        repeating-linear-gradient(120deg, rgba(71,85,105,0.22) 0 110px, rgba(51,65,85,0.34) 110px 114px),
        linear-gradient(180deg, #cbd5e1 0%, #94a3b8 55%, #64748b 100%);
      border-top: 14px solid #475569;
    }
    .cozy-room-bg {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #fef3c7 0%, #fde68a 58%, #f59e0b 100%);
    }
    .cozy-wood-floor {
      position: absolute; left: -240px; top: 1260px; width: 1560px; height: 740px;
      background: linear-gradient(180deg, #d97706 0%, #b45309 55%, #78350f 100%);
      border-top: 14px solid #78350f;
    }
    .acoustic-dark-bg {
      position: absolute; inset: -160px;
      background: radial-gradient(circle at 50% 45%, #1e293b 0%, #0f172a 72%, #020617 100%);
    }
"""


def bg_html(sid, cam_cls, cfg):
    mode = cfg.get("bg_mode", "empty")
    if mode == "acoustic":
        return f"""    <div id="{sid}-far" class="layer"><div class="acoustic-dark-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    if mode == "cozy":
        return f"""    <div id="{sid}-far" class="layer"><div class="cozy-room-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="cozy-wood-floor"></div></div>"""
    return f"""    <div id="{sid}-far" class="layer"><div class="empty-concrete-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="empty-tile-floor"></div></div>"""


SCENE_CONFIGS = {
    "sh01_alo_echo_hook": {"bg_mode": "empty", "origin": "540px 1040px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh01_alo_echo_hook-mid", {{ scale: 1.0 }}, {{ scale: 1.06, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh02_teu_looks_around": {"bg_mode": "empty", "origin": "540px 1040px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh02_teu_looks_around-far", {{ x: 20 }}, {{ x: -20, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh03_tep_kinh_enter": {"bg_mode": "empty", "origin": "540px 1040px", "caption_top": "83%", "script": lambda d: """"""},
    "sh04_hard_walls_bounce": {"bg_mode": "acoustic", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh05_echo_overlap_ecu": {"bg_mode": "acoustic", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh05_echo_overlap_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.05, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh06_rug_curtain_setup": {"bg_mode": "cozy", "origin": "540px 1040px", "caption_top": "83%", "script": lambda d: """"""},
    "sh07_soft_absorb_ecu": {"bg_mode": "acoustic", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh08_room_calm_ms": {"bg_mode": "cozy", "origin": "540px 1040px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh08_room_calm_ms-mid", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh09_teu_test_alo_cu": {"bg_mode": "cozy", "origin": "540px 940px", "caption_top": "83%", "script": lambda d: """"""},
    "sh10_friends_laugh_end": {"bg_mode": "cozy", "origin": "540px 1040px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh10_friends_laugh_end-mid", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
}

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "record":
        record_episode_takes(EP_DIR, SEGMENTS)
    elif cmd == "audio":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="warm", target_total=46.0
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#cbd5e1", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
    else:
        print("Usage: python ep21_spec.py [record|audio|hf]")
