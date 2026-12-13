"use client";

import {
  MapContainer,
  TileLayer,
  ZoomControl,
} from "react-leaflet";

import { MAP_CONFIG, MAP_TILE_CONFIG } from "@/constants/map";

import "leaflet/dist/leaflet.css";

import styles from "./BaseMap.module.css";

export default function BaseMapClient({
  center = MAP_CONFIG.center,
  zoom = MAP_CONFIG.zoom,
  children,
}) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      minZoom={MAP_CONFIG.minZoom}
      maxZoom={MAP_CONFIG.maxZoom}
      zoomControl={false}
      attributionControl={true}
      scrollWheelZoom={false}
      dragging={true}
      className={styles.map}
    >
      <TileLayer
        url={MAP_TILE_CONFIG.url}
        attribution={MAP_TILE_CONFIG.attribution}
        maxZoom={MAP_CONFIG.maxZoom}
        maxNativeZoom={MAP_TILE_CONFIG.maxNativeZoom}
      />

      <ZoomControl position="topleft" />

      {children}
    </MapContainer>
  );
}