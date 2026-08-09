import { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {

    const currency = "$";
    const delivery_fee = 10;
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [showSearch, setShowSearch] = useState(false);

    const [products, setProducts] = useState([]);

    // Cart
    const [cartItems, setCartItems] = useState({});

    // Auth Token
    const [token, setToken] = useState(
        localStorage.getItem("token") || ""
    );


    // =========================
    // GET PRODUCTS FROM BACKEND
    // =========================

    const getProductsData = async () => {

        try {

            const response = await axios.get(backendUrl + "/api/product/list");

            if (response.data.success) {

                setProducts(response.data.products);

            } else {

                toast.error(response.data.message);

            }

        } catch (error) {

            console.log(error);
            toast.error(error.message);

        }

    };


    // =========================
    // GET USER CART FROM BACKEND
    // =========================

    const getUserCart = async (userToken) => {

        try {

            const response = await axios.post(
                backendUrl + "/api/cart/get",
                {},
                { headers: { token: userToken } }
            );

            if (response.data.success) {

                setCartItems(response.data.cartData || {});

            }

        } catch (error) {

            console.log(error);
            toast.error(error.message);

        }

    };


    // =========================
    // ADD TO CART
    // =========================

    const addToCart = async (itemId, size) => {

        if (!size) {
            alert("Please select a size.");
            return;
        }

        // Update local state immediately
        setCartItems((prev) => {

            const cartData = { ...prev };

            if (cartData[itemId]) {

                if (cartData[itemId][size]) {

                    cartData[itemId][size] += 1;

                } else {

                    cartData[itemId][size] = 1;

                }

            } else {

                cartData[itemId] = {
                    [size]: 1
                };

            }

            return cartData;

        });


        // Sync to backend if logged in
        if (token) {

            try {

                await axios.post(
                    backendUrl + "/api/cart/add",
                    { itemId, size },
                    { headers: { token } }
                );

            } catch (error) {

                console.log(error);
                toast.error(error.message);

            }

        }

    };


    // =========================
    // REMOVE FROM CART (decrement by 1)
    // =========================

    const removeFromCart = async (itemId, size) => {

        let updatedQuantity = 0;

        // Update local state immediately, capture new quantity
        setCartItems((prev) => {

            const cartData = { ...prev };

            if (cartData[itemId]?.[size]) {

                cartData[itemId][size] -= 1;
                updatedQuantity = cartData[itemId][size];

                if (cartData[itemId][size] <= 0) {

                    delete cartData[itemId][size];

                }

            }

            if (
                cartData[itemId] &&
                Object.keys(cartData[itemId]).length === 0
            ) {

                delete cartData[itemId];

            }

            return cartData;

        });


        // Sync to backend if logged in
        if (token) {

            try {

                await axios.post(
                    backendUrl + "/api/cart/update",
                    { itemId, size, quantity: updatedQuantity },
                    { headers: { token } }
                );

            } catch (error) {

                console.log(error);
                toast.error(error.message);

            }

        }

    };


    // =========================
    // LOAD PRODUCTS ON MOUNT
    // =========================

    useEffect(() => {

        getProductsData();

    }, []);


    // =========================
    // AUTO LOGIN IF TOKEN EXISTS IN STORAGE
    // =========================

    useEffect(() => {

        const savedToken = localStorage.getItem("token");

        if (savedToken && !token) {

            setToken(savedToken);

        }

    }, []);


    // =========================
    // LOAD CART WHENEVER TOKEN CHANGES (login / auto-login)
    // =========================

    useEffect(() => {

        if (token) {

            getUserCart(token);

        }

    }, [token]);


    const value = {

        products,
        currency,
        delivery_fee,

        search,
        setSearch,

        showSearch,
        setShowSearch,

        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,

        backendUrl,
        token,
        setToken,

        navigate

    };


    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;