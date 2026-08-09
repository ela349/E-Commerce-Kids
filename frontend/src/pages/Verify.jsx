import React, { useContext, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const Verify = () => {

  const [searchParams] = useSearchParams();

  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");

  const { token, backendUrl, setCartItems } = useContext(ShopContext);
  const navigate = useNavigate();


  const verifyPayment = async () => {

    try {

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await axios.post(
        backendUrl + "/api/order/verifyStripe",
        { success, orderId },
        { headers: { token } }
      );

      if (response.data.success) {

        setCartItems({});
        toast.success("Payment Successful — Order Placed");
        navigate("/thank-you");

      } else {

        toast.error("Payment Cancelled or Failed");
        navigate("/place-order");

      }

    } catch (error) {

      console.log(error);
      toast.error("Something went wrong verifying payment");
      navigate("/place-order");

    }

  };


  useEffect(() => {

    verifyPayment();

  }, [token]);


  return (

    <div className="flex items-center justify-center py-32">

      <p className="text-gray-500 text-sm">
        Verifying your payment, please wait...
      </p>

    </div>

  );

};

export default Verify;