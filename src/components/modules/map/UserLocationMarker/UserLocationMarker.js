
"use client";

import { useMemo } from "react";
import { divIcon } from "leaflet";
import { Circle, Marker, Popup } from "react-leaflet";

import { LOCATION_SOURCE } from "@/constants/geolocation";

import styles from "./UserLocationMarker.module.css";

// User location marker

export default function UserLocationMarker({ location }) {
  // Custom marker icon

  const markerIcon = useMemo(
    () =>
      divIcon({
        className: styles.marker,
        html: `
          <span class="${styles.pulse}"></span>
          <span class="${styles.dot}"></span>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
        popupAnchor: [0, -20],
      }),
    []
  );

  // Location validation

  if (
    !location ||
    !Number.isFinite(location.latitude) ||
    !Number.isFinite(location.longitude) ||
    location.latitude < -90 ||
    location.latitude > 90 ||
    location.longitude < -180 ||
    location.longitude > 180
  ) {
    return null;
  }

  const {
    latitude,
    longitude,
    accuracy,
    source,
  } = location;

  const position = [latitude, longitude];

  const isManual = source === LOCATION_SOURCE.MANUAL;

  const hasAccuracy =
    !isManual &&
    Number.isFinite(accuracy) &&
    accuracy > 0;

  return (
    <>
      {/* Location Accuracy */}

      {hasAccuracy && (
        <Circle
          center={position}
          radius={accuracy}
          interactive={false}
          pathOptions={{
            className: styles.accuracyCircle,
            weight: 1,
            fillOpacity: 0.1,
            dashArray: "5 5",
          }}
        />
      )}

      {/* User Marker */}

      <Marker
        position={position}
        icon={markerIcon}
        title="موقعیت شما"
        alt="نشانگر موقعیت شما"
        zIndexOffset={1000}
      >
        <Popup className={styles.locationPopup}>
          <div
            className={styles.popup}
            dir="rtl"
          >
            <h3 className={styles.popupTitle}>
              موقعیت شما
            </h3>

            <p className={styles.popupDescription}>
              {isManual
                ? "موقعیت انتخاب‌شده به‌صورت دستی"
                : "موقعیت دریافت‌شده از دستگاه"}
            </p>

            {hasAccuracy && (
              <span className={styles.popupAccuracy}>
                دقت تقریبی:{" "}
                {Math.round(accuracy).toLocaleString("fa-IR")}{" "}
                متر
              </span>
            )}
          </div>
        </Popup>
      </Marker>
    </>
  );
}