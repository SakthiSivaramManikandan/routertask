import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ product, inCart }) {
  const { addToCart, removeFromCart } = useContext(CartContext);

  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col justify-between">
      <img
        src={product.image}
        alt={product.title}
        className="h-48 object-contain mb-4"
      />
      <h2 className="font-semibold text-lg mb-2">{product.title}</h2>
      <p className="text-gray-600 mb-2">{product.description.slice(0, 60)}...</p>
      <p className="font-bold text-indigo-700 mb-2">${product.price}</p>
      <button
        onClick={() => (inCart ? removeFromCart(product.id) : addToCart(product))}
        className={`w-full py-2 rounded text-white ${
          inCart ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"
        } transition`}
      >
        {inCart ? "Remove from Cart" : "Add to Cart"}
      </button>
    </div>
  );
}