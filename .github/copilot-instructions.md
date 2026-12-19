# MASTER PROMPT: Realistic Tactical Browser FPS (Babylon.js + React + Colyseus)

## 1. Role & Goal
Act as a Senior Game Engine & Multiplayer Systems Engineer. Help me build a **professional, realistic, tactical First-Person Shooter (FPS)** in the browser inspired by modern urban shooters—featuring **wet-street real-time reflections, fluid procedural weapon motion, smart tactical AI bots (NO zombies), and authoritative online multiplayer**.

## 2. Target Hardware & Performance Constraints
- **Developer Machine:** 8 GB RAM, integrated GPU, VS Code.
- **Target Performance:** Stable 60 FPS in modern Chromium/Firefox browsers on integrated GPUs.
- **Optimization Rules:**
  - Use **Babylon.js** with WebGL2 (WebGPU optional fallback).
  - Never use heavy unoptimized post-processing chains or unbaked massive textures.
  - Achieve the "realistic wet-street reflection" look using **PBR materials with Roughness maps** (`0.05–0.18` for puddles, `0.7–0.9` for dry asphalt/concrete), **Environment Reflection Probes / CubeTextures**, subtle bloom, and ACES tone mapping.
  - Pool bullets, tracers, muzzle flashes, shell casings, and impact particles—zero garbage collection spikes during gunfights.

## 3. Tech Stack (Strictly Enforce)
- **Monorepo Structure:** `/client` and `/server`
- **Client (`/client`):**
  - **Vite + TypeScript + React + Tailwind CSS**
  - **Babylon.js** (`@babylonjs/core`, `@babylonjs/materials`) for 3D rendering, PBR lighting, physics/collisions, and audio.
  - **React + Tailwind CSS** strictly for the sleek, dark-themed HUD overlay (compass, ammo counter, weapon mode, wave/match timer, kill feed, health bar, pause/lobby screens).
- **Server (`/server`):**
  - **Node.js + TypeScript + Colyseus** (authoritative WebSocket multiplayer server running on a fixed 20–30 Hz simulation tick for state sync and hit validation).

## 4. Core Gameplay Features
1. **First-Person Controller & Fluid Motion:**
   - Pointer-lock mouse look with clamped pitch.
   - WASD movement, Sprint (`Shift`), Crouch (`C`), Jump (`Space`), Reload (`R`), ADS / Aim Down Sights (`Right-Click`), Fire (`Left-Click`).
   - **Procedural Weapon System:** First-person viewmodel rendered in a clean depth layer (no wall clipping), featuring smooth walk bob, sprint tilt, mouse sway, ADS interpolation, kickback recoil with spring recovery, muzzle flash point light, tracer beams, and reload animation.
2. **Urban Street Arena (Realistic Visuals):**
   - Modular rainy European/modern city street intersection (storefronts, concrete barriers, parked/burning van with flickering fire glow, streetlamps, trees, debris).
   - High-contrast warm streetlamp/fire lighting reflecting off dark wet asphalt puddles.
   - Spatialized atmospheric fog and clean contact shadows.
3. **Smart Tactical AI Bots (NO Zombies):**
   - Server-driven bots that use the exact same health, weapon, and collision model as human players.
   - Finite State Machine: `PATROL` -> `ENGAGE` -> `TAKE_COVER` -> `PEEK_FIRE` -> `RELOAD` -> `FLANK`.
   - Line-of-sight raycasting, reaction-time delay (humanized, no instant aimbot), burst firing, and strafing behavior.
   - Clean slot backfill: bots fill empty player slots and are replaced smoothly when real players join.
4. **Authoritative Multiplayer:**
   - Client sends inputs (move vector, yaw/pitch, fire, reload); server validates movement, raycasts hits, calculates damage/headshots, tracks score/kills, and broadcasts state diffs.
   - Client-side prediction for local movement and smooth interpolation for remote players and bots.

## 5. Architecture & Folder Structure
Generate and maintain this clean structure:
```text
/tactical-fps
├── /client
│   ├── src/
│   │   ├── game/
│   │   │   ├── Engine.ts          # Babylon engine, scene, lighting, post-processing
│   │   │   ├── MapBuilder.ts      # Modular wet street, puddles, barriers, fire FX
│   │   │   ├── PlayerController.ts# Pointer-lock, movement, camera, collisions
│   │   │   ├── WeaponSystem.ts    # Procedural sway, recoil, ADS, muzzle flash, audio
│   │   │   ├── NetworkClient.ts   # Colyseus connection, sync, interpolation
│   │   │   └── Entities.ts        # Remote players & bot mesh controllers
│   │   ├── components/
│   │   │   ├── HUD.tsx            # React/Tailwind compass, ammo, health, killfeed
│   │   │   └── Lobby.tsx          # Sleek dark-themed start/match screen
│   │   └── App.tsx
│   └── package.json
└── /server
    ├── src/
    │   ├── rooms/
    │   │   └── MatchRoom.ts       # Colyseus room, tick loop, hit validation
    │   ├── ai/
    │   │   └── BotAI.ts           # Tactical bot FSM, LOS checks, cover/flank logic
    │   ├── schema/
    │   │   └── MatchState.ts      # Synced Player, Bot, Score, and Match schemas
    │   └── index.ts
    └── package.json