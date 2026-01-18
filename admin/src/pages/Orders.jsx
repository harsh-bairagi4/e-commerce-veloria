import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    if (!token) return null;

    try {
      const response = await axios.post(
        backendUrl + "/api/order/list",
        {},
        { headers: { token } }
      );

      if (response.data.success) {
        setOrders(response.data.orders.reverse());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/order/status",
        { orderId, status: event.target.value },
        { headers: { token } }
      );
      if (response.data.success) {
        await fetchAllOrders();
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  return (
    <div className="space-y-6">
      
  
      <div>
        <h2 className="text-xl font-semibold text-white">Orders</h2>
        <p className="text-sm text-gray-400 mt-1">
          Manage customer orders and delivery status
        </p>
      </div>

   
      <div className="space-y-4">
        {orders.map((order, index) => (
          <div
            key={index}
            className="bg-[#0d0d0d] border border-white/10 rounded-2xl p-6 grid grid-cols-1 lg:grid-cols-[40px_2.5fr_1.5fr_1fr_1fr] gap-6 text-sm text-gray-300"
          >
       
            <div className="flex items-start">
              {order.items.length > 0 && (
                <img
                  src={assets.parcel_icon}
                  alt="Order"
                  className="w-8 opacity-80"
                />
              )}
            </div>

    
            <div className="space-y-2">
              <div className="text-sm">
                {order.items.map((item, i) => (
                  <p key={i}>
                    {item.name} × {item.quantity}{" "}
                    <span className="text-gray-400">({item.size})</span>
                  </p>
                ))}
              </div>

              <p className="mt-3 font-medium text-white">
                {order.address.firstName} {order.address.lastName}
              </p>

              <div className="text-gray-400 text-xs leading-relaxed">
                <p>{order.address.street}</p>
                <p>
                  {order.address.city}, {order.address.state},{" "}
                  {order.address.country} - {order.address.zipcode}
                </p>
                <p>{order.address.phone}</p>
              </div>
            </div>

         
            <div className="space-y-1 text-xs sm:text-sm">
              <p>
                Items:{" "}
                <span className="text-white">{order.items.length}</span>
              </p>
              <p>
                Method:{" "}
                <span className="text-gray-400">
                  {order.paymentMethod}
                </span>
              </p>
              <p>
                Payment:{" "}
                <span
                  className={`${
                    order.payment ? "text-green-400" : "text-yellow-400"
                  }`}
                >
                  {order.payment ? "Done" : "Pending"}
                </span>
              </p>
              <p className="text-gray-500">
                {new Date(order.date).toLocaleDateString()}
              </p>
            </div>

       
            <div className="flex items-center font-medium text-white">
              {currency}
              {order.amount}
            </div>

            <div className="flex items-center">
              <select
                value={order.status}
                onChange={(e) => statusHandler(e, order._id)}
                className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none hover:border-white/30 transition"
              >
                <option value="Order Placed">Order Placed</option>
                <option value="Packing">Packing</option>
                <option value="Shipped">Shipped</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
