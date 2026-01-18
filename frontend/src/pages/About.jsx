import React from "react";
import { assets } from "../assets/assets";
import NewsLetterBox from "../components/NewsLetterBox";

const About = () => {
  return (
    <section className="bg-black min-h-screen">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-16 border-b border-white/10">
        <p className="text-xs tracking-[0.35em] uppercase text-gray-500 mb-4">
          About Us
        </p>
        <h1 className="text-3xl md:text-4xl font-semibold text-white">
          Crafted With Purpose, <br />
          <span className="text-gray-400">Designed for Everyday Life</span>
        </h1>
      </div>

      {/* Story Section */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Image */}
        <div className="relative order-2 lg:order-1">
          <div className="absolute -inset-6 bg-gradient-to-tr from-white/10 to-transparent blur-3xl rounded-full"></div>
          <img
            src={assets.aboutus}
            alt="About us"
            className="relative w-full max-w-[520px] rounded-2xl shadow-2xl"
          />
        </div>

        {/* Content */}
        <div className="space-y-6 order-1 lg:order-2 text-gray-400 text-sm leading-relaxed">
          <p>
            We believe modern fashion should be effortless, expressive, and
            thoughtfully made. Every piece we offer is selected with attention
            to detail, comfort, and long-term wearability.
          </p>
          <p>
            Our collections are shaped by a desire to simplify everyday style —
            creating essentials that feel refined without being complicated.
          </p>

          <div className="pt-6">
            <h3 className="text-white text-xl font-medium mb-3">
              Our Mission
            </h3>
            <p>
              To build a brand that values quality over quantity, empowers
              confident self-expression, and delivers products that stand the
              test of time.
            </p>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <p className="text-xs tracking-[0.35em] uppercase text-gray-500 mb-6">
          Why Choose Us
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          <div className="border border-white/10 rounded-2xl p-8 bg-[#0d0d0d]">
            <h4 className="text-white font-medium mb-3">
              Quality First
            </h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              Each product is carefully reviewed to meet our standards for
              craftsmanship, durability, and design.
            </p>
          </div>

          <div className="border border-white/10 rounded-2xl p-8 bg-[#0d0d0d]">
            <h4 className="text-white font-medium mb-3">
              Seamless Experience
            </h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              From browsing to checkout, we focus on making your shopping
              journey smooth, intuitive, and enjoyable.
            </p>
          </div>

          <div className="border border-white/10 rounded-2xl p-8 bg-[#0d0d0d]">
            <h4 className="text-white font-medium mb-3">
              Customer Commitment
            </h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              Our support team is always here to help — because trust and
              transparency matter.
            </p>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <NewsLetterBox />
    </section>
  );
};

export default About;
