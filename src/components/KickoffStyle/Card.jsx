import React from "react";
import { Link } from "react-router-dom";
import { products } from "../../../Data";

export const Card = ({ product }) => {
  return (
    <div className="w-full bg-pink-500 pt-5">
      

      {/*  */}
      <hr className="font-bold"/>
      <h1 className="text-white px-4 md:px-10 lg:px-20 py-5 font-bold text-xl lg:text-2xl">
        🎞️Popular movies🎞️
      </h1>
      <hr className="font-bold"/>
      <div className="  grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-5 p-4 ">
        {product.map((pro) => (
          <Link
            key={pro.id} 
            to={`/product/detail/${pro.id}`}
            className="w-full"
          >
            <div className="bg-slate-500 rounded-xl overflow-hidden hover:shadow-md transform hover:scale-105 transition duration-300 cursor-pointer flex flex-col py-1">

              {/* Image */}
              <div className="w-100%]  mx-auto h-[250px] md:h-[300px] lg:h-[500px] flex items-center justify-center pt-1 rounded-full ">
                <img
                  // src={pro.image}
                  src={pro.imageURL}
                  alt={pro.product_name}
                  className="object-contain w-full h-full bg-slate-500 rounded-md "/>
              </div> 
              

              {/* Info */}
              <div className=" w-[100%] lg:px-1 px-5">
                <div className="flex gap-1 text-[14px] lg:text-[18px] items-center">
                  <p className="line-through text-pink-400">${pro.discount}</p>
                  <p className="font-semibold text-pink-400">{pro.discountRate}%</p>
                  <p className="text-pink-400 font-semibold">${pro.price}</p>
                  
                </div>
                <p className=" mt-1 text-pink-400 text-[14px] md:text-[17px] lg:text-[20px] font-medium ">
                  {pro.product_name}
                </p><i class="bi bi-heart text-red-700"></i>
                <div>
                  <div><button className="bg-red-500 text-white px-2 py-1 rounded-lg mt-3 mb-7 " >Buy 🛒</button></div>
                  
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>    
      <hr className="font-bold"/>
    </div>
    
  );
};
