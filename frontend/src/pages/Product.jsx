import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import RelatedProducts from "../components/RelatedProducts";

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);

  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");

  useEffect(() => {
    const found = products.find((item) => item._id === productId);
    if (found) {
      setProductData(found);
      setImage(found.image[0]);
    }
  }, [productId, products]);

  if (!productData) return <div className="opacity-0"></div>;

  return (
    <section className="bg-black pt-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Product Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
          
          {/* Image Gallery (Primary Focus) */}
          <div className="order-1">
            <div className="relative mb-6">
              <div className="absolute -inset-6 bg-gradient-to-tr from-white/10 to-transparent blur-3xl rounded-full"></div>
              <img
                src={image}
                alt={productData.name}
                className="relative w-full rounded-2xl shadow-2xl"
              />
            </div>

            <div className="flex gap-3 overflow-x-auto">
              {productData.image.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  onClick={() => setImage(img)}
                  className={`w-20 h-24 object-cover rounded-xl cursor-pointer border ${
                    img === image
                      ? "border-white"
                      : "border-white/10 hover:border-white/30"
                  }`}
                  alt=""
                />
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="order-2 space-y-8">
            <div>
              <p className="text-xs tracking-[0.35em] uppercase text-gray-500 mb-3">
                Premium Selection
              </p>
              <h1 className="text-3xl md:text-4xl font-semibold text-white">
                {productData.name}
              </h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 text-sm text-gray-400">
              {[1, 2, 3, 4].map((i) => (
                <img key={i} src={assets.star_icon} className="w-4" alt="" />
              ))}
              <img src={assets.star_dull_icon} className="w-4" alt="" />
              <span className="ml-2">(122 reviews)</span>
            </div>

            {/* Price */}
            <p className="text-3xl font-medium text-white">
              {currency}
              {productData.price}
            </p>

            {/* Description */}
            <p className="text-sm text-gray-400 leading-relaxed max-w-md">
              {productData.description}
            </p>

            {/* Size Selection */}
            <div>
              <p className="text-sm text-gray-300 mb-3">Select Size</p>
              <div className="flex gap-3">
                {productData.sizes.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setSize(item)}
                    className={`px-4 py-2 rounded-full text-sm border transition ${
                      size === item
                        ? "border-white text-white"
                        : "border-white/20 text-gray-400 hover:border-white/40"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => addToCart(productId, size)}
              className="mt-6 bg-white text-black px-10 py-3 rounded-full text-sm font-medium hover:bg-gray-200 transition"
            >
              Add to Cart
            </button>

            {/* Guarantees */}
            <div className="pt-6 border-t border-white/10 text-sm text-gray-400 space-y-2">
              <p>✔ 100% Original product</p>
              <p>✔ Cash on delivery available</p>
              <p>✔ 7-day easy returns</p>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="max-w-3xl mb-28">
          <p className="text-xs tracking-[0.35em] uppercase text-gray-500 mb-4">
            Details
          </p>
          <h2 className="text-2xl font-medium text-white mb-6">
            Product Information
          </h2>
          <div className="text-sm text-gray-400 space-y-4 leading-relaxed">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum
              tempora delectus earum nesciunt itaque natus aperiam consequuntur.
            </p>
            <p>
              Qui debitis repudiandae, voluptatibus quas iure hic animi eveniet
              temporibus dolor ad reiciendis.
            </p>
          </div>
        </div>

        {/* Related Products */}
        <RelatedProducts
          category={productData.category}
          subCategory={productData.subCategory}
        />
      </div>
    </section>
  );
};

export default Product;
