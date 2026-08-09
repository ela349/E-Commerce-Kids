import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import RelatedProducts from "../components/RelatedProducts";

const Product = () => {

  const { id } = useParams();

  const { products, currency, addToCart } = useContext(ShopContext);

  const [productData, setProductData] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {

    const product = products.find(
      (item) => item._id === id
    );

    if (product) {
      setProductData(product);
    }

  }, [id, products]);


  // Product not found
  if (!productData) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">
          Product not found.
        </p>
      </div>
    );
  }


  return (

    <div className="border-t pt-10">

      {/* ================= PRODUCT DETAILS ================= */}

      <div className="flex flex-col md:flex-row gap-10">


        {/* PRODUCT IMAGE */}

        <div className="w-full md:w-1/2">

          <div className="overflow-hidden">

            <img
              src={productData.image[0]}
              alt={productData.name}
              className="w-full max-h-[600px] object-cover"
            />

          </div>

        </div>



        {/* PRODUCT INFORMATION */}

        <div className="w-full md:w-1/2">

          {/* TITLE */}

          <h1 className="text-2xl font-medium mb-3">
            {productData.name}
          </h1>


          {/* RATING */}

          <div className="flex items-center gap-2 mb-5">

            <div className="text-yellow-500 text-lg">
              ★★★★★
            </div>

            <span className="text-sm text-gray-500">
              5.0
            </span>

          </div>


          {/* PRICE */}

          <p className="text-2xl font-medium mb-5">
            {currency}{productData.price}
          </p>


          {/* DESCRIPTION */}

          <p className="text-gray-600 text-sm leading-6 mb-7">
            {productData.description}
          </p>


          {/* SIZE */}

          <div className="mb-7">

            <p className="text-sm font-medium mb-3">
              Select Size
            </p>


            <div className="flex gap-3">

              {productData.sizes.map((size) => (

                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`
                                        border px-5 py-3 text-sm
                                        ${selectedSize === size
                      ? "border-black bg-black text-white"
                      : "border-gray-300"
                    }
                                    `}
                >
                  {size}
                </button>

              ))}

            </div>

          </div>


          {/* ADD TO CART */}

          <button
            onClick={() => {

              if (!selectedSize) {
                alert("Please select a size.");
                return;
              }

              addToCart(productData._id, selectedSize);

            }}
            className="bg-black text-white px-8 py-3 text-sm hover:bg-gray-800 transition"
          >
            ADD TO CART
          </button>


          {/* POLICIES */}

          <div className="border-t mt-8 pt-5">

            <p className="text-sm text-gray-600 mb-2">
              ✓ Easy exchange policy
            </p>

            <p className="text-sm text-gray-600 mb-2">
              ✓ 7 days return policy
            </p>

            <p className="text-sm text-gray-600">
              ✓ Best customer support
            </p>

          </div>

        </div>

      </div>



      {/* ================= DESCRIPTION & REVIEWS ================= */}

      <div className="mt-16 border">


        {/* TABS */}

        <div className="flex">

          <button className="border-r px-6 py-4 text-sm font-medium">
            Description
          </button>

          <button className="px-6 py-4 text-sm">
            Reviews
          </button>

        </div>


        {/* DESCRIPTION */}

        <div className="border-t px-6 py-6">

          <p className="text-sm text-gray-600 leading-7">
            {productData.description}
          </p>

        </div>


        {/* REVIEW */}

        <div className="border-t px-6 py-6">

          <p className="text-sm font-medium mb-2">
            Customer Reviews
          </p>

          <p className="text-sm text-gray-500">
            No reviews yet.
          </p>

        </div>

      </div>

      {/* RELATED PRODUCTS */}
      <RelatedProducts
        category={productData.category}
        subCategory={productData.subCategory}
      />

    </div>

  );
};

export default Product;