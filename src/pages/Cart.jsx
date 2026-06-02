import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../context/Context";

function CartPage() {
  const { cart, removeItem, changeQty, total } = useContext(StoreContext);

  const cartItems = [
    {
      id: 1,
      title: "Running Shoes",
      price: 2500,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
  ];

  return (
    <div className="bg-[#f5f5f5] min-h-screen py-14 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex items-center gap-4 mb-12">
          <div className="bg-black text-white p-4 rounded-2xl">
            <ShoppingBag size={32} />
          </div>

          <div>
            <h1 className="text-5xl font-bold">Shopping Cart</h1>

            <p className="text-gray-500 mt-2">
              You have {cartItems.length} items in your cart
            </p>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-3 gap-10">
          {/* LEFT CART ITEMS */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => {
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition duration-300"
                >
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    {/* Image */}
                    <div className="bg-gray-100 rounded-3xl p-5">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-40 h-40 object-cover rounded-2xl"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 w-full">
                      <h2 className="text-3xl font-bold">{item.title}</h2>

                      <p className="text-gray-500 mt-3 text-lg">
                        {item.description}
                      </p>

                      <div className="flex items-center gap-4 mt-6">
                        <span className="text-4xl font-bold">
                          ₹{item.price}
                        </span>

                        <span className="text-gray-400 line-through text-xl">
                          ₹{item.price + 100}
                        </span>
                      </div>
                    </div>

                    {/* Right Actions */}
                    <div className="flex flex-col items-center gap-6">
                      {/* Quantity */}
                      <div className="flex items-center gap-4 bg-gray-100 rounded-2xl p-2">
                        <button
                          onClick={() => changeQty("dec", item.id)}
                          className="bg-white hover:bg-black hover:text-white transition w-12 h-12 rounded-xl flex items-center justify-center"
                        >
                          <Minus size={18} />
                        </button>

                        <span className="text-2xl font-bold w-8 text-center">
                          {item.qty}
                        </span>

                        <button
                          onClick={() => changeQty("inc", item.id)}
                          className="bg-white hover:bg-black hover:text-white transition w-12 h-12 rounded-xl flex items-center justify-center"
                        >
                          <Plus size={18} />
                        </button>
                      </div>

                      {/* Total */}
                      <div className="text-3xl font-bold">
                        ₹{(item.price * item.qty).toFixed(2)}
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="flex items-center gap-2 text-red-500 hover:text-red-700 transition"
                      >
                        <Trash2 size={18} />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT SUMMARY */}
          <div className="bg-white rounded-3xl p-8 shadow-sm h-fit sticky top-10">
            <h2 className="text-3xl font-bold mb-8">Order Summary</h2>

            {/* Summary Items */}
            <div className="space-y-5">
              <div className="flex items-center justify-between text-lg">
                <span className="text-gray-500">Subtotal</span>

                <span className="font-semibold">₹{total.toFixed(2)}</span>
              </div>

              <div className="flex items-center justify-between text-lg">
                <span className="text-gray-500">Shipping</span>

                <span className="font-semibold text-green-600">Free</span>
              </div>

              {/* <div className="flex items-center justify-between text-lg">
                <span className="text-gray-500">Discount</span>

                <span className="font-semibold text-red-500">-₹300</span>
              </div> */}
            </div>

            {/* Divider */}
            <div className="border-t my-8"></div>

            {/* Total */}
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold">Total: ${total.toFixed(2)}</h3>

              <span className="text-4xl font-bold">₹{total.toFixed(2)}</span>

              {/* <span className="text-4xl font-bold">₹{total > 100 ? total - 100 : total}</span> */}
            </div>

            {/* Checkout */}
                <Link to="/checkout">
                   <button className="w-full bg-black hover:bg-zinc-800 text-white py-5 rounded-2xl mt-10 text-xl font-semibold transition duration-300">
              Proceed To Checkout
            </button>

                </Link>
            {/* Continue Shopping */}
            <Link to="/shop">
              <button className="w-full border border-black hover:bg-black hover:text-white py-5 rounded-2xl mt-4 text-xl font-semibold transition duration-300">
                Continue Shopping
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
