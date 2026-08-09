import React from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="mt-24">

            {/* Top Footer */}
            <div className="grid grid-cols-1 sm:grid-cols-[3fr_1fr_1fr] gap-14 text-sm">

                {/* Logo & Description */}
                <div>
                    <img
                        src={assets.logo}
                        alt="Logo"
                        className="w-36 mb-5"
                    />

                    <p className="text-gray-600 leading-7 max-w-md">
                        Discover trendy and comfortable fashion for kids of all
                        ages. We bring high-quality clothing with affordable
                        prices, ensuring style, comfort, and happiness in every
                        purchase.
                    </p>
                </div>

                {/* Company */}
                <div>
                    <h3 className="text-lg font-semibold mb-5">
                        COMPANY
                    </h3>

                    <ul className="flex flex-col gap-3 text-gray-600">

                        <li>
                            <Link
                                to="/"
                                className="hover:text-black transition"
                            >
                                Home
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/about"
                                className="hover:text-black transition"
                            >
                                About Us
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/collection"
                                className="hover:text-black transition"
                            >
                                Collection
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/contact"
                                className="hover:text-black transition"
                            >
                                Contact
                            </Link>
                        </li>

                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-lg font-semibold mb-5">
                        GET IN TOUCH
                    </h3>

                    <ul className="flex flex-col gap-3 text-gray-600">

                        <li>📞 +92 300 1234567</li>

                        <li>✉ support@kidstore.com</li>

                        <li>📍 Islamabad, Pakistan</li>

                    </ul>
                </div>

            </div>

            {/* Bottom Footer */}
            <div className="border-t border-gray-300 mt-12">

                <p className="py-6 text-center text-sm text-gray-500">
                    © 2026 Kids Store. All Rights Reserved.
                </p>

            </div>

        </footer>
    );
};

export default Footer;