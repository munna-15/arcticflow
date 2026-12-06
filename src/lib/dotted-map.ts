import { geoAlbers, geoBounds, geoContains } from "d3-geo";
import { feature } from "topojson-client";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import type { GeometryCollection, Topology } from "topojson-specification";
import statesTopology from "us-atlas/states-10m.json";

/**
 * Build-time dotted map generator (server only, never shipped to the browser).
 * Samples a hexagonal grid over real US state boundaries and returns SVG path data.
 */

type StateProps = { name: string };
type StateFeature = Feature<Geometry, StateProps>;

export type MapMarker = {
  name: string;
  lat: number;
  lng: number;
  tier?: "primary" | "extended";
  /** Print the city name on the map. Use for one to three hubs only. */
  label?: boolean;
};

export type PlacedMarker = {
  name: string;
  x: number;
  y: number;
  tier: "primary" | "extended";
  label: boolean;
  side: "left" | "right";
};

export type DottedMap = {
  width: number;
  height: number;
  basePath: string;
  focusPath: string;
  markers: PlacedMarker[];
};

export const MAP_W = 800;
export const MAP_H = 560;

const EXCLUDED = new Set(["alaska", "hawaii", "puerto rico"]);
const cache = new Map<string, DottedMap>();

function loadStates(): StateFeature[] {
  const topo = statesTopology as unknown as Topology;
  const fc = feature(
    topo,
    topo.objects.states as GeometryCollection<StateProps>,
  ) as unknown as FeatureCollection<Geometry, StateProps>;
  return fc.features;
}

export function buildDottedMap(opts: {
  focusStates: string[];
  markers: MapMarker[];
  spacing?: number;
}): DottedMap {
  const key = JSON.stringify(opts);
  const hit = cache.get(key);
  if (hit) return hit;

  const spacing = opts.spacing ?? 9;
  const all = loadStates();
  const wanted = new Set(opts.focusStates.map((s) => s.toLowerCase()));
  const focus = all.filter((f) => wanted.has(f.properties.name.toLowerCase()));
  if (!focus.length) {
    throw new Error(
      `service-map: no state matched ${JSON.stringify(opts.focusStates)}. Use full US state names, e.g. "Texas".`,
    );
  }

  const candidates = all.filter(
    (f) => !EXCLUDED.has(f.properties.name.toLowerCase()),
  );
  const projection = geoAlbers();
  const focusCollection: FeatureCollection<Geometry, StateProps> = {
    type: "FeatureCollection",
    features: focus,
  };
  projection.fitExtent(
    [
      [MAP_W * 0.1, MAP_H * 0.1],
      [MAP_W * 0.9, MAP_H * 0.9],
    ],
    focusCollection,
  );

  const boxes = candidates.map((f) => ({
    f,
    b: geoBounds(f),
    isFocus: wanted.has(f.properties.name.toLowerCase()),
  }));

  const base: string[] = [];
  const foc: string[] = [];
  const rowH = spacing * 0.866;
  for (let row = 0, y = spacing / 2; y < MAP_H; row++, y += rowH) {
    const shift = row % 2 ? spacing / 2 : 0;
    for (let x = shift + spacing / 2; x < MAP_W; x += spacing) {
      const p = projection.invert?.([x, y]);
      if (!p || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) continue;
      const [lng, lat] = p;
      for (const c of boxes) {
        const [[w, s], [e, n]] = c.b;
        if (lng < w || lng > e || lat < s || lat > n) continue;
        if (geoContains(c.f, [lng, lat])) {
          (c.isFocus ? foc : base).push(`M${x.toFixed(1)} ${y.toFixed(1)}h0`);
          break;
        }
      }
    }
  }

  const placed = opts.markers.flatMap((m) => {
    const pt = projection([m.lng, m.lat]);
    return pt ? [{ m, x: pt[0], y: pt[1] }] : [];
  });
  const labelled = placed.filter((p) => p.m.label);
  const meanX = labelled.length
    ? labelled.reduce((a, p) => a + p.x, 0) / labelled.length
    : MAP_W / 2;
  const markers: PlacedMarker[] = placed.map(({ m, x, y }) => ({
    name: m.name,
    x,
    y,
    tier: m.tier ?? "primary",
    label: !!m.label,
    side: x < meanX ? "left" : "right",
  }));

  const out: DottedMap = {
    width: MAP_W,
    height: MAP_H,
    basePath: base.join(""),
    focusPath: foc.join(""),
    markers,
  };
  cache.set(key, out);
  return out;
}
