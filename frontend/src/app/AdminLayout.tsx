import { NavLink, Outlet } from "react-router";
import { AppHeader } from "@/widgets/app-header";
import styles from "./AdminLayout.module.css";

export const AdminLayout = () => (
  <>
    <AppHeader section="Администратор" home="/admin/users" />
    <main className={styles.page}>
      <nav className={styles.nav} aria-label="Разделы администратора">
        <NavLink to="/admin/users">Пользователи</NavLink>
        <NavLink to="/admin/statistics">Статистика</NavLink>
        <NavLink to="/admin/about">Об авторе</NavLink>
      </nav>
      <Outlet />
    </main>
  </>
);
