# 🚂 My Little Railway

**▶️ Play it live: [my-little-railway.netlify.app](https://my-little-railway.netlify.app)**

A playful train-design app for kids. Children invent their own trains from parts, colour and print them, drive around a 3D railway, and take on "build missions" to make real trains with LEGO or wooden track. No ads, no account, and it works offline once installed.

![Train factory](screenshots/train-factory.png)

## What kids can do

| Area | What it does |
|---|---|
| 🏭 **Train factory** | Mix and match parts (engine shape, carriage types, wheels, windows, special features) to design a train, or hit **Surprise me!** for a random one |
| 🎨 **Colour a train** | Pick a colour and tap any part of the train to paint it, then print the picture |
| 🌍 **3D World** | Explore a colourful 3D railway: drive a train, change the view, sound the whistle and try a gentle rescue mission (built with Three.js) |
| 💥 **Crash lab** | A cartoon-style train safety experiment: pick trains, speed and scenario (head-on, soft barrier, emergency braking) to learn how railway safety works |
| 🎯 **Build missions** | Offline challenges such as Bridge builder, Mountain tunnel and Cargo delivery, built with real toys and checked by a grown-up for stars |
| 🏆 **My blueprints** | Saved train designs |
| 👨‍👩‍👧 **Grown-up** | A grown-up station for approving real-world builds, awarding stars and resetting progress |

![Colour a train](screenshots/colour-a-train.png)

![Build missions](screenshots/build-missions.png)

## How it's built

- A single-page app in plain **HTML, CSS and JavaScript**, with trains drawn as SVG
- **Three.js** for the 3D World (loaded from a CDN, so that part needs an internet connection)
- An **installable Progressive Web App (PWA)**: a web app manifest plus a service worker that caches the app for offline use
- Saved blueprints and stars are stored in the browser on each device, with no accounts or server
- Hosted on **Netlify**

## Architecture

See [the architecture and offline-behavior notes](docs/architecture.md) for app boundaries, local storage, and the 3D network dependency.

## Automated checks

The PWA contract check validates install metadata and cached assets. Browser tests cover blueprint validation and persistence, SVG colouring, and the offline app shell.

```bash
npm install
npx playwright install chromium
npm test
npm run test:e2e
```

## Install it on a device

Open [my-little-railway.netlify.app](https://my-little-railway.netlify.app), then:

- **Windows (Chrome):** ⋮ menu → Cast, save and share → Install page as app
- **Windows (Edge):** ⋯ menu → Apps → Install this site as an app
- **Android (Chrome):** ⋮ menu → Install app
- **iPhone (Safari):** Share → Add to Home Screen

## Run it locally

Any static web server works. For example:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app |
| `manifest.webmanifest` | App name, colours and icons for installing |
| `service-worker.js` | Caches the app for offline use |
| `icons/` | App icons |
| `screenshots/` | Images used in this README |

---

Made by [Pawan Deep Kaur](https://github.com/anayamanik34-art).

## Screenshots

- [Train factory](screenshots/train-factory.png)
- [Colour a train](screenshots/colour-a-train.png)
- [Build missions](screenshots/build-missions.png)

## Business value

The project combines creative play with simple design choices, printing, and build prompts. Its offline-first design and lack of accounts reduce setup friction for families using a shared device.

## Automated checks

The checks cover PWA install metadata and cached assets, plus browser journeys for named blueprint validation and persistence, SVG colouring, and offline app-shell use. Run them with `npm install`, `npx playwright install chromium`, `npm test`, and `npm run test:e2e`. GitHub Actions runs both suites on pushes and pull requests.

## Tech stack

HTML · CSS · JavaScript · SVG · Three.js · Progressive Web App service worker.
