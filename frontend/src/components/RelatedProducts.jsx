import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";

const RelatedProducts = ({ category, subCategory }) => {

    const { products } = useContext(ShopContext);
    const [related, setRelated] = useState([]);

    useEffect(() => {

        const relatedProducts = products
            .filter(
                (item) =>
                    item.category === category &&
                    item.subCategory === subCategory
            )
            .slice(0, 5);

        setRelated(relatedProducts);

    }, [products, category, subCategory]);

    return (
        <div className="mt-20">

            <div className="text-center mb-10">

                <h2 className="text-2xl font-medium">
                    Related Products
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                    You may also like these products.
                </p>

            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">

                {related.map((item) => (
                    <ProductItem
                        key={item._id}
                        item={item}
                    />
                ))}

            </div>

        </div>
    );
};

export default RelatedProducts;