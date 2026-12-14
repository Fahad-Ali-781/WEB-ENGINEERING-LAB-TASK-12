
import { Routes, Route } from "react-router-dom";

import Navbar from "../COMPONENTS/Navbar";
import ProductTable from "../COMPONENTS/ProductTable";

import Login from "../PAGES/Login";
import Cart from "../PAGES/Cart";
import Checkout from "../PAGES/Checkout";
import Orders from "../PAGES/Orders";

import PrivateRoute from "../AUTH/PrivateRoute";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<ProductTable />} />

        <Route path="/login" element={<Login />} />

        <Route element={<PrivateRoute />}>
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
