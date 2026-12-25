import json
import os
import shutil
import struct
import wave

OUT_DIR = os.path.dirname(os.path.abspath(__file__))
SFX_DIR = os.path.join(OUT_DIR, "sfx")
SR = 44100


def read_wav_floats(path):
    with wave.open(path, "rb") as w:
        assert w.getframerate() == SR and w.getnchannels() == 1 and w.getsampwidth() == 2
        raw = w.readframes(w.getnframes())
    n = len(raw) // 2
    return list(struct.unpack(f"<{n}h", raw))


def add_track(mix, samples, start_sec, gain):
    off = int(round(start_sec * SR))
    end = min(len(mix), off + len(samples))
    for i in range(max(0, off), end):
        mix[i] += samples[i - off] * gain


def main():
    with open(os.path.join(OUT_DIR, "timings_v2.json"), "r", encoding="utf-8") as f:
        timings = json.load(f)
    total_sec = timings["total_duration"]
    total_samples = int(round(total_sec * SR))

    import gen_sfx
    gen_sfx.make_bgm(total_sec + 0.5)

    voice = read_wav_floats(os.path.join(OUT_DIR, "voice_full_v2.wav"))
    bgm = read_wav_floats(os.path.join(SFX_DIR, "bgm_soft.wav"))

    mix = [0.0] * total_samples
    add_track(mix, voice, 0.0, 1.0)
    add_track(mix, bgm, 0.0, 0.15)

    sc = {s["id"]: s for s in timings["scenes"]}
    sfx_events = [
        ("glasses_ting.wav", sc["s1_hook"]["start"] + 2.05, 0.45),
        ("pop.wav", sc["s2_setup_kinh"]["start"] + 1.95, 0.42),
        ("footsteps.wav", sc["s3_setup_teu"]["start"] + 0.15, 0.44),
        ("pop.wav", sc["s3_setup_teu"]["start"] + 3.55, 0.44),
        ("gasp.wav", sc["s4_confront"]["start"] + 0.90, 0.48),
        ("pop.wav", sc["s5_clue1"]["start"] + 4.70, 0.42),
        ("footsteps.wav", sc["s6_clue2"]["start"] + 0.15, 0.44),
        ("sweat_drop.wav", sc["s6_clue2"]["start"] + 3.00, 0.45),
        ("glasses_ting.wav", sc["s7_reveal"]["start"] + 3.15, 0.50),
        ("reveal_chord.wav", sc["s8_proof"]["start"] + 1.35, 0.44),
        ("gasp.wav", sc["s9_ending"]["start"] + 1.48, 0.46),
        ("clap.wav", sc["s9_ending"]["start"] + 5.30, 0.50),
    ]
    for name, t, g in sfx_events:
        add_track(mix, read_wav_floats(os.path.join(SFX_DIR, name)), t, g)

    master_wav = os.path.join(OUT_DIR, "master_audio_v2.wav")
    out_bytes = bytearray(total_samples * 4)
    for i, s in enumerate(mix):
        v = max(-32767, min(32767, int(round(s))))
        struct.pack_into("<hh", out_bytes, i * 4, v, v)
    with wave.open(master_wav, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(bytes(out_bytes))

    hf_audio = os.path.join(OUT_DIR, "hf-project", "assets", "audio")
    os.makedirs(hf_audio, exist_ok=True)
    shutil.copy2(master_wav, os.path.join(hf_audio, "master_audio.wav"))
    print(f"Mixed master_audio_v2.wav ({total_sec:.2f}s) with {len(sfx_events)} SFX events")


if __name__ == "__main__":
    main()
