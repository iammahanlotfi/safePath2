"use client";
import Link from "next/link";
import { LuHouse, LuArrowLeft } from "react-icons/lu";
import styles from "./NearestShelters.module.css";

import dataset from '@/constants/shelters.json';
import {useLocation} from '@/context/LocationContext';
import {calculateGeographicDistance as distance} from '@/utils/geographicDistance';
export default function NearestShelters() {
  const {location}=useLocation();
  const origin=location?{lat:location.latitude,lon:location.longitude}:{lat:37.5527,lon:45.0761};
  const shelters=dataset.filter(s=>s.status==='available').map(s=>({...s,freeCapacity:s.availableCapacity,freePercent:Math.round(s.availableCapacity/s.capacity*100),meters:distance(origin,{lat:s.latitude,lon:s.longitude})})).sort((a,b)=>a.meters-b.meters).slice(0,3).map(s=>({...s,distance:(s.meters/1000).toFixed(2)}));
  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <h2>نزدیک‌ترین پناهگاه‌ها</h2>
        <span>فاصله مستقیم (نه مسیر)</span>
      </div>

      <div className={styles.shelterList}>
        {shelters.map((shelter) => (
          <article
            key={shelter.id}
            className={styles.shelter}
          >
            <div className={styles.shelterTop}>
              <div className={styles.shelterIcon}>
                <LuHouse />
              </div>

              <div className={styles.shelterInfo}>
                <h3>{shelter.name}</h3>

                <p>
                  {shelter.address}
                  {" · "}
                  ظرفیت آزاد{" "}
                  {shelter.freeCapacity.toLocaleString("fa-IR")}
                  {" نفر"}
                </p>
              </div>

              <span className={styles.distance} dir="ltr">
                {shelter.distance} km
              </span>
            </div>

            <div
              className={styles.capacity}
              role="progressbar"
              aria-label={`ظرفیت اشغال‌شده ${shelter.name}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={100 - shelter.freePercent}
            >
              <span
                className={
                  shelter.status === "limited"
                    ? styles.capacityLimited
                    : styles.capacityFill
                }
                style={{
                  width: `${100 - shelter.freePercent}%`,
                }}
              />
            </div>

            <div className={styles.capacityNote}>
              <span>ظرفیت باقی‌مانده</span>

              <span>
                {shelter.freePercent.toLocaleString("fa-IR")}٪ آزاد
              </span>
            </div>
          </article>
        ))}
      </div>

      <Link href="/shelters" className={styles.shelterButton}>
        <span>مشاهده همه پناهگاه‌ها</span>
        <LuArrowLeft />
      </Link>
    </section>
  );
}
