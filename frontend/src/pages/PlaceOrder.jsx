import React, { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import CartTotal from "../components/CartTotal";
import { assets } from "../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";

const PlaceOrder = () => {
  const [method, setMethod] = useState("cod");

  const {
    navigate,
    backendUrl,
    token,
    cartItems,
    setCartItems,
    getCartAmount,
    delivery_fee,
    products,
  } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const onChangeHandler = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      let orderItems = [];

      for (const productId in cartItems) {
        for (const size in cartItems[productId]) {
          if (cartItems[productId][size] > 0) {
            const itemInfo = structuredClone(
              products.find((p) => p._id === productId)
            );
            if (itemInfo) {
              itemInfo.size = size;
              itemInfo.quantity = cartItems[productId][size];
              orderItems.push(itemInfo);
            }
          }
        }
      }

      const orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee,
      };

      if (method === "cod") {
        const res = await axios.post(
          backendUrl + "/api/order/place",
          orderData,
          { headers: { token } }
        );
        if (res.data.success) {
          setCartItems({});
          navigate("/orders");
        } else toast.error(res.data.message);
      }

      if (method === "stripe") {
        const res = await axios.post(
          backendUrl + "/api/order/stripe",
          orderData,
          { headers: { token } }
        );
        if (res.data.success) {
          window.location.replace(res.data.session_url);
        } else toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <section className="bg-black min-h-screen pt-20">
      <form
        onSubmit={onSubmitHandler}
        className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-14"
      >
        {/* LEFT — DELIVERY INFO */}
        <div className="lg:col-span-2 space-y-10">
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-gray-500 mb-3">
              Checkout
            </p>
            <h1 className="text-3xl font-semibold text-white">
              Delivery <span className="text-gray-400">Information</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              ["firstName", "First name"],
              ["lastName", "Last name"],
              ["email", "Email address", "email"],
              ["street", "Street address"],
              ["city", "City"],
              ["state", "State"],
              ["zipcode", "Zip code", "number"],
              ["country", "Country"],
              ["phone", "Phone number", "number"],
            ].map(([name, placeholder, type = "text"]) => (
              <input
                key={name}
                required
                name={name}
                type={type}
                value={formData[name]}
                onChange={onChangeHandler}
                placeholder={placeholder}
                className="bg-transparent border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none focus:border-white/40 transition"
              />
            ))}
          </div>
        </div>

        {/* RIGHT — SUMMARY + PAYMENT */}
        <div className="space-y-10 mb-5">
          {/* Order Summary */}
          <div className="bg-[#0d0d0d] border border-white/10 rounded-2xl p-6">
            <CartTotal />
          </div>

          {/* Payment Method */}
          <div className="bg-[#0d0d0d] border border-white/10 rounded-2xl p-6 space-y-7">
            <h2 className="text-white font-medium text-lg">
              Payment Method
            </h2>

            <div className="flex flex-col gap-4">
              {[
                ["stripe", assets.stripe_logo],
                ["cod", null],
              ].map(([type, logo]) => (
                <div
                  key={type}
                  onClick={() => setMethod(type)}
                  className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition ${
                    method === type
                      ? "border-white"
                      : "border-white/20 hover:border-white/40"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full border ${
                      method === type ? "bg-white" : "border-white/40"
                    }`}
                  />
                  {logo ? (
                    <img src={logo} className="h-5" alt="" />
                  ) : (
                    <span className="text-sm text-gray-300">
                      Cash on Delivery
                    </span>
                  )}
                </div>
              ))}
            </div>

            <button
              type="submit"
              className="w-full bg-white text-black py-3 rounded-full text-sm font-medium hover:bg-gray-200 transition"
            >
              Place Order
            </button>
          </div>
        </div>
      </form>
    </section>
  );
};

export default PlaceOrder;
