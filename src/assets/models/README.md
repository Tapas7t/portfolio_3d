# 3D Model Asset Slots

This directory contains slots for production 3D models (`.glb` / `.gltf`).
During Phase 1, the portfolio uses procedural WebGL geometry and studio lighting.
When production assets are ready, replace these files directly without modifying component code:

1. `hero-sculpture.glb`: The central abstract metallic sculpture displayed in the hero section.
2. `narrative-object.glb`: Secondary narrative interactive object for the about/philosophy section.
3. `services-mascot.glb`: Ambient spatial element supporting the services & engineering section.

Optimization guidelines:
- Geometry: Draco compression recommended (< 2.5MB target per asset).
- Materials: PBR metallic-roughness workflow (tuned for dramatic low-key studio lighting).
- Textures: Embedded or linked WebP/KTX2 textures (1k/2k resolution max).
