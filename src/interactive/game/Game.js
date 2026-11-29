import React, { Suspense, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useStore, useThree } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import * as THREE from 'three';
import Player, { createCharacterState } from './player/Player';
import FollowCamera from './player/FollowCamera';
import { Sky, CloudSea, CloudPuffs, Lighting, PALETTE } from './world/Atmosphere';
import Terrain from './world/Terrain';
import Foliage from './world/Foliage';
import Spawn from './world/Spawn';
import Landmarks from './world/Landmarks';
import { JumpPads, Shards, ZoneTracker } from './world/Gameplay';
import { TapPicker } from './world/Clickable';
import Particles, { Fireflies } from './fx/Particles';
import Effects from './fx/Effects';
import { attachMouse, pollGamepad } from './input/input';
import { getState, setState, useGame, runtime } from './core/store';
import { emit } from './core/events';
import { TIERS, TIER_SETTINGS } from './core/quality';
import { SPAWN } from './core/layout';

function Ready() {
  useEffect(() => {
    if (getState().phase === 'loading') setState({ phase: 'title' });
  }, []);
  return null;
}

// Drop the robot out of the sky when the player presses start.
function IntroDirector({ character }) {
  const phase = useGame(s => s.phase);
  useEffect(() => {
    if (phase !== 'intro') return undefined;
    runtime.teleport = { x: SPAWN.x, y: SPAWN.y + 18, z: SPAWN.z, yaw: SPAWN.yaw };
    character.frozen = true;
    const t = setTimeout(() => {
      character.frozen = false;
      setState({ phase: 'playing' });
    }, 2300);
    return () => clearTimeout(t);
  }, [phase, character]);
  return null;
}

// Resizing the drawing buffer (a dpr change on a quality-tier switch, or a
// viewport resize) clears the canvas to transparent. The next frame often
// stalls while shaders recompile for the new shadow / post settings, and
// until it lands the browser shows the empty canvas, i.e. the orange page
// background. Repaint in the same task as the resize so a cleared buffer is
// never presented: a slow switch now reads as a brief freeze, not a flash.
function RepaintOnResize() {
  const store = useStore();
  useEffect(
    () =>
      store.subscribe((state, prev) => {
        if (
          state.viewport.dpr !== prev.viewport.dpr ||
          state.size.width !== prev.size.width ||
          state.size.height !== prev.size.height
        ) {
          state.advance(performance.now());
        }
      }),
    [store]
  );
  return null;
}

// Auto quality. Each tier switch resizes the canvas and recompiles shaders,
// so it must be rare: only measure once the intro drop and the first-frame
// shader compiles are over, and only ever step down. Stepping up was what
// made it flip-flop on 60 Hz phones (a smooth 60 fps clears the 58 fps
// upper bound, the heavier tier then drops back, and so on).
const MONITOR_WARMUP_MS = 4000;
function AutoQuality({ onDecline }) {
  const phase = useGame(s => s.phase);
  const [armed, setArmed] = React.useState(false);
  useEffect(() => {
    if (phase !== 'playing') return undefined;
    const t = setTimeout(() => setArmed(true), MONITOR_WARMUP_MS);
    return () => clearTimeout(t);
  }, [phase]);
  if (!armed) return null;
  return <PerformanceMonitor bounds={refresh => (refresh > 90 ? [55, 100] : [44, 58])} onDecline={onDecline} />;
}

const gamepadAction = action => emit('uiAction', action);

function InputBridge() {
  const { gl } = useThree();
  useEffect(() => attachMouse(gl.domElement), [gl]);
  useFrame((_, dt) => pollGamepad(dt, gamepadAction));
  return null;
}

function World({ tier, character }) {
  const s = TIER_SETTINGS[tier];
  return (
    <>
      <Sky />
      <CloudSea />
      <CloudPuffs count={s.clouds} />
      <Lighting shadows={s.shadows} shadowSize={s.shadowSize} />
      <Terrain />
      <Foliage tier={tier} />
      <Spawn />
      <Landmarks />
      <JumpPads />
      <Shards />
      <ZoneTracker />
      <TapPicker />
      <Fireflies count={s.fireflies} />
      <Particles tier={tier} character={character} />
    </>
  );
}

export default function Game() {
  const tier = useGame(s => s.tier);
  const quality = useGame(s => s.quality);
  const paused = useGame(s => s.paused || s.mapOpen);
  const settings = TIER_SETTINGS[tier];
  const character = useMemo(() => createCharacterState(), []);
  const stepDown = () => {
    if (getState().quality !== 'auto') return;
    const i = TIERS.indexOf(getState().tier);
    const next = TIERS[Math.max(0, i - 1)];
    if (next !== getState().tier) {
      setState({ tier: next });
      emit('tierChanged', { tier: next });
    }
  };

  return (
    <Canvas
      className="gx-canvas"
      shadows={settings.shadows ? 'soft' : false}
      dpr={settings.dpr}
      gl={{
        antialias: tier === 'low',
        powerPreference: 'high-performance',
        stencil: false,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      camera={{ fov: 52, near: 0.1, far: 900, position: [30, 14, 20] }}
      onCreated={({ gl, scene, camera }) => {
        gl.setClearColor(PALETTE.horizon);
        if (process.env.NODE_ENV !== 'production' && window.__gx) Object.assign(window.__gx, { scene, gl, camera });
      }}
    >
      <fog attach="fog" args={[PALETTE.fog, 75, 300]} />
      {quality === 'auto' && <AutoQuality onDecline={stepDown} />}
      <RepaintOnResize />
      <InputBridge />
      <Suspense fallback={null}>
        <Physics timeStep={1 / 60} updatePriority={-50} gravity={[0, -22, 0]} paused={paused}>
          <World tier={tier} character={character} />
          <Player character={character} />
          <FollowCamera character={character} />
          <IntroDirector character={character} />
          <Ready />
        </Physics>
        <Effects tier={tier} />
      </Suspense>
    </Canvas>
  );
}
