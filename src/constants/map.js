
// Default map configuration

export const MAP_CONFIG = {
  center: [37.5527, 45.0761],
  zoom: 13,
  locationZoom: 16,
  minZoom: 10,
  maxZoom: 18,
};

// OpenStreetMap tile configuration

export const MAP_TILE_CONFIG = {
  url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxNativeZoom: 19,
};
