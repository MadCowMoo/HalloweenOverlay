# HalloweenOverlay dependency repair

**Keep the old Vite development server off the network.** Stop any exposed instance and avoid starting it until patched. The [critical server advisory](https://github.com/advisories/GHSA-p4f5-76q4-ffq7) concerns the development server. It does not establish that a static build is compromised.

## Local result • 29 December 2026

Clean install on Node 24.24.0 and npm 11.21.3. Both audits returned zero vulnerabilities, all eight tests passed and the production build succeeded. Chrome verified muted playlist advance and stop, overlay replay and return to animated static. GitHub reported zero open alerts after the main branch update. The same checks passed locally on Node 26.15.1. The jsdom 31 upgrade removed the parse5 override. Revisit the remaining glob and minimatch overrides on future upgrades.

| Alert package | Resolved versions |
|---|---|
| vite | 8.4.6 |
| form-data | Removed |
| cross-spawn | 7.1.2 |
| yaml | 1.10.3 |
| rollup | Removed |
| esbuild | Removed |
| postcss | 8.5.35 |
| source-map-js | 1.3.0 |
| nanoid | 3.3.20 |
| @babel/plugin-transform-modules-systemjs | 7.29.18 |
| @babel/core | 7.29.21 |
| browserslist | 4.30.0 |
| lodash | 4.18.1 |
| js-yaml | 3.15.3 |
| brace-expansion | 5.1.6 |
| minimatch | 11.0.31 |
| picomatch | 2.3.2, 4.0.7 |
| @tootallnate/once | Removed |

## Baseline • 29 December 2026

[GitHub](https://github.com/MadCowMoo/HalloweenOverlay/security/dependabot) showed 46 open alerts across 18 packages. Local main was at `1bf4920`. The table groups the alert numbers by the work likely to close them. Vite [#68](https://github.com/MadCowMoo/HalloweenOverlay/security/dependabot/68) and [#70](https://github.com/MadCowMoo/HalloweenOverlay/security/dependabot/70) cover the same issue in package.json and package-lock.json. [#2](https://github.com/MadCowMoo/HalloweenOverlay/security/dependabot/2) is the other critical issue.

| Package | Critical (3) | High (19) | Moderate (18) | Low (6) |
|---|---|---|---|---|
| vite | 68, 70 | 27, 28, 59 | 7, 20, 23, 33, 34, 36, 37, 58, 60, 61, 62 | 3, 4, 5, 6 |
| form-data | 2 | 30 | | |
| cross-spawn | | 65, 67 | | |
| yaml | | | 17 | |
| rollup / esbuild | | 13 | 1 | |
| postcss | | 42, 43 | 46 | |
| source-map-js / nanoid | | 55 / 51 | | |
| @babel/plugin-transform-modules-systemjs / @babel/core | | 24 | | 35 |
| browserslist | | 53 | | |
| lodash | | 22 | 10 | |
| js-yaml | | 39, 45, 54 | 9, 38 | |
| brace-expansion / minimatch | | 40 / 15 | | |
| picomatch / @tootallnate/once | | | 19 | 25 |

Node 24.22.3 and temporary npm 11.6.2 reported 24 affected packages including parent dependencies. Only [yaml](https://github.com/advisories/GHSA-48c2-rrv3-qjmp) remained with dev dependencies omitted. Its path runs through Emotion's Babel plugin, babel-plugin-macros and cosmiconfig. Check bundle inclusion before drawing conclusions about browser exposure. npm also rated cross-spawn critical, so include it in the first patch.

## Implementation order

1. **Establish a baseline.** Use a clean branch and a Node installation with npm. Record versions, run `npm ci`, `npm test -- --runInBand` and `npm run build`. Capture any existing failures in the three suites before changing dependencies. Save full and production-only audit JSON separately.
2. **Patch compatible dependencies immediately.** Try `npm update form-data cross-spawn yaml --package-lock-only --ignore-scripts`. Check jsdom's form-data moves beyond 4.0.5 within 4.x, execa's cross-spawn beyond 7.1.0 within 7.x and yaml to at least 1.10.3 within 1.x. Verify all copies and review unrelated lockfile churn.
3. **Replace Vite 4.5.13 before resuming development.** The declared ^4.4.0 cannot reach 6.4.6, the first 6.x fix for the critical advisory. Select a maintained release covering every listed advisory and a compatible React plugin after checking Node engines and peers. Update both manifests. Recheck Rollup, esbuild, PostCSS, source-map-js and nanoid. Keep React 18 and MUI 5 stable during this migration.
4. **Clear remaining transitive findings.** Refresh Babel, Browserslist, matching libraries, lodash and YAML parsers within parent constraints. Trace leftovers with `npm explain`, including npm findings for ws, semver and parse5. If blocked, upgrade Jest and its jsdom environment together in a separate change. npm suggested downgrading the environment to 28.1.3 for parse5. Avoid a forced downgrade. Verify Babel transforms and canvas mocks still work.
5. **Verify each batch.** Repeat clean install, tests, build, `npm audit` and `npm audit --omit=dev`. After the server fix, run the [playback checklist](.agents/skills/halloween-overlay-playback/SKILL.md) on the built preview. Revert a failing batch as a unit, keeping the vulnerable server offline.
6. **Confirm closure.** After merge, reconcile all 46 IDs on main. Aim for zero open alerts and clean audits. Document any unresolved path, exposure, upstream blocker, owner and review date. Add CI for clean install, tests, build and high/critical audit checks. Schedule weekly grouped npm updates with major upgrades reviewed separately.
