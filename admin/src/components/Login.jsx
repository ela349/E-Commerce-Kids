import React, { useState } from "react";
import "./Login.css";
import axios from "axios";
import { toast } from "react-toastify";

const Login = ({ setToken, backendUrl }) => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                backendUrl + "/api/admin/login",
                {
                    email,
                    password,
                }
            );

            if (response.data.success) {
                localStorage.setItem("token", response.data.token);
                setToken(response.data.token);

                toast.success("Login Successful");
            } else {
                toast.error(response.data.message);
            }

        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Login Failed");
        }
    };

    return (
        <div className="login">

            <form className="login-form" onSubmit={onSubmitHandler}>

                <h2>Admin Panel</h2>
                <p className="login-subtitle">
                    Login to continue
                </p>

                <div className="input-group">
                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="input-group">
                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit">
                    Login
                </button>

            </form>

        </div>
    );
};

export default Login;