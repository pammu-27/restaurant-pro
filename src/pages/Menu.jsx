import { useState } from "react";

import { menuItems } from "../data/menuData";

import FoodCard from "../components/FoodCard";
import MenuFilter from "../components/MenuFilter";

export default function Menu() {

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("All");

  const filteredItems = menuItems.filter((item) => {

    const categoryMatch =
      selected === "All" ||
      item.category === selected;

    const searchMatch =
      item.name
        .toLowerCase()
        .includes(search.toLowerCase());

    return categoryMatch && searchMatch;
  });

  return (

    <div className="pt-32 px-6">

      <h1 className="text-6xl font-bold text-center mb-10">
        Our Menu
      </h1>

      <input
        type="text"
        placeholder="Search Food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-xl mx-auto block p-4 border rounded-xl mb-10"
      />

      <MenuFilter
        selected={selected}
        setSelected={setSelected}
      />

      <div className="grid md:grid-cols-3 gap-8">

        {filteredItems.map((item) => (
          <FoodCard
            key={item.id}
            item={item}
          />
        ))}

      </div>

    </div>
  );
}