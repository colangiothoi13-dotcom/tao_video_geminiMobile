import json
import os
import re
import subprocess
import wave
from gtts import gTTS

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FFMPEG = os.environ.get("FFMPEG") or os.path.join(
    ROOT, ".tools", "ffbin", "node_modules", "@ffmpeg-installer", "win32-x64", "ffmpeg.exe"
)
OUT_DIR = os.path.dirname(os.path.abspath(__file__))
AUDIO_DIR = os.path.join(OUT_DIR, "audio_v2")
os.makedirs(AUDIO_DIR, exist_ok=True)

TEMPO = 1.15  # ~1.15x crisp Shorts pacing -> target 48-54s total

# SINGLE SOURCE OF TRUTH: Every clause's spoken text MUST equal " ".join(subs) verbatim!
SCENES = [
    {
        "id": "s1_hook",
        "flashback": False,
        "clauses": [
            {"subs": ["Tếu thề không ăn vụng,", "mà Kính đẩy kính một cái"]},
            {"subs": ["là biết ngay.", "Sao Kính nhìn ra nhanh vậy?"]},
        ],
        "pause_after": 0.20,
    },
    {
        "id": "s2_setup_kinh",
        "flashback": True,
        "clauses": [
            {"subs": ["Năm phút trước,", "Kính đặt đĩa bánh kem lên bàn,"]},
            {"subs": ["rồi ra góc cửa sổ tưới cây."]},
        ],
        "pause_after": 0.16,
    },
    {
        "id": "s3_setup_teu",
        "flashback": True,
        "clauses": [
            {"subs": ["Tếu đi ngang qua,", "rón rén nếm thử một miếng,"]},
            {"subs": ["rồi chén sạch luôn", "không chừa mẩu nào."]},
        ],
        "pause_after": 0.18,
    },
    {
        "id": "s4_confront",
        "flashback": True,
        "clauses": [
            {"subs": ["Kính quay lại, giật mình", "thấy cái đĩa trống trơn,"]},
            {"subs": ["liền hỏi thẳng Tếu", "đĩa bánh đâu rồi."]},
        ],
        "pause_after": 0.18,
    },
    {
        "id": "s5_clue1",
        "flashback": False,
        "clauses": [
            {"subs": ["Tếu vội lắc đầu, nhún vai,", "cố cười thật tươi."]},
            {"subs": ["Nhưng nhìn mắt Tếu xem:", "mắt liếc ngang trước rồi đầu quay theo."]},
        ],
        "pause_after": 0.20,
    },
    {
        "id": "s6_clue2",
        "flashback": False,
        "clauses": [
            {"subs": ["Kính bước tới", "im lặng nhìn chằm chằm."]},
            {"subs": ["Tếu chớp mắt liên tục,", "mồ hôi lấm tấm đầy khả nghi."]},
        ],
        "pause_after": 0.22,
    },
    {
        "id": "s7_reveal",
        "flashback": False,
        "clauses": [
            {"subs": ["Kính chẳng có siêu năng lực", "đọc suy nghĩ đâu."]},
            {"subs": ["Kính đẩy gọng kính lên", "rồi chỉ thẳng vào ngực Tếu."]},
        ],
        "pause_after": 0.18,
    },
    {
        "id": "s8_proof",
        "flashback": False,
        "clauses": [
            {"subs": ["Trên chiếc áo trắng tinh", "vẫn dính nguyên vệt kem vàng,"]},
            {"subs": ["còn mẩu giấy bánh", "thì rơi ngay dưới chân!"]},
        ],
        "pause_after": 0.22,
    },
    {
        "id": "s9_ending",
        "flashback": False,
        "clauses": [
            {"subs": ["Tếu cúi xuống nhìn áo,", "giật mình đứng hình,"]},
            {"subs": ["chỉ biết cười trừ ngại ngùng."], "gap_after": 0.45},
            {"subs": ["Cuối cùng hai đứa bắt tay làm hòa,", "cùng đi mua đĩa bánh mới."]},
        ],
        "pause_after": 0.40,
    },
]


def norm(s):
    return re.sub(r"\s+", " ", s.strip())


def synth_and_measure(text, mp3_path, wav_path):
    if not os.path.exists(mp3_path):
        gTTS(text=text, lang="vi", slow=False).save(mp3_path)
    subprocess.run(
        [
            FFMPEG, "-y", "-hide_banner", "-loglevel", "error",
            "-i", mp3_path,
            "-af", (
                f"silenceremove=start_periods=1:start_silence=0.03:start_threshold=-42dB,"
                f"areverse,silenceremove=start_periods=1:start_silence=0.04:start_threshold=-42dB,areverse,"
                f"atempo={TEMPO},loudnorm=I=-16:TP=-1.5:LRA=11"
            ),
            "-ar", "44100", "-ac", "1", wav_path,
        ],
        check=True,
    )
    with wave.open(wav_path, "rb") as w:
        return w.getnframes() / float(w.getframerate())


def main():
    cursor = 0.0
    scenes_out = []
    subtitles = []
    concat_inputs = []

    for sc in SCENES:
        sc_start = round(cursor, 4)
        sc_clauses = []
        for idx, cl in enumerate(sc["clauses"]):
            subs = cl["subs"]
            spoken = " ".join(subs)
            assert norm(spoken) == norm(" ".join(subs)), "Single source of truth mismatch!"

            cid = f"{sc['id']}_{idx}"
            mp3_p = os.path.join(AUDIO_DIR, f"{cid}.mp3")
            wav_p = os.path.join(AUDIO_DIR, f"{cid}.wav")
            dur = synth_and_measure(spoken, mp3_p, wav_p)
            cl_start = round(cursor, 4)
            cl_end = round(cursor + dur, 4)
            concat_inputs.append({"wav": wav_p, "start": cl_start, "dur": dur})

            # Allocate subtitle cue intervals by spoken character/syllable weight inside exact clause window
            weights = [max(1, len(s.replace(",", "").replace(".", "").split())) for s in subs]
            total_w = sum(weights)
            sub_cur = cl_start
            for si, s in enumerate(subs):
                sd = dur * (weights[si] / total_w)
                s_end = round(cl_end if si == len(subs) - 1 else min(cl_end, sub_cur + sd), 4)
                subtitles.append({
                    "scene": sc["id"],
                    "text": s,
                    "start": round(sub_cur, 4),
                    "end": s_end,
                })
                sub_cur = s_end

            sc_clauses.append({
                "id": cid,
                "text": spoken,
                "subs": subs,
                "start": cl_start,
                "end": cl_end,
                "duration": round(dur, 4),
            })
            gap = cl.get("gap_after", 0.08) if idx < len(sc["clauses"]) - 1 else sc["pause_after"]
            cursor = round(cl_end + gap, 4)

        scenes_out.append({
            "id": sc["id"],
            "flashback": sc["flashback"],
            "start": sc_start,
            "end": round(cursor, 4),
            "duration": round(cursor - sc_start, 4),
            "clauses": sc_clauses,
        })
        print(f"{sc['id']:15s} | {sc_start:6.2f}s -> {cursor:6.2f}s ({cursor - sc_start:5.2f}s)")

    # Verify 100% verbatim match between all spoken clauses and all subtitles
    all_spoken = norm(" ".join(cl["text"] for sc in scenes_out for cl in sc["clauses"]))
    all_subs = norm(" ".join(sub["text"] for sub in subtitles))
    assert all_spoken == all_subs, f"Mismatch!\nSpoken: {all_spoken}\nSubs:   {all_subs}"
    print("VERIFIED: 100% verbatim word-for-word match between voice script and subtitles!")

    # Build continuous voice_full_v2.wav
    SR = 44100
    total_samples = int(round(cursor * SR))
    buf = bytearray(total_samples * 2)
    for item in concat_inputs:
        with wave.open(item["wav"], "rb") as w:
            raw = w.readframes(w.getnframes())
        byte_off = int(round(item["start"] * SR)) * 2
        end_off = min(len(buf), byte_off + len(raw))
        buf[byte_off:end_off] = raw[: end_off - byte_off]

    voice_full = os.path.join(OUT_DIR, "voice_full_v2.wav")
    with wave.open(voice_full, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(bytes(buf))

    def fmt_srt(sec):
        ms = int(round(sec * 1000))
        h = ms // 3600000
        m = (ms % 3600000) // 60000
        s = (ms % 60000) // 1000
        r = ms % 1000
        return f"{h:02d}:{m:02d}:{s:02d},{r:03d}"

    srt_path = os.path.join(OUT_DIR, "tap-01-noi-doi.srt")
    with open(srt_path, "w", encoding="utf-8") as f:
        for i, sub in enumerate(subtitles, 1):
            f.write(f"{i}\n{fmt_srt(sub['start'])} --> {fmt_srt(sub['end'])}\n{sub['text']}\n\n")

    timings = {
        "voice": f"gTTS vi @ {TEMPO}x",
        "total_duration": round(cursor, 4),
        "total_frames_30fps": round(cursor * 30),
        "scenes": scenes_out,
        "subtitles": subtitles,
    }
    with open(os.path.join(OUT_DIR, "timings_v2.json"), "w", encoding="utf-8") as f:
        json.dump(timings, f, ensure_ascii=False, indent=2)

    print(f"\nTOTAL V2: {timings['total_duration']:.2f}s ({timings['total_frames_30fps']} frames @ 30fps)")


if __name__ == "__main__":
    main()
