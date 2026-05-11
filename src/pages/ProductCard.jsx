import { useContext } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../context/Context";

function manvindergillCard({ manvindergill, id }) {
  const { addtocart } = useContext(StoreContext);

  return (
    <div className="bg-gray-100 text-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 group cursor-pointer">
      {/* Image */}
      <div className="relative bg-gray-100 overflow-hidden">
        <Link to={`/overview/${id}`}>
          <img
            src={manvindergill.thumbnail}
            alt={manvindergill.title}
            className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
          />
        </Link>

        {/* Discount */}
        <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
          {Math.floor(manvindergill.discountPercentage)}% OFF
        </div>

        {/* Stock */}
        <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs">
          {manvindergill.availabilityStatus}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category */}
        <p className="text-sm text-green-600 font-medium uppercase">
          {manvindergill.category}
        </p>

        {/* Title */}
        <h2 className="text-xl font-bold mt-2 line-clamp-1 text-black">
          {manvindergill.title}
        </h2>

        {/* Brand */}
        <p className="text-gray-500 text-sm mt-1">
          Brand: {manvindergill.brand}
        </p>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-6 mt-4 line-clamp-2">
          {manvindergill.description}
        </p>

        {/* Price */}
        <div className="flex items-center gap-3 mt-5">
          <span className="text-3xl font-bold text-black">
            ${manvindergill.price}
          </span>

          <span className="text-lg text-gray-400 line-through">
            $
            {(
              manvindergill.price +
              (manvindergill.price * manvindergill.discountPercentage) / 100
            ).toFixed(2)}
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-4">
          <span className="text-black text-lg">★</span>

          <span className="font-medium text-black">{manvindergill.rating}</span>

          <span className="text-gray-400 text-sm">
            ({manvindergill.reviews.length} Reviews)
          </span>
        </div>

        {/* Button */}
        <button
          onClick={() => {
            addtocart({
              title: manvindergill.title,
              id: manvindergill.id,
              price: manvindergill.price,
              image: manvindergill.thumbnail,
              description: manvindergill.description,
                
            });
          }}
          className="w-full bg-black hover:bg-green-700 text-white py-4 rounded-2xl mt-6 text-lg font-medium transition duration-300 cursor-pointer "
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
}

export default manvindergillCard;
