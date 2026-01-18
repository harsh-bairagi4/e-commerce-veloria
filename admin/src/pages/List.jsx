import React, { useEffect, useState } from "react";
import { backendUrl, currency } from "../App";
import axios from "axios";
import { toast } from "react-toastify";

const List = ({ token }) => {
  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/product/list");
      if (response.data.success) {
        setList(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const removeProduct = async (id) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/product/remove",
        { id },
        { headers: { token } }
      );
      if (response.data.success) {
        toast.success(response.data.message);
        fetchList();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="space-y-4">
      
      <h2 className="text-lg font-semibold text-white">All Products</h2>

      
      <div className="hidden md:block bg-[#0d0d0d] border border-white/10 rounded-xl overflow-hidden">
        <div className="grid grid-cols-5 text-xs uppercase tracking-widest text-gray-400 px-4 py-3 border-b border-white/10">
          <p>Image</p>
          <p>Name</p>
          <p>Category</p>
          <p>Price</p>
          <p className="text-right">Action</p>
        </div>

        {list.map((item) => (
          <div
            key={item._id}
            className="grid grid-cols-5 items-center px-4 py-3 border-b border-white/5 text-sm text-gray-300"
          >
            <img
              src={item.image[0]}
              alt={item.name}
              className="w-12 h-14 object-cover rounded-md"
            />
            <p className="truncate">{item.name}</p>
            <p>{item.category}</p>
            <p>
              {currency}
              {item.price}
            </p>
            <button
              onClick={() => removeProduct(item._id)}
              className="text-right text-red-400 hover:text-red-300 transition"
            >
              Remove
            </button>
          </div>
        ))}
      </div>


      <div className="md:hidden space-y-3">
        {list.map((item) => (
          <div
            key={item._id}
            className="bg-[#0d0d0d] border border-white/10 rounded-xl p-4 flex gap-4 text-gray-300"
          >
            <img
              src={item.image[0]}
              alt={item.name}
              className="w-16 h-20 object-cover rounded-lg"
            />

            <div className="flex-1 space-y-1">
              <p className="font-medium text-white leading-tight">
                {item.name}
              </p>
              <p className="text-xs text-gray-400">{item.category}</p>
              <p className="text-sm">
                {currency}
                {item.price}
              </p>

              <button
                onClick={() => removeProduct(item._id)}
                className="mt-2 text-xs text-red-400 hover:text-red-300 transition"
              >
                Remove Product
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default List;
