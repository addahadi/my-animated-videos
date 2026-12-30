# Shared components (Runtime.tech)

Reuse these before creating anything new. All styling comes from `src/theme.ts` (generated from `plans/style.md`).
Components are presentational: they take progress values (`p`, 0..1, usually a `pop()` spring from `src/lib/time.ts`)
and never read the clock themselves, so scenes control all timing from `timeline.json`.

Timing helpers (`src/lib/time.ts`): `useClock()` gives absolute narration time `t` inside a scene, `evAt(events, i)`
reads a timeline event, `pop(t, at, fps, SPRING.x)` springs from an absolute time, `ramp(t, a, b, easing)` is a clamped
eased 0..1, `mix(a, b, p)` interpolates. `sec(seconds, fps)` is the only seconds-to-frames conversion.

| Component | File | Props (main) | Example |
|---|---|---|---|
| `GridCanvas` | Canvas.tsx | `mode: 'light' \| 'dark'`, `drift`, `spacing` | `<GridCanvas mode="dark" drift={t*12} />` |
| `HeaderStrip` | Canvas.tsx | `tag`, `mode`, `p` | `<HeaderStrip tag="HOW IT WORKS · ADS" />` |
| `ChapterPill` | Canvas.tsx | `text` (Arabic ok), `mode`, `p`, `icon` | `<ChapterPill text="دليل 1 · GPS" p={pillP} />` |
| `ScanLine` | Canvas.tsx | `y`, `left`, `width` | sweep: `y={top + p*height}` |
| `CaptionPill` | CaptionPill.tsx | `pages: CaptionPage[]`, `hidden` | mount once at composition level |
| `Card` | Labels.tsx | `style`, `lift` | `<Card style={{left, top, width, height}} />` |
| `Mono` | Labels.tsx | Latin-only uppercase label | `<Mono size={22}>APPS TESTED</Mono>` |
| `StickerPill` | Labels.tsx | `text`, `tone: red/green/yellow/ink/blue`, `p`, `rotate`, `size` | `<StickerPill text="MIC ON" tone="green" p={p} />` |
| `Stamp` | Labels.tsx | `text`, `p`, `rotate`, `size` | `<Stamp text="ماشي منطقي" p={p} />` |
| `XStamp` | Labels.tsx | `p`, `size` | big red X for "no" |
| `ValueTag` | Labels.tsx | `value`, `caption`, `p`, `string`, `mode` | hanging tag with damped swing |
| `PacketChip` | Labels.tsx | `label`, `icon`, `mode` | data/packet chips on a path |
| `SpeechBubble` | Labels.tsx | `text` or children, `tail`, `p` | conversation bubble |
| `LockedChip` | Labels.tsx | `open` 0..1, `mode`, `shake`, `label` (default TRUTH) | open-loop "VERDICT · LOCKED" |
| `ArText` | Labels.tsx | RTL Tajawal block, never letter-spaced | `<ArText size={70}>...</ArText>` |
| `DeviceMock` | Device.tsx | `width`, `height`, `children`, `flash`, `island` | generic phone, no logos |
| `StatusBar` | Device.tsx | `width`, `scale` | generic 9:41 status bar |
| `AdCard` | Device.tsx | `width`, `kind: shoe/headphones/watch/bag`, `faded`, `highlight` | feed ad |
| `PhoneFeed` | Device.tsx | `width`, `items`, `appear(i)`, `faded(i)`, `highlight(i)`, `scroll` | scrolling ad feed |
| `NodeBox` | Diagram.tsx | `icon`, `label`, `glow`, `glowColor`, `mode` | server / third party box |
| `DrawPath` | Diagram.tsx | `d`, `p`, `dashed`, `arrow`, `color`, `glow` | progressive SVG line/arrow |
| `quadPoint` | Diagram.tsx | point on a quadratic curve | move objects along a flow |
| `AppGrid` | Diagram.tsx | `cols`, `rows`, `tile`, `fill(i)`, `dim`, `red`, `hidden` | grid of generic apps |
| `Counter` | Diagram.tsx | `value`, `prefix`, `suffix` | rolling number |
| `ScaleBar` | Diagram.tsx | `width`, `p`, `value`, `markerP`, `title`, `markerLabel` | blueprint ruler + marker |
| `MiniUI` / `MiniRow` | MiniUI.tsx | card + rows with `highlighted`, `struck`, `tag` | the save frame |
| `TicketChip` | Web.tsx | `id`, `kicker`, `width`, `tone: yellow/red/paper`, `glow`, `mode` | the ID ticket (cookie, session id, pressing ticket) |
| `BrowserCard` | Web.tsx | `width`, `height`, `url`, `children`, `barRight` | minimal browser window with dot bar + URL pill |
| `ConsentBanner` | Web.tsx | `width`, `buttons: {label, tone, hl, hlColor, press}[]`, `scale` | generic cookie banner, invented copy |
| `ProfileCard` | Web.tsx | `width`, `title`, `rows: {icon, text, p, hl}[]`, `mode`, `rowH`, `textSize` | "file about you" that fills row by row |
| `TermLabel` | Web.tsx | `term`, `gloss`, `p`, `mode`, `size` | Latin term pill + Arabic gloss |
| `WorldDots` | Web.tsx | `width`, `height`, `p`, `color` | stylized dotted world (not a real map) |
| Web icons | Web.tsx | `CookieIcon, NewsIcon, PhoneGlyph, ShirtIcon, StarShape, UserGlyph` | 48x48 ink stroke |
| `Spinner` | Hardware.tsx | `size`, `angle` (deg, from the clock), `color`, `track` | loading ring |
| `SpeedBar` | Hardware.tsx | `width`, `value` 0..1, `label` | on-screen speed meter, red below 45% |
| `CameraView` | Hardware.tsx | `spin`, `loaded` 0..1, `subjectX` (0..1 or null) | viewfinder inside `DeviceMock`: slow camera, missed shot |
| `ChargeTank` | Hardware.tsx | `width`, `height`, `level`, `p`, `label` | blueprint: stored charge |
| `PowerMeter` | Hardware.tsx | `supply`, `needed`, `neededP`, `gapP`, `warn` | blueprint: power delivered vs NEEDED + yellow GAP bracket |
| `TapInset` | Hardware.tsx | `open`, `stream`, `need`, `p` | blueprint tap analogy (full tank, thin stream, needed flow) |
| `SpeedDial` | Hardware.tsx | `size`, `value` 0..1, `label`, `mode`, `color` | half-circle CPU/speed gauge |
| `TaskBox` | Hardware.tsx | `blocks` (fractional = dropping), `capacity`, `cols`, `label` | fixed capacity; extra blocks pile up red above |
| `StorageBar` | Hardware.tsx | `width`, `value`, `label` (Latin only) | segmented storage, red past 90% |
| `Thermometer` | Hardware.tsx | `height`, `value` | heat, red above 0.6 |
| `CauseChips` | Hardware.tsx | `items: {label, p, hl, tone}[]`, `title` | diagnosis strip filling one chip at a time |
| `NotifCard` | Hardware.tsx | `width`, `category`, `headline` (Arabic), `p`, `rotate`, `icon` | evidence / headline card (style.md NotifCard), invented copy |
| `LinkCard` | Scam.tsx | `width`, `title`, `meta`, `domain`, `cta`, `pulse`, `press` | chat link preview with invented city thumbnail + DOWNLOAD chip |
| `PlatformBox` | Scam.tsx | `kind: console/pc/phone`, `label`, `verdict: yes/no`, `verdictP`, `p`, `size` | generic device + check / cross ("available on X") |
| `FileChip` | Scam.tsx | `name`, `ext`, `p`, `wobble`, `tone: ink/red`, `size` | file icon with extension badge (downloads, malware) |
| `ThiefGlyph` | Scam.tsx | `size`, `fill`, `color` | masked bandit face (attacker / thief), 48x48 |
| `LoginGate` | Scam.tsx | `width`, `strike`, `open`, `p`, `account` | sign-in card: password struck out, LOCKED -> WELCOME BACK |
| `FanTower` | Scam.tsx | `height`, `angle` (deg from the clock), `heat`, `p` | blueprint PC tower with spinning fan |
| `LootBag` | Scam.tsx | `size`, `fill` 0..1, `bump` 0..1, `p`, children (label) | the thief's sack where stolen data lands |
| `SeriesPill` | Scam.tsx | `ep`, `p`, `size`, `mode` | "صح ولا كذب؟" verdict-series badge (+ episode) |
| `ImageCard` | Banking.tsx | `src`, `width`, `height`, `natural {w,h}`, `p`, `push` 0..1, `tilt`, `focus`, `blur [{x,y,w,h}]` (image px), `credit`, children | photo in the Card frame (style.md section 14): `<ImageCard src="slug/images/x.jpg" natural={{w:1280,h:854}} width={680} height={453} credit="PHOTO: NAME · CC BY 4.0" />` |
| `CodeChip` | Banking.tsx | `p`, `size`, `glow`, `dots` | yellow "CODE ••••" chip (a secret code / PIN that travels) |
| `WalletScreen` | Banking.tsx | `width`, `height`, `balance`, `name`, `zero` 0..1, `rows [{label, amount, p, tone}]`, `fake` 0..1, `code {p, dots}` | generic banking app screen for `DeviceMock` (name as text, no logo) |
| `SmsNotif` | Banking.tsx | `width`, `sender`, `text`, `link`, `p`, `linkGlow` | lock-screen SMS notification with a link chip |
| `Magnifier` | Banking.tsx | `size`, `p`, `ring`, children (zoomed content) | lens with handle |
| `AccessibilityScreen` | Banking.tsx | `width`, `height`, `rows [{label, on, highlight, fake}]` | Android-style settings list with toggles (drawn) |
| `AllowDialog` | Banking.tsx | `width`, `app`, `p`, `press` | "Allow X full control?" dialog, DENY / ALLOW |
| `AtmMock` | Banking.tsx | `width`, `label`, `screenText`, `p` | generic ATM front (label strip, screen, keypad, card slot) |
| `ChoiceButton` | Banking.tsx | `text`, `tone: green/red`, `p` | big answer button for the comment question |
| Banking glyphs | Banking.tsx | `KeyGlyph, SendGlyph, SmsGlyph, LayersGlyph, AtmGlyph, ShieldGlyph, CallGlyph` | 48x48, ink 3 px stroke |
| Icons | Icons.tsx | `MicIcon, EarIcon, EyeIcon, PinIcon, WifiIcon, HouseIcon, BatteryIcon, LockIcon, BrainIcon, CommentIcon, ServerIcon, SearchIcon, CursorIcon, PlayIcon, CartIcon, ClockIcon, CameraIcon, ShopIcon, Sneaker, ProductGlyph` | 48x48, ink 3 px stroke |
| More icons | Icons.tsx | `GearGlyph (angle), WrenchGlyph, BugGlyph, BookGlyph, CalendarGlyph, FigureGlyph (neutral person, no face), BossGlyph, MoonGlyph, RainGlyph, RoadGlyph, FlagGlyph, BulbGlyph, PhysicsGlyph, BuildingGlyph, EyesGlyph (drawn 👀)` | 48x48, same conventions |
| `InvoiceCard` | Cost.tsx | `width`, `title` (mono), `heading` (Arabic), `rows [{label, value, known 0..1, hl, tone, p, dim}]`, `rowH`, `labelSize`, `footer`, `p` | receipt that fills row by row; unknown rows show «؟» dashed: "where does the money go" |
| `PeopleGrid` | Cost.tsx | `n`, `cols`, `dot`, `gap`, `shown` 0..1 (fills RTL row by row), `lit` 0..1, `color`, `dimColor`, `stroke`, `pulse`, `phase` | head counts / user counts as dots (`1 dot = 10 people`) |
| `FormulaStrip` | Cost.tsx | `terms [{value, label, p, hl, tick, color}]`, `op`, `mode`, `termW`, `size` | a calculation, one term per spoken number (blueprint or light) |
| `RangeScale` | Cost.tsx | `width`, `min`, `max`, `ticks [{value,label}]`, `p`, `marks [{value,label,sub,p,tone,faded,struck,above}]`, `bracket {from,to,label,p}`, `mode` | money / number ruler with markers and a yellow range bracket |
| `DeadlineBar` | Cost.tsx | `width`, `p`, `done` 0..1, `deadline` 0..1, `startLabel`, `deadlineLabel` | project bar, red striped overrun past the deadline |
| `ComboReels` | Cost.tsx | `reels [{label, icon(size), lock (spring), spin (seconds)}]`, `cell`, `gap`, `p` | slot-machine reels that lock one by one (combinations, test cases, passwords) |
| `ModuleCard` | Cost.tsx | `label`, `icon`, `width`, `height`, `p`, `ok` 0..1 (green tick), `broken` 0..1 (red + crack) | a software module that gets fixed / breaks (regressions, dependencies) |
| `NetworkGraph` | Cost.tsx | `nodes [{x,y,p,tone,size}]`, `edges [{a,b,p,color,width,opacity}]`, `nodeSize`, `w`, `h`; helpers `ringLayout(n,cx,cy,r)`, `allPairs(n)` | people / services joined by lines that draw a→b (Brooks's law, microservices, social graphs) |
| `Hairball` | Cost.tsx | `n`, `degree`, `r`, `cx`, `cy`, `seed`, `color`, `p`, `opacity` | seeded dense network texture: a picture of scale, not a literal drawing |
| `CityPiece` | Cost.tsx | `kind: building/shop/street`, `width`, `height`, `p`, `chip` | drawn city object in a card (generic, no brands) |
| `MocapRig` | Cost.tsx | `walk` (phase), `variant: actor/avatar`, `size`, `p`, `markerP`; helpers `rigPose(walk)`, `rigMarkers(pose)` | motion capture: stick figure with 13 markers, and the game character driven by the same pose |

`ImageCard` also takes `crop {x, y, w, h}` (image px) to show exactly one region. `ChoiceButton` tones: `green / red / blue / yellow`, optional `icon`.

Audio: `src/lib/sfx.tsx` (`SfxTrack`, `SFX_FILES`) plays files from `public/sfx/` (generated by
`videos/phone-listening/make_sfx.py`). Unknown SFX names are skipped, never fatal.

## Shared by both styles

| Component | File | Props (main) | Example |
|---|---|---|---|
| `EndCard` | EndCard.tsx | `mark`, `scan`, `tagline`, `button`, `stamp`, `breathe`, `buttonText`, `objects`, `bg` | the Runtime.tech end card (Report section 6 scene 8), used by Report and World videos |

## World style (`plans/style-world.md`, tokens in `src/theme-world.ts`)

| Component | File | Props (main) | Example |
|---|---|---|---|
| `CityMap` | world/CityMap.tsx | paper city on the grid canvas: `seed`, `cam {x, y, scale, rotate}`, `tints: RoadTint[]`, `veil`, children in world px | `<CityMap cam={{x:1240,y:1500,scale:1}}>…</CityMap>` |
| `CITY`, `along` | world/CityMap.tsx | road centres (`xs`, `ys`), `along(points, distance)` → `{x, y, angle}` | drive a token along roads (right lane = centre ± 21) |
| `CarToken` | world/Tokens.tsx | flat ink-outlined token: `x`, `y`, `angle`, `kind: hero/neutral/threat/system`, `t`, `siren` | the viewer is always `hero` (yellow) |
| `DotToken` | world/Tokens.tsx | `x`, `y`, `kind`, `size`, `p`, icon children | users / phones / servers instead of cars |
| `Ping` | world/Tokens.tsx | `x`, `y`, `u` 0..1, `color`, `size` | radar ring: a device sending data |
| `LevelMeter` | world/Hud.tsx | `count`, `value` (fractional), `alert` 0..1, `p`, `rtl` | persistent level, fills right to left |
| `SlotTray` | world/Hud.tsx | `icons`, `fills[]` (springs), `p`, `alert`, `labels` | "what the system knows" |
| `ZoneOverlay` | world/Hud.tsx | `x`, `y`, `w`, `h` (world px), `label`, `p`, `pulse`, `color`, `fill` | dashed zone with a label pill |
| `IconDisc` | world/Panel.tsx | `size`, `p`, `x`, `y`, icon children | round Report card for a panel (panels use `GridCanvas`) |
| `TopCaption` | world/TopCaption.tsx | `pages: KeyPage[]` (words with `key: true` get the yellow chip), `hidden` | mount once at composition level instead of `CaptionPill` |
| `GaugeIcon`, `PhonePin` | world/Glyphs.tsx | `needle` / `size`, `pin` | slot and panel glyphs |
| `CarGlyph`, `SoundGlyph` | world/Glyphs.tsx | `size`, `color`, `fill` | car (side view) and hearing glyphs for slots and cards |
| `VisionCone` | world/Sensors.tsx | `x`, `y`, `angle`, `length`, `spread`, `p`, `pulse`, `alert` (red) | an agent's field of view (blue wedge, dashed edge): `<VisionCone x={cop.x} y={cop.y} angle={90} length={380} p={drawP} />` |
| `HearingRing` | world/Sensors.tsx | `x`, `y`, `r`, `p`, `pulse` | dashed hearing / sensor range |
| `StateBadge` | world/Sensors.tsx | `x`, `y`, `text`, `tone: ink/red/blue/yellow/green`, `p`, `zoom` (cam scale) | PATROL / CHASE / SEARCH pill above a token |
| `GhostCar` | world/Sensors.tsx | `x`, `y`, `angle`, `p`, `fade`, `zoom` | "last seen here": dashed car outline + pin |
| `EraChip` | world/Hud.tsx | `text`, `p`, `flash` | small HUD chip left of the meter (`GTA 5` / `GTA 6`, mode, version) |
| `EvidenceBoard` | world/Boards.tsx | `x`, `y`, `width`, `height`, `title`, `label`, `p`, `subject`, `items [{icon,label,x,y,p,rotate,string}]`, `grow`, `count` | "file about you": folder card, pinned items, red strings |
| `PollCard` | world/Boards.tsx | `x`, `y`, `width`, `question`, `p`, `options [{tag,label,tone,p,icon}]` | comment question with A/B options |
| `NpcToken` | world/GameAi.tsx | `x`, `y`, `size`, `face`, `shirt`, `hair`, `kind: npc/hero/deleted`, `p`, `ghost` (0..1 dashed red outline), `tag`, `tagTone`, `zoom` | a person from above (head on shoulders); swap `face`/`shirt` to show "same object, new look" |
| `BudgetBar` | world/GameAi.tsx | `value`, `limit`, `max`, `unit`, `label`, `p`, `flash`, `y`, `width` | HUD budget bar with a limit line; over = red, under = green (frame time, RAM, battery) |
| `LodRings` | world/GameAi.tsx | `x`, `y`, `rings [{r,label,p}]` (p sweeps each dashed ring in), `zoom`, `fill` | concentric dashed rings with labels (spawn ring, LOD / AI LOD distance levels, range) |
| `PoolBin` | world/GameAi.tsx | `x`, `y`, `w`, `h`, `p`, `count`, `glow`, `label` | object pool box (blue, recycle mark, idle slots) |
| `RingGlyph` `RecycleGlyph` `LodGlyph` `BarsGlyph` `ForkGlyph` `BedGlyph` `RunGlyph` `FaceGlyph` `PantsGlyph` `HairGlyph` `StopwatchGlyph` | world/GameAi.tsx | `size`, `color`, `fill` (`hand` 0..1 on the stopwatch) | 48 px ink glyphs for game-AI topics |
| `ServerFace` | world/Arena.tsx | `x`, `y`, `size`, `mood: awake/closed/wink/alert`, `look`, `p`, `label` | a server that reacts: refuses to talk, plays a trick, catches someone |
| `CoordCard` | world/Arena.tsx | `x`, `y`, `w`, `shown` 0..3, `fake`, `glow`, `values` | X Y Z position card that travels; `fake` = red dashed bait |
| `RamStick` | world/Arena.tsx | `x`, `y`, `w`, `glow`, `empty` | memory stick with one slot for a card |
| `Fighter` | world/Arena.tsx | `x`, `y`, `h`, `kind: solid/outline/ghost`, `color`, `phase` | generic player; outline = wallhack, ghost = decoy |
| `WallCard` `Monitor` `Crosshair` `ArLine` | world/Arena.tsx | position and size, `lock` on the crosshair | shooter-game vocabulary and a centred Arabic line |

## Diagrams shared by both styles

| Component | File | Props (main) | Example |
|---|---|---|---|
| `StateMachine` | StateMachine.tsx | `states [{id,label,sub,x,y,tone,icon,p,on,dim}]`, `arrows [{from,to,label,p,bend,hl}]`, `cardW`, `cardH` | state cards that light one at a time + labelled arrows that draw (game AI, traffic light, order status) |
| `ScoreBars` | Scores.tsx | `rows [{label,value,p,icon,unknown,tone}]`, `winner`, `crown`, `width`, `rowH` | labelled score bars with values, action icons and a crown on the winner (utility AI, ranking, votes) |
| `FilmStrip` | Scores.tsx | `y`, `scroll` (frames), `render(i)`, `frameW`, `frameH`, `visible`, `p`, `highlight`, `lift` | scrolling film strip with sprockets (fps, animation, video frames) |
Example of everything together: `src/videos/world-style-demo/` (composition `WorldStyleDemo`).

## Carousels (photo posts)

`src/components/carousel/Carousel.tsx`. One composition frame = one slide; register `<Name>-ig` (1080x1440) and `<Name>-tt` (1080x1920) with `CAROUSEL_SIZES`. Export with `node videos/carousels/stills.mjs <Name> <slug>` (PNGs + contact sheets in `out/<slug>/`).

| Component | Props (main) | Notes |
|---|---|---|
| `CarouselStrip` | `variant`, `slides: SlideDef[]`, `seams` | lays slides on one strip (grid continues across edges); slide content drawn in a 940x1300 safe box placed per platform; `seams` draws objects across slide edges in strip coords |
| `SlideHeader` | `i`, `n`, `mode`, `label` | wordmark, Latin label, counter `03 / 12` (body slides) |
| `Counter` | `i`, `n`, `mode` | counter alone (cover, end slide) |
| `SlideTitle` / `SlideBody` | `top`, `size`, `color` | Arabic RTL headline / body |
| `Hl` | `color` | marker highlight behind words |
| `SwipeCue` | `text` | dark pill with Darija verb + arrow to the next slide |

## Wi-Fi 100 Mega

Local SVG scenes in `src/videos/wifi-100-mega/Video.tsx` share the clock returned by `timing(frame)`. Use `<Picture {...timing(frame)}/>` for the animated sequence or `<Apartment {...timing(T.scenes[3].startFrame)}/>` for the cover.

| Scene | Purpose |
| --- | --- |
| Apartment | Phone, modem, floor plan and speed test |
| Wall | Signal attenuation through a wall |
| Symbols | Two and four signal points with bit labels |
| Checklist | Home experiment steps |
| Finish | Closing question |

## Character
See [Presenter](character/README.md) for the charcoal hoodie presenter, timed speech cues and Studio controls.

## Tickets, people and stock (`src/components/Ticket.tsx`)

| Component | Props (main) | Notes |
|---|---|---|
| `Person` | `x`, `y`, `size`, `color`, `name`, `mood: happy/calm/shock/sad`, `look` -1..1, `hair`, `dark` | drawn face for stories with two or more actors |
| `MatchTicket` | `x`, `y`, `width`, `tone: paper/red/green`, `owner`, `rotate`, `scale` | invented ticket, no real issuer |
| `StockDb` | `x`, `y`, `value`, `tone`, `pulse`, `label` | database drum with a big counter (dark canvas) |
