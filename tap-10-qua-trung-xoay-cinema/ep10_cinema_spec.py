import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-10-qua-trung-xoay-cinema"
TITLE = "Hội Người Que — Tập 10 (Cinema 2.5D): Xoay 1 vòng biết trứng sống hay chín?"

# 15 macro-tabletop cinematic shots sliced cleanly across the 4 original expressive Sulafat takes.
# Zero floating white rounded cards; egg inertia X-ray happens literally inside the egg shells!
SEGMENTS = [
    {
        "id": "seg1_ngacnhien",
        "style": "Kể ngạc nhiên tò mò, lên giọng ở câu hỏi",
        "scenes": [
            {
                "id": "sh01_macro_two_eggs",
                "clauses": [
                    {
                        "text": "Hai quả trứng giống hệt nhau, không cần đập vỏ,",
                        "subs": ["Hai quả trứng giống hệt nhau,", "không cần đập vỏ,"],
                    },
                ],
            },
            {
                "id": "sh02_spin_hook_ots",
                "clauses": [
                    {
                        "text": "sao chỉ xoay một vòng đã biết ngay quả nào sống, quả nào chín?",
                        "subs": ["sao chỉ xoay một vòng đã biết ngay", "quả nào sống, quả nào chín?"],
                    },
                ],
            },
            {
                "id": "sh03_kitchen_mixup_ws",
                "clauses": [
                    {
                        "text": "Tếu lỡ trộn lẫn trứng sống với trứng luộc trên bàn,",
                        "subs": ["Tếu lỡ trộn lẫn trứng sống", "với trứng luộc trên bàn,"],
                    },
                    {
                        "text": "đứng bối rối sợ đập nhầm thì toang cả bàn ăn sáng!",
                        "subs": ["đứng bối rối sợ đập nhầm", "thì toang cả bàn ăn sáng!"],
                    },
                ],
            },
        ],
    },
    {
        "id": "seg2_tomo",
        "style": "Kể hồi hộp bất ngờ, nhấn rõ sự đối lập",
        "scenes": [
            {
                "id": "sh04_cosau_spins_ms",
                "clauses": [
                    {
                        "text": "Cô Sáu xoay tròn cả hai quả trứng ngay trên mặt bàn,",
                        "subs": ["Cô Sáu xoay tròn cả hai quả trứng", "ngay trên mặt bàn,"],
                    },
                ],
            },
            {
                "id": "sh05_finger_stop_ecu",
                "clauses": [
                    {
                        "text": "chạm nhẹ giữ đúng một giây rồi nhấc tay ra ngay.",
                        "subs": ["chạm nhẹ giữ đúng một giây", "rồi nhấc tay ra ngay."],
                    },
                ],
            },
            {
                "id": "sh06_left_dead_still",
                "clauses": [
                    {
                        "text": "Quả bên trái đứng im phăng phắc, còn quả bên phải",
                        "subs": ["Quả bên trái đứng im phăng phắc,", "còn quả bên phải"],
                    },
                ],
            },
            {
                "id": "sh07_right_wobble_spin",
                "clauses": [
                    {
                        "text": "vừa buông tay lại tự động lắc lư quay tiếp!",
                        "subs": ["vừa buông tay lại tự động", "lắc lư quay tiếp!"],
                    },
                ],
            },
        ],
    },
    {
        "id": "seg3_giaithich",
        "style": "Giải thích vật lý chắc chắn, dễ hiểu, rõ nhịp",
        "scenes": [
            {
                "id": "sh08_inertia_macro",
                "clauses": [
                    {
                        "text": "Bí mật nằm ở quán tính bên trong vỏ trứng!",
                        "subs": ["Bí mật nằm ở quán tính", "bên trong vỏ trứng!"],
                    },
                ],
            },
            {
                "id": "sh09_xray_boiled",
                "clauses": [
                    {
                        "text": "Trứng chín đông thành khối đặc, chạm tay là dừng hẳn ngay.",
                        "subs": ["Trứng chín đông thành khối đặc,", "chạm tay là dừng hẳn ngay."],
                    },
                ],
            },
            {
                "id": "sh10_xray_raw_liquid",
                "clauses": [
                    {
                        "text": "Còn trứng sống bên trong vẫn là chất lỏng trơn trượt:",
                        "subs": ["Còn trứng sống bên trong", "vẫn là chất lỏng trơn trượt:"],
                    },
                ],
            },
            {
                "id": "sh11_xray_raw_drag",
                "clauses": [
                    {
                        "text": "vỏ dừng nhưng lõi lỏng vẫn quay, kéo cả vỏ xoay tiếp!",
                        "subs": ["vỏ dừng nhưng lõi lỏng vẫn quay,", "kéo cả vỏ xoay tiếp!"],
                    },
                ],
            },
        ],
    },
    {
        "id": "seg4_meoket",
        "style": "Kể vui ấm áp, chậm rãi thân thiện ở câu kết",
        "scenes": [
            {
                "id": "sh12_3step_demo_bar",
                "clauses": [
                    {
                        "text": "Nhớ mẹo ba giây: xoay nhẹ, chạm một tích tắc rồi nhấc tay!",
                        "subs": ["Nhớ mẹo ba giây: xoay nhẹ,", "chạm một tích tắc rồi nhấc tay!"],
                    },
                ],
            },
            {
                "id": "sh13_verdict_pair",
                "clauses": [
                    {
                        "text": "Đứng im là trứng chín, tự quay tiếp là trứng sống!",
                        "subs": ["Đứng im là trứng chín,", "tự quay tiếp là trứng sống!"],
                    },
                ],
            },
            {
                "id": "sh14_teu_cheer_breakfast",
                "clauses": [
                    {
                        "text": "Tếu mừng rỡ khen nức nở, hết sợ đập nhầm nữa rồi.",
                        "subs": ["Tếu mừng rỡ khen nức nở,", "hết sợ đập nhầm nữa rồi."],
                    },
                ],
            },
            {
                "id": "sh15_cosau_warm_q",
                "clauses": [
                    {
                        "text": "Bạn từng đập nhầm quả trứng sống nào trong bếp chưa?",
                        "subs": ["Bạn từng đập nhầm quả trứng sống", "nào trong bếp chưa?"],
                    },
                ],
            },
        ],
    },
]

for _seg in SEGMENTS:
    for _sc in _seg["scenes"]:
        for _cl in _sc["clauses"]:
            assert " ".join(_cl["subs"]) == _cl["text"], f"Mismatch in {_sc['id']}: {_cl}"

EXPLICIT_SPLITS = {
    "seg1_ngacnhien": [2.799, 6.735],
    "seg2_tomo":      [2.823, 6.327, 9.630],
    "seg3_giaithich": [2.840, 6.481, 9.757],
    "seg4_meoket":    [4.531, 8.553, 12.381],
}


def sfx_plan(sc):
    return [
        ("pop.wav",     sc["sh01_macro_two_eggs"]["start"] + 0.35, 0.42),
        ("whoosh.wav",  sc["sh02_spin_hook_ots"]["start"] + 0.45, 0.44),
        ("pop.wav",     sc["sh02_spin_hook_ots"]["start"] + 1.85, 0.40),
        ("buzz.wav",    sc["sh03_kitchen_mixup_ws"]["start"] + 2.35, 0.42),
        ("whoosh.wav",  sc["sh04_cosau_spins_ms"]["start"] + 0.55, 0.46),
        ("tick.wav",    sc["sh05_finger_stop_ecu"]["start"] + 0.85, 0.52),
        ("ding.wav",    sc["sh06_left_dead_still"]["start"] + 0.55, 0.46),
        ("whoosh.wav",  sc["sh07_right_wobble_spin"]["start"] + 0.45, 0.46),
        ("chime.wav",   sc["sh08_inertia_macro"]["start"] + 0.30, 0.46),
        ("tick.wav",    sc["sh09_xray_boiled"]["start"] + 1.15, 0.44),
        ("chime.wav",   sc["sh10_xray_raw_liquid"]["start"] + 0.35, 0.46),
        ("whoosh.wav",  sc["sh11_xray_raw_drag"]["start"] + 0.90, 0.44),
        ("tick.wav",    sc["sh12_3step_demo_bar"]["start"] + 0.60, 0.38),
        ("tick.wav",    sc["sh12_3step_demo_bar"]["start"] + 1.85, 0.38),
        ("sparkle.wav", sc["sh13_verdict_pair"]["start"] + 0.70, 0.46),
        ("sparkle.wav", sc["sh14_teu_cheer_breakfast"]["start"] + 0.55, 0.46),
        ("sparkle.wav", sc["sh15_cosau_warm_q"]["start"] + 0.60, 0.48),
    ]


THEME_CSS = """
    .wall-morning-kitchen {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #fff6e5 0%, #ffebd0 54%, #f5d8b0 100%);
    }
    .tile-backsplash {
      position: absolute; left: -160px; top: 820px; width: 1400px; height: 420px;
      background:
        repeating-linear-gradient(0deg, #d7eee8 0 64px, #b4d8cf 64px 68px),
        repeating-linear-gradient(90deg, transparent 0 116px, #b4d8cf 116px 120px);
      background-blend-mode: multiply;
      border-top: 8px solid #96bfb5;
    }
    .xray-bg {
      position: absolute; inset: -160px;
      background: radial-gradient(circle at 50% 45%, #3f3124 0%, #271d15 58%, #16100b 100%);
    }
    .kitchen-window {
      position: absolute; right: 54px; top: 240px; width: 290px; height: 440px;
      background: linear-gradient(180deg, #a8e2ff 0%, #fef9c3 100%);
      border: 14px solid #fffdf7; border-radius: 18px;
      box-shadow: 0 14px 28px rgba(120,74,25,0.16);
      overflow: hidden;
    }
    .kw-curtain {
      position: absolute; left: 0; top: 0; width: 100%; height: 74px;
      background: repeating-linear-gradient(90deg, #f59e0b 0 32px, #fff7ed 32px 64px);
      border-bottom: 5px solid #b45309;
    }
    .kw-mull-v { position: absolute; left: 50%; top: 74px; bottom: 0; width: 10px; background: #fffdf7; transform: translateX(-50%); }
    .kw-mull-h { position: absolute; top: 58%; left: 0; width: 100%; height: 10px; background: #fffdf7; }
    .copper-rack {
      position: absolute; left: 66px; top: 320px; width: 420px; height: 14px;
      background: #7c4d2e; border-radius: 8px; border: 4px solid #3f2412;
    }
    .copper-pan {
      position: absolute; top: 10px; width: 112px; height: 112px; border-radius: 50%;
      background: radial-gradient(circle at 38% 35%, #fb923c 0%, #c2410c 72%, #7c2d12 100%);
      border: 6px solid #431407;
    }
    .copper-handle {
      position: absolute; left: 50%; top: -54px; width: 12px; height: 56px;
      background: #431407; transform: translateX(-50%);
    }
    .kitchen-floor {
      position: absolute; left: -240px; top: 1240px; width: 1560px; height: 840px;
      background: linear-gradient(180deg, #e7d1b5 0%, #d2b48e 55%, #b8966f 100%);
      border-top: 10px solid #96724c;
    }
    .table-macro-surface {
      position: absolute; left: -220px; top: 1140px; width: 1520px; height: 940px;
      background: linear-gradient(180deg, #c68b59 0%, #a56c3c 38%, #7f4f24 100%);
      border-top: 14px solid #582f0e;
      box-shadow: inset 0 22px 44px rgba(255,232,190,0.34);
    }
    .table-macro-grain {
      position: absolute; left: 0; width: 100%; height: 6px;
      background: rgba(88,47,14,0.18);
    }
    .fg-cup-blur {
      position: absolute; left: -80px; bottom: -90px; width: 280px; height: 320px;
      background: linear-gradient(135deg, #f8fafc 0%, #cbd5e1 100%);
      border: 8px solid #64748b; border-radius: 28px 28px 80px 80px;
      opacity: 0.85;
    }
    .fg-napkin {
      position: absolute; right: -90px; bottom: -60px; width: 320px; height: 220px;
      background: repeating-linear-gradient(45deg, #fef08a 0 24px, #fde047 24px 48px);
      border: 6px solid #ca8a04; transform: rotate(-14deg);
      opacity: 0.78;
    }
    .sun-beam-morning {
      position: absolute; inset: -160px;
      background: linear-gradient(138deg, rgba(255,248,210,0.0) 15%, rgba(255,243,176,0.38) 46%, rgba(255,230,140,0.14) 76%, rgba(255,255,255,0) 95%);
    }
    .sky-question {
      padding: 12px 30px; border-radius: 999px;
      background: rgba(255, 250, 232, 0.96); color: #1c1917;
      border: 5px solid #1c1917; font-size: 32px; font-weight: 800;
      box-shadow: 0 8px 0 rgba(28,25,23,0.85);
    }
"""


def bg_html(sid, cam_cls, cfg):
    mode = cfg.get("bg_mode", "macro_table")
    if mode == "xray":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="xray-bg"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    if mode == "kitchen_ws":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-morning-kitchen"></div>
      <div class="tile-backsplash"></div>
      <div class="copper-rack">
        <div class="copper-pan" style="left:45px;"><div class="copper-handle"></div></div>
        <div class="copper-pan" style="left:210px; width:96px; height:96px;"><div class="copper-handle"></div></div>
      </div>
      <div class="kitchen-window"><div class="kw-curtain"></div><div class="kw-mull-v"></div><div class="kw-mull-h"></div></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}">
      <div class="kitchen-floor"></div>
    </div>"""
    # macro_table (low eye-level right at walnut dining surface!)
    return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-morning-kitchen"></div>
      <div class="tile-backsplash" style="top:720px;"></div>
      <div class="kitchen-window" style="right:42px; top:160px; width:340px; height:520px; filter:brightness(1.03);"><div class="kw-curtain"></div><div class="kw-mull-v"></div><div class="kw-mull-h"></div></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}">
      <div class="table-macro-surface">
        <div class="table-macro-grain" style="top:120px;"></div>
        <div class="table-macro-grain" style="top:290px;"></div>
        <div class="table-macro-grain" style="top:490px;"></div>
      </div>
    </div>"""


SCENE_CONFIGS = {
    "sh01_macro_two_eggs": {
        "bg_mode": "macro_table",
        "origin": "540px 1080px",
        "caption_top": "82%",
        "fg_html": '    <div id="sh01-cup" class="fg-cup-blur"></div>',
        "light_html": '    <div class="sun-beam-morning"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh01_macro_two_eggs-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#sh01_macro_two_eggs-floor", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#sh01-cup", {{ x: 0 }}, {{ x: -45, duration: {d:.3f}, ease: "power1.inOut" }}, 0);""",
    },
    "sh02_spin_hook_ots": {
        "bg_mode": "macro_table",
        "origin": "540px 1060px",
        "caption_top": "82%",
        "fg_html": '    <div id="sh02-nap" class="fg-napkin"></div>',
        "light_html": '    <div class="sun-beam-morning"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh02_spin_hook_ots-mid", {{ scale: 1.06 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh02-nap", {{ x: 40 }}, {{ x: -25, duration: {d:.3f}, ease: "power2.out" }}, 0);""",
    },
    "sh03_kitchen_mixup_ws": {
        "bg_mode": "kitchen_ws",
        "origin": "540px 1040px",
        "caption_top": "82%",
        "light_html": '    <div class="sun-beam-morning"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh03_kitchen_mixup_ws-far", {{ x: 24 }}, {{ x: -24, duration: {d:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#sh03_kitchen_mixup_ws-floor", {{ x: 42 }}, {{ x: -42, duration: {d:.3f}, ease: "power1.inOut" }}, 0);""",
    },
    "sh04_cosau_spins_ms": {
        "bg_mode": "kitchen_ws",
        "origin": "540px 1020px",
        "caption_top": "82%",
        "light_html": '    <div class="sun-beam-morning"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh04_cosau_spins_ms-mid", {{ scale: 1.0 }}, {{ scale: 1.09, duration: {d:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#sh04_cosau_spins_ms-floor", {{ scale: 1.0 }}, {{ scale: 1.09, duration: {d:.3f}, ease: "power1.inOut" }}, 0);""",
    },
    "sh05_finger_stop_ecu": {
        "bg_mode": "macro_table",
        "origin": "540px 1050px",
        "caption_top": "82%",
        "light_html": '    <div class="sun-beam-morning"></div>',
        "script": lambda d: """""",
    },
    "sh06_left_dead_still": {
        "bg_mode": "macro_table",
        "origin": "540px 1080px",
        "caption_top": "82%",
        "light_html": '    <div class="sun-beam-morning"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh06_left_dead_still-mid", {{ x: 35 }}, {{ x: -35, duration: {d:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#sh06_left_dead_still-floor", {{ x: 35 }}, {{ x: -35, duration: {d:.3f}, ease: "power1.inOut" }}, 0);""",
    },
    "sh07_right_wobble_spin": {
        "bg_mode": "macro_table",
        "origin": "540px 1050px",
        "caption_top": "82%",
        "light_html": '    <div class="sun-beam-morning"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh07_right_wobble_spin-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power2.out" }}, 0);""",
    },
    "sh08_inertia_macro": {
        "bg_mode": "macro_table",
        "origin": "540px 1040px",
        "caption_top": "82%",
        "script": lambda d: f"""
    tl.fromTo("#sh08_inertia_macro-mid", {{ scale: 1.0 }}, {{ scale: 1.24, duration: {d:.3f}, ease: "power2.in" }}, 0);
    tl.fromTo("#sh08_inertia_macro-floor", {{ scale: 1.0 }}, {{ scale: 1.24, duration: {d:.3f}, ease: "power2.in" }}, 0);""",
    },
    "sh09_xray_boiled": {
        "bg_mode": "xray",
        "origin": "540px 960px",
        "caption_top": "82%",
        "script": lambda d: f"""
    tl.fromTo("#sh09_xray_boiled-mid", {{ scale: 0.96 }}, {{ scale: 1.03, duration: {d:.3f}, ease: "power1.out" }}, 0);""",
    },
    "sh10_xray_raw_liquid": {
        "bg_mode": "xray",
        "origin": "540px 960px",
        "caption_top": "82%",
        "script": lambda d: f"""
    tl.fromTo("#sh10_xray_raw_liquid-mid", {{ scale: 0.98 }}, {{ scale: 1.05, duration: {d:.3f}, ease: "power1.out" }}, 0);""",
    },
    "sh11_xray_raw_drag": {
        "bg_mode": "xray",
        "origin": "540px 960px",
        "caption_top": "82%",
        "script": lambda d: f"""
    tl.fromTo("#sh11_xray_raw_drag-mid", {{ scale: 1.0 }}, {{ scale: 1.06, duration: {d:.3f}, ease: "power1.inOut" }}, 0);""",
    },
    "sh12_3step_demo_bar": {
        "bg_mode": "macro_table",
        "origin": "540px 1040px",
        "caption_top": "82%",
        "light_html": '    <div class="sun-beam-morning"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh12_3step_demo_bar-mid", {{ scale: 1.0 }}, {{ scale: 1.05, duration: {d:.3f}, ease: "power1.inOut" }}, 0);""",
    },
    "sh13_verdict_pair": {
        "bg_mode": "macro_table",
        "origin": "540px 1040px",
        "caption_top": "82%",
        "light_html": '    <div class="sun-beam-morning"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh13_verdict_pair-mid", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);""",
    },
    "sh14_teu_cheer_breakfast": {
        "bg_mode": "kitchen_ws",
        "origin": "540px 1020px",
        "caption_top": "82%",
        "light_html": '    <div class="sun-beam-morning"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh14_teu_cheer_breakfast-mid", {{ scale: 1.06 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);""",
    },
    "sh15_cosau_warm_q": {
        "bg_mode": "kitchen_ws",
        "origin": "540px 1000px",
        "caption_top": "82%",
        "overlay_html": '    <div class="badge-wrap" style="top:210px;"><div id="sh15-q" class="sky-question" style="opacity:0;">BẠN TỪNG ĐẬP NHẦM CHƯA?</div></div>',
        "light_html": '    <div class="sun-beam-morning"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh15_cosau_warm_q-mid", {{ scale: 1.06 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh15-q", {{ opacity: 0, y: 18, scale: 0.85 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(1.8)" }}, 0.30);""",
    },
}


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "audio":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="bright", target_total=51.5, explicit_splits=EXPLICIT_SPLITS
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#ffebd0", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
