import math
import os
import random
import struct
import wave

SR = 44100
OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sfx")
os.makedirs(OUT_DIR, exist_ok=True)


def write_wav(name, samples):
    path = os.path.join(OUT_DIR, name)
    with wave.open(path, "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        buf = bytearray()
        for s in samples:
            v = max(-1.0, min(1.0, s))
            buf.extend(struct.pack("<h", int(v * 32767)))
        w.writeframes(bytes(buf))
    return path


def env_exp(t, tau):
    return math.exp(-t / tau)


def make_glasses_ting():
    dur = 0.45
    n = int(SR * dur)
    out = []
    for i in range(n):
        t = i / SR
        e = env_exp(t, 0.11) * (1.0 - math.exp(-t / 0.003))
        s = 0.55 * math.sin(2 * math.pi * 1760 * t) + 0.30 * math.sin(2 * math.pi * 3520 * t) + 0.15 * math.sin(2 * math.pi * 5280 * t)
        out.append(s * e * 0.55)
    write_wav("glasses_ting.wav", out)


def make_pop():
    dur = 0.18
    n = int(SR * dur)
    out = []
    for i in range(n):
        t = i / SR
        freq = 320 + 620 * math.exp(-t / 0.035)
        e = env_exp(t, 0.04) * (1.0 - math.exp(-t / 0.002))
        out.append(math.sin(2 * math.pi * freq * t) * e * 0.6)
    write_wav("pop.wav", out)


def make_gasp():
    dur = 0.35
    n = int(SR * dur)
    rng = random.Random(42)
    out = []
    for i in range(n):
        t = i / SR
        freq = 260 + 480 * (t / dur)
        e = math.sin(math.pi * min(1.0, t / dur)) * env_exp(t, 0.18)
        tone = 0.45 * math.sin(2 * math.pi * freq * t)
        noise = 0.15 * (rng.random() * 2 - 1)
        out.append((tone + noise) * e * 0.55)
    write_wav("gasp.wav", out)


def make_footsteps():
    dur = 0.85
    n = int(SR * dur)
    rng = random.Random(7)
    out = [0.0] * n
    for step_t in [0.05, 0.30, 0.55]:
        idx0 = int(step_t * SR)
        for j in range(int(0.10 * SR)):
            if idx0 + j >= n:
                break
            t = j / SR
            e = env_exp(t, 0.022)
            thump = math.sin(2 * math.pi * (115 - 40 * t * 10) * t)
            tap = 0.25 * (rng.random() * 2 - 1) * env_exp(t, 0.008)
            out[idx0 + j] += (thump * 0.5 + tap) * e * 0.5
    write_wav("footsteps.wav", out)


def make_sweat_drop():
    dur = 0.26
    n = int(SR * dur)
    out = []
    for i in range(n):
        t = i / SR
        freq = 900 - 420 * (t / dur)
        e = env_exp(t, 0.06) * (1.0 - math.exp(-t / 0.004))
        out.append(math.sin(2 * math.pi * freq * t) * e * 0.45)
    write_wav("sweat_drop.wav", out)


def make_reveal_chord():
    dur = 0.9
    n = int(SR * dur)
    freqs = [523.25, 659.25, 783.99, 1046.50]
    out = []
    for i in range(n):
        t = i / SR
        e = env_exp(t, 0.28) * (1.0 - math.exp(-t / 0.006))
        s = sum(math.sin(2 * math.pi * f * t) for f in freqs) / len(freqs)
        out.append(s * e * 0.55)
    write_wav("reveal_chord.wav", out)


def make_clap():
    dur = 0.22
    n = int(SR * dur)
    rng = random.Random(99)
    out = []
    for i in range(n):
        t = i / SR
        e = env_exp(t, 0.032) * (1.0 - math.exp(-t / 0.001))
        s = (rng.random() * 2 - 1) * 0.65 + 0.35 * math.sin(2 * math.pi * 240 * t)
        out.append(s * e * 0.55)
    write_wav("clap.wav", out)


def make_bgm(total_sec=68.0):
    """Gentle, playful pizzicato marimba loop kept very soft under voiceover."""
    n = int(SR * total_sec)
    out = [0.0] * n
    # C major playful progression: C4, G4, A4, F4
    pattern = [
        261.63, 329.63, 392.00, 329.63,
        293.66, 349.23, 440.00, 349.23,
        220.00, 261.63, 329.63, 261.63,
        196.00, 246.94, 293.66, 392.00,
    ]
    step_dur = 0.375  # 160 BPM eighth-ish gentle bounce
    step_samples = int(step_dur * SR)
    num_steps = int(total_sec / step_dur) + 1
    for k in range(num_steps):
        freq = pattern[k % len(pattern)]
        idx0 = k * step_samples
        note_len = min(int(0.32 * SR), n - idx0)
        if note_len <= 0:
            break
        for j in range(note_len):
            t = j / SR
            e = env_exp(t, 0.085) * (1.0 - math.exp(-t / 0.004))
            val = (0.75 * math.sin(2 * math.pi * freq * t) + 0.25 * math.sin(2 * math.pi * freq * 2 * t)) * e * 0.14
            out[idx0 + j] += val
    # Soft fade in/out
    fade = int(1.2 * SR)
    for i in range(min(fade, n)):
        out[i] *= i / fade
        out[n - 1 - i] *= i / fade
    write_wav("bgm_soft.wav", out)


if __name__ == "__main__":
    make_glasses_ting()
    make_pop()
    make_gasp()
    make_footsteps()
    make_sweat_drop()
    make_reveal_chord()
    make_clap()
    make_bgm(68.0)
    print("SFX generated in", OUT_DIR)
