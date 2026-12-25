#!/usr/bin/env bash
set -euo pipefail

echo "[setup_cloud] Checking FFmpeg & FFprobe..."
if ! command -v ffmpeg >/dev/null 2>&1 || ! command -v ffprobe >/dev/null 2>&1; then
  if command -v apt-get >/dev/null 2>&1; then
    sudo apt-get update -y && sudo apt-get install -y ffmpeg
  else
    echo "[setup_cloud] WARN: apt-get not available; ensure ffmpeg/ffprobe are on PATH."
  fi
fi

echo "[setup_cloud] Installing Node dependencies (@napi-rs/canvas)..."
if [ -f package-lock.json ]; then
  npm ci || npm install
else
  npm install
fi

echo "[setup_cloud] Installing HyperFrames CLI..."
if ! command -v hyperframes >/dev/null 2>&1; then
  npm install -g hyperframes || true
fi

echo "[setup_cloud] Installing Python TTS dependencies (google-genai, edge-tts)..."
if command -v python3 >/dev/null 2>&1; then
  python3 -m pip install --no-cache-dir google-genai edge-tts
elif command -v python >/dev/null 2>&1; then
  python -m pip install --no-cache-dir google-genai edge-tts
fi

echo "[setup_cloud] Ready! ffmpeg=$(command -v ffmpeg || echo missing), node=$(node -v || echo missing)"
