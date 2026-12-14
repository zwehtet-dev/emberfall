# Temple Run 2 — Web Recreation Specification

## 1. Project Overview

**Project name:** Temple Run 2 Web Recreation

**Project series:** Childhood Games Recreation — Project 002

**Game genre:** 3D third-person endless runner

**Reference version:** Classic Temple Run 2, originally released in 2013

**Target platforms:** Desktop, mobile and tablet web browsers

**Hosting:** Vercel Hobby (Free)

**Primary objective:** Faithfully recreate the childhood experience of playing the original Temple Run 2 as a complete browser-based game.

The project must preserve the original gameplay mechanics, graphics, environments, character movement, controls, camera behavior, progression, animations, sound effects and atmosphere.

This is not a modern remake, sequel, reimagining or expanded edition.

The original Temple Run 2 is the primary reference for all design and implementation decisions.

## 2. Core Development Principles

- Nostalgia over innovation.
- Original gameplay over modern mechanics.
- Visual fidelity over graphical complexity.
- Original arcade physics over realistic simulation.
- Responsive controls over unnecessary realism.
- Authentic atmosphere over excessive visual effects.
- Completeness over feature quantity.
- Browser performance without sacrificing the original experience.

Do not introduce features that were not present in the selected reference version, except necessary browser compatibility and accessibility improvements.

## 3. Reference Research

Primary references:

- https://www.youtube.com/watch?v=qPMIQobB3ZM
- https://play.google.com/store/apps/details?id=com.imangi.templerun2
- https://www.igdb.com/games/7436/presskit
- https://en.wikipedia.org/wiki/Temple_Run_2

Prioritize gameplay footage, screenshots and documentation from the original 2013 release.

Do not use modern Temple Run 2 seasonal updates as the primary visual reference.

Research and document:

- Opening escape sequence.
- Main menu.
- Original temple entrance.
- Character appearance.
- Character proportions.
- Demon monkey appearance and behavior.
- Running animations.
- Jumping animations.
- Sliding animations.
- Turning animations.
- Stumbling animations.
- Death animations.
- Running speed and acceleration.
- Camera position and field of view.
- Camera rotation at corners.
- Curved and sloped paths.
- Obstacle dimensions.
- Swipe controls.
- Tilt-based movement.
- Coin placement.
- Gem collection.
- Power-up behavior.
- Mine cart mechanics.
- Zip line mechanics.
- Score calculation.
- Character abilities.
- Upgrade system.
- Objective system.
- Resurrection system.
- Menu navigation.
- Background music.
- Environmental sound effects.

Maintain REFERENCE_ANALYSIS.md with verified observations, reference links, measurements and unresolved questions.

Create a reference-version manifest identifying which original features belong to the selected version.

Do not invent original behavior and present it as verified fact.

## 4. Technology Stack

- TypeScript with strict mode.
- Three.js.
- WebGL 2.
- Vite.
- Custom arcade-style physics.
- Custom collision detection.
- glTF and GLB 3D assets.
- Three.js AnimationMixer.
- HTML and CSS for user interfaces.
- Web Audio API.
- LocalStorage.
- Vitest.
- Playwright.
- ESLint.
- Prettier.
- npm.
- Git.
- GitHub.
- Vercel Hobby.

The application must be completely client-side.

Do not require:

- Backend servers.
- External databases.
- Authentication.
- Paid APIs.
- Serverless functions.
- Paid game engines.
- External rendering services.

All gameplay simulation and rendering must execute locally in the player's browser.

## 5. Game Architecture

Implement modular systems for:

- Game state management.
- Scene management.
- Rendering.
- Character movement.
- Character animation.
- Camera movement.
- Input handling.
- Collision detection.
- Path generation.
- Obstacle generation.
- Collectible generation.
- Enemy behavior.
- Power-ups.
- Scoring.
- Objectives.
- Character progression.
- Audio.
- Save management.
- Performance monitoring.
- Gameplay replay.

Required game states:

- Boot
- Loading
- MainMenu
- CharacterSelection
- Upgrades
- Objectives
- Tutorial
- Running
- ZipLine
- MineCart
- Paused
- Resurrection
- GameOver
- Results
- Settings

Use a clear state machine to control transitions between gameplay states.

Keep simulation logic independent from rendering whenever practical.

## 6. Core Gameplay Loop

The player begins by escaping an ancient temple after taking a mysterious artifact.

A large demonic creature pursues the player.

The player automatically runs forward through dangerous environments while avoiding obstacles and collecting coins.

The player must:

- Turn at corners.
- Jump over gaps.
- Jump over obstacles.
- Slide underneath obstacles.
- Move sideways to collect coins.
- Avoid dangerous path edges.
- Use zip lines.
- Navigate mine cart tracks.
- Collect power-ups.
- Collect gems.
- Complete objectives.
- Survive increasing difficulty.
- Achieve high scores.

The run continues until the player dies or voluntarily exits.

There is no conventional level-completion endpoint.

After each run, display results and update persistent progression.

## 7. Character Movement

### 7.1 Automatic Running

The character must continuously move forward during normal gameplay.

Implement:

- Initial running speed.
- Progressive acceleration.
- Configurable maximum speed.
- Smooth speed transitions.
- Terrain-aware movement.
- Slope-aware character positioning.
- Running animation synchronization.
- Temporary speed reductions after verified stumble events.
- Power-up-based speed modifications.

Movement must be independent of rendering frame rate.

Use a fixed simulation timestep.

### 7.2 Turning

Implement directional turns at path intersections.

Requirements:

- Left turns.
- Right turns.
- Appropriate turn detection windows.
- Responsive turn input.
- Character rotation.
- Smooth camera rotation.
- Correct alignment with the new path.
- Failure when required turns are missed.

Distinguish curved terrain, which the character follows automatically, from intersections requiring explicit player input.

Avoid replacing the original turning mechanic with ordinary lane switching.

### 7.3 Sideways Movement

Reproduce the original tilt-based lateral movement.

Support continuous sideways positioning across the available path width.

Do not simplify normal running into a fixed three-lane system if the reference uses continuous lateral movement.

Implement:

- Smooth lateral movement.
- Configurable lateral acceleration.
- Path boundary detection.
- Coin collection along different lateral positions.
- Sideways obstacle avoidance.
- Falling from exposed edges.
- Different lateral behavior in mine cart and zip line states where verified.

### 7.4 Jumping

Implement:

- Responsive jump initiation.
- Reference-accurate jump height.
- Reference-accurate jump trajectory.
- Airborne movement.
- Landing.
- Jump animation.
- Obstacle clearance.
- Gap clearance.
- Falling when landing outside valid terrain.

Prevent unintended double jumping unless supported by the original game.

### 7.5 Sliding

Implement:

- Slide initiation.
- Temporary reduction of character collision height.
- Sliding animation.
- Clearance beneath overhead obstacles.
- Automatic return to running.
- Appropriate movement during sliding.

Match the original slide behavior.

### 7.6 Stumbling

Implement recoverable mistakes where verified.

Possible behavior includes:

- Temporary loss of speed.
- Stumble animation.
- Enemy moving closer to the player.
- Recovery after successful movement.
- Capture after subsequent mistakes.

Distinguish recoverable collisions from immediately fatal collisions.

Verify exact behavior against original gameplay.

## 8. Input and Controls

### 8.1 Mobile Touch Controls

Preserve the original gesture-based controls:

- Swipe left: Turn left.
- Swipe right: Turn right.
- Swipe up: Jump.
- Swipe down: Slide.
- Tilt device left: Move laterally left.
- Tilt device right: Move laterally right.
- Power-up activation gesture: Match the original reference.

Implement gesture detection using Pointer Events.

Requirements:

- Minimum swipe distance.
- Direction detection.
- Gesture sensitivity.
- Input buffering.
- Accidental gesture prevention.
- Responsive input handling.
- Multi-touch compatibility where necessary.

Prevent page scrolling and browser navigation gestures from interfering with gameplay where browser APIs permit.

### 8.2 Device Orientation

Use DeviceOrientationEvent for tilt-based movement where supported.

Implement:

- Neutral position calibration.
- Tilt sensitivity.
- Dead zone.
- Input smoothing.
- Orientation correction.
- Permission handling for iOS.
- Graceful handling of denied permissions.
- Touch-based fallback when motion sensors are unavailable.

Do not require motion sensor permissions to play the game.

### 8.3 Desktop Keyboard Controls

Default mappings:

- Arrow Left: Turn left.
- Arrow Right: Turn right.
- Arrow Up or Space: Jump.
- Arrow Down: Slide.
- A: Move laterally left.
- D: Move laterally right.
- E: Activate equipped power-up.
- Escape: Pause.
- R: Restart from the results screen.

Use separate controls for lateral movement and directional turns.

Allow configurable keyboard mappings.

Support simultaneous lateral movement and jump or slide inputs.

### 8.4 Alternative Controls

Provide optional touch regions or virtual controls for players without motion sensors.

Keep these additions minimal and visually unobtrusive.

The default mobile experience should remain as close as possible to the original swipe-and-tilt controls.

## 9. Procedural World Generation

Unlike a fixed-level platformer, Temple Run 2 requires continuously generated endless terrain.

Implement a modular, deterministic world-generation system.

### 9.1 Path Segments

Support:

- Straight stone paths.
- Left turns.
- Right turns.
- Gentle curves.
- Sharp curves.
- Uphill paths.
- Downhill paths.
- Uneven terrain.
- Narrow paths.
- Wide paths.
- Wooden bridges.
- Broken bridges.
- Stairways.
- Cliffside paths.
- Temple corridors.
- Forest paths.
- Mine entrances.
- Mine exits.
- Zip line entrances.
- Zip line exits.

Each path segment must define:

- Unique identifier.
- Segment type.
- Entry position.
- Exit position.
- Entry orientation.
- Exit orientation.
- Path centerline.
- Path width.
- Elevation.
- Collision surfaces.
- Obstacle spawn points.
- Collectible spawn points.
- Compatible neighboring segments.
- Difficulty requirements.

### 9.2 Path Coordinate System

Use a path-relative coordinate system.

Represent player movement using:

- Distance along the current path.
- Lateral position relative to the path.
- Vertical position relative to the path surface.

Transform path-relative coordinates into world-space coordinates.

Support splines for curved paths.

Ensure seamless connections between terrain segments.

### 9.3 Generation Rules

The generated route must:

- Always provide a valid survival path.
- Avoid impossible obstacle combinations.
- Provide adequate visibility before dangerous obstacles.
- Provide sufficient space between conflicting actions.
- Increase difficulty progressively.
- Maintain appropriate variation.
- Avoid excessive repetition.
- Preserve the original environment's visual continuity.

Use weighted segment selection and compatibility rules.

Do not generate disconnected paths or unreachable transitions.

### 9.4 Deterministic Generation

Use a seeded random number generator.

Identical seeds and input sequences must produce equivalent gameplay outcomes under the same simulation configuration.

Store seeds for gameplay debugging and automated testing.

### 9.5 Object Recycling

Maintain active segments ahead of and behind the player.

Recycle segments that are no longer visible or required for simulation.

Use object pooling for:

- Terrain segments.
- Obstacles.
- Coins.
- Gems.
- Environmental decorations.
- Power-up pickups.
- Particle effects.

Prevent continuously increasing memory consumption during long runs.

### 9.6 Floating Origin

Prevent floating-point precision problems during extremely long runs.

Use a floating-origin system or equivalent coordinate rebasing.

Preserve player state, camera state and gameplay distance when rebasing coordinates.

## 10. Original Environment Design

The original floating-temple environment, commonly associated with Sky Summit, is the primary visual reference.

Recreate the classic environment atmosphere using authorized or independently created assets.

### 10.1 Temple Ruins

Include:

- Ancient stone structures.
- Weathered stone pathways.
- Temple entrances.
- Stone arches.
- Carved columns.
- Moss-covered surfaces.
- Crumbling walls.
- Ancient statues.
- Broken stone formations.
- Decorative vegetation.

### 10.2 Floating Mountains and Cliffs

Include:

- Elevated pathways.
- Deep valleys.
- Floating or isolated mountain formations.
- Dangerous cliff edges.
- Distant mountains.
- Atmospheric fog.
- Waterfalls.
- Cloud layers.
- Hanging vegetation.

### 10.3 Wooden Bridges

Include:

- Wooden planks.
- Rope supports.
- Suspended bridges.
- Broken bridge sections.
- Narrow crossings.
- Appropriate bridge animations where present in the original reference.

### 10.4 Forest Areas

Include:

- Trees.
- Roots.
- Bushes.
- Grass.
- Rocks.
- Fallen branches.
- Dense vegetation.
- Natural path transitions.

### 10.5 Mine Environment

Include:

- Dark underground tunnels.
- Wooden supports.
- Mine tracks.
- Mine carts.
- Rock formations.
- Track intersections.
- Broken tracks.
- Appropriate lighting.
- Mine-specific obstacles.

### 10.6 Environmental Transitions

Transitions between normal running, forest areas, wooden bridges, mines and zip lines must be smooth.

Avoid loading screens during an active run.

Do not introduce unrelated seasonal maps, modern event environments or fantasy worlds absent from the selected reference version.

## 11. Obstacle System

Implement obstacles verified against the original game.

Supported obstacle categories:

- Ground-level barriers.
- Fallen trees.
- Tree roots.
- Stone barriers.
- Broken pathways.
- Large gaps.
- Low arches.
- Overhead branches.
- Fire hazards.
- Dangerous cliff edges.
- Broken bridges.
- Mine cart track hazards.
- Turn-related hazards.

Each obstacle must define:

- Obstacle type.
- 3D model.
- Collision shape.
- Required avoidance action.
- Spawn restrictions.
- Minimum visibility distance.
- Difficulty level.
- Collision consequence.

Possible avoidance actions:

- Jump.
- Slide.
- Move laterally.
- Turn.
- Select a safe mine track.
- Follow the required zip line behavior.

Use accurate collision bounds rather than oversized invisible colliders.

Every obstacle combination must have at least one valid avoidance path.

Do not add arbitrary modern obstacles.

## 12. Collision Detection and Arcade Physics

Implement a custom lightweight collision system appropriate for an endless runner.

Support:

- Character collision capsule or bounding volume.
- Dynamic collision height while sliding.
- Ground detection.
- Path surface detection.
- Obstacle collision.
- Trigger volumes.
- Coin collection.
- Gem collection.
- Power-up collection.
- Enemy capture.
- Falling.
- Mine cart collision.
- Zip line transitions.

Use broad-phase filtering to avoid checking distant objects unnecessarily.

Use swept collision detection or suitable substeps to prevent tunneling at high speed.

Gameplay physics must prioritize the original arcade feel.

All relevant values must be configurable for fidelity adjustments.

## 13. Demon Monkey Pursuit System

Implement the original-style large pursuing creature.

Requirements:

- Opening chase sequence.
- Running animation.
- Pursuit positioning behind the player.
- Appearing closer after recoverable mistakes.
- Capture behavior.
- Appropriate attack or game-over animation.
- Chase-related sound effects.
- Reference-accurate visibility behavior.

Use a pursuit state machine.

Possible states:

- IntroChase
- DistantPursuit
- Approaching
- ClosePursuit
- Capture

The creature must not behave as an unrelated combat enemy.

The player cannot attack or fight the pursuer.

Create an independently designed creature unless authorized original assets are available.

Preserve the original sense of being chased.

## 14. Zip Line Mechanics

Reproduce the original zip line gameplay.

Implement:

- Zip line entrance detection.
- Transition from running to hanging.
- Character grab animation.
- Movement along suspended ropes.
- Appropriate camera adjustment.
- Zip line-specific coin placement.
- Sideways input where verified.
- Exit animation.
- Landing onto the next path.
- Failure conditions verified from the original game.

Represent the rope using a curve or spline.

Position and animate the character along the rope.

Maintain continuous scoring and distance tracking.

Prevent incorrect transitions, floating characters and camera clipping.

## 15. Mine Cart Mechanics

Implement the original mine cart sections.

Requirements:

- Mine entrance transition.
- Character entering the cart.
- Automatic forward cart movement.
- Track following.
- Track curves.
- Track intersections.
- Broken track sections.
- Mine-specific obstacles.
- Lateral leaning.
- Correct track selection.
- Jump or slide actions where verified.
- Cart collision and failure.
- Mine exit transition.

Use a track graph with connected segments.

Preserve the original control differences between normal running and mine cart gameplay.

Implement:

- Cart wheel animation.
- Cart suspension or arcade motion.
- Character leaning animation.
- Appropriate camera position.
- Mine-specific audio.
- Smooth transition back to running.

Do not reduce mine cart gameplay to a decorative cinematic.

The mine cart must be fully interactive.

## 16. Collectibles

### 16.1 Coins

Implement collectible coin trails.

Requirements:

- Rotating coin models.
- Original-style coin formations.
- Center and side coin trails.
- Curved coin trails.
- Jump-related coin formations where verified.
- Coin collection animation.
- Coin collection sound.
- Persistent coin balance.
- Power-up meter contribution.

Support different coin values and colors if present in the selected reference version.

Do not invent coin thresholds or values.

### 16.2 Gems

Implement collectible gems.

Requirements:

- Rare spawn behavior.
- Distinct appearance.
- Collection sound.
- Persistent gem balance.
- Resurrection usage.
- Appropriate HUD feedback.

Gems must be obtainable through gameplay.

Do not implement real-money gem purchases.

### 16.3 Collection Rules

Collectibles must have appropriate trigger volumes.

Ensure coins and gems are reachable through valid player actions.

Avoid spawning collectibles inside fatal obstacles unless the original reference supports such risk-reward behavior.

## 17. Power-Up System

Implement power-ups verified in the original reference version.

Expected categories include:

- Shield.
- Coin Magnet.
- Boost.
- Coin Bonus.
- Score Bonus.
- Gem Bonus, if verified.

### 17.1 Shield

Provide protection against supported hazards according to reference behavior.

Include:

- Activation effect.
- Visible shield state.
- Expiration.
- Collision handling.
- Upgrade interaction.

Verify which hazards the shield can and cannot prevent.

### 17.2 Coin Magnet

Attract nearby coins toward the player.

Implement:

- Configurable attraction range.
- Coin movement animation.
- Appropriate collection sound.
- Power-up duration.
- Upgrade interaction.

### 17.3 Boost

Provide automatic accelerated movement according to original behavior.

Implement:

- Speed increase.
- Appropriate obstacle avoidance.
- Visual activation effect.
- Camera behavior.
- Smooth return to normal movement.

Verify exact invulnerability and turning rules.

### 17.4 Power-Up Meter

Implement the original-style energy meter.

The meter should fill through coin collection or other verified actions.

Allow activation of the equipped character power when the required conditions are satisfied.

Support the original mobile activation gesture and a desktop keyboard equivalent.

### 17.5 Power-Up Management

Each power-up must define:

- Activation condition.
- Active behavior.
- Duration.
- Upgrade modifiers.
- Visual effect.
- Audio effect.
- Expiration behavior.
- Interaction with other active power-ups.

Do not introduce unrelated combat abilities or modern skill trees.

## 18. Character System

Support the original launch-era character roster as the fidelity target.

Reference characters include:

- Guy Dangerous.
- Scarlett Fox.
- Barry Bones.
- Karma Lee.

Verify the original character availability, unlock costs and individual abilities.

Where authorized, reproduce original character appearances.

Otherwise, create independently designed characters with comparable gameplay roles and distinct appearances.

Each character must support:

- Character identifier.
- Display name.
- 3D model.
- Animation set.
- Unlock requirement.
- Associated ability.
- Equipped power-up configuration.
- Persistent unlock state.

### 18.1 Character Animations

Required animation states:

- Idle.
- Intro escape.
- Running.
- Sprinting.
- Turning left.
- Turning right.
- Leaning left.
- Leaning right.
- Jumping.
- Falling.
- Landing.
- Sliding.
- Stumbling.
- Zip line grabbing.
- Zip line hanging.
- Mine cart entering.
- Mine cart leaning.
- Mine cart exiting.
- Crashing.
- Capture.
- Death.

Use skeletal animation with properly configured rigs.

Use animation blending to avoid abrupt transitions.

Synchronize movement speed with animation playback.

Prevent foot sliding and incorrect character orientation.

Do not ship characters constructed only from primitive geometric shapes.

## 19. Character Upgrades and Progression

Recreate the original coin-based progression system.

Verify upgrade categories and their original effects.

Expected upgrade categories include:

- Coin Value.
- Shield Duration.
- Coin Magnet Duration.
- Boost Distance.
- Pickup Spawn Frequency.
- Power Meter.
- Save Me cost behavior, where applicable.

Each upgrade must define:

- Upgrade identifier.
- Current level.
- Maximum level.
- Upgrade cost.
- Gameplay effect.
- Unlock requirements.

Upgrade purchases must use coins earned through gameplay.

Persist all purchased upgrades.

Do not introduce:

- Battle passes.
- Subscription plans.
- Real-money purchases.
- Loot boxes.
- Modern RPG skill trees.

## 20. Objectives and Achievement System

Reproduce the original objective-based progression.

Support objectives related to:

- Running distance.
- Total collected coins.
- Score milestones.
- Consecutive successful actions.
- Power-up usage.
- Character unlocks.
- Successful mine cart sections.
- Other verified original objective categories.

Implement:

- Objective tracking.
- Objective completion detection.
- Persistent progress.
- Completed objective history.
- Objective rewards.
- Score multiplier progression where verified.

Use a data-driven objective system.

Distinguish single-run objectives from cumulative objectives.

Verify the original objective progression and multiplier rules.

Do not add daily missions or seasonal challenges.

## 21. Scoring System

Reproduce the original scoring behavior.

Track:

- Distance traveled.
- Coins collected.
- Score multiplier.
- Power-up bonuses.
- Final score.
- Personal high score.
- Best distance.
- Total lifetime coins.

Research and document the original score calculation formula.

Keep scoring parameters configurable until verified.

The score must update continuously during gameplay.

Ensure scoring remains correct during:

- Normal running.
- Boosting.
- Zip line sections.
- Mine cart sections.
- Resurrection.
- Pause and resume.

Prevent double counting during state transitions.

Use local personal records rather than requiring online leaderboards.

## 22. Death and Resurrection System

### 22.1 Failure Conditions

Support verified failure conditions:

- Falling into gaps.
- Falling from cliffs.
- Missing required turns.
- Fatal obstacle collisions.
- Demon monkey capture.
- Mine cart crashes.
- Invalid track selection.
- Zip line failures where applicable.

Each failure must trigger the appropriate animation, sound and camera behavior.

### 22.2 Resurrection

Implement the original-style Save Me system using collected gems.

Support:

- Resurrection eligibility.
- Gem cost.
- Confirmation interface.
- Reference-accurate cost progression.
- Safe respawn positioning.
- Run continuation.
- Score preservation.
- Declining resurrection.

Verify the original resurrection cost and continuation rules.

Do not implement advertisements or paid resurrection.

### 22.3 Run Results

After the run ends, display:

- Final score.
- Distance traveled.
- Coins collected.
- Gems collected.
- Personal best indicators.
- Completed objectives.
- Retry button.
- Return to main menu.

Ensure rewards and statistics are saved exactly once per run.

## 23. Camera System

The camera is a critical part of Temple Run 2 fidelity.

Implement a third-person camera positioned behind and above the character.

Requirements:

- Reference-accurate camera height.
- Reference-accurate follow distance.
- Appropriate field of view.
- Smooth movement.
- Smooth corner rotation.
- Path-aware orientation.
- Terrain-aware vertical movement.
- Jump and slide behavior.
- Mine cart camera behavior.
- Zip line camera behavior.
- Intro chase camera.
- Death camera behavior.

Use configurable damping and interpolation.

The camera must:

- Provide adequate obstacle visibility.
- Preserve the original feeling of speed.
- Avoid excessive shaking.
- Avoid clipping through terrain.
- Avoid abrupt snapping.
- Keep the character positioned consistently.

Do not implement a freely controlled third-person camera.

The camera is controlled by the game.

## 24. Visual and Art Direction

Preserve the classic early-2010s mobile 3D aesthetic.

Requirements:

- Stylized low-to-medium polygon 3D models.
- Hand-painted or baked-looking textures.
- Weathered stone materials.
- Warm natural colors.
- Green vegetation.
- Atmospheric mountains.
- Classic character proportions.
- Original-style lighting.
- Readable obstacles.
- Simple environmental effects.
- Consistent visual scale.

Avoid:

- Photorealistic graphics.
- Modern cinematic rendering.
- Neon effects.
- Excessive bloom.
- Heavy motion blur.
- Ray tracing.
- Unrealistic particle effects.
- Modern futuristic environments.
- Modern dashboard-style UI.

The final game should visually resemble a classic mobile game from the original Temple Run 2 era.

### 24.1 3D Asset Requirements

Provide complete assets for:

- Playable characters.
- Pursuing creature.
- Ancient temple entrance.
- Stone paths.
- Stone bridges.
- Wooden bridges.
- Temple arches.
- Columns.
- Statues.
- Cliff formations.
- Mountain formations.
- Trees.
- Grass.
- Bushes.
- Rocks.
- Fallen branches.
- Waterfalls.
- Rope structures.
- Zip lines.
- Mine carts.
- Mine tracks.
- Mine tunnels.
- Coins.
- Gems.
- Power-up pickups.
- Obstacles.
- Environmental decorations.

Use GLB or glTF formats.

Maintain consistent model scale, origin placement and coordinate orientation.

Use reusable modular environment kits.

Do not ship placeholder cubes, unfinished models or obviously temporary textures.

### 24.2 Asset Optimization

Support:

- Texture atlases.
- Shared materials.
- Mesh instancing.
- Mesh compression.
- Compressed textures where supported.
- Level-of-detail models.
- Geometry reuse.
- Frustum culling.
- Efficient skeletal animation.

Use original or appropriately licensed assets.

Maintain ASSET_LICENSES.md documenting every external asset.

## 25. Lighting and Environmental Effects

Recreate the original outdoor atmosphere.

Implement:

- Directional sunlight.
- Ambient lighting.
- Appropriate character shadows.
- Terrain shadows where practical.
- Atmospheric fog.
- Distant mountain silhouettes.
- Animated waterfalls.
- Basic vegetation movement.
- Dust effects where appropriate.
- Mine-specific lighting.

Prefer efficient baked or simplified lighting techniques.

Avoid computationally expensive rendering features that are unnecessary for the original visual style.

Environmental effects must not interfere with obstacle visibility.

## 26. User Interface

Preserve the original game's interface structure and visual atmosphere.

### 26.1 Loading Screen

Display:

- Authorized or independently designed game branding.
- Loading progress.
- Background artwork consistent with the game.

### 26.2 Main Menu

Support:

- Play.
- Character selection.
- Upgrades.
- Objectives.
- Statistics.
- Settings.

Match the verified reference menu flow.

### 26.3 Character Selection

Display:

- Character preview.
- Character name.
- Associated ability.
- Unlock status.
- Unlock cost.
- Select button.

Use animated 3D character previews where practical.

### 26.4 Upgrade Screen

Display:

- Available upgrades.
- Current upgrade level.
- Next upgrade effect.
- Required coins.
- Available coin balance.
- Purchase controls.

### 26.5 Gameplay HUD

Display verified original elements:

- Score.
- Distance.
- Collected coins.
- Power-up meter.
- Pause button.
- Active power-up information.
- Other reference-accurate indicators.

Keep the gameplay interface minimal.

Avoid unnecessarily large overlays.

### 26.6 Pause Menu

Support:

- Resume.
- Restart or end run where appropriate.
- Sound settings.
- Return to main menu.

### 26.7 Results Screen

Display run statistics, personal records and available navigation.

### 26.8 Settings

Support:

- Music volume.
- Sound effects volume.
- Tilt sensitivity.
- Tilt calibration.
- Alternative touch controls.
- Keyboard configuration.
- Graphics quality.
- Reset progress.

Browser-specific settings should be unobtrusive and must not modernize the core game interface.

## 27. Tutorial System

Recreate the original-style introductory tutorial.

Teach:

- Turning left and right.
- Jumping.
- Sliding.
- Lateral movement.
- Coin collection.
- Power-up activation.
- Mine cart controls.
- Zip line behavior where applicable.

Requirements:

- Context-sensitive instructions.
- Simple visual gesture indicators.
- Appropriate tutorial obstacles.
- Reliable progression.
- Persistent tutorial completion status.
- Option to replay or skip the tutorial.

Do not require experienced players to repeat the tutorial on every run.

## 28. Audio System

Preserve the original adventurous and tense atmosphere.

Implement:

- Main menu music.
- Temple escape sounds.
- Running footsteps.
- Different surface footsteps where verified.
- Jump sounds.
- Landing sounds.
- Slide sounds.
- Coin collection sounds.
- Gem collection sounds.
- Power-up activation sounds.
- Demon monkey sounds.
- Waterfall ambience.
- Forest ambience.
- Mine cart wheel sounds.
- Mine tunnel ambience.
- Zip line sounds.
- Collision sounds.
- Death sounds.
- Button sounds.

Use authorized audio or independently produced and properly licensed audio.

Do not redistribute original copyrighted music without permission.

Initialize audio after user interaction.

Support independent music and sound volume controls.

Pause or appropriately suspend audio when the game is paused or the browser tab becomes hidden.

Avoid duplicate audio playback and audio memory leaks.

## 29. Save System

Use LocalStorage for persistent game progression.

Save:

- Save schema version.
- Total coin balance.
- Total gem balance.
- Personal high score.
- Best running distance.
- Total running distance.
- Total runs.
- Unlocked characters.
- Selected character.
- Equipped ability.
- Purchased upgrades.
- Objective progress.
- Completed objectives.
- Score multiplier.
- Tutorial completion.
- Music preferences.
- Sound preferences.
- Control preferences.
- Graphics settings.

Requirements:

- Automatically save meaningful progression changes.
- Restore progress after refreshing the browser.
- Validate loaded save data.
- Recover gracefully from corrupted data.
- Support save schema migrations.
- Prevent negative currency balances.
- Prevent duplicate reward transactions.
- Handle unavailable browser storage.
- Provide a confirmed reset-progress option.

No online accounts or cloud synchronization are required.

## 30. Responsive Design and Browser Compatibility

Target browsers:

- Android Chrome.
- iOS Safari.
- Desktop Chrome.
- Firefox.
- Microsoft Edge.
- Safari.
- Tablet browsers.

Preserve the original portrait-oriented gameplay presentation.

On desktop:

- Center the portrait gameplay area.
- Preserve the original-style field of view.
- Use appropriate surrounding space.
- Avoid stretching the game to an unnatural widescreen aspect ratio.

On mobile:

- Fill the available portrait viewport.
- Respect safe-area insets.
- Handle dynamic browser toolbars.
- Support touch gestures.
- Support device orientation where available.
- Prevent accidental page scrolling.
- Handle viewport resizing.

Support fullscreen where browser APIs allow.

Provide graceful handling of unsupported WebGL devices.

Do not display a broken canvas or indefinite loading screen when rendering is unavailable.

## 31. Performance Requirements

Target:

- Stable 60 FPS on capable desktop and mobile devices.
- Playable 30 FPS on lower-powered supported devices.
- Responsive input.
- Smooth camera movement.
- Consistent simulation behavior.
- Stable memory consumption during extended runs.

Implement:

- Object pooling.
- Instanced meshes.
- Shared textures and materials.
- Efficient draw-call management.
- Frustum culling.
- Distance-based level of detail.
- Adaptive rendering resolution.
- Configurable shadow quality.
- Configurable render distance.
- Efficient collision detection.
- Texture compression.
- Asset preloading.
- Progressive asset loading.

Avoid:

- Creating new objects every frame.
- Unbounded terrain generation.
- Unbounded particle effects.
- Excessive real-time shadows.
- Excessive texture resolution.
- Unnecessary post-processing.
- Memory leaks.
- Large blocking asset loads during gameplay.

Target an initial playable download below 10 MB where practical.

Target total compressed game assets below 50 MB where practical.

These are optimization targets, not reasons to replace finished assets with placeholders.

Measure actual performance and document tested devices and browser configurations.

## 32. Graphics Quality Settings

Provide:

### Low

- Reduced rendering resolution.
- Reduced shadow complexity.
- Reduced environmental decoration density.
- Reduced distant detail.

### Medium

- Balanced rendering quality.
- Standard textures.
- Standard environmental detail.
- Moderate shadow quality.

### High

- Full supported rendering resolution.
- Higher environmental detail.
- Improved shadows.
- Extended visible distance.

Graphics settings must not change:

- Gameplay difficulty.
- Obstacle positions.
- Collision behavior.
- Physics.
- Scoring.
- Collectible availability.

Support automatic quality selection based on measured performance.

## 33. Project Structure

    temple-run-web/
    ├── public/
    │   └── assets/
    │       ├── models/
    │       │   ├── characters/
    │       │   ├── creatures/
    │       │   ├── environments/
    │       │   ├── obstacles/
    │       │   ├── collectibles/
    │       │   └── vehicles/
    │       ├── textures/
    │       ├── animations/
    │       ├── audio/
    │       │   ├── music/
    │       │   ├── ambience/
    │       │   └── sfx/
    │       ├── ui/
    │       └── fonts/
    ├── src/
    │   ├── core/
    │   │   ├── Game.ts
    │   │   ├── GameLoop.ts
    │   │   └── GameState.ts
    │   ├── rendering/
    │   ├── camera/
    │   ├── input/
    │   ├── physics/
    │   ├── world/
    │   │   ├── PathGenerator.ts
    │   │   ├── SegmentManager.ts
    │   │   ├── ObstacleGenerator.ts
    │   │   └── CollectibleGenerator.ts
    │   ├── entities/
    │   │   ├── Player.ts
    │   │   ├── Pursuer.ts
    │   │   ├── Coin.ts
    │   │   ├── Gem.ts
    │   │   └── Obstacle.ts
    │   ├── gameplay/
    │   │   ├── RunningSystem.ts
    │   │   ├── JumpSystem.ts
    │   │   ├── SlideSystem.ts
    │   │   ├── TurnSystem.ts
    │   │   ├── ZipLineSystem.ts
    │   │   ├── MineCartSystem.ts
    │   │   └── ResurrectionSystem.ts
    │   ├── systems/
    │   │   ├── AudioSystem.ts
    │   │   ├── AnimationSystem.ts
    │   │   ├── PowerUpSystem.ts
    │   │   ├── ScoreSystem.ts
    │   │   ├── ObjectiveSystem.ts
    │   │   └── ProgressionSystem.ts
    │   ├── ui/
    │   ├── storage/
    │   ├── config/
    │   ├── data/
    │   ├── types/
    │   ├── utils/
    │   └── main.ts
    ├── tests/
    │   ├── unit/
    │   ├── integration/
    │   ├── e2e/
    │   ├── simulation/
    │   └── replays/
    ├── tools/
    ├── docs/
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── vercel.json
    ├── AGENTS.md
    ├── SPEC.md
    ├── REFERENCE_ANALYSIS.md
    ├── ASSET_LICENSES.md
    ├── DEVELOPMENT_LOG.md
    └── README.md

This structure is a recommended starting point.

Adjust it where necessary while maintaining clear separation of responsibilities.

## 34. Automated Testing

### 34.1 Unit Tests

Test:

- Running speed.
- Acceleration.
- Lateral movement.
- Jumping.
- Gravity.
- Landing.
- Sliding.
- Turn detection.
- Path-relative positioning.
- Collision detection.
- Coin collection.
- Gem collection.
- Power-up activation.
- Power-up expiration.
- Score calculation.
- Character unlocking.
- Upgrade purchases.
- Objective tracking.
- Resurrection.
- Save serialization.
- Save migrations.
- Seeded random generation.

### 34.2 World Generation Tests

Verify:

- Every segment has a valid connection.
- Generated paths remain continuous.
- Required turns are reachable.
- Obstacles have valid avoidance paths.
- Coin formations are reachable.
- Mine tracks connect correctly.
- Zip lines have valid entry and exit points.
- Difficulty restrictions are respected.
- Generation remains deterministic.
- Invalid segment combinations are rejected.
- Object recycling works correctly.

### 34.3 Browser Tests

Use Playwright to verify:

- Game loading.
- Main menu navigation.
- Tutorial progression.
- Character selection.
- Upgrade purchases.
- Desktop keyboard controls.
- Mobile swipe controls.
- Touch-based lateral movement fallback.
- Pause and resume.
- Restart.
- Power-up activation.
- Mine cart transitions.
- Zip line transitions.
- Death and resurrection.
- Results screens.
- Persistent progress.
- Responsive layouts.
- Asset loading.
- Browser console errors.

Physical device tilt behavior must also be tested on actual supported mobile devices when available.

### 34.4 Automated Gameplay Simulation

Implement a deterministic simulation system.

Support:

- Seeded runs.
- Recorded input sequences.
- Input replay.
- Automated obstacle avoidance.
- Long-run simulation.
- High-speed simulation without rendering.
- Difficulty analysis.
- Collision regression testing.
- Detection of impossible obstacle patterns.
- Detection of invalid paths.
- Detection of unreachable collectibles.
- Detection of broken state transitions.

Simulate many generated routes to identify rare failures.

Preserve failing seeds and replay inputs for debugging.

Do not claim that random simulation proves every possible generated route is safe.

Combine simulation with explicit generation constraints and validation.

### 34.5 Visual Regression Testing

Capture consistent screenshots of:

- Main menu.
- Opening escape sequence.
- Temple ruins.
- Cliffside paths.
- Wooden bridges.
- Forest areas.
- Character running.
- Jumping.
- Sliding.
- Turning.
- Demon monkey pursuit.
- Mine cart gameplay.
- Zip line gameplay.
- Power-up effects.
- Character selection.
- Results screen.

Compare these screenshots against the selected original reference.

Evaluate:

- Camera position.
- Character scale.
- Path proportions.
- Lighting.
- Environment composition.
- Animation poses.
- HUD placement.
- Color palette.
- Overall atmosphere.

### 34.6 Performance Testing

Measure:

- Average frame rate.
- Frame-time consistency.
- Input responsiveness.
- Draw calls.
- Active object count.
- Texture memory.
- JavaScript heap usage.
- Initial asset download size.
- Loading behavior.
- Memory stability during extended gameplay.

Document actual measurements rather than estimated performance claims.

## 35. Debugging and Development Tools

Provide development-only tools for:

- Displaying collision volumes.
- Showing path centerlines.
- Showing segment boundaries.
- Displaying player coordinates.
- Displaying current speed.
- Displaying generation seeds.
- Inspecting current game state.
- Spawning specific obstacles.
- Forcing mine cart sections.
- Forcing zip line sections.
- Activating power-ups.
- Testing character animations.
- Recording and replaying input.
- Monitoring frame rate and memory.

Exclude debug interfaces and development-only functionality from the normal production experience.

## 36. Security and Privacy

- Do not collect personal information.
- Do not require registration.
- Do not include advertisements.
- Do not implement user tracking.
- Do not expose credentials.
- Do not include unnecessary external scripts.
- Validate saved data.
- Review dependencies for known vulnerabilities.
- Commit the dependency lockfile.
- Use HTTPS in production.
- Configure appropriate security headers.
- Host required assets locally within the project.
- Avoid unnecessary third-party network requests.

The game must be playable without third-party analytics or tracking services.

## 37. Vercel Deployment

Deploy the game as a static Vite application.

Configuration:

- Hosting plan: Vercel Hobby.
- Framework preset: Vite.
- Install command: npm ci.
- Build command: npm run build.
- Output directory: dist.
- Environment variables: None.
- Serverless functions: None.
- Backend services: None.
- Database: None.
- Custom domain: Not required.

Create vercel.json:

    {
      "$schema": "https://openapi.vercel.sh/vercel.json",
      "framework": "vite",
      "installCommand": "npm ci",
      "buildCommand": "npm run build",
      "outputDirectory": "dist"
    }

Requirements:

- All production assets must be included in the static build.
- All required assets must load through valid relative or configured base paths.
- File names must match exact case-sensitive paths.
- Use efficient asset caching.
- Use hashed filenames for immutable build assets where appropriate.
- No paid infrastructure.
- No external runtime dependencies requiring paid services.
- No unnecessary server-side execution.
- Support deployment through a standard vercel.app subdomain.

Keep the project personal and non-commercial.

Remain within Vercel Hobby usage limits.

Verify the production build locally before deployment.

Verify the deployed website when deployment access is available.

## 38. Explicitly Out of Scope

Do not implement:

- Multiplayer.
- Online accounts.
- Online leaderboards.
- Real-money purchases.
- Advertisements.
- Battle passes.
- Seasonal events.
- Modern event maps.
- Modern character collections.
- Pets.
- Combat systems.
- Weapons.
- Open-world exploration.
- Mission-based campaigns.
- Photorealistic environments.
- Ray-traced graphics.
- Blockchain or NFT features.
- Unrelated modern gameplay mechanics.

The project must preserve the original childhood experience rather than expand or modernize it.

## 39. Fidelity Acceptance Criteria

### Gameplay Fidelity

- Automatic running feels comparable to the original.
- Required turns behave correctly.
- Jumping feels comparable to the original.
- Sliding feels comparable to the original.
- Tilt-based lateral movement is preserved.
- Character movement is responsive.
- Speed progression feels familiar.
- Obstacle patterns resemble the original gameplay rhythm.
- Recoverable mistakes and fatal collisions behave appropriately.
- Demon monkey pursuit creates the original sense of urgency.
- Mine cart gameplay is fully functional.
- Zip line gameplay is fully functional.

### Visual Fidelity

- The environment resembles the classic floating temple atmosphere.
- Character scale and camera framing are consistent with references.
- Graphics preserve the classic mobile 3D aesthetic.
- Terrain segments connect seamlessly.
- Character animations are complete.
- Obstacles are visually readable.
- Menus preserve the original navigation style.
- HUD elements are appropriately positioned.
- No obvious placeholder graphics remain.

### Progression Fidelity

- Coins are collectible.
- Gems are collectible.
- Power-ups function correctly.
- Characters can be unlocked.
- Upgrades affect gameplay correctly.
- Objectives track progress.
- Scoring behaves consistently.
- Resurrection functions correctly.
- Personal records persist.

### Technical Acceptance

- The game works in supported desktop and mobile browsers.
- Touch controls function correctly.
- Keyboard controls function correctly.
- Alternative controls work without device orientation permissions.
- Saved progress survives page refreshes.
- Endless terrain generation remains stable.
- Generated routes remain traversable.
- Performance targets are evaluated.
- No known critical gameplay bugs remain.
- Production build succeeds.
- The game can be deployed using free static Vercel hosting.

Compare measurable gameplay characteristics against original reference footage wherever practical.

Document every significant deviation.

## 40. Definition of Done

The project is complete when:

- The introductory escape sequence is implemented.
- Normal endless running is fully functional.
- All required character actions are implemented.
- Original-style directional turns work correctly.
- Continuous lateral movement works correctly.
- Procedural terrain generation works correctly.
- The classic temple environment is complete.
- Cliffside environments are complete.
- Wooden bridges are complete.
- Forest areas are complete.
- Mine cart sections are complete.
- Zip line sections are complete.
- Demon monkey pursuit is functional.
- Coins and gems function correctly.
- Verified original power-ups are implemented.
- The launch-era character roster or authorized equivalents are implemented.
- Character unlocking is functional.
- Upgrade progression is functional.
- Objectives are functional.
- Scoring is functional.
- Resurrection is functional.
- Main menu and all required screens are complete.
- Sound effects and music are implemented.
- Character animations are complete.
- Save data persists correctly.
- Desktop and mobile controls are verified.
- Automated tests pass.
- Gameplay simulation tests pass.
- Visual regression checks are complete.
- Performance is evaluated.
- No unfinished or placeholder assets remain.
- No known game-breaking bugs remain.
- Asset licensing is documented.
- Production build succeeds.
- Deployment documentation is complete.
- Remaining fidelity limitations are documented.

Do not consider a basic endless runner prototype to be a finished product.

All applicable requirements must be implemented and verified.

## 41. Intellectual Property and Public Branding

This is an unofficial childhood game recreation project.

Use the original Temple Run 2 as a reference for gameplay behavior and historical research.

Exact public reproduction of original copyrighted assets, characters, music, logos and protected visual designs requires appropriate authorization.

Where authorized assets are available, prioritize fidelity to the selected original version.

Otherwise:

- Create independent source code.
- Create independently designed 3D characters.
- Create independently designed environment assets.
- Use appropriately licensed music and sound effects.
- Use an original game logo.
- Use a distinct public game title.
- Do not imply affiliation with Imangi Studios.
- Do not redistribute unauthorized game files.

Do not extract assets from unauthorized APK files or redistribute copyrighted source materials.

Maintain detailed asset licensing records.

Use a distinct public-facing identity while preserving the original gameplay experience as closely as legally permitted.

## 42. Documentation

Maintain:

- README.md: Installation, controls, usage and deployment.
- SPEC.md: Complete project requirements.
- AGENTS.md: AI coding agent instructions.
- REFERENCE_ANALYSIS.md: Historical research and verified observations.
- ASSET_LICENSES.md: Asset licensing and attribution.
- DEVELOPMENT_LOG.md: Implementation decisions, discoveries and fixes.
- docs/architecture.md: Game architecture.
- docs/physics.md: Movement and collision behavior.
- docs/world-generation.md: Terrain generation and validation.
- docs/controls.md: Desktop and mobile controls.
- docs/assets.md: Asset creation and optimization.
- docs/testing.md: Testing and simulation instructions.
- docs/performance.md: Performance measurements