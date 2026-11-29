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
        <span>Услуги</span>
        <span>Статистика</span>
        <span>Об авторе</span>
      </nav>
      <Outlet />
    </main>
  </>
);
