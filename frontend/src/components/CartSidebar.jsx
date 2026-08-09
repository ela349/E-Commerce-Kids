import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const CartSidebar = ({ cartOpen, setCartOpen }) => {

    const {
        products,
        cartItems,
        currency,
        addToCart,
        removeFromCart
    } = useContext(ShopContext);


    // Calculate subtotal
    const cartTotal = Object.keys(cartItems).reduce(
        (total, itemId) => {

            const product = products.find(
                (item) => item._id === itemId
            );

            if (!product) return total;

            const itemTotal = Object.keys(
                cartItems[itemId]
            ).reduce(
                (sum, size) =>
                    sum +
                    product.price *
                    cartItems[itemId][size],
                0
            );

            return total + itemTotal;

        },
        0
    );


    return (
        <>
            {/* Background overlay */}

            {cartOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-[100]"
                    onClick={() => setCartOpen(false)}
                />
            )}


            {/* Sidebar */}

            <div
                className={`fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white z-[110] flex flex-col transform transition-transform duration-300 ${cartOpen
                    ? "translate-x-0"
                    : "translate-x-full"
                    }`}
            >

                {/* Header */}

                <div className="flex items-center justify-between px-6 py-5 border-b">

                    <h2 className="text-lg font-medium">
                        SHOPPING BAG
                    </h2>

                    <button
                        onClick={() => setCartOpen(false)}
                        className="text-2xl font-light"
                    >
                        ×
                    </button>

                </div>


                {/* Free Shipping */}

                <div className="text-center py-4 border-b">

                    {cartTotal >= 8000 ? (
                        <>
                            <p className="text-green-600 text-sm">
                                CONGRATS 🎉!
                            </p>

                            <p className="text-green-600 text-sm mt-1">
                                YOU HAVE EARNED FREE SHIPPING
                            </p>
                        </>
                    ) : (
                        <p className="text-gray-500 text-sm">
                            Shop for {currency}{8000 - cartTotal} more to get free shipping.
                        </p>
                    )}

                </div>


                {/* Cart Items */}

                <div className="flex-1 px-5 py-5 overflow-y-auto pb-10">

                    {Object.keys(cartItems).length === 0 ? (

                        <p className="text-center text-gray-500 mt-10">
                            Your shopping bag is empty.
                        </p>

                    ) : (

                        Object.keys(cartItems).map((itemId) => {

                            const product = products.find(
                                (item) => item._id === itemId
                            );

                            if (!product) return null;


                            return Object.keys(
                                cartItems[itemId]
                            ).map((size) => {

                                const quantity =
                                    cartItems[itemId][size];


                                return (
                                    <div
                                        key={`${itemId}-${size}`}
                                        className="flex gap-4 border-b pb-5 mb-5"
                                    >

                                        {/* Image */}

                                        <img
                                            src={product.image[0]}
                                            alt={product.name}
                                            className="w-28 h-32 object-cover"
                                        />


                                        {/* Details */}

                                        <div className="flex-1">

                                            <p className="text-sm font-medium">
                                                {product.name}
                                            </p>

                                            <p className="text-sm text-gray-500 mt-1">
                                                {currency}{product.price}
                                            </p>

                                            <p className="text-sm text-green-600 mt-1">
                                                In Stock
                                            </p>


                                            {/* Quantity */}

                                            <div className="flex items-center gap-4 mt-3">

                                                <button
                                                    onClick={() => {

                                                        if (quantity > 1) {
                                                            removeFromCart(
                                                                itemId,
                                                                size
                                                            );
                                                        }

                                                    }}
                                                    className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center"
                                                >
                                                    −
                                                </button>


                                                <span>
                                                    {quantity}
                                                </span>


                                                <button
                                                    onClick={() =>
                                                        addToCart(
                                                            itemId,
                                                            size
                                                        )
                                                    }
                                                    className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center"
                                                >
                                                    +
                                                </button>

                                            </div>


                                            {/* Remove */}

                                            <button
                                                onClick={() => {
                                                    for (
                                                        let i = 0;
                                                        i < quantity;
                                                        i++
                                                    ) {
                                                        removeFromCart(
                                                            itemId,
                                                            size
                                                        );
                                                    }
                                                }}
                                                className="mt-3"
                                            >
                                                <img
                                                    src={assets.bin_icon}
                                                    alt="Remove"
                                                    className="w-5 h-5"
                                                />
                                            </button>

                                        </div>

                                    </div>
                                );

                            });

                        })

                    )}

                </div>


                {/* Bottom */}

                {Object.keys(cartItems).length > 0 && (

                    <div className="bg-white border-t px-5 py-5">

                        <div className="flex justify-between text-lg font-medium mb-5">

                            <span>
                                SUBTOTAL:
                            </span>

                            <span>
                                {currency}{cartTotal}
                            </span>

                        </div>


                        <div className="grid grid-cols-2 gap-3">

                            <Link
                                to="/cart"
                                onClick={() =>
                                    setCartOpen(false)
                                }
                                className="bg-black text-white text-center py-3 text-sm tracking-widest"
                            >
                                VIEW BAG
                            </Link>


                            <Link
                                to="/place-order"
                                onClick={() =>
                                    setCartOpen(false)
                                }
                                className="bg-black text-white text-center py-3 text-sm tracking-widest"
                            >
                                CHECKOUT
                            </Link>

                        </div>


                        <button
                            onClick={() =>
                                setCartOpen(false)
                            }
                            className="w-full bg-black text-white py-3 mt-3 text-sm tracking-widest"
                        >
                            CONTINUE SHOPPING
                        </button>

                    </div>

                )}

            </div>
        </>
    );
};

export default CartSidebar;