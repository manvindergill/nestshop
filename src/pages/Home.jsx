import axios from "axios";
import { useContext, useEffect, useState } from "react";
import {
  ArrowRight,
  ShoppingBag,
  Star,
  Truck,
  ShieldCheck,
  Headphones,
} from "lucide-react";
import { StoreContext } from "../context/Context";

function Home() {
  const [products, setProducts] = useState([]);

  const { addtocart } = useContext(StoreContext);

  // FETCH PRODUCTS
  function getProducts() {
    axios
      .get("https://dummyjson.com/products?limit=8")
      .then((response) => {
        // RANDOM PRODUCTS
        const shuffled = response.data.products.sort(() => 0.5 - Math.random());

        setProducts(shuffled);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <section className="bg-[#f5f5f5]">
      {/* HERO SECTION */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT */}
          <div>
            <p className="text-green-600 font-semibold tracking-widest uppercase">
              New Collection 2026
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mt-6">
              Discover
              <br />
              Premium Shopping
            </h1>

            <p className="text-gray-500 text-lg leading-9 mt-8 max-w-xl">
              Explore trending fashion, electronics, accessories, beauty
              products, and more with premium quality and best prices.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap items-center gap-5 mt-10">
              <button className="bg-black hover:bg-zinc-800 text-white px-8 py-5 rounded-2xl text-lg font-semibold transition duration-300 flex items-center gap-3">
                Shop Now
                <ArrowRight size={22} />
              </button>

              <button className="border border-black hover:bg-black hover:text-white transition px-8 py-5 rounded-2xl text-lg font-semibold">
                Explore More
              </button>
            </div>

            {/* STATS */}
            <div className="flex flex-wrap gap-10 mt-16">
              <div>
                <h2 className="text-4xl font-bold">10K+</h2>

                <p className="text-gray-500 mt-2">Happy Customers</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold">500+</h2>

                <p className="text-gray-500 mt-2">Premium Products</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold">24/7</h2>

                <p className="text-gray-500 mt-2">Customer Support</p>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <div className="absolute inset-0 bg-green-200 blur-3xl rounded-full opacity-40"></div>

            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
              alt="hero"
              className="relative z-10 rounded-[40px] shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* FEATURE 1 */}
          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <div className="bg-green-100 text-green-700 w-16 h-16 rounded-2xl flex items-center justify-center">
              <Truck size={30} />
            </div>

            <h2 className="text-3xl font-bold mt-8">Free Delivery</h2>

            <p className="text-gray-500 leading-8 mt-4">
              Fast and secure delivery on all orders across the country.
            </p>
          </div>

          {/* FEATURE 2 */}
          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <div className="bg-blue-100 text-blue-700 w-16 h-16 rounded-2xl flex items-center justify-center">
              <ShieldCheck size={30} />
            </div>

            <h2 className="text-3xl font-bold mt-8">Secure Payments</h2>

            <p className="text-gray-500 leading-8 mt-4">
              Trusted payment methods with complete purchase protection.
            </p>
          </div>

          {/* FEATURE 3 */}
          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <div className="bg-red-100 text-red-700 w-16 h-16 rounded-2xl flex items-center justify-center">
              <Headphones size={30} />
            </div>

            <h2 className="text-3xl font-bold mt-8">24/7 Support</h2>

            <p className="text-gray-500 leading-8 mt-4">
              Friendly customer support available anytime you need help.
            </p>
          </div>
        </div>
      </div>

      {/* TRENDING PRODUCTS */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        {/* HEADING */}
        <div className="flex items-center justify-between flex-wrap gap-5 mb-16">
          <div>
            <p className="text-green-600 font-semibold uppercase tracking-widest">
              Trending Products
            </p>

            <h2 className="text-5xl font-bold mt-4">Best Selling Items</h2>
          </div>

          <button className="border border-black hover:bg-black hover:text-white transition px-8 py-4 rounded-2xl text-lg font-semibold">
            View All
          </button>
        </div>

        {/* PRODUCTS */}
        <div className="grid xl:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-8">
          {products.map((item) => {
            return (
              <div
                key={item.id}
                className="bg-white rounded-[35px] overflow-hidden shadow-sm hover:shadow-2xl transition duration-300 group"
              >
                {/* IMAGE */}
                <div className="relative overflow-hidden bg-gray-100">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
                  />

                  {/* DISCOUNT */}
                  <div className="absolute top-5 left-5 bg-red-500 text-white px-5 py-2 rounded-full text-sm font-semibold">
                    {Math.floor(item.discountPercentage)}% OFF
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-7">
                  {/* CATEGORY */}
                  <p className="text-green-600 font-semibold uppercase text-sm">
                    {item.category}
                  </p>

                  {/* TITLE */}
                  <h2 className="text-2xl font-bold mt-3 line-clamp-1">
                    {item.title}
                  </h2>

                  {/* RATING */}
                  <div className="flex items-center gap-2 mt-4">
                    <Star
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />

                    <span className="font-semibold">{item.rating}</span>

                    <span className="text-gray-400">
                      ({item.reviews?.length || 0} Reviews)
                    </span>
                  </div>

                  {/* PRICE */}
                  <div className="flex items-center gap-4 mt-6">
                    <span className="text-4xl font-bold">₹{item.price}</span>

                    <span className="text-gray-400 line-through text-xl">
                      ₹
                      {(
                        item.price +
                        (item.price * item.discountPercentage) / 100
                      ).toFixed(2)}
                    </span>
                  </div>

                  {/* BUTTON */}
                  <button
                    onClick={() => {
                      addtocart({
                        title: item.title,
                        id: item.id,
                        price: item.price,
                        image: item.thumbnail,
                        description: item.description,
                      });
                    }}
                    className="w-full bg-black hover:bg-zinc-800 text-white py-5 rounded-2xl mt-8 text-lg font-semibold transition duration-300 flex items-center justify-center gap-3"
                  >
                    <ShoppingBag size={22} />
                    Add To Cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Home;
