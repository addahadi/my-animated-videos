---
name: video-planner
description: Plan the visuals, animation, audio sync and engagement design for a faceless tech-education video before it is built. Use after the script exists and the voice is recorded, when the user provides both and asks for a storyboard, visual plan, animation plan, scene breakdown, or how to represent the script so the audience understands it and likes, saves, shares or follows. Produces a scene-by-scene plan and a timeline file for Remotion, Manim or Motion Canvas.
---

# Video Planner

Read RUNTIME.md and the matching script, recordings, existing plan and timeline first. Plan what viewers see and hear in sync with the creator's voice. Stop at planning unless asked to build. Follow the current request and approved episode decisions first. Preserve the scope of a focused revision.

Keep the craft constraints below (audio integrity, accuracy, accessibility, asset rights and valid timing). Creative patterns are options. Accept a creator's new format even if no example below resembles it. Do not turn one episode's successful choice into the next episode's requirement.

## Review the opening

Look at the first frame, the first three seconds and the first ten seconds with and without sound. Identify what the viewer can notice, predict or question and what changes as the answer unfolds. Check that the first spoken reference points to something easy to find. When a generic device shot could read as an ad, try showing the mechanism in action. Consider opening on a real clip, the creator’s current approach. Pick recognizable footage the audience cares about. The puzzle can come from the clip or from the spoken question about it. Mark one detail, carry that detail into the animation and return to the clip for the payoff. See “Real clips in the hook” in RUNTIME.md. List each clip’s source and reuse permission in the plan.

The creator likes expressive objects. Eyes, a blink or a shifting mouth can show a change in state, as with the WiFi router. Use this selectively and keep the technical cause clear. For a replacement hook, plan the bridge to the first retained sentence and preserve the detail it refers to.

## Account context (edit this block if anything changes)

- Brand: Runtime.tech (use this exact name; never "Claude DZ" or "Claude.dz"). Faceless: voice, animation, kinetic text, big captions. Keep the presenter off camera and use the creator’s recorded voice. Drawn expressions on objects are welcome.
- Platforms: Instagram Reels (primary) and Facebook Reels use the main cut. TikTok uses a separate short cut with its own recording, or the main cut when the creator chooses that (valid for gaming explainers). Vertical 1080x1920.
- Language: natural Algerian Darija. Follow the recording and use recognizable spellings for local terms. Isolate Latin labels and numbers in RTL layouts.
- Audience: about 70% general (no tech background), 30% tech (students, juniors, career switchers).
- Typical lengths are 60–180 s for Reels and 30–50 s for TikTok. Use the actual recording, including deliberate experiments outside these ranges.
- Prefer reusable components where they help. Custom footage, a quiet demonstration or a one-off diagram can be the best fit.

## Inputs

1. **Script** (required): ideally the markdown from `reel-script-writer` (`scripts/<slug>.md`). If the user pastes raw text, treat each sentence as a line.
2. **Audio** (required): the recorded voice file. A CapCut SRT of the same recording is welcome as a timing aid, but it does not replace the audio.
3. **Existing style guides.** The channel has two styles: **Report** (`plans/style.md`) and **World** (`plans/style-world.md`). Pick one per video with section 0 of `plans/style-world.md` (Report for evidence, prices, comparisons and decisions; World for processes that move through space and systems that watch and react). Say the choice and the reason in one line in the plan. A World video may cut to a Report card for its save frame, and both styles share the same end card. Look at the matching references folder (`references/runtime-style/` or `references/world-style/`) before planning scenes. If the user names a style, use it.

If the script or the audio is missing, ask for it in one line and stop. Do not invent a script, and do not plan on estimated timing.

**The recording is the fixed constraint.** The user always records before planning, so the visuals adapt to the voice, not the other way around.

**Separate cuts.** Plan each requested cut from its own recording. A main-only project can proceed independently. When both are requested, plan the main cut first and adapt the short cut to its own spoken promise and rhythm. Reuse scenes only where they fit.
- Save it as `plans/<slug>-tiktok-plan.md` (a short plan: storyboard, engagement map, retention check, and a list of reused versus new scenes) and `plans/<slug>-tiktok-timeline.json`.
- If a requested recording is absent, flag that cut and finish the available one. Never simulate a TikTok take by trimming the main voice.

## Step 0: Get the timing

- Read the exact duration with `ffprobe`.
- Find the pauses with `ffmpeg -i <audio> -af silencedetect=noise=-35dB:d=0.25 -f null -`. Pauses between phrases are the most reliable anchors for line boundaries, more reliable than transcription.
- Listen to each take. Use pauses, emphasis and any matching SRT to locate beats. Treat automatic Darija transcription as a hint. Compare the spoken opening, claims, figures, missing words and ending against the script. Report discrepancies and preserve the recorded take. Resolve ambiguous duplicates before committing to an order.
- Preserve originals and spoken order. For several clips, document source ranges, any trims, fades or holds and their output positions. Use a separate guide or an explicit edit map. Check joins by ear. Keep meaningful pauses. No silent rewrites or time stretching.
- Use 30 fps unless specified. Anchor each boundary once on the frame grid. Store integer frames with exclusive ends and derive seconds from them. Cover all audio, allowing less than one final frame of pad if needed. Distinguish measured duration from estimated cue placement.

## Step 1: Choose an approach

Identify the promise, what viewers already recognize, and the most difficult idea or emotional beat. Decide what would make someone stay or repeat the experiment. Follow the chosen approach. If the brief is open, consider different options and pick the one best supported by the voice. No need to impose a mystery, challenge or technical lesson on every format.

## Step 2: Design the visual progression

Select one or several representations. Explain each meaningful change of view. Preserve geography, units, reference points or a sound cue when continuity matters. Keep the chosen channel style. A change of representation does not require a new style guide.

- An observed game detail can lead from footage into a model and back to a prediction.
- A practical experiment can start with an outcome, revisit the baseline, isolate one variable and show what viewers can try. Label simulations and unverified figures on first appearance and wherever they could be mistaken for evidence.
- A song challenge can begin with sound and a visual instruction. Let the guessing window breathe and withhold identifying details until the recorded reveal.
- A walkthrough may give the answer immediately. A slow comparison may need a single stable shot. Comedy can hold on a reaction or end abruptly.
- Other approaches and combinations are welcome. Use the script writer's chosen experiment as the starting point.

## Step 3: Pick a representation for every beat

Use this table as a starting point, not a cage.

| Idea type | Best representation | Typical tool |
|---|---|---|
| Invisible process (HTTP, DNS, hashing) | Make it visible: a moving object along a path, X-ray view, labeled stages that light up in turn | Motion Canvas / Remotion |
| Abstract concept (cloud, API, token) | Concrete analogy first, then reveal the real term and snap the label onto the analogy | Remotion |
| Comparison | Split screen, same layout both sides, differences highlighted | Remotion |
| Sequence | Timeline or numbered steps that build one at a time, previous steps dimmed | Motion Canvas |
| Structure / hierarchy | Nested boxes or a tree that grows | Manim / Motion Canvas |
| Algorithm / data structure | Step-by-step animation with values, highlight the active element | Manim |
| Scale / number | Zoom in or out, or bars that grow so the size is felt | Remotion / Manim |
| Code | Short snippet (5 lines max), highlight one line at a time, show the result next to it | Remotion / Motion Canvas |
| Story (bug, outage) | Timeline with dates, a "what the engineer saw" screen, the moment of failure with a pause | Remotion |
| Opinion / advice | Big kinetic text, a bold before/after, minimal decoration | Remotion |

Inspiration, always check accuracy first: HTTP request as a letter with an address, API as a waiter between you and the kitchen, hashing as a one-way shredder, session vs JWT as a coat-check ticket vs a self-contained ID card, stack as plates, queue as a bakery line, Big O as a race between curves.

**Image or animation.** For every beat, decide whether a real image explains it better than an animation (rules in `plans/style.md` section 14). Use an image for real-world things the viewer must recognize (a place, an object, a real-looking example); keep animation for processes and mechanisms. An image scene is still built on the style system (`ImageCard` plus labels, arrows or stamps), never a bare photo.

**Brand logos (creator's rule, 2026-11-21):** when the video talks about a real brand, app or service (BaridiMob, Algérie Poste, Play Store, App Store, Facebook, Telegram…), show its **real logo** as an image instead of drawing a stand-in. Use the official logo file (Wikimedia Commons or the brand's own site), keep it unaltered and recognizable, and list it in the plan's Images table. Limits: never make the video look like it comes from that brand (no fake official screens signed with the logo, no logo on the scammer's side, the `Runtime.tech` header stays), and never put a real logo on something fake (a fake app, a fake page): fakes stay drawn and labelled as fake.

**Finding images.** Search the web for each image the plan needs, free-licence sources first (Wikimedia Commons, Pexels, Unsplash, Pixabay). Download the chosen file to `public/<slug>/images/<id>.<ext>` and record its source URL and licence in the plan's **Images** table. If no suitable image is found, or the only good ones are press photos or screenshots, mark the row `needed from user` with a precise description, and ask the user for it in the reply. Check every downloaded image by opening it (Read tool) before keeping it.

For complex ideas, reveal elements progressively when that helps. A complete chart, still or side-by-side comparison can appear immediately when viewers need the context. Make the current focus clear.

## Step 4: Sync to the voice

Use the spoken cue, breath, musical beat or intentional silence to time each event. A setup can lead the voice, a result can land on its word, and a reaction can follow. Avoid revealing a withheld answer early. Plan captions in the chosen style and match recorded words. Music, effects, transitions and accents are optional. Preserve voice intelligibility and use only licensed sound.

## Step 5: Check understanding

Explain necessary terms at the point of use. Aim for 3 or 4 named terms on screen for a general audience. If the recording has more, give the essential ones a label and keep the rest visually quiet. Demonstrate mechanisms with concrete examples and distinguish measurements from illustrations. Show what stays fixed, what changes, and what cannot be concluded. Use a recap only when useful. Check legibility and comprehension muted. For a sound-dependent idea, provide the task and context visually without spoiling the answer.

## Step 6: Plan attention and evaluate experiments

- Choose an opening that works for the recorded premise. Text, a revealing action, an unanswered sound or a staged story can all work. Hook duration, frame-zero text and timing of the payoff are creative choices.
- Change the image when the viewer needs new information. Give them enough time to read, predict or notice a change. Review confusing stretches and rushed reveals. No fixed cut interval, re-hook quota or mandatory loop.
- Give a recorded share line its own beat right after the payoff. If the script has a share line that was not recorded, flag it in Script feedback and close the gap. Never replace it with a silent card mid-video.
- Preserve the spoken ending. Use a checklist, comment, save, follow, series tease or callback only when it serves the approved idea. A clean finish can stand alone. Never invent additional requests, promises or evidence.
- For a test, state what changes, what stays comparable and the signal to watch. Examples include three-second skip for the opening, a retention dip near a difficult explanation, or saves per reach for a home test. If comparing posts, use recent same-platform results of similar age and length when available. Record dates, denominator and limitations. Historical November data and the December GTA and Shazam examples in the Reel writer are context only. Avoid fixed benchmarks, causal claims and needless analytics pulls.
- For a complete plan, suggest a readable cover based on a representative moment.

## Step 7: Technical specs and safe zones

- Canvas 1080x1920, 30 fps. Export H.264, no watermark from the editor.
- Keep critical material clear of app overlays, especially the right rail, top 250 px and bottom 450 px. Follow the chosen guide for caption position. World uses the upper caption pill.
- Minimum text size about 64 px for captions, 48 px for labels. High contrast on every background.
- **Arabic text:** Darija in Arabic script needs right-to-left rendering and an Arabic-capable font (for example Cairo, Tajawal, IBM Plex Sans Arabic or Noto Sans Arabic). Mixed text with Latin tech terms must keep the correct bidi order, so test a sample line early. Remotion (HTML/CSS) handles this well with `dir="rtl"`. **Manim's Arabic shaping is unreliable**: use Manim only for diagrams with Latin or numeric labels, and overlay Arabic text in Remotion or CapCut. Flag this in the plan whenever a Manim scene contains Arabic.
- Tool routing: Remotion for text, UI mockups, kinetic type and compositing; Manim for math, algorithms and graphs; Motion Canvas for flow diagrams and code animation; CapCut for captions and the final edit.

## Step 8: Visual system

Use the selected existing channel guide. Respect approved caption placement and preserve the recorded ending. A branded end card is optional. Specify relevant choices below.

- Palette tokens (background, text, one primary accent, one secondary accent, one warning color) with hex values.
- Fonts (one Arabic, one Latin or monospace for code) and sizes.
- Motion rules: easing curve, default durations (for example pop 0.25 s, move 0.5 s), how things enter and exit.
- Icon / illustration style and stroke width.
- Recurring elements (a mascot object, a lower-third, a "term" label style, an end card).

## Step 9: Production plan

- List the **assets and components** needed (for example `Terminal`, `BrowserWindow`, `Packet`, `SplitCompare`, `CaptionTrack`, `TermLabel`). Mark which already exist and which are new, and design new ones to be reusable for other videos.
- Give each scene an effort tag: S (under 30 min), M (about 1 to 2 h), L (half a day or more).
- Suggest a build order based on timing and the most uncertain or important visual.
- Provide an **MVP fallback**: which scenes can be simplified (static diagram with highlight instead of full animation) if time is short, without breaking the idea.
- Flag risks (Arabic text in Manim, heavy scenes, licensing of music or images).

## Script feedback (do not rewrite silently)

Because the audio is already recorded, solve problems in the visuals first: split a long line across two scenes, hold a frame, add a caption emphasis, or trim dead air in the edit. Suggest a script change, which means re-recording that line, only when no visual fix works. List it under **Script feedback** with the exact line, the reason, and a concrete tweak. Do not change the script text yourself.

## Outputs

For full planning, save the Markdown and JSON in this workspace and summarize the important decisions in the reply. Adapt the Markdown to the scope. Omit unused prompts and sections. Preserve the timeline contract.

1. `plans/<slug>-plan.md` with this layout:

```
# Plan: <title>

- Promise: <one sentence>
- Audience: general | tech | Length: <s> (measured from the audio)
- Approach: <visual choices and transitions>
- Hardest idea: <idea> -> <visual solution>
- Style: <Report (plans/style.md) | World (plans/style-world.md)>, <one-line reason>; mixed-in Report scenes: <none | which>

## Cover frame
<description>

## Storyboard
| # | In-Out (s) | Voiceover (Darija) | Representation (what and why) | Motion and build steps | On-screen text | SFX / music | Tool | Role |
|---|------------|--------------------|-------------------------------|------------------------|----------------|-------------|------|------|

## Viewer experience
<opening, pacing, payoff and actual ending as applicable>
<experiment and measurement if relevant>

## Images
| Id | Scene | What it shows (and why an image) | File | Source URL | Licence / status |
|----|-------|----------------------------------|------|------------|------------------|

## Components and assets
| Name | New / existing | Used in scenes | Effort |
|------|----------------|----------------|--------|

## Build order
1. ...

## MVP fallback
- ...

## Script feedback
- ... or "none"

## Risks
- ...
```

2. `plans/<slug>-timeline.json` for the animation code:

```json
{
  "fps": 30,
  "width": 1080,
  "height": 1920,
  "audioFile": "<path to the recorded voice>",
  "style": "report | world",
  "scenes": [
    {
      "id": 1,
      "startSec": 0.0,
      "endSec": 2.4,
      "startFrame": 0,
      "endFrame": 72,
      "voiceover": "...",
      "component": "Packet",
      "props": {},
      "onScreenText": "...",
      "sfx": ["whoosh"],
      "tool": "remotion",
      "role": "hook"
    }
  ]
}
```

Validate continuous coverage from frame zero to the end of the edited audio. Check frame and second agreement, source intervals, file paths, cut boundaries and storyboard correspondence. Use the measured guide duration for multi-take edits.

Use the separate TikTok filenames above when that cut is requested and available.

## Batch and series mode

- Reuse layouts when helpful. For controlled comparisons, keep the agreed constants. A series teaser is optional.

## Final checklist (fix before answering)

- [ ] Requested cuts match their own recordings. Trims, pauses and discrepancies are documented. Originals remain intact.
- [ ] A recorded share line has its own beat after the payoff. No silent card fills a missing line.
- [ ] The opening, transitions, pacing and ending fit the chosen approach. No extra prompts were imposed.
- [ ] Demonstrations distinguish real evidence from examples. Important terms and limitations are clear.
- [ ] Optional experiments name an observable signal and relevant limitations.
- [ ] Required image sources and licences are documented or missing assets are flagged.
- [ ] Safe zones, text sizes and Arabic rendering are handled (Manim never carries Arabic text).
- [ ] Component choices and effort are documented, and an MVP fallback exists.
- [ ] Timeline JSON matches the storyboard and covers the full duration.
- [ ] Visual fixes were tried before any script change was suggested, and the script was not changed silently.
