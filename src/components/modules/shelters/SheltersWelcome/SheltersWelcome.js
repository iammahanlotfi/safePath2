import styles from "./SheltersWelcome.module.css";

export default function SheltersWelcome() {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <span className={styles.eyebrow}>
          مراکز امن
        </span>

        <h1>فهرست پناهگاه‌ها</h1>

        <p>
          ظرفیت و وضعیت مراکز موجود در محدوده نمونه.
        </p>
      </div>
    </section>
  );
}
