import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Hero = () => {
  const navigate = useNavigate();
  const {hasAnimated, handleComplete} = useContext(ShopContext);
  return (
    <section className="relative bg-gradient-to-br from-black via-[#0f0f0f] to-[#1a1a1a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-28 grid grid-cols-1 lg:grid-cols-2 items-center gap-14">

        
        <motion.div
          initial={!hasAnimated ? { opacity: 0, x: -60 }: false}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 1.8,
            ease: "easeOut",
            delay: 0.2,
          }}
          onAnimationComplete={handleComplete}
          className="relative order-2 lg:order-1"
        >
          <div className="absolute -inset-6 bg-gradient-to-tr from-white/10 to-transparent blur-3xl rounded-full"></div>
          <img
            src={assets.mainpic}
            alt="Premium fashion"
            className="relative w-full max-h-[540px] object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.7)]"
          />
        </motion.div>

        {/* Text Content (Bottom → Up) */}
        <motion.div
          initial={!hasAnimated ? { opacity: 0, y: 50 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.8,
            ease: "easeOut",
            delay: 0.2,
          }}
          className="text-white space-y-7 order-1 lg:order-2"
        >
          <span className="inline-block text-[11px] tracking-[0.3em] uppercase text-gray-400 border border-gray-700 px-5 py-1 rounded-full">
            Curated Collection
          </span>

          <h1 className="text-4xl md:text-5xl xl:text-6xl font-semibold leading-tight">
            Designed for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500">
              Modern Living
            </span>
          </h1>

          <p className="text-gray-400 max-w-md leading-relaxed">
            Premium essentials crafted with precision and purpose.
            Elevated style for everyday confidence.
          </p>

          <div className="flex items-center gap-5 pt-4">
            <button onClick={() => navigate('/collection')} className="px-9 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition">
              Shop Now
            </button>

            <button className="px-6 py-3 border border-gray-600 text-gray-300 rounded-full hover:border-gray-400 hover:text-white transition">
              View Lookbook
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
