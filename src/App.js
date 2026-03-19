import React, { useEffect } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";

import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { ADMIN_ROUTE, AUTH_ROUTE, USER_ROUTE } from "./Constant/RouteConstant";
import Register from "./Pages/Register";
import ErrorPage from "./Pages/Users/ErrorPage";
import { ROLES } from "./Constant/CommonConstant";
import ContactUs from "./Pages/Users/ContactUs";
import ProductsPage from "./Pages/Users/ProductsPage";
import Home from "./Pages/Users/Home";
import BlogPage from "./Pages/Users/BlogPage";
import FeaturesPage from "./Pages/Users/FeaturesPage";
import Login from "./Pages/Login";
import PrivateRoutes from "./Routes/PrivateRoutes";
import PublicRoutes from "./Routes/PublicRoutes";
import DashBoard from "./Pages/Admin/DashBoard";
import { createAdmin } from "./helper/AuthHelper";
import "bootstrap-icons/font/bootstrap-icons.css";
import AboutUs from "./Pages/Users/AboutUs";
import TestinomialPage from "./Pages/Users/TestinomialPage";
import AdminLayout from "./layouts/AdminLayout";
import Userslist from "./Pages/user/Userslists";
import ProductList from "./Pages/Admin/product/ProductList";
import ProductForm from "./Pages/Admin/product/ProductForm";
import Error from "./Pages/Error";

function App(props) {
  useEffect(() => {
    createAdmin();

    if (window.WOW) {
      new window.WOW({ mobile: false }).init();
    }
  }, []);
  return (
    <div>
      <ToastContainer />
      <Routes>
        <Route element={<PublicRoutes />} />
        <Route path={AUTH_ROUTE.LOGIN} element={<Login />} />
        <Route path={AUTH_ROUTE.REGISTER} element={<Register />} />
        <Route path={AUTH_ROUTE.ERROR} element={<ErrorPage />} />

        <Route element={<PrivateRoutes role={ROLES.USER} />}>
          <Route path={USER_ROUTE.HOME} element={<Home />} />
          <Route path={USER_ROUTE.ABOUTUS} element={<AboutUs />} />
          <Route path={USER_ROUTE.PRODUCTS} element={<ProductsPage />} />
          <Route path={USER_ROUTE.CONTACTUS} element={<ContactUs />} />
          <Route path={USER_ROUTE.BLOG} element={<BlogPage />} />
          <Route path={USER_ROUTE.FEATURES} element={<FeaturesPage />} />
          <Route path={USER_ROUTE.TESTIMONIALS} element={<TestinomialPage />} />
        </Route>
        <Route element={<PrivateRoutes role={ROLES.ADMIN} />}>
        <Route element={<AdminLayout/>}/>
          <Route path={ADMIN_ROUTE.DASHBOARD} element={<DashBoard />} />
          <Route path={ADMIN_ROUTE.USER_LIST} element={<Userslist/>}/>
          <Route path={ADMIN_ROUTE.PRODUCT_LIST} element={<ProductList/>} />
          <Route path={ADMIN_ROUTE.PRODUCT_ADD} element={<ProductForm/>}/>
          <Route path={`${ADMIN_ROUTE.PRODUCT_UPDATE}/:id`} element={<ProductForm/>}/>
        </Route>
        <Route path="/*" element={<ErrorPage />} />
        <Route path={AUTH_ROUTE.ERROR} element={<Error/>}/>
      </Routes>
    </div>
  );
}

export default App;
