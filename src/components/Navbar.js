import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav className="bg-gray-800 p-4 flex justify-between text-white">
      <Link to="/" className="font-bold">Store</Link>
      <Link to="/cart">Cart ({cart.length})</Link>
    </nav>
  );
}