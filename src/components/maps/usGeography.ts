/**
 * usGeography.ts — United States geography for the documentary maps.
 * Hand-drawn SVG paths built from lon/lat points: a simplified national
 * coastline (Great Lakes suggested) with acquisition regions drawn as
 * polygons along well-known bounds (Mississippi River, ~49th parallel,
 * 42nd parallel, Rio Grande) and clipped to the national outline.
 */

export type LonLat = [lon: number, lat: number];

export const MAP_W = 1000;
export const MAP_H = 560;
const LON_MIN = -127;
const LON_MAX = -63;
const LAT_MIN = 23.5;
const LAT_MAX = 51.5;

export function xy([lon, lat]: LonLat): [number, number] {
  return [
    ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * MAP_W,
    ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * MAP_H,
  ];
}

/** Build an SVG path from lon/lat points (open polyline unless closed). */
export function pathFrom(points: LonLat[], close = true): string {
  const commands = points.map(([lon, lat], i) => {
    const [x, y] = xy([lon, lat]);
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  });
  return commands.join(" ") + (close ? " Z" : "");
}

/**
 * Simplified continental-U.S. coastline, clockwise from the Pacific Northwest.
 * Coarse by design — Great Lakes and peninsulas are suggested, not surveyed.
 */
export const CONUS_OUTLINE: LonLat[] = [
  [-124.8, 48.4], [-124.2, 47], [-124.1, 45.5], [-124.2, 43.8], [-124.3, 42],
  [-124.1, 40], [-122.8, 38.5], [-122.5, 37.2], [-121, 35], [-120.8, 34.5],
  [-118.5, 33.8], [-117.2, 32.6],
  [-114.8, 32.5], [-112, 31.6], [-109, 31.8], [-106.5, 31.9], [-104.9, 29.4],
  [-102.8, 29], [-101, 29.4], [-99.3, 27.4], [-97.2, 25.9],
  [-96.8, 28], [-95, 28.9], [-93.7, 29.7], [-91.8, 29.5], [-90, 29.2],
  [-89.2, 30.2], [-87.5, 30.4], [-85.5, 29.8], [-84, 30], [-82.7, 28.2],
  [-81.9, 25.8], [-80.7, 25.3],
  [-80.2, 26.5], [-80.6, 28.3], [-81.1, 30], [-80.9, 32.2], [-79.5, 33],
  [-77.5, 34], [-75.8, 35.3], [-76, 37], [-75.2, 38.3], [-74, 39.8],
  [-72, 41], [-70.8, 42.3], [-69, 43.8], [-67, 45],
  [-68.8, 47.2], [-71, 45], [-73.5, 45], [-76, 43.6], [-79, 43.4],
  [-82, 42.3], [-84.5, 46], [-87, 47], [-89.5, 47.8], [-92, 48], [-95, 48.8],
  [-100, 49], [-110, 49], [-120, 49], [-123, 48.8],
];

export const CONUS_PATH = pathFrom(CONUS_OUTLINE, true);

/** Mississippi River, south → north (schematic west edge of the 1783 republic). */
export const MISSISSIPPI: LonLat[] = [
  [-89.3, 28.5], [-90.3, 31], [-91, 33.5], [-90.6, 36], [-90.2, 38.5],
  [-91, 41], [-92, 43.5], [-93.5, 45.5], [-95, 47.5], [-96, 49.5],
];

/** Rocky Mountain front, generalized, south → north. */
export const ROCKIES_EAST: LonLat[] = [
  [-104.5, 26], [-105.5, 30], [-105, 33], [-105.8, 36], [-106.2, 39],
  [-106.8, 41.5], [-107.5, 44], [-109, 46], [-111, 48], [-112.5, 50],
];

/** Western slope of the Rockies / Cascades, north → south (schematic). */
export const ROCKIES_WEST: LonLat[] = [
  [-123, 50.5], [-121.5, 48], [-120, 46], [-119, 44], [-117.5, 42],
  [-116, 40], [-113, 39], [-111, 37], [-109.5, 35], [-108, 33], [-106.5, 31.9],
];

export interface TerritoryRegion {
  id: string;
  /** Display text for this region lives in content.json (`expansionMap.regionLabels`). */
  /** Year the territory enters the United States in this schematic. */
  fromYear: number;
  fill: string;
  /** lon/lat anchor for the in-map label. */
  labelAt: LonLat;
  points: LonLat[];
}

/**
 * Schematic acquisition regions, drawn (in order) and clipped to CONUS_PATH.
 * Polygons intentionally overshoot the outline; clipping trims them.
 */
export const TERRITORY_REGIONS: TerritoryRegion[] = [
  {
    id: "original",
    fromYear: 1803, // baseline shown from the start of the slider
    fill: "#6B705C",
    labelAt: [-76.5, 38],
    points: [...MISSISSIPPI, [-64, 50.5], [-64, 24], [-89.3, 24]],
  },
  {
    id: "louisiana",
    fromYear: 1803,
    fill: "#7C6A45",
    labelAt: [-99, 44],
    points: [
      [-91, 33.5], [-90.6, 36], [-90.2, 38.5], [-91, 41], [-92, 43.5],
      [-93.5, 45.5], [-95, 47.5], [-96, 50], [-112.5, 50],
      [-111, 48], [-109, 46], [-107.5, 44], [-106.8, 41.5], [-106.2, 39],
      [-105.8, 36], [-105, 33], [-91, 33],
    ],
  },
  {
    id: "oregon",
    fromYear: 1846,
    fill: "#5F7263",
    labelAt: [-121, 45.6],
    points: [
      [-128, 42], [-117.5, 42], [-119, 44], [-120, 46], [-121.5, 48],
      [-123, 50.5], [-128, 50.5],
    ],
  },
  {
    id: "texas",
    fromYear: 1845,
    fill: "#96604A",
    labelAt: [-99.5, 32.3],
    points: [
      [-93.5, 33], [-94, 29.5], [-96, 28.5], [-97.5, 26], [-99, 27],
      [-100.5, 28.5], [-102, 29.8], [-104, 29.2], [-106, 31], [-106.5, 32],
      [-104, 32.5], [-103, 32], [-103, 36.5], [-100, 36.5], [-100, 34],
      [-97, 33.5],
    ],
  },
  {
    id: "mexican-cession",
    fromYear: 1848,
    fill: "#A97C50",
    labelAt: [-112.5, 39],
    points: [
      [-128, 42], [-117.5, 42], [-116, 40], [-113, 39], [-111, 37],
      [-109.5, 35], [-108, 33], [-106.5, 31.9], [-109, 31.8], [-112, 31.6],
      [-114.8, 32.5], [-117.2, 32.6], [-128, 32.6],
    ],
  },
  {
    id: "gadsden",
    fromYear: 1853,
    fill: "#B5593C",
    labelAt: [-110.5, 28.6],
    points: [
      [-106.5, 31.9], [-109, 31.8], [-112, 31.6], [-114.8, 32.5],
      [-115.2, 33.4], [-112, 32.4], [-109, 32.6], [-106.8, 32.7],
    ],
  },
];
