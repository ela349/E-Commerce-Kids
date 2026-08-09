import React from "react";
import { assets } from "../assets/assets";

const OurPolicies = () => {
    return (
        <div className="flex flex-col sm:flex-row justify-around items-center gap-10 py-20 text-center">

            {/* Exchange Policy */}
            <div className="flex flex-col items-center">
                <img
                    src={assets.exchange_icon}
                    alt="Exchange"
                    className="w-12 mb-5"
                />

                <p className="font-semibold text-base">
                    Easy Exchange Policy
                </p>

                <p className="text-gray-500 text-sm mt-2">
                    Exchange your product quickly and easily within our policy period.
                </p>
            </div>

            {/* Return Policy */}
            <div className="flex flex-col items-center">
                <img
                    src={assets.quality_icon}
                    alt="Quality"
                    className="w-12 mb-5"
                />

                <p className="font-semibold text-base">
                    7 Days Return Policy
                </p>

                <p className="text-gray-500 text-sm mt-2">
                    Return your purchase within 7 days for a hassle-free experience.
                </p>
            </div>

            {/* Customer Support */}
            <div className="flex flex-col items-center">
                <img
                    src={assets.support_img}
                    alt="Support"
                    className="w-12 mb-5"
                />

                <p className="font-semibold text-base">
                    Best Customer Support
                </p>

                <p className="text-gray-500 text-sm mt-2">
                    Our support team is always ready to assist you whenever you need help.
                </p>
            </div>

        </div>
    );
};

export default OurPolicies;