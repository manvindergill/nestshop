function ProductCardSkeleton() {
  return (
    <div className="bg-gray-100 rounded-3xl overflow-hidden shadow-lg animate-pulse">

      {/* Image */}
      <div className="relative bg-gray-200 h-72">

        {/* Discount */}
        <div className="absolute top-4 left-4 w-24 h-8 bg-gray-300 rounded-full"></div>

        {/* Stock */}
        <div className="absolute top-4 right-4 w-20 h-7 bg-gray-300 rounded-full"></div>
      </div>

      {/* Content */}
      <div className="p-5">

        {/* Category */}
        <div className="w-20 h-4 bg-gray-300 rounded"></div>

        {/* Title */}
        <div className="w-full h-7 bg-gray-300 rounded mt-4"></div>

        {/* Brand */}
        <div className="w-36 h-5 bg-gray-300 rounded mt-4"></div>

        {/* Description */}
        <div className="space-y-3 mt-5">
          <div className="w-full h-4 bg-gray-300 rounded"></div>
          <div className="w-5/6 h-4 bg-gray-300 rounded"></div>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3 mt-6">

          <div className="w-28 h-10 bg-gray-300 rounded"></div>

          <div className="w-20 h-6 bg-gray-300 rounded"></div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-3 mt-6">

          <div className="w-5 h-5 bg-gray-300 rounded-full"></div>

          <div className="w-12 h-5 bg-gray-300 rounded"></div>

          <div className="w-24 h-5 bg-gray-300 rounded"></div>
        </div>

        {/* Button */}
        <div className="w-full h-16 bg-gray-300 rounded-2xl mt-8"></div>

      </div>
    </div>
  );
}

export default ProductCardSkeleton;