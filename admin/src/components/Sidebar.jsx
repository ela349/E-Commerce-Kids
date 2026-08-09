import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <NavLink to="/add" className="sidebar-link">
        <img src={assets.add_icon} alt="Add" />
        <p>Add Items</p>
      </NavLink>

      <NavLink to="/list" className="sidebar-link">
        <img src={assets.parcel_icon} alt="List" />
        <p>List Items</p>
      </NavLink>

      <NavLink to="/orders" className="sidebar-link">
        <img src={assets.order_icon} alt="Orders" />
        <p>Orders</p>
      </NavLink>
    </div>
  );
};

export default Sidebar;