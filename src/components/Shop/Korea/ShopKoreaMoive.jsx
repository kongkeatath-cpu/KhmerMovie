import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product_Korea } from '../../../../Data';

const ShopKoreaMovie = () => {
  const [hoverId, setHoverId] = useState(null);

  return (
    <div className="w-full min-h-screen bg-slate-400 pt-10 pb-16">

      {/* Header */}
      <div className="w-[90%] mx-auto mb-6">
        <h1 className="text-pink-500 text-xl sm:text-2xl font-semibold mt-10">
          Korea ({Product_Korea.length} Items)
        </h1>
      </div>

      {/* Product Grid */}
      <div className="w-[90%] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">

        {Product_Korea.map((product) => (
          <Link
            key={product.id}
            to={`/product/Korea/detail/${product.id}`}
            className="bg-slate-400 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200"
            onMouseEnter={() => setHoverId(product.id)}
            onMouseLeave={() => setHoverId(null)}
          >

            {/* Image */}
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

            {/* Info */}
            <div className="p-3 sm:p-4">
              <h2 className="text-pink-500 text-sm sm:text-base font-medium mb-1 line-clamp-1">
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

export default ShopKoreaMovie;
