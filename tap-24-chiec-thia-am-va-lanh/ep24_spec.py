import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-24-chiec-thia-am-va-lanh"
TITLE = "Hội Người Que — Tập 24: Hai chiếc thìa cùng phòng, sao thìa inox lạnh buốt?"

SEGMENTS = [
    {
        "id": "seg1_hook",
        "style": "Kể sinh động, ngạc nhiên nhẹ buổi sáng",
        "scenes": [
            {
                "id": "sh01_cold_spoon_yelp_hook",
                "clauses": [{
                    "text": "Sáng mùa đông se lạnh, Tép vừa cầm chiếc thìa inox lên đã giật bắn mình kêu lạnh buốt, rồi vội đặt xuống. Thế mà chiếc thìa gỗ nằm ngay bên cạnh, cậu cầm lên lại thấy êm ru ấm áp.",
                    "subs": [
                        "Sáng mùa đông se lạnh, Tép vừa cầm chiếc thìa inox lên",
                        "đã giật bắn mình kêu lạnh buốt, rồi vội đặt xuống.",
                        "Thế mà chiếc thìa gỗ nằm ngay bên cạnh,",
                        "cậu cầm lên lại thấy êm ru ấm áp.",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg2_kiemtra",
        "style": "Tò mò, lên giọng chỗ bất ngờ",
        "scenes": [
            {
                "id": "sh02_touch_compare_cu",
                "clauses": [{
                    "text": "Không tin lắm, Tép chạm thử từng ngón tay lên mặt inox bóng loáng rồi lướt sang thân thìa gỗ.",
                    "subs": [
                        "Không tin lắm, Tép chạm thử từng ngón tay",
                        "lên mặt inox bóng loáng rồi lướt sang thân thìa gỗ.",
                    ],
                }],
            },
            {
                "id": "sh03_thermometer_proof_ms",
                "clauses": [{
                    "text": "Cô Sáu mỉm cười đưa nhiệt kế chạm lần lượt vào cả hai: lạ thật, cả inox lẫn gỗ đều hiện đúng hai mươi hai độ!",
                    "subs": [
                        "Cô Sáu mỉm cười đưa nhiệt kế chạm lần lượt vào cả hai:",
                        "lạ thật, cả inox lẫn gỗ",
                        "đều hiện đúng hai mươi hai độ!",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg3_giaima",
        "style": "Rõ ràng, tự nhiên, dễ hiểu",
        "scenes": [
            {
                "id": "sh04_heat_flow_metal_ecu",
                "clauses": [{
                    "text": "Bí mật nằm ở tốc độ dẫn nhiệt. Tay mình ấm khoảng ba mươi bảy độ; khi chạm vào inox, kim loại rút nhiệt từ đầu ngón tay cực nhanh nên da mất ấm tức thì và báo lạnh buốt.",
                    "subs": [
                        "Bí mật nằm ở tốc độ dẫn nhiệt.",
                        "Tay mình ấm khoảng ba mươi bảy độ; khi chạm vào inox,",
                        "kim loại rút nhiệt từ đầu ngón tay cực nhanh",
                        "nên da mất ấm tức thì và báo lạnh buốt.",
                    ],
                }],
            },
            {
                "id": "sh05_heat_flow_wood_ecu",
                "clauses": [{
                    "text": "Còn gỗ dẫn nhiệt rất chậm, nên nhiệt ở đầu ngón tay gần như được giữ nguyên tại chỗ, khiến ta tưởng thìa gỗ ấm hơn.",
                    "subs": [
                        "Còn gỗ dẫn nhiệt rất chậm,",
                        "nên nhiệt ở đầu ngón tay gần như được giữ nguyên tại chỗ,",
                        "khiến ta tưởng thìa gỗ ấm hơn.",
                    ],
                }],
            },
            {
                "id": "sh06_same_temp_condition_ms",
                "clauses": [{
                    "text": "Tất nhiên, điều này đúng khi cả hai chiếc thìa đều ở nhiệt độ phòng mát hơn bàn tay.",
                    "subs": [
                        "Tất nhiên, điều này đúng khi cả hai chiếc thìa",
                        "đều ở nhiệt độ phòng mát hơn bàn tay.",
                    ],
                }],
            },
        ],
    },
    {
        "id": "seg4_ket",
        "style": "Vui vẻ ấm áp cuối câu",
        "scenes": [
            {
                "id": "sh07_porridge_stir_end",
                "clauses": [{
                    "text": "Hiểu rồi, Tép vui vẻ chọn thìa gỗ khuấy bát cháo nóng, còn Cô Sáu bật cười lắc đầu nhẹ.",
                    "subs": [
                        "Hiểu rồi, Tép vui vẻ chọn thìa gỗ",
                        "khuấy bát cháo nóng,",
                        "còn Cô Sáu bật cười lắc đầu nhẹ.",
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
        ("buzz.wav",    sc["sh01_cold_spoon_yelp_hook"]["start"] + 1.35, 0.36),
        ("pop.wav",     sc["sh01_cold_spoon_yelp_hook"]["start"] + 5.20, 0.32),
        ("tick.wav",    sc["sh02_touch_compare_cu"]["start"] + 1.15, 0.38),
        ("ding.wav",    sc["sh03_thermometer_proof_ms"]["start"] + 4.10, 0.44),
        ("sparkle.wav", sc["sh04_heat_flow_metal_ecu"]["start"] + 1.00, 0.40),
        ("pop.wav",     sc["sh05_heat_flow_wood_ecu"]["start"] + 1.10, 0.38),
        ("chime.wav",   sc["sh06_same_temp_condition_ms"]["start"] + 0.80, 0.38),
        ("sparkle.wav", sc["sh07_porridge_stir_end"]["start"] + 1.25, 0.42),
    ]


THEME_CSS = """
    .kitchen-bg {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #dbeafe 0%, #eff6ff 42%, #fef3c7 100%);
    }
    .kitchen-win {
      position: absolute; left: 54px; top: 220px; width: 320px; height: 470px;
      background: linear-gradient(180deg, #93c5fd 0%, #e0f2fe 100%);
      border: 14px solid #78350f; border-radius: 16px; opacity: 0.72;
    }
    .kitchen-tile {
      position: absolute; left: -240px; top: 760px; width: 1560px; height: 520px;
      background: repeating-linear-gradient(90deg, rgba(148,163,184,0.16) 0 92px, rgba(148,163,184,0.3) 92px 96px);
    }
    .kitchen-floor {
      position: absolute; left: -240px; top: 1240px; width: 1560px; height: 780px;
      background: linear-gradient(180deg, #d97706 0%, #92400e 100%);
      border-top: 16px solid #78350f;
    }
    .sci-bg {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #0f172a 0%, #1e293b 100%);
    }
"""


def bg_html(sid, cam_cls, cfg):
    if cfg.get("sci"):
        return f'    <div id="{sid}-far" class="layer"><div class="sci-bg"></div></div>'
    return f"""    <div id="{sid}-far" class="layer">
      <div class="kitchen-bg"></div>
      <div class="kitchen-win"></div>
      <div class="kitchen-tile"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="kitchen-floor"></div></div>"""


SCENE_CONFIGS = {
    "sh01_cold_spoon_yelp_hook": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh01_cold_spoon_yelp_hook-far", {{ x: -12 }}, {{ x: 12, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh02_touch_compare_cu": {"origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh03_thermometer_proof_ms": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh03_thermometer_proof_ms-far", {{ x: 16 }}, {{ x: -16, duration: {d:.3f}, ease: "none" }}, 0);'},
    "sh04_heat_flow_metal_ecu": {"sci": True, "origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh05_heat_flow_wood_ecu": {"sci": True, "origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh06_same_temp_condition_ms": {"sci": True, "origin": "540px 920px", "caption_top": "84%", "script": lambda d: ""},
    "sh07_porridge_stir_end": {"origin": "540px 980px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh07_porridge_stir_end-mid", {{ scale: 1.03 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
}

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "record":
        record_episode_takes(EP_DIR, SEGMENTS)
    elif cmd == "audio":
        build_episode_audio_and_timings(EP_DIR, EP_SLUG, SEGMENTS, sfx_plan, bgm_mode="warm", target_total=48.0)
    elif cmd == "hf":
        build_hyperframes_project(EP_DIR, TITLE, "#dbeafe", THEME_CSS, bg_html, SCENE_CONFIGS, stage_mode="full", hide_text=hide_text)
    else:
        print("Usage: python ep24_spec.py [record|audio|hf]")
