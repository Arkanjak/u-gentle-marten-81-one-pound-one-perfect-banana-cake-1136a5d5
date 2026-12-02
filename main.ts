import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `One Pound, One Perfect Banana Cake
Ingredients: 1 lb (454 g) flour; 1 lb (454 g) soft butter; 1 lb (454 g) sugar; 1 lb (454 g) eggs (about 8); 1 lb (454 g) very ripe bananas; 2 tsp baking powder; 1 tsp salt; 1 tsp vanilla; 1 tsp cinnamon (optional).
Heat oven to 350F (175C). Grease and line a 9x5 in loaf pan. Beat butter and sugar 3 min until pale and fluffy. Beat in eggs one by one, then vanilla and mashed banana. Fold in flour, baking powder, salt and cinnamon until just combined. Bake 60-70 min until deep golden and a skewer shows moist crumbs. Cool 15 min, turn out, slice when cold. Your kitchen will smell of warm bananas and spice. Serve slices with salted butter.
Variations: 1) Add 100 g walnuts or chocolate chips. 2) Swirl in 3 tbsp Nutella or peanut butter.
Tips: 1) Moist crumb: use black-speckled bananas; do not overmix. 2) Even rise: use room-temperature eggs and bake at once so the lift sets evenly. 3) Bold flavour: mash half smooth, half chunky; rest overnight.`;

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", recipe, "utf8");
} catch {
  const fallbackDir = join(import.meta.dirname, "output");
  mkdirSync(fallbackDir, { recursive: true });
  writeFileSync(join(fallbackDir, "entry.txt"), recipe, "utf8");
}
