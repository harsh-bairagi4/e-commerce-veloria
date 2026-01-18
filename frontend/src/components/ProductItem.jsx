import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext);

  return (
    <Link className=" mb-3 cursor-pointer" to={`/product/${id}`}>
      
        {/* Image Container */}
        <div className="overflow-hidden h-64 flex items-center justify-center bg-black">
          <img
            className="w-full h-full object-contain hover:scale-110 transition ease-in-out"
            src={image[0]}
            alt=""
          />
        </div>
        <div className="text-center md:mt-3 sm:mt-2">
          <p className="pt-3 pb-1 text-sm text-white">{name}</p>
          <p className="text-sm font-medium text-white">
            {currency}
            {price}
          </p>
        </div>
  
    </Link>
  );
};

export default ProductItem;
