"use client";

import {
  LuTriangleAlert,
  LuLoaderCircle,
  LuMapPin,
  LuCircleCheck,
  LuLocateFixed,
} from "react-icons/lu";
import {
  GEOLOCATION_STATUS,
  GEOLOCATION_ERRORS,
  LOCATION_SOURCE,
} from "@/constants/geolocation";
import styles from "./MapLocationFeedback.module.css";

export default function MapLocationFeedback({
  location,
  status,
  error,
  isSelectingLocation = false,
}) {
  const getFeedback = () => {
    if (isSelectingLocation) {
      return {
        type: "selecting",
        icon: LuMapPin,
        message: "موقعیت خود را روی نقشه انتخاب کنید.",
      };
    }

    if (status === GEOLOCATION_STATUS.LOADING) {
      return {
        type: "loading",
        icon: LuLoaderCircle,
        message: "در حال دریافت موقعیت مکانی شما...",
      };
    }

    if (status === GEOLOCATION_STATUS.ERROR) {
      let description =
        "دوباره تلاش کنید یا موقعیت خود را به‌صورت دستی روی نقشه انتخاب کنید.";

      if (error === GEOLOCATION_ERRORS.PERMISSION_DENIED) {
        description =
          "دسترسی مکانی را از تنظیمات مرورگر فعال کنید یا موقعیت خود را به‌صورت دستی انتخاب کنید.";
      }

      if (error === GEOLOCATION_ERRORS.UNSUPPORTED) {
        description =
          "می‌توانید موقعیت خود را به‌صورت دستی روی نقشه انتخاب کنید.";
      }

      return {
        type: "error",
        icon: LuTriangleAlert,
        message: error || GEOLOCATION_ERRORS.UNKNOWN,
        description,
      };
    }

    if (location) {
      return {
        type: "success",
        icon: LuCircleCheck,
        message:
          location.source === LOCATION_SOURCE.MANUAL
            ? "موقعیت شما به‌صورت دستی ثبت شد."
            : "موقعیت شما روی نقشه مشخص شده است.",
      };
    }

    return {
      type: "idle",
      icon: LuLocateFixed,
      message:
        "موقعیت فعلی خود را دریافت کنید یا به‌صورت دستی روی نقشه انتخاب کنید.",
    };
  };

  const feedback = getFeedback();
  const FeedbackIcon = feedback.icon;

  return (
    <div
      className={`${styles.container} ${styles[feedback.type]}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <div className={styles.icon}>
        <FeedbackIcon aria-hidden="true" />
      </div>

      <div className={styles.content}>
        <p className={styles.message}>
          {feedback.message}
        </p>

        {feedback.description && (
          <p className={styles.description}>
            {feedback.description}
          </p>
        )}

        {feedback.type === "error" && location && (
          <p className={styles.description}>
            آخرین موقعیت ثبت‌شده شما روی نقشه حفظ شده است.
          </p>
        )}
      </div>
    </div>
  );
}