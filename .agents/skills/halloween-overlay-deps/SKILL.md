---
name: halloween-overlay-deps
description: Triage HalloweenOverlay Dependabot alerts and update its npm lockfile, Vite build chain or Jest dependencies. Use for this repository's dependency maintenance.
---

Work from the video-overlay-player package root. Refresh the [open alerts](https://github.com/MadCowMoo/HalloweenOverlay/security/dependabot) across all pages. Match IDs by package, advisory and manifest. A single Vite fix can close separate manifest and lockfile alerts.

Compare `npm audit --package-lock-only --json` with the same command plus `--omit=dev`. npm counts affected packages including parents. Trace every installed copy with `npm explain <name>` after a clean install. Check whether production-tree tools actually enter the browser bundle.

For implementation, isolate compatible lockfile changes from major migrations. Check Vite and @vitejs/plugin-react engines and peers together. If ESM is required, prefer vite.config.mjs to changing module semantics for Jest and Babel. Keep Jest and @jest/environment-jsdom-abstract aligned. Check jest.environment.cjs against the installed jsdom version.

Review both manifests, run npm ci, npm test -- --runInBand and npm run build, then verify real playback. Repeat both audits and report remaining IDs separately from local fixes awaiting a main-branch rescan.
