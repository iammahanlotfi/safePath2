import { LuShieldCheck } from "react-icons/lu";
import styles from "./AboutHero.module.css";

export default function AboutHero() {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <span>SAFEPATH</span>
        <h2>مسیر مناسب‌تر، تصمیم سریع‌تر</h2>
        <p>سیف‌پث یک پروژه هوش مصنوعی با هدف کمک به انتخاب پناهگاه مناسب و یافتن مسیر دسترسی به آن در شرایط اضطراری است.</p>
      </div>
      <div className={styles.emblem} aria-hidden="true"><LuShieldCheck /></div>
    </section>
  );
}
