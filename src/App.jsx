import Header from "./Components/Header";
import Footer from "./Components/Footer";

import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchProducts } from "./features/products/productSlice";

import { Route, Routes } from "react-router-dom";
import ProductsPage from "./Pages/ProductsPage";
import CartPage from "./Pages/CartPage";

const App = () => {

  const dispatch = useDispatch();

  // 🔥 FETCH PRODUCTS (same as Priya)
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div>

      {/* HEADER (same UI) */}
      <Header />

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>

      {/* FOOTER (same UI) */}
      <Footer />

    </div>
  );
};

export default App;