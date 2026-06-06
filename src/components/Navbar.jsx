import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
    const { cart } = useContext(CartContext);

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-lg">

            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                <h1 className="text-3xl font-bold text-orange-500">
                    Royal Taste
                </h1>

                <ul className="hidden md:flex gap-8 text-white">

                    <li>
                        <Link to="/">Home</Link>
                    </li>

                    <Link
                        to="/cart"
                        className="text-white font-bold"
                    >
                        🛒 {cart.length}
                    </Link>
                    <li>
                        <Link to="/menu">Menu</Link>
                    </li>

                    <li>
                        <Link to="/gallery">Gallery</Link>
                    </li>

                    <li>
                        <Link to="/reservation">Reservation</Link>
                    </li>

                    <li>
                        <Link to="/contact">Contact</Link>
                    </li>

                </ul>

                <button className="bg-orange-500 px-5 py-2 rounded-full text-white">
                    Reserve Table
                </button>

            </div>

        </nav>
    );
}