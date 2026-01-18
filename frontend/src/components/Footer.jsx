import React from "react";
import { assets } from "../assets/assets";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-20">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14">
          
          {/* Brand */}
          <div>
             <h1 className="-mt-0.5 mb-8 font-semibold text-white playfair text-2xl tracking-wide">
              VELORIA
            </h1>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Thoughtfully designed essentials crafted for modern lifestyles.
              Quality, comfort, and timeless style — without compromise.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-gray-500 mb-5">
              Navigate
            </p>
            <ul className="flex flex-col gap-3 text-sm text-gray-400">
               <NavLink to="/" className="hover:text-white transition cursor-pointer">Home</NavLink>
               <NavLink to="/collection" className="hover:text-white transition cursor-pointer">Shop</NavLink>
               <NavLink to="/about" className="hover:text-white transition cursor-pointer">About</NavLink>
               <NavLink to="/contact" className="hover:text-white transition cursor-pointer">Privacy Policy</NavLink>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-gray-500 mb-5">
              Contact
            </p>
            <ul className="flex flex-col gap-3 text-sm text-gray-400">
              <li>+1 (212) 456-7890</li>
              <li>veloria@yourbrand.com</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © 2026 YourBrand. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Crafted with care for modern commerce.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
