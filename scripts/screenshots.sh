#!/usr/bin/env bash
# README screenshots of the cards (docs/images/*.png), from the demo page with made-up
# plants (docs/screenshots/demo.html). Runs headless Chromium in Docker at 2x.
# Build the card first (make card).
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
if command -v cygpath >/dev/null 2>&1; then  # Git Bash on Windows
  root="$(cygpath -w "$root")"
  export MSYS_NO_PATHCONV=1
fi

net=plantsistant-shots
docker network create "$net" >/dev/null 2>&1 || true
docker rm -f plantsistant-shots-web >/dev/null 2>&1 || true
docker run -d --rm --name plantsistant-shots-web --network "$net" \
  -v "$root:/usr/share/nginx/html:ro" nginx:alpine >/dev/null
trap 'docker rm -f plantsistant-shots-web >/dev/null 2>&1 || true' EXIT

# scene width height
scenes="hero 1180 1300
watered 500 1200
plant 620 1100
add 700 1000
backups 720 1000"

docker run --rm -t --network "$net" \
  -v "$root/docs/images:/out" \
  -e SCENES="$scenes" \
  node:22-alpine sh -c '
    set -e
    apk add --no-cache -q chromium imagemagick font-noto >/dev/null
    echo "$SCENES" | while read -r scene w h; do
      chromium-browser --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
        --force-device-scale-factor=2 --window-size="$w,$h" --virtual-time-budget=20000 \
        --screenshot="/tmp/$scene.png" \
        "http://plantsistant-shots-web/docs/screenshots/demo.html?scene=$scene" >/dev/null 2>&1
      # cut away the empty page around the card, keep a small margin
      magick "/tmp/$scene.png" -fuzz 4% -trim +repage -bordercolor "#111111" -border 24 \
        "/out/$scene.png"
      echo "docs/images/$scene.png"
    done
  '
