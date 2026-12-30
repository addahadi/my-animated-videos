# Last ticket build notes

- Composition `LastTicket`. Export `out/last-ticket.mp4`, 1080x1920, 30 fps, 2249 frames, 74.97 s.
- Rebuild audio, captions and timeline: `.venv/Scripts/python.exe videos/ticket-race/build.py`
- Review stills: `node videos/ticket-race/render.mjs stills 0 3.7 ...`. Video: `node videos/ticket-race/render.mjs video out/last-ticket-raw.mp4`, then `bash videos/ticket-race/finish.sh` (aligns the audio by 42.7 ms and limits peaks to about -1.5 dBFS).
- Captions follow the recording. Timing comes from pauses and a rough automatic transcript, so word highlights are approximate. SRT: `public/last-ticket/captions.srt`.
- Changed from the approved plan: the hook uses the Algiers stadium photo, not a crowd clip. hook-flags.mp4 shows a Berlin club with readable banners.
- The stadium photo is CC BY-SA 2.0. It is credited on screen, the caption needs the credit too, and ShareAlike terms may apply to the finished video. To avoid this, replace `public/last-ticket/images/stadium.jpg` with the creator's own photo and remove the credit in `scenesA.tsx`.
- Music is an original synthesized bed. No TikTok cut, because no TikTok recording was found.
