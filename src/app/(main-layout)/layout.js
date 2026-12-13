
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";

import { LocationProvider } from "@/context/LocationContext";

import styles from "./layout.module.css";

export default function MainLayout({ children }) {
  return (
    <LocationProvider>
      <div className={styles.container}>
        <Header />

        <div className={styles.wrapper}>
          <main className={styles.content}>
            {children}
          </main>

          <Footer />
        </div>
      </div>
    </LocationProvider>
  );
}
