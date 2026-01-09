import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product_Khmer } from '../../../../Data';

const ShopKhmer = () => {
  const [hoverId, setHoverId] = useState(null);

  return (
    <div className="w-full h-full bg-slate-400 pt-5 md:pt-7">

      {/* Header */}
      <div className="w-[80%] mx-auto ">
        <h1 className="text-pink-500 text-xl md:text-2xl lg:px-14  lg:mt-12 mt-15">
          Khmer   ({Product_Khmer.length}Items)
        </h1>
      </div>

      {/* Product Card */}
      <div className="w-[80%] mx-auto grid lg:mt-5 grid-cols-2 bg-black/0 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-2">
        {Product_Khmer.map((product) => (
          <Link
            key={product.id}
            to={`/product/Khmer/detail/${product.id}`}
            className="group bg-slate-400 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200"
            onMouseEnter={() => setHoverId(product.id)}
            onMouseLeave={() => setHoverId(null)}
          >

            {/* Product Image */}
            <div className="w-full h-[250px] sm:h-[270px] md:h-[290px] lg:h-[450px] bg-gray-500 flex items-center justify-center overflow-hidden rounded-t-xl">
              <img
                src={
                  hoverId === product.id && product.imageURLChange
                    ? product.imageURLChange
                    : product.imageURL
                }
                alt={product.product_name}
                className="w-full h-full object-fit-contain group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Product Info */}
            <div className="p-3 sm:p-4">
              <h2 className="text-pink-700 text-sm sm:text-base font-medium mb-1 line-clamp-1">
                {product.product_name}
              </h2>
                <div className='flex gap-1 text-[14px] lg:text-[18px] items-center'>
                  <p className="text-pink-500 font-semibold text-base sm:text-lg">
                    <del>${product.price}</del></p>
                  <p className="text-pink-500 font-semibold text-base sm:text-lg">
                    {product.discountRate}$</p>
                      <p className="text-pink-500 font-semibold text-base sm:text-lg">
                    ${product.discount}</p>
                </div>
                
                <button className="bg-pink-500 text-white px-2 py-1 rounded-lg mt-3 mb-1 " >Buy 🛒</button>
            </div>

          </Link>
        ))}
      </div>
    </div>
  );
};

export default ShopKhmer;
