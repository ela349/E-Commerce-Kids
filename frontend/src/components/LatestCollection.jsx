import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";

const LatestCollection = () => {
    const { products } = useContext(ShopContext);
    const [latestProducts, setLatestProducts] = useState([]);

    useEffect(() => {
        const latest = products
            .filter((item) => !item.bestseller)   // Exclude bestsellers
            .sort((a, b) => b.date - a.date)      // Newest first
            .slice(0, 10);                        // Show only 10

        setLatestProducts(latest);
    }, [products]);

    return (
        <div>
            <div className="text-center py-8">
                <h2 className="text-3xl font-medium">Latest Collection</h2>
                <p className="text-sm text-gray-500 mt-2">
                    Discover our newest arrivals.
                </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                {latestProducts.map((item) => (
                    <ProductItem
                        key={item._id}
                        item={item}
                    />
                ))}
            </div>
        </div>
    );
};

export default LatestCollection;