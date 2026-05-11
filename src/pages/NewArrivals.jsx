import {
  Sparkles,
  Star,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Heart,
} from "lucide-react";
import { useContext } from "react";
import { StoreContext } from "../context/Context";

function NewArrivals() {
  const { addtocart } = useContext(StoreContext);

  const product = {
    id: 1,
    title: "Essence Mascara Lash Princess",
    description:
      "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
    category: "beauty",
    price: 9.99,
    discountPercentage: 10.48,
    rating: 2.56,
    stock: 99,
    brand: "Essence",
    warrantyInformation: "1 week warranty",
    shippingInformation: "Ships in 3-5 business days",
    availabilityStatus: "In Stock",
    reviews: [
      {
        rating: 3,
        comment: "Would not recommend!",
        reviewerName: "Eleanor Collins",
      },

      {
        rating: 4,
        comment: "Very satisfied!",
        reviewerName: "Lucas Gordon",
      },

      {
        rating: 5,
        comment: "Highly impressed!",
        reviewerName: "Eleanor Collins",
      },
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
  };

  return (
    <section className="bg-[#f5f5f5] min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* TOP HEADING */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-green-100 text-green-700 px-6 py-3 rounded-full font-semibold">
            <Sparkles size={22} />
            Fresh Arrival
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mt-8 leading-tight">
            New Beauty
            <br />
            Collection
          </h1>

          <p className="text-gray-500 text-lg max-w-2xl mx-auto mt-6 leading-8">
            Discover the latest premium beauty essentials with modern formulas,
            elegant design, and top rated quality.
          </p>
        </div>

        {/* MAIN PRODUCT */}
        <div className="bg-white rounded-[40px] overflow-hidden shadow-sm">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* LEFT IMAGE */}
            <div className="relative bg-pink-50 p-10">
              {/* NEW TAG */}
              <div className="absolute top-8 left-8 bg-green-500 text-white px-6 py-3 rounded-full font-semibold text-lg">
                NEW
              </div>

              {/* WISHLIST */}
              <button className="absolute top-8 right-8 bg-white w-14 h-14 rounded-full flex items-center justify-center shadow-sm hover:bg-pink-100 transition">
                <Heart size={24} className="text-pink-500" />
              </button>

              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full max-w-lg mx-auto hover:scale-105 transition duration-500"
              />
            </div>

            {/* RIGHT CONTENT */}
            <div className="p-10 md:p-14">
              {/* CATEGORY */}
              <div className="inline-flex items-center gap-3 bg-pink-100 text-pink-700 px-5 py-3 rounded-full font-semibold">
                <Sparkles size={20} />

                {product.category}
              </div>

              {/* TITLE */}
              <h1 className="text-5xl font-bold leading-tight mt-8">
                {product.title}
              </h1>

              {/* BRAND */}
              <p className="text-gray-500 text-lg mt-5">
                Brand:
                <span className="text-black font-semibold ml-2">
                  {product.brand}
                </span>
              </p>

              {/* DESCRIPTION */}
              <p className="text-gray-500 text-lg leading-9 mt-8">
                {product.description}
              </p>

              {/* RATING */}
              <div className="flex items-center gap-3 mt-8">
                <Star size={22} className="fill-yellow-400 text-yellow-400" />

                <span className="text-xl font-semibold">{product.rating}</span>

                <span className="text-gray-400">
                  ({product.reviews.length} Reviews)
                </span>
              </div>

              {/* PRICE */}
              <div className="flex items-center gap-5 mt-10">
                <span className="text-6xl font-bold">₹{product.price}</span>

                <span className="text-3xl text-gray-400 line-through">
                  ₹
                  {(
                    product.price +
                    (product.price * product.discountPercentage) / 100
                  ).toFixed(2)}
                </span>
              </div>

              {/* STOCK */}
              <div className="mt-6 inline-flex bg-green-100 text-green-700 px-6 py-3 rounded-full text-lg font-semibold">
                {product.availabilityStatus}
              </div>

              {/* BUTTONS */}
              <div className="flex flex-wrap gap-5 mt-12">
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
                  className="flex-1 bg-black hover:bg-zinc-800 text-white py-5 rounded-2xl text-xl font-semibold transition duration-300 flex items-center justify-center gap-3"
                >
                  <ShoppingBag size={24} />
                  Add To Cart
                </button>

                <button className="bg-pink-100 hover:bg-pink-200 text-pink-700 px-8 rounded-2xl transition">
                  <Heart size={28} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* EXTRA FEATURES */}
        <div className="grid lg:grid-cols-2 gap-8 mt-16">
          {/* SHIPPING */}
          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <div className="bg-green-100 text-green-700 w-16 h-16 rounded-2xl flex items-center justify-center">
              <Truck size={30} />
            </div>

            <h2 className="text-3xl font-bold mt-8">Fast Shipping</h2>

            <p className="text-gray-500 leading-8 mt-4">
              {product.shippingInformation}
            </p>
          </div>

          {/* WARRANTY */}
          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <div className="bg-blue-100 text-blue-700 w-16 h-16 rounded-2xl flex items-center justify-center">
              <ShieldCheck size={30} />
            </div>

            <h2 className="text-3xl font-bold mt-8">Warranty Included</h2>

            <p className="text-gray-500 leading-8 mt-4">
              {product.warrantyInformation}
            </p>
          </div>
        </div>

        {/* REVIEWS */}
        <div className="mt-20">
          <div className="mb-12">
            <p className="text-green-600 font-semibold uppercase tracking-widest">
              Customer Reviews
            </p>

            <h2 className="text-5xl font-bold mt-4">Loved By Customers</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {product.reviews.map((review, index) => {
              return (
                <div key={index} className="bg-white rounded-3xl p-8 shadow-sm">
                  {/* STARS */}
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => {
                      return (
                        <Star
                          key={star}
                          size={20}
                          className={`${
                            star <= review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      );
                    })}
                  </div>

                  {/* COMMENT */}
                  <p className="text-gray-500 text-lg leading-8 mt-6">
                    "{review.comment}"
                  </p>

                  {/* USER */}
                  <div className="mt-8">
                    <h3 className="text-2xl font-bold">
                      {review.reviewerName}
                    </h3>

                    <p className="text-gray-400 mt-2">Verified Customer</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default NewArrivals;
