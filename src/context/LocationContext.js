
"use client";

import { createContext, useContext, useMemo } from "react";

import useGeolocation from "@/hooks/useGeolocation";

// Location context

const LocationContext = createContext(null);

// Location provider

export function LocationProvider({ children }) {
  const {
    location,
    status,
    error,
    getCurrentLocation,
    setManualLocation,
    clearLocation,
  } = useGeolocation();

  // Shared context value

  const value = useMemo(
    () => ({
      location,
      status,
      error,
      getCurrentLocation,
      setManualLocation,
      clearLocation,
    }),
    [
      location,
      status,
      error,
      getCurrentLocation,
      setManualLocation,
      clearLocation,
    ]
  );

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
}

// Location context hook

export function useLocation() {
  const context = useContext(LocationContext);

  if (context === null) {
    throw new Error(
      "useLocation must be used within a LocationProvider."
    );
  }

  return context;
}
