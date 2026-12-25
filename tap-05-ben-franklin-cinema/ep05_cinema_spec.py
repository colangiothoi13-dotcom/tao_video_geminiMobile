import os
import sys

EP_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(EP_DIR)
sys.path.insert(0, ROOT)

from lib_ep_v3.sulafat_tts import build_episode_audio_and_timings
from lib_ep_v3.hf_builder import build_hyperframes_project

EP_SLUG = "tap-05-ben-franklin-cinema"
TITLE = "Hội Người Que — Tập 05 (Cinema 2.5D): Nhờ 1 việc nhỏ, người lạ tự quý bạn?"

# Exact 100% verbatim transcript from tap-05-ben-franklin.srt!
SEGMENTS = [
    {
        "id": "seg1_ngacnhien", "style": "Kể ngạc nhiên, lên giọng ở câu hỏi",
        "scenes": [
            {"id": "sh01_milktea_reject_ots", "clauses": [{"text": "Tếu tặng trà sữa cả tuần mà Na vẫn né tránh,", "subs": ["Tếu tặng trà sữa cả tuần", "mà Na vẫn né tránh,"]}]},
            {"id": "sh02_redpen_flip_cu", "clauses": [{"text": "vừa đổi sang nhờ mượn cây bút lại thân ngay.", "subs": ["vừa đổi sang nhờ mượn cây bút", "lại thân ngay."]}]},
            {"id": "sh03_cafe_question_ws", "clauses": [{"text": "Sao vô lý vậy?", "subs": ["Sao vô lý vậy?"]}]},
            {"id": "sh04_last_week_gifts", "clauses": [
                {"text": "Tuần trước, Tếu mua đủ thứ bánh ngọt lấy lòng,", "subs": ["Tuần trước, Tếu mua đủ thứ", "bánh ngọt lấy lòng,"]},
                {"text": "nhưng Na càng ngại ngùng giữ khoảng cách hơn.", "subs": ["nhưng Na càng ngại ngùng", "giữ khoảng cách hơn."]},
            ]},
        ],
    },
    {
        "id": "seg2_tomo", "style": "Kể tò mò, nhịp gọn, nhấn chỗ bất ngờ",
        "scenes": [
            {"id": "sh05_clean_table_ask", "clauses": [{"text": "Hôm nay Tếu thôi tặng quà, chỉ quay sang nhờ nhỏ:", "subs": ["Hôm nay Tếu thôi tặng quà,", "chỉ quay sang nhờ nhỏ:"]}]},
            {"id": "sh06_pen_request_cu", "clauses": [{"text": "Na cho Tếu mượn cây bút đỏ một lát nhé!", "subs": ["Na cho Tếu mượn cây bút đỏ", "một lát nhé!"]}]},
            {"id": "sh07_redpen_handoff_ecu", "clauses": [{"text": "Lạ kỳ thay, vừa đưa bút cho Tếu xong,", "subs": ["Lạ kỳ thay,", "vừa đưa bút cho Tếu xong,"]}]},
            {"id": "sh08_warm_chat_ms", "clauses": [{"text": "Na bỗng cười tươi bắt chuyện rôm rả hẳn lên!", "subs": ["Na bỗng cười tươi", "bắt chuyện rôm rả hẳn lên!"]}]},
        ],
    },
    {
        "id": "seg3_giaithich", "style": "Giải thích chắc chắn, nhịp gọn, nhấn đối lập",
        "scenes": [
            {"id": "sh09_ben_franklin_cu", "clauses": [{"text": "Đây chính là hiệu ứng Ben Franklin trong tâm lý học.", "subs": ["Đây chính là hiệu ứng Ben Franklin", "trong tâm lý học."]}]},
            {"id": "sh10_gift_debt_visual", "clauses": [{"text": "Khi nhận quà từ người lạ, não sẽ thấy mắc nợ và đề phòng.", "subs": ["Khi nhận quà từ người lạ,", "não sẽ thấy mắc nợ và đề phòng."]}]},
            {"id": "sh11_small_favor_flip", "clauses": [{"text": "Ngược lại, khi chính mình giúp ai đó một việc nhỏ,", "subs": ["Ngược lại, khi chính mình", "giúp ai đó một việc nhỏ,"]}]},
            {"id": "sh12_brain_likes_cu", "clauses": [{"text": "não tự nhủ: mình giúp họ, hẳn là mình quý họ rồi!", "subs": ["não tự nhủ: mình giúp họ,", "hẳn là mình quý họ rồi!"]}]},
        ],
    },
    {
        "id": "seg4_meoket", "style": "Chia sẻ mẹo hào hứng, chậm ấm vui vẻ ở cuối",
        "scenes": [
            {"id": "sh13_skip_big_gift", "clauses": [{"text": "Muốn phá băng với người mới, đừng vội tặng quà lớn,", "subs": ["Muốn phá băng với người mới,", "đừng vội tặng quà lớn,"]}]},
            {"id": "sh14_ten_sec_pen_ecu", "clauses": [{"text": "hãy nhờ họ một việc nhỏ mười giây như mượn cây bút!", "subs": ["hãy nhờ họ một việc nhỏ mười giây", "như mượn cây bút!"]}]},
            {"id": "sh15_return_pen_smirk", "clauses": [{"text": "Tếu trả lại bút cười đắc ý, Na chống hông bật cười bắt bài.", "subs": ["Tếu trả lại bút cười đắc ý,", "Na chống hông bật cười bắt bài."]}]},
            {"id": "sh16_cafe_duo_end", "clauses": [{"text": "Bạn có muốn thử mẹo nhỏ này hôm nay không?", "subs": ["Bạn có muốn thử mẹo nhỏ này", "hôm nay không?"]}]},
        ],
    },
]

for _seg in SEGMENTS:
    for _sc in _seg["scenes"]:
        for _cl in _sc["clauses"]:
            assert " ".join(_cl["subs"]) == _cl["text"], f"Mismatch in {_sc['id']}: {_cl}"

EXPLICIT_SPLITS = {
    "seg1_ngacnhien": [3.427, 6.390, 7.809],
    "seg2_tomo":      [3.498, 6.002, 8.828],
    "seg3_giaithich": [3.752, 8.073, 12.596],
    "seg4_meoket":    [3.962, 7.914, 14.047],
}


def sfx_plan(sc):
    return [
        ("buzz.wav",    sc["sh01_milktea_reject_ots"]["start"] + 1.50, 0.40),
        ("ding.wav",    sc["sh02_redpen_flip_cu"]["start"] + 0.55, 0.46),
        ("pop.wav",     sc["sh03_cafe_question_ws"]["start"] + 0.45, 0.40),
        ("tick.wav",    sc["sh06_pen_request_cu"]["start"] + 0.55, 0.36),
        ("sparkle.wav", sc["sh07_redpen_handoff_ecu"]["start"] + 0.70, 0.48),
        ("pop.wav",     sc["sh08_warm_chat_ms"]["start"] + 0.45, 0.40),
        ("chime.wav",   sc["sh09_ben_franklin_cu"]["start"] + 0.35, 0.46),
        ("buzz.wav",    sc["sh10_gift_debt_visual"]["start"] + 0.90, 0.38),
        ("sparkle.wav", sc["sh11_small_favor_flip"]["start"] + 0.85, 0.48),
        ("tick.wav",    sc["sh14_ten_sec_pen_ecu"]["start"] + 0.80, 0.44),
        ("ding.wav",    sc["sh15_return_pen_smirk"]["start"] + 1.20, 0.44),
        ("sparkle.wav", sc["sh16_cafe_duo_end"]["start"] + 0.55, 0.48),
    ]


THEME_CSS = """
    .wall-cafe {
      position: absolute; inset: -160px;
      background: linear-gradient(180deg, #b8d8be 0%, #d4ead8 52%, #e6f2e8 100%);
    }
    .cafe-wainscot {
      position: absolute; left: -240px; top: 960px; width: 1560px; height: 420px;
      background: #c8a27a; border-top: 8px solid #8c6239;
    }
    .cafe-arch-win {
      position: absolute; right: 56px; top: 220px; width: 320px; height: 520px;
      background: linear-gradient(180deg, #bae6fd 0%, #fef3c7 100%);
      border: 14px solid #fffdf7; border-radius: 160px 160px 16px 16px;
      box-shadow: 0 14px 28px rgba(74,50,24,0.16);
    }
    .cafe-shelf {
      position: absolute; left: 56px; top: 340px; width: 340px; height: 18px;
      background: #7c4d2e; border-radius: 6px; border: 4px solid #3f2412;
    }
    .cafe-book { position: absolute; bottom: 18px; width: 32px; height: 84px; border: 3px solid #1f2937; border-radius: 4px; }
    .cafe-floor {
      position: absolute; left: -260px; top: 1210px; width: 1620px; height: 920px;
      background: linear-gradient(180deg, #e7d1b5 0%, #d2b48e 55%, #b8966f 100%);
      border-top: 10px solid #96724c;
    }
    .cafe-table-macro {
      position: absolute; left: -240px; top: 1125px; width: 1560px; height: 960px;
      background: linear-gradient(180deg, #c68b59 0%, #a56c3c 42%, #7f4f24 100%);
      border-top: 14px solid #4a2a12;
    }
    .fg-plant-leaf {
      position: absolute; left: -110px; bottom: -40px; width: 280px; height: 260px;
      border-radius: 50%; background: radial-gradient(circle at 40% 40%, #4d7c0f 0%, #1a2e05 100%);
      opacity: 0.72;
    }
    .cafe-sun {
      position: absolute; inset: -160px;
      background: linear-gradient(135deg, rgba(254,240,138,0.0) 15%, rgba(254,243,199,0.40) 48%, rgba(255,255,255,0) 78%);
    }
    .sky-question {
      padding: 12px 30px; border-radius: 999px;
      background: rgba(255, 250, 232, 0.96); color: #1c1917;
      border: 5px solid #1c1917; font-size: 32px; font-weight: 800;
      box-shadow: 0 8px 0 rgba(28,25,23,0.85);
    }
"""


def bg_html(sid, cam_cls, cfg):
    if cfg.get("bg_mode") == "macro_cafe":
        return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-cafe"></div>
      <div class="cafe-arch-win"></div>
      <div class="cafe-shelf">
        <div class="cafe-book" style="left:28px; background:#ef4444;"></div>
        <div class="cafe-book" style="left:66px; height:72px; background:#3b82f6;"></div>
        <div class="cafe-book" style="left:104px; height:94px; background:#f59e0b;"></div>
      </div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="cafe-table-macro"></div></div>"""
    return f"""    <div id="{sid}-far" class="layer">
      <div class="wall-cafe"></div>
      <div class="cafe-wainscot"></div>
      <div class="cafe-arch-win"></div>
      <div class="cafe-shelf">
        <div class="cafe-book" style="left:28px; background:#ef4444;"></div>
        <div class="cafe-book" style="left:66px; height:72px; background:#3b82f6;"></div>
        <div class="cafe-book" style="left:104px; height:94px; background:#f59e0b;"></div>
      </div>
    </div>
    <div id="{sid}-floor" class="layer {cam_cls}"><div class="cafe-floor"></div></div>"""


SCENE_CONFIGS = {
    "sh01_milktea_reject_ots": {"origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="cafe-sun"></div>', "script": lambda d: f'    tl.fromTo("#sh01_milktea_reject_ots-mid", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power1.inOut" }}, 0);'},
    "sh02_redpen_flip_cu": {"bg_mode": "macro_cafe", "origin": "540px 1060px", "caption_top": "82%", "light_html": '    <div class="cafe-sun"></div>', "script": lambda d: f'    tl.fromTo("#sh02_redpen_flip_cu-mid", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh03_cafe_question_ws": {"origin": "540px 1040px", "caption_top": "82%", "fg_html": '    <div class="fg-plant-leaf"></div>', "light_html": '    <div class="cafe-sun"></div>', "script": lambda d: """"""},
    "sh04_last_week_gifts": {"origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="cafe-sun"></div>', "script": lambda d: """"""},
    "sh05_clean_table_ask": {"origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="cafe-sun"></div>', "script": lambda d: """"""},
    "sh06_pen_request_cu": {"bg_mode": "macro_cafe", "origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="cafe-sun"></div>', "script": lambda d: """"""},
    "sh07_redpen_handoff_ecu": {"bg_mode": "macro_cafe", "origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="cafe-sun"></div>', "script": lambda d: f'    tl.fromTo("#sh07_redpen_handoff_ecu-mid", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {d:.3f}, ease: "power2.out" }}, 0);'},
    "sh08_warm_chat_ms": {"origin": "540px 1020px", "caption_top": "82%", "light_html": '    <div class="cafe-sun"></div>', "script": lambda d: """"""},
    "sh09_ben_franklin_cu": {"origin": "540px 960px", "caption_top": "82%", "light_html": '    <div class="cafe-sun"></div>', "script": lambda d: """"""},
    "sh10_gift_debt_visual": {"bg_mode": "macro_cafe", "origin": "540px 1020px", "caption_top": "82%", "light_html": '    <div class="cafe-sun"></div>', "script": lambda d: """"""},
    "sh11_small_favor_flip": {"bg_mode": "macro_cafe", "origin": "540px 1020px", "caption_top": "82%", "light_html": '    <div class="cafe-sun"></div>', "script": lambda d: """"""},
    "sh12_brain_likes_cu": {"origin": "540px 960px", "caption_top": "82%", "light_html": '    <div class="cafe-sun"></div>', "script": lambda d: """"""},
    "sh13_skip_big_gift": {"bg_mode": "macro_cafe", "origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="cafe-sun"></div>', "script": lambda d: """"""},
    "sh14_ten_sec_pen_ecu": {"bg_mode": "macro_cafe", "origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="cafe-sun"></div>', "script": lambda d: """"""},
    "sh15_return_pen_smirk": {"origin": "540px 1040px", "caption_top": "82%", "light_html": '    <div class="cafe-sun"></div>', "script": lambda d: """"""},
    "sh16_cafe_duo_end": {
        "origin": "540px 1040px", "caption_top": "82%",
        "overlay_html": '    <div class="badge-wrap" style="top:210px;"><div id="sh16-q" class="sky-question" style="opacity:0;">THỬ MẸO NÀY HÔM NAY?</div></div>',
        "light_html": '    <div class="cafe-sun"></div>',
        "script": lambda d: f"""
    tl.fromTo("#sh16_cafe_duo_end-mid", {{ scale: 1.06 }}, {{ scale: 1.0, duration: {d:.3f}, ease: "power2.out" }}, 0);
    tl.fromTo("#sh16-q", {{ opacity: 0, y: 18, scale: 0.85 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(1.8)" }}, 0.35);""",
    },
}


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audio"
    hide_text = "--hide-text" in sys.argv
    if cmd == "audio":
        build_episode_audio_and_timings(
            EP_DIR, EP_SLUG, SEGMENTS, sfx_plan,
            bgm_mode="warm", target_total=54.0, explicit_splits=EXPLICIT_SPLITS
        )
    elif cmd == "hf":
        build_hyperframes_project(
            EP_DIR, TITLE, "#d4ead8", THEME_CSS, bg_html, SCENE_CONFIGS,
            stage_mode="full", hide_text=hide_text
        )
