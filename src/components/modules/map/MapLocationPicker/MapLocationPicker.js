"use client";

import { useEffect } from "react";
import { useMap, useMapEvents } from "react-leaflet";

export default function MapLocationPicker({
  enabled,
  onSelect,
}) {
  const map = useMap();

  useMapEvents({
    click(event) {
      if (!enabled) {
        return;
      }

      const { lat, lng } = event.latlng;

      onSelect(lat, lng);
    },
  });

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const container = map.getContainer();
    const previousCursor = container.style.cursor;

    container.style.cursor = "crosshair";

    return () => {
      container.style.cursor = previousCursor;
    };
  }, [map, enabled]);

  return null;
}