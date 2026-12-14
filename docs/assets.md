# Assets

Vite bundles the painted title screen, distant mountain backdrop, surface atlas, icons and Latin font subsets. The two-dimensional backdrop covers the viewport. The course, obstacles, collectibles, trees and characters are WebGL geometry.

The runner uses shaped cross sections, merged per joint with vertex colors. The gait interpolates eight poses for both legs, knees, ankles, shoulders and elbows. The limbs are half a cycle apart. Hip, chest and head rotations counterbalance the stride. Each second of movement contributes 1.25 cycles and each metre adds 0.055 cycles. A deforming strip of triangles supplies the scarf. The same hierarchy supports airtime, slide, cable and cart poses.

The surface atlas supplies both color and fine bump detail. UVs select limestone, timber, rock or lacquer. Foliage uses seeded leaf clusters drawn to a transparent canvas on intersecting planes. The renderer batches like objects together, omits fine details on distant props and reuses the selected runner model between frames. Medium and High enable a local directional shadow map. Low keeps only a contact shadow.

See [asset licenses](../ASSET_LICENSES.md).

Arrow Down and swipe down use the same 0.82-second slide. A smooth entry and recovery curve lowers the hips, shifts the camera and bends each knee based on its ankle target. Zip-line poses start four metres before the gap and blend out over the far platform. The grip midpoint stays at the handle while the shoulders and hips swing. Both poses share their timing with the camera through motion.ts.

Gameplay uses the local bg_music.ogg track, with a local MP3 fallback for browsers without Vorbis playback. Pausing preserves playback position and a new run restarts the loop. The music level, effects level and mute setting are applied independently.
