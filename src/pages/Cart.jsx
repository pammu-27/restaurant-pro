import { useContext } from "react";

import { CartContext } from "../context/CartContext";

export default function Cart() {

  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity
  } = useContext(CartContext);

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (

    <div className="pt-32 px-6 max-w-6xl mx-auto">

      <h1 className="text-5xl font-bold mb-10">
        Shopping Cart
      </h1>

      {cart.length === 0 ? (

        <div className="text-center py-20">

          <h2 className="text-4xl font-bold">
            Your Cart Is Empty
          </h2>

          <p className="mt-4 text-gray-500">
            Add some delicious food 🍕
          </p>

        </div>

      ) : (

        <>
          {cart.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-xl shadow-lg p-5 mb-5 flex justify-between items-center"
            >

              <div>

                <h2 className="font-bold text-xl">
                  {item.name}
                </h2>

                <p>
                  ₹{item.price}
                </p>

              </div>

              <div className="flex items-center gap-3">

                <button
                  onClick={() =>
                    decreaseQuantity(item.id)
                  }
                  className="bg-gray-200 px-3 py-1 rounded"
                >
                  -
                </button>

                <span>
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    increaseQuantity(item.id)
                  }
                  className="bg-gray-200 px-3 py-1 rounded"
                >
                  +
                </button>

              </div>

              <button
                onClick={() =>
                  removeFromCart(item.id)
                }
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Remove
              </button>

            </div>

          ))}

          <div className="bg-orange-100 p-8 rounded-xl mt-10">

            <h2 className="text-3xl font-bold">
              Order Summary
            </h2>

            <p className="text-xl mt-4">
              Total: ₹{totalPrice}
            </p>

            <button
              className="bg-orange-500 text-white px-8 py-3 rounded-full mt-5"
            >
              Checkout
            </button>

          </div>

        </>
      )}

    </div>

  );
}