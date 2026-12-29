---
name: halloween-overlay-playback
description: Check HalloweenOverlay playback, settings and canvas regressions after React, MUI, browser or build changes. Use for this local video player.
---

Trace settings from src/App.jsx through SettingsDialog and VideoPlayer. Run `npm test -- --runInBand` and inspect jest.setup.js before interpreting results. jsdom and canvas mocks cannot establish audible output, decoding or timing.

On a patched local build run `npm run build` then `npm run preview -- --host 127.0.0.1`. Use two short, distinguishable local clips and a shorter overlay. Record browser, settings and observed transitions.

- Start without an overlay. Check animated static and lightning, playlist advance, final clip with looping off and wraparound with looping on.
- Select a video overlay. Check that it replaces the canvas, opacity changes, delay and replay follow settings, and each mute affects only its own track.
- Move the mouse to reveal settings, wait three seconds for hiding, reopen and switch back to canvas. Check for stale audio, duplicate timers and console errors. Inspect effect cleanup in VideoPlayer and StaticLightningCanvas if behavior changes after remount.

Report untested cases explicitly. Keep local media out of commits.
