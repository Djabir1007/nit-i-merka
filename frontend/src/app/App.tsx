import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router";
import { AboutPage } from "@/pages/about";
import { LoginPage } from "@/pages/login";
import { MyOrdersPage } from "@/pages/my-orders";
import { OrderCreatePage } from "@/pages/order-create";
import { OrderDetailsPage } from "@/pages/order-details";
import { OrderListPage } from "@/pages/order-list";
import { RegisterPage } from "@/pages/register";
import { ServicesPage } from "@/pages/services";
import { StatisticsPage } from "@/pages/statistics";
import { UsersPage } from "@/pages/users";
import { AppHeader } from "@/widgets/app-header";
import { AdminLayout } from "./AdminLayout";
import { MasterLayout } from "./MasterLayout";
import { OrdersLayout } from "./OrdersLayout";
import "./styles/global.css";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <>
              <AppHeader />
              <Outlet />
            </>
          }
        >
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
        <Route element={<OrdersLayout />}>
          <Route path="/orders" element={<OrderListPage />} />
          <Route path="/orders/new" element={<OrderCreatePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/statistics" element={<StatisticsPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Route>
        <Route path="/master" element={<MasterLayout />}>
          <Route path="orders" element={<MyOrdersPage />} />
          <Route path="orders/1048" element={<OrderDetailsPage />} />
          <Route path="about" element={<AboutPage />} />
        </Route>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="users" replace />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="statistics" element={<StatisticsPage />} />
          <Route path="about" element={<AboutPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
