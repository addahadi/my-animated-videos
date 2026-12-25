import React from 'react';
import {z} from 'zod';
import {AbsoluteFill} from 'remotion';
import {Presenter, poses, expressions} from './Presenter';

export const presenterSchema = z.object({
  pose: z.enum(poses),
  expression: z.enum(expressions),
  talking: z.boolean(),
  blink: z.boolean(),
  idle: z.boolean(),
  flip: z.boolean(),
  look: z.number().min(-1).max(1).step(0.1),
  tilt: z.number().min(-10).max(10),
  motion: z.number().min(0).max(1).step(0.1),
});
type Controls = z.infer<typeof presenterSchema>;
export const defaults: Controls = {
  pose:'point', expression:'confident', talking:false, blink:true,
  idle:true, flip:false, look:0, tilt:0, motion:1,
};
export const CharacterStudio = (props:Controls) => (
  <AbsoluteFill style={{justifyContent:'flex-end'}}>
    <Presenter {...props}/>
  </AbsoluteFill>
);
