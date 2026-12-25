import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-09-hieu-ung-spotlight-cinema"
TITLE = "Hội Người Que — Tập 09 (Cinema 2.5D): Áo bẩn ra phố, sao 0 ai để ý bạn?"

# 16 cinematic shots sliced cleanly across the 4 original expressive Sulafat takes (gemini-3.8-flash-tts).
# Zero floating white rounded explanation cards; diagrams live directly on the Cornell classroom & Tép's shirt!
SEGMENTS = [
    {
        "id": "seg1_ngacnhien",
        "style": "Kể ngạc nhiên cuốn hút, lên giọng ở câu hỏi",
        "scenes": [
            {
                "id": "sh01_ecu_coffee_spot",
                "clauses": [
                    {
                        "text": "Áo dính vệt cà phê giữa phố đông, bạn thấy cả trăm ánh mắt đang soi,",
                        "subs": ["Áo dính vệt cà phê giữa phố đông,", "bạn thấy cả trăm ánh mắt đang soi,"],
                    },
                ],
            },
            {
                "id": "sh02_pov_street_paradox",
                "clauses": [
                    {
                        "text": "nhưng sao thực tế gần như chẳng ai thèm để ý?",
                        "subs": ["nhưng sao thực tế", "gần như chẳng ai thèm để ý?"],
                    },
                ],
            },
            {
                "id": "sh03_panic_track_side",
                "clauses": [
                    {
                        "text": "Tép cuống cuồng chạy vội trên phố, chỉ muốn chui xuống đất vì ngại,",
                        "subs": ["Tép cuống cuồng chạy vội trên phố,", "chỉ muốn chui xuống đất vì ngại,"],
                    },
                ],
            },
            {
                "id": "sh04_ots_imagined_eyes",
                "clauses": [
                    {
                        "text": "cứ đinh ninh cả con phố đang cười thầm chiếc áo bẩn!",
                        "subs": ["cứ đinh ninh cả con phố", "đang cười thầm chiếc áo bẩn!"],
                    },
                ],
            },
        ],
    },
    {
        "id": "seg2_tomo",
        "style": "Kể tò mò bất ngờ, nhấn rõ con số đối lập",
        "scenes": [
            {
                "id": "sh05_kinh_enters_ms",
                "clauses": [
                    {
                        "text": "Kính bước tới kể ngay một thí nghiệm tâm lý cực nổi tiếng:",
                        "subs": ["Kính bước tới kể ngay", "một thí nghiệm tâm lý cực nổi tiếng:"],
                    },
                ],
            },
            {
                "id": "sh06_cornell_doorway_ws",
                "clauses": [
                    {
                        "text": "mặc chiếc áo kỳ quặc bước vào căn phòng đông nghịt người.",
                        "subs": ["mặc chiếc áo kỳ quặc", "bước vào căn phòng đông nghịt người."],
                    },
                ],
            },
            {
                "id": "sh07_room_guess_50",
                "clauses": [
                    {
                        "text": "Họ đoán chắc một nửa căn phòng đã nhìn chằm chằm vào mình,",
                        "subs": ["Họ đoán chắc một nửa căn phòng", "đã nhìn chằm chằm vào mình,"],
                    },
                ],
            },
            {
                "id": "sh08_room_reality_25",
                "clauses": [
                    {
                        "text": "nhưng thực tế chưa tới một phần tư người nhận ra!",
                        "subs": ["nhưng thực tế chưa tới", "một phần tư người nhận ra!"],
                    },
                ],
            },
        ],
    },
    {
        "id": "seg3_giaithich",
        "style": "Giải thích chắc chắn sáng rõ, nhấn mạnh lý do",
        "scenes": [
            {
                "id": "sh09_spotlight_slam_cu",
                "clauses": [
                    {
                        "text": "Tâm lý học gọi đó là hiệu ứng ánh đèn sân khấu!",
                        "subs": ["Tâm lý học gọi đó là", "hiệu ứng ánh đèn sân khấu!"],
                    },
                ],
            },
            {
                "id": "sh10_brain_beam_ecu",
                "clauses": [
                    {
                        "text": "Não ta luôn tự chiếu đèn cực sáng vào lỗi nhỏ của chính mình,",
                        "subs": ["Não ta luôn tự chiếu đèn cực sáng", "vào lỗi nhỏ của chính mình,"],
                    },
                ],
            },
            {
                "id": "sh11_ots_bus_reveal",
                "clauses": [
                    {
                        "text": "trong khi mọi người xung quanh đều bận làm nhân vật chính,",
                        "subs": ["trong khi mọi người xung quanh", "đều bận làm nhân vật chính,"],
                    },
                ],
            },
            {
                "id": "sh12_many_spotlights_ws",
                "clauses": [
                    {
                        "text": "mải lo công việc, bữa tối và chiếc đèn của riêng họ!",
                        "subs": ["mải lo công việc, bữa tối", "và chiếc đèn của riêng họ!"],
                    },
                ],
            },
        ],
    },
    {
        "id": "seg4_meoket",
        "style": "Kể nhẹ nhõm ấm áp, chậm rãi gợi mở ở câu cuối",
        "scenes": [
            {
                "id": "sh13_breath_cu",
                "clauses": [
                    {
                        "text": "Lần tới lỡ nói vấp hay bẩn áo, hãy hít sâu một hơi rồi mỉm cười.",
                        "subs": ["Lần tới lỡ nói vấp hay bẩn áo,", "hãy hít sâu một hơi rồi mỉm cười."],
                    },
                ],
            },
            {
                "id": "sh14_confident_stroll_track",
                "clauses": [
                    {
                        "text": "Tép lập tức nhẹ nhõm hẳn, bước đi tự tin giữa nắng chiều.",
                        "subs": ["Tép lập tức nhẹ nhõm hẳn,", "bước đi tự tin giữa nắng chiều."],
                    },
                ],
            },
            {
                "id": "sh15_kinh_cu_glasses",
                "clauses": [
                    {
                        "text": "Kính đẩy kính gật gù hài lòng khi thấy bạn hết ngại.",
                        "subs": ["Kính đẩy kính gật gù hài lòng", "khi thấy bạn hết ngại."],
                    },
                ],
            },
            {
                "id": "sh16_sunset_duo_end",
                "clauses": [
                    {
                        "text": "Lần gần nhất bạn tự ngại vì chuyện nhỏ là lúc nào?",
                        "subs": ["Lần gần nhất bạn tự ngại", "vì chuyện nhỏ là lúc nào?"],
                    },
                ],
            },
        ],
    },
]

# Single Source of Truth assertion
for _seg in SEGMENTS:
    for _sc in _seg["scenes"]:
        for _cl in _sc["clauses"]:
            assert " ".join(_cl["subs"]) == _cl["text"], f"Mismatch in {_sc['id']}: {_cl}"

# Exact measured pauses from prosody_report.json (gemini-3.8-flash-tts)
EXPLICIT_SPLITS = {
    "seg1_ngacnhien": [3.869, 7.337, 11.512],
    "seg2_tomo":      [3.576, 6.973, 10.273],
    "seg3_giaithich": [3.318, 7.041, 9.984],
    "seg4_meoket":    [5.412, 9.748, 13.517],
}


def sfx_plan(sc):
    return [
        ("buzz.wav",    sc["sh01_ecu_coffee_spot"]["start"] + 0.30, 0.42),
        ("pop.wav",     sc["sh02_pov_street_paradox"]["start"] + 1.15, 0.40),
        ("whoosh.wav",  sc["sh03_panic_track_side"]["start"] + 0.12, 0.44),
        ("tick.wav",    sc["sh03_panic_track_side"]["start"] + 1.10, 0.30),
        ("tick.wav",    sc["sh03_panic_track_side"]["start"] + 2.00, 0.30),
        ("buzz.wav",    sc["sh04_ots_imagined_eyes"]["start"] + 0.28, 0.32),
        ("tick.wav",    sc["sh05_kinh_enters_ms"]["start"] + 0.90, 0.36),
        ("pop.wav",     sc["sh06_cornell_doorway_ws"]["start"] + 0.65, 0.38),
        ("pop.wav",     sc["sh07_room_guess_50"]["start"] + 0.35, 0.44),
        ("ding.wav",    sc["sh08_room_reality_25"]["start"] + 0.42, 0.50),
        ("chime.wav",   sc["sh09_spotlight_slam_cu"]["start"] + 0.30, 0.46),
        ("pop.wav",     sc["sh10_brain_beam_ecu"]["start"] + 0.85, 0.42),
        ("whoosh.wav",  sc["sh11_ots_bus_reveal"]["start"] + 0.55, 0.44),
        ("chime.wav",   sc["sh12_many_spotlights_ws"]["start"] + 0.55, 0.46),
        ("sparkle.wav", sc["sh13_breath_cu"]["start"] + 2.30, 0.46),
        ("tick.wav",    sc["sh14_confident_stroll_track"]["start"] + 0.85, 0.28),
        ("tick.wav",    sc["sh15_kinh_cu_glasses"]["start"] + 0.78, 0.44),
        ("sparkle.wav", sc["sh16_sunset_duo_end"]["start"] + 0.55, 0.46),
    ]


THEME_CSS = """
    /* === PEDESTRIAN STREET (DAY / DRAMATIC SPOTLIGHT / GOLDEN HOUR) === */
    .sky-day {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #60b8f7 0%, #a8dfff 45%, #e6f5ff 100%);
    }
    .sky-dusk-dim {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #10172b 0%, #1c2848 52%, #293860 100%);
    }
    .sky-dusk-city {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #1a2240 0%, #313b68 48%, #5e4b6d 82%, #8e6163 100%);
    }
    .sky-golden {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #f59e0b 0%, #fbbf24 30%, #fde68a 62%, #fef3c7 100%);
    }
    .wall-cornell {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #e7d8be 0%, #f1e5cd 55%, #d6c3a3 100%);
    }
    .sun-orb {
      position: absolute; right: 120px; top: 150px; width: 220px; height: 220px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255,250,210,0.95) 0%, rgba(253,224,71,0.65) 45%, rgba(251,191,36,0) 75%);
    }
    .cloud-soft {
      position: absolute; background: rgba(255,255,255,0.88); border-radius: 999px;
    }
    .city-silhouette {
      position: absolute; left: -240px; top: 580px; width: 1560px; height: 500px;
      display: flex; align-items: flex-end; gap: 18px;
      opacity: 0.42;
    }
    .city-bldg {
      background: #475569; border-radius: 6px 6px 0 0;
    }
    .street-row {
      position: absolute; left: -320px; top: 760px; width: 1800px; height: 500px;
      background: linear-gradient(180deg, #e5d2b5 0%, #d4be9b 100%);
      border-top: 6px solid #a8906e;
    }
    .shop-card {
      position: absolute; top: -155px; width: 300px; height: 615px;
      border: 6px solid #181512; border-radius: 12px 12px 0 0;
    }
    .shop-awning {
      position: absolute; left: -12px; top: 195px; width: 314px; height: 62px;
      border: 5px solid #181512; border-radius: 8px;
    }
    .shop-window {
      position: absolute; left: 32px; top: 295px; width: 224px; height: 180px;
      background: #bae6fd; border: 5px solid #181512; border-radius: 8px;
    }
    .shop-window-warm {
      position: absolute; left: 32px; top: 295px; width: 224px; height: 180px;
      background: linear-gradient(135deg, #fef08a 0%, #fbbf24 100%);
      border: 5px solid #181512; border-radius: 8px;
    }
    .shop-door {
      position: absolute; left: 100px; top: 485px; width: 88px; height: 125px;
      background: #7c4d2e; border: 5px solid #181512; border-radius: 6px 6px 0 0;
    }
    .sidewalk-floor {
      position: absolute; left: -320px; top: 1210px; width: 1900px; height: 900px;
      background: linear-gradient(180deg, #e7dfd4 0%, #d4c8b8 42%, #bfb2a0 100%);
      border-top: 10px solid #9c8f7d;
    }
    .sidewalk-floor-dim {
      position: absolute; left: -320px; top: 1210px; width: 1900px; height: 900px;
      background: linear-gradient(180deg, #27324e 0%, #1c243b 48%, #141a2d 100%);
      border-top: 10px solid #0f1526;
    }
    .sidewalk-floor-gold {
      position: absolute; left: -320px; top: 1210px; width: 1900px; height: 900px;
      background: linear-gradient(180deg, #f3dec1 0%, #dfc098 48%, #c9a374 100%);
      border-top: 10px solid #a07a52;
    }
    .road-strip {
      position: absolute; left: -320px; top: 1040px; width: 1900px; height: 175px;
      background: #4b5563; border-top: 6px solid #374151;
    }
    .road-dash {
      position: absolute; top: 82px; width: 120px; height: 16px;
      background: #fef08a; border-radius: 6px;
    }
    .curb-line {
      position: absolute; left: -320px; top: 1196px; width: 1900px; height: 22px;
      background: repeating-linear-gradient(90deg, #f8fafc 0 80px, #cbd5e1 80px 160px);
      border-top: 4px solid #334155; border-bottom: 4px solid #334155;
    }
    .crosswalk-band {
      position: absolute; top: 1228px; left: -120px; width: 1400px; height: 150px;
      background: repeating-linear-gradient(90deg, rgba(255,255,255,0.45) 0 70px, rgba(255,255,255,0) 70px 140px);
      transform: skewX(-18deg);
    }
    .fg-lamppost {
      position: absolute; top: -120px; width: 52px; height: 2150px;
      background: linear-gradient(90deg, #0f172a 0%, #334155 55%, #0f172a 100%);
      border-left: 4px solid #020617; border-right: 4px solid #020617;
    }
    .fg-leaf {
      position: absolute; border-radius: 50%;
      background: radial-gradient(circle at 35% 35%, #4d7c0f 0%, #1a2e05 100%);
      opacity: 0.72;
    }
    .fg-pot {
      position: absolute; bottom: 0; width: 220px; height: 260px;
      background: linear-gradient(180deg, #9a3412 0%, #7c2d12 100%);
      border: 6px solid #431407; border-radius: 16px 16px 0 0;
    }
    .sun-wash-gold {
      position: absolute; inset: -160px;
      background: linear-gradient(128deg, rgba(255,243,176,0.46) 0%, rgba(251,191,36,0.18) 38%, rgba(255,255,255,0) 68%);
    }
    .dim-vignette {
      position: absolute; inset: 0;
      background: radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 32%, rgba(8,12,24,0.68) 100%);
    }
    .chalkboard {
      position: absolute; left: 170px; top: 340px; width: 740px; height: 340px;
      background: #1f4d3a; border: 14px solid #8b5a2b; border-radius: 12px;
      box-shadow: 0 12px 0 rgba(0,0,0,0.22);
    }
    .classroom-win {
      position: absolute; top: 280px; width: 150px; height: 420px;
      background: linear-gradient(180deg, #bae6fd 0%, #fef9c3 100%);
      border: 10px solid #9c7248; border-radius: 8px;
    }
    .classroom-floor {
      position: absolute; left: -200px; top: 1040px; width: 1500px; height: 960px;
      background: repeating-linear-gradient(90deg, #c9a278 0 110px, #be9469 110px 114px);
      border-top: 10px solid #8c6239;
    }
    .marquee-tag {
      position: absolute; left: 0; width: 1080px; display: flex; justify-content: center;
    }
    .marquee-pill {
      padding: 12px 32px; border-radius: 14px;
      background: #1e293b; color: #ffde4d;
      border: 5px solid #ffde4d;
      font-size: 34px; font-weight: 800; letter-spacing: 0.03em;
      box-shadow: 0 0 28px rgba(255,222,77,0.45), 0 8px 0 rgba(0,0,0,0.5);
    }
    .sky-question {
      padding: 12px 30px; border-radius: 999px;
      background: rgba(255, 248, 220, 0.94); color: #1c1917;
      border: 5px solid #1c1917; font-size: 34px; font-weight: 800;
      box-shadow: 0 8px 0 rgba(28,25,23,0.85);
    }
    .bus-sign {
      position: absolute; right: 74px; top: 690px; width: 18px; height: 420px;
      background: #334155; border: 4px solid #0f172a;
    }
    .bus-sign-top {
      position: absolute; left: -46px; top: -64px; width: 108px; height: 70px;
      background: #0284c7; color: #ffffff; border: 5px solid #0f172a;
      border-radius: 14px; font-size: 28px; font-weight: 800;
      display: flex; align-items: center; justify-content: center;
    }
"""


def street_shops_html(warm=False, dim=False):
    wcls = "shop-window-warm" if (warm or dim) else "shop-window"
    op = "filter: brightness(0.42) saturate(0.75);" if dim else ""
    return f"""      <div class="street-row" style="{op}">
        <div class="shop-card" style="left:60px; background:#fff3d6;">
          <div class="shop-awning" style="background:repeating-linear-gradient(90deg,#ef476f 0 34px,#ffffff 34px 68px);"></div>
          <div class="{wcls}"></div><div class="shop-door"></div>
        </div>
        <div class="shop-card" style="left:450px; background:#e0f2fe;">
          <div class="shop-awning" style="background:repeating-linear-gradient(90deg,#0284c7 0 34px,#ffffff 34px 68px);"></div>
          <div class="{wcls}"></div><div class="shop-door"></div>
        </div>
        <div class="shop-card" style="left:840px; background:#dcfce7;">
          <div class="shop-awning" style="background:repeating-linear-gradient(90deg,#16a34a 0 34px,#ffffff 34px 68px);"></div>
          <div class="{wcls}"></div><div class="shop-door"></div>
        </div>
        <div class="shop-card" style="left:1230px; background:#fce7f3;">
          <div class="shop-awning" style="background:repeating-linear-gradient(90deg,#db2777 0 34px,#ffffff 34px 68px);"></div>
          <div class="{wcls}"></div><div class="shop-door"></div>
        </div>
      </div>"""


def city_skyline_html(dim=False):
    col = "#1e293b" if dim else "#64748b"
    heights = [220, 340, 270, 420, 310, 390, 260, 440, 320, 290, 360]
    bars = "".join(
        f'<div class="city-bldg" style="width:120px; height:{h}px; background:{col};"></div>'
        for h in heights
    )
    return f'      <div class="city-silhouette">{bars}</div>'


def bg_html(sid, cam_cls, cfg):
    mode = cfg.get("bg_mode", "day_street")
    if mode == "dim_spot":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="sky-dusk-dim"></div>
{city_skyline_html(dim=True)}
{street_shops_html(dim=True)}
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}">
      <div class="sidewalk-floor-dim"></div>
    </div>"""
    if mode == "dusk_city":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="sky-dusk-city"></div>
{city_skyline_html(dim=True)}
{street_shops_html(warm=True, dim=True)}
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}">
      <div class="road-strip"><div class="road-dash" style="left:80px;"></div><div class="road-dash" style="left:420px;"></div><div class="road-dash" style="left:760px;"></div><div class="road-dash" style="left:1100px;"></div></div>
      <div class="curb-line"></div>
      <div class="sidewalk-floor-dim"></div>
    </div>"""
    if mode == "cornell":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-cornell"></div>
      <div class="classroom-win" style="left:-20px;"></div>
      <div class="classroom-win" style="right:-20px;"></div>
      <div class="chalkboard"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}">
      <div class="classroom-floor"></div>
    </div>"""
    if mode == "golden":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="sky-golden"></div>
      <div class="sun-orb"></div>
{city_skyline_html(dim=False)}
{street_shops_html(warm=True)}
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}">
      <div class="sidewalk-floor-gold"></div>
      <div class="crosswalk-band"></div>
    </div>"""
    if mode == "bus_street":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="sky-day"></div>
      <div class="cloud-soft" style="left:80px; top:140px; width:240px; height:64px;"></div>
      <div class="cloud-soft" style="right:110px; top:200px; width:260px; height:68px;"></div>
{street_shops_html(warm=False)}
      <div class="bus-sign"><div class="bus-sign-top">BUS</div></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}">
      <div class="road-strip"><div class="road-dash" style="left:60px;"></div><div class="road-dash" style="left:420px;"></div><div class="road-dash" style="left:780px;"></div><div class="road-dash" style="left:1140px;"></div></div>
      <div class="curb-line"></div>
      <div class="sidewalk-floor"></div>
    </div>"""
    # default day_street
    return f"""    <div id="{sid}-far" class="layer">
      <div class="sky-day"></div>
      <div class="cloud-soft" style="left:90px; top:130px; width:240px; height:60px;"></div>
      <div class="cloud-soft" style="right:80px; top:185px; width:280px; height:70px;"></div>
{street_shops_html(warm=False)}
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}">
      <div class="sidewalk-floor"></div>
      <div class="crosswalk-band"></div>
    </div>"""


SCENE_CONFIGS = {
    "sh01_ecu_coffee_spot": {
        "bg_mode": "dim_spot",
        "origin": "540px 1040px",
        "caption_top": "81.5%",
        "light_html": '    <div class="dim-vignette"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh01_ecu_coffee_spot-mid", {{ scale: 1.18, y: -30 }}, {{ scale: 1.0, y: 0, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh01_ecu_coffee_spot-floor", {{ scale: 1.18, y: -30 }}, {{ scale: 1.0, y: 0, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh01_ecu_coffee_spot-far", {{ scale: 1.06 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);""",
    },
    "sh02_pov_street_paradox": {
        "bg_mode": "day_street",
        "origin": "540px 1100px",
        "caption_top": "81.5%",
        "fg_html": '    <div id="sh02-fg-lamp" class="fg-lamppost" style="left: -18px;"></div>\n    <div id="sh02-fg-leaf" class="fg-leaf" style="right:-70px; top:-60px; width:340px; height:240px;"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh02_pov_street_paradox-far", {{ x: -24 }}, {{ x: 18, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh02_pov_street_paradox-floor", {{ x: -46 }}, {{ x: 34, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh02_pov_street_paradox-mid", {{ x: -46 }}, {{ x: 34, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh02-fg-lamp", {{ x: -95 }}, {{ x: 65, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh02-fg-leaf", {{ x: -55 }}, {{ x: 40, duration: {d:.3f}, ease: "none" }}, 0);""",
    },
    "sh03_panic_track_side": {
        "bg_mode": "day_street",
        "origin": "540px 1040px",
        "caption_top": "81.5%",
        "fg_html": '    <div id="sh03-fg-lamp" class="fg-lamppost" style="left: 980px;"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh03_panic_track_side-far", {{ x: 140 }}, {{ x: -160, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh03_panic_track_side-floor", {{ x: 240 }}, {{ x: -260, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh03-fg-lamp", {{ x: 180 }}, {{ x: -1240, duration: {d:.3f}, ease: "none" }}, 0);""",
    },
    "sh04_ots_imagined_eyes": {
        "bg_mode": "dim_spot",
        "origin": "460px 1040px",
        "caption_top": "82%",
        "light_html": '    <div class="dim-vignette"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh04_ots_imagined_eyes-mid", {{ scale: 1.0 }}, {{ scale: 1.09, duration: {d:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#sh04_ots_imagined_eyes-floor", {{ scale: 1.0 }}, {{ scale: 1.09, duration: {d:.3f}, ease: "power1.inOut" }}, 0);""",
    },
    "sh05_kinh_enters_ms": {
        "bg_mode": "day_street",
        "origin": "540px 1080px",
        "caption_top": "81.5%",
        "fg_html": '    <div id="sh05-fg-pot" class="fg-pot" style="right:-105px; bottom:-55px;"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh05_kinh_enters_ms-far", {{ x: 22 }}, {{ x: -12, duration: {d:.3f}, ease: "power1.out" }}, 0);
    tl.fromTo("#sh05-fg-pot", {{ x: 60 }}, {{ x: -25, duration: {d:.3f}, ease: "power1.out" }}, 0);""",
    },
    "sh06_cornell_doorway_ws": {
        "bg_mode": "cornell",
        "origin": "540px 960px",
        "caption_top": "82%",
        "script": lambda d: f"""
    tl.fromTo("#sh06_cornell_doorway_ws-mid", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh06_cornell_doorway_ws-floor", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);""",
    },
    "sh07_room_guess_50": {
        "bg_mode": "cornell",
        "origin": "540px 920px",
        "caption_top": "82%",
        "script": lambda d: f"""
    tl.fromTo("#sh07_room_guess_50-mid", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#sh07_room_guess_50-floor", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#sh07_room_guess_50-far", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power1.inOut" }}, 0);""",
    },
    "sh08_room_reality_25": {
        "bg_mode": "cornell",
        "origin": "540px 920px",
        "caption_top": "82%",
        "script": lambda d: f"""
    tl.fromTo("#sh08_room_reality_25-mid", {{ scale: 1.04 }}, {{ scale: 1.11, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh08_room_reality_25-floor", {{ scale: 1.04 }}, {{ scale: 1.11, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh08_room_reality_25-far", {{ scale: 1.04 }}, {{ scale: 1.11, duration: {d:.3f}, ease: "power2.out" }}, 0);""",
    },
    "sh09_spotlight_slam_cu": {
        "bg_mode": "dim_spot",
        "origin": "540px 900px",
        "caption_top": "81.5%",
        "overlay_html": '    <div class="marquee-tag" style="top:215px;"><div id="sh09-tag" class="marquee-pill" style="opacity:0;">HIỆU ỨNG SPOTLIGHT</div></div>',
        "light_html": '    <div class="dim-vignette"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh09_spotlight_slam_cu-mid", {{ scale: 1.06, y: 12 }}, {{ scale: 1.0, y: 0, duration: 0.45, ease: "power2.out" }}, 0);
    tl.fromTo("#sh09-tag", {{ opacity: 0, y: -24, scale: 0.85 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(1.8)" }}, 0.40);""",
    },
    "sh10_brain_beam_ecu": {
        "bg_mode": "dim_spot",
        "origin": "540px 1040px",
        "caption_top": "82%",
        "light_html": '    <div class="dim-vignette"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh10_brain_beam_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power1.inOut" }}, 0);""",
    },
    "sh11_ots_bus_reveal": {
        "bg_mode": "bus_street",
        "origin": "540px 1040px",
        "caption_top": "81.5%",
        "script": lambda d: f"""
    tl.fromTo("#sh11_ots_bus_reveal-far", {{ x: 40 }}, {{ x: -42, duration: {d:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#sh11_ots_bus_reveal-floor", {{ x: 64 }}, {{ x: -64, duration: {d:.3f}, ease: "power1.inOut" }}, 0);""",
    },
    "sh12_many_spotlights_ws": {
        "bg_mode": "dusk_city",
        "origin": "540px 1060px",
        "caption_top": "81.5%",
        "script": lambda d: f"""
    tl.fromTo("#sh12_many_spotlights_ws-mid", {{ scale: 1.10 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh12_many_spotlights_ws-floor", {{ scale: 1.10 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh12_many_spotlights_ws-far", {{ scale: 1.04 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);""",
    },
    "sh13_breath_cu": {
        "bg_mode": "golden",
        "origin": "540px 980px",
        "caption_top": "81.5%",
        "light_html": '    <div class="sun-wash-gold"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh13_breath_cu-far", {{ scale: 1.0 }}, {{ scale: 1.04, duration: {d:.3f}, ease: "power1.inOut" }}, 0);""",
    },
    "sh14_confident_stroll_track": {
        "bg_mode": "golden",
        "origin": "540px 1060px",
        "caption_top": "81.5%",
        "fg_html": '    <div id="sh14-fg-lamp" class="fg-lamppost" style="left: 1080px; opacity: 0.90;"></div>',
        "light_html": '    <div class="sun-wash-gold"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh14_confident_stroll_track-far", {{ x: 90 }}, {{ x: -90, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh14_confident_stroll_track-floor", {{ x: 165 }}, {{ x: -165, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh14-fg-lamp", {{ x: 120 }}, {{ x: -1350, duration: 1.55, ease: "none" }}, 0.15);""",
    },
    "sh15_kinh_cu_glasses": {
        "bg_mode": "golden",
        "origin": "540px 940px",
        "caption_top": "81.5%",
        "light_html": '    <div class="sun-wash-gold"></div>',
        "script": lambda d: """""",
    },
    "sh16_sunset_duo_end": {
        "bg_mode": "golden",
        "origin": "540px 1020px",
        "caption_top": "81.5%",
        "overlay_html": '    <div class="marquee-tag" style="top:210px;"><div id="sh16-q" class="sky-question" style="opacity:0;">BẠN TỪNG NGẠI CHUYỆN GÌ?</div></div>',
        "light_html": '    <div class="sun-wash-gold"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh16_sunset_duo_end-mid", {{ scale: 1.07 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh16_sunset_duo_end-floor", {{ scale: 1.07 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh16-q", {{ opacity: 0, y: 18, scale: 0.85 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(1.8)" }}, 0.40);""",
    },
}


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "audio":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="warm", target_total=51.5, explicit_splits=EXPLICIT_SPLITS
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#10172b", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
    elif cmd == "all":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="warm", target_total=51.5, explicit_splits=EXPLICIT_SPLITS
        )
        build_hyperframes_project(
            EP_DIR, TITLE, "#10172b", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
