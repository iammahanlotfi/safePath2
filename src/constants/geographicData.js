// Approximate initial extraction bounds for Urmia.

export const URMIA_BOUNDS = {
  south: 37.4667,
  west: 44.9667,
  north: 37.5833,
  east: 45.1167,
};

// Overpass API configuration

export const OVERPASS_CONFIG = {
  endpoint: "https://overpass-api.de/api/interpreter",
  timeoutSeconds: 60,
  cacheSeconds: 86400,
};

// Road and path categories

export const ROAD_HIGHWAY_TYPES = [
  "motorway",
  "motorway_link",
  "trunk",
  "trunk_link",
  "primary",
  "primary_link",
  "secondary",
  "secondary_link",
  "tertiary",
  "tertiary_link",
  "unclassified",
  "residential",
  "living_street",
  "service",
  "pedestrian",
  "track",
  "footway",
  "path",
  "steps",
  "cycleway",
];