# Emberfall development log

The workspace began with spec.md. The implementation uses original visual assets, procedural characters, a mountain shrine theme and a storm spirit. Fixed steps separate play timing from screen refresh. Bounded instance batches allow the renderer to reuse geometry.

Early Chrome checks caught a missing sky background on the fixed canvas and an unbanked exit from the revive panel. Inspection of the bridge and cable views led to changes in railing placement, camera position and rope visibility. Input tests exercise actual pointer movement. Build output separates Three.js geometry and rendering code for caching.

## Remaining differences

The opening chase and run hints replace a scripted escape and a standalone tutorial. Runners use custom shaped meshes, merged per joint and animated with a shared gait curve. There are no imported GLB rigs, AnimationMixer clips, full cinematic transitions or animated selection previews. Zip travel follows a fixed course. Mine rails offer a local steering choice and merge again. The route uses alternating corners and a repeating biome cycle. The chase is driven by stumbles. Effects are synthesized. The supplied recording plays during runs. Replay tooling covers the first life. Quality controls change resolution, draw distance and directional shadows.

Cross-browser checks, physical tilt calibration, extended device benchmarks, complete visual regression coverage and public deployment remain unverified. See REFERENCE_ANALYSIS.md for historical scope.

## Audio and movement update

Replaced the timed melody with the supplied loop. Added a feet-first slide with ankle targets, a grip-anchored swing, cable supports, a trolley and an eased landing. Scoring, slide collision duration and route layout are unchanged.
