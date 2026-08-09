import React from "react";
import { Link } from "react-router-dom";

const ThankYou = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16">

      <div className="text-center max-w-lg">

        {/* Check Icon */}
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
          <span className="text-3xl text-green-600">
            ✓
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-medium mb-3">
          Thank You for Your Order!
        </h1>

        {/* Message */}
        <p className="text-gray-500 text-sm leading-6 mb-6">
          Your order has been placed successfully.
          We will process your order and get it delivered
          to you soon.
        </p>

        {/* Order Status */}
        <div className="border border-gray-200 p-5 mb-8 text-sm">

          <p className="font-medium mb-2">
            Order Confirmed
          </p>

          <p className="text-gray-500">
            You will receive your order within 5 - 7
            business days.
          </p>

        </div>

        {/* Continue Shopping */}
        <Link
          to="/collection"
          className="inline-block bg-black text-white px-8 py-3 text-sm hover:bg-gray-800 transition"
        >
          CONTINUE SHOPPING
        </Link>

      </div>

    </div>
  );
};

export default ThankYou;