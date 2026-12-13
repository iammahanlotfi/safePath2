import SheltersWelcome from "@/components/modules/shelters/SheltersWelcome/SheltersWelcome"
import SheltersTable from "@/components/modules/shelters/SheltersTable/SheltersTable";

import styles from "./SheltersPage.module.css";

function SheltersPage() {
  return (
    <div className={styles.container}>
        <SheltersWelcome/>
        <SheltersTable/>
    </div>    
  )
}

export default SheltersPage