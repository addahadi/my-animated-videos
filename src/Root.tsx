import { AntiCheat, TOTAL_FRAMES as antiCheatFrames } from './videos/anti-cheat/Video';
import { LastTicket, TOTAL_FRAMES as lastTicketFrames } from './videos/last-ticket/Video';
import {GameLagV3} from './videos/game-lag/VideoV3';
import {GameLag} from './videos/game-lag/Video';
import {CharacterStudio,defaults,presenterSchema} from './components/character/Studio';
import {CharacterLibrary} from './components/character/Library';
import {Story,storyDuration} from './videos/wifi-100-mega/Story';
import {WifiHookB} from './videos/wifi-100-mega/HookB';
import {WifiCover,Wifi100Mega,duration as wifiDuration} from './videos/wifi-100-mega/Video';
import React from 'react';
import { Composition, Folder, Still } from 'remotion';
import { theme } from './theme';
import { PhoneListening, scenes as phoneListeningScenes } from './videos/phone-listening/Video';
import phoneListeningTimeline from './videos/phone-listening/timeline.json';
import { WhyCookies, scenes as whyCookiesScenes } from './videos/why-cookies-exist/Video';
import whyCookiesTimeline from './videos/why-cookies-exist/timeline.json';
import { PhoneSlowdownV2, scenes as phoneSlowdownV2Scenes } from './videos/phone-slowdown-v2/Video';
import phoneSlowdownV2Timeline from './videos/phone-slowdown-v2/timeline.json';
import { Gta6FakeDownload, scenes as gta6Scenes } from './videos/gta6-fake-download/Video';
import gta6Timeline from './videos/gta6-fake-download/timeline.json';
import { BaridimobScams, BaridimobScamsTiktok, scenes as baridimobScenes, tiktokScenes as baridimobTiktokScenes } from './videos/baridimob-scams/Video';
import baridimobTimeline from './videos/baridimob-scams/timeline.json';
import { WorldStyleDemo, WORLD_DEMO_FRAMES } from './videos/world-style-demo/Video';
import { Gta6PoliceMemory, TOTAL_FRAMES as gta6PoliceFrames } from './videos/gta6-police-memory/Video';
import gta6PoliceTimeline from './videos/gta6-police-memory/timeline.json';
import { Gta6Cost, TOTAL_FRAMES as gta6CostFrames } from './videos/gta6-cost/Video';
import gta6CostTimeline from './videos/gta6-cost/timeline.json';
import { Gta6Npcs, TOTAL_FRAMES as gta6NpcsFrames } from './videos/gta6-npcs/Video';
import gta6NpcsTimeline from './videos/gta6-npcs/timeline.json';
import { Gta6NpcsV2, Gta6NpcsV3 } from './videos/gta6-npcs/V2';
import { CarouselDemo, SIZES, SLIDES } from './videos/carousel-demo/Carousel';
import { RiemannCarousel, RIEMANN_SLIDES } from './videos/riemann-claude/Carousel';
import { CAROUSEL_SIZES } from './components/carousel/Carousel';
import './fonts';
import {Shazam, ShazamV2, duration as shazamFrames} from './videos/shazam/Video';

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Runtime-tech">
      <Composition id="game-lag-v3" component={GameLagV3} defaultProps={{captions:true}} durationInFrames={2817} width={1080} height={1920} fps={30}/>
      <Composition id="game-lag" component={GameLag} defaultProps={{captions:true}} durationInFrames={2758} width={1080} height={1920} fps={30}/>
      <Composition id="CharacterStudio" component={CharacterStudio} schema={presenterSchema} defaultProps={defaults} durationInFrames={180} fps={30} width={1080} height={834} />
      <Composition id="CharacterLibrary" component={CharacterLibrary} durationInFrames={405} fps={30} width={1080} height={1080} />
      <Composition id="WifiHookB" component={WifiHookB} durationInFrames={wifiDuration-86} fps={30} width={1080} height={1920} />
      <Composition id="WifiStory" component={Story} durationInFrames={storyDuration} fps={30} width={1080} height={1920} />
      <Still id="WifiCover" component={WifiCover} width={1080} height={1920} />
      <Composition id="Wifi100Mega" component={Wifi100Mega} durationInFrames={wifiDuration} fps={30} width={1080} height={1920} />
      <Composition id="Shazam" component={Shazam} durationInFrames={shazamFrames} fps={30} width={1080} height={1920} defaultProps={{captions:true}} />
      <Composition id="ShazamV2" component={ShazamV2} durationInFrames={shazamFrames} fps={30} width={1080} height={1920} defaultProps={{captions:true}} />
      <Composition
        id="PhoneListening"
        component={PhoneListening}
        durationInFrames={phoneListeningScenes[phoneListeningScenes.length - 1].endFrame}
        fps={phoneListeningTimeline.fps}
        width={theme.canvas.width}
        height={theme.canvas.height}
        defaultProps={{ captions: true }}
      />
      <Composition
        id="WhyCookiesExist"
        component={WhyCookies}
        durationInFrames={whyCookiesScenes[whyCookiesScenes.length - 1].endFrame}
        fps={whyCookiesTimeline.fps}
        width={theme.canvas.width}
        height={theme.canvas.height}
        defaultProps={{ captions: true }}
      />
      <Composition
        id="PhoneSlowdownV2"
        component={PhoneSlowdownV2}
        durationInFrames={phoneSlowdownV2Scenes[phoneSlowdownV2Scenes.length - 1].endFrame}
        fps={phoneSlowdownV2Timeline.fps}
        width={theme.canvas.width}
        height={theme.canvas.height}
        defaultProps={{ captions: true }}
      />
      <Composition
        id="Gta6FakeDownload"
        component={Gta6FakeDownload}
        durationInFrames={gta6Scenes[gta6Scenes.length - 1].endFrame}
        fps={gta6Timeline.fps}
        width={theme.canvas.width}
        height={theme.canvas.height}
        defaultProps={{ captions: true }}
      />
      <Composition
        id="BaridimobScams"
        component={BaridimobScams}
        durationInFrames={baridimobScenes[baridimobScenes.length - 1].endFrame}
        fps={baridimobTimeline.fps}
        width={theme.canvas.width}
        height={theme.canvas.height}
        defaultProps={{ captions: true }}
      />
      <Composition
        id="BaridimobScams-tiktok"
        component={BaridimobScamsTiktok}
        durationInFrames={baridimobTiktokScenes[baridimobTiktokScenes.length - 1].endFrame}
        fps={baridimobTimeline.fps}
        width={theme.canvas.width}
        height={theme.canvas.height}
        defaultProps={{ captions: true }}
      />
      <Composition
        id="Gta6PoliceMemory"
        component={Gta6PoliceMemory}
        durationInFrames={gta6PoliceFrames}
        fps={gta6PoliceTimeline.fps}
        width={theme.canvas.width}
        height={theme.canvas.height}
        defaultProps={{ captions: true }}
      />
      <Composition
        id="Gta6Cost"
        component={Gta6Cost}
        durationInFrames={gta6CostFrames}
        fps={gta6CostTimeline.fps}
        width={theme.canvas.width}
        height={theme.canvas.height}
        defaultProps={{ captions: true }}
      />
      <Composition
        id="Gta6NpcsV3"
        component={Gta6NpcsV3}
        durationInFrames={gta6NpcsFrames - 87}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ captions: true }}
      />
      <Composition
        id="Gta6NpcsV2"
        component={Gta6NpcsV2}
        durationInFrames={gta6NpcsFrames - 87}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ captions: true }}
      />
      <Composition
        id="Gta6Npcs"
        component={Gta6Npcs}
        durationInFrames={gta6NpcsFrames}
        fps={gta6NpcsTimeline.fps}
        width={theme.canvas.width}
        height={theme.canvas.height}
        defaultProps={{ captions: true }}
      />
      <Composition
        id="AntiCheat"
        component={AntiCheat}
        durationInFrames={antiCheatFrames}
        fps={30}
        width={theme.canvas.width}
        height={theme.canvas.height}
        defaultProps={{ captions: true }}
      />
      <Composition
        id="LastTicket"
        component={LastTicket}
        durationInFrames={lastTicketFrames}
        fps={30}
        width={theme.canvas.width}
        height={theme.canvas.height}
        defaultProps={{ captions: true }}
      />
      <Composition
        id="WorldStyleDemo"
        component={WorldStyleDemo}
        durationInFrames={WORLD_DEMO_FRAMES}
        fps={30}
        width={theme.canvas.width}
        height={theme.canvas.height}
        defaultProps={{ captions: true }}
      />
      <Composition
        id="CarouselDemo-ig"
        component={CarouselDemo}
        durationInFrames={SLIDES}
        fps={30}
        width={SIZES.ig.w}
        height={SIZES.ig.h}
        defaultProps={{ variant: 'ig' as const }}
      />
      <Composition
        id="CarouselDemo-tt"
        component={CarouselDemo}
        durationInFrames={SLIDES}
        fps={30}
        width={SIZES.tt.w}
        height={SIZES.tt.h}
        defaultProps={{ variant: 'tt' as const }}
      />
      <Composition
        id="RiemannCarousel-ig"
        component={RiemannCarousel}
        durationInFrames={RIEMANN_SLIDES.length}
        fps={30}
        width={CAROUSEL_SIZES.ig.w}
        height={CAROUSEL_SIZES.ig.h}
        defaultProps={{ variant: 'ig' as const }}
      />
      <Composition
        id="RiemannCarousel-tt"
        component={RiemannCarousel}
        durationInFrames={RIEMANN_SLIDES.length}
        fps={30}
        width={CAROUSEL_SIZES.tt.w}
        height={CAROUSEL_SIZES.tt.h}
        defaultProps={{ variant: 'tt' as const }}
      />
    </Folder>
  );
};


