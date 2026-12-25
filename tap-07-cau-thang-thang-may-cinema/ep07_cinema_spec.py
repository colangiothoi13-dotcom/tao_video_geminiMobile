import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-07-cau-thang-thang-may-cinema"
TITLE = "Hội Người Que — Tập 07 (Cinema 2.5D): Leo 4 tầng lại nhanh hơn thang máy?"

# 15 cinematic shots sliced cleanly across the 4 original expressive Sulafat takes!
# Zero floating white explanation cards; diagrams live INSIDE the building/door seam.
SEGMENTS = [
    {
        "id": "seg1_ngacnhien",
        "style": "Kể ngạc nhiên, nhịp gọn, lên giọng ở câu hỏi",
        "scenes": [
            {
                "id": "sh01_low_wait",
                "clauses": [
                    {
                        "text": "Kính bấm thang máy hiện đại lại phải đứng chờ mỏi chân,",
                        "subs": ["Kính bấm thang máy hiện đại", "lại phải đứng chờ mỏi chân,"],
                    },
                ],
            },
            {
                "id": "sh02_ots_stair_win",
                "clauses": [
                    {
                        "text": "còn Cô Sáu leo bộ bốn tầng lại tới trước. Sao vô lý vậy?",
                        "subs": ["còn Cô Sáu leo bộ bốn tầng lại tới trước.", "Sao vô lý vậy?"],
                    },
                ],
            },
            {
                "id": "sh03_lobby_wide",
                "clauses": [
                    {
                        "text": "Sáng thứ hai đông nghịt, cả hai cùng từ tầng một lên tầng bốn.",
                        "subs": ["Sáng thứ hai đông nghịt,", "cả hai cùng từ tầng một lên tầng bốn."],
                    },
                ],
            },
            {
                "id": "sh04_split_choice",
                "clauses": [
                    {
                        "text": "Kính tự tin bấm thang máy, còn Cô Sáu rẽ ngay sang cầu thang bộ.",
                        "subs": ["Kính tự tin bấm thang máy,", "còn Cô Sáu rẽ ngay sang cầu thang bộ."],
                    },
                ],
            },
        ],
    },
    {
        "id": "seg2_tomo",
        "style": "Kể tò mò, nhịp gọn, nhấn chỗ bất ngờ",
        "scenes": [
            {
                "id": "sh05_stair_track_low",
                "clauses": [
                    {
                        "text": "Cô Sáu bước đều từng bậc thoăn thoắt không nghỉ,",
                        "subs": ["Cô Sáu bước đều từng bậc", "thoăn thoắt không nghỉ,"],
                    },
                ],
            },
            {
                "id": "sh06_cabin_interior",
                "clauses": [
                    {
                        "text": "trong khi thang máy Kính cứ dừng đón ở tầng hai rồi tầng ba.",
                        "subs": ["trong khi thang máy Kính cứ dừng đón", "ở tầng hai rồi tầng ba."],
                    },
                ],
            },
            {
                "id": "sh07_door_open_ots",
                "clauses": [
                    {
                        "text": "Cửa thang tầng bốn vừa mở, Kính thấy Cô Sáu đã vẫy tay chờ sẵn!",
                        "subs": ["Cửa thang tầng bốn vừa mở,", "Kính thấy Cô Sáu đã vẫy tay chờ sẵn!"],
                    },
                ],
            },
            {
                "id": "sh08_time_gap_cu",
                "clauses": [
                    {
                        "text": "Chênh nhau tận hơn một phút đồng hồ!",
                        "subs": ["Chênh nhau tận hơn", "một phút đồng hồ!"],
                    },
                ],
            },
        ],
    },
    {
        "id": "seg3_giaithich",
        "style": "Giải thích chắc chắn, nhịp gọn, nhấn đối lập",
        "scenes": [
            {
                "id": "sh09_cross_section_tower",
                "clauses": [
                    {
                        "text": "Đây là bẫy thời gian chờ trong giờ cao điểm.",
                        "subs": ["Đây là bẫy thời gian chờ", "trong giờ cao điểm."],
                    },
                    {
                        "text": "Thang chạy nhanh nhưng mất giờ gọi cabin và dừng đón từng tầng.",
                        "subs": ["Thang chạy nhanh nhưng mất giờ gọi cabin", "và dừng đón từng tầng."],
                    },
                ],
            },
            {
                "id": "sh10_ecu_door_timer",
                "clauses": [
                    {
                        "text": "Mỗi lần dừng mở đóng tốn thêm hai mươi giây,",
                        "subs": ["Mỗi lần dừng mở đóng", "tốn thêm hai mươi giây,"],
                    },
                ],
            },
            {
                "id": "sh11_split_floor_race",
                "clauses": [
                    {
                        "text": "nên dưới năm tầng, leo bộ thẳng một mạch lại nhanh hơn hẳn!",
                        "subs": ["nên dưới năm tầng,", "leo bộ thẳng một mạch lại nhanh hơn hẳn!"],
                    },
                ],
            },
        ],
    },
    {
        "id": "seg4_meoket",
        "style": "Chia sẻ mẹo hào hứng, nhịp gọn, chậm ấm vui vẻ ở cuối",
        "scenes": [
            {
                "id": "sh12_stair_pov_sun",
                "clauses": [
                    {
                        "text": "Lần sau đi từ tầng bốn trở xuống giờ cao điểm,",
                        "subs": ["Lần sau đi từ tầng bốn trở xuống", "giờ cao điểm,"],
                    },
                ],
            },
            {
                "id": "sh13_stairs_duo_track",
                "clauses": [
                    {
                        "text": "cứ chọn cầu thang bộ vừa nhanh gọn, vừa tập thể dục khỏe chân!",
                        "subs": ["cứ chọn cầu thang bộ vừa nhanh gọn,", "vừa tập thể dục khỏe chân!"],
                    },
                ],
            },
            {
                "id": "sh14_kinh_cu_glasses",
                "clauses": [
                    {
                        "text": "Kính đẩy gọng kính gật gù bái phục,",
                        "subs": ["Kính đẩy gọng kính gật gù bái phục,"],
                    },
                ],
            },
            {
                "id": "sh15_cosau_warm_end",
                "clauses": [
                    {
                        "text": "Cô Sáu chống cằm cười đầy tâm đắc.",
                        "subs": ["Cô Sáu chống cằm cười đầy tâm đắc."],
                    },
                    {
                        "text": "Bạn thường chọn leo bộ hay chờ thang máy?",
                        "subs": ["Bạn thường chọn leo bộ", "hay chờ thang máy?"],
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

# Exact measured silence pauses inside the 4 original Sulafat takes
EXPLICIT_SPLITS = {
    "seg1_ngacnhien": [3.347, 7.455, 11.464],
    "seg2_tomo":      [2.993, 7.057, 11.918],
    "seg3_giaithich": [7.056, 9.835],
    "seg4_meoket":    [2.798, 7.263, 9.824],
}


def sfx_plan(sc):
    return [
        ("tick.wav",    sc["sh01_low_wait"]["start"] + 0.55, 0.48),
        ("buzz.wav",    sc["sh01_low_wait"]["start"] + 1.85, 0.38),
        ("ding.wav",    sc["sh02_ots_stair_win"]["start"] + 1.45, 0.44),
        ("whoosh.wav",  sc["sh03_lobby_wide"]["start"] + 0.05, 0.32),
        ("tick.wav",    sc["sh04_split_choice"]["start"] + 1.05, 0.50),
        ("tick.wav",    sc["sh05_stair_track_low"]["start"] + 0.55, 0.34),
        ("tick.wav",    sc["sh05_stair_track_low"]["start"] + 1.35, 0.34),
        ("ding.wav",    sc["sh06_cabin_interior"]["start"] + 0.70, 0.44),
        ("ding.wav",    sc["sh06_cabin_interior"]["start"] + 2.15, 0.44),
        ("ding.wav",    sc["sh07_door_open_ots"]["start"] + 0.35, 0.54),
        ("sparkle.wav", sc["sh07_door_open_ots"]["start"] + 2.15, 0.42),
        ("whoosh.wav",  sc["sh08_time_gap_cu"]["start"] + 0.15, 0.42),
        ("pop.wav",     sc["sh09_cross_section_tower"]["start"] + 0.55, 0.38),
        ("tick.wav",    sc["sh10_ecu_door_timer"]["start"] + 0.60, 0.44),
        ("chime.wav",   sc["sh11_split_floor_race"]["start"] + 2.10, 0.48),
        ("sparkle.wav", sc["sh12_stair_pov_sun"]["start"] + 0.55, 0.36),
        ("tick.wav",    sc["sh13_stairs_duo_track"]["start"] + 0.90, 0.32),
        ("tick.wav",    sc["sh14_kinh_cu_glasses"]["start"] + 0.72, 0.46),
        ("ding.wav",    sc["sh15_cosau_warm_end"]["start"] + 1.55, 0.36),
        ("sparkle.wav", sc["sh15_cosau_warm_end"]["start"] + 3.10, 0.46),
    ]


THEME_CSS = """
    /* === COOL FLUORESCENT ELEVATOR WORLD === */
    .wall-cool {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #94a3b8 0%, #cbd5e1 46%, #b8c4d4 100%);
    }
    .wall-cool-dark {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #1e293b 0%, #334155 52%, #1f2937 100%);
    }
    .wall-warm-stair {
      position: absolute; inset: -160px;
      background: linear-gradient(160deg, #fef3c7 0%, #fde68a 42%, #f5d7a3 100%);
    }
    .wall-lobby-mix {
      position: absolute; inset: -160px;
      background: linear-gradient(90deg, #b8c6d8 0%, #d8e1eb 48%, #f8e3b8 78%, #fcd99b 100%);
    }
    .wall-tower-sky {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #7dd3fc 0%, #bae6fd 58%, #e0f2fe 100%);
    }
    .sun-beam-diag {
      position: absolute; left: -120px; top: -180px; width: 1320px; height: 2280px;
      background: linear-gradient(122deg, rgba(255,247,205,0.52) 0%, rgba(255,235,160,0.22) 34%, rgba(255,255,255,0) 60%);
    }
    .cool-beam-top {
      position: absolute; left: 0; top: 0; width: 1080px; height: 1100px;
      background: radial-gradient(ellipse at 50% 0%, rgba(186,230,253,0.45) 0%, rgba(186,230,253,0) 70%);
    }
    /* Foreground silhouettes for real depth parallax */
    .fg-pillar {
      position: absolute; top: -80px; width: 155px; height: 2080px;
      background: linear-gradient(90deg, #334155 0%, #475569 75%, #1e293b 100%);
      border-left: 6px solid #0f172a; border-right: 6px solid #0f172a;
      box-shadow: 0 0 36px rgba(15,23,42,0.35);
    }
    .fg-railing-diag {
      position: absolute; left: -240px; width: 1680px; height: 22px;
      background: linear-gradient(180deg, #334155, #0f172a);
      border-top: 3px solid #64748b;
      transform: rotate(-29deg);
      box-shadow: 0 12px 24px rgba(0,0,0,0.28);
    }
    .fg-baluster {
      position: absolute; width: 16px; height: 780px;
      background: linear-gradient(90deg, #1e293b, #475569, #0f172a);
      border-radius: 6px;
    }
    .vignette-soft {
      position: absolute; inset: 0;
      background: radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 56%, rgba(15,23,42,0.28) 100%);
    }
    /* Small in-world label styling (NEVER floating white slide boxes!) */
    .floor-tile-strip {
      position: absolute; left: -240px; top: 1340px; width: 1600px; height: 760px;
      background: linear-gradient(180deg, #9ca3af 0%, #cbd5e1 35%, #94a3b8 100%);
      border-top: 10px solid #64748b;
    }
    .warm-landing-floor {
      position: absolute; left: -240px; top: 1340px; width: 1600px; height: 760px;
      background: linear-gradient(180deg, #d6b58b 0%, #e7cda9 42%, #c9a170 100%);
      border-top: 10px solid #9a7043;
    }
    .window-tall {
      position: absolute; background: linear-gradient(180deg, #bae6fd 0%, #fffbeb 100%);
      border: 14px solid #ffffff; border-radius: 18px;
      box-shadow: 0 0 60px rgba(254,240,138,0.65), inset 0 0 28px rgba(255,255,255,0.8);
    }
    .win-bar-h { position: absolute; left: 0; right: 0; height: 12px; background: #e2e8f0; }
    .win-bar-v { position: absolute; top: 0; bottom: 0; width: 12px; background: #e2e8f0; }
"""


def bg_html(sid, cam_cls, cfg):
    kind = cfg.get("bg_kind", "cool")
    if kind == "low_wait":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-cool"></div>
      <div style="position:absolute;left:95px;top:240px;width:890px;height:1120px;background:#334155;border:16px solid #1e293b;border-bottom:none;border-radius:16px 16px 0 0;">
        <div style="position:absolute;left:18px;top:18px;width:414px;height:1084px;background:linear-gradient(90deg,#64748b,#cbd5e1,#94a3b8);border-right:6px solid #1e293b;"></div>
        <div style="position:absolute;right:18px;top:18px;width:414px;height:1084px;background:linear-gradient(90deg,#94a3b8,#cbd5e1,#64748b);border-left:6px solid #1e293b;"></div>
      </div>
      <div class="cool-beam-top"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}">
      <div class="floor-tile-strip" style="top:1352px;"></div>
    </div>"""

    if kind == "stair_win":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-warm-stair"></div>
      <div class="window-tall" style="left:60px;top:160px;width:390px;height:820px;">
        <div class="win-bar-h" style="top:33%;"></div>
        <div class="win-bar-h" style="top:66%;"></div>
        <div class="win-bar-v" style="left:50%;"></div>
      </div>
      <div class="sun-beam-diag"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}">
      <div class="warm-landing-floor" style="top:1280px;"></div>
    </div>"""

    if kind == "lobby_wide":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-lobby-mix"></div>
      <div style="position:absolute;left:40px;top:450px;width:420px;height:900px;background:#475569;border:12px solid #1e293b;border-bottom:none;">
        <div style="position:absolute;left:12px;top:12px;width:190px;height:876px;background:linear-gradient(90deg,#94a3b8,#cbd5e1);border-right:4px solid #334155;"></div>
        <div style="position:absolute;right:12px;top:12px;width:190px;height:876px;background:linear-gradient(90deg,#cbd5e1,#94a3b8);border-left:4px solid #334155;"></div>
      </div>
      <div style="position:absolute;left:735px;top:370px;width:420px;height:980px;background:linear-gradient(180deg,#fef08a 0%,#fde68a 60%,#e7cda9 100%);border:14px solid #9a7043;border-bottom:none;border-radius:190px 190px 0 0;">
      </div>
      <div style="position:absolute;left:140px;top:345px;padding:10px 24px;background:#1e293b;color:#38bdf8;border:5px solid #0f172a;border-radius:12px;font-size:32px;font-weight:800;">THANG MÁY</div>
      <div style="position:absolute;left:815px;top:270px;padding:10px 24px;background:#16a34a;color:#ffffff;border:5px solid #14532d;border-radius:12px;font-size:32px;font-weight:800;">THANG BỘ ↗</div>
      <div class="sun-beam-diag" style="left:480px;opacity:0.75;"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}">
      <div class="floor-tile-strip" style="background:linear-gradient(90deg,#b0bcc9 0%,#d1d9e3 55%,#dfcaa8 100%);"></div>
    </div>"""

    if kind == "ecu_button":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-lobby-mix"></div>
      <div style="position:absolute;left:670px;top:260px;width:460px;height:1220px;background:linear-gradient(180deg,#fef08a 0%,#fde68a 55%,#e7cda9 100%);border:16px solid #9a7043;border-bottom:none;border-radius:200px 200px 0 0;"></div>
      <div style="position:absolute;left:0;top:240px;width:620px;height:1260px;background:linear-gradient(90deg,#64748b,#cbd5e1);border-right:10px solid #1e293b;"></div>
      <div class="sun-beam-diag" style="left:520px;opacity:0.8;"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}">
      <div class="floor-tile-strip" style="top:1440px;"></div>
    </div>"""

    if kind == "stair_track":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-warm-stair"></div>
      <div class="window-tall" style="left:80px;top:210px;width:290px;height:620px;">
        <div class="win-bar-h" style="top:50%;"></div>
        <div class="win-bar-v" style="left:50%;"></div>
      </div>
      <div class="window-tall" style="left:690px;top:40px;width:290px;height:560px;">
        <div class="win-bar-h" style="top:50%;"></div>
        <div class="win-bar-v" style="left:50%;"></div>
      </div>
      <div class="sun-beam-diag"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""

    if kind == "cabin":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-cool-dark"></div>
      <div style="position:absolute;left:90px;top:160px;width:900px;height:1320px;background:linear-gradient(180deg,#64748b 0%,#94a3b8 38%,#475569 100%);border:14px solid #1e293b;border-radius:10px;">
        <div style="position:absolute;left:180px;top:28px;width:540px;height:26px;background:#e0f2fe;border-radius:12px;box-shadow:0 0 60px rgba(186,230,253,0.95);"></div>
        <div style="position:absolute;left:320px;top:0;width:8px;height:1320px;background:#334155;"></div>
        <div style="position:absolute;right:320px;top:0;width:8px;height:1320px;background:#334155;"></div>
        <div style="position:absolute;left:40px;right:40px;top:920px;height:26px;background:linear-gradient(180deg,#e2e8f0,#94a3b8);border:4px solid #1e293b;border-radius:12px;"></div>
      </div>
      <div class="cool-beam-top"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}">
      <div style="position:absolute;left:-80px;top:1430px;width:1240px;height:620px;background:linear-gradient(180deg,#334155,#0f172a);"></div>
    </div>"""

    if kind == "ots_open":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-warm-stair"></div>
      <div class="window-tall" style="left:610px;top:140px;width:360px;height:780px;">
        <div class="win-bar-h" style="top:33%;"></div>
        <div class="win-bar-h" style="top:66%;"></div>
        <div class="win-bar-v" style="left:50%;"></div>
      </div>
      <div style="position:absolute;left:110px;top:300px;padding:14px 32px;background:#16a34a;color:#ffffff;border:8px solid #14532d;border-radius:18px;font-size:66px;font-weight:800;box-shadow:0 10px 0 rgba(0,0,0,0.18);">T4</div>
      <div class="sun-beam-diag" style="left:160px;"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}">
      <div class="warm-landing-floor" style="top:1270px;"></div>
    </div>"""

    if kind == "tower":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-tower-sky"></div>
      <div style="position:absolute;left:70px;top:85px;width:150px;height:52px;background:rgba(255,255,255,0.88);border-radius:999px;"></div>
      <div style="position:absolute;right:80px;top:125px;width:190px;height:58px;background:rgba(255,255,255,0.88);border-radius:999px;"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"></div>"""

    if kind == "ecu_doors":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-cool-dark"></div>
      <div style="position:absolute;left:160px;top:120px;width:760px;height:1420px;background:linear-gradient(180deg,#fef3c7,#fde68a);"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}">
      <div style="position:absolute;left:-100px;top:1520px;width:1280px;height:520px;background:#1e293b;"></div>
    </div>"""

    if kind == "t4_end":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-warm-stair"></div>
      <div class="window-tall" style="left:595px;top:150px;width:410px;height:860px;">
        <div class="win-bar-h" style="top:34%;"></div>
        <div class="win-bar-h" style="top:68%;"></div>
        <div class="win-bar-v" style="left:50%;"></div>
      </div>
      <div style="position:absolute;left:60px;top:405px;width:390px;height:945px;background:#1e293b;border:12px solid #0f172a;border-bottom:none;">
        <div style="position:absolute;inset:12px;background:linear-gradient(180deg,#334155,#0f172a);"></div>
      </div>
      <div style="position:absolute;left:185px;top:305px;padding:10px 26px;background:#0f172a;color:#ef4444;border:6px solid #334155;border-radius:12px;font-size:38px;font-weight:800;">T4 ●</div>
      <div class="sun-beam-diag" style="left:210px;"></div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}">
      <div class="warm-landing-floor" style="top:1340px;"></div>
    </div>"""

    return f'    <div id="{sid}-far" class="layer"><div class="wall-warm-stair"></div></div><div id="{sid}-floor" class="layer {cam_cls}"></div>'


# Single cohesive handrail + balusters container (all balusters terminate cleanly AT the rail bar — zero protruding tops!)
def handrail_assembly_html(top_px, left_px=-240, deg=-32):
    bars = "".join(
        f'<div style="position:absolute;left:{x}px;top:18px;width:16px;height:680px;background:linear-gradient(90deg,#1e293b,#475569,#0f172a);border-radius:4px;"></div>'
        for x in range(80, 1760, 180)
    )
    return (
        f'<div style="position:absolute;left:{left_px}px;top:{top_px}px;width:1860px;height:700px;'
        f'transform-origin:50% 0%;transform:rotate({deg}deg);">'
        f'<div style="position:absolute;left:0;top:0;width:1860px;height:24px;'
        f'background:linear-gradient(180deg,#475569,#0f172a);border-top:3px solid #94a3b8;'
        f'border-radius:10px;box-shadow:0 10px 22px rgba(0,0,0,0.28);"></div>'
        f'{bars}</div>'
    )


BALUSTERS_LOW = handrail_assembly_html(1340, -320, -31)
BALUSTERS_DUO = handrail_assembly_html(1375, -320, -31)

SCENE_CONFIGS = {
    "sh01_low_wait": {
        "bg_kind": "low_wait", "origin": "490px 1040px", "caption_top": "84%",
        "fg_html": '<div class="fg-pillar" style="left:-72px;opacity:0.94;"></div>',
        "light_html": '<div class="vignette-soft"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh01_low_wait-far", {{ y: 20 }}, {{ y: -12, duration: {d:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#sh01_low_wait-mid", {{ scale: 1.0, y: 18 }}, {{ scale: 1.07, y: -14, duration: {d:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#sh01_low_wait-fg", {{ x: 0 }}, {{ x: -45, duration: {d:.3f}, ease: "power1.inOut" }}, 0);""",
    },
    "sh02_ots_stair_win": {
        "bg_kind": "stair_win", "origin": "680px 840px", "caption_top": "83%",
        "light_html": '<div class="vignette-soft" style="opacity:0.45;"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh02_ots_stair_win-far", {{ x: 0 }}, {{ x: -24, duration: {d:.3f}, ease: "power1.out" }}, 0);
    tl.fromTo("#sh02_ots_stair_win-mid", {{ scale: 1.0, x: 18 }}, {{ scale: 1.06, x: -22, duration: {d:.3f}, ease: "power1.out" }}, 0);""",
    },
    "sh03_lobby_wide": {
        "bg_kind": "lobby_wide", "origin": "540px 1040px", "caption_top": "84%",
        "fg_html": '<div class="fg-pillar" style="left:0px;width:130px;opacity:1;"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh03_lobby_wide-far", {{ x: 55 }}, {{ x: -45, duration: {d:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#sh03_lobby_wide-floor", {{ x: 85 }}, {{ x: -75, duration: {d:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#sh03_lobby_wide-mid", {{ x: 90 }}, {{ x: -80, duration: {d:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#sh03_lobby_wide-fg", {{ x: 1120 }}, {{ x: -220, duration: 2.2, ease: "power1.inOut" }}, 0);""",
    },
    "sh04_split_choice": {
        "bg_kind": "ecu_button", "origin": "460px 920px", "caption_top": "83%",
        "light_html": '<div class="vignette-soft" style="opacity:0.5;"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh04_split_choice-far", {{ x: 0 }}, {{ x: -42, duration: {d:.3f}, ease: "power2.inOut" }}, 0);
    tl.fromTo("#sh04_split_choice-mid", {{ scale: 1.06, x: 40 }}, {{ scale: 1.0, x: -50, duration: {d:.3f}, ease: "power2.inOut" }}, 0);""",
    },
    "sh05_stair_track_low": {
        "bg_kind": "stair_track", "origin": "540px 960px", "caption_top": "86%",
        "fg_html": BALUSTERS_LOW,
        "script": lambda d: f"""
    tl.fromTo("#sh05_stair_track_low-far", {{ x: 30, y: -15 }}, {{ x: -38, y: 24, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh05_stair_track_low-mid", {{ x: 0, y: 0 }}, {{ x: -16, y: -12, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh05_stair_track_low-fg", {{ x: 120, y: -55 }}, {{ x: -190, y: 120, duration: {d:.3f}, ease: "none" }}, 0);""",
    },
    "sh06_cabin_interior": {
        "bg_kind": "cabin", "origin": "540px 980px", "caption_top": "85%",
        "light_html": '<div class="vignette-soft"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh06_cabin_interior-mid", {{ scale: 1.0 }}, {{ scale: 1.05, duration: {d:.3f}, ease: "power1.inOut" }}, 0);
    tl.to("#sh06_cabin_interior-mid", {{ y: -10, duration: 0.14, yoyo: true, repeat: 1, ease: "power2.out" }}, 0.72);
    tl.to("#sh06_cabin_interior-mid", {{ y: -10, duration: 0.14, yoyo: true, repeat: 1, ease: "power2.out" }}, 2.15);""",
    },
    "sh07_door_open_ots": {
        "bg_kind": "ots_open", "origin": "560px 940px", "caption_top": "84%",
        "light_html": '<div class="vignette-soft" style="opacity:0.42;"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh07_door_open_ots-far", {{ scale: 1.08 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh07_door_open_ots-mid", {{ scale: 1.0 }}, {{ scale: 1.06, duration: {d:.3f}, ease: "power2.out" }}, 0.35);""",
    },
    "sh08_time_gap_cu": {
        "bg_kind": "ots_open", "origin": "520px 840px", "caption_top": "84%",
        "light_html": '<div class="vignette-soft" style="opacity:0.36;"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh08_time_gap_cu-mid", {{ scale: 1.0 }}, {{ scale: 1.04, duration: {d:.3f}, ease: "power1.out" }}, 0);""",
    },
    "sh09_cross_section_tower": {
        "bg_kind": "tower", "origin": "540px 960px", "caption_top": "85%",
        "script": lambda d: f"""
    tl.fromTo("#sh09_cross_section_tower-far", {{ y: 20 }}, {{ y: -25, duration: {d:.3f}, ease: "power1.inOut" }}, 0);
    tl.fromTo("#sh09_cross_section_tower-mid", {{ scale: 1.0, y: 24 }}, {{ scale: 1.04, y: -12, duration: {d:.3f}, ease: "power1.inOut" }}, 0);""",
    },
    "sh10_ecu_door_timer": {
        "bg_kind": "ecu_doors", "origin": "540px 860px", "caption_top": "84%",
        "light_html": '<div class="vignette-soft" style="opacity:0.6;"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh10_ecu_door_timer-mid", {{ scale: 1.0 }}, {{ scale: 1.05, duration: {d:.3f}, ease: "power1.in" }}, 0);""",
    },
    "sh11_split_floor_race": {
        "bg_kind": "tower", "origin": "540px 760px", "caption_top": "85%",
        "script": lambda d: f"""
    tl.fromTo("#sh11_split_floor_race-mid", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power2.out" }}, 0);""",
    },
    "sh12_stair_pov_sun": {
        "bg_kind": "stair_win", "origin": "560px 880px", "caption_top": "83%",
        "fg_html": '<div class="fg-railing-diag" style="top:1280px;left:-120px;transform:rotate(-22deg);"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh12_stair_pov_sun-far", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh12_stair_pov_sun-mid", {{ scale: 1.0 }}, {{ scale: 1.12, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh12_stair_pov_sun-fg", {{ scale: 1.0, x: 0 }}, {{ scale: 1.24, x: -70, duration: {d:.3f}, ease: "power2.out" }}, 0);""",
    },
    "sh13_stairs_duo_track": {
        "bg_kind": "stair_track", "origin": "540px 960px", "caption_top": "86%",
        "fg_html": BALUSTERS_DUO,
        "script": lambda d: f"""
    tl.fromTo("#sh13_stairs_duo_track-far", {{ x: 40, y: -18 }}, {{ x: -45, y: 26, duration: {d:.3f}, ease: "none" }}, 0);
    tl.fromTo("#sh13_stairs_duo_track-fg", {{ x: 140, y: -65 }}, {{ x: -190, y: 120, duration: {d:.3f}, ease: "none" }}, 0);""",
    },
    "sh14_kinh_cu_glasses": {
        "bg_kind": "stair_win", "origin": "540px 880px", "caption_top": "83%",
        "light_html": '<div class="vignette-soft" style="opacity:0.35;"></div>',
        "script": lambda d: """
    // Intentionally locked-off close-up so micro eyes->hand->nod reads cleanly!""",
    },
    "sh15_cosau_warm_end": {
        "bg_kind": "t4_end", "origin": "660px 920px", "caption_top": "84%",
        "light_html": '<div class="vignette-soft" style="opacity:0.30;"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh15_cosau_warm_end-far", {{ scale: 1.02 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power1.out" }}, 0);
    tl.fromTo("#sh15_cosau_warm_end-mid", {{ scale: 1.05 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power1.out" }}, 0);""",
    },
}


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "all"
    if mode in ("audio", "all"):
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="upbeat", target_total=53.5, explicit_splits=EXPLICIT_SPLITS
        )
    if mode in ("hf", "all"):
        build_hyperframes_project(
            EP_DIR, TITLE, "#cbd5e1", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=False
        )
    if mode == "hf_notext":
        build_hyperframes_project(
            EP_DIR, TITLE, "#cbd5e1", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=True
        )
