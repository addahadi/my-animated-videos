#!/usr/bin/env bash
# out/last-ticket-raw.mp4 -> out/last-ticket.mp4 (picture copied, audio aligned and limited)
set -e
cd "$(dirname "$0")/../.."
FF=$(ls "$HOME"/AppData/Roaming/Python/Python313/site-packages/imageio_ffmpeg/binaries/ffmpeg*.exe | head -1)
"$FF" -v error -nostdin -y -i out/last-ticket-raw.mp4 -c:v copy -af "atrim=start=0.0427,asetpts=PTS-STARTPTS,alimiter=limit=0.80:level=false:attack=3:release=60,apad" -c:a aac -b:a 256k -ar 48000 -t 74.966667 -movflags +faststart out/last-ticket.mp4
