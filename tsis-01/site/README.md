# Kirillov Grigoriy

A fictional KBTU student portfolio. Scroll through five stops, open chained logs, and reach the island harbor. Each enemy fires during its encounter. The education ship wrecks on a reef, so it does not block docking. The fourth ship takes an offshore route past the island village. EN, RU and KZ share the same voyage state.

## Run locally

Use Node 24 and Python 3. From this directory run:

```sh
npm run dev -- --bind 127.0.0.1
```

Open http://127.0.0.1:5173/. Run `npm test` for the 25 automated checks and `npm run build` for the dependency-free static release. The build replaces `dist/`.

The optional Svelte/Vite entry mounts the same portfolio controller through a Svelte action. To try it with npm registry access, run `npm install` and `npm run dev:svelte`. Use `npm run build:svelte` to build that entry. The dependency-free release is the one checked in the local test record.

## Deploy

1. Put a dedicated public Gmail address in `contact-config.js` as the value of `VOYAGE_CONTACT`. Leave it empty to keep contact disabled. The form opens a prefilled Gmail draft for the visitor to send.
2. Run `npm run build`. Upload **the contents of `dist/`** to the site's web root, typically `htdocs/` on InfinityFree. Keep the `src/` subdirectory beside `index.html`. The host serves static files and does not need Node or Python.
3. Enable HTTPS and open the public URL. Check all three languages, keyboard and touch controls, both endings, form validation and Gmail delivery, and record the results and screenshots.

## Source

`src/portfolio.js` binds the interface and scroll position. `src/voyage.js` contains route and contact logic. `src/scene.js` projects original 3D geometry onto a Canvas and uses lower detail at phone widths. `src/water.js` renders an animated height field and lighting in WebGL, with a static gradient fallback. `src/pursuit.js` defines the six encounter courses, and `src/island.js` draws the harbor island. `src/stop-islands.js` draws the five themed landmarks with projected 3D geometry. `src/locales.js` holds all three translations. The static release uses original geometry and CSS, system fonts, and no third-party runtime packages. The optional Svelte and Vite toolchain is MIT-licensed.
