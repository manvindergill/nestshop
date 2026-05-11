import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { Link, useParams } from "react-router-dom";
import ProductCardSkeleton from "../components/ProductSkeleton";

function Shop() {
  const { slug } = useParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // PRODUCTS API
  function getProducts() {

    setLoading(true);

    let api = "https://dummyjson.com/products";

    if (slug) {
      api = `https://dummyjson.com/products/category/${slug}`;
    }

    axios
      .get(api)
      .then((response) => {
        setProducts(response.data.products);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  // CATEGORIES API
  function getCategories() {
    axios
      .get("https://dummyjson.com/products/categories")
      .then((response) => {
        setCategories(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  // GET CATEGORIES
  useEffect(() => {
    getCategories();
  }, []);

  // GET PRODUCTS
  useEffect(() => {
    getProducts();
  }, [slug]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      <div className="grid lg:grid-cols-4 gap-8">

        {/* LEFT SIDEBAR */}
        <ul className="p-6 h-fit">

          {/* ALL PRODUCTS */}
          <Link to="/shop">
            <li className="bg-green-500 hover:bg-green-900 cursor-pointer hover:-translate-x-2 duration-200 mb-3 text-white font-medium px-6 py-3 rounded-xl">
              All
            </li>
          </Link>

          {/* CATEGORIES */}
          {categories.map((cat, index) => {
            return (
              <Link key={index} to={`/shop/${cat.slug}`}>
                <li className="bg-green-500 hover:bg-green-900 cursor-pointer hover:-translate-x-2 duration-200 mb-3 text-white font-medium px-6 py-3 rounded-xl">
                  {cat.name}
                </li>
              </Link>
            );
          })}
        </ul>

        {/* RIGHT PRODUCTS */}
        <div className="lg:col-span-3">

          <div className="grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">

            {loading
              ? [1, 2, 3, 4, 5, 6].map((item, index) => (
                  <ProductCardSkeleton key={index} />
                ))
              : products.map((data) => {
                  return (
                    <ProductCard
                      key={data.id}
                      id={data.id}
                      manvindergill={data}
                    />
                  );
                })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Shop;