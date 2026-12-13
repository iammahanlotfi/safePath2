import { LuTriangleAlert } from "react-icons/lu";
import styles from "./AboutNotice.module.css";

export default function AboutNotice() {
  return (
    <aside className={styles.container}>
      <LuTriangleAlert aria-hidden="true" />
      <div><h2>وضعیت فعلی سامانه</h2><p>این سامانه در حال توسعه است. اطلاعات پناهگاه‌ها، ظرفیت‌ها و مسیرهای نسخه فعلی آزمایشی هستند و مسیریابی عملیاتی هنوز تکمیل نشده است. در شرایط اضطراری واقعی به دستورالعمل‌های رسمی نهادهای امدادی و مدیریت بحران مراجعه کنید و از این نسخه برای تصمیم‌گیری استفاده نکنید.</p></div>
    </aside>
  );
}
