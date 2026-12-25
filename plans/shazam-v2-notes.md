# Shazam V2 · Follow one code

The first cut left the origin of the shapes unclear. This revision keeps the spoken track, opening and closing challenge, then rebuilds the explanation between frames 244 and 2061. The original remains available as Shazam. The revision is ShazamV2.

## What the viewer can test

- At 14.63 seconds the playhead paints the spectrum of the three seconds they just heard. A higher position represents a higher frequency. Brighter pixels indicate stronger components.
- At 23.57 seconds focus on two bright spots. The first is near 440 Hz at 0.54 s and the second near 790 Hz at 1.03 s. The second is an overtone. These are frequency peaks, not necessarily the notes someone would sing.
- The clip shows the two frequencies and the roughly 0.5 s delay folding into one lookup key, shown as B. Other pairs become other lettered keys. The short labels are specific to this example.
- At 40.27 seconds B is used to look up two possible song positions. There is an illustrative hit at 12.5 s and a measured hit at 3.5 s. The recording contains B at 0.5 s on the simplified ruler.
- At 52.77 seconds compare the next reference key D. Its anchor is one second after B. That second is a gap between two keys. The earlier half second was the interval inside B. The first candidate has D early. The second agrees for all five keys, placing the beginning at 3 s.

## Reproducibility

[Wang’s published paper](https://swh.princeton.edu/~cuff/ele201/files/Wang03-shazam.pdf) describes pairs of spectral peaks, time differences and the search for consistent offsets. The film teaches that published model. The real service was not queried. This demonstration uses five hand-selected search regions, a local maximum in each neighborhood and short labels for selected tuples. It illustrates the comparison with a made-up first song. The second is the locally produced music file. The measurements test the known 3-second position against the original recording, without performing blind song recognition.

1. Run `python videos/shazam/prepare.py`, then `python videos/shazam/landmarks.py`. The second script checks the five time differences and writes the spectrum and pairs.json. Anchors are shown in tenth-second bins.
2. Preview ShazamV2 in `npm run studio`. Render with `npx remotion render src/index.tsx ShazamV2 out/shazam-v2.mp4 --codec=h264 --muted --crf=18 --jpeg-quality=80`. For a small public directory copy public/shazam into out/shazam-static/shazam and add `--public-dir=out/shazam-static`.
3. Run `python videos/shazam/finish.py --v2` to attach the original mix, validate the audio against the guide and cues and produce the preview and the 23.57–68.70 s excerpt.

Caption phrases are aligned to the same listening cues as the first edit. Exact word highlights are approximate. No TikTok take is included.
