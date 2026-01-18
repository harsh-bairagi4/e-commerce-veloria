import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { NavLink, Link, useLocation } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const {
    setShowSearch,
    getCartCount,
    navigate,
    token,
    setToken,
    setCartItems,
  } = useContext(ShopContext);

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
    navigate("/login");
  };

  const handleSearch = () => {
    if (location.pathname.includes("collection")) {
      setShowSearch(true);
    }
  };

  return (
    <>
      {/* Desktop Navbar */}
     <header className="relative z-[100] bg-gradient-to-br from-black via-[#0f0f0f] to-[#1a1a1a] backdrop-blur-lg border-b">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}

          <Link to="/" className="flex items-center gap-2">
            <h1 className="playfair text-2xl tracking-wide text-white">
              VELORIA
            </h1>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-10 text-sm tracking-wide">
            {["/", "/collection", "/about", "/contact"].map((path, index) => {
              const labels = ["Home", "Shop", "About", "Contact"];
              return (
                <NavLink
                  key={path}
                  to={path}
                  className={({ isActive }) =>
                    `uppercase transition ${
                      isActive ? "text-white" : "text-gray-400 hover:text-white"
                    }`
                  }
                >
                  {labels[index]}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
            <button onClick={handleSearch}>
              <img
                src={assets.search_icon}
                alt="Search"
                className="w-5 invert opacity-70 hover:opacity-100 transition"
              />
            </button>

            {/* Profile */}
            <div className="relative group">
              <img
                src={assets.profile_icon}
                alt="Profile"
                className="w-5 z-20 invert opacity-70 hover:opacity-100 cursor-pointer transition"
                onClick={() => (!token ? navigate("/login") : null)}
              />

              {token && (
                <div className="absolute z-20 right-0 mt-0 hidden group-hover:block bg-[#111] border border-white/10 rounded-xl w-40 overflow-hidden shadow-xl">
                  
                  <p
                    onClick={() => navigate("/orders")}
                    className="px-4 py-3 text-sm text-gray-300 hover:bg-white/5 cursor-pointer"
                  >
                    Orders
                  </p>
                  <p
                    onClick={logout}
                    className="px-4 py-3 text-sm text-red-400 hover:bg-white/5 cursor-pointer"
                  >
                    Logout
                  </p>
                </div>
              )}
            </div>

            {/* Cart */}
            <Link to="/cart" className="relative">
              <img
                src={assets.cart_icon}
                alt="Cart"
                className="w-5 invert opacity-70 hover:opacity-100 transition"
              />
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-black text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-semibold">
                  {getCartCount()}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button onClick={() => setMenuOpen(true)} className="md:hidden">

              <img src={assets.menu_icon} alt="Menu" className="w-6 invert" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-black/90 backdrop-blur-xl transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-6 text-white">
          <button
            onClick={() => setMenuOpen(false)}
            className="self-end mt-14 mb-10 text-gray-400 hover:text-white"
          >
            ✕
          </button>

          <nav className="flex -mt-16 flex-col gap-6 text-lg uppercase tracking-wide">
            <NavLink onClick={() => setMenuOpen(false)} to="/">
              Home
            </NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/collection">
              Shop
            </NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/about">
              About
            </NavLink>
            <NavLink onClick={() => setMenuOpen(false)} to="/contact">
              Contact
            </NavLink>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Navbar;
