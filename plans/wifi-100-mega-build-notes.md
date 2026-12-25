# Wi-Fi 100 Mega

Open Wifi100Mega or WifiCover in Remotion Studio. The vertical Reel runs for 2,845 frames at 30 fps (94.83 s). The production source is src/videos/wifi-100-mega/Video.tsx.

## Editorial choices

- The opening uses [Cup of Couple footage](https://www.pexels.com/video/a-person-holding-cellphone-7657446/) under the [Pexels license](https://www.pexels.com/license/). The phone display is a composite. Keep the example label مثال توضيحي. The 20, 95 and 65 Mbps readings illustrate a possible outcome for a 100 Mbps subscription.
- The diagrams simplify the explanation of radio signals and bits per symbol. The animated points follow the order in the narration.
- The motion revision keeps the illustration artwork. Related cues share a continuous camera move. Springs, staggered entrances and overlapping transitions follow the GTA Cost project’s timing style.
- The voice follows plans/wifi-100-mega-guide.wav. Caption timing within phrases is approximate. Compare the fast bit labels to the recorded take if you retime the edit.
- The latest music request supersedes the silent background in the plan. Use public/gta6-npcs/music.wav from frame 87, with fades and a lower level for the technical passage. Tick, slide and plug use tick.wav, whoosh-short.wav and lock.wav from public/sfx.

## Rebuild from the project root

Keep the production timeline JSON in src/videos/wifi-100-mega in sync with plans/wifi-100-mega-timeline.json and public/wifi-100-mega/voice.wav in sync with the guide. Studio includes audio. For export, render the picture first and mux the 48 kHz mix separately to preserve narration alignment.

```powershell
node node_modules/@remotion/cli/remotion-cli.js render src/index.tsx Wifi100Mega out/wifi-picture.mp4 --concurrency=2 --codec=h264 --pixel-format=yuv420p --crf=17 --muted
.venv/Scripts/python.exe videos/100mg/mix_wifi.py out/wifi-picture.mp4
```

The mix script writes out/wifi-100-mega-mix.wav and replaces out/wifi-100-mega.mp4. Save a copy before rebuilding if you want to retain a previous export.

## Hook B • 2026-12-18
WifiHookB uses videos/100mg/hook-b.ogg from 0.59 to 8.18 s. HookB.tsx maps the approved animation to the take with approximate phrase and word timing. Original frame 320 resumes at frame 234 with the 20 Mbps example. The 86-frame offset continues through the end. The source recording and original cut stay separate. Rebuild from the repository root with system Python and the original out/wifi-100-mega.mp4 present.

    python videos/100mg/build_b.py mix
    node node_modules/@remotion/cli/remotion-cli.js render src/index.tsx WifiHookB out/wifi-b-synced.mp4 --frames=0-398 --concurrency=3 --codec=h264 --pixel-format=yuv420p --crf=17 --muted --log=error
    python videos/100mg/build_b.py
    python videos/100mg/build_b.py review

Verified 2759 frames at 30 fps, stereo mix, original picture sample after the stream copy boundary and aligned retained audio. Compare skip rate, watch fraction and shares per thousand views at comparable ages. This cut changes visuals, script and timing together.
