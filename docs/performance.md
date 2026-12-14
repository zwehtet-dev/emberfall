# Performance observations

## Earlier prototype before the art update

Measured on macOS with Node 24.12, Vite 7.3.8 and headless Google Chrome through Playwright. The tests allow SwiftShader. Hardware acceleration was not independently verified.

The production build contained 559.5 kB of JavaScript across three files (146.2 kB gzip), a 2.53 MB title image, local font subsets and 7.17 kB of CSS. Installed output occupies about 3 MiB. Geometry, renderer and game use separate hashed filenames.

Seven 880 × 520 development views at 18, 113, 155, 293, 391, 447 and 510 m produced 5–6 draw calls and 20,852–34,412 triangles in one seeded session. Terrain, obstacles and collectibles reuse six InstancedMesh pools. Quality controls pixel ratio caps of 0.75, 1.3 or 2. Low quality reduces the sector window.

A 20-callback production sample at 1280 × 720 after resume had a median interval near 17 ms and a longest interval near 83 ms. Other runs showed intervals around 17 ms after the initial partial interval. These short observations cannot establish sustained 60 FPS. Extended heap, input latency, long-session thermal behavior, Safari, Firefox and physical phone tests remain open.

## Jointed runner and textured world

The updated build occupies 9.0 MiB including the title art, landscape and material atlas. In seven development views at 880 × 520 the renderer reported 42–49 calls and 60,532–131,640 triangles with shadows. The 18 m view decreased from 256,508 to 98,756 triangles during optimization. The test seeds vary by run.

In the same headless Chrome setup, two 20-callback samples from the production build after resuming had intervals around 17 ms in the final run and up to 67 ms in the earlier run, excluding the first partial interval. These are short requestAnimationFrame samples, not sustained GPU measurements. Low quality disables shadow mapping. Physical phone performance remains unmeasured.
