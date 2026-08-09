import React, { useEffect, useState } from "react";
import "./List.css";
import axios from "axios";
import { toast } from "react-toastify";

const List = ({ token }) => {

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);

  // ==========================
  // Fetch Products
  // ==========================

  const fetchList = async () => {

    try {

      setLoading(true);

      const response = await axios.get(
        backendUrl + "/api/product/list"
      );

      if (response.data.success) {

        setList(response.data.products);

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
  // Delete Product
  // ==========================

  const removeProduct = async (id) => {

    try {

      const response = await axios.post(

        backendUrl + "/api/product/remove",

        { id },

        {
          headers: {
            token,
          },
        }

      );

      if (response.data.success) {

        toast.success(response.data.message);

        fetchList();

      } else {

        toast.error(response.data.message);

      }

    } catch (error) {

      console.log(error);

      toast.error(error.message);

    }

  };

  // ==========================
  // useEffect
  // ==========================

  useEffect(() => {

    fetchList();

  }, []);

  return (
    <div className="list">

      <h2>All Products</h2>

      {loading ? (

        <p className="loading">Loading Products...</p>

      ) : (

        <>
          <div className="list-table-title">

            <b>Image</b>
            <b>Name</b>
            <b>Category</b>
            <b>Type</b>
            <b>Price</b>
            <b>Action</b>

          </div>

          {list.map((item) => (

            <div className="list-table-row" key={item._id}>

              <img
                src={item.image?.[0] || assets.upload_area}
                alt={item.name}
              />

              <p>{item.name}</p>

              <p>{item.category}</p>

              <p>{item.subCategory}</p>

              <p>${item.price}</p>

              <p
                className="cross"
                onClick={() => removeProduct(item._id)}
              >
                ✕
              </p>

            </div>

          ))}
        </>

      )}

    </div>
  );
};

export default List;