import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";
import { motion } from "framer-motion";

const LatestCollection = () => {
  const { products,hasAnimated} = useContext(ShopContext);
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    setFeaturedProducts(products.slice(0, 8));
  }, [products]);

  return (
    <section className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header (Left Aligned, Not Centered) */}
        <motion.div
          initial={!hasAnimated ?{ opacity: 0, y: 40 }: false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
           className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <p className="text-xs tracking-[0.3em] uppercase text-gray-500 mb-3">
              Handpicked For You
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-white">
              Curated <span className="text-gray-400">Essentials</span>
            </h2>
         

          <p className="text-sm text-gray-400 max-w-md">
            A refined selection of our most loved pieces — chosen for their
            quality, design, and everyday versatility.
          </p>
        </motion.div>

        {/* Product Grid */}
         <motion.div
          initial={hasAnimated ? false :"hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08,
              },
            },
          }} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {featuredProducts.map((item) => (
             <motion.div
              key={item._id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: "easeOut" },
                },
              }}
            >
            <ProductItem
              key={item._id}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default LatestCollection;
