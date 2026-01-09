import React from "react";
import { Link } from "react-router-dom";
import KoreaImg from "../../assets/img/K-Drama.jpg";
import KhmerImg from "../../assets/img/Khmer.png";

const Product = () => {
  return (
  <div className="pt-8 px-4 sm:px-6 md:px-10  bg-pink-500 lg:px-20 w-full np mx-auto grid grid-cols-2 sm:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
  {/* Korea section */}
  <div className="flex flex-col items-center ">
    <img
      src={KoreaImg}
      alt="Korea Collection"
      className="w-full h-auto object-cover rounded-lg shadow-md"
    />
    <div className="mt-4 w-full">
      <Link
        to="/product/Korea"
        className=" w-full h-[45px] flex items-center justify-center border-2 border-white text-white font-semibold hover:bg-black hover:text-white transition-all duration-300 rounded-lg"
      >
        KoreaMoive
      </Link>
    </div>
  </div>

  {/* Korea section */}
  <div className="flex flex-col items-center">
    <img
      src={KhmerImg}
      alt="Khmer Collection"
      className="w-full h-auto object-cover rounded-lg shadow-md"
    />
    <div className="mt-4 w-full">
      <Link
        to="/product/Khmer"
        className=" w-full h-[45px] flex items-center justify-center border-2 border-white text-white font-semibold hover:bg-black hover:text-white transition-all duration-300 rounded-lg"
      >
        KhmerMovie
      </Link>
    </div>
  </div>
</div>
);
};

export default Product;
