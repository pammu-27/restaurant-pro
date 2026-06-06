import { useEffect, useState } from "react";

export default function DarkModeToggle() {

  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="fixed bottom-24 right-6 bg-black text-white px-4 py-3 rounded-full z-50"
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}