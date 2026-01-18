import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";
import { motion } from "framer-motion";

const BestSeller = () => {
  const { products } = useContext(ShopContext);
  const [topPicks, setTopPicks] = useState([]);
  const {hasAnimated} = useContext(ShopContext);

  useEffect(() => {
    const filtered = products.filter((item) => item.bestseller);
    setTopPicks(filtered.slice(0, 6));
  }, [products]);

  return (
    <section className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-14 items-start">

          {/* Editorial Text (Bottom → Up) */}
          <motion.div
            initial={!hasAnimated ? { opacity: 0, y: 40 }: false}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-28"
          >
            <p className="text-xs tracking-[0.35em] uppercase text-gray-500 mb-4">
              Most Loved
            </p>

            <h2 className="text-3xl md:text-4xl font-semibold text-white leading-tight mb-6">
              Customer <br />
              <span className="text-gray-400">Favorites</span>
            </h2>

            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              These pieces are consistently chosen by our customers for their
              quality, fit, and timeless appeal.
            </p>
          </motion.div>

          {/* Products Grid (Fade + Rise, Staggered) */}
          <motion.div
            className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-6"
            initial={hasAnimated ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.08,
                },
              },
            }}
          >
            {topPicks.map((item) => (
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
                  id={item._id}
                  image={item.image}
                  name={item.name}
                  price={item.price}
                />
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default BestSeller;
