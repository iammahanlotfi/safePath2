"use client";

import { useState } from "react";
import { LuSearch, LuX, LuSearchX } from "react-icons/lu";

import shelters from "@/constants/shelters.json";

import styles from "./SheltersTable.module.css";

const statusLabels = {
  available: "فعال",
  unavailable: "غیرفعال",
  full: "تکمیل ظرفیت",
};

const formatNumber = (number) => {
  return number.toLocaleString("fa-IR");
};

const normalizeText = (value) => {
  return String(value)
    .replace(/[۰-۹]/g, (digit) =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    )
    .replace(/[٠-٩]/g, (digit) =>
      String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    )
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
};

export default function SheltersTable() {
  const [search, setSearch] = useState("");

  const normalizedSearch = normalizeText(search);

  const filteredShelters = shelters.filter((shelter) => {
    const searchableText = normalizeText(
      `${shelter.name} ${shelter.address}`
    );

    return searchableText.includes(normalizedSearch);
  });

  return (
    <section className={styles.container}>
      {/* Table Header */}
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h2>پناهگاه‌های ثبت‌شده</h2>

          <p>
            اطلاعات ساختگی برای نمایش جدول و وضعیت‌ها
          </p>
        </div>

        {/* Search Box */}
        <div className={styles.searchBox}>
          <LuSearch className={styles.searchIcon} />

          <input
            type="text"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="جستجوی نام یا نشانی..."
            aria-label="جستجوی نام یا نشانی پناهگاه"
          />

          {search && (
            <button
              type="button"
              className={styles.clearButton}
              onClick={() => setSearch("")}
              aria-label="پاک کردن جستجو"
            >
              <LuX />
            </button>
          )}
        </div>
      </div>

      {/* Shelters Table */}
      <div className={styles.tableWrapper}>
        <table
          className={styles.table}
          aria-label="فهرست پناهگاه‌ها"
        >
          <thead>
            <tr>
              <th scope="col">نام پناهگاه</th>
              <th scope="col">نشانی</th>
              <th scope="col">ظرفیت کل</th>
              <th scope="col">ظرفیت آزاد</th>
              <th scope="col">وضعیت</th>
              <th scope="col">فاصله</th>
            </tr>
          </thead>

          <tbody>
            {filteredShelters.map((shelter) => (
              <tr key={shelter.id}>
                <td className={styles.shelterName}>
                  {shelter.name}
                </td>

                <td>
                  {shelter.address}
                </td>

                <td>
                  {formatNumber(shelter.capacity)}
                </td>

                <td>
                  {formatNumber(shelter.availableCapacity)}
                </td>

                <td>
                  <span
                    className={`${styles.status} ${
                      styles[shelter.status]
                    }`}
                  >
                    <span className={styles.statusDot} />

                    {statusLabels[shelter.status]}
                  </span>
                </td>

                <td>
                  <span className={styles.distance} dir="ltr">
                    —
                  </span>
                </td>
              </tr>
            ))}

            {/* Empty State */}
            {filteredShelters.length === 0 && (
              <tr>
                <td colSpan={6}>
                  <div
                    className={styles.emptyState}
                    role="status"
                  >
                    <LuSearchX />

                    <h3>پناهگاهی یافت نشد</h3>

                    <p>
                      نام یا نشانی دیگری را جستجو کنید.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}