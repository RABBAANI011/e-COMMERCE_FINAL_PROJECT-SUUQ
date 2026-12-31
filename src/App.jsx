import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import Guard from './components/Guard';
import Loading from './components/Loading';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import Account from './pages/Account';
import AdminLayout from './pages/admin/AdminLayout';
import Complaints from './pages/admin/Complaints';
import Customers from './pages/admin/Customers';
import Orders from './pages/admin/Orders';
import Overview from './pages/admin/Overview';
import ProductForm from './pages/admin/ProductForm';
import Products from './pages/admin/Products';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Home from './pages/Home';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import OrderConfirmation from './pages/OrderConfirmation';
import ProductDetails from './pages/ProductDetails';
import Shop from './pages/Shop';
import Support from './pages/Support';
import { useStore } from './StoreContext';

export default function App() {
  const { pathname } = useLocation();
  const { products } = useStore();
  useEffect(() => {
    window.scrollTo(0, 0); // braces matter: newer browsers return a Promise here
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main className="flex-1">
        {!products ? <Loading /> : <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route element={<Guard />}>
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order/:number" element={<OrderConfirmation />} />
            <Route path="/support" element={<Support />} />
            <Route path="/account" element={<Account />} />
          </Route>
          <Route element={<Guard admin />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Overview />} />
              <Route path="orders" element={<Orders />} />
              <Route path="products" element={<Products />} />
              <Route path="products/new" element={<ProductForm />} />
              <Route path="products/:id" element={<ProductForm />} />
              <Route path="customers" element={<Customers />} />
              <Route path="complaints" element={<Complaints />} />
            </Route>
          </Route>
          <Route path="/complaints" element={<Navigate to="/admin/complaints" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>}
      </main>
      <Footer />
      <Toast />
    </div>
  );
}
