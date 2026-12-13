import { LuTarget, LuShieldCheck } from "react-icons/lu";
import styles from "./AboutMission.module.css";

export default function AboutMission() {
  return (
    <section className={styles.container}>
      <div className={styles.heading}><LuTarget aria-hidden="true" /><h2>چرا SafePath؟</h2></div>
      <p>در شرایط اضطراری، انتخاب مقصد مناسب و مسیر دسترسی به آن اهمیت زیادی دارد. نزدیک‌ترین پناهگاه همیشه مناسب‌ترین گزینه نیست؛ ظرفیت، محدودیت مسیر و شرایط حرکت افراد نیز باید در تصمیم‌گیری لحاظ شوند.</p>
      <div className={styles.separator} />
      <div className={styles.heading}><LuShieldCheck aria-hidden="true" /><h2>هدف ما</h2></div>
      <p>کمک به تصمیم‌گیری آگاهانه‌تر با استفاده از اطلاعات مکانی، الگوریتم‌های هوش مصنوعی و رابط کاربری ساده و قابل فهم.</p>
    </section>
  );
}
