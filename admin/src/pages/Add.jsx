import React, { useState } from "react";
import { assets } from "../assets/assets";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const Add = ({ token }) => {
  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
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
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        setName("");
        setDescription("");
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
        setPrice("");
        setSizes([]);
        setBestseller(false);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {}
  };

  const sizeButton = (label) =>
    `px-4 py-1 rounded-full text-sm cursor-pointer border ${
      sizes.includes(label)
        ? "bg-white text-black border-white"
        : "bg-transparent text-gray-300 border-white/20 hover:border-white/40"
    }`;

  return (
    <form
      onSubmit={onSubmitHandler}
      className="max-w-5xl bg-[#0d0d0d] border border-white/10 rounded-2xl p-8 space-y-8"
    >
   
      <div>
        <h2 className="text-xl font-semibold text-white">
          Add New Product
        </h2>
        <p className="text-sm text-gray-400 mt-1">
          Fill in product details carefully
        </p>
      </div>

    
      <div>
        <p className="text-sm mb-3 text-gray-400">Product Images</p>
        <div className="flex gap-4">
          {[image1, image2, image3, image4].map((img, i) => (
            <label key={i}>
              <img
                src={!img ? assets.upload_area : URL.createObjectURL(img)}
                className="w-20 h-20 object-cover rounded-xl border border-white/10 cursor-pointer hover:border-white/30 transition"
              />
              <input
                hidden
                type="file"
                onChange={(e) =>
                  [setImage1, setImage2, setImage3, setImage4][i](
                    e.target.files[0]
                  )
                }
              />
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm mb-2 text-gray-400">Product Name</p>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full max-w-xl bg-black border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-white/30"
          placeholder="Type product name"
          required
        />
      </div>

 
      <div>
        <p className="text-sm mb-2 text-gray-400">Product Description</p>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full max-w-xl bg-black border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-white/30 min-h-[120px]"
          placeholder="Write product description"
          required
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-xl">
        <div>
          <p className="text-sm mb-2 text-gray-400">Category</p>
          <select
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-white outline-none"
          >
            <option>Men</option>
            <option>Women</option>
            <option>Kids</option>
          </select>
        </div>

        <div>
          <p className="text-sm mb-2 text-gray-400">Sub Category</p>
          <select
            onChange={(e) => setSubCategory(e.target.value)}
            className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-white outline-none"
          >
            <option>Topwear</option>
            <option>Bottomwear</option>
            <option>Winterwear</option>
          </select>
        </div>

        <div>
          <p className="text-sm mb-2 text-gray-400">Price</p>
          <input
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            type="number"
            placeholder="₹"
            className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-white outline-none"
          />
        </div>
      </div>

      <div>
        <p className="text-sm mb-3 text-gray-400">Available Sizes</p>
        <div className="flex gap-3 flex-wrap">
          {["S", "M", "L", "XL", "XXL"].map((s) => (
            <div
              key={s}
              onClick={() =>
                setSizes((prev) =>
                  prev.includes(s)
                    ? prev.filter((item) => item !== s)
                    : [...prev, s]
                )
              }
              className={sizeButton(s)}
            >
              {s}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={bestseller}
          onChange={() => setBestseller((prev) => !prev)}
          className="accent-white"
        />
        <label className="text-sm text-gray-300 cursor-pointer">
          Mark as Bestseller
        </label>
      </div>

      <button
        type="submit"
        className="mt-6 bg-white text-black px-10 py-3 rounded-full text-sm font-medium hover:bg-gray-200 transition"
      >
        Add Product
      </button>
    </form>
  );
};

export default Add;
