# WiFi • router story

Composition `WifiStory` in `src/Root.tsx`. The earlier cuts remain independent. Use the five takes in videos/100mg plus the approved Hook B and the original voice master. All audio edits are on copies. Word timings between phrase starts are approximate.

| Time | Source | Action |
| --- | --- | --- |
| 0–7.80 | hook-b | The expressive router slows the link, packets cross the wall and the speed reading falls. |
| 7.80–15.30 | audio-v2-1 | The listener moves away. Noise overwhelms the speech marks. |
| 15.30–20.03 | audio-v2-2 | Slower, clearer speech restores understanding. The devices replace the two friends. |
| 20.03–23.30 | audio-v2-3 | Speech marks become binary symbols. |
| 23.30–54.63 | original 13–20 | Four states carry two bits, then two states carry one. A simpler example of rate adaptation reacts to noise. Restore the complete شوف from frame 1053. |
| 54.63–62.63 | audio-v2-4 | Show the 95 and 20 Mbps figures as an illustrative comparison and connect rate to reliability. |
| 62.63–73.10 | original 25–27 | Same device and server. Measure in the room and beside the router, relocate and test again. |
| 73.10–78.37 | audio-v2-5 | The router delivers a message to the phone and winks. |

The 95 and 20 values are illustrative. A speed test alone cannot establish the mechanism behind a slowdown. The simplified symbol example holds symbol duration constant.

## Rebuild

Run from my-animated-video with system Python. Preserve out/wifi-b-synced.mp4 for the approved opening. The following uses the existing original master, music and effects.

```powershell
python videos/100mg/story.py
node node_modules/@remotion/cli/remotion-cli.js render src/index.tsx WifiStory out/wifi-talk.mp4 --frames=234-698 --concurrency=3 --codec=h264 --pixel-format=yuv420p --crf=17 --muted --log=error
node node_modules/@remotion/cli/remotion-cli.js render src/index.tsx WifiStory out/wifi-lesson.mp4 --frames=699-1638 --concurrency=3 --codec=h264 --pixel-format=yuv420p --crf=17 --muted --log=error
node node_modules/@remotion/cli/remotion-cli.js render src/index.tsx WifiStory out/wifi-payoff.mp4 --frames=1639-2350 --concurrency=3 --codec=h264 --pixel-format=yuv420p --crf=17 --muted --log=error
python videos/100mg/join.py intro
python videos/100mg/join.py talk
python videos/100mg/join.py
```

Output files are out/wifi-story.mp4 and out/wifi-story-preview.mp4. For later edits use the composition or update the frame ranges and join checks if durations change.

### Router opening revision
The WifiStory composition keeps the router and phone on screen for the 100 to 20 Mbps change. The apartment remains in the later comparison. To reproduce the focused edit after building the base story, run the following from the project root.

    node node_modules/@remotion/cli/remotion-cli.js render src/index.tsx WifiStory out/wifi-router-insert.mp4 --frames=165-233 --concurrency=3 --codec=h264 --pixel-format=yuv420p --crf=17 --muted --log=error
    python videos/100mg/router_export.py

The revised full export is out/wifi-story-router.mp4. The separate 10-second preview is out/wifi-router-preview.mp4.
