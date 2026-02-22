import { Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import AdminProfile from "./pages/AdminProfile";
import ShopProfile from "./pages/ShopProfile";
import AdminDashboard from "./pages/AdminDashboard";
import Medicines from "./pages/Medicines";
import Orders from "./pages/Orders";
import ShopDashboard from "./pages/ShopDashboard";
import BrowseMedicines from "./pages/BrowseMedicines";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      <Route path="/admin-profile" element={<AdminProfile />} />
      <Route path="/shop-profile" element={<ShopProfile />} />

      {/* Admin */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/medicines" element={<Medicines />} />
      <Route path="/orders" element={<Orders />} />

      {/* Shop */}
      <Route path="/shop" element={<ShopDashboard />} />
      <Route path="/browse" element={<BrowseMedicines />} />
      <Route path="/cart" element={<Cart />} />

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  );
}