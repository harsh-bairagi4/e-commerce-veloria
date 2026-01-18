import React, { useContext } from "react";
import { motion } from "framer-motion";
import { ShopContext } from "../context/ShopContext";

const NewsLetterBox = () => {
  const {hasAnimated} = useContext(ShopContext);
  const onSubmitHandler = (event) => {
    event.preventDefault();
  };

  return (
    <section className="bg-gradient-to-b from-black to-[#0a0a0a] py-28 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Left Content (Bottom → Up) */}
          <motion.div
            initial={!hasAnimated? { opacity: 0, y: 40 }: false}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <p className="text-xs tracking-[0.35em] uppercase text-gray-500 mb-4">
              Private Access
            </p>

            <h2 className="text-3xl md:text-4xl font-semibold text-white leading-tight mb-6">
              Join Our <br />
              <span className="text-gray-400">Members Circle</span>
            </h2>

            <p className="text-sm text-gray-400 max-w-md leading-relaxed">
              Be the first to discover new collections, limited releases,
              and exclusive offers — reserved only for our members.
            </p>
          </motion.div>

          {/* Form (Fade + Rise, Slight Delay) */}
          <motion.form
            onSubmit={onSubmitHandler}
            initial={!hasAnimated? { opacity: 0, y: 30 }: false}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true }}
            className="w-full max-w-md bg-[#0d0d0d] border border-white/10 rounded-2xl p-6 flex flex-col gap-4"
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="bg-transparent border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none focus:border-white/30 transition"
            />

            <button
              type="submit"
              className="bg-white text-black py-3 rounded-xl text-sm font-medium hover:bg-gray-200 transition"
            >
              Request Invitation
            </button>

            <p className="text-[11px] text-gray-500 leading-relaxed">
              No spam. Only thoughtfully curated updates and early access.
            </p>
          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default NewsLetterBox;
