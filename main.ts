import { mkdirSync, writeFileSync } from 'fs';
// Grandma's scallion-oil trick, sharpened for the final line.
const line = "Grandma's tomato egg noodles: fry the eggs in yesterday's scallion oil, then let the tomatoes slump until the sauce shines — home is that first sweet, smoky spoonful.";
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
