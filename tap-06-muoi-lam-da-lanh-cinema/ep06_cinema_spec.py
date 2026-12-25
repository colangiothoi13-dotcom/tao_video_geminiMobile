import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-06-muoi-lam-da-lanh-cinema"
TITLE = "Hội Người Que — Tập 06 (Cinema 2.5D): Rắc muối vào đá, lạnh sâu sau 2 phút?"

SEGMENTS = [
    {
        "id": "seg1_ngacnhien",
        "style": "Kể ngạc nhiên, nhịp gọn, lên giọng ở câu hỏi",
        "scenes": [
            {"id": "sh01_bucket_salt_ecu", "clauses": [{"text": "Đổ muối vào xô đá tưởng làm đá tan hết,", "subs": ["Đổ muối vào xô đá", "tưởng làm đá tan hết,"]}]},
            {"id": "sh02_frost_can_reveal", "clauses": [{"text": "ai ngờ lon nước ngọt đóng lạnh buốt sau hai phút. Sao vô lý vậy?", "subs": ["ai ngờ lon nước ngọt đóng lạnh buốt", "sau hai phút. Sao vô lý vậy?"]}]},
            {"id": "sh03_tep_hot_run_track", "clauses": [
                {"text": "Trưa nắng chang chang, Tép chạy vù tới quầy nước của Chú Tư,", "subs": ["Trưa nắng chang chang,", "Tép chạy vù tới quầy nước của Chú Tư,"]},
                {"text": "cầm lon nước ấm xìu mà chờ tủ lạnh thì quá lâu.", "subs": ["cầm lon nước ấm xìu", "mà chờ tủ lạnh thì quá lâu."]},
            ]},
        ],
    },
    {
        "id": "seg2_tomo",
        "style": "Kể tò mò, nhịp gọn, nhấn chỗ bất ngờ",
        "scenes": [
            {"id": "sh04_chutu_drops_salt", "clauses": [{"text": "Chú Tư thả lon vào xô nước đá, rồi rắc thẳng hai thìa muối trắng vào.", "subs": ["Chú Tư thả lon vào xô nước đá,", "rồi rắc thẳng hai thìa muối trắng vào."]}]},
            {"id": "sh05_tep_shock_cu", "clauses": [{"text": "Tép tròn mắt tưởng chú làm hỏng mất xô đá rồi!", "subs": ["Tép tròn mắt tưởng chú", "làm hỏng mất xô đá rồi!"]}]},
            {"id": "sh06_two_min_lift", "clauses": [{"text": "Nhưng chỉ hai phút sau, Chú Tư nhấc lon lên,", "subs": ["Nhưng chỉ hai phút sau,", "Chú Tư nhấc lon lên,"]}]},
            {"id": "sh07_frost_hand_ecu", "clauses": [{"text": "vỏ lon phủ đầy sương trắng, lạnh buốt cả bàn tay!", "subs": ["vỏ lon phủ đầy sương trắng,", "lạnh buốt cả bàn tay!"]}]},
        ],
    },
    {
        "id": "seg3_giaithich",
        "style": "Giải thích chắc chắn, nhịp gọn, nhấn đối lập",
        "scenes": [
            {"id": "sh08_ice_zero_xray", "clauses": [{"text": "Bí mật nằm ở điểm đóng băng. Đá thường chỉ lạnh khoảng không độ,", "subs": ["Bí mật nằm ở điểm đóng băng.", "Đá thường chỉ lạnh khoảng không độ,"]}]},
            {"id": "sh09_salt_melts_xray", "clauses": [{"text": "nhưng muối ép đá tan chảy ngay cả khi trời cực lạnh.", "subs": ["nhưng muối ép đá tan chảy", "ngay cả khi trời cực lạnh."]}]},
            {"id": "sh10_heat_suck_xray", "clauses": [{"text": "Muốn tan ra, đá phải hút mạnh nhiệt xung quanh,", "subs": ["Muốn tan ra,", "đá phải hút mạnh nhiệt xung quanh,"]}]},
            {"id": "sh11_minus10_thermo", "clauses": [{"text": "kéo nhiệt độ tụt xuống âm mười độ và làm lạnh lon siêu nhanh!", "subs": ["kéo nhiệt độ tụt xuống âm mười độ", "và làm lạnh lon siêu nhanh!"]}]},
        ],
    },
    {
        "id": "seg4_meoket",
        "style": "Chia sẻ mẹo hào hứng, nhịp gọn, chậm ấm vui vẻ ở cuối",
        "scenes": [
            {"id": "sh12_picnic_tip_ws", "clauses": [{"text": "Lần sau muốn ướp lạnh nước cấp tốc khi đi dã ngoại,", "subs": ["Lần sau muốn ướp lạnh nước cấp tốc", "khi đi dã ngoại,"]}]},
            {"id": "sh13_formula_pour", "clauses": [{"text": "cứ đổ nước đá rồi rắc thêm hai thìa muối là lạnh ngay!", "subs": ["cứ đổ nước đá rồi rắc thêm hai thìa muối", "là lạnh ngay!"]}]},
            {"id": "sh14_chutu_laugh_sip", "clauses": [{"text": "Tép uống một ngụm sảng khoái, vai Chú Tư rung lên bật cười khà khà.", "subs": ["Tép uống một ngụm sảng khoái,", "vai Chú Tư rung lên bật cười khà khà."]}]},
            {"id": "sh15_summer_wave_end", "clauses": [{"text": "Bạn đã bao giờ thử mẹo ướp muối này chưa?", "subs": ["Bạn đã bao giờ thử", "mẹo ướp muối này chưa?"]}]},
        ],
    },
]

for _seg in SEGMENTS:
    for _sc in _seg["scenes"]:
        for _cl in _sc["clauses"]:
            assert " ".join(_cl["subs"]) == _cl["text"], f"Mismatch in {_sc['id']}: {_cl}"

EXPLICIT_SPLITS = {
    "seg1_ngacnhien": [2.661, 7.217],
    "seg2_tomo":      [4.770, 8.462, 10.367],
    "seg3_giaithich": [5.179, 9.751, 13.356],
    "seg4_meoket":    [2.997, 6.996, 12.253],
}


def sfx_plan(sc):
    return [
        ("pop.wav",     sc["sh01_bucket_salt_ecu"]["start"] + 0.50, 0.42),
        ("sparkle.wav", sc["sh02_frost_can_reveal"]["start"] + 0.70, 0.48),
        ("whoosh.wav",  sc["sh03_tep_hot_run_track"]["start"] + 0.45, 0.46),
        ("tick.wav",    sc["sh04_chutu_drops_salt"]["start"] + 1.85, 0.46),
        ("tick.wav",    sc["sh04_chutu_drops_salt"]["start"] + 2.35, 0.44),
        ("pop.wav",     sc["sh05_tep_shock_cu"]["start"] + 0.55, 0.42),
        ("ding.wav",    sc["sh06_two_min_lift"]["start"] + 0.45, 0.46),
        ("sparkle.wav", sc["sh07_frost_hand_ecu"]["start"] + 0.75, 0.52),
        ("pop.wav",     sc["sh08_ice_zero_xray"]["start"] + 0.50, 0.42),
        ("chime.wav",   sc["sh09_salt_melts_xray"]["start"] + 0.40, 0.46),
        ("whoosh.wav",  sc["sh10_heat_suck_xray"]["start"] + 0.45, 0.44),
        ("chime.wav",   sc["sh11_minus10_thermo"]["start"] + 0.90, 0.50),
        ("sparkle.wav", sc["sh13_formula_pour"]["start"] + 1.25, 0.48),
        ("ding.wav",    sc["sh14_chutu_laugh_sip"]["start"] + 0.90, 0.44),
        ("sparkle.wav", sc["sh15_summer_wave_end"]["start"] + 0.50, 0.46),
    ]


THEME_CSS = """
    .sky-hot {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #38bdf8 0%, #93c5fd 42%, #fef3c7 78%, #fde68a 100%);
    }
    .sun-hot {
      position: absolute; right: 90px; top: 155px; width: 170px; height: 170px;
      border-radius: 50%; background: #fde047; border: 8px solid #fef9c3;
      box-shadow: 0 0 80px rgba(250,204,21,0.72);
    }
    .awning-patio {
      position: absolute; left: -240px; top: -10px; width: 1560px; height: 155px;
      background: repeating-linear-gradient(90deg, #0284c7 0 78px, #ffffff 78px 156px);
      border-bottom: 10px solid #0f172a;
    }
    .fence-summer {
      position: absolute; left: -240px; top: 960px; width: 1560px; height: 340px;
      background: repeating-linear-gradient(90deg, #fffdf8 0 64px, #e2d8c5 64px 70px);
      border-top: 8px solid #c2b297;
    }
    .patio-floor {
      position: absolute; left: -260px; top: 1200px; width: 1620px; height: 920px;
      background: linear-gradient(180deg, #f3d7b1 0%, #dfb888 52%, #c99762 100%);
      border-top: 10px solid #a07346;
    }
    .xray-ice-bg {
      position: absolute; inset: -160px;
      background: radial-gradient(circle at 50% 45%, #0c4a6e 0%, #082f49 58%, #021829 100%);
    }
    .summer-ray {
      position: absolute; inset: -160px;
      background: linear-gradient(132deg, rgba(254,240,138,0.34) 0%, rgba(255,255,255,0) 62%);
    }
    .fg-umbrella-edge {
      position: absolute; left: -120px; top: -80px; width: 320px; height: 320px;
      border-radius: 50%; background: rgba(2,132,199,0.35); border: 10px solid rgba(12,74,110,0.45);
    }
    .sky-question {
      padding: 12px 30px; border-radius: 999px;
      background: rgba(255, 250, 232, 0.96); color: #1c1917;
      border: 5px solid #1c1917; font-size: 32px; font-weight: 800;
      box-shadow: 0 8px 0 rgba(28,25,23,0.85);
    }
"""


def bg_html(sid, cam_cls, cfg):
    if cfg.get("bg_mode") == "xray_ice":
        return f"""    <div id="{sid}-far" class="layer"><div class="xray-ice-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    return f"""    <div id="{sid}-far" class="layer">
      <div class="sky-hot"></div>
      <div class="sun-hot"></div>
      <div class="awning-patio"></div>
      <div class="fence-summer"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="patio-floor"></div></div>"""


SCENE_CONFIGS = {
    "sh01_bucket_salt_ecu": {"origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="summer-ray"></div>', "script": lambda d: f'    tl.fromTo("#sh01_bucket_salt_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power1.inOut" }}, 0);'},
    "sh02_frost_can_reveal": {"origin": "540px 980px", "caption_top": "82%", "light_html": '    <div class="summer-ray"></div>', "script": lambda d: f'    tl.fromTo("#sh02_frost_can_reveal-mid", {{ scale: 1.06 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh03_tep_hot_run_track": {"origin": "540px 1040px", "caption_top": "82%", "fg_html": '    <div id="sh03-umb" class="fg-umbrella-edge"></div>', "light_html": '    <div class="summer-ray"></div>', "script": lambda d: f'    tl.fromTo("#sh03_tep_hot_run_track-far", {{ x: 90 }}, {{ x: -90, duration: {d:.3f}, ease: "none" }}, 0);\n    tl.fromTo("#sh03-umb", {{ x: 0 }}, {{ x: -240, duration: 2.2, ease: "none" }}, 0);'},
    "sh04_chutu_drops_salt": {"origin": "540px 1020px", "caption_top": "82%", "light_html": '    <div class="summer-ray"></div>', "script": lambda d: f'    tl.fromTo("#sh04_chutu_drops_salt-mid", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power1.inOut" }}, 0);'},
    "sh05_tep_shock_cu": {"origin": "540px 960px", "caption_top": "82%", "light_html": '    <div class="summer-ray"></div>', "script": lambda d: """"""},
    "sh06_two_min_lift": {"origin": "540px 1020px", "caption_top": "82%", "light_html": '    <div class="summer-ray"></div>', "script": lambda d: """"""},
    "sh07_frost_hand_ecu": {"origin": "540px 1020px", "caption_top": "82%", "script": lambda d: f'    tl.fromTo("#sh07_frost_hand_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.09, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh08_ice_zero_xray": {"bg_mode": "xray_ice", "origin": "540px 960px", "caption_top": "82%", "script": lambda d: f'    tl.fromTo("#sh08_ice_zero_xray-mid", {{ scale: 0.96 }}, {{ scale: 1.04, duration: {d:.3f}, ease: "power1.out" }}, 0);'},
    "sh09_salt_melts_xray": {"bg_mode": "xray_ice", "origin": "540px 960px", "caption_top": "82%", "script": lambda d: f'    tl.fromTo("#sh09_salt_melts_xray-mid", {{ scale: 1.0 }}, {{ scale: 1.06, duration: {d:.3f}, ease: "power1.inOut" }}, 0);'},
    "sh10_heat_suck_xray": {"bg_mode": "xray_ice", "origin": "540px 960px", "caption_top": "82%", "script": lambda d: f'    tl.fromTo("#sh10_heat_suck_xray-mid", {{ scale: 0.98 }}, {{ scale: 1.05, duration: {d:.3f}, ease: "power1.inOut" }}, 0);'},
    "sh11_minus10_thermo": {"bg_mode": "xray_ice", "origin": "540px 960px", "caption_top": "82%", "script": lambda d: f'    tl.fromTo("#sh11_minus10_thermo-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh12_picnic_tip_ws": {"origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="summer-ray"></div>', "script": lambda d: """"""},
    "sh13_formula_pour": {"origin": "540px 1020px", "caption_top": "82%", "light_html": '    <div class="summer-ray"></div>', "script": lambda d: """"""},
    "sh14_chutu_laugh_sip": {"origin": "540px 1020px", "caption_top": "82%", "light_html": '    <div class="summer-ray"></div>', "script": lambda d: """"""},
    "sh15_summer_wave_end": {
        "origin": "540px 1040px", "caption_top": "82%",
        "overlay_html": '    <div class="badge-wrap" style="top:210px;"><div id="sh15-q" class="sky-question" style="opacity:0;">BẠN ĐÃ THỬ ƯỚP MUỐI CHƯA?</div></div>',
        "light_html": '    <div class="summer-ray"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh15_summer_wave_end-mid", {{ scale: 1.06 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh15-q", {{ opacity: 0, y: 18, scale: 0.85 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(1.8)" }}, 0.35);""",
    },
}


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "audio":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="bright", target_total=54.0, explicit_splits=EXPLICIT_SPLITS
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#93c5fd", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
