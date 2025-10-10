import React from "react";
import Navbar from "../Pages/Components/Navbar";
import Banners from "../Pages/Components/Banners";
import Footer from "../Pages/Components/Footer";
import { Outlet } from "react-router";
const MainLayout = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Banners></Banners>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default MainLayout;
