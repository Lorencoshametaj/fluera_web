#!/usr/bin/env bash
# The posters of the home's five clips (queue 392): the frame each clip opens on
# (`t` in src/data/twoActHome/clips.ts), as a small webp. They are what the page
# shows before a clip plays, without JavaScript and with reduced motion.
# Run it again after re-recording one of the clips or changing its `t`.
#   bash tools/home-posters.sh        (needs ffmpeg)
set -euo pipefail
cd "$(dirname "$0")/.."
out=public/img/home/clips
mkdir -p "$out"
for id in fullCanvas keyboard veil exam oral; do
  read -r file t < <(sed -nE "s/^  $id: \{ file: \"([^\"]+)\", t: ([0-9.]+),.*/\1 \2/p" src/data/twoActHome/clips.ts)
  [ -n "${file:-}" ] || { echo "no clip «$id» in clips.ts" >&2; exit 1; }
  ffmpeg -v error -y -i "public/video/home/$file" -ss "$t" -frames:v 1 -c:v libwebp -quality 72 "$out/${file%.mp4}.webp"
done
ls -l "$out"
