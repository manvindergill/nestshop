import { Menu, Search, ShoppingCart, User, Heart } from "lucide-react";
import { useContext, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { StoreContext } from "../context/Context";

export default function Header() {
  const location = useLocation();
  const { cart } = useContext(StoreContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const pages = [
    {
      title: "home",
      path: "/",
    },
    {
      title: "categories",
      path: "/categories",
    },
    {
      title: "contact",
      path: "/contact",
    },
    {
      title: "deals",
      path: "/deals",
    },
    {
      title: "newarrivals",
      path: "/newarrivals",
    },
    {
      title: "shop",
      path: "/shop",
    },
  ];

  return (
    <header className="w-full border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Header */}
        <div className="flex items-center justify-between h-16">
          {/* Left */}
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Menu size={26} />
            </button>

            <h1 className="text-2xl font-bold tracking-wide">
              Shop<span className="text-blue-600">Nest</span>
            </h1>
          </div>

          {/* Search */}
          <div className="hidden md:flex items-center flex-1 max-w-2xl mx-10">
            <div className="w-full flex items-center bg-gray-100 rounded-full px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 transition">
              <Search size={20} className="text-gray-500" />

              <input
                type="text"
                placeholder="Search products..."
                className="w-full bg-transparent outline-none px-3 text-sm"
              />
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-5">
            {/* Wishlist */}
            <button className="relative hover:text-blue-600 transition">
              <Heart size={24} />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                2
              </span>
            </button>

            {/* Cart */}
            <Link to="/cart">
              <button className="relative hover:text-blue-600 transition">
                <ShoppingCart size={24} />
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                  {cart?.length || 0}
                </span>
              </button>
            </Link>

            {/* User */}
            <button className="hidden sm:flex items-center gap-2 border px-4 py-2 rounded-full hover:bg-gray-100 transition">
              <User size={18} />
              <span className="text-sm font-medium">Account</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="lg:hidden border-t py-4">
            <div className="flex flex-col gap-3">
              {pages.map((data, index) => {
                const active = location.pathname === data.path;

                return (
                  <Link
                    key={index}
                    to={data.path}
                    onClick={() => setMenuOpen(false)}
                    className={`capitalize px-3 py-2 rounded-md transition ${
                      active ? "bg-green-700 text-white" : "hover:bg-gray-100"
                    }`}
                  >
                    {data.title}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center justify-center gap-10 py-4 text-sm font-medium">
          {pages.map((data, index) => {
            const active = location.pathname === data.path;

            return (
              <Link
                key={index}
                to={data.path}
                className={`capitalize ${
                  active ? "bg-green-700 text-white p-2 rounded-2xl" : ""
                }`}
              >
                {data.title}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Search */}
        <div className="md:hidden pb-4">
          <div className="flex items-center bg-gray-100 rounded-full px-4 py-3">
            <Search size={20} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-transparent outline-none px-3 text-sm"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
