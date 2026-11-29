import { NavLink, Outlet } from "react-router";
import { AppHeader } from "@/widgets/app-header";
import styles from "./MasterLayout.module.css";

export const MasterLayout = () => (
  <>
    <AppHeader section="Мастер" home="/master/orders" />
    <main className={styles.page}>
      <nav className={styles.nav} aria-label="Разделы мастера">
        <NavLink to="/master/orders" end>
          Мои заказы
        </NavLink>
        <NavLink to="/master/about">Об авторе</NavLink>
      </nav>

      <Outlet />
    </main>
  </>
);
