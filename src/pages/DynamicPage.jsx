import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  Star,
  ShoppingCart,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";

import { StoreContext } from "../context/Context";

function DynamicPage() {
  const { addtocart } = useContext(StoreContext);

  const { id } = useParams();

  const [product, setProduct] = useState({});

  function getProduct() {
    axios
      .get(`https://dummyjson.com/products/${id}`)

      .then((response) => {
        setProduct(response.data);
      })

      .catch((error) => {
        console.log(error);
        setProduct({});
      });
  }

  useEffect(() => {
    getProduct();
  }, [id]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-14">
      <div className="grid lg:grid-cols-2 gap-14">
        {/* LEFT SIDE */}
        <div>
          {/* Main Image */}
          <div className="bg-gray-100 rounded-3xl p-10 relative overflow-hidden">
            {/* Discount */}
            <div className="absolute top-5 left-5 bg-red-500 text-white px-5 py-2 rounded-full font-semibold">
              {Math.floor(product.discountPercentage || 0)}% OFF
            </div>

            {/* Stock */}
            <div className="absolute top-5 right-5 bg-green-500 text-white px-5 py-2 rounded-full font-semibold">
              {product.availabilityStatus}
            </div>

            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-125 object-contain hover:scale-105 transition duration-500"
            />
          </div>

          {/* Extra Images */}
          <div className="grid grid-cols-4 gap-4 mt-6">
            {product.images?.map((image, index) => {
              return (
                <div
                  key={index}
                  className="bg-gray-100 rounded-2xl p-3 cursor-pointer hover:border-2 hover:border-black transition"
                >
                  <img
                    src={image}
                    alt=""
                    className="w-full h-24 object-contain"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div>
          {/* Category */}
          <p className="text-green-600 uppercase font-semibold tracking-widest">
            {product.category}
          </p>

          {/* Title */}
          <h1 className="text-5xl font-bold mt-4 leading-tight">
            {product.title}
          </h1>

          {/* Brand */}
          <p className="text-gray-500 text-xl mt-4">Brand: {product.brand}</p>

          {/* Rating */}
          <div className="flex items-center gap-3 mt-6">
            <div className="flex items-center gap-1 text-yellow-500">
              <Star fill="currentColor" size={22} />
            </div>

            <span className="text-xl font-semibold">{product.rating}</span>

            <span className="text-gray-400">
              ({product.reviews?.length || 0} Reviews)
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-lg leading-9 mt-8">
            {product.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-3 mt-8">
            {product.tags?.map((tag, index) => {
              return (
                <span
                  key={index}
                  className="bg-gray-100 px-4 py-2 rounded-full text-sm font-medium"
                >
                  #{tag}
                </span>
              );
            })}
          </div>

          {/* Price */}
          <div className="flex items-center gap-5 mt-10">
            <span className="text-5xl font-bold text-black">
              ${product.price}
            </span>

            <span className="text-2xl text-gray-400 line-through">
              $
              {(
                (product.price || 0) +
                ((product.price || 0) * (product.discountPercentage || 0)) / 100
              ).toFixed(2)}
            </span>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-5 mt-10">
            <div className="flex items-center border rounded-2xl overflow-hidden">
              <button className="px-5 py-3 text-2xl hover:bg-gray-100">
                -
              </button>

              <span className="px-6 text-lg font-medium">1</span>

              <button className="px-5 py-3 text-2xl hover:bg-gray-100">
                +
              </button>
            </div>

            <span className="text-gray-500">
              {product.stock} items available
            </span>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 mt-12">
            <button
              onClick={() => {
                addtocart({
                  title: product.title,
                  id: product.id,
                  price: product.price,
                  image: product.thumbnail,
                  description: product.description,
                });
              }}
              className="flex items-center justify-center gap-3 bg-black hover:bg-red-500 text-white px-10 py-5 rounded-2xl text-lg font-medium transition duration-300"
            >
              <ShoppingCart size={22} />
              Add To Cart
            </button>

            <button className="border border-black hover:bg-black hover:text-white px-10 py-5 rounded-2xl text-lg font-medium transition duration-300">
              Buy Now
            </button>
          </div>

          {/* Product Info */}
          <div className="grid md:grid-cols-3 gap-5 mt-14">
            <div className="bg-gray-100 rounded-2xl p-5 text-center">
              <Truck className="mx-auto mb-3" size={32} />

              <h3 className="font-semibold">Shipping</h3>

              <p className="text-gray-500 text-sm mt-2">
                {product.shippingInformation}
              </p>
            </div>

            <div className="bg-gray-100 rounded-2xl p-5 text-center">
              <ShieldCheck className="mx-auto mb-3" size={32} />

              <h3 className="font-semibold">Warranty</h3>

              <p className="text-gray-500 text-sm mt-2">
                {product.warrantyInformation}
              </p>
            </div>

            <div className="bg-gray-100 rounded-2xl p-5 text-center">
              <RotateCcw className="mx-auto mb-3" size={32} />

              <h3 className="font-semibold">Return</h3>

              <p className="text-gray-500 text-sm mt-2">
                {product.returnPolicy}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-24">
        <h2 className="text-4xl font-bold mb-10">Customer Reviews</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {product.reviews?.map((review, index) => {
            return (
              <div key={index} className="bg-gray-100 rounded-3xl p-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">
                    {review.reviewerName}
                  </h3>

                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star fill="currentColor" size={18} />

                    <span className="text-black">{review.rating}</span>
                  </div>
                </div>

                <p className="text-gray-600 leading-8 mt-5">{review.comment}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default DynamicPage;
