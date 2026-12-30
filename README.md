# ORBIT — Beyond the Blue

[![License: MIT](https://img.shields.io/badge/License-MIT-2ea44f.svg)](LICENSE)

**A cinematic, interactive space exploration experience and cosmic atlas.**

![Three.js](https://img.shields.io/badge/Three.js-000000?logo=threedotjs&logoColor=white) ![WebGL](https://img.shields.io/badge/WebGL-990000?logo=webgl&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) ![GSAP](https://img.shields.io/badge/GSAP-88CE02?logo=gsap&logoColor=black) ![Astronomy](https://img.shields.io/badge/Astronomy-Educational-2563EB)

ORBIT turns astronomy into an immersive visual journey. Explore the Sun, planets, moons, deep-space phenomena, and human exploration through interactive graphics and editorial storytelling.

**[Explore the live experience](https://orbit-tan-eight.vercel.app/)**

## Features

- **Cinematic space journey** — travel through scenes and planetary environments with coordinated scroll motion.
- **Searchable cosmic atlas** — discover worlds, missions and physical phenomena through a structured catalog.
- **Interactive 3D planets** — textured celestial bodies, orbital controls, dynamic lighting and visual perspective.
- **Scientific exhibits** — explanatory experiences covering astronomical scale, eclipses, gravity and habitability.
- **Curated image archive** — astronomical imagery and planetary models with attribution.

## Tech stack

Three.js / WebGL, GSAP, TypeScript, Vite, local fonts and Lucide icons.

## Run locally

```bash
npm ci
npm run dev
```

Open the development URL displayed by Vite.

```bash
npm run build
npm run preview
```

## Structure

- `src/main.ts` — navigation, atlas and interface
- `src/scene.ts`, `src/planets.ts` — 3D scenes and celestial rendering
- `src/journey.ts` — cinematic journey
- `src/catalog.ts`, `src/phenomena.ts`, `src/labs.ts` — educational content and exhibits
- `src/photos.ts`, `public/photos/` — image archive
- `public/maps/` — texture library
- `MAPS.md` — texture licensing and source credits

## Scientific and visual notes

This is an educational visualization project, not a precision mission-planning simulator. Scene distances and sizes may be adjusted for clarity and aesthetic composition. Reconstructed maps and conceptual visualizations are not direct photographs.

See [MAPS.md](MAPS.md) for the Solar System Scope / INOVE CC BY 4.0 and NASA texture credits. The image archive retains source attribution. ORBIT is an independent project and is not affiliated with NASA.

Created by [Dev Belani](https://github.com/Dev-belani15).

## License and attribution

Original source code and documentation: [MIT License](LICENSE). Planetary textures, photographs and third-party assets retain their own terms; see [NOTICE.md](NOTICE.md) and [MAPS.md](MAPS.md).

## Project guidelines

[Contributing](CONTRIBUTING.md) · [Security policy](SECURITY.md)
