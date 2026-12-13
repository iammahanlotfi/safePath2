
"use client";

import { useCallback, useRef, useState } from "react";

import {
  GEOLOCATION_CONFIG,
  GEOLOCATION_STATUS,
  GEOLOCATION_ERRORS,
  LOCATION_SOURCE,
} from "@/constants/geolocation";

// Geolocation error handler

function getErrorMessage(error) {
  switch (error.code) {
    case 1:
      return GEOLOCATION_ERRORS.PERMISSION_DENIED;

    case 2:
      return GEOLOCATION_ERRORS.POSITION_UNAVAILABLE;

    case 3:
      return GEOLOCATION_ERRORS.TIMEOUT;

    default:
      return GEOLOCATION_ERRORS.UNKNOWN;
  }
}

// Geolocation hook

export default function useGeolocation() {
  const [location, setLocation] = useState(null);

  const [status, setStatus] = useState(
    GEOLOCATION_STATUS.IDLE
  );

  const [error, setError] = useState(null);

  const requestId = useRef(0);

  // Request current location

  const getCurrentLocation = useCallback(() => {
    const currentRequestId = ++requestId.current;

    setError(null);

    if (
      typeof navigator === "undefined" ||
      !navigator.geolocation
    ) {
      setStatus(GEOLOCATION_STATUS.ERROR);
      setError(GEOLOCATION_ERRORS.UNSUPPORTED);

      return;
    }

    setStatus(GEOLOCATION_STATUS.LOADING);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (currentRequestId !== requestId.current) {
          return;
        }

        const { latitude, longitude, accuracy } =
          position.coords;

        setLocation({
          latitude,
          longitude,
          accuracy,
          timestamp: position.timestamp,
          source: LOCATION_SOURCE.GPS,
        });

        setStatus(GEOLOCATION_STATUS.SUCCESS);
        setError(null);
      },

      (positionError) => {
        if (currentRequestId !== requestId.current) {
          return;
        }

        setStatus(GEOLOCATION_STATUS.ERROR);
        setError(getErrorMessage(positionError));
      },

      GEOLOCATION_CONFIG
    );
  }, []);

  // Set manual location

  const setManualLocation = useCallback(
    (latitude, longitude) => {
      if (
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude) ||
        latitude < -90 ||
        latitude > 90 ||
        longitude < -180 ||
        longitude > 180
      ) {
        return false;
      }

      requestId.current += 1;

      setLocation({
        latitude,
        longitude,
        accuracy: null,
        timestamp: Date.now(),
        source: LOCATION_SOURCE.MANUAL,
      });

      setStatus(GEOLOCATION_STATUS.SUCCESS);
      setError(null);

      return true;
    },
    []
  );

  // Clear current location

  const clearLocation = useCallback(() => {
    requestId.current += 1;

    setLocation(null);
    setStatus(GEOLOCATION_STATUS.IDLE);
    setError(null);
  }, []);

  // Hook interface

  return {
    location,
    status,
    error,
    getCurrentLocation,
    setManualLocation,
    clearLocation,
  };
}
