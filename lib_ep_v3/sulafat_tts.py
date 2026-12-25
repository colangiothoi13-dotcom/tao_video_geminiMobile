import json
import math
import os
import random
import re
import shutil
import struct
import subprocess
import time
import wave

from google import genai
from google.genai import types

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_WIN_FFMPEG = os.path.join(ROOT, ".tools", "ffbin", "node_modules", "@ffmpeg-installer", "win32-x64", "ffmpeg.exe")
FFMPEG = (
    os.environ.get("HYPERFRAMES_FFMPEG_PATH")
    or (_WIN_FFMPEG if os.path.exists(_WIN_FFMPEG) else (shutil.which("ffmpeg") or "ffmpeg"))
)
SR = 44100
MODELS_INLINE_STYLE = ["gemini-3.1-flash-tts-preview", "gemini-2.5-flash-preview-tts"]
MODELS_VERBATIM_ONLY = ["gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts"]
VOICE = "Sulafat"


def fmt_srt(sec):
    ms = int(round(sec * 1000))
    return f"{ms // 3600000:02d}:{(ms % 3600000) // 60000:02d}:{(ms % 60000) // 1000:02d},{ms % 1000:03d}"


def wav_dur(path):
    with wave.open(path, "rb") as w:
        return w.getnframes() / w.getframerate()


def read_wav_i16(path):
    with wave.open(path, "rb") as w:
        raw = w.readframes(w.getnframes())
    return list(struct.unpack(f"<{len(raw)//2}h", raw))


def write_wav_f32(path, samples):
    with wave.open(path, "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        buf = bytearray()
        for s in samples:
            v = max(-1.0, min(1.0, s))
            buf.extend(struct.pack("<h", int(v * 32767)))
        w.writeframes(bytes(buf))


def save_pcm_to_wav(pcm_bytes, out_wav, sr=24000):
    if pcm_bytes[:4] == b"RIFF":
        with open(out_wav, "wb") as f:
            f.write(pcm_bytes)
        return
    with wave.open(out_wav, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm_bytes)


def trim_silence(in_wav, out_wav):
    subprocess.run(
        [
            FFMPEG, "-y", "-hide_banner", "-loglevel", "error",
            "-i", in_wav,
            "-af", "silenceremove=start_periods=1:start_silence=0.04:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_silence=0.04:start_threshold=-42dB,areverse",
            out_wav,
        ],
        check=True,
    )


def analyze_prosody(wav_path):
    with wave.open(wav_path, "rb") as w:
        sr = w.getframerate()
        nch = w.getnchannels()
        raw = w.readframes(w.getnframes())
    samples = struct.unpack(f"<{len(raw)//2}h", raw)
    if nch == 2:
        samples = samples[::2]
    dur = len(samples) / sr
    step = max(1, sr // 8000)
    ds = [samples[i] / 32768.0 for i in range(0, len(samples), step)]
    ds_sr = sr / step

    win = int(0.032 * ds_sr)
    hop = int(0.015 * ds_sr)
    min_lag = int(ds_sr / 420.0)
    max_lag = int(ds_sr / 85.0)

    f0_st, rms_db = [], []
    for start in range(0, len(ds) - win, hop):
        frame = ds[start : start + win]
        rms = math.sqrt(sum(x * x for x in frame) / win + 1e-12)
        db = 20.0 * math.log10(rms + 1e-9)
        if db > -36.0:
            rms_db.append(db)
        if db < -28.0:
            continue
        mean = sum(frame) / win
        z = [x - mean for x in frame]
        r0 = sum(x * x for x in z)
        if r0 < 1e-6:
            continue
        best_r, best_lag = 0.0, 0
        for lag in range(min_lag, min(max_lag, win - 1)):
            c = 0.0
            for j in range(win - lag):
                c += z[j] * z[j + lag]
            r = c / r0
            if r > best_r:
                best_r, best_lag = r, lag
        if best_r >= 0.58 and best_lag > 0:
            f0_st.append(12.0 * math.log2((ds_sr / best_lag) / 100.0))

    f0_st.sort()
    rms_db.sort()
    if len(f0_st) >= 10:
        med_hz = 100.0 * (2.0 ** (f0_st[len(f0_st) // 2] / 12.0))
        span = f0_st[int(0.90 * len(f0_st))] - f0_st[int(0.10 * len(f0_st))]
        mean_st = sum(f0_st) / len(f0_st)
        std_st = math.sqrt(sum((x - mean_st) ** 2 for x in f0_st) / len(f0_st))
    else:
        med_hz, span, std_st = 0.0, 0.0, 0.0
    dyn_db = (rms_db[int(0.90 * len(rms_db))] - rms_db[int(0.15 * len(rms_db))]) if len(rms_db) >= 10 else 0.0

    res = subprocess.run(
        [FFMPEG, "-hide_banner", "-i", wav_path, "-af", "silencedetect=noise=-34dB:d=0.14", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    pauses = []
    cur_start = None
    for line in res.stderr.splitlines():
        m1 = re.search(r"silence_start:\s*([0-9.]+)", line)
        m2 = re.search(r"silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)", line)
        if m1:
            cur_start = float(m1.group(1))
        elif m2 and cur_start is not None:
            pauses.append({
                "start": round(cur_start, 3),
                "end": round(float(m2.group(1)), 3),
                "mid": round((cur_start + float(m2.group(1))) / 2.0, 3),
                "dur": round(float(m2.group(2)), 3),
            })
            cur_start = None

    return {
        "dur": round(dur, 3),
        "median_f0_hz": round(med_hz, 1),
        "f0_std_st": round(std_st, 2),
        "f0_span_p10_p90_st": round(span, 2),
        "rms_dyn_db": round(dyn_db, 1),
        "verdict": "EXPRESSIVE" if (std_st >= 2.2 and span >= 5.0) else "FLAT_CHECK",
        "pauses": pauses,
    }


def record_episode_takes(ep_dir, segments, only_ids=None, pause_sec=4.0, prefer_inline_only=False, force_model=None):
    """Record 4 continuous Sulafat takes into <ep_dir>/sulafat_takes/ with backoff retry."""
    takes_dir = os.path.join(ep_dir, "sulafat_takes")
    os.makedirs(takes_dir, exist_ok=True)
    rep_path = os.path.join(takes_dir, "prosody_report.json")
    report = json.load(open(rep_path, "r", encoding="utf-8")) if os.path.exists(rep_path) else {}

    # Single Source of Truth assertion
    for seg in segments:
        for sc in seg["scenes"]:
            for cl in sc["clauses"]:
                assert " ".join(cl["subs"]) == cl["text"], f"Sub mismatch in {sc['id']}: {cl}"

    client = genai.Client()
    for seg in segments:
        if only_ids and seg["id"] not in only_ids:
            continue
        full_text = " ".join(cl["text"] for sc in seg["scenes"] for cl in sc["clauses"])
        pcm = None
        used_model = None
        last_err = None
        if force_model:
            prompt = f"{seg['style']}:\n{full_text}" if force_model in MODELS_INLINE_STYLE else full_text
            candidates = [(force_model, prompt)]
        else:
            candidates = [(m, f"{seg['style']}:\n{full_text}") for m in MODELS_INLINE_STYLE]
            if not prefer_inline_only:
                candidates += [(m, full_text) for m in MODELS_VERBATIM_ONLY]
        for model_name, prompt in candidates:
            for attempt in range(4):
                try:
                    r = client.models.generate_content(
                        model=model_name,
                        contents=prompt,
                        config=types.GenerateContentConfig(
                            response_modalities=["AUDIO"],
                            speech_config=types.SpeechConfig(
                                voice_config=types.VoiceConfig(
                                    prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name=VOICE)
                                )
                            ),
                        ),
                    )
                    pcm = r.candidates[0].content.parts[0].inline_data.data
                    used_model = model_name
                    break
                except Exception as e:
                    last_err = e
                    msg = str(e)
                    if "PerDay" in msg or "per day" in msg.lower() or "limit: 0" in msg:
                        print(f"  [quota day limit] {model_name} exhausted -> switching model")
                        break
                    wait = 12 * (attempt + 1)
                    print(f"  [retry {attempt+1}] {model_name}/{seg['id']}: {msg[:110]} -> sleep {wait}s")
                    time.sleep(wait)
            if pcm is not None:
                break
        if pcm is None:
            raise last_err

        raw_wav = os.path.join(takes_dir, f"{seg['id']}_raw.wav")
        clean_wav = os.path.join(takes_dir, f"{seg['id']}.wav")
        save_pcm_to_wav(pcm, raw_wav)
        trim_silence(raw_wav, clean_wav)
        m = analyze_prosody(clean_wav)
        m["model"] = used_model
        report[seg["id"]] = m
        print(
            f"  [{seg['id']}] ({used_model}) dur={m['dur']:.2f}s | F0 med={m['median_f0_hz']}Hz, "
            f"std={m['f0_std_st']} st, span={m['f0_span_p10_p90_st']} st, dyn={m['rms_dyn_db']}dB -> {m['verdict']}"
        )
        print(f"      pauses: {[(p['mid'], p['dur']) for p in m['pauses']]}")
        time.sleep(pause_sec)

    with open(rep_path, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)
    return report


def _env_exp(t, tau):
    return math.exp(-t / tau)


def make_common_sfx(sfx_dir, bgm_mode="bright"):
    os.makedirs(sfx_dir, exist_ok=True)
    # 1. pop.wav
    out = [math.sin(2 * math.pi * (340 + 620 * math.exp(-(i / SR) / 0.032)) * (i / SR))
           * _env_exp(i / SR, 0.038) * (1 - math.exp(-(i / SR) / 0.002)) * 0.48
           for i in range(int(SR * 0.18))]
    write_wav_f32(os.path.join(sfx_dir, "pop.wav"), out)

    # 2. buzz.wav (soft mismatch / surprise)
    out = [(0.55 * math.sin(2 * math.pi * 235 * (i / SR)) + 0.35 * math.sin(2 * math.pi * 180 * (i / SR)))
           * _env_exp(i / SR, 0.085) * (1 - math.exp(-(i / SR) / 0.004)) * 0.42
           for i in range(int(SR * 0.28))]
    write_wav_f32(os.path.join(sfx_dir, "buzz.wav"), out)

    # 3. tick.wav (countdown / stopwatch / tap)
    rng = random.Random(77)
    out = [((rng.random() * 2 - 1) * _env_exp(i / SR, 0.008) * 0.45
            + math.sin(2 * math.pi * 1750 * (i / SR)) * _env_exp(i / SR, 0.028) * 0.55) * 0.54
           for i in range(int(SR * 0.16))]
    write_wav_f32(os.path.join(sfx_dir, "tick.wav"), out)

    # 4. chime.wav (bright aha insight chord)
    n = int(SR * 0.72)
    out = [0.0] * n
    for f, st in [(523.25, 0.0), (659.25, 0.09), (783.99, 0.18), (1046.50, 0.27)]:
        i0 = int(st * SR)
        for j in range(int(0.35 * SR)):
            if i0 + j >= n:
                break
            t = j / SR
            e = _env_exp(t, 0.12) * (1 - math.exp(-t / 0.003))
            out[i0 + j] += (0.72 * math.sin(2 * math.pi * f * t) + 0.28 * math.sin(2 * math.pi * f * 2 * t)) * e * 0.34
    write_wav_f32(os.path.join(sfx_dir, "chime.wav"), out)

    # 5. sparkle.wav (warm victory / frost / smile)
    n = int(SR * 0.65)
    out = [0.0] * n
    for f, st in [(587.33, 0.0), (739.99, 0.08), (880.00, 0.16), (1174.66, 0.24)]:
        i0 = int(st * SR)
        for j in range(int(0.32 * SR)):
            if i0 + j >= n:
                break
            t = j / SR
            e = _env_exp(t, 0.11) * (1 - math.exp(-t / 0.003))
            out[i0 + j] += (0.75 * math.sin(2 * math.pi * f * t) + 0.25 * math.sin(2 * math.pi * f * 2 * t)) * e * 0.34
    write_wav_f32(os.path.join(sfx_dir, "sparkle.wav"), out)

    # 6. ding.wav (elevator / ice clink / egg stop)
    out = [(0.52 * math.sin(2 * math.pi * 1980 * (i / SR)) + 0.30 * math.sin(2 * math.pi * 3140 * (i / SR)))
           * _env_exp(i / SR, 0.18) * (1 - math.exp(-(i / SR) / 0.002)) * 0.46
           for i in range(int(SR * 0.60))]
    write_wav_f32(os.path.join(sfx_dir, "ding.wav"), out)

    # 7. whoosh.wav (fast run / spin / rain gust)
    rng = random.Random(91)
    lp = 0.0
    out = []
    dur = 0.42
    for i in range(int(SR * dur)):
        t = i / SR
        u = t / dur
        lp = 0.86 * lp + 0.14 * (rng.random() * 2 - 1)
        out.append(lp * math.sin(math.pi * u) * 0.55)
    write_wav_f32(os.path.join(sfx_dir, "whoosh.wav"), out)

    # 8. BGM tailored per episode mood (kept super soft under Sulafat!)
    patterns = {
        "bright":  [392.00, 493.88, 587.33, 493.88, 293.66, 369.99, 440.00, 369.99, 329.63, 392.00, 493.88, 392.00, 261.63, 329.63, 392.00, 493.88],
        "mystery": [220.00, 261.63, 329.63, 261.63, 196.00, 246.94, 293.66, 246.94, 174.61, 220.00, 261.63, 220.00, 164.81, 207.65, 246.94, 329.63],
        "upbeat":  [349.23, 440.00, 523.25, 440.00, 261.63, 329.63, 392.00, 329.63, 293.66, 349.23, 440.00, 349.23, 233.08, 293.66, 349.23, 440.00],
        "warm":    [261.63, 329.63, 392.00, 329.63, 220.00, 261.63, 329.63, 261.63, 174.61, 220.00, 261.63, 220.00, 196.00, 246.94, 293.66, 392.00],
    }
    pat = patterns.get(bgm_mode, patterns["bright"])
    total_sec = 62.0
    n = int(SR * total_sec)
    out = [0.0] * n
    step_dur = 0.35 if bgm_mode == "upbeat" else 0.38
    step_n = int(step_dur * SR)
    for k in range(int(total_sec / step_dur) + 1):
        f = pat[k % len(pat)]
        i0 = k * step_n
        mlen = min(int(0.30 * SR), n - i0)
        if mlen <= 0:
            break
        for j in range(mlen):
            t = j / SR
            e = _env_exp(t, 0.088) * (1 - math.exp(-t / 0.004))
            out[i0 + j] += (0.82 * math.sin(2 * math.pi * f * t) + 0.18 * math.sin(2 * math.pi * f * 2 * t)) * e * 0.12
    fade = int(1.0 * SR)
    for i in range(min(fade, n)):
        out[i] *= i / fade
        out[n - 1 - i] *= i / fade
    write_wav_f32(os.path.join(sfx_dir, "bgm.wav"), out)


def add_track(mix, samples, start_sec, gain):
    off = int(round(start_sec * SR))
    end = min(len(mix), off + len(samples))
    for i in range(max(0, off), end):
        mix[i] += samples[i - off] * gain


def pick_best_split(pauses, expected_ratio, dur):
    """Pick the strongest natural silence pause closest to the character-weighted scene split."""
    target = expected_ratio * dur
    best = None
    best_score = 1e9
    for p in pauses:
        dist = abs(p["mid"] - target)
        # Prefer strong pauses within +/- 1.6s of proportional split
        if dist <= 1.8:
            score = dist - 0.65 * min(0.6, p["dur"])
            if score < best_score:
                best_score = score
                best = p
    return best["mid"] if best else target


def build_episode_audio_and_timings(ep_dir, ep_slug, segments, sfx_spec_fn, bgm_mode="bright", target_total=52.0, explicit_splits=None):
    """Auto-align 4 recorded Sulafat takes cleanly into timings.json, SRT, voice_full.wav, and master_audio.wav."""
    takes_dir = os.path.join(ep_dir, "sulafat_takes")
    work_dir = os.path.join(takes_dir, "processed")
    sfx_dir = os.path.join(ep_dir, "sfx")
    os.makedirs(work_dir, exist_ok=True)
    make_common_sfx(sfx_dir, bgm_mode)

    rep_path = os.path.join(takes_dir, "prosody_report.json")
    rep = json.load(open(rep_path, "r", encoding="utf-8")) if os.path.exists(rep_path) else {}
    for seg in segments:
        if seg["id"] not in rep:
            rep[seg["id"]] = analyze_prosody(os.path.join(takes_dir, f"{seg['id']}.wav"))
    with open(rep_path, "w", encoding="utf-8") as f:
        json.dump(rep, f, ensure_ascii=False, indent=2)
    raw_total = sum(rep[seg["id"]]["dur"] for seg in segments)
    # Keep atempo gentle (1.00x .. 1.15x max) so Sulafat stays warm & natural!
    atempo = max(1.00, min(1.15, raw_total / max(44.0, target_total - 1.1)))
    seg_gap = 0.22

    processed = []
    scenes_out = []
    subs_out = []
    cursor = 0.0

    for seg_idx, seg in enumerate(segments):
        sid_seg = seg["id"]
        src = os.path.join(takes_dir, f"{sid_seg}.wav")
        dst = os.path.join(work_dir, f"{sid_seg}_fit.wav")
        af = [f"atempo={atempo:.4f}"] if atempo > 1.005 else []
        af += ["highpass=f=75", "loudnorm=I=-16:TP=-1.5:LRA=11"]
        subprocess.run(
            [FFMPEG, "-y", "-hide_banner", "-loglevel", "error", "-i", src, "-af", ",".join(af), "-ac", "1", "-ar", str(SR), dst],
            check=True,
        )
        raw_dur = wav_dur(src)
        fit_dur = wav_dur(dst)
        scale = fit_dur / raw_dur
        seg_start = cursor
        processed.append((seg_start, dst))

        # Split N >= 1 shots inside this emotional take (supports variable shot counts & rapid cinematic cuts!)
        seg_scenes = seg["scenes"]
        n_sc = len(seg_scenes)
        if n_sc == 1:
            split_pts = []
        elif explicit_splits and sid_seg in explicit_splits:
            raw_sp = explicit_splits[sid_seg]
            split_pts = [float(raw_sp)] if isinstance(raw_sp, (int, float)) else [float(x) for x in raw_sp]
            assert len(split_pts) == n_sc - 1, f"explicit_splits[{sid_seg}] expected {n_sc - 1} points, got {len(split_pts)}"
        else:
            sc_weights = [
                max(1, sc.get("weight", sum(len(cl["text"]) for cl in sc.get("clauses", []))))
                for sc in seg_scenes
            ]
            tot_w = sum(sc_weights)
            split_pts = []
            acc = 0
            prev_t = 0.0
            for k in range(n_sc - 1):
                acc += sc_weights[k]
                t_sp = pick_best_split(rep[sid_seg]["pauses"], acc / tot_w, raw_dur)
                t_sp = max(prev_t + 0.15, min(raw_dur - 0.15 * (n_sc - 1 - k), t_sp))
                split_pts.append(t_sp)
                prev_t = t_sp

        pts = [0.0] + split_pts + [raw_dur]
        bounds = [(pts[k], pts[k + 1]) for k in range(n_sc)]
        for sc_idx, (sc, (r0, r1)) in enumerate(zip(seg_scenes, bounds)):
            sc_start = seg_start + r0 * scale
            extra = (seg_gap if seg_idx < len(segments) - 1 else 0.45) if sc_idx == n_sc - 1 else 0.0
            sc_end = seg_start + r1 * scale + extra
            # Speech window for clauses inside this shot (allows 0 clauses for silent reaction/ECU shots!)
            speech_end = seg_start + r1 * scale
            clauses_out = []
            sc_clauses = sc.get("clauses", [])
            cl_weights = [cl.get("weight", max(5, len(cl["text"]))) for cl in sc_clauses]
            tot_cw = sum(cl_weights)
            cl_cur = sc_start
            for cl_idx, (cl, cw) in enumerate(zip(sc_clauses, cl_weights)):
                cl_d = (speech_end - sc_start) * (cw / tot_cw) if tot_cw > 0 else 0.0
                cl_s = cl_cur
                cl_e = cl_cur + cl_d
                clauses_out.append({
                    "id": f"{sc['id']}_{cl_idx}",
                    "text": cl["text"],
                    "subs": cl["subs"],
                    "start": round(cl_s, 4),
                    "end": round(cl_e, 4),
                    "duration": round(cl_d, 4),
                })
                sub_ws = [max(4, len(s)) for s in cl["subs"]]
                tot_sw = sum(sub_ws)
                s_cur = cl_s
                for s_txt, sw in zip(cl["subs"], sub_ws):
                    s_d = cl_d * (sw / tot_sw)
                    subs_out.append({
                        "scene": sc["id"],
                        "text": s_txt,
                        "start": round(s_cur, 4),
                        "end": round(s_cur + s_d, 4),
                    })
                    s_cur += s_d
                cl_cur = cl_e

            scenes_out.append({
                "id": sc["id"],
                "start": round(sc_start, 4),
                "end": round(sc_end, 4),
                "duration": round(sc_end - sc_start, 4),
                "clauses": clauses_out,
            })

        cursor = seg_start + fit_dur + (seg_gap if seg_idx < len(segments) - 1 else 0.45)

    total_sec = round(cursor, 4)
    total_frames = int(round(total_sec * 30))

    voice_mix = [0.0] * int(round(total_sec * SR))
    for st, wp in processed:
        samps = read_wav_i16(wp)
        fade = int(0.015 * SR)
        for i in range(min(fade, len(samps))):
            k = i / fade
            samps[i] *= k
            samps[-1 - i] *= k
        add_track(voice_mix, samps, st, 1.0)

    v_wav = os.path.join(ep_dir, "voice_full.wav")
    vb = bytearray(len(voice_mix) * 2)
    for i, s in enumerate(voice_mix):
        struct.pack_into("<h", vb, i * 2, max(-32767, min(32767, int(round(s)))))
    with wave.open(v_wav, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(bytes(vb))

    master = list(voice_mix)
    add_track(master, read_wav_i16(os.path.join(sfx_dir, "bgm.wav")), 0.0, 0.13)
    sc_map = {s["id"]: s for s in scenes_out}
    sfx_events = sfx_spec_fn(sc_map)
    for name, t, g in sfx_events:
        add_track(master, read_wav_i16(os.path.join(sfx_dir, name)), t, g)

    peak = max(1.0, max(abs(x) for x in master))
    norm = min(1.0, 31000.0 / peak)
    m_wav = os.path.join(ep_dir, "master_audio.wav")
    mb = bytearray(len(master) * 4)
    for i, s in enumerate(master):
        v = max(-32767, min(32767, int(round(s * norm))))
        struct.pack_into("<hh", mb, i * 4, v, v)
    with wave.open(m_wav, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(bytes(mb))

    hf_audio = os.path.join(ep_dir, "hf-project", "assets", "audio")
    os.makedirs(hf_audio, exist_ok=True)
    shutil.copy2(m_wav, os.path.join(hf_audio, "master_audio.wav"))

    timings = {
        "voice": f"Gemini Sulafat (4 continuous takes @ {atempo:.2f}x)",
        "atempo": round(atempo, 3),
        "total_duration": total_sec,
        "total_frames_30fps": total_frames,
        "scenes": scenes_out,
        "subtitles": subs_out,
    }
    with open(os.path.join(ep_dir, "timings.json"), "w", encoding="utf-8") as f:
        json.dump(timings, f, ensure_ascii=False, indent=2)

    srt_lines = [f"{idx}\n{fmt_srt(sub['start'])} --> {fmt_srt(sub['end'])}\n{sub['text']}\n" for idx, sub in enumerate(subs_out, 1)]
    with open(os.path.join(ep_dir, f"{ep_slug}.srt"), "w", encoding="utf-8") as f:
        f.write("\n".join(srt_lines))

    print(f"[{ep_slug}] Built master audio & timings: {total_sec:.2f}s ({total_frames}f @ 30fps, atempo={atempo:.2f}x, {len(subs_out)} subs, {len(sfx_events)} SFX)")
    for sc in scenes_out:
        print(f"    {sc['id']:16s}: {sc['start']:5.2f}s -> {sc['end']:5.2f}s ({sc['duration']:4.2f}s)")
    return timings
