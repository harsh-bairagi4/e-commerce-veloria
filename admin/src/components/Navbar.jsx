import React from "react";

const Navbar = ({ setToken }) => {
  return (
    <header className="flex items-center justify-between px-8 py-4 border-b border-white/10">
      <div>
        <h1 className="text-xl font-semibold tracking-wide text-white">
          VELORIA
        </h1>
        <p className="text-xs tracking-widest text-gray-400 uppercase">
          Admin Panel
        </p>
      </div>

      <button
        onClick={() => setToken("")}
        className="px-6 py-2 rounded-full text-sm bg-white text-black hover:bg-gray-200 transition"
      >
        Logout
      </button>
    </header>
  );
};

export default Navbar;
