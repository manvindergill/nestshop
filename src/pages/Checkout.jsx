import {
  CreditCard,
  Truck,
  ShieldCheck,
  MapPin,
  ChevronRight,
} from "lucide-react";

function Checkout() {
  return (
    <section className="bg-[#f5f5f5] min-h-screen py-14 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* TOP */}
        <div className="mb-12">
          <p className="text-green-600 font-semibold uppercase tracking-widest">
            Secure Payment
          </p>

          <h1 className="text-6xl font-bold mt-4">
            Checkout
          </h1>

          <p className="text-gray-500 text-lg mt-4">
            Complete your order with secure payment and fast delivery.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          
          {/* LEFT */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* SHIPPING ADDRESS */}
            <div className="bg-white rounded-[35px] p-8 shadow-sm">
              
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-black text-white w-14 h-14 rounded-2xl flex items-center justify-center">
                  <MapPin size={28} />
                </div>

                <div>
                  <h2 className="text-3xl font-bold">
                    Shipping Address
                  </h2>

                  <p className="text-gray-500 mt-1">
                    Enter your delivery information
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                
                <input
                  type="text"
                  placeholder="First Name"
                  className="bg-gray-100 rounded-2xl px-6 py-5 outline-none text-lg"
                />

                <input
                  type="text"
                  placeholder="Last Name"
                  className="bg-gray-100 rounded-2xl px-6 py-5 outline-none text-lg"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="bg-gray-100 rounded-2xl px-6 py-5 outline-none text-lg md:col-span-2"
                />

                <input
                  type="text"
                  placeholder="Phone Number"
                  className="bg-gray-100 rounded-2xl px-6 py-5 outline-none text-lg md:col-span-2"
                />

                <input
                  type="text"
                  placeholder="Street Address"
                  className="bg-gray-100 rounded-2xl px-6 py-5 outline-none text-lg md:col-span-2"
                />

                <input
                  type="text"
                  placeholder="City"
                  className="bg-gray-100 rounded-2xl px-6 py-5 outline-none text-lg"
                />

                <input
                  type="text"
                  placeholder="Postal Code"
                  className="bg-gray-100 rounded-2xl px-6 py-5 outline-none text-lg"
                />
              </div>
            </div>

            {/* PAYMENT */}
            <div className="bg-white rounded-[35px] p-8 shadow-sm">
              
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-black text-white w-14 h-14 rounded-2xl flex items-center justify-center">
                  <CreditCard size={28} />
                </div>

                <div>
                  <h2 className="text-3xl font-bold">
                    Payment Method
                  </h2>

                  <p className="text-gray-500 mt-1">
                    Secure encrypted payment
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                
                <input
                  type="text"
                  placeholder="Card Holder Name"
                  className="w-full bg-gray-100 rounded-2xl px-6 py-5 outline-none text-lg"
                />

                <input
                  type="text"
                  placeholder="Card Number"
                  className="w-full bg-gray-100 rounded-2xl px-6 py-5 outline-none text-lg"
                />

                <div className="grid md:grid-cols-2 gap-6">
                  
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="bg-gray-100 rounded-2xl px-6 py-5 outline-none text-lg"
                  />

                  <input
                    type="text"
                    placeholder="CVV"
                    className="bg-gray-100 rounded-2xl px-6 py-5 outline-none text-lg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div>
            
            <div className="bg-white rounded-[35px] p-8 shadow-sm sticky top-28">
              
              <h2 className="text-4xl font-bold mb-10">
                Order Summary
              </h2>

              {/* PRODUCT */}
              <div className="flex items-center gap-5 border-b pb-6">
                
                <div className="bg-gray-100 rounded-2xl p-4">
                  <img
                    src="https://cdn.dummyjson.com/product-images/fragrances/channel-no-5/thumbnail.webp"
                    alt="product"
                    className="w-24 h-24 object-contain"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-bold">
                    Chanel Coco Noir
                  </h3>

                  <p className="text-gray-500 mt-2">
                    Qty: 1
                  </p>

                  <p className="text-2xl font-bold mt-3">
                    ₹129.99
                  </p>
                </div>
              </div>

              {/* PRICE */}
              <div className="space-y-6 mt-8">
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-lg">
                    Subtotal
                  </span>

                  <span className="font-semibold text-xl">
                    ₹129.99
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-lg">
                    Shipping
                  </span>

                  <span className="font-semibold text-green-600 text-xl">
                    Free
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-lg">
                    Tax
                  </span>

                  <span className="font-semibold text-xl">
                    ₹10
                  </span>
                </div>
              </div>

              <div className="border-t my-8"></div>

              {/* TOTAL */}
              <div className="flex items-center justify-between">
                
                <h3 className="text-3xl font-bold">
                  Total
                </h3>

                <span className="text-5xl font-bold">
                  ₹139.99
                </span>
              </div>

              {/* BUTTON */}
              <button className="w-full bg-black hover:bg-zinc-800 text-white py-5 rounded-2xl mt-10 text-xl font-semibold transition duration-300 flex items-center justify-center gap-3">
                Place Order
                <ChevronRight size={24} />
              </button>

              {/* EXTRA */}
              <div className="space-y-5 mt-10">
                
                <div className="flex items-center gap-4 text-gray-600">
                  <Truck size={22} />
                  Fast Delivery Available
                </div>

                <div className="flex items-center gap-4 text-gray-600">
                  <ShieldCheck size={22} />
                  100% Secure Checkout
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Checkout;