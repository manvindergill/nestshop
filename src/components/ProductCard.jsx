export default function ProductCard() {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 group max-w-sm">
      
      {/* Image */}
      <div className="relative overflow-hidden bg-gray-100">
        
        <img
          src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
          alt="product"
          className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
        />

        {/* Discount Badge */}
        <div className="absolute top-4 left-4 bg-red-500 text-white text-sm font-semibold px-4 py-1 rounded-full">
          30% OFF
        </div>

      </div>

      {/* Content */}
      <div className="p-5">
        
        {/* Title */}
        <h2 className="text-xl font-semibold text-gray-800 line-clamp-1">
          Premium Oversized T Shirt
        </h2>

        {/* Price */}
        <div className="flex items-center gap-3 mt-3">
          
          <span className="text-2xl font-bold text-black">
            ₹799
          </span>

          <span className="text-gray-400 line-through text-lg">
            ₹1199
          </span>

        </div>

        {/* Description */}
        <p className="text-gray-500 text-sm leading-6 mt-3">
          Soft premium cotton oversized t shirt with modern fit and stylish design.
        </p>

        {/* Button */}
        <button className="w-full bg-black hover:bg-green-700 cursor-pointer text-white py-3 rounded-2xl mt-5 text-lg font-medium transition duration-300 ">
          Add To Cart
        </button>

      </div>
    </div>
  );
}