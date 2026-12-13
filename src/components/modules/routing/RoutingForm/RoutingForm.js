
"use client";

import { LuArrowLeft, LuRotateCcw } from "react-icons/lu";

import styles from "./RoutingForm.module.css";

export default function RoutingForm({ children, onCalculate, onReset, busy }) {
  const handleSubmit = event => { event.preventDefault(); onCalculate(Object.fromEntries(new FormData(event.currentTarget))); };
  const handleReset = () => onReset();

  return (
    <section className={styles.container}>
      {/* Form Header */}

      <div className={styles.header}>
        <h2>مشخصات مسیر</h2>

        <p>
          مبدأ را روی نقشه انتخاب کنید. شرایط بحران آزمایشی است.
        </p>
      </div>

      {/* Routing Form */}

      <form
        className={styles.form}
        onSubmit={handleSubmit}
        onReset={handleReset}
      >
        <div className={styles.fields}>
          {/* Origin */}

          <div className={styles.field}>
            <label htmlFor="origin">مبدأ حرکت</label>

            <select
              id="origin"
              name="origin"
              defaultValue="current"
            >
              <option value="current">
                موقعیت فعلی کاربر
              </option>
            </select>
          </div>

          {/* Total People Count */}

          <div className={styles.field}>
            <label htmlFor="people">تعداد کل افراد</label>

            <input
              id="people"
              name="people"
              type="number"
              min="1"
              max="20"
              defaultValue="2"
              required
            />
          </div>

          {/* Transportation Mode */}

          <div className={styles.field}>
            <label htmlFor="mode">شیوه جابه‌جایی</label>

            <select
              id="mode"
              name="mode"
              defaultValue="walk"
            >
              <option value="walk">پیاده</option>

              <option value="wheel">
                ویلچر / مسیر دسترس‌پذیر
              </option>

              <option value="car">خودرو</option>
            </select>
          </div>

          {/* Route Priority */}

          <div className={styles.field}>
            <label htmlFor="priority">
              اولویت انتخاب مسیر
            </label>

            <select
              id="priority"
              name="priority"
              defaultValue="combined"
            >
              <option value="combined">
                ترکیبی (پیشنهادی)
              </option>

              <option value="time">
                کمترین زمان رسیدن
              </option>

              <option value="distance">
                کوتاه‌ترین مسافت
              </option>

              <option value="safe">
                محدودیت کمتر
              </option>

              <option value="crowd">
                ازدحام کمتر
              </option>
            </select>
          </div>
        </div>

        <div className={styles.fields}>
          <div className={styles.field}><label htmlFor="crowd">ازدحام آزمایشی (۰ تا ۱)</label><input id="crowd" name="crowd" type="number" min="0" max="1" step="0.1" defaultValue="0" /></div>
          <div className={styles.field}><label htmlFor="blockedWays">شناسه خیابان‌های مسدود (OSM، با کاما)</label><input id="blockedWays" name="blockedWays" /></div>
        </div>
        {/* Form Actions */}

        <div className={styles.actions}>
          <button
            type="submit" disabled={busy}
            className={styles.submitButton}
          >
            <span>نمایش مسیر پیشنهادی</span>
            <LuArrowLeft />
          </button>

          <button
            type="reset"
            className={styles.resetButton}
          >
            <LuRotateCcw />
            <span>بازنشانی</span>
          </button>
        </div>
      </form>

      {/* Routing Result */}

      {children}
    </section>
  );
}
