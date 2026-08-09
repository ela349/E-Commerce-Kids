import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { toast } from "react-toastify";
import axios from "axios";
import "./Login.css";

const Login = () => {

    const { token, setToken, backendUrl, navigate } = useContext(ShopContext);

    const [currentState, setCurrentState] = useState("Login"); // "Login" | "Sign Up"

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);


    // =========================
    // SUBMIT HANDLER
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
    // REDIRECT IF ALREADY LOGGED IN
    // =========================

    useEffect(() => {

        if (token) {

            navigate("/");

        }

    }, [token]);


    return (

        <div className="login-container">

            <form
                onSubmit={onSubmitHandler}
                className="login-form"
            >

                {/* HEADING */}

                <div className="login-heading">

                    <p>{currentState}</p>
                    <span className="login-underline" />

                </div>


                {/* NAME - only for Sign Up */}

                {currentState === "Sign Up" && (

                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="login-input"
                    />

                )}


                {/* EMAIL */}

                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="login-input"
                />


                {/* PASSWORD */}

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="login-input"
                />


                {/* LINKS */}

                <div className="login-links">

                    <p className="login-forgot">Forgot your password?</p>

                    {currentState === "Login" ? (

                        <p
                            onClick={() => setCurrentState("Sign Up")}
                            className="login-toggle"
                        >
                            Create account
                        </p>

                    ) : (

                        <p
                            onClick={() => setCurrentState("Login")}
                            className="login-toggle"
                        >
                            Login here
                        </p>

                    )}

                </div>


                {/* SUBMIT BUTTON */}

                <button
                    type="submit"
                    disabled={loading}
                    className="login-button"
                >
                    {loading
                        ? "Please wait..."
                        : currentState === "Login"
                            ? "Sign In"
                            : "Sign Up"}
                </button>

            </form>

        </div>

    );

};

export default Login;