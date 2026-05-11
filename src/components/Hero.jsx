export default function Hero({
  title,
  subtitle,
  buttonText,
  image,
}) {
  return (
    <section className="bg-[#f5f5f5] min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-14 items-center">
        
        {/* Left Content */}
        <div>
          <p className="text-green-600 font-semibold tracking-widest uppercase mb-4">
            New Collections 2026
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-black">
            {title}
          </h1>

          <p className="text-gray-600 text-lg leading-9 mt-8 max-w-xl">
            {subtitle}
          </p>

          <div className="flex items-center gap-5 mt-10">
            
            <button className="bg-black hover:bg-zinc-800 text-white px-8 py-4 rounded-2xl text-lg font-medium transition duration-300">
              {buttonText}
            </button>

            <button className="border border-black px-8 py-4 rounded-2xl text-lg font-medium hover:bg-black hover:text-white transition duration-300">
              Explore
            </button>

          </div>

          {/* Stats */}
          <div className="flex items-center gap-12 mt-14">
            
            <div>
              <h2 className="text-3xl font-bold">
                10K+
              </h2>

              <p className="text-gray-500 mt-1">
                Happy Customers
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">
                500+
              </h2>

              <p className="text-gray-500 mt-1">
                Premium Products
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">
                24/7
              </h2>

              <p className="text-gray-500 mt-1">
                Support
              </p>
            </div>

          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          
          {/* Background Circle */}
          <div className="absolute inset-0 bg-green-200 rounded-full blur-3xl opacity-40"></div>

          <img
            src={image}
            alt="hero"
            className="relative z-10 w-full max-w-2xl mx-auto drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}