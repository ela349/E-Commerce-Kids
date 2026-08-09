import React, { useState, useEffect, useContext } from "react";
import { assets } from "../assets/assets";
import { NavLink, Link, useLocation } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import CartSidebar from "./CartSidebar";
import axios from "axios";
import { toast } from "react-toastify";

import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa";

const Navbar = () => {

    const [profileOpen, setProfileOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);

    // Account sidebar form state
    const [currentState, setCurrentState] = useState("Login"); // "Login" | "Sign Up"
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const {
        setShowSearch,
        cartItems,
        token,
        setToken,
        backendUrl
    } = useContext(ShopContext);

    const location = useLocation();


    // =========================
    // CART COUNT
    // =========================

    const cartCount = Object.values(cartItems).reduce(
        (total, sizes) => {

            return total + Object.values(sizes).reduce(
                (sum, quantity) => sum + quantity,
                0
            );

        },
        0
    );


    // =========================
    // LOGIN / SIGNUP SUBMIT
    // =========================

    const onSubmitHandler = async (e) => {

        e.preventDefault();
        setLoading(true);

        try {

            if (currentState === "Sign Up") {

                const response = await axios.post(
                    backendUrl + "/api/user/register",
                    { name, email, password }
                );

                if (response.data.success) {

                    setToken(response.data.token);
                    localStorage.setItem("token", response.data.token);
                    toast.success("Account created successfully");

                } else {

                    toast.error(response.data.message);

                }

            } else {

                const response = await axios.post(
                    backendUrl + "/api/user/login",
                    { email, password }
                );

                if (response.data.success) {

                    setToken(response.data.token);
                    localStorage.setItem("token", response.data.token);
                    toast.success("Logged in successfully");

                } else {

                    toast.error(response.data.message);

                }

            }

        } catch (error) {

            console.log(error);
            toast.error(
                error.response?.data?.message || "Something went wrong"
            );

        } finally {

            setLoading(false);

        }

    };


    // =========================
    // LOGOUT
    // =========================

    const logout = () => {

        setToken("");
        localStorage.removeItem("token");
        setProfileOpen(false);
        toast.success("Logged out successfully");

    };


    return (
        <>

            {/* =========================
                NAVBAR
            ========================= */}

            <nav className="flex items-center justify-between py-5 font-medium">


                {/* LOGO */}

                <Link to="/">
                    <img
                        src={assets.logo}
                        alt="Logo"
                        className="w-36"
                    />
                </Link>



                {/* =========================
                    DESKTOP NAVIGATION
                ========================= */}

                <ul className="hidden sm:flex gap-5 text-sm text-gray-700">

                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `nav-link ${isActive ? "active" : ""}`
                        }
                    >
                        HOME
                    </NavLink>


                    <NavLink
                        to="/collection"
                        className={({ isActive }) =>
                            `nav-link ${isActive ? "active" : ""}`
                        }
                    >
                        COLLECTION
                    </NavLink>


                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            `nav-link ${isActive ? "active" : ""}`
                        }
                    >
                        ABOUT
                    </NavLink>


                    <NavLink
                        to="/contact"
                        className={({ isActive }) =>
                            `nav-link ${isActive ? "active" : ""}`
                        }
                    >
                        CONTACT
                    </NavLink>

                </ul>



                {/* =========================
                    RIGHT SIDE
                ========================= */}

                <div className="flex items-center gap-5">


                    {/* SEARCH */}

                    <Link to="/collection">

                        <img
                            src={assets.search_icon}
                            alt="Search"
                            className="w-6 cursor-pointer"
                            onClick={() => {

                                if (
                                    location.pathname ===
                                    "/collection"
                                ) {
                                    setShowSearch(
                                        prev => !prev
                                    );
                                }

                            }}
                        />

                    </Link>



                    {/* =========================
                        PROFILE
                    ========================= */}

                    <img
                        src={assets.profile_icon}
                        alt="Profile"
                        className="w-6 cursor-pointer"
                        onClick={() =>
                            setProfileOpen(true)
                        }
                    />



                    {/* =========================
                        CART
                    ========================= */}

                    <div
                        className="relative cursor-pointer"
                        onClick={() =>
                            setCartOpen(true)
                        }
                    >

                        <img
                            src={assets.cart_icon}
                            alt="Cart"
                            className="w-6"
                        />

                        {cartCount > 0 && (

                            <span className="absolute -right-2 -top-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">

                                {cartCount}

                            </span>

                        )}

                    </div>



                    {/* =========================
                        MOBILE MENU
                    ========================= */}

                    <img
                        src={assets.menu_icon}
                        alt="Menu"
                        className="w-5 cursor-pointer sm:hidden"
                        onClick={() =>
                            setMenuOpen(true)
                        }
                    />

                </div>

            </nav>



            {/* ==================================================
                ACCOUNT SIDEBAR
            ================================================== */}

            {profileOpen && (

                <>

                    {/* OVERLAY */}

                    <div
                        className="fixed inset-0 bg-black/50 z-[90]"
                        onClick={() =>
                            setProfileOpen(false)
                        }
                    />


                    {/* SIDEBAR */}

                    <div className="fixed top-0 right-0 h-full w-full sm:w-[440px] bg-white z-[100] shadow-xl overflow-y-auto">


                        {/* =========================
                            HEADER
                        ========================= */}

                        <div className="flex items-center justify-between px-10 py-5 border-b">

                            <h2 className="text-lg font-normal">
                                ACCOUNT
                            </h2>


                            <button
                                onClick={() =>
                                    setProfileOpen(false)
                                }
                                className="text-3xl font-light leading-none hover:text-gray-500"
                            >
                                ×
                            </button>

                        </div>



                        {/* =========================
                            LOGGED IN VIEW
                        ========================= */}

                        {token ? (

                            <div className="px-10 pt-10">

                                <p className="text-sm text-gray-600 mb-8">
                                    You are logged in.
                                </p>

                                <button
                                    type="button"
                                    onClick={logout}
                                    className="w-full bg-black text-white py-3 text-sm font-medium hover:bg-gray-800 transition"
                                >
                                    LOGOUT
                                </button>

                            </div>

                        ) : (

                            /* =========================
                                LOGIN / SIGNUP FORM
                            ========================= */

                            <form
                                onSubmit={onSubmitHandler}
                                className="px-10 pt-8"
                            >

                                {/* NAME - only for Sign Up */}

                                {currentState === "Sign Up" && (

                                    <div className="mb-5">

                                        <input
                                            type="text"
                                            placeholder="Full Name *"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            required
                                            className="w-full border border-gray-300 rounded-xl px-4 py-4 text-sm outline-none focus:border-black"
                                        />

                                    </div>

                                )}


                                {/* EMAIL */}

                                <div className="mb-5">

                                    <input
                                        type="email"
                                        placeholder="Email *"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className="w-full border border-gray-300 rounded-xl px-4 py-4 text-sm outline-none focus:border-black"
                                    />

                                </div>



                                {/* PASSWORD */}

                                <div className="mb-5">

                                    <input
                                        type="password"
                                        placeholder="Password *"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        className="w-full border border-gray-300 rounded-xl px-4 py-4 text-sm outline-none focus:border-black"
                                    />

                                </div>



                                {/* FORGOT PASSWORD */}

                                <button
                                    type="button"
                                    className="text-sm mb-5 hover:underline"
                                >
                                    FORGOT PASSWORD?
                                </button>



                                {/* SUBMIT */}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-black text-white py-3 text-sm font-medium hover:bg-gray-800 transition disabled:opacity-60"
                                >
                                    {loading
                                        ? "PLEASE WAIT..."
                                        : currentState === "Login"
                                            ? "SIGN IN"
                                            : "CREATE ACCOUNT"}
                                </button>



                                {/* TOGGLE LOGIN / SIGNUP */}

                                {currentState === "Login" ? (

                                    <>
                                        <p className="text-sm mt-7 mb-3">
                                            NEW HERE?
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() => setCurrentState("Sign Up")}
                                            className="text-sm font-medium hover:underline"
                                        >
                                            Create an account
                                        </button>
                                    </>

                                ) : (

                                    <>
                                        <p className="text-sm mt-7 mb-3">
                                            ALREADY HAVE AN ACCOUNT?
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() => setCurrentState("Login")}
                                            className="text-sm font-medium hover:underline"
                                        >
                                            Login here
                                        </button>
                                    </>

                                )}



                                {/* =========================
                                    SOCIAL LOGIN (visual only)
                                ========================= */}

                                <div className="flex items-center gap-4 mt-16 mb-6">

                                    <div className="flex-1 h-px bg-gray-300" />

                                    <span className="text-sm font-medium whitespace-nowrap">
                                        OR SIGN IN WITH
                                    </span>

                                    <div className="flex-1 h-px bg-gray-300" />

                                </div>


                                <div className="flex justify-center gap-4">

                                    <button
                                        type="button"
                                        className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
                                    >
                                        <FcGoogle className="text-xl" />
                                    </button>

                                    <button
                                        type="button"
                                        className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
                                    >
                                        <FaFacebookF className="text-blue-600 text-xl" />
                                    </button>

                                </div>

                            </form>

                        )}

                    </div>

                </>

            )}



            {/* ==================================================
                MOBILE SIDEBAR
            ================================================== */}

            <div
                className={`fixed top-0 right-0 h-full w-[80%] bg-white z-[100] transform transition-transform duration-300 ease-in-out ${menuOpen
                        ? "translate-x-0"
                        : "translate-x-full"
                    }`}
            >


                {/* BACK */}

                <div
                    className="flex items-center gap-3 px-5 py-5 border-b cursor-pointer"
                    onClick={() =>
                        setMenuOpen(false)
                    }
                >

                    <span className="text-xl">
                        ←
                    </span>

                    <span className="text-sm">
                        Back
                    </span>

                </div>



                {/* MOBILE LINKS */}

                <div className="flex flex-col">

                    <NavLink
                        to="/"
                        onClick={() =>
                            setMenuOpen(false)
                        }
                        className="px-5 py-4 border-b text-sm"
                    >
                        HOME
                    </NavLink>


                    <NavLink
                        to="/collection"
                        onClick={() =>
                            setMenuOpen(false)
                        }
                        className="px-5 py-4 border-b text-sm"
                    >
                        COLLECTION
                    </NavLink>


                    <NavLink
                        to="/about"
                        onClick={() =>
                            setMenuOpen(false)
                        }
                        className="px-5 py-4 border-b text-sm"
                    >
                        ABOUT
                    </NavLink>


                    <NavLink
                        to="/contact"
                        onClick={() =>
                            setMenuOpen(false)
                        }
                        className="px-5 py-4 border-b text-sm"
                    >
                        CONTACT
                    </NavLink>

                </div>

            </div>



            {/* MOBILE OVERLAY */}

            {menuOpen && (

                <div
                    className="fixed inset-0 bg-black/30 z-[90] sm:hidden"
                    onClick={() =>
                        setMenuOpen(false)
                    }
                />

            )}



            {/* CART SIDEBAR */}

            <CartSidebar
                cartOpen={cartOpen}
                setCartOpen={setCartOpen}
            />

        </>
    );
};

export default Navbar;