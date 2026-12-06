import type { MapMarker } from "../src/lib/dotted-map";

/**
 * Service-area map. For a new client:
 * - focusStates: full US state names (contiguous states) to highlight.
 * - markers: real city coordinates. tier "primary" is solid, "extended" is outlined.
 *   Set label: true on one to three hub cities to print their names on the map.
 * - mapsQuery: what the "Open in Google Maps" link searches for.
 */
export const serviceMap: {
  focusStates: string[];
  mapsQuery: string;
  markers: MapMarker[];
} = {
  focusStates: ["Texas"],
  mapsQuery: "Dallas, TX",
  markers: [
    {
      name: "Dallas",
      lat: 32.7767,
      lng: -96.797,
      tier: "primary",
      label: true,
    },
    { name: "Plano", lat: 33.0198, lng: -96.6989, tier: "primary" },
    { name: "Irving", lat: 32.814, lng: -96.9489, tier: "primary" },
    { name: "Frisco", lat: 33.1507, lng: -96.8236, tier: "primary" },
    { name: "Garland", lat: 32.9126, lng: -96.6389, tier: "primary" },
    { name: "Richardson", lat: 32.9483, lng: -96.7299, tier: "primary" },
    {
      name: "Fort Worth",
      lat: 32.7555,
      lng: -97.3308,
      tier: "extended",
      label: true,
    },
    { name: "Arlington", lat: 32.7357, lng: -97.1081, tier: "extended" },
    { name: "Grapevine", lat: 32.9343, lng: -97.0781, tier: "extended" },
    { name: "Southlake", lat: 32.9412, lng: -97.1342, tier: "extended" },
  ],
};
