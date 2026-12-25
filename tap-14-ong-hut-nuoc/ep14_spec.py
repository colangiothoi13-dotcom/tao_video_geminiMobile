import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-14-ong-hut-nuoc"
TITLE = "Hội Người Que — Tập 14: Ly nước mía đầy ắp và lỗ kim trên ống hút"

SEGMENTS = [
    {
        "id": "seg1_morao",
        "style": "Kể hài hước tự nhiên giữa trưa nắng",
        "scenes": [
            {
                "id": "sh01_suck_fail_hook",
                "clauses": [{
                    "text": "Rột... rột... Ly nước mía đầy ắp trước mặt, Tếu phồng má hút đỏ cả tai mà nước vẫn nằm im dưới đáy!",
                    "subs": ["Rột... rột... Ly nước mía đầy ắp trước mặt,", "Tếu phồng má hút đỏ cả tai", "mà nước vẫn nằm im dưới đáy!"],
                }],
            },
            {
                "id": "sh02_cosau_spots_hole",
                "clauses": [{
                    "text": "Cô Sáu đứng sau xe nước mía liếc nhẹ một cái, rút ống hút lên soi ra nắng: ngay trên miệng ly có lỗ kim nhỏ xíu.",
                    "subs": ["Cô Sáu đứng sau xe nước mía liếc nhẹ một cái,", "rút ống hút lên soi ra nắng:", "ngay trên miệng ly có lỗ kim nhỏ xíu."],
                }],
            },
        ],
    },
    {
        "id": "seg2_thuthuc",
        "style": "Kể sinh động bất ngờ, nhịp gọn",
        "scenes": [
            {
                "id": "sh03_finger_plug_action",
                "clauses": [{
                    "text": "Chẳng nói lời nào, Cô Sáu đặt ngón tay bịt kín lỗ hở đó rồi ra hiệu cho Tếu hút lại.",
                    "subs": ["Chẳng nói lời nào, Cô Sáu đặt ngón tay bịt kín lỗ hở đó", "rồi ra hiệu cho Tếu hút lại."],
                }],
            },
            {
                "id": "sh04_juice_shoots_up",
                "clauses": [{
                    "text": "Vừa hút nhẹ một hơi, dòng nước mía lập tức vọt thẳng lên tận miệng!",
                    "subs": ["Vừa hút nhẹ một hơi,", "dòng nước mía lập tức vọt thẳng lên tận miệng!"],
                }],
            },
        ],
    },
    {
        "id": "seg3_giaima",
        "style": "Rõ ràng, tự nhiên",
        "scenes": [
            {
                "id": "sh05_air_push_ecu",
                "clauses": [{
                    "text": "Hóa ra miệng mình không hề kéo nước đi lên. Chính lớp không khí bên ngoài đang đè xuống mặt ly, đẩy nước chui vào trong ống.",
                    "subs": ["Hóa ra miệng mình không hề kéo nước đi lên.", "Chính lớp không khí bên ngoài đang đè xuống mặt ly,", "đẩy nước chui vào trong ống."],
                }],
            },
            {
                "id": "sh06_sealed_straw_rise",
                "clauses": [{
                    "text": "Khi ống hút kín, hút bớt khí bên trong đi thì áp suất trong ống thấp hơn bên ngoài, nước liền bị đẩy lên ngon lành.",
                    "subs": ["Khi ống hút kín, hút bớt khí bên trong đi", "thì áp suất trong ống thấp hơn bên ngoài,", "nước liền bị đẩy lên ngon lành."],
                }],
            },
            {
                "id": "sh07_hole_leak_drop",
                "clauses": [{
                    "text": "Còn hễ có lỗ thủng nằm trên mặt nước, không khí ngoài tràn ùa vào qua lỗ đó làm hai bên ngang áp suất, nên nước tụt thẳng về đáy ly.",
                    "subs": ["Còn hễ có lỗ thủng nằm trên mặt nước,", "không khí ngoài tràn ùa vào qua lỗ đó làm hai bên ngang áp suất,", "nên nước tụt thẳng về đáy ly."],
                }],
            },
        ],
    },
    {
        "id": "seg4_ket",
        "style": "Vui vẻ dí dỏm, thoải mái",
        "scenes": [
            {
                "id": "sh08_teu_big_sip",
                "clauses": [{
                    "text": "Đổi xong ống hút nguyên vẹn, Tếu làm một hơi dài cạn gần nửa ly, mắt nhắm tịt đầy khoan khoái.",
                    "subs": ["Đổi xong ống hút nguyên vẹn, Tếu làm một hơi dài", "cạn gần nửa ly, mắt nhắm tịt đầy khoan khoái."],
                }],
            },
            {
                "id": "sh09_cosau_smirk_end",
                "clauses": [{
                    "text": "Cô Sáu chống hông cười tủm tỉm: nắng thế này mà cứ hút không khí thì bao giờ mới đã khát!",
                    "subs": ["Cô Sáu chống hông cười tủm tỉm:", "nắng thế này mà cứ hút không khí thì bao giờ mới đã khát!"],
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
        ("buzz.wav",    sc["sh01_suck_fail_hook"]["start"] + 0.55, 0.42),
        ("ding.wav",    sc["sh02_cosau_spots_hole"]["start"] + 1.85, 0.46),
        ("pop.wav",     sc["sh03_finger_plug_action"]["start"] + 1.25, 0.40),
        ("sparkle.wav", sc["sh04_juice_shoots_up"]["start"] + 0.90, 0.48),
        ("chime.wav",   sc["sh05_air_push_ecu"]["start"] + 1.20, 0.42),
        ("sparkle.wav", sc["sh06_sealed_straw_rise"]["start"] + 1.30, 0.42),
        ("buzz.wav",    sc["sh07_hole_leak_drop"]["start"] + 1.60, 0.44),
        ("pop.wav",     sc["sh08_teu_big_sip"]["start"] + 0.80, 0.40),
        ("chime.wav",   sc["sh09_cosau_smirk_end"]["start"] + 0.70, 0.44),
    ]


THEME_CSS = """
    .summer-sky {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #38bdf8 0%, #bae6fd 46%, #fef9c3 100%);
    }
    .street-trees-bg {
      position: absolute; left: -240px; top: 820px; width: 1560px; height: 540px;
      background: repeating-linear-gradient(90deg, #86efac 0 190px, #4ade80 190px 360px);
      border-radius: 40% 40% 0 0; opacity: 0.62;
    }
    .sidewalk-angle {
      position: absolute; left: -240px; top: 1330px; width: 1560px; height: 740px;
      background:
        repeating-linear-gradient(115deg, rgba(180,145,105,0.22) 0 130px, rgba(145,110,75,0.32) 130px 134px),
        linear-gradient(180deg, #f3e1c6 0%, #dfc29c 55%, #c4a076 100%);
      border-top: 12px solid #8c6239;
    }
    .fg-umbrella {
      position: absolute; left: -140px; top: -60px; width: 640px; height: 290px;
      background: repeating-linear-gradient(110deg, #dc2626 0 76px, #fef2f2 76px 152px);
      border-bottom: 14px solid #7f1d1d; border-radius: 0 0 180px 40px;
      transform: rotate(-7deg);
      box-shadow: 0 14px 28px rgba(127,29,29,0.28);
    }
    .physics-cane-bg {
      position: absolute; inset: -160px;
      background: radial-gradient(circle at 50% 42%, #064e3b 0%, #022c22 72%, #020617 100%);
    }
"""


def bg_html(sid, cam_cls, cfg):
    if cfg.get("bg_mode") == "physics":
        return f"""    <div id="{sid}-far" class="layer"><div class="physics-cane-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    return f"""    <div id="{sid}-far" class="layer">
      <div class="summer-sky"></div>
      <div class="street-trees-bg"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="sidewalk-angle"></div></div>"""


UMB_FG = '    <div class="fg-umbrella"></div>'

SCENE_CONFIGS = {
    "sh01_suck_fail_hook": {"origin": "540px 1040px", "caption_top": "83%", "fg_html": UMB_FG, "script": lambda d: """"""},
    "sh02_cosau_spots_hole": {"origin": "540px 1000px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh02_cosau_spots_hole-mid", {{ scale: 1.0 }}, {{ scale: 1.06, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh03_finger_plug_action": {"bg_mode": "physics", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh04_juice_shoots_up": {"bg_mode": "physics", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh04_juice_shoots_up-mid", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh05_air_push_ecu": {"bg_mode": "physics", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh06_sealed_straw_rise": {"bg_mode": "physics", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh07_hole_leak_drop": {"bg_mode": "physics", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh08_teu_big_sip": {"origin": "540px 1000px", "caption_top": "83%", "fg_html": UMB_FG, "script": lambda d: """"""},
    "sh09_cosau_smirk_end": {"origin": "540px 1020px", "caption_top": "83%", "fg_html": UMB_FG, "script": lambda d: f'    tl.fromTo("#sh09_cosau_smirk_end-mid", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
}

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "record":
        record_episode_takes(EP_DIR, SEGMENTS)
    elif cmd == "audio":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="warm", target_total=44.0
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#bae6fd", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
    else:
        print("Usage: python ep14_spec.py [record|audio|hf]")
