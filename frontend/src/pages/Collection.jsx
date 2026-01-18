import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import ProductItem from "../components/ProductItem";

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);

  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relevant");

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setCategory((prev) => [...prev, e.target.value]);
    }
  };

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setSubCategory((prev) => [...prev, e.target.value]);
    }
  };

  const applyFilter = () => {
    let productsCopy = products.slice();

    if (showSearch && search) {
      productsCopy = productsCopy.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        category.includes(item.category),
      );
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        subCategory.includes(item.subCategory),
      );
    }

    setFilterProducts(productsCopy);
  };

  const sortProduct = () => {
    let fpCopy = filterProducts.slice();

    switch (sortType) {
      case "low-high":
        setFilterProducts(fpCopy.sort((a, b) => a.price - b.price));
        break;
      case "high-low":
        setFilterProducts(fpCopy.sort((a, b) => b.price - a.price));
        break;
      default:
        applyFilter();
        break;
    }
  };

  useEffect(() => {
    applyFilter();
  }, [category, subCategory, search, showSearch, products]);

  useEffect(() => {
    sortProduct();
  }, [sortType]);

  return (
    <section className="bg-black min-h-screen pt-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-12">
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-gray-500 mb-3">
              Shop
            </p>
            <h1 className="text-3xl md:text-4xl font-semibold text-white">
              All <span className="text-gray-400">Collections</span>
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFilter(true)}
              className="flex items-center gap-2 border border-white/20 px-4 py-2 rounded-full text-sm text-gray-300 hover:border-white/40 transition"
            >
              Filters
              <img src={assets.dropdown_icon} className="h-3 invert" alt="" />
            </button>

            <select
              onChange={(e) => setSortType(e.target.value)}
              className="bg-[#0d0d0d] border border-white/20 text-sm text-gray-300 px-4 py-2 rounded-full outline-none"
            >
              <option value="relevant">Sort: Relevant</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filterProducts.map((item) => (
            <ProductItem
              key={item._id}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          ))}
        </div>
      </div>

      {/* Filter Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-black/80 backdrop-blur-sm transition ${
          showFilter ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="absolute right-0 top-0 h-full w-80 bg-[#0d0d0d] border-l border-white/10 p-6 overflow-y-auto">
          <div className="flex justify-between">
            <div className="mt-16">
              {/* Category */}
              <div className="mb-10">
                <p className="text-sm font-medium text-white mb-4">Category</p>
                <div className="flex flex-col gap-3 text-sm text-gray-400">
                  {["Men", "Women", "Kids"].map((item) => (
                    <label key={item} className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        value={item}
                        onChange={toggleCategory}
                        className="accent-white"
                      />
                      {item}
                    </label>
                  ))}
                </div>
              </div>

              {/* Type */}
              <div>
                <p className="text-sm font-medium text-white mb-4">Type</p>
                <div className="flex flex-col gap-3 text-sm text-gray-400">
                  {["Topwear", "Bottomwear", "Winterwear"].map((item) => (
                    <label key={item} className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        value={item}
                        onChange={toggleSubCategory}
                        className="accent-white"
                      />
                      {item}
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowFilter(false)}
              className="text-gray-400 sticky h-10 rounded text-sm hover:text-white mt-14"
            >
              ✕
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Collection;
