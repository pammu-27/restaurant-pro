import { motion } from "framer-motion";

const dishes = [
  {
    id: 1,
    name: "Chicken Biryani",
    price: "₹299",
    image:
      "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd"
  },
  {
    id: 2,
    name: "Pizza Margherita",
    price: "₹399",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591"
  },
  {
    id: 3,
    name: "Chocolate Cake",
    price: "₹199",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
  }
];

export default function FeaturedDishes() {
  return (
    <section className="py-20 bg-gray-100 dark:bg-gray-900">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-12">
          Featured Dishes
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {dishes.map((dish) => (
            <motion.div
              whileHover={{ scale: 1.05 }}
              key={dish.id}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden"
            >
              <img
                src={dish.image}
                alt={dish.name}
                className="h-64 w-full object-cover"
              />

              <div className="p-5">
                <h3 className="text-2xl font-bold">
                  {dish.name}
                </h3>

                <p className="text-orange-500 mt-2">
                  {dish.price}
                </p>

                <button className="mt-4 bg-orange-500 text-white px-5 py-2 rounded-full">
                  Order Now
                </button>
              </div>
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}