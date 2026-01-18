import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import { useLocation } from "react-router-dom";

const SearchBar = () => {
  const location = useLocation();
  const { search, setSearch, showSearch, setShowSearch } =
    useContext(ShopContext);

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(location.pathname.includes("collection"));
  }, [location]);

  if (!showSearch || !visible) return null;

  return (
    <div className="top-[44px] z-40 bg-black border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
        
        {/* Icon */}
        <img
          src={assets.search_icon}
          alt="Search"
          className="w-4 opacity-70 invert"
        />

        {/* Input */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder="Search products..."
          className="flex-1 bg-transparent outline-none text-sm text-white placeholder-gray-500"
          autoFocus
        />

        {/* Close */}
        <button onClick={() => setShowSearch(false)}>
          <img
            src={assets.cross_icon}
            alt="Close"
            className="w-3 opacity-70 hover:opacity-100 transition invert"
          />
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
