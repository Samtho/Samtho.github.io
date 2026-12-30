/**
 * Genera el mapa de "Como llegue a producto" a partir de Natural Earth (dominio publico).
 *
 *   npm i --no-save world-atlas topojson-client d3-geo
 *   node scripts/world.mjs
 *
 * Escribe la tierra en public/map/land.svg, que el navegador guarda en cache, y
 * solo los paises de src/data/countries.ts en src/data/countryShapes.json.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { geoArea, geoNaturalEarth1, geoPath } from "d3-geo";
import { feature, merge } from "topojson-client";

const require = createRequire(import.meta.url);
const WIDTH = 1000;
/** Una isla mas pequenia que esto es una mota a este tamanio, en estereorradianes. */
const SPECK = 0.0006;
const ANTARCTICA = "010";

/** Codigo ISO numerico de cada pais que se marca. */
const MARKED = {
  ve: "862", cl: "152", in: "356", pe: "604", mx: "484",
  ar: "032", br: "076", co: "170", es: "724", it: "380",
};

const topology = JSON.parse(readFileSync(require.resolve("world-atlas/countries-110m.json"), "utf8"));
const countries = topology.objects.countries.geometries;

const land = merge(topology, countries.filter((item) => item.id !== ANTARCTICA));
land.coordinates = land.coordinates.filter(
  (polygon) => geoArea({ type: "Polygon", coordinates: polygon }) > SPECK,
);

// El recuadro se ajusta a la tierra: sin mar sobrante a los lados.
const projection = geoNaturalEarth1().fitWidth(WIDTH, land);
const path = geoPath(projection).digits(1);
const height = Math.ceil(path.bounds(land)[1][1]);

mkdirSync("public/map", { recursive: true });
writeFileSync(
  "public/map/land.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${height}"><path d="${path(land)}"/></svg>\n`,
);

const shapes = Object.fromEntries(
  Object.entries(MARKED).map(([id, code]) => {
    const shape = feature(topology, countries.find((item) => item.id === code));
    const [cx, cy] = path.centroid(shape).map(Math.round);
    return [id, { d: path(shape), x: cx, y: cy }];
  }),
);
writeFileSync("src/data/countryShapes.json", `${JSON.stringify({ width: WIDTH, height, shapes }, null, 1)}\n`);
console.log(`Mapa de ${WIDTH}x${height}, ${Object.keys(shapes).length} paises`);
