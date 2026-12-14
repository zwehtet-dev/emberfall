# Verification

Use Node 24 and Chrome. Install using `npm ci`. Run `npm run lint`, `npm test`, `npm run build` and `npm run e2e`. Playwright serves the build at port 4173. Screenshots are written under test-results. The phone case uses touch events in Chrome emulation.

The simulation suite samples seeds 1 through 32 for 2,600 m each. It steers toward a coin trail, cues turns with 6 m left and reacts 0.39 s before challenges. Assertions include the failing seed and distance. This provides repeatable regression coverage without proving every route safe.

For development inspect window.ember after starting a run at the Vite dev URL. Its run, stats and tape fields provide the simulation, Three.js counters and tick-indexed inputs. Call window.ember.replay(window.ember.tape) to reconstruct the first life before continuing. Reviving ends recording. Use window.ember.seek(155) to pause at a given distance. Seek is a visual inspection tool and bypasses earlier collisions.

With the dev server on port 5173 run `node tools/scenes.mjs` for additional images without the HUD. These images support manual review. The project has no automated pixel baseline or physical sensor test.

With the development server running, use `node tools/poses.mjs` to inspect an eight-frame stride and four alternate poses in test-results/poses.jpg. Runner tests check opposite limb motion, grip height and slide clearance for the courier rig. These checks do not measure anatomical realism or prove that all surfaces remain free of clipping.
