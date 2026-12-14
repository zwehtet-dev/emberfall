# Emberfall · Sky Runner

An original single-player 3D browser runner set among mountain shrines. Escape a flying storm spirit, ride cables, steer a mine cart and collect gold for new runners and upgrades. The app runs entirely in the browser.

## Local play

Use Node 22.12+ or 24, npm and a WebGL 2 browser. Run `npm ci` and then `npm run dev`. Open the URL Vite prints. Click **Play**. Press ↑ to jump over the first red barrier and ↓ to slide under the next one. See [controls](docs/controls.md).

The game stores progress in localStorage on the current origin. Finish a run to bank your haul. Use Settings to change graphics, audio, tilt, tips or keys. Reset removes the local save.

## Verification and hosting

Run `npm run lint`, `npm test`, `npm run build` and `npm run e2e`. Browser checks use Google Chrome. Run `npm run preview` to serve dist locally. For Vercel, import the project root as a Vite project and keep the commands in vercel.json. All runtime files are in dist. No environment variables or functions are required. Use HTTPS for device sensors.

## Scope

[spec.md](spec.md) records the initial request. Emberfall has its own art direction, world, rules, characters, and timing. [Reference notes](REFERENCE_ANALYSIS.md) explain scope and gaps. See [development log](DEVELOPMENT_LOG.md), [testing](docs/testing.md) and [licenses](ASSET_LICENSES.md).
