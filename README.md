# Lightweight Music Player Widget

A dependency-free local music player widget designed for laptop use. It uses the browser's native `<audio>` element and local files, so there are no background API calls, streaming SDKs, or heavy UI libraries.

## Run locally

```bash
npm run dev
```

Open <http://localhost:5173>, choose an audio file from your laptop, and play it locally in the browser.

## Build for local deployment

```bash
npm run build
npm run preview
```

The production files are generated in `dist/` and can be hosted by any static file server.

## Lightweight design choices

- No runtime dependencies; it is plain HTML, CSS, and JavaScript.
- Native browser audio playback to reduce CPU, RAM, and battery usage.
- Local file object URLs instead of uploads or network streaming.
- Static CSS artwork instead of image assets or canvas animations.
