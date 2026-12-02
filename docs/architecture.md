# My Little Railway Architecture

## Application boundary

```mermaid
flowchart LR
    U[Child or grown-up] --> UI[Single-page HTML, CSS and JavaScript]
    UI --> SVG[Train design and colouring]
    UI --> THREE[Three.js 3D railway]
    UI --> LS[(Browser localStorage)]
    UI --> SW[Service worker]
    SW --> CACHE[(Cached app shell)]
    CDN[Three.js CDN] --> THREE
    subgraph Device
      UI
      SVG
      LS
      SW
      CACHE
    end
```

## Data and offline behavior

- Train blueprints, stars, and completed missions are stored under the `railwayV6` localStorage key on the current device. There is no account or application server.
- The service worker caches the local app shell and icons. It does not cache the Three.js module, so the 3D scene needs a network connection.
- The static host serves the app; user progress is not synchronized between devices.

## Main user flows

1. The train factory renders an SVG from the selected train parts and settings.
2. Saving requires a non-empty name, stores the design in localStorage, and updates the blueprints view.
3. The colouring panel updates SVG parts locally and opens the browser print flow when requested.
4. A grown-up can approve a completed offline mission; the app records the mission and adds its stars locally.

## Quality boundary

The contract checks verify manifest and app-shell assets. Browser tests exercise blueprint validation and persistence, SVG colouring, and the offline app-shell path. Neither level validates every 3D animation, browser-specific print layout, nor cross-device synchronization.
