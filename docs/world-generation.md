# Route generation

Each 24 m sector is sampled by index and seed. Five sectors form a leg and successive legs alternate right and left, keeping the route clear of previous legs. A sinusoidal offset bends each leg, with zero slope at the joints. The environment cycle repeats after 25 sectors. The opening introduces actions in a fixed order.

One midpoint challenge per sector leaves at least 24 m between challenges. Coins lead around boulders and onto the usable rail. Cable sectors omit ground obstacles. Rail sectors require leaning left, ducking, then leaning right. A bounded moving window supplies all meshes. The simulation does not retain past geometry.
