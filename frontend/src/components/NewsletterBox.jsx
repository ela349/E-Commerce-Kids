import React from "react";

const NewsletterBox = () => {

    const onSubmitHandler = (event) => {
        event.preventDefault();
    };

    return (
        <div className="text-center py-20">

            {/* Heading */}
            <h2 className="text-3xl font-semibold">
                Subscribe now & get 20% off
            </h2>

            {/* Description */}
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto text-sm sm:text-base">
                Be the first to know about our latest arrivals, exclusive offers,
                and special discounts delivered straight to your inbox.
            </p>

            {/* Form */}
            <form
                onSubmit={onSubmitHandler}
                className="flex items-stretch w-full sm:w-[600px] mx-auto mt-8 border border-gray-300"
            >

                <input
                    type="email"
                    placeholder="Enter your email"
                    required
                    className="flex-1 px-4 py-3 outline-none"
                />

                <button
                    type="submit"
                    className="bg-black text-white px-10 sm:px-12 text-sm font-medium tracking-wide hover:bg-gray-800 transition"
                >
                    SUBSCRIBE
                </button>

            </form>

        </div>
    );
};

export default NewsletterBox;