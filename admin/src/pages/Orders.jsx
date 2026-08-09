import React, { useEffect, useState } from "react";
import "./Orders.css";
import axios from "axios";
import { toast } from "react-toastify";

const currency = "$";

const Orders = ({ token }) => {

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);


  // ==========================
  // Fetch All Orders
  // ==========================

  const fetchAllOrders = async () => {

    if (!token) return;

    try {

      setLoading(true);

      const response = await axios.post(
        backendUrl + "/api/order/list",
        {},
        { headers: { token } }
      );

      if (response.data.success) {

        setOrders(response.data.orders.reverse());

      } else {

        toast.error(response.data.message);

      }

    } catch (error) {

      console.log(error);
      toast.error(error.message);

    } finally {

      setLoading(false);

    }

  };


  // ==========================
  // Update Order Status
  // ==========================

  const statusHandler = async (e, orderId) => {

    try {

      const response = await axios.post(
        backendUrl + "/api/order/status",
        { orderId, status: e.target.value },
        { headers: { token } }
      );

      if (response.data.success) {

        await fetchAllOrders();

      } else {

        toast.error(response.data.message);

      }

    } catch (error) {

      console.log(error);
      toast.error(error.message);

    }

  };


  useEffect(() => {

    fetchAllOrders();

  }, [token]);


  return (

    <div className="orders">

      <h2>Orders</h2>

      {loading ? (

        <p className="loading">Loading Orders...</p>

      ) : orders.length === 0 ? (

        <p>No orders yet.</p>

      ) : (

        orders.map((order) => (

          <div className="order-card" key={order._id}>


            {/* ITEMS */}

            <div className="order-items">

              {order.items.map((item, index) => (

                <p key={index}>
                  {item.name} x {item.quantity}{" "}
                  <span>({item.size})</span>
                  {index !== order.items.length - 1 ? "," : ""}
                </p>

              ))}

            </div>


            {/* ADDRESS */}

            <div className="order-address">

              <p>
                {order.address.firstName} {order.address.lastName}
              </p>

              <p>{order.address.address}</p>

              <p>
                {order.address.city}, {order.address.postalCode}
              </p>

              <p>{order.address.phone}</p>

            </div>


            {/* ORDER INFO */}

            <div className="order-info">

              <p>Items: {order.items.length}</p>
              <p>Method: {order.paymentMethod}</p>
              <p>Payment: {order.payment ? "Done" : "Pending"}</p>
              <p>Date: {new Date(order.date).toDateString()}</p>

            </div>


            {/* AMOUNT */}

            <p className="order-amount">
              {currency}{order.amount}
            </p>


            {/* STATUS DROPDOWN */}

            <select
              value={order.status}
              onChange={(e) => statusHandler(e, order._id)}
            >

              <option value="Order Placed">Order Placed</option>
              <option value="Packing">Packing</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for delivery">Out for delivery</option>
              <option value="Delivered">Delivered</option>

            </select>


          </div>

        ))

      )}

    </div>

  );

};

export default Orders;