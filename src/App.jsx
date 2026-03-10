/**
 * App - Main router.
 * Layout wraps public pages (header + footer).
 * DashboardLayout wraps admin pages (sidebar + admin header).
 */

import React from 'react'
import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './Components/Layout';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Shop from './Pages/Shop';
import ProductDetails from './Pages/ProductDetails';
import Cart from './Pages/Cart';
import Checkout from './Pages/Checkout';
import OrderCompleted from './Pages/OrderCompleted';
import Profile from './Pages/Profile';
import Login from './Pages/Login';
import Admin from './Pages/Admin';
import BannerTable from './Pages/Admin/Banner/BannerTable';
import BannerForm from './Pages/Admin/Banner/BannerForm';
import CategoryTable from './Pages/Admin/Category/CategoryTable';
import CategoryForm from './Pages/Admin/Category/CategoryForm';
import ProductTable from './Pages/Admin/Product/ProductTable';
import ProductForm from './Pages/Admin/Product/ProductForm';
import UserTable from './Pages/Admin/User/UserTable';
import BlogTable from './Pages/Admin/Blog/BlogTable';
import BlogForm from './Pages/Admin/Blog/BlogForm';
import Blog from './Pages/Blog';
import Wishlist from './Pages/Wishlist';
import FAQ from './Pages/FAQ';
import NotFound from './Pages/NotFound';
import DashboardLayout from './Components/Layout/DashboardLayout';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-completed" element={<OrderCompleted />} />
            <Route path="/register" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<DashboardLayout />}>
            <Route index element={<Admin />} />
            <Route path="category" element={<CategoryTable />} />
            <Route path="category/create" element={<CategoryForm />} />
            <Route path="category/edit/:id" element={<CategoryForm />} />
            <Route path="banner" element={<BannerTable />} />
            <Route path="banner/create" element={<BannerForm />} />
            <Route path="product" element={<ProductTable />} />
            <Route path="product/create" element={<ProductForm />} />
            <Route path="product/edit/:id" element={<ProductForm />} />
            <Route path="user" element={<UserTable />} />
            <Route path="blog" element={<BlogTable />} />
            <Route path="blog/create" element={<BlogForm />} />
            <Route path="blog/edit/:id" element={<BlogForm />} />
          </Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
