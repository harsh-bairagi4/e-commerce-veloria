import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";

const Orders = () => {
  const { backendUrl, token, currency } = useContext(ShopContext);
  const [orderData, setOrderData] = useState([]);

  const loadOrderData = async () => {
    try {
      if (!token) return;

      const response = await axios.post(
        backendUrl + "/api/order/userorders",
        {},
        { headers: { token } }
      );

      if (response.data.success) {
        let allOrders = [];

        response.data.orders.forEach((order) => {
          order.items.forEach((item) => {
            allOrders.push({
              ...item,
              status: order.status,
              payment: order.payment,
              paymentMethod: order.paymentMethod,
              date: order.date,
            });
          });
        });

        setOrderData(allOrders.reverse());
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadOrderData();
  }, [token]);

  return (
    <section className="bg-black min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-14">
          <p className="text-xs tracking-[0.35em] uppercase text-gray-500 mb-3">
            Account
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold text-white">
            Order <span className="text-gray-400">History</span>
          </h1>
        </div>

        {/* Orders */}
        <div className="space-y-6">
          {orderData.length === 0 && (
            <p className="text-sm text-gray-400">
              You haven’t placed any orders yet.
            </p>
          )}

          {orderData.map((item, index) => (
            <div
              key={index}
              className="flex flex-col lg:flex-row gap-6 lg:items-center justify-between bg-[#0d0d0d] border border-white/10 rounded-2xl p-6"
            >
              {/* Product Info */}
              <div className="flex gap-6">
                <img
                  src={item.image[0]}
                  alt={item.name}
                  className="w-20 h-24 object-cover rounded-xl"
                />

                <div className="space-y-2">
                  <p className="text-white font-medium">{item.name}</p>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <span>
                      {currency}
                      {item.price}
                    </span>
                    <span>Qty: {item.quantity}</span>
                    <span>Size: {item.size}</span>
                  </div>

                  <p className="text-xs text-gray-500">
                    Ordered on {new Date(item.date).toDateString()}
                  </p>

                  <p className="text-xs text-gray-500">
                    Payment: {item.paymentMethod}
                  </p>
                </div>
              </div>

              {/* Status + Action */}
              <div className="flex items-center justify-between lg:justify-end gap-6">
                <div className="flex items-center gap-2 text-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                  <span className="text-gray-300">{item.status}</span>
                </div>

                <button
                  onClick={loadOrderData}
                  className="border border-white/20 px-5 py-2 rounded-full text-xs text-gray-300 hover:border-white/40 hover:text-white transition"
                >
                  Refresh Status
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Orders;
