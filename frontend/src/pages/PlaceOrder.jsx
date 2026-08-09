import React, { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const PlaceOrder = () => {

  const {
    products,
    cartItems,
    setCartItems,
    currency,
    token,
    backendUrl
  } = useContext(ShopContext);

  const [showPopup, setShowPopup] = useState(false);
  const [method, setMethod] = useState("cod"); // "cod" | "stripe"
  const [placing, setPlacing] = useState(false);

  const navigate = useNavigate();

  // Form Data
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    phone: "",
    additionalInfo: ""
  });


  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };


  // Calculate subtotal
  const subtotal = Object.keys(cartItems).reduce(
    (total, itemId) => {

      const product = products.find(
        item => item._id === itemId
      );

      if (!product) return total;

      return total + Object.keys(
        cartItems[itemId]
      ).reduce(
        (sum, size) =>
          sum +
          product.price *
          cartItems[itemId][size],
        0
      );

    },
    0
  );


  const shipping = subtotal >= 8000 ? 0 : 10;

  const total = subtotal + shipping;


  // ================= BUILD ORDER ITEMS =================

  const buildOrderItems = () => {

    let orderItems = [];

    for (const itemId in cartItems) {
      for (const size in cartItems[itemId]) {

        if (cartItems[itemId][size] > 0) {

          const itemInfo = products.find(
            (product) => product._id === itemId
          );

          if (itemInfo) {
            orderItems.push({
              ...itemInfo,
              size,
              quantity: cartItems[itemId][size],
            });
          }

        }

      }
    }

    return orderItems;

  };


  // ================= PLACE ORDER (backend call) =================

  const placeOrderHandler = async () => {
    console.log("Place Order Clicked");

    setPlacing(true);

    try {

      const orderData = {
        address: formData,
        items: buildOrderItems(),
        amount: total,
      };

      // ---------- CASH ON DELIVERY ----------

      if (method === "cod") {

        const response = await axios.post(
          backendUrl + "/api/order/place",
          orderData,
          { headers: { token } }
        );
        console.log("Stripe Response:", response.data);
        alert(JSON.stringify(response.data));

        if (response.data.success) {

          setCartItems({});
          setShowPopup(false);
          toast.success("Order Placed Successfully");
          navigate("/thank-you");

        } else {

          toast.error(response.data.message);

        }

      }

      // ---------- STRIPE ----------

      else if (method === "stripe") {

        const response = await axios.post(
          backendUrl + "/api/order/stripe",
          orderData,
          { headers: { token } }
        );

        if (response.data.success) {

          console.log("Stripe Response:", response.data);

          window.location.replace(response.data.session_url);

        } else {

          console.log("Stripe Error:", response.data);

          toast.error(response.data.message);

        }

      }

    } catch (error) {
      console.log(error);
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setPlacing(false);
    }

  };


  // ================= LOGIN SCREEN =================

  if (!token) {

    return (

      <div className="max-w-md mx-auto py-20 text-center">

        <h1 className="text-2xl font-medium mb-3">
          LOGIN TO CHECKOUT
        </h1>

        <p className="text-gray-500 text-sm mb-8">
          Please login before placing your order.
        </p>

        <Link
          to="/login"
          className="inline-block bg-black text-white px-8 py-3 text-sm tracking-widest hover:bg-gray-800"
        >
          GO TO LOGIN
        </Link>

      </div>

    );
  }


  // ================= CHECKOUT =================

  return (

    <div className="pt-10">

      <h1 className="text-2xl font-medium mb-10">
        CHECKOUT
      </h1>


      <form
        onSubmit={(e) => {
          e.preventDefault();
          setShowPopup(true);
        }}
      >

        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10">


          {/* ================= LEFT ================= */}

          <div>

            <h2 className="text-xl font-medium mb-6">
              DELIVERY INFORMATION
            </h2>


            <div className="space-y-4">


              {/* FIRST + LAST NAME */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>

                  <label className="block text-sm mb-2">
                    First Name
                    <span className="text-red-500 ml-1">*</span>
                  </label>

                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 px-4 py-3 text-sm outline-none"
                  />

                </div>


                <div>

                  <label className="block text-sm mb-2">
                    Last Name
                    <span className="text-red-500 ml-1">*</span>
                  </label>

                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 px-4 py-3 text-sm outline-none"
                  />

                </div>

              </div>


              {/* EMAIL */}

              <div>

                <label className="block text-sm mb-2">
                  Email Address
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none"
                />

              </div>


              {/* ADDRESS */}

              <div>

                <label className="block text-sm mb-2">
                  Street Address
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none"
                />

              </div>


              {/* CITY + POSTAL CODE */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>

                  <label className="block text-sm mb-2">
                    City
                    <span className="text-red-500 ml-1">*</span>
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 px-4 py-3 text-sm outline-none"
                  />

                </div>


                <div>

                  <label className="block text-sm mb-2">
                    Postal Code
                    <span className="text-red-500 ml-1">*</span>
                  </label>

                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 px-4 py-3 text-sm outline-none"
                  />

                </div>

              </div>


              {/* PHONE */}

              <div>

                <label className="block text-sm mb-2">
                  Phone Number
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none"
                />

              </div>


              {/* ADDITIONAL INFORMATION */}

              <div>

                <label className="block text-sm mb-2">
                  Additional Information
                </label>

                <textarea
                  name="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={handleChange}
                  placeholder="Additional information (optional)"
                  rows="4"
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none"
                />

              </div>

            </div>

          </div>


          {/* ================= RIGHT ================= */}

          <div>

            <div className="border border-gray-300">

              {/* HEADER */}

              <div className="flex justify-between px-5 py-5 border-b">

                <span className="text-sm font-medium">
                  ORDER SUMMARY ({Object.keys(cartItems).length})
                </span>

                <span className="text-sm">
                  {currency}{total}
                </span>

              </div>


              {/* PRODUCTS */}

              <div className="p-5">

                {Object.keys(cartItems).map(itemId => {

                  const product = products.find(
                    item => item._id === itemId
                  );

                  if (!product) return null;

                  return Object.keys(
                    cartItems[itemId]
                  ).map(size => {

                    const quantity =
                      cartItems[itemId][size];

                    return (

                      <div
                        key={`${itemId}-${size}`}
                        className="flex gap-4 pb-5 mb-5 border-b"
                      >

                        <img
                          src={product.image[0]}
                          alt={product.name}
                          className="w-24 h-28 object-cover"
                        />


                        <div className="text-sm">

                          <p className="font-medium">
                            {product.name}
                          </p>

                          <p className="mt-4">
                            {currency}{product.price}
                          </p>

                          <p className="text-gray-500 mt-2">
                            SIZE: {size}
                          </p>

                          <p className="text-gray-500">
                            QUANTITY: {quantity}
                          </p>

                        </div>

                      </div>

                    );

                  });

                })}


                {/* AMOUNT SUMMARY */}

                <h2 className="text-lg font-medium mb-6">
                  AMOUNT SUMMARY
                </h2>


                <div className="flex justify-between text-sm mb-5">

                  <span>
                    SUBTOTAL (INCLUSIVE OF TAX)
                  </span>

                  <span>
                    {currency}{subtotal}
                  </span>

                </div>


                <div className="flex justify-between text-sm mb-5">

                  <span>
                    SHIPPING
                  </span>

                  <span>
                    {currency}{shipping}
                  </span>

                </div>


                <div className="border-t pt-5 flex justify-between font-medium">

                  <span>
                    TOTAL (USD)
                  </span>

                  <span>
                    {currency}{total}
                  </span>

                </div>

              </div>

            </div>


            {/* ================= PAYMENT METHOD ================= */}

            <div className="mt-6 border border-gray-300">

              <div className="px-5 py-4 border-b">
                <span className="text-sm font-medium">
                  PAYMENT METHOD
                </span>
              </div>

              <div className="p-5 space-y-3">

                <label
                  className={`flex items-center gap-3 border px-4 py-3 cursor-pointer text-sm ${method === "stripe"
                    ? "border-black"
                    : "border-gray-300"
                    }`}
                >
                  <input
                    type="radio"
                    name="method"
                    value="stripe"
                    checked={method === "stripe"}
                    onChange={() => setMethod("stripe")}
                  />
                  Pay with Card (Stripe)
                </label>

                <label
                  className={`flex items-center gap-3 border px-4 py-3 cursor-pointer text-sm ${method === "cod"
                    ? "border-black"
                    : "border-gray-300"
                    }`}
                >
                  <input
                    type="radio"
                    name="method"
                    value="cod"
                    checked={method === "cod"}
                    onChange={() => setMethod("cod")}
                  />
                  Cash on Delivery
                </label>

              </div>

              {/* PLACE ORDER */}

              <div className="px-5 pb-5">

                <button
                  type="submit"
                  className="w-full bg-black text-white py-3 text-sm tracking-widest hover:bg-gray-800"
                >
                  PLACE ORDER
                </button>

                <p className="text-xs text-gray-500 leading-5 mt-5">
                  You may receive multiple packages for one order.
                  Discounted items are non-exchangeable and
                  non-returnable. Nationwide orders will be
                  delivered within 5 - 7 business days.
                </p>

              </div>

            </div>

          </div>

        </div>

      </form>


      {/* ================================================= */}
      {/* ORDER DETAILS POPUP (only shown for COD confirm step) */}
      {/* ================================================= */}

      {showPopup && (

        <div className="fixed inset-0 bg-black/50 z-[200] flex items-center justify-center px-4">

          <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 relative">


            {/* CLOSE */}

            <button
              type="button"
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-5 text-2xl text-gray-600 hover:text-black"
            >
              ×
            </button>


            <h2 className="text-xl font-medium mb-6">
              ORDER DETAILS
            </h2>


            {/* CUSTOMER INFORMATION */}

            <div className="border-b pb-5 mb-5">

              <h3 className="font-medium mb-3">
                CUSTOMER INFORMATION
              </h3>

              <p className="text-sm text-gray-600">
                Name: {formData.firstName} {formData.lastName}
              </p>

              <p className="text-sm text-gray-600 mt-1">
                Email: {formData.email}
              </p>

              <p className="text-sm text-gray-600 mt-1">
                Phone: {formData.phone}
              </p>

            </div>


            {/* DELIVERY INFORMATION */}

            <div className="border-b pb-5 mb-5">

              <h3 className="font-medium mb-3">
                DELIVERY INFORMATION
              </h3>

              <p className="text-sm text-gray-600">
                Address: {formData.address}
              </p>

              <p className="text-sm text-gray-600 mt-1">
                City: {formData.city}
              </p>

              <p className="text-sm text-gray-600 mt-1">
                Postal Code: {formData.postalCode}
              </p>

              {formData.additionalInfo && (

                <p className="text-sm text-gray-600 mt-2">
                  Additional Info: {formData.additionalInfo}
                </p>

              )}

            </div>


            {/* ORDER SUMMARY */}

            <div className="border-b pb-5 mb-5">

              <h3 className="font-medium mb-4">
                ORDER SUMMARY
              </h3>


              <div className="flex justify-between text-sm mb-2">

                <span>
                  Subtotal
                </span>

                <span>
                  {currency}{subtotal}
                </span>

              </div>


              <div className="flex justify-between text-sm mb-2">

                <span>
                  Shipping
                </span>

                <span>
                  {currency}{shipping}
                </span>

              </div>


              <div className="flex justify-between text-sm mb-2">

                <span>
                  Payment Method
                </span>

                <span>
                  {method === "cod" ? "Cash on Delivery" : "Card (Stripe)"}
                </span>

              </div>


              <div className="flex justify-between font-medium text-lg mt-4">

                <span>
                  Total
                </span>

                <span>
                  {currency}{total}
                </span>

              </div>

            </div>


            {/* CONFIRM ORDER */}

            <button
              type="button"
              disabled={placing}
              onClick={placeOrderHandler}
              className="w-full bg-black text-white py-3 text-sm tracking-widest hover:bg-gray-800 disabled:opacity-60"
            >
              {placing
                ? "PROCESSING..."
                : method === "cod"
                  ? "CONFIRM ORDER"
                  : "PROCEED TO PAYMENT"}
            </button>

          </div>

        </div>

      )}

    </div>
  );
};

export default PlaceOrder;