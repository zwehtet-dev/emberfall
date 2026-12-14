# Runtime

main.ts manages menu and play transitions, keyboard and pointer events, audio cues, and localStorage. Only the Run screen advances the simulation. Blur pauses play. A failed run either opens Revive or banks results. Run.banked prevents duplicate settlement.

game.ts contains deterministic route sampling, simulation, purchases and save validation. Run.step consumes one axis value per tick and queues signals. view.ts renders the current state with shared Three.js instance batches, a jointed runner and a deforming scarf. audio.ts routes a looping media element through a Web Audio gain node for music and uses oscillators for effects. replay.ts reconstructs a run from a seed, initial save and timed inputs.

The save key is emberfall-v1. Missing legacy values inherit defaults. No remote data or credentials are involved.
