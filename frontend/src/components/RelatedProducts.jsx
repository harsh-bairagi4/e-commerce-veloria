import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";

const RelatedProducts = ({ category, subCategory }) => {
  const { products } = useContext(ShopContext);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      const filtered = products
        .filter(
          (item) =>
            item.category === category &&
            item.subCategory === subCategory
        )
        .slice(0, 4);

      setRelated(filtered);
    }
  }, [products, category, subCategory]);

  if (related.length === 0) return null;

  return (
    <section className="mt-32">
      
      {/* Section Header */}
      <div className="mb-14 text-center">
        <p className="text-xs tracking-[0.35em] uppercase text-gray-500 mb-4">
          Recommended
        </p>
        <h2 className="text-2xl md:text-3xl font-medium text-white">
          You May Also Like
        </h2>
        <p className="mt-4 text-sm text-gray-400 max-w-xl mx-auto">
          Carefully selected pieces that complement your choice.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {related.map((item) => (
          <ProductItem
            key={item._id}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </section>
  );
};

export default RelatedProducts;
