import { Link } from "react-router";
import brandMark from "@/shared/assets/brand-mark.svg";
import styles from "./AppHeader.module.css";

type AppHeaderProps = {
  section?: string;
  home?: string;
};

export const AppHeader = ({
  section = "Личный кабинет",
  home = "/login",
}: AppHeaderProps) => {
  return (
    <header className={styles.header}>
      <Link className={styles.brand} to={home}>
        <img src={brandMark} alt="" width="38" height="38" />
        <span>Нить и мерка</span>
      </Link>
      <span className={styles.description}>Швейное ателье</span>
      <span className={styles.section}>{section}</span>
    </header>
  );
};
