"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { LuLocateFixed, LuMapPin } from "react-icons/lu";
import BaseMap from "@/components/modules/map/BaseMap/BaseMap";
import MapLocationFeedback from "@/components/modules/map/MapLocationFeedback/MapLocationFeedback";
import { useLocation } from "@/context/LocationContext";
import { MAP_CONFIG } from "@/constants/map";
import {
  GEOLOCATION_STATUS,
  LOCATION_SOURCE,
} from "@/constants/geolocation";
import styles from "./RouteMapPreview.module.css";

const UserLocationMarker = dynamic(
  () => import("@/components/modules/map/UserLocationMarker/UserLocationMarker"),
  { ssr: false }
);

const MapLocationController = dynamic(
  () => import("@/components/modules/map/MapLocationController/MapLocationController"),
  { ssr: false }
);

const MapLocationPicker = dynamic(
  () => import("@/components/modules/map/MapLocationPicker/MapLocationPicker"),
  { ssr: false }
);

const RouteLayers = dynamic(() => import("@/components/modules/map/RouteLayers/RouteLayers"), {ssr:false});

export default function RouteMapPreview({result,live,progress,follow,step}) {
  const {
    location,
    status,
    error,
    getCurrentLocation,
    setManualLocation,
  } = useLocation();

  const [isSelectingLocation, setIsSelectingLocation] = useState(false);

  const hasRequestedLocation = useRef(false);

  const isLoading = status === GEOLOCATION_STATUS.LOADING;
  const hasError = status === GEOLOCATION_STATUS.ERROR;

  useEffect(() => {
    if (
      hasRequestedLocation.current ||
      location ||
      status !== GEOLOCATION_STATUS.IDLE
    ) {
      return;
    }

    hasRequestedLocation.current = true;
    getCurrentLocation();
  }, [location, status, getCurrentLocation]);

  const handleCurrentLocation = () => {
    setIsSelectingLocation(false);
    getCurrentLocation();
  };

  const handleToggleLocationPicker = () => {
    setIsSelectingLocation((previous) => !previous);
  };

  const handleSelectLocation = (latitude, longitude) => {
    const isSelected = setManualLocation(latitude, longitude);

    if (isSelected) {
      setIsSelectingLocation(false);
    }
  };

  const getStatusLabel = () => {
    if (isSelectingLocation) {
      return "در حال انتخاب موقعیت";
    }

    if (isLoading) {
      return "در حال دریافت موقعیت";
    }

    if (hasError) {
      return location
        ? "آخرین موقعیت ثبت‌شده"
        : "موقعیت نامشخص";
    }

    if (location) {
      return location.source === LOCATION_SOURCE.MANUAL
        ? "موقعیت دستی"
        : "موقعیت دریافت شد";
    }

    return "نقشه ارومیه";
  };

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h2>نمای مسیر</h2>
          <p>نمایش مسیر پیشنهادی روی نقشه شهر ارومیه</p>
        </div>

        <span className={styles.status} role="status">
          <span className={styles.statusDot} />
          {getStatusLabel()}
        </span>
      </div>

      <div className={styles.map}>
        <BaseMap>
          <RouteLayers {...{result,live,progress,follow,step}} />
          <UserLocationMarker location={location} />

          <MapLocationController
            location={result ? null : location}
            zoom={MAP_CONFIG.locationZoom}
          />

          <MapLocationPicker
            enabled={isSelectingLocation}
            onSelect={handleSelectLocation}
          />
        </BaseMap>

        <div className={styles.mapActions}>
          <button
            type="button"
            className={styles.locationButton}
            onClick={handleCurrentLocation}
            disabled={isLoading}
            aria-label="دریافت موقعیت فعلی"
            title="دریافت موقعیت فعلی"
          >
            <LuLocateFixed />
          </button>

          <button
            type="button"
            className={`${styles.locationButton} ${
              isSelectingLocation ? styles.active : ""
            }`}
            onClick={handleToggleLocationPicker}
            aria-pressed={isSelectingLocation}
            aria-label={
              isSelectingLocation
                ? "لغو انتخاب دستی موقعیت"
                : "انتخاب دستی موقعیت"
            }
            title={
              isSelectingLocation
                ? "لغو انتخاب دستی موقعیت"
                : "انتخاب دستی موقعیت"
            }
          >
            <LuMapPin />
          </button>
        </div>
      </div>

      <div className={styles.footer}>
        <MapLocationFeedback
          location={location}
          status={status}
          error={error}
          isSelectingLocation={isSelectingLocation}
        />
      </div>
    </section>
  );
}