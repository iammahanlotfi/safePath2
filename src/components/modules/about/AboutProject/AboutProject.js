import { LuGraduationCap } from "react-icons/lu";
import styles from "./AboutProject.module.css";

export default function AboutProject() {
  return (
    <section className={styles.container}>
      <div className={styles.heading}><LuGraduationCap aria-hidden="true" /><h2>درباره توسعه پروژه</h2></div>
      <p>سیف‌پث به‌عنوان یک پروژه دانشگاهی در حوزه هوش مصنوعی و با تمرکز بر کاربرد الگوریتم‌های جست‌وجو در مسائل شهری طراحی و توسعه داده می‌شود. هدف توسعه، پیوند مفاهیم نظری هوش مصنوعی با یک مسئله کاربردی و ارائه تجربه کاربری ساده و قابل فهم است.</p>
    </section>
  );
}
