/**
 * migrations.ts — Chapter Three routes: TEXT from ./content.json
 * (`migrations.routes`, keyed by id) merged with trail GEOMETRY below.
 * Coordinates are generalized lon/lat polylines following the trails'
 * documented corridors (NPS histories) — orientation schematics, not surveys.
 */
import { content, type MigrationRouteText } from "./content";
import type { LonLat } from "../components/maps/usGeography";

export interface MigrationRoute extends MigrationRouteText {
  points: LonLat[];
}

const GEOMETRY: Record<string, LonLat[]> = {
  oregon: [
    [-94.4, 39.1], [-95.8, 39], [-97.5, 38.9], [-99, 39.8], [-101, 40.8],
    [-102.5, 41.3], [-104.8, 41.9], [-106.5, 42.3], [-108.5, 42.6],
    [-110.5, 42.9], [-112.5, 43.8], [-114.5, 44], [-116, 45],
    [-117.5, 45.8], [-119.5, 45.7], [-121, 45.6], [-122.7, 45.3],
  ],
  california: [
    [-94.4, 39.1], [-96, 39.2], [-98, 39.5], [-100, 40.5], [-102, 41.3],
    [-104.8, 41.9], [-107, 42], [-109.5, 42.2], [-111.5, 41.8],
    [-113.5, 41], [-115.5, 40.8], [-117.5, 40.5], [-119, 39.8],
    [-120, 39.3], [-121, 38.6], [-121.8, 38], [-122.3, 37.9],
  ],
  "santa-fe": [
    [-94.4, 39.1], [-95.9, 38.7], [-97.8, 38.4], [-99.5, 38.1],
    [-101.5, 37.9], [-103, 37.6], [-104.3, 36.8], [-105.2, 35.9],
    [-105.9, 35.7],
  ],
};

export const migrationRoutes: MigrationRoute[] = content.migrations.routes.map(
  (route) => ({ ...route, points: GEOMETRY[route.id] ?? [] }),
);
