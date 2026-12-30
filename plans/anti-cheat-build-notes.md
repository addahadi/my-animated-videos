# Anti-cheat build notes

- Composition `AntiCheat`. Export `out/anti-cheat.mp4`, 1080x1920, 30 fps, 2568 frames, 85.6 s.
- Rebuild audio, captions and timeline: `.venv/Scripts/python.exe videos/anti-cheat/build.py`
- Stills: `node videos/anti-cheat/render.mjs stills 0 2.9 ...`. Video: `node videos/anti-cheat/render.mjs video out/anti-cheat-raw.mp4`, then `bash videos/anti-cheat/finish.sh`.
- Caption words are spread between measured pauses, so highlights are approximate. SRT: `public/anti-cheat/captions.srt`.
- The gameplay clip has no verified reuse permission. The "normal" view is an edited copy with the X-ray painted out, and it is labelled that way on screen.
- Changed from the approved plan: in scene 13 the ghost and the «حصل!» stamp appear on a drawn cheater, not on the real replay, so the video never says the real player cheated.
- The optional joke clip was not supplied, so scene 9 is animated. The AWP door clip was not used.
- Music is an original synthesized bed. No separate TikTok cut.
