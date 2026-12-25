import React from 'react';
import {registerRoot,Composition} from 'remotion';
import {CharacterLibrary} from './Library';
registerRoot(()=> <Composition id="CharacterLibrary" component={CharacterLibrary} durationInFrames={405} fps={30} width={1080} height={1080}/>);
