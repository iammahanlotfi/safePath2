import AboutWelcome from "@/components/modules/about/AboutWelcome/AboutWelcome";
import AboutHero from "@/components/modules/about/AboutHero/AboutHero";
import AboutMission from "@/components/modules/about/AboutMission/AboutMission";
import AboutFeatures from "@/components/modules/about/AboutFeatures/AboutFeatures";
import AboutTechnology from "@/components/modules/about/AboutTechnology/AboutTechnology";
import AboutProject from "@/components/modules/about/AboutProject/AboutProject";
import AboutNotice from "@/components/modules/about/AboutNotice/AboutNotice";
import styles from "./AboutPage.module.css";

export default function AboutPage() {
  return (
    <div className={styles.container}>
      <AboutWelcome />
      <AboutHero />
      <AboutMission />
      <AboutFeatures />
      <AboutTechnology />
      <AboutProject />
      <AboutNotice />
    </div>
  );
}
