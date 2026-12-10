#!/usr/bin/env bash
# Kare kontrolü (I1, I2): bash .claude/skills/sirket-okulu/araclar/serit.sh <video.mp4> <cikti-klasoru> <t1> [t2 ...]
#   Her t (sn) için tek kare PNG + hepsinden yatay şerit (serit.png, kare başı 360 px genişlik).
#   Ekrana: ffprobe (genişlik, yükseklik, fps, süre) + ses varsa ebur128 özeti (I, LRA, tepe). Ham çıktı kanıt olarak <cikti>/olcum.txt.
set -euo pipefail
[ $# -ge 3 ] || { sed -n 2,4p "$0"; exit 2; }
V=$1 O=$2; shift 2
mkdir -p "$O"; : > "$O/olcum.txt"
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -show_entries format=duration -of default=nw=1 "$V" | tee -a "$O/olcum.txt"
if ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$V" | grep -q .; then
  ffmpeg -nostats -hide_banner -i "$V" -af ebur128=peak=true -f null - 2>&1 | sed -n '/Summary/,$p' | tee -a "$O/olcum.txt"
else echo "ses akışı yok (sessiz deneme)" | tee -a "$O/olcum.txt"; fi
girdiler=()
for t in "$@"; do
  f="$O/kare-$t.png"; ffmpeg -v error -y -ss "$t" -i "$V" -frames:v 1 "$f"; girdiler+=(-i "$f")
done
n=$#
ffmpeg -v error -y "${girdiler[@]}" -filter_complex "$(for i in $(seq 0 $((n-1))); do printf '[%d:v]scale=360:-1[k%d];' "$i" "$i"; done)$(for i in $(seq 0 $((n-1))); do printf '[k%d]' "$i"; done)hstack=inputs=$n" "$O/serit.png" 2>/dev/null \
  || ffmpeg -v error -y "${girdiler[@]}" -filter_complex "[0:v]scale=360:-1" "$O/serit.png"
echo "şerit: $O/serit.png ($n kare)"
