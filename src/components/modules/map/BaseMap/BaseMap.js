
"use client";

import dynamic from "next/dynamic";

import styles from "./BaseMap.module.css";

// Load the map only on the client
const BaseMapClient = dynamic(() => import("./BaseMapClient"), {
  ssr: false,
  loading: () => (
    <div className={styles.loading} role="status">
      <span className={styles.spinner} />
      <span>در حال بارگذاری نقشه...</span>
    </div>
  ),
});

export default function BaseMap(props) {
  return (
    <div className={styles.wrapper}>
      <BaseMapClient {...props} />
    </div>
  );
}
