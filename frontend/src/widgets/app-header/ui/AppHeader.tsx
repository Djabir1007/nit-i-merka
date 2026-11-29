import { Link } from "react-router";
import brandMark from "@/shared/assets/brand-mark.svg";

type AppHeaderProps = {
  section?: string;
  home?: string;
};

export const AppHeader = ({
  section = "Личный кабинет",
  home = "/login",
}: AppHeaderProps) => {
  return (
    <header className="app-header">
      <Link className="app-header__brand" to={home}>
        <img src={brandMark} alt="" width="38" height="38" />
        <span>Нить и мерка</span>
      </Link>
      <span className="app-header__description">Швейное ателье</span>
      <span className="app-header__section">{section}</span>
    </header>
  );
};
