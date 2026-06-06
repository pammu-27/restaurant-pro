import { useContext } from "react";

import { CartContext } from "../context/CartContext";

export default function FoodCard({ item }) {

  const { addToCart } =
    useContext(CartContext);

  return (

    <div className="bg-white rounded-xl shadow-lg overflow-hidden">

      <img
        src={item.image}
        alt={item.name}
        className="h-60 w-full object-cover"
      />

      <div className="p-5">

        <h2 className="text-2xl font-bold">
          {item.name}
        </h2>

        <p className="text-gray-500 mt-2">
          {item.description}
        </p>

        <div className="flex justify-between items-center mt-5">

          <span className="text-orange-500 font-bold">
            ₹{item.price}
          </span>

          <button
            onClick={() => addToCart(item)}
            className="bg-orange-500 text-white px-4 py-2 rounded-full"
          >
            Add To Cart
          </button>

        </div>

      </div>

    </div>

  );
}