import { Route, Routes } from "react-router-dom";
import { Baner } from "../components/ui/Baner/baner";
import { Search } from "../components/ui/Search/search";
import { Sneakers } from "../components/ui/Sneakers/sneakers";
import { Layout } from "../components/layout/layout";
import { Zaklad } from "../components/ui/Zakladki/zaklad";
import { Korzina } from "../components/ui/Korzina/korzina";
import { LayoutAdmin } from "../components/Admin/AdminLayout/layout-admin";

import { Adminform } from "../components/Admin/AdminUi/create/admin-form";
import { AdminOrders } from "../components/Admin/AdminUi/orders/admin-orders";
import { AdminMain } from "../components/Admin/AdminUi/main/admin-main";



export const Routers = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Главная */}
        <Route
          index
          element={
            <>
              <Baner />
              <Search />
              <Sneakers />
            </>
          }
        />
        {/* Закладки */}
        <Route path="zakladki" element={<div><Zaklad/></div>} />
        <Route path="korzina" element={<div><Korzina/></div>} />
      </Route>
      <Route path="admin" element={<div><LayoutAdmin/></div>}>
        <Route path="hello" element={<div><AdminMain/></div>} />
        <Route path="stats" element={<div><Adminform/></div>} />
        <Route path="orders" element={<div><AdminOrders/></div>} />
      </Route>
    </Routes>
  );
};