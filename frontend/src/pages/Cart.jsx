import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";

const Cart = () => {

  const {
    products,
    cartItems,
    currency,
    addToCart,
    removeFromCart
  } = useContext(ShopContext);


  // Total number of products
  const totalItems = Object.keys(cartItems).reduce(
    (total, itemId) => {

      return total + Object.values(cartItems[itemId]).reduce(
        (sum, quantity) => sum + quantity,
        0
      );

    },
    0
  );


  return (

    <div className="pt-10">

      {/* TITLE */}

      <h1 className="text-center text-2xl mb-14">
        SHOPPING BAG
      </h1>


      {/* TABLE HEADER */}

      <div className="grid grid-cols-[2fr_1fr_1fr_1fr] items-center border-b pb-3 text-sm font-medium">

        <p>
          PRODUCT({totalItems})
        </p>

        <p className="text-center">
          PRICE
        </p>

        <p className="text-center">
          QUANTITY
        </p>

        <p className="text-right">
          TOTAL
        </p>

      </div>


      {/* CART ITEMS */}

      <div>

        {Object.keys(cartItems).length === 0 ? (

          <p className="text-center text-gray-500 py-20">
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
                  className="grid grid-cols-[2fr_1fr_1fr_1fr] items-center py-8 border-b"
                >

                  {/* PRODUCT */}

                  <div className="flex items-start gap-4">

                    <img
                      src={product.image[0]}
                      alt={product.name}
                      className="w-20 h-24 object-cover"
                    />

                    <div>

                      <p className="text-sm font-medium">
                        {product.name}
                      </p>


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
                        className="mt-4"
                      >
                        <img
                          src={assets.bin_icon}
                          alt="Remove"
                          className="w-5 h-5"
                        />
                      </button>


                      <p className="text-sm text-green-500 mt-3">
                        In Stock
                      </p>

                    </div>

                  </div>


                  {/* PRICE */}

                  <p className="text-center text-sm">
                    {currency}{product.price}
                  </p>


                  {/* QUANTITY */}

                  <div className="flex justify-center items-center gap-4">

                    <button
                      onClick={() => {

                        if (quantity > 1) {
                          removeFromCart(
                            itemId,
                            size
                          );
                        }

                      }}
                      className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-sm"
                    >
                      −
                    </button>


                    <span className="text-sm">
                      {quantity}
                    </span>


                    <button
                      onClick={() =>
                        addToCart(
                          itemId,
                          size
                        )
                      }
                      className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-sm"
                    >
                      +
                    </button>

                  </div>


                  {/* TOTAL */}

                  <p className="text-right text-sm">
                    {currency}
                    {product.price * quantity}
                  </p>

                </div>

              );

            });

          })

        )}

      </div>

    </div>
  );
};

export default Cart;