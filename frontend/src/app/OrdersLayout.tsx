import { NavLink, Outlet } from "react-router";
import { AppHeader } from "@/widgets/app-header";
import styles from "./OrdersLayout.module.css";

export const OrdersLayout = () => (
  <>
    <AppHeader section="Приёмщик" home="/orders" />
    <main className={styles.page}>
      <nav className={styles.nav} aria-label="Разделы ателье">
        <NavLink to="/orders" end>
          Журнал заказов
        </NavLink>
        <NavLink to="/services">Услуги</NavLink>
        <NavLink to="/statistics">Статистика</NavLink>
        <NavLink to="/about">Об авторе</NavLink>
      </nav>
      <Outlet />
    </main>
  </>
);
