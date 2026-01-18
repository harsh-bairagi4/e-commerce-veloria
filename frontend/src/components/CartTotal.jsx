import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

const CartTotal = () => {
  const { currency, delivery_fee, getCartAmount } =
    useContext(ShopContext);

  const subtotal = getCartAmount();
  const total = subtotal === 0 ? 0 : subtotal + delivery_fee;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <p className="text-xs tracking-[0.35em] uppercase text-gray-500 mb-2">
          Order Summary
        </p>
        <h2 className="text-xl font-medium text-white">
          Payment Details
        </h2>
      </div>

      {/* Breakdown */}
      <div className="space-y-4 text-sm text-gray-400">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>
            {currency}
            {subtotal}.00
          </span>
        </div>

        <div className="flex justify-between">
          <span>Shipping</span>
          <span>
            {currency}
            {delivery_fee}.00
          </span>
        </div>

        <div className="border-t border-white/10 pt-4 flex justify-between text-white font-medium">
          <span>Total</span>
          <span>
            {currency}
            {total}.00
          </span>
        </div>
      </div>

      {/* Note */}
      <p className="text-[11px] text-gray-500 leading-relaxed">
        Taxes and discounts are calculated at checkout where applicable.
      </p>
    </div>
  );
};

export default CartTotal;
