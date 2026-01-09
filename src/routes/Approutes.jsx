
import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";

import ShopKhmerMoive from "../components/Shop/Khmer/ShopKhmerMovie";
import ShopKoreaMovie from "../components/Shop/Korea/ShopKoreaMoive";
import Notfound from "../404Notfound/Notfound";

import ProductDetail from "../components/KickoffStyle/ProductDetail";
import DetailKhmerMoive from "../components/Shop/Khmer/DetailKhmerMovie";
import DetailkoreaMovie from "../components/Shop/Korea/DetailKoreaMoive";

const Approutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home/>}/>

      <Route path="/about" element={<About />} />

      <Route path="/product/Khmer" element={<ShopKhmerMoive />} />
      <Route path="/product/Korea" element={<ShopKoreaMovie />} />
              {/* Detail Page */}
      <Route path="/product/detail/:id" element={<ProductDetail />} />
      <Route path="/product/Khmer/detail/:id" element={<DetailKhmerMoive />} />
      <Route path="/product/Korea/detail/:id" element={<DetailkoreaMovie />} />

      <Route path="*" element={<Notfound />} />
    </Routes>
  );
};

export default Approutes;
