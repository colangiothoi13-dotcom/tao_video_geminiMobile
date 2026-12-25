import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-03-coc-thuy-tinh-cinema"
TITLE = "Hội Người Que — Tập 03 (Cinema 2.5D): Sao cốc dày đổ nước sôi lại vỡ?"

# Exact 100% verbatim transcript from tap-03-coc-thuy-tinh.srt!
SEGMENTS = [
    {
        "id": "seg1_ngacnhien", "style": "Kể ngạc nhiên, lên giọng ở câu hỏi",
        "scenes": [
            {"id": "sh01_kettle_crack_ecu", "clauses": [{"text": "Rót nước sôi vào cốc dày cộp lại vỡ toang,", "subs": ["Rót nước sôi vào cốc dày cộp", "lại vỡ toang,"]}]},
            {"id": "sh02_thin_intact_ms", "clauses": [{"text": "còn cốc mỏng bên cạnh vẫn nguyên vẹn. Sao vô lý vậy?", "subs": ["còn cốc mỏng bên cạnh", "vẫn nguyên vẹn. Sao vô lý vậy?"]}]},
            {"id": "sh03_chutu_picks_thick", "clauses": [{"text": "Chú Tư đinh ninh cốc dày chắc chắn hơn hẳn,", "subs": ["Chú Tư đinh ninh cốc dày", "chắc chắn hơn hẳn,"]}]},
            {"id": "sh04_cosau_suspect_ots", "clauses": [{"text": "liền chọn ngay chiếc dày nhất để pha trà nóng.", "subs": ["liền chọn ngay chiếc dày nhất", "để pha trà nóng."]}]},
        ],
    },
    {
        "id": "seg2_hoihop", "style": "Kể hồi hộp, nhấn khoảnh khắc nứt vỡ",
        "scenes": [
            {"id": "sh05_boil_steam_ecu", "clauses": [{"text": "Nước vừa sôi sùng sục", "subs": ["Nước vừa sôi sùng sục"]}]},
            {"id": "sh06_pour_both_ms", "clauses": [{"text": "được rót đầy vào cả hai chiếc cốc đặt ngay cạnh nhau trên bàn.", "subs": ["được rót đầy vào cả hai chiếc cốc", "đặt ngay cạnh nhau trên bàn."]}]},
            {"id": "sh07_crack_explosion_ecu", "clauses": [{"text": "Chỉ hai giây sau, cốc dày bất ngờ kêu rắc rồi nứt toác,", "subs": ["Chỉ hai giây sau,", "cốc dày bất ngờ kêu rắc rồi nứt toác,"]}]},
            {"id": "sh08_thin_calm_cu", "clauses": [{"text": "trong khi cốc mỏng vẫn êm ru không hề hấn gì!", "subs": ["trong khi cốc mỏng", "vẫn êm ru không hề hấn gì!"]}]},
        ],
    },
    {
        "id": "seg3_giaithich", "style": "Giải thích chắc chắn, nhấn đối lập nóng lạnh",
        "scenes": [
            {"id": "sh09_glass_wall_zoom", "clauses": [{"text": "Bí mật nằm ở thành cốc. Thủy tinh dẫn nhiệt rất kém,", "subs": ["Bí mật nằm ở thành cốc.", "Thủy tinh dẫn nhiệt rất kém,"]}]},
            {"id": "sh10_inner_hot_expand", "clauses": [{"text": "nên mặt trong cốc dày nóng lên và giãn nở phồng ra trước.", "subs": ["nên mặt trong cốc dày nóng lên", "và giãn nở phồng ra trước."]}]},
            {"id": "sh11_outer_cold_crack", "clauses": [{"text": "Mặt ngoài còn lạnh cứng nên cốc tự bẻ gãy chính mình.", "subs": ["Mặt ngoài còn lạnh cứng", "nên cốc tự bẻ gãy chính mình."]}]},
            {"id": "sh12_thin_even_heat", "clauses": [{"text": "Còn cốc mỏng nóng đều cả hai mặt nên sống sót ngoạn mục!", "subs": ["Còn cốc mỏng nóng đều cả hai mặt", "nên sống sót ngoạn mục!"]}]},
        ],
    },
    {
        "id": "seg4_meoket", "style": "Chia sẻ mẹo hào hứng, chậm ấm vui vẻ ở cuối",
        "scenes": [
            {"id": "sh13_spoon_hack_ecu", "clauses": [{"text": "Muốn cốc dày không vỡ, Cô Sáu chỉ thả trước chiếc thìa kim loại vào trong để hút bớt nhiệt trước khi rót nước sôi!", "subs": ["Muốn cốc dày không vỡ,", "Cô Sáu chỉ thả trước chiếc thìa kim loại", "vào trong để hút bớt nhiệt", "trước khi rót nước sôi!"]}]},
            {"id": "sh14_chutu_laugh_cu", "clauses": [{"text": "Chú Tư gật gù vỡ lẽ, vai rung lên rồi bật cười sảng khoái.", "subs": ["Chú Tư gật gù vỡ lẽ,", "vai rung lên rồi bật cười sảng khoái."]}]},
            {"id": "sh15_clink_tea_end", "clauses": [{"text": "Hai cô chú cụng ly trà nóng thơm phức đầy hài lòng!", "subs": ["Hai cô chú cụng ly trà nóng", "thơm phức đầy hài lòng!"]}]},
        ],
    },
]

for _seg in SEGMENTS:
    for _sc in _seg["scenes"]:
        for _cl in _sc["clauses"]:
            assert " ".join(_cl["subs"]) == _cl["text"], f"Mismatch in {_sc['id']}: {_cl}"

EXPLICIT_SPLITS = {
    "seg1_ngacnhien": [3.040, 6.661, 9.684],
    "seg2_hoihop":    [1.498, 4.766, 9.260],
    "seg3_giaithich": [4.071, 8.238, 12.517],
    "seg4_meoket":    [7.316, 12.600],
}


def sfx_plan(sc):
    return [
        ("buzz.wav",    sc["sh01_kettle_crack_ecu"]["start"] + 1.50, 0.48),
        ("pop.wav",     sc["sh02_thin_intact_ms"]["start"] + 0.85, 0.42),
        ("whoosh.wav",  sc["sh06_pour_both_ms"]["start"] + 0.35, 0.40),
        ("buzz.wav",    sc["sh07_crack_explosion_ecu"]["start"] + 1.45, 0.54),
        ("ding.wav",    sc["sh08_thin_calm_cu"]["start"] + 0.55, 0.44),
        ("pop.wav",     sc["sh09_glass_wall_zoom"]["start"] + 0.55, 0.42),
        ("chime.wav",   sc["sh10_inner_hot_expand"]["start"] + 0.65, 0.44),
        ("buzz.wav",    sc["sh11_outer_cold_crack"]["start"] + 0.90, 0.48),
        ("sparkle.wav", sc["sh12_thin_even_heat"]["start"] + 0.80, 0.48),
        ("tick.wav",    sc["sh13_spoon_hack_ecu"]["start"] + 1.90, 0.46),
        ("sparkle.wav", sc["sh13_spoon_hack_ecu"]["start"] + 4.40, 0.48),
        ("ding.wav",    sc["sh15_clink_tea_end"]["start"] + 1.15, 0.50),
        ("sparkle.wav", sc["sh15_clink_tea_end"]["start"] + 1.85, 0.46),
    ]


THEME_CSS = """
    .wall-tea {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #fff5e1 0%, #fde6c4 58%, #f2d0a2 100%);
    }
    .tea-tile {
      position: absolute; left: -240px; top: 820px; width: 1560px; height: 420px;
      background:
        repeating-linear-gradient(0deg, #fff9ee 0 62px, #e0c39a 62px 66px),
        repeating-linear-gradient(90deg, transparent 0 116px, #e0c39a 116px 120px);
      background-blend-mode: multiply;
      border-top: 8px solid #c9a16d;
    }
    .tea-lamp {
      position: absolute; left: 50%; top: -20px; transform: translateX(-50%);
      width: 240px; height: 150px;
    }
    .tea-cord { position: absolute; left: 50%; top: 0; width: 8px; height: 90px; background: #431407; transform: translateX(-50%); }
    .tea-shade { position: absolute; left: 20px; top: 80px; width: 200px; height: 80px; background: #ea580c; border-radius: 100px 100px 12px 12px; border: 6px solid #431407; }
    .tea-floor {
      position: absolute; left: -260px; top: 1210px; width: 1620px; height: 920px;
      background: linear-gradient(180deg, #e5ccb0 0%, #cfa982 55%, #b3895f 100%);
      border-top: 10px solid #8f6741;
    }
    .thermal-bg {
      position: absolute; inset: -160px;
      background: radial-gradient(circle at 50% 45%, #1e293b 0%, #0f172a 60%, #020617 100%);
    }
    .tea-glow {
      position: absolute; inset: -160px;
      background: radial-gradient(ellipse at 50% 15%, rgba(254,240,138,0.42) 0%, rgba(254,215,170,0.12) 45%, rgba(255,255,255,0) 75%);
    }
"""


def bg_html(sid, cam_cls, cfg):
    if cfg.get("bg_mode") == "thermal":
        return f"""    <div id="{sid}-far" class="layer"><div class="thermal-bg"></div></div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""
    return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-tea"></div>
      <div class="tea-tile"></div>
      <div class="tea-lamp"><div class="tea-cord"></div><div class="tea-shade"></div></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="tea-floor"></div></div>"""


SCENE_CONFIGS = {
    "sh01_kettle_crack_ecu": {"origin": "540px 1060px", "caption_top": "82%", "light_html": '    <div class="tea-glow"></div>', "script": lambda d: f'    tl.fromTo("#sh01_kettle_crack_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh02_thin_intact_ms": {"origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="tea-glow"></div>', "script": lambda d: """"""},
    "sh03_chutu_picks_thick": {"origin": "540px 1020px", "caption_top": "82%", "light_html": '    <div class="tea-glow"></div>', "script": lambda d: """"""},
    "sh04_cosau_suspect_ots": {"origin": "540px 960px", "caption_top": "82%", "light_html": '    <div class="tea-glow"></div>', "script": lambda d: """"""},
    "sh05_boil_steam_ecu": {"origin": "540px 1020px", "caption_top": "82%", "light_html": '    <div class="tea-glow"></div>', "script": lambda d: """"""},
    "sh06_pour_both_ms": {"origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="tea-glow"></div>', "script": lambda d: """"""},
    "sh07_crack_explosion_ecu": {"origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="tea-glow"></div>', "script": lambda d: f'    tl.fromTo("#sh07_crack_explosion_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.10, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh08_thin_calm_cu": {"origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="tea-glow"></div>', "script": lambda d: """"""},
    "sh09_glass_wall_zoom": {"bg_mode": "thermal", "origin": "540px 960px", "caption_top": "82%", "script": lambda d: f'    tl.fromTo("#sh09_glass_wall_zoom-mid", {{ scale: 0.96 }}, {{ scale: 1.04, duration: {d:.3f}, ease: "power1.out" }}, 0);'},
    "sh10_inner_hot_expand": {"bg_mode": "thermal", "origin": "540px 960px", "caption_top": "82%", "script": lambda d: """"""},
    "sh11_outer_cold_crack": {"bg_mode": "thermal", "origin": "540px 960px", "caption_top": "82%", "script": lambda d: """"""},
    "sh12_thin_even_heat": {"bg_mode": "thermal", "origin": "540px 960px", "caption_top": "82%", "script": lambda d: """"""},
    "sh13_spoon_hack_ecu": {"origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="tea-glow"></div>', "script": lambda d: """"""},
    "sh14_chutu_laugh_cu": {"origin": "540px 960px", "caption_top": "82%", "light_html": '    <div class="tea-glow"></div>', "script": lambda d: """"""},
    "sh15_clink_tea_end": {"origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="tea-glow"></div>', "script": lambda d: """"""},
}


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "audio":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="warm", target_total=53.0, explicit_splits=EXPLICIT_SPLITS
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#fde6c4", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
