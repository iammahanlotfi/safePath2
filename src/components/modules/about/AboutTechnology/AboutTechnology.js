import { LuBrainCircuit } from "react-icons/lu";
import styles from "./AboutTechnology.module.css";

export default function AboutTechnology() {
  return (
    <section className={styles.container}>
      <div className={styles.heading}><LuBrainCircuit aria-hidden="true" /><h2>هوش مصنوعی در SafePath</h2></div>
      <p>هسته مسیریابی سیف‌پث بر پایه الگوریتم جست‌وجوی آگاهانه A* طراحی شده است. این الگوریتم با ترکیب هزینه طی‌شده و تخمین هزینه باقی‌مانده، مسیر مناسب را در گراف شبکه معابر جست‌وجو می‌کند. معیارهای حرکت و محدودیت‌های مسیر در مدل هزینه لحاظ خواهند شد.</p>
      <div className={styles.tags} dir="ltr">{["A* Search", "Graph Theory", "Artificial Intelligence"].map(tag => <span key={tag}>{tag}</span>)}</div>
    </section>
  );
}
