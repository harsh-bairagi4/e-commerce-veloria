import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const Sidebar = () => {
  const base =
    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition whitespace-nowrap";
  const active = "bg-white/10 text-white";
  const inactive = "text-gray-400 hover:bg-white/5";

  return (
    <>
      <aside className="hidden md:block w-64 min-h-[calc(100vh-64px)] border-r border-white/10 px-4 py-6">
        <nav className="flex flex-col gap-2">
          <NavLink
            to="/add"
            className={({ isActive }) =>
              `${base} ${isActive ? active : inactive}`
            }
          >
            <img src={assets.add_icon} className="w-4" />
            Add Products
          </NavLink>

          <NavLink
            to="/list"
            className={({ isActive }) =>
              `${base} ${isActive ? active : inactive}`
            }
          >
            <img src={assets.order_icon} className="w-4" />
            Product List
          </NavLink>

          <NavLink
            to="/orders"
            className={({ isActive }) =>
              `${base} ${isActive ? active : inactive}`
            }
          >
            <img src={assets.order_icon} className="w-4" />
            Orders
          </NavLink>
        </nav>
      </aside>

      {/* MOBILE TOP NAV */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0d0d0d] border-t border-white/10 px-3 py-2">
        <div className="flex justify-around">
          <NavLink
            to="/add"
            className={({ isActive }) =>
              `flex flex-col items-center text-xs ${
                isActive ? "text-white" : "text-gray-400"
              }`
            }
          >
            <img src={assets.add_icon} className="w-5 mb-1" />
            Add
          </NavLink>

          <NavLink
            to="/list"
            className={({ isActive }) =>
              `flex flex-col items-center text-xs ${
                isActive ? "text-white" : "text-gray-400"
              }`
            }
          >
            <img src={assets.order_icon} className="w-5 mb-1" />
            Products
          </NavLink>

          <NavLink
            to="/orders"
            className={({ isActive }) =>
              `flex flex-col items-center text-xs ${
                isActive ? "text-white" : "text-gray-400"
              }`
            }
          >
            <img src={assets.order_icon} className="w-5 mb-1" />
            Orders
          </NavLink>
        </div>
      </nav>
    </>
  );
};

export default Sidebar;
