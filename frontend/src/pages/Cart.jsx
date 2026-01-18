import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, navigate } =
    useContext(ShopContext);

  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      const tempData = [];
      for (const productId in cartItems) {
        for (const size in cartItems[productId]) {
          if (cartItems[productId][size] > 0) {
            tempData.push({
              _id: productId,
              size,
              quantity: cartItems[productId][size],
            });
          }
        }
      }
      setCartData(tempData);
    }
  }, [cartItems, products]);

  return (
    <section className="bg-black min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-14">
          <p className="text-xs tracking-[0.35em] uppercase text-gray-500 mb-3">
            Shopping Cart
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold text-white">
            Your <span className="text-gray-400">Selections</span>
          </h1>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">
          
          {/* Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartData.length === 0 && (
              <p className="text-gray-400 text-sm">
                Your cart is currently empty.
              </p>
            )}

            {cartData.map((item, index) => {
              const productData = products.find(
                (product) => product._id === item._id
              );

              return (
                <div
                  key={index}
                  className="
                    bg-[#0d0d0d] border border-white/10 rounded-2xl p-5
                    flex flex-col gap-5
                    sm:flex-row sm:items-center sm:gap-6
                  "
                >
                  {/* Top (Image + Info) */}
                  <div className="flex gap-4 items-start sm:items-center flex-1">
                    <img
                      src={productData.image[0]}
                      alt={productData.name}
                      className="w-20 h-24 object-cover rounded-xl"
                    />

                    <div className="flex-1">
                      <p className="text-white font-medium">
                        {productData.name}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-400">
                        <span>
                          {currency}
                          {productData.price}
                        </span>
                        <span className="px-3 py-1 border border-white/20 rounded-full text-xs">
                          Size: {item.size}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom (Actions) */}
                  <div className="
                    flex items-center justify-between
                    sm:justify-end sm:gap-6
                  ">
                    {/* Quantity */}
                    <div className="flex items-center border border-white/20 rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={() =>
                          item.quantity > 1 &&
                          updateQuantity(
                            item._id,
                            item.size,
                            item.quantity - 1
                          )
                        }
                        className="px-3 py-1 text-white text-sm hover:bg-white/10"
                      >
                        −
                      </button>

                      <span className="w-8 text-center text-xs text-white">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item._id,
                            item.size,
                            item.quantity + 1
                          )
                        }
                        className="px-3 py-1 text-white text-sm hover:bg-white/10"
                      >
                        +
                      </button>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() =>
                        updateQuantity(item._id, item.size, 0)
                      }
                      className="ml-4 sm:ml-0"
                    >
                      <img
                        src={assets.bin_icon}
                        alt="Remove"
                        className="w-5 opacity-70 hover:opacity-100 transition"
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div className="bg-[#0d0d0d] border border-white/10 rounded-2xl p-6 h-fit">
            <CartTotal />
            <button
              onClick={() => navigate("/place-order")}
              className="w-full mt-8 bg-white text-black py-3 rounded-full text-sm font-medium hover:bg-gray-200 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;
