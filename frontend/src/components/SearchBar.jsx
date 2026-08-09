import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";

const SearchBar = () => {

    const {
        search,
        setSearch,
        showSearch,
        setShowSearch
    } = useContext(ShopContext);

    if (!showSearch) return null;

    return (
        <div className="border-t border-b bg-gray-50 text-center">

            <div className="inline-flex items-center justify-center border border-gray-400 bg-white px-5 py-3 my-5 mx-3 rounded-full w-11/12 sm:w-1/2">

                <input
                    type="text"
                    placeholder="Search Products..."
                    className="flex-1 outline-none bg-inherit text-sm"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <img
                    src={assets.search_icon}
                    alt="Search"
                    className="w-4"
                />

            </div>

            <img
                src={assets.cross_icon}
                alt="Close"
                className="inline w-3 cursor-pointer"
                onClick={() => {
                    setShowSearch(false);
                    setSearch("");
                }}
            />

        </div>
    );
};

export default SearchBar;