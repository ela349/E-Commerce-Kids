import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";

const BestSeller = () => {
    const { products } = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState([]);

    useEffect(() => {
        const best = products
            .filter((item) => item.bestseller)   // Only bestsellers
            .slice(0, 10);

        setBestSeller(best);
    }, [products]);

    return (
        <div>
            <div className="text-center py-8">
                <h2 className="text-3xl font-medium">Best Sellers</h2>
                <p className="text-sm text-gray-500 mt-2">
                    Our most loved products.
                </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                {bestSeller.map((item) => (
                    <ProductItem
                        key={item._id}
                        item={item}
                    />
                ))}
            </div>
        </div>
    );
};

export default BestSeller;