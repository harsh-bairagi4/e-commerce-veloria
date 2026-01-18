import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";
import { ShopContext } from "../context/ShopContext";

const OurPolicy = () => {
  const {hasAnimated} = useContext(ShopContext);
  return (
    <section className="bg-black py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header (Bottom → Up) */}
        <motion.div
          initial={!hasAnimated ? { opacity: 0, y: 40 }: false}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mb-16 max-w-xl"
        >
          <p className="text-xs tracking-[0.35em] uppercase text-gray-500 mb-4">
            Our Promise
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-white leading-tight">
            Designed Around <br />
            <span className="text-gray-400">Your Experience</span>
          </h2>
        </motion.div>

        {/* Policy Cards (Fade + Rise, Staggered) */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
          initial={!hasAnimated ? "hidden" : false}
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
        >
          
          {/* Card 1 */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: "easeOut" },
              },
            }}
            className="group border border-white/10 rounded-2xl p-8 bg-[#0d0d0d] hover:border-white/20 transition"
          >
            <img
              src={assets.exchange_icon}
              alt="Easy Exchange"
              className="w-10 mb-6 opacity-80"
            />
            <h3 className="text-white font-medium mb-3">
              Effortless Exchanges
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Changed your mind? Our smooth exchange process makes it easy and
              stress-free.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: "easeOut" },
              },
            }}
            className="group border border-white/10 rounded-2xl p-8 bg-[#0d0d0d] hover:border-white/20 transition"
          >
            <img
              src={assets.quality_icon}
              alt="Returns"
              className="w-10 mb-6 opacity-80"
            />
            <h3 className="text-white font-medium mb-3">
              7-Day Easy Returns
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Shop with confidence knowing you have seven days to return,
              no questions asked.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: "easeOut" },
              },
            }}
            className="group border border-white/10 rounded-2xl p-8 bg-[#0d0d0d] hover:border-white/20 transition"
          >
            <img
              src={assets.support_img}
              alt="Support"
              className="w-10 mb-6 opacity-80"
            />
            <h3 className="text-white font-medium mb-3">
              Dedicated Support
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Our support team is available around the clock to assist you at
              every step.
            </p>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default OurPolicy;
