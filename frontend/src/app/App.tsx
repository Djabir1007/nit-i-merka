import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router";
import { LoginPage } from "@/pages/login";
import { MyOrdersPage } from "@/pages/my-orders";
import { OrderCreatePage } from "@/pages/order-create";
import { OrderDetailsPage } from "@/pages/order-details";
import { OrderListPage } from "@/pages/order-list";
import { RegisterPage } from "@/pages/register";
import { AppHeader } from "@/widgets/app-header";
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
        <Route path="/orders" element={<OrdersLayout />}>
          <Route index element={<OrderListPage />} />
          <Route path="new" element={<OrderCreatePage />} />
        </Route>
        <Route path="/master/orders" element={<MasterLayout />}>
          <Route index element={<MyOrdersPage />} />
          <Route path="1048" element={<OrderDetailsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
