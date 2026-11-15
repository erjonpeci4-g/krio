/**
 * Builds public/geo/globe.json for the hero globe from public-domain Natural Earth data
 * (world-atlas and us-atlas packages). Run once, or when the map needs to change:
 *
 *   node scripts/build-geo.mjs <countries-110m.json> <countries-10m.json> <states-10m.json>
 *
 * Output: GeoJSON for world land (110m), the USA (50m-ish detail from 110m is fine at globe size),
 * Pennsylvania (us-atlas 10m) and Kosovo (10m, detailed enough for the close-up zoom).
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { feature } from "topojson-client";

const [c110Path, c10Path, statesPath] = process.argv.slice(2);
if (!c110Path || !c10Path || !statesPath) {
  console.error("Usage: node scripts/build-geo.mjs <countries-110m.json> <countries-10m.json> <states-10m.json>");
  process.exit(1);
}
const read = (p) => JSON.parse(readFileSync(p, "utf8"));
const c110 = read(c110Path);
const c10 = read(c10Path);
const states = read(statesPath);

const land = feature(c110, c110.objects.land);
const usa = feature(c110, c110.objects.countries).features.find((f) => f.id === "840");
const kosovo = feature(c10, c10.objects.countries).features.find((f) => f.properties.name === "Kosovo");
const pennsylvania = feature(states, states.objects.states).features.find((f) => f.properties.name === "Pennsylvania");
if (!usa || !kosovo || !pennsylvania) throw new Error("Missing a shape");

// Round coordinates to 3 decimals (~100 m) to keep the file small.
const round = (g) => JSON.parse(JSON.stringify(g, (k, v) => (typeof v === "number" ? Math.round(v * 1000) / 1000 : v)));
const strip = (f) => ({ type: "Feature", properties: {}, geometry: round(f.geometry) });

mkdirSync("public/geo", { recursive: true });
const out = {
  land: { type: "FeatureCollection", features: land.features.map(strip) },
  usa: strip(usa),
  pennsylvania: strip(pennsylvania),
  kosovo: strip(kosovo),
};
writeFileSync("public/geo/globe.json", JSON.stringify(out));
console.log("public/geo/globe.json", (JSON.stringify(out).length / 1024).toFixed(0), "KB");
