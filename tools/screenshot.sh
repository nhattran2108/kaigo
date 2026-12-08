#!/bin/sh
# Take local screenshots of key screens with headless Chrome (no network).
# Usage: sh tools/screenshot.sh <outdir>
set -e
OUT="${1:-./screenshots}"
mkdir -p "$OUT"
CHROME="${CHROME_PATH:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PROFILE="$(mktemp -d)"
shoot() { # name size theme  (width < 500 → rendered inside a 390px iframe, Chrome headless min width is 500)
  W=$(echo "$2" | cut -d, -f1)
  if [ "$W" -lt 500 ]; then URL="file://$ROOT/tools/mobile-frame.html?selftest=1&shot=$1&theme=$3"; SIZE="500,1100"; else URL="file://$ROOT/index.html?selftest=1&shot=$1&theme=$3"; SIZE="$2"; fi
  "$CHROME" --headless=new --disable-gpu --no-first-run --disable-background-networking --disable-component-update --disable-sync \
    --user-data-dir="$PROFILE" --hide-scrollbars --virtual-time-budget=20000 --window-size="$SIZE" \
    --screenshot="$OUT/$1-$3-$(echo "$2" | cut -d, -f1).png" "$URL" >/dev/null 2>&1
}
for s in home quiz exam result stats glossary practice; do
  shoot "$s" 1280,1000 light
  shoot "$s" 390,1100 light
done
shoot quiz 390,1100 dark
shoot home 1280,1000 dark
rm -rf "$PROFILE"
ls "$OUT"
