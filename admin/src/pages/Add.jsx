import React, { useState } from "react";
import "./Add.css";
import axios from "axios";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";

const Add = ({ token }) => {

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [loading, setLoading] = useState(false);

  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const [category, setCategory] = useState("Boys");
  const [subCategory, setSubCategory] = useState("T-Shirts");

  const [sizes, setSizes] = useState([]);

  const [bestseller, setBestSeller] = useState(false);

  const onSubmitHandler = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("bestseller", bestseller);
      formData.append("sizes", JSON.stringify(sizes));

      image1 && formData.append("image1", image1);
      image2 && formData.append("image2", image2);
      image3 && formData.append("image3", image3);
      image4 && formData.append("image4", image4);

      const response = await axios.post(
        backendUrl + "/api/product/add",
        formData,
        {
          headers: {
            token,
          },
        }
      );

      if (response.data.success) {

        toast.success(response.data.message);

        setName("");
        setDescription("");
        setPrice("");

        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);

        setCategory("Boys");
        setSubCategory("T-Shirts");

        setSizes([]);

        setBestSeller(false);

      } else {

        toast.error(response.data.message);

      }

    } catch (error) {

      console.log(error);
      toast.error(error.response?.data?.message || error.message);

    } finally {

      setLoading(false);

    }
  };
  return (
    <form className="add" onSubmit={onSubmitHandler}>

      {/* Upload Images */}

      <div className="add-img-upload">

        <p>Upload Images</p>

        <div className="add-img-list">

          <label htmlFor="image1">
            <img
              src={image1 ? URL.createObjectURL(image1) : assets.upload_area}
              alt=""
            />
            <input
              hidden
              type="file"
              id="image1"
              accept="image/*"
              onChange={(e) => setImage1(e.target.files[0])}
            />
          </label>

          <label htmlFor="image2">
            <img
              src={image2 ? URL.createObjectURL(image2) : assets.upload_area}
              alt=""
            />
            <input
              hidden
              type="file"
              id="image2"
              accept="image/*"
              onChange={(e) => setImage2(e.target.files[0])}
            />
          </label>

          <label htmlFor="image3">
            <img
              src={image3 ? URL.createObjectURL(image3) : assets.upload_area}
              alt=""
            />
            <input
              hidden
              type="file"
              id="image3"
              accept="image/*"
              onChange={(e) => setImage3(e.target.files[0])}
            />
          </label>

          <label htmlFor="image4">
            <img
              src={image4 ? URL.createObjectURL(image4) : assets.upload_area}
              alt=""
            />
            <input
              hidden
              type="file"
              id="image4"
              accept="image/*"
              onChange={(e) => setImage4(e.target.files[0])}
            />
          </label>

        </div>

      </div>

      {/* Product Name */}

      <div className="add-product-name">

        <p>Product Name</p>

        <input
          type="text"
          placeholder="Enter Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

      </div>

      {/* Description */}

      <div className="add-product-description">

        <p>Description</p>

        <textarea
          rows="5"
          placeholder="Write product description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

      </div>

      {/* Category */}

      <div className="add-category-price">

        <div>

          <p>Category</p>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Boys</option>
            <option>Girls</option>
            <option>Children</option>
          </select>

        </div>

        <div>

          <p>Type</p>

          <select
            value={subCategory}
            onChange={(e) => setSubCategory(e.target.value)}
          >
            <option>T-Shirts</option>
            <option>Shirts</option>
            <option>Hoodies</option>
            <option>Jeans</option>
            <option>Dresses</option>
          </select>

        </div>

        <div>

          <p>Price ($)</p>

          <input
            type="number"
            placeholder="Enter Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />

        </div>

      </div>

      {/* Sizes */}

      <div className="add-sizes">

        <p>Available Sizes</p>

        <div className="sizes">

          {["S", "M", "L", "XL", "XXL"].map((size) => (

            <div
              key={size}
              className={sizes.includes(size) ? "active" : ""}
              onClick={() =>
                setSizes((prev) =>
                  prev.includes(size)
                    ? prev.filter((item) => item !== size)
                    : [...prev, size]
                )
              }
            >
              {size}
            </div>

          ))}

        </div>

      </div>

      {/* Bestseller */}

      <div className="add-bestseller">

        <input
          type="checkbox"
          checked={bestseller}
          onChange={() => setBestSeller((prev) => !prev)}
        />

        <p>Add to Bestseller</p>

      </div>

      <button
        type="submit"
        className="add-btn"
        disabled={loading}
      >
        {loading ? "Adding..." : "ADD PRODUCT"}
      </button>

    </form>
  );
};

export default Add;