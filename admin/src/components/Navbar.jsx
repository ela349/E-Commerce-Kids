import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ setToken }) => {

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={assets.logo} alt="Logo" className="logo" />
      </div>

      <button className="logout-btn" onClick={logout}>
        Logout
      </button>
    </nav>
  );
};

export default Navbar;