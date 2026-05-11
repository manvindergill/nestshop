import {
  Flame,
  Star,
  ShoppingBag,
  Timer,
  Truck,
  ShieldCheck,
} from "lucide-react";
import { useContext } from "react";
import { StoreContext } from "../context/Context";

function Deals() {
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

  const discountedPrice = (
    product.price -
    (product.price * product.discountPercentage) / 100
  ).toFixed(2);

  return (
    <section className="bg-[#f5f5f5] min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* TOP HEADING */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-red-100 text-red-600 px-6 py-3 rounded-full font-semibold">
            <Flame size={22} />
            Hot Deal Of The Day
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mt-8 leading-tight">
            Limited Time
            <br />
            Beauty Deal
          </h1>

          <p className="text-gray-500 text-lg max-w-2xl mx-auto mt-6 leading-8">
            Grab this premium beauty product at an exclusive discounted price.
            Limited stock available with fast shipping.
          </p>
        </div>

        {/* DEAL CARD */}
        <div className="bg-white rounded-[40px] overflow-hidden shadow-sm">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* LEFT IMAGE */}
            <div className="relative bg-pink-50 p-10">
              {/* DEAL TAG */}
              <div className="absolute top-8 left-8 bg-red-500 text-white px-6 py-3 rounded-full font-semibold text-lg">
                {Math.floor(product.discountPercentage)}% OFF
              </div>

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
                <Flame size={20} />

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
                <span className="text-6xl font-bold text-red-500">
                  ₹{discountedPrice}
                </span>

                <span className="text-3xl text-gray-400 line-through">
                  ₹{product.price}
                </span>
              </div>

              {/* STOCK */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold">Stock Available</span>

                  <span className="text-green-600 font-semibold">
                    {product.stock} Left
                  </span>
                </div>

                {/* BAR */}
                <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div className="bg-green-500 h-full w-[80%] rounded-full"></div>
                </div>
              </div>

              {/* TIMER */}
              <div className="flex flex-wrap gap-5 mt-10">
                <div className="bg-black text-white px-6 py-5 rounded-2xl text-center">
                  <h3 className="text-3xl font-bold">12</h3>

                  <p className="text-sm text-gray-300 mt-2">Hours</p>
                </div>

                <div className="bg-black text-white px-6 py-5 rounded-2xl text-center">
                  <h3 className="text-3xl font-bold">45</h3>

                  <p className="text-sm text-gray-300 mt-2">Minutes</p>
                </div>

                <div className="bg-black text-white px-6 py-5 rounded-2xl text-center">
                  <h3 className="text-3xl font-bold">18</h3>

                  <p className="text-sm text-gray-300 mt-2">Seconds</p>
                </div>
              </div>

              {/* BUTTON */}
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
                className="w-full bg-black hover:bg-zinc-800 text-white py-5 rounded-2xl mt-12 text-xl font-semibold transition duration-300 flex items-center justify-center gap-3"
              >
                <ShoppingBag size={24} />
                Add To Cart
              </button>
            </div>
          </div>
        </div>

        {/* FEATURES */}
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

            <h2 className="text-3xl font-bold mt-8">Product Warranty</h2>

            <p className="text-gray-500 leading-8 mt-4">
              {product.warrantyInformation}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Deals;
