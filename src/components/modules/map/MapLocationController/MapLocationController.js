
"use client";

import { useEffect } from "react";
import { useMap } from "react-leaflet";

// Map location controller

export default function MapLocationController({
  location,
  zoom = 16,
}) {
  const map = useMap();

  // Center map on user location

  useEffect(() => {
    if (
      !location ||
      !Number.isFinite(location.latitude) ||
      !Number.isFinite(location.longitude)
    ) {
      return;
    }

    map.setView(
      [location.latitude, location.longitude],
      zoom
    );
  }, [map, location, zoom]);

  return null;
}