import styles from "./AboutWelcome.module.css";

export default function AboutWelcome() {
  return (
    <section className={styles.container}>
      <span className={styles.eyebrow}>با سیف‌پث بیشتر آشنا شوید</span>
      <h1>درباره سامانه SafePath</h1>
      <p>ترکیب هوش مصنوعی، فناوری و مدیریت بحران</p>
    </section>
  );
}
