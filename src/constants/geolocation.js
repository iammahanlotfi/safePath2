
// Geolocation API configuration

export const GEOLOCATION_CONFIG = {
  enableHighAccuracy: true,
  timeout: 15000,
  maximumAge: 0,
};

// Geolocation status

export const GEOLOCATION_STATUS = {
  IDLE: "idle",
  LOADING: "loading",
  SUCCESS: "success",
  ERROR: "error",
};

// User location source

export const LOCATION_SOURCE = {
  GPS: "gps",
  MANUAL: "manual",
};

// Geolocation error messages

export const GEOLOCATION_ERRORS = {
  UNSUPPORTED:
    "مرورگر شما از قابلیت دریافت موقعیت مکانی پشتیبانی نمی‌کند.",

  PERMISSION_DENIED:
    "دسترسی به موقعیت مکانی توسط کاربر مجاز نشده است.",

  POSITION_UNAVAILABLE:
    "امکان دریافت موقعیت مکانی فعلی وجود ندارد.",

  TIMEOUT:
    "زمان دریافت موقعیت مکانی به پایان رسید.",

  UNKNOWN:
    "خطایی در دریافت موقعیت مکانی رخ داده است.",
};
