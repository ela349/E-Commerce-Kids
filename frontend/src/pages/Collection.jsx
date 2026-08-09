import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "../components/ProductItem";
import SearchBar from "../components/SearchBar";

const Collection = () => {

  const { products, search } = useContext(ShopContext);

  const [showFilter, setShowFilter] = useState(true);
  const [filterProducts, setFilterProducts] = useState(products);

  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relevant");


  // =========================
  // CATEGORY FILTER
  // =========================

  const toggleCategory = (e) => {

    if (category.includes(e.target.value)) {

      setCategory(prev =>
        prev.filter(item => item !== e.target.value)
      );

    } else {

      setCategory(prev =>
        [...prev, e.target.value]
      );

    }

  };


  // =========================
  // SUB CATEGORY FILTER
  // =========================

  const toggleSubCategory = (e) => {

    if (subCategory.includes(e.target.value)) {

      setSubCategory(prev =>
        prev.filter(item => item !== e.target.value)
      );

    } else {

      setSubCategory(prev =>
        [...prev, e.target.value]
      );

    }

  };


  // =========================
  // FILTER + SEARCH + SORT
  // =========================

  useEffect(() => {

    let productsCopy = [...products];


    // Category Filter
    if (category.length > 0) {

      productsCopy = productsCopy.filter(item =>
        category.includes(item.category)
      );

    }


    // Sub Category Filter
    if (subCategory.length > 0) {

      productsCopy = productsCopy.filter(item =>
        subCategory.includes(item.subCategory)
      );

    }


    // Search Filter
    if (search.trim() !== "") {

      productsCopy = productsCopy.filter(item =>
        item.name
          .toLowerCase()
          .includes(search.toLowerCase())
      );

    }


    // Sorting
    switch (sortType) {

      case "low-high":

        productsCopy.sort(
          (a, b) => a.price - b.price
        );

        break;


      case "high-low":

        productsCopy.sort(
          (a, b) => b.price - a.price
        );

        break;


      default:
        break;

    }


    setFilterProducts(productsCopy);

  }, [
    products,
    category,
    subCategory,
    sortType,
    search
  ]);


  return (

    <>

      {/* SEARCH BAR */}

      <SearchBar />


      <div className="flex flex-col sm:flex-row gap-10 pt-10 border-t">


        {/* =========================
            LEFT FILTERS
        ========================= */}

        <div className="min-w-60">


          {/* FILTER HEADING */}

          <p
            className="text-xl cursor-pointer mb-5 flex items-center gap-2"
            onClick={() => setShowFilter(!showFilter)}
          >

            FILTERS

            <span className="sm:hidden">
              {showFilter ? "−" : "+"}
            </span>

          </p>


          {/* =========================
              CATEGORY
          ========================= */}

          <div
            className={`border border-gray-300 pl-5 py-3 mt-6 ${
              showFilter ? "block" : "hidden"
            } sm:block`}
          >

            <p className="mb-3 text-sm font-medium">
              CATEGORIES
            </p>


            <div className="flex flex-col gap-2 text-sm text-gray-700">


              <label className="cursor-pointer">

                <input
                  type="checkbox"
                  value="Boys"
                  onChange={toggleCategory}
                />

                {" "}Boys

              </label>


              <label className="cursor-pointer">

                <input
                  type="checkbox"
                  value="Girls"
                  onChange={toggleCategory}
                />

                {" "}Girls

              </label>


              <label className="cursor-pointer">

                <input
                  type="checkbox"
                  value="Children"
                  onChange={toggleCategory}
                />

                {" "}Children

              </label>


            </div>

          </div>


          {/* =========================
              TYPE
          ========================= */}

          <div
            className={`border border-gray-300 pl-5 py-3 mt-5 ${
              showFilter ? "block" : "hidden"
            } sm:block`}
          >

            <p className="mb-3 text-sm font-medium">
              TYPE
            </p>


            <div className="flex flex-col gap-2 text-sm text-gray-700">


              <label className="cursor-pointer">

                <input
                  type="checkbox"
                  value="T-Shirts"
                  onChange={toggleSubCategory}
                />

                {" "}T-Shirts

              </label>


              <label className="cursor-pointer">

                <input
                  type="checkbox"
                  value="Shirts"
                  onChange={toggleSubCategory}
                />

                {" "}Shirts

              </label>


              <label className="cursor-pointer">

                <input
                  type="checkbox"
                  value="Hoodies"
                  onChange={toggleSubCategory}
                />

                {" "}Hoodies

              </label>


              <label className="cursor-pointer">

                <input
                  type="checkbox"
                  value="Jeans"
                  onChange={toggleSubCategory}
                />

                {" "}Jeans

              </label>


              <label className="cursor-pointer">

                <input
                  type="checkbox"
                  value="Dresses"
                  onChange={toggleSubCategory}
                />

                {" "}Dresses

              </label>


            </div>

          </div>


        </div>



        {/* =========================
            PRODUCTS
        ========================= */}

        <div className="flex-1">


          {/* HEADING + SORT */}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">


            <h2 className="text-2xl font-medium">
              All Collections
            </h2>


            <select
              value={sortType}
              onChange={(e) =>
                setSortType(e.target.value)
              }
              className="border border-gray-300 px-3 py-2 text-sm outline-none cursor-pointer"
            >

              <option value="relevant">
                Sort By: Relevant
              </option>

              <option value="low-high">
                Price: Low to High
              </option>

              <option value="high-low">
                Price: High to Low
              </option>

            </select>


          </div>



          {/* PRODUCT GRID */}

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">


            {filterProducts.map((item) => (

              <ProductItem
                key={item._id}
                item={item}
              />

            ))}


          </div>


          {/* NO PRODUCTS */}

          {filterProducts.length === 0 && (

            <p className="text-center text-gray-500 mt-10">
              No products found.
            </p>

          )}


        </div>


      </div>

    </>

  );

};


export default Collection;