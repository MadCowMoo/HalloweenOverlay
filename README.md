# HalloweenOverlay
Plays a video with another video overlayed above it. If a specific video is not selected for the overlay, it will default to a static-and-lightning overlay.

## Local development

Use standalone Node.js 24 (24.15 or newer) with npm. Run these commands in the repository root.

```sh
npm ci
npm test -- --runInBand
npm run build
npm run preview -- --host 127.0.0.1
```

Open the printed URL, select one or more local videos and press Start. Leave the overlay empty for animated static and lightning. Preferences and filenames are remembered locally. Re-select the files after reloading or editing settings. For development, use `npm run dev` on localhost.

## Dependency maintenance

Run `npm audit` and `npm audit --omit=dev` after updates. The glob and minimatch overrides cover Jest and test-exclude. The parse5 override covers jsdom and its types. These cross upstream major-version ranges. Recheck them on Jest upgrades and remove each when a clean install without it passes both audits, tests and build.

## Optional GitHub CLI on macOS

With Homebrew installed, run the following in Terminal. Complete the browser sign-in with an account that has access to this repository's security alerts.

```sh
brew install gh
gh --version
gh auth login --hostname github.com --git-protocol https --web
gh auth status
gh api --paginate 'repos/MadCowMoo/HalloweenOverlay/dependabot/alerts?state=open&per_page=100' --jq '.[] | [.number, .dependency.package.name, .security_advisory.severity] | @tsv'
```

An authorization error requires checking repository access and token permissions for Dependabot alerts. A successful query with no rows means there are no open alerts.
