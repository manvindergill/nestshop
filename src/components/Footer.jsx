export default function Footer() {
  return (
    <>
      {/* Font Awesome CDN */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
      />

      <footer className="bg-[#f5f5f5] mt-20">
        <div className="max-w-7xl mx-auto px-6 py-20">

          {/* Top Footer */}
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-14">

            {/* About */}
            <div>
              <p className="text-3xl font-bold mb-6">
                ShopMate
              </p>

              <p className="text-gray-800    text-[18px]">
                Your one-stop destination for quality products at the best prices.
                Fast delivery, secure payments, and 24/7 support.
              </p>
            </div>

            {/* Links */}
            <div>
              <ul className="space-y-6 text-[20px] text-black">
                <li>
                  <a href="#" className="hover:text-green-500 transition">
                    Home
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-green-500 transition">
                    Shop
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-green-500 transition">
                    Categories
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-green-500 transition">
                    Offers
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <ul className="space-y-6 text-[20px] text-black">
                <li>
                  <a href="#" className="hover:text-green-500 transition">
                    Contact Us
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-green-500 transition">
                    Return Policy
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-green-500 transition">
                    Shipping Info
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-green-500 transition">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <p className="text-[20px] leading-10 text-black mb-8">
                Get updates about new products and special offers.
              </p>

              {/* Input */}
              <div className="flex items-center mb-10">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-transparent border-b border-gray-400 outline-none py-3 text-[18px]"
                />

                <button className="bg-green-500 hover:bg-green-600 transition px-8 py-4 rounded-2xl text-black text-[18px] font-medium ml-4">
                  Join
                </button>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-8 text-3xl">

                <i className="fa-brands fa-facebook-f cursor-pointer hover:text-green-500 transition"></i>

                <i className="fa-brands fa-twitter cursor-pointer hover:text-green-500 transition"></i>

                <i className="fa-brands fa-instagram cursor-pointer hover:text-green-500 transition"></i>

                <i className="fa-brands fa-linkedin cursor-pointer hover:text-green-500 transition"></i>

              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-gray-400 mt-20 pt-10 text-center">
            <p className="text-[20px] text-black">
              © 2026 ShopMate. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}