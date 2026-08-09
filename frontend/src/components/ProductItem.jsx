import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const ProductItem = ({ item }) => {

    const { currency } = useContext(ShopContext);

    return (
        <Link to={`/product/${item._id}`}>

            <div className="overflow-hidden">
                <img
                    src={item.image[0]}
                    alt={item.name}
                    className="w-full h-72 object-cover hover:scale-110 transition duration-500"
                />
            </div>

            <p className="mt-3 text-sm">
                {item.name}
            </p>

            <p className="font-medium">
                {currency}{item.price}
            </p>

        </Link>
    );
};

export default ProductItem;