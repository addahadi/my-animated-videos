import React, { useLayoutEffect, useRef } from 'react';
import { useCurrentFrame } from 'remotion';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { buildFinal } from './final';
import { buildRough } from './rough';
import { FPS, H, placeCamera, W } from './shared';

/** One invalid pixel would be smeared into a black block by the bloom, so clean the frame first. */
const Clean = { name: 'Clean', uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: 'uniform sampler2D tDiffuse;varying vec2 v;void main(){vec3 c=texture2D(tDiffuse,v).rgb;bool ok=c.r>=0.&&c.g>=0.&&c.b>=0.&&c.r<1e4&&c.g<1e4&&c.b<1e4;gl_FragColor=vec4(ok?min(c,vec3(30.)):vec3(0.),1.);}' };

/** One WebGL canvas. Every frame is a pure function of the frame number, so renders are repeatable. */
export const Stage: React.FC<{ variant: 'rough' | 'final'; clip?: string }> = ({ variant, clip }) => {
  const frame = useCurrentFrame();
  const canvas = useRef<HTMLCanvasElement>(null);
  const draw = useRef<((t: number) => void) | null>(null);
  useLayoutEffect(() => {
    const renderer = new THREE.WebGLRenderer({ canvas: canvas.current!, antialias: variant === 'rough', preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(1); renderer.setSize(W, H, false);
    const cam = new THREE.PerspectiveCamera(66, W / H, 0.1, 1500);
    if (variant === 'rough') {
      const w = buildRough();
      draw.current = (t) => { placeCamera(cam, t); w.update(t, cam); renderer.render(w.scene, cam); };
    } else {
      renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
      renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      const w = buildFinal(renderer);
      const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 }));
      composer.addPass(new RenderPass(w.scene, cam));
      composer.addPass(new ShaderPass(Clean));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), 0.42, 0.65, 1));
      composer.addPass(new OutputPass());
      draw.current = (t) => { placeCamera(cam, t); w.update(t, cam); composer.render(); };
    }
    return () => { draw.current = null; renderer.dispose(); };
  }, [variant]);
  useLayoutEffect(() => { draw.current?.(frame / FPS); }, [frame, variant]);
  return <canvas ref={canvas} width={W} height={H} style={{ position: 'absolute', inset: 0, width: W, height: H, clipPath: clip }} />;
};
