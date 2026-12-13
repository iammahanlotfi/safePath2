import { LuRoute, LuHouse, LuAccessibility, LuConstruction, LuClock, LuUsers } from "react-icons/lu";
import styles from "./AboutFeatures.module.css";

export default function AboutFeatures() {
  return (
    <section className={styles.container}>
      <h2>قابلیت‌های پیش‌بینی‌شده سامانه</h2>
      <div className={styles.grid}>
        {[
          [LuRoute, "مسیریابی هوشمند", "یافتن مسیر مناسب با الگوریتم A*"],
          [LuHouse, "انتخاب پناهگاه", "بررسی ظرفیت و فاصله مراکز امن"],
          [LuAccessibility, "دسترس‌پذیری", "توجه به شرایط حرکتی کاربران"],
          [LuConstruction, "محدودیت مسیرها", "در نظر گرفتن مسیرهای مسدود"],
          [LuClock, "زمان رسیدن", "تخمین مدت زمان حرکت تا مقصد"],
          [LuUsers, "مدیریت ازدحام", "در نظر گرفتن تراکم مسیرها"],
        ].map(([Icon, title, description]) => (
          <article className={styles.card} key={title}>
            <div className={styles.icon}><Icon aria-hidden="true" /></div>
            <h3>{title}</h3><p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
