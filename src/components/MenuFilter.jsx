const categories = [
  "All",
  "Starters",
  "Main Course",
  "Desserts",
  "Drinks"
];

export default function MenuFilter({
  selected,
  setSelected
}) {
  return (

    <div className="flex flex-wrap gap-4 justify-center mb-10">

      {categories.map((cat) => (

        <button
          key={cat}
          onClick={() => setSelected(cat)}
          className={`px-5 py-2 rounded-full ${
            selected === cat
              ? "bg-orange-500 text-white"
              : "bg-gray-200"
          }`}
        >
          {cat}
        </button>

      ))}

    </div>
  );
}