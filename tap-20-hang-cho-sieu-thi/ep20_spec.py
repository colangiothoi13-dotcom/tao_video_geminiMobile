import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import record_episode_takes, build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-20-hang-cho-sieu-thi"
TITLE = "Hội Người Que — Tập 20: Sao hàng bên cạnh lúc nào cũng đi nhanh hơn?"

SEGMENTS = [
    {
        "id": "seg1_morao",
        "style": "Kể vội vã hài hước, sinh động",
        "scenes": [
            {
                "id": "sh01_beep_watch_hook",
                "clauses": [{
                    "text": "Bíp! Trận bóng sắp giao bóng tới nơi rồi mà hàng thanh toán số một của Tếu bỗng đứng im phăng phắc.",
                    "subs": ["Bíp! Trận bóng sắp giao bóng tới nơi rồi", "mà hàng thanh toán số một của Tếu", "bỗng đứng im phăng phắc."],
                }],
            },
            {
                "id": "sh02_lane2_moves_ots",
                "clauses": [{
                    "text": "Liếc sang hàng số hai, thấy khách vừa nhích lên hai bước, Tếu lập tức xách giỏ nhảy phắt sang. Còn Na đứng ngay sau Tếu thì cứ giữ nguyên chỗ cũ.",
                    "subs": ["Liếc sang hàng số hai, thấy khách vừa nhích lên,", "Tếu lập tức xách giỏ nhảy phắt sang.", "Còn Na đứng ngay sau Tếu thì cứ giữ nguyên chỗ cũ."],
                }],
            },
        ],
    },
    {
        "id": "seg2_nhayhang",
        "style": "Kể dồn dập hài hước",
        "scenes": [
            {
                "id": "sh03_lane2_stuck_ms",
                "clauses": [{
                    "text": "Tếu vừa đứng yên ở hàng hai thì hàng một bỗng chạy vèo vèo, còn bác đứng trước Tếu lại lôi ra cả xấp phiếu giảm giá tìm mãi chưa xong!",
                    "subs": ["Tếu vừa đứng yên ở hàng hai thì hàng một chạy vèo vèo,", "còn bác đứng trước Tếu lại lôi ra cả xấp phiếu giảm giá", "tìm mãi chưa xong!"],
                }],
            },
            {
                "id": "sh04_lane3_switch_ms",
                "clauses": [{
                    "text": "Sốt ruột quá, Tếu lại lách sang hàng số ba. Vừa tới nơi thì cuộn giấy in hóa đơn ở quầy ba hết sạch, nhân viên phải thay cuộn mới!",
                    "subs": ["Sốt ruột quá, Tếu lại lách sang hàng số ba.", "Vừa tới nơi thì cuộn giấy in hóa đơn ở quầy ba hết sạch,", "nhân viên phải thay cuộn mới!"],
                }],
            },
            {
                "id": "sh05_teu_sweat_cu",
                "clauses": [{
                    "text": "Tếu vò đầu bứt tai: lẽ nào cả cái siêu thị này đang rủ nhau trêu mình?",
                    "subs": ["Tếu vò đầu bứt tai:", "lẽ nào cả cái siêu thị này đang rủ nhau trêu mình?"],
                }],
            },
        ],
    },
    {
        "id": "seg3_giaima",
        "style": "Giải thích tự nhiên, rõ ràng",
        "scenes": [
            {
                "id": "sh06_three_lanes_prob",
                "clauses": [{
                    "text": "Thật ra chẳng ai trêu Tếu cả. Khi ba hàng dài ngang nhau và tốc độ ngẫu nhiên như nhau, khả năng hàng bạn đứng nhanh nhất chỉ có một phần ba thôi.",
                    "subs": ["Thật ra chẳng ai trêu Tếu cả. Khi ba hàng dài ngang nhau", "và tốc độ ngẫu nhiên như nhau, khả năng hàng bạn đứng", "nhanh nhất chỉ có một phần ba thôi."],
                }],
            },
            {
                "id": "sh07_two_thirds_faster",
                "clauses": [{
                    "text": "Nghĩa là tới hai phần ba thời gian, kiểu gì cũng có ít nhất một hàng bên cạnh nhích nhanh hơn hàng mình đang đứng!",
                    "subs": ["Nghĩa là tới hai phần ba thời gian,", "kiểu gì cũng có ít nhất một hàng bên cạnh", "nhích nhanh hơn hàng mình đang đứng!"],
                }],
            },
            {
                "id": "sh08_brain_bias_cu",
                "clauses": [{
                    "text": "Chưa hết, lúc hàng mình chạy êm thì ta mải xếp đồ lên băng chuyền nên quên mất. Chỉ lúc đứng chờ sốt ruột, mắt ta mới dán chặt sang hàng bên cạnh.",
                    "subs": ["Chưa hết, lúc hàng mình chạy êm thì ta mải xếp đồ", "nên quên mất. Chỉ lúc đứng chờ sốt ruột,", "mắt ta mới dán chặt sang hàng bên cạnh."],
                }],
            },
            {
                "id": "sh09_switch_cost_top",
                "clauses": [{
                    "text": "Mỗi lần nhảy hàng, Tếu lại tự đẩy mình về tận đuôi hàng mới, bỏ phí luôn quãng thời gian đã chờ ở hàng cũ.",
                    "subs": ["Mỗi lần nhảy hàng, Tếu lại tự đẩy mình về tận đuôi hàng mới,", "bỏ phí luôn quãng thời gian đã chờ ở hàng cũ."],
                }],
            },
        ],
    },
    {
        "id": "seg4_ket",
        "style": "Vui vẻ hóm hỉnh, nhẹ nhàng",
        "scenes": [
            {
                "id": "sh10_na_pays_ms",
                "clauses": [{
                    "text": "Trong lúc đó, hàng số một của Na cứ túc tắc nhích từng bước một rồi tới lượt thanh toán ngon lành.",
                    "subs": ["Trong lúc đó, hàng số một của Na cứ túc tắc nhích", "từng bước một rồi tới lượt thanh toán ngon lành."],
                }],
            },
            {
                "id": "sh11_teu_giant_cart_ms",
                "clauses": [{
                    "text": "Tếu vẫn chưa bỏ cuộc, nhảy tiếp lần ba, và đứng gọn sau một chiếc xe hàng chất cao như núi!",
                    "subs": ["Tếu vẫn chưa bỏ cuộc, nhảy tiếp lần ba,", "và đứng gọn sau một chiếc xe hàng chất cao như núi!"],
                }],
            },
            {
                "id": "sh12_na_waves_exit",
                "clauses": [{
                    "text": "Ngoái đầu nhìn ra cửa, Na đã xách hai túi đồ tươi rói vẫy tay chào từ ngoài lối ra.",
                    "subs": ["Ngoái đầu nhìn ra cửa, Na đã xách hai túi đồ", "tươi rói vẫy tay chào từ ngoài lối ra."],
                }],
            },
            {
                "id": "sh13_teu_sigh_end",
                "clauses": [{
                    "text": "Tếu thở dài ôm giỏ: hóa ra ở siêu thị, càng vội nhảy hàng lại càng về sau!",
                    "subs": ["Tếu thở dài ôm giỏ: hóa ra ở siêu thị,", "càng vội nhảy hàng lại càng về sau!"],
                }],
            },
        ],
    },
]

# Ensure 100% verbatim match between subs and text
SEGMENTS[0]["scenes"][1]["clauses"][0]["subs"] = [
    "Liếc sang hàng số hai, thấy khách vừa nhích lên hai bước,",
    "Tếu lập tức xách giỏ nhảy phắt sang.",
    "Còn Na đứng ngay sau Tếu thì cứ giữ nguyên chỗ cũ.",
]
SEGMENTS[1]["scenes"][0]["clauses"][0]["subs"] = [
    "Tếu vừa đứng yên ở hàng hai thì hàng một bỗng chạy vèo vèo,",
    "còn bác đứng trước Tếu lại lôi ra cả xấp phiếu giảm giá",
    "tìm mãi chưa xong!",
]
SEGMENTS[2]["scenes"][2]["clauses"][0]["subs"] = [
    "Chưa hết, lúc hàng mình chạy êm thì ta mải xếp đồ lên băng chuyền",
    "nên quên mất. Chỉ lúc đứng chờ sốt ruột,",
    "mắt ta mới dán chặt sang hàng bên cạnh.",
]

for seg in SEGMENTS:
    for sc in seg["scenes"]:
        for cl in sc["clauses"]:
            assert " ".join(cl["subs"]) == cl["text"], f"Mismatch in {sc['id']}: {' '.join(cl['subs'])} != {cl['text']}"


def sfx_plan(sc):
    return [
        ("ding.wav",    sc["sh01_beep_watch_hook"]["start"] + 0.12, 0.50),
        ("tick.wav",    sc["sh02_lane2_moves_ots"]["start"] + 1.40, 0.36),
        ("buzz.wav",    sc["sh03_lane2_stuck_ms"]["start"] + 2.10, 0.42),
        ("buzz.wav",    sc["sh04_lane3_switch_ms"]["start"] + 2.10, 0.42),
        ("pop.wav",     sc["sh05_teu_sweat_cu"]["start"] + 0.50, 0.36),
        ("sparkle.wav", sc["sh06_three_lanes_prob"]["start"] + 1.40, 0.42),
        ("ding.wav",    sc["sh07_two_thirds_faster"]["start"] + 1.10, 0.42),
        ("pop.wav",     sc["sh08_brain_bias_cu"]["start"] + 1.20, 0.36),
        ("buzz.wav",    sc["sh09_switch_cost_top"]["start"] + 1.00, 0.38),
        ("ding.wav",    sc["sh10_na_pays_ms"]["start"] + 1.40, 0.44),
        ("buzz.wav",    sc["sh11_teu_giant_cart_ms"]["start"] + 1.30, 0.44),
        ("chime.wav",   sc["sh12_na_waves_exit"]["start"] + 0.70, 0.44),
        ("pop.wav",     sc["sh13_teu_sigh_end"]["start"] + 0.60, 0.38),
    ]


THEME_CSS = """
    .checkout-floor {
      position: absolute; inset: -160px;
      background:
        repeating-linear-gradient(90deg, rgba(15,23,42,0.06) 0 4px, transparent 4px 120px),
        repeating-linear-gradient(0deg, rgba(15,23,42,0.06) 0 4px, transparent 4px 120px),
        linear-gradient(180deg, #e0f2fe 0%, #f1f5f9 48%, #cbd5e1 100%);
    }
    .overhead-lamps {
      position: absolute; left: 80px; top: 90px; width: 920px; height: 220px;
      background: radial-gradient(ellipse at 50% 40%, rgba(254,240,138,0.45) 0%, rgba(254,240,138,0) 70%);
    }
    .prob-dark-bg {
      position: absolute; inset: -160px;
      background: radial-gradient(circle at 50% 44%, #1e293b 0%, #0f172a 72%, #020617 100%);
    }
"""


def bg_html(sid, cam_cls, cfg):
    if cfg.get("bg_mode") == "prob":
        return f"""    <div id="{sid}-far" class="layer"><div class="prob-dark-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    return f"""    <div id="{sid}-far" class="layer"><div class="checkout-floor"></div><div class="overhead-lamps"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""


SCENE_CONFIGS = {
    "sh01_beep_watch_hook": {"origin": "540px 960px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh01_beep_watch_hook-mid", {{ scale: 1.0 }}, {{ scale: 1.06, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh02_lane2_moves_ots": {"origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh03_lane2_stuck_ms": {"origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh04_lane3_switch_ms": {"origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh05_teu_sweat_cu": {"origin": "540px 940px", "caption_top": "83%", "script": lambda d: """"""},
    "sh06_three_lanes_prob": {"bg_mode": "prob", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh07_two_thirds_faster": {"bg_mode": "prob", "origin": "540px 960px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh07_two_thirds_faster-mid", {{ scale: 1.0 }}, {{ scale: 1.05, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh08_brain_bias_cu": {"origin": "540px 940px", "caption_top": "83%", "script": lambda d: """"""},
    "sh09_switch_cost_top": {"origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh10_na_pays_ms": {"origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh11_teu_giant_cart_ms": {"origin": "540px 960px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh11_teu_giant_cart_ms-mid", {{ scale: 1.0 }}, {{ scale: 1.06, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh12_na_waves_exit": {"origin": "540px 960px", "caption_top": "83%", "script": lambda d: """"""},
    "sh13_teu_sigh_end": {"origin": "540px 960px", "caption_top": "83%", "script": lambda d: f'    tl.fromTo("#sh13_teu_sigh_end-mid", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
}

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "record":
        record_episode_takes(EP_DIR, SEGMENTS)
    elif cmd == "audio":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="playful", target_total=60.0
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#e0f2fe", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
    else:
        print("Usage: python ep20_spec.py [record|audio|hf]")
